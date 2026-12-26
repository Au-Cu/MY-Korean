"""Fill missing course TTS files, then atomically update the speech mapping."""
import hashlib
import json
import os
from pathlib import Path
import tempfile
from urllib.parse import urlencode
from urllib.request import Request, urlopen

from prepare_auto_concert_tts import valid_mp3

ROOT = Path(__file__).resolve().parent


def main():
    manifest = json.loads((ROOT/'audio-list.json').read_text(encoding='utf8'))
    filenames = set()
    for text, name in manifest.items():
        expected = 'audio/'+hashlib.sha256(text.encode('utf8')).hexdigest()[:16]+'.mp3'
        if name != expected or name in filenames:
            raise ValueError('Unexpected or duplicate audio mapping')
        filenames.add(name)
    failed = []
    downloaded = 0
    for text, name in manifest.items():
        target = ROOT/'dist'/name
        target.parent.mkdir(parents=True, exist_ok=True)
        if target.is_file() and valid_mp3(target.read_bytes()):
            continue
        query = urlencode({'ie':'UTF-8','client':'tw-ob','tl':'ko','q':text})
        request = Request('https://translate.google.com/translate_tts?'+query,
                          headers={'User-Agent':'Mozilla/5.0'})
        try:
            with urlopen(request,timeout=12) as response:
                data=response.read(1024*1024+1)
            if len(data)>1024*1024 or not valid_mp3(data):
                raise ValueError('Invalid audio response')
            fd,tmp=tempfile.mkstemp(prefix='.course-tts-',suffix='.tmp',dir=target.parent)
            try:
                with os.fdopen(fd,'wb') as handle: handle.write(data)
                os.replace(tmp,target)
            finally:
                if os.path.exists(tmp): os.unlink(tmp)
            downloaded += 1
        except (OSError,ValueError) as exc:
            failed.append((name,type(exc).__name__))
    if failed:
        print('Course TTS unavailable for',len(failed),'items; existing speech mapping retained')
        raise SystemExit(1)
    target=ROOT/'dist/speech.js'
    payload='const recordedSpeech = '+json.dumps(manifest,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')+';\n'
    fd,tmp=tempfile.mkstemp(prefix='.speech-',suffix='.tmp',dir=target.parent)
    try:
        with os.fdopen(fd,'w',encoding='utf8',newline='\n') as handle: handle.write(payload)
        os.replace(tmp,target)
    finally:
        if os.path.exists(tmp): os.unlink(tmp)
    print('Course readings ready:',len(manifest),'items;',downloaded,'new')


if __name__ == '__main__':
    main()
