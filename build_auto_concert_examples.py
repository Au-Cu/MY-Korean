"""Build reversible, machine-labelled examples from a tightly bounded local policy.

Only completed ASR manifests and version-matching quality scores are eligible.
The numeric filters are heuristics, not proof of speech, identity or clarity.
Neither source manifests nor browser-local human decisions are modified.
"""
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import sys
import tempfile
from urllib.parse import parse_qsl, urlsplit
import wave

ROOT = Path(__file__).resolve().parent
RESEARCH = (ROOT.parent/'aespa-audio-research').resolve()
sys.path.insert(0, str(RESEARCH))
from completed_asr_manifests import completed_ids, eligible
from speaker_hint_policy import load_hints

POLICY = ROOT/'auto_examples_policy.json'
TEMPLATES = ROOT/'auto_phrase_templates.json'
OUT = ROOT/'dist/live-audio'
DATA = ROOT/'dist/auto-concert-examples.js'
LEDGER = ROOT/'auto-concert-examples-ledger.json'

def digest(path):
    with path.open('rb') as f:
        return hashlib.file_digest(f, 'sha256').hexdigest()

def atomic(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    fd, tmp = tempfile.mkstemp(prefix='.'+path.name+'-', suffix='.tmp', dir=path.parent)
    try:
        with os.fdopen(fd, 'w', encoding='utf8', newline='\n') as f:
            f.write(data)
        os.replace(tmp, path)
    finally:
        if os.path.exists(tmp):
            os.unlink(tmp)

def normalize(text):
    return re.sub(r'[^가-힣]', '', text)


def supported_video(url):
    """Accept only source URLs that the course can safely link to."""
    try:
        part = urlsplit(url)
        if part.scheme != 'https' or part.username or part.password or part.port or part.fragment:
            return False
        query = parse_qsl(part.query, keep_blank_values=True, strict_parsing=True)
        if part.hostname == 'www.bilibili.com' and re.fullmatch(r'/video/BV[A-Za-z0-9]+/', part.path):
            return not query or (len(query) == 1 and query[0][0] == 'p' and query[0][1].isdigit())
        if part.hostname == 'www.youtube.com' and part.path == '/watch':
            return len(query) == 1 and query[0][0] == 'v' and bool(re.fullmatch(r'[A-Za-z0-9_-]{11}', query[0][1]))
    except (TypeError, ValueError):
        pass
    return False


def known_tour_sources(shows):
    return {(show.get('date'), url) for show in shows for url in show.get('downloaded_urls', [])
            if supported_video(url)}


def template_match(template, row, sources):
    """Construct an explicitly tentative example from an exact, known-source match."""
    source, date = row.get('source_video'), row.get('show_date')
    if any(vid in str(source) for vid in ("BV1mV411V7mv", "BV1soQ5YQEJx")):
        return None
    if ((date, source) not in sources or not supported_video(source)
            or normalize(row.get('machine_transcript', '')) != normalize(template['text'])):
        return None
    start, end = row['source_start_seconds'], row['source_end_seconds']
    identity = hashlib.sha256(f'{source}\n{date}\n{start:.3f}\n{end:.3f}'.encode('utf8')).hexdigest()[:16]
    return {**template, 'id': 'auto-' + template['id'] + '-' + identity,
            'template_id': template['id'], 'video': source, 'date': date,
            'time': [start, end], 'context': '巡演现场候选'}

def source_file(manifest, clip):
    path = (manifest.parent/clip.replace('\\', '/')).resolve(strict=True)
    path.relative_to(RESEARCH/'results')
    if path.suffix.lower() != '.wav' or not path.is_file():
        raise ValueError('not an eligible WAV file')
    return path

def load_quality():
    result = {}
    raw = (RESEARCH/'quality_scores.jsonl').read_bytes().rpartition(b'\n')[0]
    for line in raw.splitlines():
        try:
            row = json.loads(line)
            result[row['clip'].replace('\\', '/')] = row
        except (ValueError, KeyError):
            continue
    return result

def passed(row, score, stat, sha, limits, quality_model_sha):
    start, end = row['source_start_seconds'], row['source_end_seconds']
    return (limits['min_duration'] <= end-start <= limits['max_duration']
            and row.get('initial_language_estimate') == 'ko'
            and row.get('initial_language_probability', 0) >= limits['min_language_probability']
            and row.get('avg_logprob', -100) >= limits['min_avg_logprob']
            and row.get('no_speech_prob', 1) <= limits['max_no_speech_probability']
            and row.get('rms', 0) >= limits['min_rms']
            and row.get('clipping_fraction', 1) <= limits['max_clipping_fraction']
            and score.get('overall', -100) >= limits['min_dns_overall']
            and score.get('background', -100) >= limits['min_dns_background']
            and score.get('model_sha256') == quality_model_sha
            and score.get('file_size') == stat.st_size
            and score.get('file_mtime_ns') == stat.st_mtime_ns
            and score.get('file_sha256') == sha)

def main():
    policy = json.loads(POLICY.read_text(encoding='utf8'))
    if policy.get('version') != 1:
        raise ValueError('unsupported policy')
    limits = policy['thresholds']
    phrases = policy['phrases']
    catalog = json.loads(TEMPLATES.read_text(encoding='utf8'))
    if catalog.get('version') != 1 or not 1 <= catalog.get('max_per_template', 0) <= 3:
        raise ValueError('unsupported template catalog')
    templates = catalog['templates']
    template_by_text = {normalize(template['text']): template for template in templates}
    if len(template_by_text) != len(templates) or any(not key for key in template_by_text):
        raise ValueError('empty or duplicate template')
    sources = known_tour_sources(json.loads((RESEARCH/'coverage.json').read_text(encoding='utf8')))
    complete = completed_ids()
    scores = load_quality()
    quality_model = RESEARCH/'models/dnsmos/sig_bak_ovr.onnx'
    quality_model_sha = digest(quality_model)
    speaker_hints = load_hints(RESEARCH)
    by_id = {}
    dynamic_by_id = {}
    for manifest in (RESEARCH/'results').rglob('draft_segments.jsonl'):
        if not eligible(manifest, complete):
            continue
        raw = manifest.read_bytes().rpartition(b'\n')[0]
        for line in raw.splitlines():
            try:
                row = json.loads(line)
                text = row.get('machine_transcript', '')
                if not re.fullmatch(r'[가-힣\s.,!?。！？]+', text):
                    continue
                matching = [phrase for phrase in phrases
                            if row.get('source_video') == phrase['video'] and row.get('show_date') == phrase['date']
                            and normalize(text) == normalize(phrase['text'])
                            and abs(row['source_start_seconds']-phrase['time'][0]) <= 0.03
                            and abs(row['source_end_seconds']-phrase['time'][1]) <= 0.03]
                template = template_by_text.get(normalize(text))
                dynamic = template_match(template, row, sources) if template else None
                if dynamic:
                    matching.append(dynamic)
                for phrase in matching:
                    source = source_file(manifest, row['clip_file'])
                    stat = source.stat()
                    sha = digest(source)
                    if (source.stat().st_size, source.stat().st_mtime_ns) != (stat.st_size, stat.st_mtime_ns):
                        continue
                    rel = source.relative_to(RESEARCH).as_posix()
                    score = scores.get(rel, {})
                    if not passed(row, score, stat, sha, limits, quality_model_sha):
                        continue
                    with wave.open(str(source), 'rb') as audio:
                        duration = audio.getnframes()/audio.getframerate()
                        if audio.getnchannels() != 1 or audio.getsampwidth() != 2 or not 1.0 <= duration <= 7:
                            continue
                    if not (row['clip_start_seconds'] <= row['source_start_seconds']
                            < row['source_end_seconds'] <= row['clip_end_seconds']
                            and row['source_start_seconds']-row['clip_start_seconds'] <= .2
                            and row['clip_end_seconds']-row['source_end_seconds'] <= .2):
                        continue
                    target = dynamic_by_id if 'template_id' in phrase else by_id
                    target.setdefault(phrase['id'], (phrase, row, source, sha, score, rel))
            except (ValueError, KeyError, OSError, wave.Error, TypeError):
                continue
    OUT.mkdir(parents=True, exist_ok=True)
    examples, records = [], []
    selected = [by_id[phrase['id']] for phrase in phrases if phrase['id'] in by_id]
    selected_shas = {item[3] for item in selected}
    for template in templates:
        options = [item for item in dynamic_by_id.values() if item[0]['template_id'] == template['id']]
        options.sort(key=lambda item: (-item[4]['overall'], item[0]['date'], item[0]['time'][0], item[0]['video']))
        selected_dates = set()
        for item in options:
            if item[3] in selected_shas or item[0]['date'] in selected_dates:
                continue
            selected.append(item)
            selected_shas.add(item[3])
            selected_dates.add(item[0]['date'])
            if len(selected_dates) >= catalog['max_per_template']:
                break
    for item in selected:
        phrase, row, source, sha, score, rel = item
        standard_hash = hashlib.sha256(phrase['text'].encode('utf8')).hexdigest()
        standard = OUT/(standard_hash+'.mp3')
        if not standard.is_file() or standard.stat().st_size < 1000:
            continue
        header = standard.read_bytes()[:3]
        if not (header == b'ID3' or (header[0] == 255 and header[1]&224 == 224)):
            continue
        target = OUT/(sha+'.wav')
        if not target.exists() or digest(target) != sha:
            fd, tmp = tempfile.mkstemp(prefix='.candidate-', suffix='.tmp', dir=OUT)
            os.close(fd)
            try:
                shutil.copyfile(source, tmp)
                if digest(Path(tmp)) != sha:
                    raise ValueError('copied audio differs from source')
                os.replace(tmp, target)
            finally:
                if os.path.exists(tmp):
                    os.unlink(tmp)
        public = {key: phrase[key] for key in ('id', 'text', 'roman', 'zh', 'tip', 'video', 'date', 'time', 'context', 'word_targets', 'grammar_targets', 'course_targets')}
        hint = speaker_hints.get((phrase['id'], sha))
        if hint:
            public['speaker_hint'] = hint
        for key in ('report_url', 'report_note'):
            if key in phrase:
                public[key] = phrase[key]
        public.update({'audio': 'live-audio/'+sha+'.wav', 'standard_audio': 'live-audio/'+standard_hash+'.mp3'})
        examples.append(public)
        records.append({'id': phrase['id'], 'source_clip': rel, 'clip_sha256': sha,
                        'template_id': phrase.get('template_id'),
                        'speaker_hint': hint,
                        'source_video': row['source_video'], 'source_start_seconds': row['source_start_seconds'],
                        'source_end_seconds': row['source_end_seconds'], 'machine_text': row['machine_transcript'],
                        'recognizer': row.get('recognizer'), 'initial_language_probability': row['initial_language_probability'],
                        'avg_logprob': row['avg_logprob'], 'no_speech_prob': row['no_speech_prob'],
                        'related_report_url': phrase.get('report_url'),
                        'related_report_note': phrase.get('report_note'),
                        'quality': {'overall': score['overall'], 'background': score['background'], 'model_sha256': score.get('model_sha256')},
                        'note': '自动筛选，成员、转写和清晰度未听辨；指标不保证正确。'})
    payload = json.dumps(examples, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c')
    atomic(DATA, 'window.autoConcertExamples='+payload+';\n')
    atomic(LEDGER, json.dumps({'format_version': 1, 'policy_sha256': digest(POLICY), 'template_catalog_sha256': digest(TEMPLATES),
                              'thresholds': limits, 'published_candidates': records,
                              'note': '未通过门槛或缺少可用合成发音的候选不会发布；来源、转写、成员与音质均未核验。'},
                             ensure_ascii=False, indent=2)+'\n')
    print('Machine-labelled candidates published:', len(examples), '(fixed policy:', len(by_id), '/', len(phrases), ')')

if __name__ == '__main__':
    main()

