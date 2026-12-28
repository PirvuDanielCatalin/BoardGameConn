import type { NewGameSeed } from '../game-seed';
import { buildFamilySeeds, type FamilyConfig, type SeedBrief } from './compact-seed';

const CONFIG: FamilyConfig = {
  artKey: 'board',
  palette: { bg: '#24533f', accent: '#d9a441', ink: '#13251c', soft: '#f2f0df' },
  youtube: {
    id: 'oPW0jMG1DTM',
    title: 'Ark Nova Learn To Play In Less Than 18 Minutes',
    channel: 'Father of Games',
  },
  defaultPlayers: { min: 1, max: 4 },
  defaultPlayTime: { min: 90, max: 150 },
  defaultAge: 14,
  designer: 'Mathias Wigge',
  publisher: 'Feuerland Spiele / Capstone Games',
  complexity: 4,
  categoriesRo: ['Strategie', 'Gestionare', 'Construcție', 'Natură', 'Eurogame'],
  categoriesEn: ['Strategy', 'Management', 'Building', 'Nature', 'Eurogame'],
  descriptionRo:
    'Ark Nova este un eurogame amplu în care construiești un parc zoologic modern, coordonezi acțiuni cu putere variabilă și echilibrezi atracția publicului cu obiectivele de conservare.',
  descriptionEn:
    'Ark Nova is a deep eurogame in which you build a modern zoo, coordinate action cards with variable strength and balance visitor appeal with conservation goals.',
  ruleRo:
    'În fiecare tură alegi una dintre cele cinci cărți de acțiune și o execută la puterea coloanei curente; când o carte ajunge jos declanșezi o pauză, iar jocul se încheie când marcajele de atracție și conservare se întâlnesc.',
  ruleEn:
    'On each turn choose one of your five action cards and execute it at the strength of its current column; moving a card to the bottom triggers a break, and the game ends when the appeal and conservation markers meet.',
  componentsRo: [
    'Tablă de parc zoologic, cărți de acțiune și marcaje de atracție și conservare',
    'Cărți de animale, sponsori, proiecte de conservare, țigle și piese de amenajare',
  ],
  componentsEn: [
    'Zoo board, action cards and appeal and conservation markers',
    'Animal cards, sponsors, conservation projects, tiles and enclosure pieces',
  ],
  flowRo: [
    'Alege o carte de acțiune din cele cinci disponibile și aplică efectul la puterea coloanei curente.',
    'Construiește țarcuri, adaugă animale, atrage sponsori și finalizează proiecte de conservare pentru a crește atracția și conservarea.',
    'Când o carte ajunge în rândul de jos are loc o pauză: primești venituri, resetezi acțiunile și verifică dacă marcajele s-au întâlnit.',
  ],
  flowEn: [
    'Choose one of your five action cards and resolve its effect at the strength of its current column.',
    'Build enclosures, add animals, attract sponsors and complete conservation projects to raise appeal and conservation.',
    'When a card reaches the bottom row a break occurs: collect income, reset actions and check whether the markers have met.',
  ],
  scoringRo: 'Scorul final combină atracția vizitatorilor cu punctele de conservare: când marcajele se întâlnesc, diferența dintre ele decide câștigătorul.',
  scoringEn: 'Final scoring combines visitor appeal with conservation points: once the markers meet, the difference between them decides the winner.',
  tipsRo: [
    'Planifică două-trei ture în avans pentru a alinia puterea cărților de acțiune cu obiectivele de conservare.',
    'Nu ignora proiectele de conservare: ele oferă puncte decisive și deblochează animale valoroase.',
    'Construiește țarcuri înainte de a cumpăra animale mari, ca să nu blochezi acțiunile de atracție.',
  ],
  tipsEn: [
    'Plan two or three turns ahead to align action-card strength with your conservation objectives.',
    'Do not ignore conservation projects: they provide decisive points and unlock valuable animals.',
    'Build enclosures before acquiring large animals so you do not stall your appeal actions.',
  ],
  mistakesRo: [
    'Să cheltuiești toți banii pe animale și să rămâi fără resurse pentru țarcuri sau proiecte.',
    'Să declanșezi pauza fără să pregătești veniturile și acțiunile pentru runda următoare.',
    'Să uiți că puterea unei acțiuni depinde de poziția cărții și de îmbunătățirile deblocate.',
  ],
  mistakesEn: [
    'Spending all your money on animals and leaving nothing for enclosures or projects.',
    'Triggering a break without preparing income and actions for the next round.',
    'Forgetting that action strength depends on the card’s position and unlocked upgrades.',
  ],
  variantsRo: [
    'Se pot juca hărți de parc diferite, scenarii de obiective și variante pentru joc solo cu obiective de scor specifice.',
    'Pentru partide mai scurte, jucătorii pot alege un prag de final mai mic, conform regulamentului.',
  ],
  variantsEn: [
    'Players can use different zoo maps, objective scenarios and solo rules with dedicated scoring targets.',
    'For shorter sessions, players may agree on an earlier end threshold as allowed by the rulebook.',
  ],
  expansionNoteRo:
    'Extensie pentru Ark Nova: necesită jocul de bază {base} pentru a folosi componentele noi.',
  expansionNoteEn:
    'Ark Nova expansion: requires the base game {base} to use the new components.',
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

export const ARK_NOVA_SEEDS: NewGameSeed[] = buildFamilySeeds(CONFIG, [
  B(
    'ark-nova',
    'Ark Nova',
    'Construiește cel mai atrăgător parc zoologic, salvează specii și echilibrează atracția cu conservarea.',
    'Build the most appealing zoo, save species and balance visitor appeal against conservation.',
    { year: 2021 },
  ),
  B(
    'ark-nova-marine-worlds',
    'Ark Nova: Marine Worlds',
    'Extensia deschide oceanele: animale marine, acvarii, noi cărți de acțiune și opțiuni de conservare acvatică.',
    'The expansion opens the oceans: marine animals, aquariums, new action cards and aquatic conservation options.',
    { kind: 'expansion', requires: 'Ark Nova', year: 2023 },
  ),
  B(
    'ark-nova-zoo-map-pack-1',
    'Ark Nova: Zoo Map Pack 1',
    'Pachetul aduce hărți noi de parc zoologic cu amenajări și bonusuri de pornire diferite.',
    'The pack adds new zoo maps with different layouts and starting bonuses.',
    { kind: 'expansion', requires: 'Ark Nova', year: 2022 },
  ),
  B(
    'ark-nova-zoo-map-pack-2',
    'Ark Nova: Zoo Map Pack 2',
    'Al doilea pachet de hărți explorează configurații și strategii inedite pentru fiecare parc.',
    'The second map pack explores fresh configurations and strategies for each zoo.',
    { kind: 'expansion', requires: 'Ark Nova', year: 2023 },
  ),
]);
