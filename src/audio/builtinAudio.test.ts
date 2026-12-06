import { describe, expect, it } from 'vitest';
import { pickVoiceFile, type BuiltinAudioManifest } from './builtinAudio';

const m: BuiltinAudioManifest = {
  voice: 'test',
  credit: '',
  format: 'mp3',
  files: { a: 'a.mp3', b: 'b.mp3' },
  voices: [
    { id: 'f1', label: 'Frau 1', gender: 'f', dir: '', files: { a: 'a.mp3', b: 'b.mp3' } },
    { id: 'm1', label: 'Mann 1', gender: 'm', dir: 'm1/', files: { a: 'a.mp3' } },
    { id: 'f2', label: 'Frau 2', gender: 'f', dir: 'f2/', files: { a: 'a.mp3' } },
  ],
};

describe('Vorbildstimme wählen', () => {
  it('wechselt reihum durch alle Stimmen', () => {
    expect([0, 1, 2, 3].map((t) => pickVoiceFile(m, 'a', 'wechsel', t))).toEqual(['a.mp3', 'm1/a.mp3', 'f2/a.mp3', 'a.mp3']);
  });
  it('bleibt beim gewählten Geschlecht', () => {
    expect([0, 1].map((t) => pickVoiceFile(m, 'a', 'f', t))).toEqual(['a.mp3', 'f2/a.mp3']);
    expect(pickVoiceFile(m, 'a', 'm', 5)).toBe('m1/a.mp3');
  });
  it('fällt auf vorhandene Stimmen zurück', () => {
    expect(pickVoiceFile(m, 'b', 'm', 0)).toBe('b.mp3');
    expect(pickVoiceFile(m, 'x', 'wechsel', 0)).toBeNull();
  });
  it('versteht alte Manifeste ohne Stimmenliste', () => {
    expect(pickVoiceFile({ ...m, voices: undefined }, 'b', 'wechsel', 3)).toBe('b.mp3');
  });
});
