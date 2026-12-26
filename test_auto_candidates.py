"""Check that automatic examples require matching audio and model versions."""
import unittest
import hashlib
import json
from pathlib import Path
import tempfile
from types import SimpleNamespace
from unittest.mock import patch
import wave

import build_auto_concert_examples as builder
import speaker_hint_policy as speaker_policy
from build_auto_concert_examples import normalize, passed, supported_video, known_tour_sources, template_match
from speaker_hint_policy import describe, MODELS


class CandidatePolicyTest(unittest.TestCase):
    def setUp(self):
        self.row = {'source_start_seconds': 10.0, 'source_end_seconds': 12.0,
                    'initial_language_estimate': 'ko', 'initial_language_probability': .98,
                    'avg_logprob': -.3, 'no_speech_prob': .1, 'rms': .08,
                    'clipping_fraction': 0}
        self.score = {'overall': 2.8, 'background': 3.1, 'model_sha256': 'model',
                      'file_size': 42, 'file_mtime_ns': 123, 'file_sha256': 'audio'}
        self.stat = SimpleNamespace(st_size=42, st_mtime_ns=123)
        self.limits = {'min_duration': 1.2, 'max_duration': 6.0,
                       'min_language_probability': .9, 'min_avg_logprob': -.65,
                       'max_no_speech_probability': .25, 'min_dns_overall': 2.5,
                       'min_dns_background': 2.8, 'min_rms': .005,
                       'max_clipping_fraction': .005}

    def eligible(self, row=None, score=None, sha='audio', model='model'):
        return passed(row or self.row, score or self.score, self.stat, sha, self.limits, model)

    def test_matching_candidate_passes(self):
        self.assertTrue(self.eligible())
        self.assertEqual(normalize('안녕하세요, 에스파입니다.'), '안녕하세요에스파입니다')

    def test_replaced_audio_and_old_model_do_not_pass(self):
        self.assertFalse(self.eligible(sha='different audio'))
        self.assertFalse(self.eligible(model='different model'))
        self.assertFalse(self.eligible(score={**self.score, 'file_mtime_ns': 124}))

    def test_short_non_korean_or_clipped_candidates_do_not_pass(self):
        self.assertFalse(self.eligible(row={**self.row, 'source_end_seconds': 10.5}))
        self.assertFalse(self.eligible(row={**self.row, 'initial_language_estimate': 'id'}))
        self.assertFalse(self.eligible(row={**self.row, 'clipping_fraction': .2}))
        self.assertFalse(self.eligible(row={**self.row, 'no_speech_prob': .8}))

    def test_automatic_templates_require_exact_text_and_registered_tour_source(self):
        video = 'https://www.bilibili.com/video/BV123/?p=2'
        template = {'id': 'hello', 'text': '안녕하세요.', 'zh': '你好'}
        row = {'source_video': video, 'show_date': '2025-03-16',
               'machine_transcript': '안녕하세요!', 'source_start_seconds': 1.2,
               'source_end_seconds': 3.0}
        sources = known_tour_sources([{'date': '2025-03-16', 'downloaded_urls': [video]}])
        match = template_match(template, row, sources)
        self.assertEqual(match['template_id'], 'hello')
        self.assertEqual(match['time'], [1.2, 3.0])
        self.assertEqual(match, template_match(template, row, sources))
        self.assertIsNone(template_match(template, {**row, 'machine_transcript': '안녕하세요 여러분'}, sources))
        self.assertIsNone(template_match(template, {**row, 'show_date': '2025-03-17'}, sources))
        self.assertIsNone(template_match(template, {**row, 'source_video': 'https://evil.example/video/BV123/'}, sources))

    def test_supported_video_rejects_unexpected_hosts_queries_and_fragments(self):
        self.assertTrue(supported_video('https://www.youtube.com/watch?v=-uFiXRvqHeM'))
        self.assertTrue(supported_video('https://www.bilibili.com/video/BV123/?p=2'))
        for url in ('https://evil.example/watch?v=-uFiXRvqHeM',
                    'https://www.youtube.com/watch?v=-uFiXRvqHeM&x=1',
                    'https://www.bilibili.com/video/BV123/?p=2&p=3',
                    'https://www.bilibili.com/video/BV123/#fragment',
                    'https://www.bilibili.com.evil.example/video/BV123/'):
            self.assertFalse(supported_video(url))

    def test_template_pipeline_only_publishes_when_audio_and_source_match(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            research, app = root/'research', root/'app'
            media = research/'results/asr-batch/show/draft_clips/test.wav'
            media.parent.mkdir(parents=True)
            with wave.open(str(media), 'wb') as audio:
                audio.setnchannels(1); audio.setsampwidth(2); audio.setframerate(16000)
                audio.writeframes(b'\0\0' * 35840)
            video = 'https://www.youtube.com/watch?v=-uFiXRvqHeM'
            row = {**self.row, 'source_video': video, 'show_date': '2025-03-16',
                   'machine_transcript': '안녕하세요!', 'clip_file': 'draft_clips/test.wav',
                   'clip_start_seconds': 9.88, 'clip_end_seconds': 12.12}
            (media.parent.parent/'draft_segments.jsonl').write_text(json.dumps(row)+'\n', encoding='utf8')
            (research/'coverage.json').write_text(json.dumps([{'date':row['show_date'], 'downloaded_urls':[video]}]), encoding='utf8')
            model = research/'models/dnsmos/sig_bak_ovr.onnx'
            model.parent.mkdir(parents=True); model.write_bytes(b'fake model')
            stat = media.stat()
            score = {**self.score, 'clip':media.relative_to(research).as_posix(),
                     'file_size':stat.st_size, 'file_mtime_ns':stat.st_mtime_ns,
                     'file_sha256':hashlib.sha256(media.read_bytes()).hexdigest(),
                     'model_sha256':hashlib.sha256(model.read_bytes()).hexdigest()}
            (research/'quality_scores.jsonl').write_text(json.dumps(score)+'\n', encoding='utf8')
            app.mkdir(); out = app/'dist/live-audio'; out.mkdir(parents=True)
            policy = app/'policy.json'; catalog = app/'templates.json'
            policy.write_text(json.dumps({'version':1,'thresholds':self.limits,'phrases':[]}), encoding='utf8')
            template = {'id':'hello','text':'안녕하세요.','roman':'annyeonghaseyo','zh':'你好',
                        'tip':'问候','word_targets':['안녕하세요'],'grammar_targets':[], 'course_targets':[]}
            catalog.write_text(json.dumps({'version':1,'max_per_template':2,'templates':[template]}), encoding='utf8')
            (out/(hashlib.sha256(template['text'].encode()).hexdigest()+'.mp3')).write_bytes(b'ID3'+b'x'*1000)
            ledger = app/'ledger.json'; data = app/'dist/data.js'
            paths = {'RESEARCH':research, 'POLICY':policy, 'TEMPLATES':catalog, 'OUT':out, 'LEDGER':ledger, 'DATA':data}
            with patch.multiple(builder, **paths), patch.object(builder, 'completed_ids', return_value=set()), \
                    patch.object(builder, 'eligible', return_value=True):
                builder.main()
                published = json.loads(ledger.read_text(encoding='utf8'))['published_candidates']
                self.assertEqual(len(published), 1)
                self.assertEqual(published[0]['template_id'], 'hello')
                self.assertEqual(published[0]['clip_sha256'], score['file_sha256'])
                score['file_sha256'] = 'wrong'
                (research/'quality_scores.jsonl').write_text(json.dumps(score)+'\n', encoding='utf8')
                builder.main()
                self.assertEqual(json.loads(ledger.read_text(encoding='utf8'))['published_candidates'], [])
                score['file_sha256'] = hashlib.sha256(media.read_bytes()).hexdigest()
                (research/'quality_scores.jsonl').write_text(json.dumps(score)+'\n', encoding='utf8')
                (research/'coverage.json').write_text('[]', encoding='utf8')
                builder.main()
                self.assertEqual(json.loads(ledger.read_text(encoding='utf8'))['published_candidates'], [])

    def test_speaker_hints_keep_disagreement_and_uncertainty(self):
        def result(model, winner):
            scores = [{'member_reference':m, 'cosine_similarity':.7 if m == winner else .4}
                      for m in ('KARINA','WINTER','NINGNING','GISELLE')]
            return {'model':model, 'model_sha256':MODELS[model][1], 'scores':scores}
        agreeing = [result('WeSpeaker','WINTER'), result('CAM++','WINTER')]
        self.assertIn('声学候选：WINTER', describe(agreeing))
        self.assertIn('未经听辨确认', describe(agreeing))
        disagreeing = [result('WeSpeaker','WINTER'), result('CAM++','NINGNING')]
        self.assertIn('不同，无法确认', describe(disagreeing))
        self.assertIsNone(describe([agreeing[0], {**agreeing[1], 'model_sha256':'old'}]))

    def test_changed_reference_audio_or_model_hides_speaker_hints(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory); folder = root/'speaker_reference_staging/jtbc-2024'
            folder.mkdir(parents=True); model_folder = root/'models/speaker'; model_folder.mkdir(parents=True)
            models = {}
            for name, filename in [('WeSpeaker','one.onnx'),('CAM++','two.onnx')]:
                path = model_folder/filename; path.write_bytes(name.encode())
                models[name] = (filename, hashlib.sha256(path.read_bytes()).hexdigest())
            refs = []
            for name in ('KARINA','WINTER','NINGNING','GISELLE'):
                path = folder/(name+'.wav'); path.write_bytes(name.encode())
                refs.append({'member':name, 'clip':path.relative_to(root).as_posix(),
                             'clip_sha256':hashlib.sha256(path.read_bytes()).hexdigest()})
            ref_file=folder/'references.json'; ref_file.write_text(json.dumps({'references':refs}),encoding='utf8')
            script=root/'compare_jtbc_course_pilot.py'; script.write_text('pilot',encoding='utf8')
            scores=[{'member_reference':r['member'], 'cosine_similarity':.8 if r['member']=='WINTER' else .3} for r in refs]
            pilot={'references_sha256':hashlib.sha256(ref_file.read_bytes()).hexdigest(),
                   'comparison_script_sha256':hashlib.sha256(script.read_bytes()).hexdigest(),
                   'results':[{'id':'clip', 'clip_sha256':'a'*64,
                               'model_results':[{'model':name,'model_sha256':entry[1],'scores':scores}
                                                for name,entry in models.items()]}]}
            (folder/'course-pilot.json').write_text(json.dumps(pilot),encoding='utf8')
            with patch.object(speaker_policy,'MODELS',models):
                self.assertIn(('clip','a'*64),speaker_policy.load_hints(root))
                (folder/'WINTER.wav').write_bytes(b'changed')
                self.assertEqual(speaker_policy.load_hints(root),{})
                (folder/'WINTER.wav').write_bytes(b'WINTER')
                (model_folder/'two.onnx').write_bytes(b'changed')
                self.assertEqual(speaker_policy.load_hints(root),{})


if __name__ == '__main__':
    unittest.main()
