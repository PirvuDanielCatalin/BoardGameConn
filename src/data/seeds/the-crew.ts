import type { NewGameSeed } from '../game-seed';
import { buildFamilySeeds, type FamilyConfig, type SeedBrief } from './compact-seed';

const CONFIG: FamilyConfig = {
  artKey: 'expedition',
  palette: { bg: '#122b4f', accent: '#5cc8c1', ink: '#081525', soft: '#eef8ff' },
  youtube: {
    id: 'f9ruNhiIXy4',
    title: 'How to Play The Crew: The Quest For Planet Nine',
    channel: 'Roll For Crit',
  },
  defaultPlayers: { min: 3, max: 5 },
  defaultPlayTime: { min: 20, max: 20 },
  defaultAge: 10,
  designer: 'Thomas Sing',
  publisher: 'KOSMOS',
  complexity: 2,
  categoriesRo: ['Cooperativ', 'Levele', 'Cărți', 'Campanie'],
  categoriesEn: ['Cooperative', 'Trick-Taking', 'Card Game', 'Campaign'],
  descriptionRo:
    'The Crew este un joc cooperativ de trick-taking în care echipajul trebuie să îndeplinească misiuni precis definite, comunicând doar prin indicii limitate și ordinea cărților jucate.',
  descriptionEn:
    'The Crew is a cooperative trick-taking game in which the crew must complete precisely defined tasks while communicating only through limited signals and the order of played cards.',
  ruleRo:
    'Fiecare jucător primește o mână, iar echipajul trebuie să câștige anumite levate cu jucătorul potrivit; poți comunica o singură informație despre o carte la începutul misiunii și trebuie să respecți regulile de urmare a culorii.',
  ruleEn:
    'Each player receives a hand and the crew must win specific tricks with the right player; you may communicate only one piece of information about one card at the start of a mission and must follow suit.',
  componentsRo: [
    'Pachet de cărți cu patru culori și valori numerotate',
    'Cărți de misiune, jetoane de comunicare și jurnalul campaniei',
  ],
  componentsEn: [
    'Deck of cards in four suits with numbered values',
    'Mission cards, communication tokens and the campaign logbook',
  ],
  flowRo: [
    'Citește misiunea, împarte cărțile și fiecare jucător poate plasa un jeton de comunicare pe o carte.',
    'Joacă levate respectând culoarea cerută; jucătorul cu cea mai mare carte câștigă levata.',
    'La finalul misiunii verificați dacă toate obiectivele au fost îndeplinite și continuați campania.',
  ],
  flowEn: [
    'Read the mission, deal the hands and let each player place one communication token on a card.',
    'Play tricks following the led suit; the highest card wins the trick.',
    'At mission end check whether every objective was met and continue the campaign.',
  ],
  scoringRo: 'Misiunile se câștigă sau se pierd în funcție de îndeplinirea obiectivelor; campania avansează pe măsură ce echipajul rezolvă tot mai multe misiuni.',
  scoringEn: 'Missions are won or lost according to whether the objectives are met; the campaign advances as the crew clears more missions.',
  tipsRo: [
    'Comunică doar informația esențială: o singură carte bine semnalată poate salva întreaga misiune.',
    'Numără cărțile rămase și urmărește cine deține cărțile mari pentru a planifica levatele.',
    'Nu te grăbi să câștigi levate: uneori obiectivul cere ca un anumit coleg să ia levata.',
  ],
  tipsEn: [
    'Communicate only essential information: one well-signalled card can save the whole mission.',
    'Count the remaining cards and track who holds the high cards to plan the tricks.',
    'Do not rush to win tricks: sometimes an objective requires a specific teammate to take one.',
  ],
  mistakesRo: [
    'Să joci o carte din altă culoare când ai culoarea cerută în mână.',
    'Să oferi mai multe informații decât permite un singur jeton de comunicare.',
    'Să uiți că ordinea de joc și rolul fiecărui obiectiv contează pentru reușita misiunii.',
  ],
  mistakesEn: [
    'Playing off-suit while holding a card of the led suit.',
    'Giving more information than a single communication token allows.',
    'Forgetting that play order and who completes each task matter for the mission.',
  ],
  variantsRo: [
    'Campania poate fi jucată în ordine sau misiunile pot fi alese liber pentru partide scurte.',
    'Regulile de dificultate pot fi ajustate prin alegerea misiunilor cu obiective multiple.',
  ],
  variantsEn: [
    'Play the campaign in order or choose missions freely for short sessions.',
    'Adjust difficulty by selecting missions with multiple objectives.',
  ],
  expansionNoteRo:
    'Joc autonom din seria The Crew; poate fi jucat independent sau combinat cu alte componente doar conform regulamentului.',
  expansionNoteEn:
    'A standalone game in The Crew series; play it on its own or combine components only as the rulebook allows.',
};

const B = (
  slug: string,
  name: string,
  taglineRo: string,
  taglineEn: string,
  extra: Partial<SeedBrief> = {},
): SeedBrief => ({
  slug,
  name,
  taglineRo,
  taglineEn,
  descriptionRo: taglineRo,
  descriptionEn: taglineEn,
  ruleRo: taglineRo,
  ruleEn: taglineEn,
  ...extra,
});

export const THE_CREW_SEEDS: NewGameSeed[] = buildFamilySeeds(CONFIG, [
  B(
    'the-crew',
    'The Crew: The Quest for Planet Nine',
    'Echipajul trebuie să găsească planeta nouă îndeplinind 50 de misiuni cooperative de trick-taking.',
    'The crew must find the new planet by completing 50 cooperative trick-taking missions.',
    { year: 2019, aliases: ['the crew quest for planet nine'] },
  ),
  B(
    'the-crew-mission-deep-sea',
    'The Crew: Mission Deep Sea',
    'Misiunea scufundă echipajul în adâncuri, cu obiective variate și povestea unei expediții pierdute.',
    'The mission plunges the crew into the deep sea with varied objectives and the story of a lost expedition.',
    { kind: 'spin-off', year: 2021 },
  ),
  B(
    'the-crew-family-adventure',
    'The Crew: Family Adventure',
    'Versiunea de familie a jocului cooperativ aduce reguli simplificate și misiuni potrivite tuturor vârstelor.',
    'The family version of the cooperative game brings simplified rules and missions for all ages.',
    { kind: 'spin-off', year: 2024, players: { min: 2, max: 5 }, age: 8 },
  ),
  B(
    'the-crew-journey-to-the-ends-of-the-earth',
    'The Crew: Journey to the Ends of the Earth',
    'A treia mare expediție aduce 104 cărți de misiune, un jurnal de călătorie și 25 de etape pline de tensiune.',
    'The third major expedition brings 104 task cards, a travel logbook and 25 tense stages.',
    { kind: 'spin-off', year: 2026, playTime: { min: 20, max: 30 } },
  ),
]);
