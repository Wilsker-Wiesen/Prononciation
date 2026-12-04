/**
 * Eigene Übungen je Lernjahr und Unité (eingebaut, frei weitergebbar).
 *
 * Alle Wörter, Sätze und Übersetzungen sind selbst formuliert. Der Wortschatz bleibt beim Grundwortschatz,
 * den Lernende bis zur jeweiligen Unité kennen; je Unité 15–25 Einträge mit einem Lautschwerpunkt.
 * Benennung nur nach Lernjahr und Unité, ohne Lehrwerk- oder Verlagsnamen.
 */
import { PACK_FORMAT_VERSION, type Pack } from '../types/content';

/** Bei inhaltlichen Änderungen erhöhen: Die Pakete werden dann neu installiert. */
export const UNITS_VERSION = 4;

export const UNITS_PACK_IDS = { lj1: 'pack_lj1', lj2: 'pack_lj2' } as const;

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
      {
        id: 'lj1_u3',
        title: 'Unité 3 – En famille',
        sections: [
          { id: 'u3_z', title: 's oder z? ils‿ont – ils sont' },
          { id: 'u3_nas', title: 'Nasale: an, en, on' },
          { id: 'u3_e', title: 'Offenes [ɛ]: è, ê, ai' },
        ],
        vocab: [
          { id: 'u3_01', fr: 'ils ont', de: 'sie haben', sectionId: 'u3_z', tags: ['liaison'], contrast: 'ils sont' },
          { id: 'u3_02', fr: 'elles sont', de: 'sie sind', sectionId: 'u3_z', contrast: 'elles ont' },
          { id: 'u3_03', fr: 'Nous avons une surprise.', de: 'Wir haben eine Überraschung.', sectionId: 'u3_z', tags: ['liaison'] },
          { id: 'u3_04', fr: 'Voilà nos invités.', de: 'Da sind unsere Gäste.', sectionId: 'u3_z', tags: ['liaison'] },
          { id: 'u3_05', fr: 'Ce sont vos amis ?', de: 'Sind das eure Freunde?', sectionId: 'u3_z', tags: ['liaison'] },
          { id: 'u3_06', fr: 'une maison', de: 'ein Haus', sectionId: 'u3_z' },
          { id: 'u3_07', fr: 'un enfant', de: 'ein Kind', sectionId: 'u3_nas', tags: ['nasal', 'liaison'] },
          { id: 'u3_08', fr: 'le grand-père', de: 'der Großvater', sectionId: 'u3_nas', tags: ['nasal'] },
          { id: 'u3_09', fr: 'maintenant', de: 'jetzt', sectionId: 'u3_nas', tags: ['nasal'] },
          { id: 'u3_10', fr: 'On mange en famille.', de: 'Wir essen mit der Familie.', sectionId: 'u3_nas', tags: ['nasal'] },
          { id: 'u3_11', fr: 'Bonjour, les enfants !', de: 'Hallo, Kinder!', sectionId: 'u3_nas', tags: ['nasal', 'liaison'] },
          { id: 'u3_12', fr: 'une mère', de: 'eine Mutter', sectionId: 'u3_e' },
          { id: 'u3_13', fr: 'un père', de: 'ein Vater', sectionId: 'u3_e' },
          { id: 'u3_14', fr: 'une fête', de: 'ein Fest', sectionId: 'u3_e' },
          { id: 'u3_15', fr: 'C’est très bien !', de: 'Das ist sehr gut!', sectionId: 'u3_e' },
          { id: 'u3_16', fr: 'Joyeux anniversaire !', de: 'Alles Gute zum Geburtstag!', sectionId: 'u3_e' },
        ],
        texts: [
          {
            id: 'lj1_u3_t1',
            title: 'Une fête surprise',
            sentences: [
              { id: 'u3_s1', fr: 'Aujourd’hui, c’est l’anniversaire de Malik.', de: 'Heute hat Malik Geburtstag.' },
              { id: 'u3_s2', fr: 'Les grands-parents préparent une fête.', de: 'Die Großeltern bereiten ein Fest vor.' },
              { id: 'u3_s3', fr: 'Lina invite les copains.', de: 'Lina lädt die Freunde ein.' },
              { id: 'u3_s4', fr: 'Voilà un gâteau avec onze bougies.', de: 'Hier ist ein Kuchen mit elf Kerzen.' },
              { id: 'u3_s5', fr: 'Malik arrive. Surprise !', de: 'Malik kommt. Überraschung!' },
              { id: 'u3_s6', fr: 'Les invités ont des cadeaux.', de: 'Die Gäste haben Geschenke.' },
              { id: 'u3_s7', fr: 'On mange le gâteau dans le jardin.', de: 'Wir essen den Kuchen im Garten.' },
            ],
          },
        ],
      },
      {
        id: 'lj1_u4',
        title: 'Unité 4 – Une journée',
        sections: [
          { id: 'u4_h', title: 'Stummes h: une heure' },
          { id: 'u4_r', title: 'r am Wortende hörbar' },
          { id: 'u4_al', title: 'aller: je vais, ils vont' },
        ],
        vocab: [
          { id: 'u4_01', fr: 'une heure', de: 'eine Stunde', sectionId: 'u4_h', tags: ['h-muet'] },
          { id: 'u4_02', fr: 'Quelle heure est-il ?', de: 'Wie spät ist es?', sectionId: 'u4_h', tags: ['h-muet'] },
          { id: 'u4_03', fr: 'Il est une heure.', de: 'Es ist ein Uhr.', sectionId: 'u4_h', tags: ['h-muet'] },
          { id: 'u4_04', fr: 'Le cours commence à huit heures.', de: 'Der Unterricht fängt um acht Uhr an.', sectionId: 'u4_h', tags: ['h-muet'] },
          { id: 'u4_05', fr: 'le soir', de: 'abends', sectionId: 'u4_r', tags: ['r'] },
          { id: 'u4_06', fr: 'toujours', de: 'immer', sectionId: 'u4_r', tags: ['r', 'u-ou'] },
          { id: 'u4_07', fr: 'un cauchemar', de: 'ein Albtraum', sectionId: 'u4_r', tags: ['r'] },
          { id: 'u4_08', fr: 'un rêve', de: 'ein Traum', sectionId: 'u4_r', tags: ['r'] },
          { id: 'u4_09', fr: 'Je rentre le soir.', de: 'Ich komme abends nach Hause.', sectionId: 'u4_r', tags: ['r'] },
          { id: 'u4_10', fr: 'Je vais au cinéma.', de: 'Ich gehe ins Kino.', sectionId: 'u4_al' },
          { id: 'u4_11', fr: 'Tu vas à la piscine ?', de: 'Gehst du ins Schwimmbad?', sectionId: 'u4_al' },
          { id: 'u4_12', fr: 'ils vont', de: 'sie gehen', sectionId: 'u4_al', contrast: 'il va' },
          { id: 'u4_13', fr: 'Nous allons au concert.', de: 'Wir gehen ins Konzert.', sectionId: 'u4_al', tags: ['liaison'] },
          { id: 'u4_14', fr: 'On y va !', de: 'Auf geht’s!', sectionId: 'u4_al', tags: ['liaison'] },
        ],
        texts: [
          {
            id: 'lj1_u4_t1',
            title: 'Une journée au collège',
            sentences: [
              { id: 'u4_s1', fr: 'Le matin, je vais au collège en bus.', de: 'Morgens fahre ich mit dem Bus zur Schule.' },
              { id: 'u4_s2', fr: 'D’abord, on a cours d’allemand.', de: 'Zuerst haben wir Deutsch.' },
              { id: 'u4_s3', fr: 'À midi, on mange à la cantine.', de: 'Mittags essen wir in der Kantine.' },
              { id: 'u4_s4', fr: 'L’après-midi, on a une interrogation écrite.', de: 'Nachmittags schreiben wir eine Klassenarbeit.' },
              { id: 'u4_s5', fr: 'Après les cours, je rentre à la maison.', de: 'Nach dem Unterricht gehe ich nach Hause.' },
              { id: 'u4_s6', fr: 'Tu es libre mercredi ?', de: 'Hast du am Mittwoch Zeit?' },
              { id: 'u4_s7', fr: 'Oui, on va à la piscine ensemble !', de: 'Ja, wir gehen zusammen ins Schwimmbad!' },
            ],
          },
        ],
      },
      {
        id: 'lj1_u5',
        title: 'Unité 5 – Le spectacle',
        sections: [
          { id: 'u5_pr', title: 'prendre: Plural am Stamm hörbar' },
          { id: 'u5_eur', title: 'Preise: Bindung vor euros' },
          { id: 'u5_u', title: 'u oder ou?' },
        ],
        vocab: [
          { id: 'u5_01', fr: 'il prend', de: 'er nimmt', sectionId: 'u5_pr', tags: ['3pl'], contrast: 'ils prennent' },
          { id: 'u5_02', fr: 'ils prennent', de: 'sie nehmen', sectionId: 'u5_pr', tags: ['3pl'], contrast: 'il prend' },
          { id: 'u5_03', fr: 'Je ne comprends pas.', de: 'Ich verstehe nicht.', sectionId: 'u5_pr', tags: ['nasal'] },
          { id: 'u5_04', fr: 'Vous prenez une crêpe ?', de: 'Nehmt ihr eine Crêpe?', sectionId: 'u5_pr' },
          { id: 'u5_05', fr: 'Nous prenons deux billets.', de: 'Wir nehmen zwei Eintrittskarten.', sectionId: 'u5_pr' },
          { id: 'u5_06', fr: 'Ça fait deux euros.', de: 'Das macht zwei Euro.', sectionId: 'u5_eur', tags: ['liaison'] },
          { id: 'u5_07', fr: 'six euros', de: 'sechs Euro', sectionId: 'u5_eur', tags: ['liaison'] },
          { id: 'u5_08', fr: 'neuf euros', de: 'neun Euro', sectionId: 'u5_eur' },
          { id: 'u5_09', fr: 'Combien coûte la glace ?', de: 'Wie viel kostet das Eis?', sectionId: 'u5_eur', tags: ['u-ou'] },
          { id: 'u5_10', fr: 'tu', de: 'du', sectionId: 'u5_u', tags: ['u-ou'], contrast: 'tout' },
          { id: 'u5_11', fr: 'tout le monde', de: 'alle', sectionId: 'u5_u', tags: ['u-ou'] },
          { id: 'u5_12', fr: 'une buvette', de: 'ein Getränkestand', sectionId: 'u5_u', tags: ['u-ou'] },
          { id: 'u5_13', fr: 'un jus de fruits', de: 'ein Fruchtsaft', sectionId: 'u5_u', tags: ['u-ou'] },
          { id: 'u5_14', fr: 'Tu as soif ?', de: 'Hast du Durst?', sectionId: 'u5_u', tags: ['u-ou'] },
          { id: 'u5_15', fr: 'Merci beaucoup !', de: 'Vielen Dank!', sectionId: 'u5_u', tags: ['u-ou'] },
        ],
        texts: [
          {
            id: 'lj1_u5_t1',
            title: 'À la buvette',
            sentences: [
              { id: 'u5_s1', fr: 'Ce soir, on va regarder le spectacle.', de: 'Heute Abend schauen wir uns die Vorstellung an.' },
              { id: 'u5_s2', fr: 'Avant, Malik a soif.', de: 'Vorher hat Malik Durst.' },
              { id: 'u5_s3', fr: 'Bonjour, je voudrais un jus de fruits, s’il vous plaît.', de: 'Guten Tag, ich hätte gern einen Fruchtsaft, bitte.' },
              { id: 'u5_s4', fr: 'Et avec ça ?', de: 'Sonst noch etwas?' },
              { id: 'u5_s5', fr: 'Une crêpe aussi. Ça fait combien ?', de: 'Auch eine Crêpe. Was macht das?' },
              { id: 'u5_s6', fr: 'Ça fait quatre euros.', de: 'Das macht vier Euro.' },
              { id: 'u5_s7', fr: 'Merci, et bon spectacle !', de: 'Danke, und viel Spaß bei der Vorstellung!' },
            ],
          },
        ],
      },
      {
        id: 'lj1_u6',
        title: 'Unité 6 – Au bord de la mer',
        sections: [
          { id: 'u6_adj', title: 'Femininum: Endkonsonant hörbar' },
          { id: 'u6_eu', title: 'Wetter: eu [ø]' },
          { id: 'u6_ill', title: 'ill und eil: [j]' },
        ],
        vocab: [
          { id: 'u6_01', fr: 'petite', de: 'klein (weiblich)', sectionId: 'u6_adj', contrast: 'petit' },
          { id: 'u6_02', fr: 'grande', de: 'groß (weiblich)', sectionId: 'u6_adj', contrast: 'grand' },
          { id: 'u6_03', fr: 'contente', de: 'froh (weiblich)', sectionId: 'u6_adj', tags: ['nasal'], contrast: 'content' },
          { id: 'u6_04', fr: 'blanche', de: 'weiß (weiblich)', sectionId: 'u6_adj', tags: ['nasal'], contrast: 'blanc' },
          { id: 'u6_05', fr: 'grise', de: 'grau (weiblich)', sectionId: 'u6_adj', contrast: 'gris' },
          { id: 'u6_06', fr: 'Il pleut.', de: 'Es regnet.', sectionId: 'u6_eu' },
          { id: 'u6_07', fr: 'un peu', de: 'ein wenig', sectionId: 'u6_eu' },
          { id: 'u6_08', fr: 'Il fait beau.', de: 'Es ist schönes Wetter.', sectionId: 'u6_eu' },
          { id: 'u6_09', fr: 'Il fait quel temps ?', de: 'Wie ist das Wetter?', sectionId: 'u6_eu' },
          { id: 'u6_10', fr: 'le soleil', de: 'die Sonne', sectionId: 'u6_ill' },
          { id: 'u6_11', fr: 'la vieille ville', de: 'die Altstadt', sectionId: 'u6_ill' },
          { id: 'u6_12', fr: 'une famille', de: 'eine Familie', sectionId: 'u6_ill' },
          { id: 'u6_13', fr: 'Je suis fatiguée.', de: 'Ich bin müde.', sectionId: 'u6_ill' },
        ],
        texts: [
          {
            id: 'lj1_u6_t1',
            title: 'Une sortie à la mer',
            sentences: [
              { id: 'u6_s1', fr: 'Aujourd’hui, il fait beau.', de: 'Heute ist schönes Wetter.' },
              { id: 'u6_s2', fr: 'On passe la journée à la plage.', de: 'Wir verbringen den Tag am Strand.' },
              { id: 'u6_s3', fr: 'Regarde, là-bas, un dauphin !', de: 'Schau mal, da drüben, ein Delfin!' },
              { id: 'u6_s4', fr: 'Il est petit, il est gris.', de: 'Er ist klein, er ist grau.' },
              { id: 'u6_s5', fr: 'Après, on visite la vieille ville.', de: 'Danach besichtigen wir die Altstadt.' },
              { id: 'u6_s6', fr: 'Lina est fatiguée, mais contente.', de: 'Lina ist müde, aber froh.' },
              { id: 'u6_s7', fr: 'Le soir, on rentre en bateau.', de: 'Abends fahren wir mit dem Boot zurück.' },
            ],
          },
        ],
      },
    ],
  };
}

