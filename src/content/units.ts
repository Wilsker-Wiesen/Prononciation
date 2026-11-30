/**
 * Eigene Übungen je Lernjahr und Unité (eingebaut, frei weitergebbar).
 *
 * Alle Wörter, Sätze und Übersetzungen sind selbst formuliert. Der Wortschatz bleibt beim Grundwortschatz,
 * den Lernende bis zur jeweiligen Unité kennen; je Unité 15–25 Einträge mit einem Lautschwerpunkt.
 * Benennung nur nach Lernjahr und Unité, ohne Lehrwerk- oder Verlagsnamen.
 */
import { PACK_FORMAT_VERSION, type Pack } from '../types/content';

/** Bei inhaltlichen Änderungen erhöhen: Die Pakete werden dann neu installiert. */
export const UNITS_VERSION = 1;

export const UNITS_PACK_IDS = { lj1: 'pack_lj1' } as const;

const now = '2026-11-30T00:00:00.000Z';

export function lernjahr1Pack(): Pack {
  return {
    id: UNITS_PACK_IDS.lj1,
    title: 'Lernjahr 1',
    source: 'Eigene Übungen (keine Verlagsinhalte)',
    level: 'Lernjahr 1',
    author: 'Prononciation',
    rightsNote: 'Inhalte der App, frei verwendbar.',
    sortKey: 'lj1',
    formatVersion: PACK_FORMAT_VERSION,
    createdAt: now,
    updatedAt: now,
    lessons: [
      {
        id: 'lj1_u1',
        title: 'Unité 1 – Dans le quartier',
        sections: [
          { id: 'u1_nas', title: 'Nasale: un, on, an' },
          { id: 'u1_u', title: 'u oder ou?' },
          { id: 'u1_end', title: 'Stumme Endungen' },
        ],
        vocab: [
          { id: 'u1_01', fr: 'un garçon', de: 'ein Junge', sectionId: 'u1_nas', tags: ['nasal'] },
          { id: 'u1_02', fr: 'un copain', de: 'ein Freund', sectionId: 'u1_nas', tags: ['nasal'], contrast: 'une copine' },
          { id: 'u1_03', fr: 'une voisine', de: 'eine Nachbarin', sectionId: 'u1_nas', tags: ['nasal'], contrast: 'un voisin' },
          { id: 'u1_04', fr: 'Bonjour, maman !', de: 'Hallo, Mama!', sectionId: 'u1_nas', tags: ['nasal'] },
          { id: 'u1_05', fr: 'Il a onze ans.', de: 'Er ist elf Jahre alt.', sectionId: 'u1_nas', tags: ['nasal'] },
          { id: 'u1_06', fr: 'On est dans un parc.', de: 'Wir sind in einem Park.', sectionId: 'u1_nas', tags: ['nasal', 'liaison'] },
          { id: 'u1_07', fr: 'une rue', de: 'eine Straße', sectionId: 'u1_u', tags: ['u-ou'] },
          { id: 'u1_08', fr: 'la tour Eiffel', de: 'der Eiffelturm', sectionId: 'u1_u', tags: ['u-ou'] },
          { id: 'u1_09', fr: 'Salut, tu es là ?', de: 'Hallo, bist du da?', sectionId: 'u1_u', tags: ['u-ou'] },
          { id: 'u1_10', fr: 'Tu es où ?', de: 'Wo bist du?', sectionId: 'u1_u', tags: ['u-ou'] },
          { id: 'u1_11', fr: 'un chat', de: 'eine Katze', sectionId: 'u1_end', tags: ['stumme-endung'] },
          { id: 'u1_12', fr: 'Paris', de: 'Paris', sectionId: 'u1_end', tags: ['stumme-endung'] },
          { id: 'u1_13', fr: 'un quartier', de: 'ein Stadtviertel', sectionId: 'u1_end', tags: ['stumme-endung'] },
          { id: 'u1_14', fr: 'un perroquet', de: 'ein Papagei', sectionId: 'u1_end', tags: ['stumme-endung'] },
          { id: 'u1_15', fr: 'D’accord !', de: 'Einverstanden!', sectionId: 'u1_end', tags: ['stumme-endung'] },
          { id: 'u1_16', fr: 'Il est sympa.', de: 'Er ist nett.', sectionId: 'u1_end', tags: ['stumme-endung'] },
        ],
        texts: [
          {
            id: 'lj1_u1_t1',
            title: 'Un tour dans le quartier',
            sentences: [
              { id: 'u1_s1', fr: 'Salut, je m’appelle Lina.', de: 'Hallo, ich heiße Lina.' },
              { id: 'u1_s2', fr: 'Je suis dans le parc avec Malik.', de: 'Ich bin mit Malik im Park.' },
              { id: 'u1_s3', fr: 'Malik est un copain.', de: 'Malik ist ein Freund.' },
              { id: 'u1_s4', fr: 'Regarde, là, c’est un chat !', de: 'Schau mal, da ist eine Katze!' },
              { id: 'u1_s5', fr: 'Mais non, c’est un perroquet !', de: 'Aber nein, das ist ein Papagei!' },
              { id: 'u1_s6', fr: 'On fait un tour dans le quartier ?', de: 'Drehen wir eine Runde durchs Viertel?' },
              { id: 'u1_s7', fr: 'D’accord, allez, viens !', de: 'Einverstanden, los, komm!' },
            ],
          },
        ],
      },
      {
        id: 'lj1_u2',
        title: 'Unité 2 – Loisirs et collège',
        sections: [
          { id: 'u2_e', title: 'Endung -er, -é, -ez: [e]' },
          { id: 'u2_pl', title: 'Plural: hörbar oder nicht?' },
          { id: 'u2_chj', title: 'ch [ʃ] und j [ʒ]' },
        ],
        vocab: [
          { id: 'u2_01', fr: 'chanter', de: 'singen', sectionId: 'u2_e' },
          { id: 'u2_02', fr: 'danser', de: 'tanzen', sectionId: 'u2_e' },
          { id: 'u2_03', fr: 'travailler', de: 'arbeiten', sectionId: 'u2_e' },
          { id: 'u2_04', fr: 'une idée', de: 'eine Idee', sectionId: 'u2_e' },
          { id: 'u2_05', fr: 'Vous écoutez ?', de: 'Hört ihr zu?', sectionId: 'u2_e', tags: ['liaison'] },
          { id: 'u2_06', fr: 'Ils aiment le sport.', de: 'Sie mögen Sport.', sectionId: 'u2_pl', tags: ['liaison'], contrast: 'Il aime le sport.' },
          { id: 'u2_07', fr: 'Elles adorent la danse.', de: 'Sie lieben das Tanzen.', sectionId: 'u2_pl', tags: ['liaison'], contrast: 'Elle adore la danse.' },
          { id: 'u2_08', fr: 'Ils jouent au foot.', de: 'Sie spielen Fußball (klingt wie „il joue“).', sectionId: 'u2_pl', tags: ['endung-ent'] },
          { id: 'u2_09', fr: 'Elles détestent le rap.', de: 'Sie können Rap nicht ausstehen.', sectionId: 'u2_pl', tags: ['endung-ent'] },
          { id: 'u2_10', fr: 'Je cherche un stylo.', de: 'Ich suche einen Kuli.', sectionId: 'u2_chj', tags: ['ch'] },
          { id: 'u2_11', fr: 'Je joue au ping-pong.', de: 'Ich spiele Tischtennis.', sectionId: 'u2_chj', tags: ['j'] },
          { id: 'u2_12', fr: 'une chanson', de: 'ein Lied', sectionId: 'u2_chj', tags: ['ch', 'nasal'] },
          { id: 'u2_13', fr: 'la chambre', de: 'das Zimmer', sectionId: 'u2_chj', tags: ['ch', 'nasal'] },
          { id: 'u2_14', fr: 'Tu chantes avec moi ?', de: 'Singst du mit mir?', sectionId: 'u2_chj', tags: ['ch'] },
        ],
        texts: [
          {
            id: 'lj1_u2_t1',
            title: 'Au club',
            sentences: [
              { id: 'u2_s1', fr: 'Qu’est-ce que tu fais ?', de: 'Was machst du?' },
              { id: 'u2_s2', fr: 'Je regarde une BD dans la cour.', de: 'Ich schaue mir auf dem Hof einen Comic an.' },
              { id: 'u2_s3', fr: 'Tu aimes la musique ?', de: 'Magst du Musik?' },
              { id: 'u2_s4', fr: 'Oui, j’adore le hip-hop et la pop.', de: 'Ja, ich liebe Hip-Hop und Pop.' },
              { id: 'u2_s5', fr: 'Au club, on prépare une pièce de théâtre.', de: 'In der AG bereiten wir ein Theaterstück vor.' },
              { id: 'u2_s6', fr: 'On danse et on chante ensemble.', de: 'Wir tanzen und singen zusammen.' },
              { id: 'u2_s7', fr: 'Désolé, plus tard, je travaille.', de: 'Tut mir leid, später, ich arbeite.' },
            ],
          },
        ],
      },
    ],
  };
}

export function unitPacks(): Pack[] {
  return [lernjahr1Pack()];
}
