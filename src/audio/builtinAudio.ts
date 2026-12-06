/**
 * Vorab erzeugte Vorbild-Aufnahmen für die eigenen Inhalte der App
 * (Konjugation, Beispielpaket, Beispiele und Minimalpaare der Missionen).
 *
 * Die Dateien entstehen im Workflow „Vorbildstimme erzeugen“ mit einer neuronalen
 * Sprachsynthese, werden dort mit dem Phonem-Erkenner geprüft und liegen dann unter
 * public/tts/ (Schlüssel = Hash des normalisierten Textes). Verlagsinhalte bekommen
 * nie synthetisches Audio aus dieser Quelle; dort gilt die Lehrwerk-Aufnahme.
 */
import { ttsKey } from './ttsKey';

export { normalizeTtsText, ttsKey } from './ttsKey';

export type VoicePref = 'wechsel' | 'f' | 'm';

export interface BuiltinVoice {
  id: string;
  /** Anzeige, z. B. „Frauenstimme 1“ */
  label: string;
  gender: 'f' | 'm';
  /** Unterordner unter tts/ (leer = tts/ selbst) */
  dir: string;
  /** Schlüssel → Dateiname */
  files: Record<string, string>;
}

export interface BuiltinAudioManifest {
  voice: string;
  /** Quellenangabe der Stimmen (Lizenz der Trainingsdaten) */
  credit: string;
  format: string;
  /** Schlüssel → Dateiname der ersten Stimme (ältere Manifeste kennen nur diese) */
  files: Record<string, string>;
  /** alle Stimmen in Abspielreihenfolge (Frau, Mann, Frau, Mann …) */
  voices?: BuiltinVoice[];
}

const BASE = `${import.meta.env.BASE_URL}tts/`;
let manifestPromise: Promise<BuiltinAudioManifest | null> | null = null;
let voicePref: VoicePref = 'wechsel';
const turns = new Map<string, number>();

export function loadBuiltinManifest(): Promise<BuiltinAudioManifest | null> {
  manifestPromise ??= fetch(`${BASE}manifest.json`)
    .then((r) => (r.ok ? (r.json() as Promise<BuiltinAudioManifest>) : null))
    .catch(() => null);
  return manifestPromise;
}

/** Wird aus den Einstellungen gesetzt. */
export function setVoicePreference(pref: VoicePref): void {
  voicePref = pref;
}

export function manifestVoices(m: BuiltinAudioManifest): BuiltinVoice[] {
  return m.voices?.length ? m.voices : [{ id: 'standard', label: 'Standard', gender: 'f', dir: '', files: m.files }];
}

/**
 * Datei für einen Text: bei „wechsel“ reihum durch alle Stimmen, die den Text haben,
 * sonst reihum durch die Stimmen des gewählten Geschlechts (Rückfall: alle Stimmen).
 */
export function pickVoiceFile(m: BuiltinAudioManifest, key: string, pref: VoicePref, turn: number): string | null {
  const all = manifestVoices(m).filter((v) => v.files[key]);
  const own = pref === 'wechsel' ? all : all.filter((v) => v.gender === pref);
  const pool = own.length ? own : all;
  if (!pool.length) return null;
  const v = pool[turn % pool.length]!;
  return v.dir + v.files[key];
}

/** Vorbild-Aufnahme zu einem Text, falls vorhanden; jeder weitere Aufruf nimmt die nächste Stimme. */
export async function builtinAudio(text: string): Promise<Blob | null> {
  const m = await loadBuiltinManifest();
  if (!m) return null;
  const key = ttsKey(text);
  const turn = turns.get(key) ?? 0;
  const file = pickVoiceFile(m, key, voicePref, turn);
  if (!file) return null;
  turns.set(key, turn + 1);
  try {
    const r = await fetch(BASE + file);
    return r.ok ? await r.blob() : null;
  } catch {
    return null;
  }
}
