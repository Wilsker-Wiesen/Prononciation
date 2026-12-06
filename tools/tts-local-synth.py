#!/usr/bin/env python3
"""
Erzeugt Vorbild-Aufnahmen lokal mit den Stimmen der Hörverstehens-App EQT (Jans Mac).

  ~/Developer/EQT/.venv/bin/python tools/tts-local-synth.py texts.json ausgabe/ STIMME [nur-schluessel.txt]

STIMME wie in EQT (tools/vertone.py): «fr_FR-siwis-medium» (Piper) oder «pocket:cml2114» (Kyutai Pocket TTS,
Klonstimme aus CML-TTS, CC BY 4.0; klanglich an siwis angeglichen). Lautheit −22 LUFS.
Modelle liegen in EQT/.stimmen (nicht in diesem Repository). Ohne Schlüsselliste werden vorhandene
Dateien übersprungen; mit Liste werden genau diese Texte (neu) erzeugt.
Danach prüfen und übernehmen mit tools/tts-voices.py.
"""
import os
import json, sys, wave
from pathlib import Path
sys.path.insert(0, os.path.expanduser(os.environ.get('EQT_TOOLS', '~/Developer/EQT/tools')))
import vertone as v
texts, out, spec = sys.argv[1], Path(sys.argv[2]), sys.argv[3]
only = set(Path(sys.argv[4]).read_text().split()) if len(sys.argv) > 4 else None
rows = json.load(open(texts, encoding='utf-8'))
out.mkdir(parents=True, exist_ok=True)
n = 0
for r in rows:
    if only is not None and r['key'] not in only: continue
    f = out / f"{r['key']}.wav"
    if f.exists() and only is None: continue
    sr, x = v.sprich(spec, r['text'])
    x = v.angleichen(x, sr)
    with wave.open(str(f), 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(x.tobytes())
    n += 1
    if n % 50 == 0: print(spec, n, flush=True)
print(spec, 'fertig', n, flush=True)
