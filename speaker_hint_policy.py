"""Present version-bound acoustic comparisons as uncertain hints only."""
import hashlib
import json
import math
from pathlib import Path

MEMBERS = {'KARINA', 'WINTER', 'NINGNING', 'GISELLE'}
MODELS = {
    'WeSpeaker': ('wespeaker_en_voxceleb_resnet34.onnx', '5ef208a9da1453335308a6b6f4e6dfbd7e183a38b604de0a57664f45d257fe94'),
    'CAM++': ('3dspeaker_speech_campplus_sv_zh_en_16k-common_advanced.onnx', '53cab20ba8f2eb2f6e2d89ecc18e88ef3222169b61b4419cbc13666744a4574b'),
}


def digest(path):
    with path.open('rb') as handle:
        return hashlib.file_digest(handle, 'sha256').hexdigest()


def describe(models):
    if len(models) != 2 or {x.get('model') for x in models} != set(MODELS):
        return None
    if all(x.get('reason') == '片段不足两秒，未比较' for x in models):
        return '片段不足两秒，两种声学模型未比较；说话人未确认。'
    winners = []
    for result in models:
        name = result['model']
        if result.get('model_sha256') != MODELS[name][1]:
            return None
        scores = result.get('scores', [])
        if len(scores) != 4 or {x.get('member_reference') for x in scores} != MEMBERS:
            return None
        if not all(isinstance(x.get('cosine_similarity'), (int, float)) and
                   math.isfinite(x['cosine_similarity']) and -1 <= x['cosine_similarity'] <= 1
                   for x in scores):
            return None
        ranked = sorted(scores, key=lambda x: x['cosine_similarity'], reverse=True)
        if ranked[0]['cosine_similarity'] == ranked[1]['cosine_similarity']:
            return None
        winners.append(ranked[0]['member_reference'])
    if winners[0] != winners[1]:
        return '两种声学模型给出的最相似成员参考不同，无法确认说话人。'
    return ('声学候选：' + winners[0] + '。两种模型都更接近该参考；'
            '参考身份及片段说话人未经听辨确认，相似不代表身份概率。')


def load_hints(research):
    """Return only results whose model, reference bytes and target hash match."""
    research = Path(research)
    folder = research/'speaker_reference_staging/jtbc-2024'
    try:
        reference_file = folder/'references.json'
        pilot = json.loads((folder/'course-pilot.json').read_text(encoding='utf8'))
        if (digest(reference_file) != pilot['references_sha256'] or
                digest(research/'compare_jtbc_course_pilot.py') != pilot['comparison_script_sha256']):
            return {}
        references = json.loads(reference_file.read_text(encoding='utf8'))['references']
        if len(references) != 4 or {r['member'] for r in references} != MEMBERS:
            return {}
        for ref in references:
            path = (research/ref['clip']).resolve(strict=True)
            path.relative_to(folder.resolve(strict=True))
            if digest(path) != ref['clip_sha256']:
                return {}
        for filename, expected in MODELS.values():
            if digest(research/'models/speaker'/filename) != expected:
                return {}
        result = {}
        for item in pilot['results']:
            hint = describe(item.get('model_results', []))
            if hint and len(item.get('clip_sha256','')) == 64:
                result[(item['id'], item['clip_sha256'])] = hint
        return result
    except (OSError, KeyError, ValueError, TypeError):
        return {}