export function lernjahr2Pack(): Pack {
  return {
    id: UNITS_PACK_IDS.lj2,
    title: 'Lernjahr 2',
    source: 'Eigene Übungen (keine Verlagsinhalte)',
    level: 'Lernjahr 2',
    author: 'Prononciation',
    rightsNote: 'Inhalte der App, frei verwendbar.',
    sortKey: 'lj2',
    formatVersion: PACK_FORMAT_VERSION,
    createdAt: now,
    updatedAt: now,
    lessons: [
      {
        id: 'lj2_u1',
        title: 'Unité 1 – Retour au collège',
        sections: [
          { id: 'l2u1_pl', title: 'Plural am Stamm hörbar' },
          { id: 'l2u1_beau', title: 'beau, bel, belle' },
          { id: 'l2u1_bet', title: 'Betonung am Ende der Wortgruppe' },
        ],
        vocab: [
          { id: 'l2u1_01', fr: 'il veut', de: 'er will', sectionId: 'l2u1_pl', tags: ['3pl'], contrast: 'ils veulent' },
          { id: 'l2u1_02', fr: 'elles peuvent', de: 'sie können', sectionId: 'l2u1_pl', tags: ['3pl'], contrast: 'elle peut' },
          { id: 'l2u1_03', fr: 'il lit', de: 'er liest', sectionId: 'l2u1_pl', tags: ['3pl'], contrast: 'ils lisent' },
          { id: 'l2u1_04', fr: 'elles écrivent', de: 'sie schreiben', sectionId: 'l2u1_pl', tags: ['3pl', 'liaison'], contrast: 'elle écrit' },
          { id: 'l2u1_05', fr: 'Nous voulons lire une BD.', de: 'Wir wollen einen Comic lesen.', sectionId: 'l2u1_pl' },
          { id: 'l2u1_06', fr: 'un beau pantalon', de: 'eine schöne Hose', sectionId: 'l2u1_beau' },
          { id: 'l2u1_07', fr: 'un bel anorak', de: 'ein schöner Anorak', sectionId: 'l2u1_beau' },
          { id: 'l2u1_08', fr: 'une belle robe', de: 'ein schönes Kleid', sectionId: 'l2u1_beau' },
          { id: 'l2u1_09', fr: 'un nouvel ami', de: 'ein neuer Freund', sectionId: 'l2u1_beau' },
          { id: 'l2u1_10', fr: 'Elle porte une nouvelle jupe.', de: 'Sie trägt einen neuen Rock.', sectionId: 'l2u1_beau' },
          { id: 'l2u1_11', fr: 'Elle a l’air triste.', de: 'Sie sieht traurig aus.', sectionId: 'l2u1_bet' },
          { id: 'l2u1_12', fr: 'Il est en colère.', de: 'Er ist wütend.', sectionId: 'l2u1_bet' },
          { id: 'l2u1_13', fr: 'C’est dommage !', de: 'Schade!', sectionId: 'l2u1_bet' },
          { id: 'l2u1_14', fr: 'le garçon qui porte des lunettes', de: 'der Junge, der eine Brille trägt', sectionId: 'l2u1_bet' },
          { id: 'l2u1_15', fr: 'le livre que je lis', de: 'das Buch, das ich lese', sectionId: 'l2u1_bet' },
          { id: 'l2u1_16', fr: 'le collège où on travaille', de: 'die Schule, in der wir arbeiten', sectionId: 'l2u1_bet' },
        ],
        texts: [
          {
            id: 'lj2_u1_t1',
            title: 'Le premier jour',
            sentences: [
              { id: 'l2u1_s1', fr: 'C’est la rentrée, et Lina est en forme.', de: 'Die Schule fängt wieder an, und Lina ist gut drauf.' },
              { id: 'l2u1_s2', fr: 'Elle porte une belle chemise bleue.', de: 'Sie trägt ein schönes blaues Hemd.' },
              { id: 'l2u1_s3', fr: 'Malik arrive en retard, comme toujours.', de: 'Malik kommt zu spät, wie immer.' },
              { id: 'l2u1_s4', fr: 'Il a l’air triste. Qu’est-ce qu’il y a ?', de: 'Er sieht traurig aus. Was ist los?' },
              { id: 'l2u1_s5', fr: 'Il ne trouve plus son cahier.', de: 'Er findet sein Heft nicht mehr.' },
              { id: 'l2u1_s6', fr: 'On peut chercher ensemble, si tu veux.', de: 'Wir können zusammen suchen, wenn du willst.' },
              { id: 'l2u1_s7', fr: 'Merci, tu es vraiment sympa !', de: 'Danke, du bist echt nett!' },
            ],
          },
        ],
      },
      {
        id: 'lj2_u2',
        title: 'Unité 2 – Sous la ville',
        sections: [
          { id: 'l2u2_dre', title: 'Verben auf -dre: Plural hörbar' },
          { id: 'l2u2_pc', title: 'Passé composé: je marche – j’ai marché' },
          { id: 'l2u2_eux', title: 'Endung -eux oder -euse' },
        ],
        vocab: [
          { id: 'l2u2_01', fr: 'il attend', de: 'er wartet', sectionId: 'l2u2_dre', tags: ['3pl'], contrast: 'ils attendent' },
          { id: 'l2u2_02', fr: 'elles entendent', de: 'sie hören', sectionId: 'l2u2_dre', tags: ['3pl', 'liaison'], contrast: 'elle entend' },
          { id: 'l2u2_03', fr: 'ils répondent', de: 'sie antworten', sectionId: 'l2u2_dre', tags: ['3pl'], contrast: 'il répond' },
          { id: 'l2u2_04', fr: 'J’entends un bruit.', de: 'Ich höre ein Geräusch.', sectionId: 'l2u2_dre' },
          { id: 'l2u2_05', fr: 'Attends-moi !', de: 'Warte auf mich!', sectionId: 'l2u2_dre' },
          { id: 'l2u2_06', fr: 'j’ai marché', de: 'ich bin gegangen', sectionId: 'l2u2_pc', contrast: 'je marche' },
          { id: 'l2u2_07', fr: 'Nous avons allumé la lampe.', de: 'Wir haben die Lampe angemacht.', sectionId: 'l2u2_pc', tags: ['liaison'] },
          { id: 'l2u2_08', fr: 'Hier, ils ont gagné le concours.', de: 'Gestern haben sie den Wettbewerb gewonnen.', sectionId: 'l2u2_pc', tags: ['liaison'] },
          { id: 'l2u2_09', fr: 'Tu as changé de chemin ?', de: 'Hast du den Weg gewechselt?', sectionId: 'l2u2_pc' },
          { id: 'l2u2_10', fr: 'Elle a continué seule.', de: 'Sie ist allein weitergegangen.', sectionId: 'l2u2_pc' },
          { id: 'l2u2_11', fr: 'mystérieuse', de: 'geheimnisvoll (weiblich)', sectionId: 'l2u2_eux', contrast: 'mystérieux' },
          { id: 'l2u2_12', fr: 'dangereux', de: 'gefährlich (männlich)', sectionId: 'l2u2_eux', contrast: 'dangereuse' },
          { id: 'l2u2_13', fr: 'courageuse', de: 'mutig (weiblich)', sectionId: 'l2u2_eux', contrast: 'courageux' },
          { id: 'l2u2_14', fr: 'Le tunnel est sombre et dangereux.', de: 'Der Tunnel ist dunkel und gefährlich.', sectionId: 'l2u2_eux' },
        ],
        texts: [
          {
            id: 'lj2_u2_t1',
            title: 'Dans le souterrain',
            sentences: [
              { id: 'l2u2_s1', fr: 'Hier soir, nous avons visité un tunnel secret.', de: 'Gestern Abend haben wir einen geheimen Tunnel besichtigt.' },
              { id: 'l2u2_s2', fr: 'Le guide a allumé une lampe.', de: 'Der Führer hat eine Lampe angemacht.' },
              { id: 'l2u2_s3', fr: 'Tout à coup, Malik entend un bruit.', de: 'Plötzlich hört Malik ein Geräusch.' },
              { id: 'l2u2_s4', fr: 'Beurk, un rat !', de: 'Igitt, eine Ratte!' },
              { id: 'l2u2_s5', fr: 'Moi, j’ai peur, mais Lina continue.', de: 'Ich habe Angst, aber Lina geht weiter.' },
              { id: 'l2u2_s6', fr: 'Elle est vraiment courageuse.', de: 'Sie ist wirklich mutig.' },
              { id: 'l2u2_s7', fr: 'Après une heure, nous avons retrouvé la lumière.', de: 'Nach einer Stunde haben wir das Licht wiedergefunden.' },
            ],
          },
        ],
      },
    ],
  };
}

export function unitPacks(): Pack[] {
  return [lernjahr1Pack(), lernjahr2Pack()];
}
