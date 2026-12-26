"""Prepare standard Korean readings for curated candidate sentences.

Only missing or invalid files are requested. Failed requests leave no partial MP3.
This does not claim that generated audio or source speech has been listened to.
"""
import hashlib
import json
import os
from pathlib import Path
import tempfile
from urllib.parse import urlencode
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parent
OUT = ROOT / 'dist' / 'live-audio'


def valid_mp3(data):
    return len(data) >= 1000 and (data[:3] == b'ID3' or
                                (data[0] == 255 and data[1] & 224 == 224))


def main():
    phrases = json.loads((ROOT / 'auto_examples_policy.json').read_text(encoding='utf8'))['phrases']
    phrases += json.loads((ROOT / 'auto_phrase_templates.json').read_text(encoding='utf8'))['templates']
    OUT.mkdir(parents=True, exist_ok=True)
    failed = []
    for phrase in phrases:
        text = phrase['text']
        target = OUT / (hashlib.sha256(text.encode('utf8')).hexdigest() + '.mp3')
        if target.is_file() and valid_mp3(target.read_bytes()):
            continue
        query = urlencode({'ie': 'UTF-8', 'client': 'tw-ob', 'tl': 'ko', 'q': text})
        request = Request('https://translate.google.com/translate_tts?' + query,
                          headers={'User-Agent': 'Mozilla/5.0'})
        try:
            with urlopen(request, timeout=12) as response:
                data = response.read(1024 * 1024 + 1)
            if len(data) > 1024 * 1024 or not valid_mp3(data):
                raise ValueError('invalid audio response')
            fd, temporary = tempfile.mkstemp(prefix='.tts-', suffix='.tmp', dir=OUT)
            try:
                with os.fdopen(fd, 'wb') as handle:
                    handle.write(data)
                os.replace(temporary, target)
            finally:
                if os.path.exists(temporary):
                    os.unlink(temporary)
        except (OSError, ValueError) as exc:
            failed.append((phrase['id'], type(exc).__name__))
    print('Synthesized readings available:', len(phrases) - len(failed), '/', len(phrases))
    if failed:
        print('Unavailable:', ', '.join(name + ' (' + error + ')' for name, error in failed))
        raise SystemExit(1)


if __name__ == '__main__':
    main()
