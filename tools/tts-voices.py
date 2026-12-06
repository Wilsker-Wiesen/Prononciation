#!/usr/bin/env python3
"""
Prüft lokal erzeugte Vorbild-Aufnahmen mit dem Phonem-Erkenner und übernimmt sie nach public/tts/.

  python3 tools/tts-voices.py --texts texts.json \\
      --voice f1:f:Frauenstimme 1::takes/siwis \\
      --voice m1:m:Männerstimme 1:m1/:takes/cml2114,takes/cml2114_r1 ...

Je Stimme: id:geschlecht:anzeige:unterordner:aufnahmeordner[,weitere Durchgänge]. Je Text gilt der Durchgang
mit der höchsten Prüfpunktzahl. Ein Text kommt nur mit ≥ --min Punkten in eine Zusatzstimme; die erste Stimme
behält bereits vorhandene, nachgehörte Dateien (public/tts/manifest.json; Ausnahme: --ersetzen). Texte ohne
Aufnahme ≥ --min stehen in der Prüfliste; die App spielt dort eine andere Stimme.
"""
import argparse
import json
import os
import subprocess

ap = argparse.ArgumentParser()
ap.add_argument('--texts', required=True)
ap.add_argument('--voice', action='append', required=True)
ap.add_argument('--min', type=float, default=80)
ap.add_argument('--out', default='public/tts')
ap.add_argument('--ersetzen', default='', help='Schlüssel (Komma), deren vorhandene Datei der ersten Stimme ersetzt wird')
ap.add_argument('--credit', default='Stimmen: Piper fr_FR-siwis-medium (SIWIS French Speech Synthesis Database, '
                'University of Edinburgh, CC BY 4.0); Kyutai Pocket TTS (CC BY 4.0) mit Referenzstimmen aus CML-TTS (CC BY 4.0); '
                'ergänzend Kokoro-82M (Apache 2.0), Stimme ff_siwis')
args = ap.parse_args()

MODEL = 'public/models/wav2vec2-french-phonemizer.onnx'
VOCAB = 'public/models/wav2vec2-french-phonemizer.vocab.json'
# apad=pad_len statt pad_dur: läuft auch mit älterem ffmpeg (3300 Abtastwerte ≈ 0,15 s bei 22,05 kHz)
FILTER = ('silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:'
          'start_threshold=-50dB,areverse,adelay=80,apad=pad_len=3300')
texts = {r['key']: r['text'] for r in json.load(open(args.texts, encoding='utf-8'))}


def scores(take: str) -> dict:
    rep = take.rstrip('/') + '.report.json'
    if not os.path.exists(rep):
        subprocess.run(['npx', 'tsx', 'tools/validate-model.mjs', '--model', MODEL, '--vocab', VOCAB, '--audio-dir', take,
                        '--manifest', args.texts, '--report', rep, '--min-mean', '0'], check=True, stdout=subprocess.DEVNULL)
    return {r['key']: r['overall'] for r in json.load(open(rep, encoding='utf-8'))['rows']}


man_path = os.path.join(args.out, 'manifest.json')
old = json.load(open(man_path, encoding='utf-8')) if os.path.exists(man_path) else {'files': {}}
voices, lines = [], []
for i, spec in enumerate(args.voice):
    vid, gender, label, sub, takes = spec.split(':')
    best = {}
    for take in takes.split(','):
        for key, sc in scores(take).items():
            if key in texts and sc > best.get(key, (-1, ''))[0]:
                best[key] = (sc, take)
    replace = set(filter(None, args.ersetzen.split(',')))
    files = {k: f for k, f in old['files'].items() if k not in replace} if i == 0 else {}
    os.makedirs(os.path.join(args.out, sub), exist_ok=True)
    weak = []
    for key in texts:
        if i == 0 and key in files:
            continue
        sc, take = best.get(key, (0, ''))
        if not take or sc < args.min:
            weak.append((sc, texts[key]))
            continue
        dst = os.path.join(args.out, sub, key + '.mp3')
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', os.path.join(take, key + '.wav'), '-af', FILTER,
                        '-ac', '1', '-ar', '24000', '-b:a', '48k', dst], check=True)
        files[key] = key + '.mp3'
    vals = [best[k][0] for k in texts if k in best]
    lines.append(f'{label} ({vid}): {len(files)} von {len(texts)} Texten, Mittel {sum(vals) / max(1, len(vals)):.1f} Punkte')
    lines += [f'  {sc:5.0f}  {t}' for sc, t in sorted(weak)]
    voices.append({'id': vid, 'label': label, 'gender': gender, 'dir': sub, 'files': files})

json.dump({'voice': '+'.join(v['id'] for v in voices), 'credit': args.credit, 'format': 'mp3', 'files': voices[0]['files'],
           'voices': voices}, open(man_path, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
with open(os.path.join(args.out, 'PRUEFLISTE.txt'), 'w', encoding='utf-8') as f:
    f.write(f'Vorbildstimmen (Mindestwert {args.min:.0f}; aufgeführt sind Texte ohne Aufnahme dieser Stimme)\n\n')
    f.write('\n'.join(lines) + '\n')
print(open(os.path.join(args.out, 'PRUEFLISTE.txt'), encoding='utf-8').read())
