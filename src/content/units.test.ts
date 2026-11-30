import { describe, expect, it } from 'vitest';
import { unitPacks } from './units';
import { toIpa } from '../phon/g2p';

describe('eigene Übungen je Unité', () => {
  const packs = unitPacks();

  it('benennt nur Lernjahr und Unité, ohne Lehrwerk- oder Verlagsnamen', () => {
    const all = JSON.stringify(packs).toLowerCase();
    for (const name of ['découvertes', 'decouvertes', 'klett']) expect(all).not.toContain(name);
    for (const p of packs) {
      expect(p.title).toMatch(/^Lernjahr \d$/);
      for (const l of p.lessons) expect(l.title).toMatch(/^Unité \d+ – /);
    }
  });

  it('hat je Unité 15–25 Einträge mit eindeutigen IDs', () => {
    for (const p of packs) {
      for (const l of p.lessons) {
        const ids = [...l.vocab.map((v) => v.id), ...l.texts.flatMap((t) => t.sentences.map((s) => s.id))];
        expect(ids.length).toBeGreaterThanOrEqual(15);
        expect(ids.length).toBeLessThanOrEqual(25);
        expect(new Set(ids).size).toBe(ids.length);
        const sections = new Set((l.sections ?? []).map((s) => s.id));
        for (const v of l.vocab) expect(sections.has(v.sectionId ?? '')).toBe(true);
      }
    }
  });

  it('lässt sich vollständig transkribieren; Kontrastpaare klingen verschieden', () => {
    for (const p of packs) {
      for (const l of p.lessons) {
        for (const v of l.vocab) {
          expect(toIpa(v.fr)).toMatch(/\S/);
          if (v.contrast) expect(toIpa(v.contrast)).not.toBe(toIpa(v.fr));
        }
        for (const t of l.texts) for (const s of t.sentences) expect(toIpa(s.fr)).toMatch(/\S/);
      }
    }
  });
});
