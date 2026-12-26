"""Refresh machine-labelled lessons after completed research changes.

No recordings are approved or listened to by this process. It only uses the
curated policy and the version-bound checks in the normal builder.
"""
import msvcrt
import hashlib
import json
import os
from pathlib import Path
import subprocess
import sys
import time

APP = Path(__file__).resolve().parent
RESEARCH = APP.parent / 'aespa-audio-research'
sys.path.insert(0, str(RESEARCH))
from asr_slots import enough_memory, release_slot, try_lock_slot
from resource_limits import has_disk_headroom

WATCHED = [APP/'build_auto_concert_examples.py', APP/'auto_examples_policy.json',
           APP/'auto_phrase_templates.json', APP/'speaker_hint_policy.py', APP/'dist/live-audio',
           RESEARCH/'compare_jtbc_course_pilot.py', RESEARCH/'speaker_reference_staging/jtbc-2024/references.json',
           RESEARCH/'coverage.json',
           RESEARCH/'quality_scores.jsonl', RESEARCH/'asr_job_status.json',
           RESEARCH/'priority_job_status.json', RESEARCH/'targeted_job_status.json',
           RESEARCH/'retry_job_status.json', RESEARCH/'full_scan_job_status.json',
           RESEARCH/'reported_job_status.json', RESEARCH/'hot_talk_job_status.json']


def snapshot():
    result = []
    for path in WATCHED:
        try:
            stat = path.stat()
            result.append((stat.st_size, stat.st_mtime_ns))
        except FileNotFoundError:
            result.append((None, None))
    return tuple(result)


def needs_speaker_pilot():
    folder = RESEARCH/'speaker_reference_staging/jtbc-2024'
    try:
        refs = folder/'references.json'
        pilot = json.loads((folder/'course-pilot.json').read_text(encoding='utf8'))
        if hashlib.sha256(refs.read_bytes()).hexdigest() != pilot['references_sha256']:
            return True
        if hashlib.sha256((RESEARCH/'compare_jtbc_course_pilot.py').read_bytes()).hexdigest() != pilot['comparison_script_sha256']:
            return True
        clips = json.loads((APP/'auto-concert-examples-ledger.json').read_text(encoding='utf8'))['published_candidates']
        expected = {(x['id'], x['clip_sha256']) for x in clips}
        actual = {(x['id'], x['clip_sha256']) for x in pilot['results']}
        return expected != actual
    except (OSError, KeyError, TypeError, ValueError):
        return True


def main():
    lockpath = RESEARCH/'tmp/auto-lesson-follow.lock'
    lockpath.parent.mkdir(parents=True, exist_ok=True)
    with lockpath.open('a+b') as lock:
        if lock.tell() == 0:
            lock.write(b'0'); lock.flush()
        lock.seek(0)
        try:
            msvcrt.locking(lock.fileno(), msvcrt.LK_NBLCK, 1)
        except OSError:
            print('Another automatic lesson follower is already running', flush=True)
            return
        last = None
        print('Watching for completed research changes', flush=True)
        while True:
            current = snapshot()
            if current != last:
                if not has_disk_headroom(RESEARCH):
                    print('Waiting for disk headroom', flush=True)
                    time.sleep(45)
                    continue
                slot = next((handle for index in range(2)
                             if (handle := try_lock_slot(RESEARCH, index)) is not None), None)
                if slot is None:
                    time.sleep(5)
                    continue
                if not enough_memory():
                    release_slot(slot)
                    print('Waiting for memory', flush=True)
                    time.sleep(45)
                    continue
                try:
                    env = os.environ.copy(); env['PYTHONUTF8'] = '1'
                    result = subprocess.run([sys.executable, str(APP/'build_auto_concert_examples.py')],
                                            cwd=APP, capture_output=True, text=True, encoding='utf8',
                                            errors='replace', env=env, timeout=300)
                    if result.returncode:
                        print('Build failed; will retry:', result.stderr[-700:], flush=True)
                    else:
                        print(result.stdout.strip(), flush=True)
                        succeeded = True
                        if needs_speaker_pilot():
                            pilot = subprocess.run([sys.executable, str(RESEARCH/'compare_jtbc_course_pilot.py')],
                                                   cwd=RESEARCH, capture_output=True, text=True, encoding='utf8',
                                                   errors='replace', env=env, timeout=300)
                            if pilot.returncode:
                                print('Speaker pilot failed; will retry:', pilot.stderr[-700:], flush=True)
                                succeeded = False
                            else:
                                print(pilot.stdout.strip(), flush=True)
                                rebuilt = subprocess.run([sys.executable, str(APP/'build_auto_concert_examples.py')],
                                                         cwd=APP, capture_output=True, text=True, encoding='utf8',
                                                         errors='replace', env=env, timeout=300)
                                if rebuilt.returncode:
                                    print('Build after speaker pilot failed; will retry:', rebuilt.stderr[-700:], flush=True)
                                    succeeded = False
                                else:
                                    print(rebuilt.stdout.strip(), flush=True)
                        if succeeded:
                            last = current
                except (OSError, subprocess.TimeoutExpired) as exc:
                    print('Build failed; will retry:', str(exc)[:300], flush=True)
                finally:
                    release_slot(slot)
            time.sleep(600)


if __name__ == '__main__':
    main()
