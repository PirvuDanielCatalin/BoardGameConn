import type { NewGameSeed } from './game-seed';
import { NEW_SEEDS } from './catalog-seeds';

export type GameComplexity = 1 | 2 | 3 | 4 | 5;

export type ArtKey =
  | 'cards-wild'
  | 'cards-reverse'
  | 'meeples'
  | 'azulejos'
  | 'charades'
  | 'birds'
  | 'fish'
  | 'dragons'
  | 'deck'
  | 'trains'
  | 'music'
  | 'misery'
  | 'dwarves'
  | 'gems'
  | 'kittens'
  | 'wonders'
  | 'expedition'
  | 'virus'
  | 'unicorn'
  | 'masks'
  | 'poker'
  | 'board';

export interface GamePalette {
  bg: string;
  accent: string;
  ink: string;
  soft: string;
}

export interface Game {
  slug: string;
  name: string;
  aliases?: string[];
  tagline: string;
  description: string;
  players: { min: number; max: number };
  playTime: { min: number; max: number };
  age: number;
  year?: number;
  designer: string;
  publisher: string;
  complexity: GameComplexity;
  complexityLabel: string;
  categories: string[];
  artKey: ArtKey;
  palette: GamePalette;
  youtube: { id: string; title: string; channel: string };
  components: string[];
  setup: string[];
  turns: { title: string; text: string }[];
  rules: { title: string; text: string }[];
  scoring: string[];
  tips: string[];
  mistakes: string[];
  variants: string[];
  note?: string;
}

export const GAMES: Game[] = [
  {
    slug: 'uno',
    name: 'UNO',
    aliases: ['uno clasic', 'uno original'],
    tagline: 'Clasicul cu cărți colorate: potrivește culoarea sau numărul și scapă primul de cărți.',
    description:
      'UNO este jocul de cărți în care fiecare tură trebuie să potrivești culoarea, numărul sau simbolul cărții de sus. Cărțile speciale întorc jocul, sar peste jucători și aduc penalități, iar primul care rămâne fără cărți câștigă mâna.',
    players: { min: 2, max: 10 },
    playTime: { min: 30, max: 30 },
    age: 7,
    year: 1971,
    designer: 'Merle Robbins',
    publisher: 'Mattel',
    complexity: 1,
    complexityLabel: 'Ușor',
    categories: ['Familie', 'Cărți', 'Petrecere'],
    artKey: 'cards-wild',
    palette: { bg: '#d94f3d', accent: '#efb640', ink: '#16231c', soft: '#fff3d6' },
    youtube: {
      id: 'SVHksNjjhUI',
      title: 'UNO - How To Play Correctly! - A Full Tutorial',
      channel: 'Watch It Played',
    },
    components: [
      '108 cărți în ediția clasică: 76 numerotate (0–9, patru culori), 24 de acțiune (Skip, Reverse, Draw Two — câte 2 pe culoare), 4 Wild și 4 Wild Draw Four',
      'Unele ediții recente au 112 cărți (inclusiv cărți blank sau Wild Draw Six) — verifică lista din cutia ta',
      'Regulament și carnețel de scor',
    ],
    setup: [
      'Amestecă bine toate cărțile și împarte câte 7 fiecărui jucător.',
      'Pune restul cărților cu fața în jos ca teanc de tragere și întoarce prima carte lângă el, ca punct de pornire pentru groapa de aruncare.',
      'Dacă prima carte întoarsă este Wild Draw Four, pune-o înapoi în teanc și întoarce alta. Wild simplu, Skip, Reverse sau Draw Two se aplică imediat (regulile exacte diferă ușor între ediții: de exemplu, la Reverse pornește jucătorul din dreapta, iar la Skip primul jucător este sărit).',
      'Jucătorul din stânga celui care a împărțit începe primul, iar jocul continuă în sensul acelor de ceasornic.',
    ],
    turns: [
      {
        title: '1. Potrivește sau trage',
        text: 'Joacă o carte care se potrivește cu cea de sus prin culoare, număr sau simbol. Dacă nu ai nicio carte potrivită, trage una din teanc; dacă este jucabilă, o poți juca imediat.',
      },
      {
        title: '2. Aplică efectul cărții',
        text: 'Skip sare peste următorul jucător, Reverse schimbă direcția jocului, Draw Two îl face pe următorul să tragă 2 cărți și să-și piardă tura, iar Wild îți lasă libertatea să alegi culoarea care continuă.',
      },
      {
        title: '3. Spune „UNO!”',
        text: 'Când rămâi cu o singură carte, trebuie să anunți „UNO!” înainte de a o juca. Dacă uiți și te prinde un adversar înainte ca următorul jucător să înceapă tura, tragi 2 cărți (unele ediții vechi spun 4 — respectă regulamentul cutiei tale).',
      },
      {
        title: '4. Încheie mâna',
        text: 'Primul jucător care rămâne fără cărți câștigă mâna. Dacă teancul se termină, amestecă din nou cărțile aruncate și continuă.',
      },
    ],
    rules: [
      {
        title: 'Wild',
        text: 'Se poate juca pe orice carte. Jucătorul alege una dintre cele patru culori, iar jocul continuă cu acea culoare.',
      },
      {
        title: 'Wild Draw Four',
        text: 'Următorul jucător trage 4 cărți și își pierde tura, iar tu alegi culoarea. Poți juca Wild Draw Four doar dacă nu ai în mână o carte de culoarea curentă. Dacă ai, poți fi contestat: dacă ești găsit vinovat, tragi 4 cărți în plus; dacă nu, cel care te-a contestat trage 6 cărți.',
      },
      {
        title: 'Reverse',
        text: 'Schimbă direcția jocului. Cu 2 jucători, regula clasică spune că Reverse funcționează ca Skip: adversarul pierde tura și joci din nou. Dacă prima carte întoarsă este Reverse, jucătorul din dreapta celui care a împărțit începe și jocul merge spre dreapta.',
      },
      {
        title: 'Puncte',
        text: 'La finalul mâinii, câștigătorul primește punctele cărților rămase în mâinile celorlalți: cărțile numerotate valorează valoarea lor (0–9), Skip, Reverse și Draw Two valorează 20 fiecare, iar Wild și Wild Draw Four valorează 50 fiecare.',
      },
    ],
    scoring: [
      'Se joacă mai multe mâini până când cineva ajunge la 500 de puncte. Câștigătorul unei mâini adună punctele tuturor cărților rămase în mâinile celorlalți jucători.',
      'Valori: 0–9 = valoarea de pe carte; Skip, Reverse, Draw Two = 20 puncte; Wild și Wild Draw Four = 50 puncte.',
      'Poți juca și fără punctaj, de exemplu primul care câștigă 3 mâini.',
    ],
    tips: [
      'Păstrează cărțile Wild și acțiunile pentru finalul mâinii, când adversarii au puține cărți.',
      'Urmărește ce culori au fost aruncate: dacă o culoare lipsește din teanc, adversarii probabil nu mai au cărți din ea.',
      'Nu uita să spui „UNO!” imediat ce rămâi cu o carte — este cea mai frecventă greșeală.',
      'Când ai multe cărți, scapă repede de ele; când adversarul are o singură carte, folosește Draw Two, Skip sau Reverse ca să-l oprești.',
    ],
    mistakes: [
      'Să uiți să anunți „UNO!” când rămâi cu o carte.',
      'Să joci Wild Draw Four când ai în mână o carte de culoarea curentă — poate fi contestat.',
      'Să crezi că poți stivui oficial Draw Two sau Wild Draw Four: stivuirea este o regulă de casă, nu apare în regulamentul clasic.',
      'Să greșești regula pentru 2 jucători la Reverse sau să aplici efectele cărții de start diferit față de ediția ta.',
    ],
    variants: [
      'Joc rapid: fără punctaj, câștigă cine câștigă 3 mâini.',
      'Reguli de casă: stivuirea cărților Draw Two / Draw Four — stabiliți clar înainte de primul joc.',
      'UNO tematic sau UNO cu extensii (Flip, Attack etc.) are reguli proprii pentru cărți și punctaj.',
    ],
  },
  {
    slug: 'uno-reverse',
    name: 'UNO Reverse',
    aliases: ['uno reverse pack', 'reverse pack', 'uno reverse add-on'],
    tagline: 'Toate inversele din UNO, ambalate într-un pachet-add-on de 16 cărți care întoarce jocul pe dos.',
    description:
      'UNO Reverse nu este un joc separat: este pachetul oficial „UNO Add-On Packs – Reverse Pack” (Mattel), cu 16 cărți care se adaugă în UNO clasic. Fiecare carte inversează direcția jocului și adaugă o penalitate sau un bonus: Draw 2, Skip, încă o tură sau întoarcerea unei penalități către cel care a jucat-o.',
    players: { min: 2, max: 10 },
    playTime: { min: 30, max: 30 },
    age: 7,
    year: 2025,
    designer: 'Mattel',
    publisher: 'Mattel',
    complexity: 1,
    complexityLabel: 'Ușor',
    categories: ['Familie', 'Cărți', 'Extensie'],
    artKey: 'cards-reverse',
    palette: { bg: '#1f8a7c', accent: '#efb640', ink: '#12241f', soft: '#e5f6f1' },
    youtube: {
      id: 'pV-G8fzqmOw',
      title: 'How to play Uno Reverse Pack',
      channel: 'Triple S Games',
    },
    components: [
      '16 cărți speciale: 4 × Reverse Draw 2 (câte una pe culoare), 4 × Reverse Skip (câte una pe culoare), 4 × Wild Power Reverse, 4 × Wild No U',
      'Jocul de bază UNO clasic (nu este inclus și este obligatoriu)',
    ],
    setup: [
      'Păstrează pachetul UNO clasic și amestecă cele 16 cărți din Reverse Pack direct în teancul lui UNO, înainte de a împărți.',
      'Joacă după regulile obișnuite ale UNO: câte 7 cărți fiecăruia, o carte întoarsă ca punct de pornire, restul teanc de tragere.',
      'Cărțile din pachet nu se joacă niciodată singure — sunt făcute să completeze pachetul UNO clasic.',
    ],
    turns: [
      {
        title: '1. Joacă după regulile UNO',
        text: 'Potrivește culoarea, numărul sau simbolul cărții de sus. Cărțile noi pot fi jucate pe tipurile de cărți pe care le imită, indiferent de culoare, sau pe orice carte dacă sunt Wild.',
      },
      {
        title: '2. Inversează direcția',
        text: 'Toate cele 16 cărți inversează direcția jocului în momentul în care sunt jucate. Restul efectului se aplică imediat, în noua direcție.',
      },
      {
        title: '3. Continuă jocul',
        text: 'După efect, jocul continuă cu următorul jucător în direcția nouă. Câștigă mâna primul care rămâne fără cărți; punctajul este cel din UNO clasic, până la 500 de puncte.',
      },
    ],
    rules: [
      {
        title: 'Reverse Draw 2 (4 cărți)',
        text: 'Inversează direcția jocului, iar următorul jucător din noua direcție trage 2 cărți și își pierde tura. Se potrivește cu orice carte Reverse sau Draw 2, indiferent de culoare, și poate fi jucată pe oricare dintre ele.',
      },
      {
        title: 'Reverse Skip (4 cărți)',
        text: 'Inversează direcția jocului, iar următorul jucător din noua direcție este sărit și își pierde tura. Se potrivește cu orice carte Reverse sau Skip, indiferent de culoare.',
      },
      {
        title: 'Wild Power Reverse (4 cărți)',
        text: 'Se poate juca pe orice carte. Inversează direcția jocului, alegi culoarea care continuă și mai iei o tură imediat.',
      },
      {
        title: 'Wild No U (4 cărți)',
        text: 'Se poate juca pe orice carte, în două moduri. (1) Ca răspuns la o carte de acțiune care te-ar face să tragi cărți: inversezi direcția, cel care a jucat cartea respectivă suferă penalitatea în locul tău și alegi culoarea. (2) Ca Wild obișnuit: inversezi direcția și alegi culoarea care continuă jocul.',
      },
      {
        title: 'Cartea Reverse din UNO clasic',
        text: 'Reverse simplu inversează direcția. Cu 2 jucători, regula clasică o tratează ca pe un Skip (joci din nou). Dacă prima carte întoarsă este Reverse, jucătorul din dreapta celui care a împărțit începe, iar jocul merge spre dreapta. Unele ediții recente au reguli ușor diferite — verifică instrucțiunile cutiei.',
      },
    ],
    scoring: [
      'Se punctează exact ca în UNO: câștigătorul mâinii primește punctele cărților rămase în mâinile celorlalți.',
      'Cărțile numerotate valorează valoarea lor; Skip, Reverse și Draw 2 valorează 20; Wild și Wild Draw Four valorează 50.',
      'Cărțile din Reverse Pack valorează tot ca omoloagele lor: Reverse Draw 2 și Reverse Skip = 20 puncte, Wild Power Reverse și Wild No U = 50 puncte (stabiliți înainte dacă nu scrie pe carte).',
      'Primul jucător care ajunge la 500 de puncte câștigă.',
    ],
    tips: [
      'Nu risipi Wild Power Reverse devreme: îți dă control asupra direcției, a culorii și încă o tură — ideal când ești aproape de a scăpa de cărți.',
      'Ține un Wild No U pentru momentul în care un adversar încearcă să te încarce cu Draw 2 sau Wild Draw Four: îi întorci penalitatea și schimbi direcția.',
      'Cu mulți jucători, inversează direcția ca să sari peste jucătorul care amenință să câștige mâna.',
      'Urmărește cine mai are cărți: un Reverse Draw 2 jucat în direcția greșită îți poate întoarce penalitatea asupra ta în turul următor.',
    ],
    mistakes: [
      'Să încerci să joci pachetul singur — are nevoie de UNO clasic.',
      'Să crezi că Reverse Draw 2 poate fi jucat doar pe aceeași culoare: se potrivește cu orice Reverse sau Draw 2, indiferent de culoare.',
      'Să uiți că, după Reverse Draw 2 sau Reverse Skip, următorul jucător este cel din direcția nouă, nu cel din direcția veche.',
      'Să folosești Wild No U ca pe un Wild obișnuit când există o penalitate de tras cărți pe care ai putea-o întoarce.',
    ],
    variants: [
      'Amestecă Reverse Pack cu alte pachete UNO Add-On (de exemplu Speed Pack) — urmează simbolurile de pe marginea cărților pentru a schimba pachetele între mâini.',
      'Pentru o partidă mai scurtă, joacă fără punctaj: primul care câștigă 3 mâini câștigă.',
    ],
    note: 'UNO Reverse nu există ca joc de sine stătător. Pagina acoperă pachetul oficial UNO Add-On Packs – Reverse Pack și explică și cartea Reverse din UNO clasic. Ai nevoie de pachetul UNO clasic pentru a juca.',
  },
  {
    slug: 'carcasone',
    name: 'Carcassonne',
    aliases: ['carcassonne', 'carcasone'],
    tagline: 'Construiește o cetate medievală din cartonașe, plasând meepli pe drumuri, orașe, mănăstiri și câmpuri.',
    description:
      'Carcassonne este un joc de plasare de cartonașe în care fiecare piesă nouă extinde harta cetății. Atragi supuși (meepli) în orașe, pe drumuri, la mănăstiri sau ca fermieri pe câmpuri, iar punctele se adună atunci când teritoriile sunt finalizate.',
    players: { min: 2, max: 5 },
    playTime: { min: 30, max: 45 },
    age: 7,
    year: 2000,
    designer: 'Klaus-Jürgen Wrede',
    publisher: 'Hans im Glück',
    complexity: 2,
    complexityLabel: 'Ușor–mediu',
    categories: ['Strategie', 'Tile placement', 'Familie'],
    artKey: 'meeples',
    palette: { bg: '#e3b04b', accent: '#2f6b4f', ink: '#1f2a1c', soft: '#fff6df' },
    youtube: {
      id: 'R1qh-lhxy9s',
      title: 'Carcassonne - How To Play',
      channel: 'Watch It Played',
    },
    components: [
      '72 de cartonașe de teren (1 cartonaș de start și 71 de tras)',
      '8 piese de lemn în fiecare culoare (7 meepli + 1 marker de punctaj), pentru 5 culori',
      '1 tablă de punctaj',
      'Regulament',
    ],
    setup: [
      'Pune tabla de punctaj lângă zona de joc. Fiecare jucător alege o culoare, își pune markerul pe căsuța 0 și ia cei 7 meepli în rezervă (nu în mână).',
      'Așază cartonașul de start cu fața în sus în mijlocul mesei.',
      'Amestecă celelalte 71 de cartonașe și pune-le într-un teanc cu fața în jos, la îndemâna tuturor.',
      'Stabiliți cine începe; apoi jocul continuă în sensul acelor de ceasornic.',
    ],
    turns: [
      {
        title: '1. Trage un cartonaș',
        text: 'Ia cartonașul de deasupra teancului și arată-l tuturor.',
      },
      {
        title: '2. Plasează cartonașul',
        text: 'Atașează-l de cel puțin un cartonaș deja aflat pe masă. Marginile care se ating trebuie să se potrivească: câmp cu câmp, drum cu drum, oraș cu oraș. Dacă nu poate fi plasat nicăieri, aruncă-l și trage altul.',
      },
      {
        title: '3. Plasează opțional un meeple',
        text: 'După ce ai plasat cartonașul, poți pune un meeple din rezervă pe un singur element de pe cartonașul tocmai plasat: drum, oraș, mănăstire sau câmp (ca fermier culcat). Nu poți pune meeple pe un element deja ocupat de alt meeple.',
      },
      {
        title: '4. Punctează elementele finalizate',
        text: 'Dacă prin plasarea cartonașului ai finalizat un drum, un oraș sau o mănăstire, se acordă imediat punctele pentru acel element, iar meepii de pe el se întorc în rezerva proprietarilor. Fermierii rămân pe câmp până la finalul jocului.',
      },
    ],
    rules: [
      {
        title: 'Majoritatea pe un element',
        text: 'Dacă pe un drum, oraș sau câmp se află meepli ai mai multor jucători, punctele merg la jucătorul cu cei mai mulți meepli. La egalitate, toți jucătorii aflați la egalitate primesc punctele întregi.',
      },
      {
        title: 'Drumuri și orașe',
        text: 'Un drum este finalizat când ambele capete se termină într-o intersecție, oraș, mănăstire sau buclă. Un oraș este finalizat când zidurile lui sunt complet închise, fără goluri.',
      },
      {
        title: 'Mănăstiri',
        text: 'O mănăstire este finalizată când toate cele 8 cartonașe din jurul ei sunt plasate. Primește 9 puncte (cartonașul mănăstirii plus cele 8 vecine).',
      },
      {
        title: 'Fermierii',
        text: 'Fermierii se plasează culcați pe câmp și nu se întorc niciodată în rezervă. Ei aduc puncte doar la finalul jocului: câte 3 puncte pentru fiecare oraș finalizat care atinge câmpul lor (blazoanele nu contează pentru fermieri).',
      },
    ],
    scoring: [
      'Drum finalizat: 1 punct pentru fiecare cartonaș din drum.',
      'Oraș finalizat: 2 puncte pentru fiecare cartonaș + 2 puncte pentru fiecare blazon (scut) din oraș.',
      'Mănăstire finalizată: 9 puncte.',
      'La finalul jocului, elementele neterminate valorează: oraș 1 punct/cartonaș + 1 punct/blazon, drum 1 punct/cartonaș, mănăstire 1 punct + 1 pentru fiecare cartonaș vecin plasat.',
      'Fermieri: 3 puncte pentru fiecare oraș finalizat adiacent câmpului pe care se află fermierul majoritar.',
      'Câștigă jucătorul cu cele mai multe puncte după numărarea finală.',
    ],
    tips: [
      'Nu risipi toți meeplii prea devreme: fără meepli în rezervă nu mai poți revendica orașe sau drumuri noi.',
      'Închide orașele mici repede — punctele sigure contează mai mult decât orașele uriașe lăsate neterminate.',
      'Urmărește ce cartonașe au mai rămas: orașele mari au nevoie de multe bucăți de zid.',
      'Fermierii sunt puternici: un fermier bine plasat poate aduce 6–12 puncte la final, dar asigură-te că ai majoritatea pe câmp.',
      'Blazoanele dublează valoarea unui cartonaș de oraș, atât la finalizare, cât și la numărarea de la final.',
    ],
    mistakes: [
      'Să uiți să retragi meepii după ce un element a fost punctat — ei trebuie să se întoarcă în rezervă.',
      'Să plasezi un meeple pe un element deja ocupat de alt meeple (chiar dacă e al tău).',
      'Să crezi că poți atașa cartonașul doar de propriile cartonașe — se poate atașa de orice cartonaș de pe masă.',
      'Să numeri greșit mănăstirea: 9 puncte doar când are toate cele 8 cartonașe vecine.',
      'Să uiți de fermieri la numărarea finală sau să numeri și blazoanele pentru ei.',
    ],
    variants: [
      'Cu extensiile oficiale (Râul, Hanuri și catedrale, Negustori și constructori etc.) adaugi cartonașe și reguli noi — încearcă mai întâi jocul de bază.',
      'Pentru o partidă mai scurtă, stabilește dinainte un număr de cartonașe sau un timp limită.',
    ],
  },
  {
    slug: 'azul',
    name: 'Azul',
    aliases: ['azul joc', 'azulejos'],
    tagline: 'Alege dale colorate din fabrici și construiește mozaicul perfect pe zidul palatului.',
    description:
      'Azul este un joc de draft de dale și plasare strategică: în fiecare tură iei toate dalele de o culoare dintr-o fabrică sau din centru și le pui pe liniile tale de model. Când o linie e completă, o dală ajunge pe zidul palatului și aduce puncte pentru fiecare dală vecină.',
    players: { min: 2, max: 4 },
    playTime: { min: 30, max: 45 },
    age: 8,
    year: 2017,
    designer: 'Michael Kiesling',
    publisher: 'Plan B Games / Next Move',
    complexity: 2,
    complexityLabel: 'Ușor–mediu',
    categories: ['Abstract', 'Strategie', 'Familie'],
    artKey: 'azulejos',
    palette: { bg: '#1d5f8a', accent: '#efb640', ink: '#0d2536', soft: '#e8f4fb' },
    youtube: {
      id: '193R2h2M3Yk',
      title: 'How to play Azul',
      channel: 'Triple S Games',
    },
    components: [
      '100 de dale ceramice (20 din fiecare din 5 culori: albastru, galben, roșu, negru, alb)',
      '9 planșete rotunde de fabrică',
      '1 planșetă centrală pentru zona din mijloc',
      '4 planșete de jucător (față cu zidul colorat + verso variantă gri)',
      '1 marker de început și regulament',
    ],
    setup: [
      'Fiecare jucător primește o planșetă cu zidul colorat și pune un marker de punctaj pe căsuța 0 a șinei de scor.',
      'Așază planșetele de fabrică în cerc: 5 fabrici pentru 2 jucători, 7 pentru 3 jucători, 9 pentru 4 jucători. Planșeta centrală stă în mijloc.',
      'Pune toate cele 100 de dale în săculeț și extrage câte 4 dale pentru fiecare fabrică.',
      'Jucătorul care a vizitat cel mai recent Portugalia ia markerul de început și începe runda; la începutul primei runde, el pune markerul în centrul mesei.',
    ],
    turns: [
      {
        title: '1. Oferta fabricilor',
        text: 'Pe rând, iei toate dalele de o singură culoare de pe o singură fabrică; dalele rămase pe acea fabrică se mută în centru. Alternativ, iei toate dalele de o culoare din centru — dacă ești primul care ia din centru în runda respectivă, iei și markerul de început.',
      },
      {
        title: '2. Plasează dalele pe linia de model',
        text: 'Pune dalele luate pe una dintre cele 5 linii de model (de la 1 la 5 spații), respectând regula: o linie conține o singură culoare, iar în rundele următoare nu poți pune o culoare pe linia corespunzătoare unei linii de zid care are deja acea culoare. Dai jos de la dreapta la stânga.',
      },
      {
        title: '3. Dalele în plus ajung pe podea',
        text: 'Orice dală care nu încape pe linia aleasă (și markerul de început, dacă îl iei) se pune pe rândul de pedeapsă de jos, de la stânga la dreapta. Dalele de pe podea aduc puncte negative la finalul rundei.',
      },
      {
        title: '4. Placarea pe zid',
        text: 'După ce toate fabricile și centrul sunt goale, fiecare jucător mută câte o dală din fiecare linie de model completă pe spațiul de aceeași culoare de pe zidul său, punctând imediat. Restul dalelor de pe liniile incomplete rămân pentru runda următoare; dalele din plus de pe liniile complete se aruncă.',
      },
      {
        title: '5. Pregătește runda următoare',
        text: 'După ce toți au punctat, se scad punctele de pe podea, dalele de pe podea se aruncă (markerul de început se dă primului jucător), apoi fabricile se umplu din nou cu câte 4 dale.',
      },
    ],
    rules: [
      {
        title: 'Punctajul plasării pe zid',
        text: 'O dală nou plasată pe zid valorează 1 punct dacă nu are vecini pe orizontală sau verticală. Dacă are vecini, primești câte 1 punct pentru fiecare dală conectată orizontal (inclusiv cea nouă) și, separat, câte 1 punct pentru fiecare dală conectată vertical (inclusiv cea nouă).',
      },
      {
        title: 'Pedeapsa de pe podea',
        text: 'Rândul de pedeapsă are 7 spații cu valorile -1, -1, -2, -2, -2, -3, -3. Fiecare dală de pe podea (inclusiv markerul de început, până când ți se dă înapoi) te costă punctele indicate. Punctajul nu poate coborî sub 0.',
      },
      {
        title: 'Sfârșitul jocului',
        text: 'Jocul se încheie după faza de placare pe zid în care cel puțin un jucător a completat un rând orizontal de 5 dale. Se mai adaugă bonusurile de final: 2 puncte pentru fiecare rând complet, 7 puncte pentru fiecare coloană completă și 10 puncte pentru fiecare culoare din care ai toate cele 5 dale pe zid.',
      },
      {
        title: 'Departajare',
        text: 'La punctaj egal câștigă jucătorul cu mai multe rânduri orizontale complete; dacă egalitatea persistă, victoria se împarte.',
      },
    ],
    scoring: [
      'În timpul jocului: fiecare dală plasată pe zid aduce 1 punct + dalele conectate orizontal + dalele conectate vertical (numărate separat).',
      'La finalul fiecărei runde: scazi penalizările de pe rândul podelei (1, 1, 2, 2, 2, 3, 3), fără a coborî sub 0.',
      'La finalul jocului: +2 pentru fiecare rând complet, +7 pentru fiecare coloană completă, +10 pentru fiecare culoare completă pe zid.',
      'Câștigă jucătorul cu cele mai multe puncte; la egalitate, mai multe rânduri complete, apoi victorie împărțită.',
    ],
    tips: [
      'Markerul de început este valoros: îți dă prima alegere în runda următoare, dar ocupă un spațiu pe podea — ia-l doar când poți limita penalizarea.',
      'Nu lua mai multe dale decât îți încap pe o linie: fiecare dală în plus este o penalizare pe podea.',
      'Vânează coloanele complete (7 puncte) și rândurile complete (2 puncte): o mutare poate declanșa ambele bonusuri.',
      'Urmărește ce culori sunt pe zidul tău: nu poți începe o linie de model cu o culoare pe care o ai deja pe rândul corespunzător al zidului.',
      'Nu neglija centrul: când mulți jucători aleg din fabrici, centrul se umple și poate oferi o mutare mare dintr-o singură culoare.',
      'Gândește-te la finalul jocului: uneori merită să închizi un rând de 5 chiar dacă nu mai prinzi bonusurile de final.',
    ],
    mistakes: [
      'Să iei dale de mai multe culori de pe aceeași fabrică (este permis doar din centru, dar tot o singură culoare).',
      'Să pui dale de culori diferite pe aceeași linie de model.',
      'Să plasezi o culoare pe o linie de model al cărei corespondent de pe zid are deja acea culoare.',
      'Să uiți să muți dalele rămase de pe fabrica de unde ai luat în centru.',
      'Să uiți să scazi penalizările de pe podea sau să nu arunci dalele de pe podea după punctaj.',
      'Să crezi că dalele de pe liniile incomplete se punctează la finalul jocului — ele rămân pe planșetă și nu aduc puncte.',
    ],
    variants: [
      'Varianta cu fața gri a planșetelor: când muți o dală pe zid, o poți pune pe orice spațiu al liniei corespunzătoare, cu condiția ca nicio coloană să nu conțină de două ori aceeași culoare.',
      "Azul are continuări independente (Stained Glass of Sintra, Summer Pavilion, Queen's Garden) — nu se amestecă dalele între ele.",
    ],
  },
  {
    slug: 'activity',
    name: 'Activity',
    aliases: ['activity original', 'activity piatnik'],
    tagline: 'Explică, desenează sau mimează cuvinte în echipe, contra cronometru.',
    description:
      'Activity este jocul de petrecere în care echipele se întrec pe o pistă cu 48 de câmpuri. Pe rând, câte un jucător are 60 de secunde ca să transmită un termen prin descriere, desen sau mimă, în funcție de culoarea și simbolul câmpului pe care stă pionul echipei.',
    players: { min: 3, max: 16 },
    playTime: { min: 45, max: 60 },
    age: 12,
    year: 1990,
    designer: 'Ulrike & Paul Catty, Maria & Josef Ernst Führer',
    publisher: 'Piatnik',
    complexity: 1,
    complexityLabel: 'Ușor',
    categories: ['Petrecere', 'Familie', 'Echipe'],
    artKey: 'charades',
    palette: { bg: '#f0b94a', accent: '#d95b3f', ink: '#2a1e12', soft: '#fff8e9' },
    youtube: {
      id: '0qYeo__RJTk',
      title: 'Cum se joaca Activity? Tutorial & Reguli pe scurt [#45]',
      channel: 'Joculescu by howtoplay',
    },
    components: [
      '1 tablă cu 48 de câmpuri, cu start și final',
      '3 teancuri de cărți de dificultate 3, 4 și 5 puncte (ediția Original: 2.640 de termeni)',
      '1 nisiparniță de 60 de secunde',
      '4 pioni colorați (maximum 4 echipe)',
      'Hârtie și creion pentru notițe (opțional)',
    ],
    setup: [
      'Formați cel puțin 2 echipe (minimum 2 jucători pe echipă), maximum 4 echipe. Fiecare echipă alege un pion și îl pune la start.',
      'Separați cele trei teancuri de cărți (3, 4 și 5 puncte) și puneți-le cu fața în jos, la îndemâna tuturor.',
      'Așezați nisiparnița și stabiliți cine începe. La începutul jocului, câmpul de start permite alegerea liberă a unui termen, dar proba indicată de simbol trebuie respectată.',
      'Câștigă echipa care ajunge prima la sau trece de câmpul final.',
    ],
    turns: [
      {
        title: '1. Alege cartea și termenul',
        text: 'Jucătorul activ ia o carte din teancul de dificultate indicat de câmpul pe care stă pionul echipei sale (3, 4 sau 5), fără ca echipa lui să vadă termenii. Culoarea câmpului îi arată termenul, iar simbolul îi arată proba: descriere, desen sau mimă.',
      },
      {
        title: '2. Pornește cronometrul',
        text: 'Jucătorul are aproximativ 10 secunde să memoreze termenul, apoi se întoarce nisiparnița. Are 60 de secunde pentru a-și face echipa să ghicească termenul respectând regulile probei.',
      },
      {
        title: '3. Avansează pe pistă',
        text: 'Dacă echipa ghicește la timp, pionul avansează pe tablă cu valoarea cărții (3, 4 sau 5 câmpuri). Dacă nu ghicește, pionul rămâne pe loc și urmează echipa următoare.',
      },
      {
        title: '4. Câmp ocupat și final',
        text: 'Dacă pionul ajunge pe un câmp ocupat de alt pion, pionul advers este trimis un câmp înapoi. Primul pion care ajunge la sau depășește câmpul final aduce victoria echipei sale.',
      },
    ],
    rules: [
      {
        title: 'Descriere (simbolul cu bule de dialog)',
        text: 'Poți vorbi, folosi sinonime, explicații și contexte, dar nu ai voie să spui termenul, părți ale lui sau forme derivate. Stabiliți înainte cât de exact trebuie rostit răspunsul.',
      },
      {
        title: 'Desen (simbolul cu creionul)',
        text: 'Desenezi pe hârtie fără să vorbești și fără gesturi explicative. Nu ai voie să scrii litere, cifre sau cuvinte; poți desena forme, linii și părți componente.',
      },
      {
        title: 'Mimă (simbolul cu masca)',
        text: 'Nu vorbești, nu scoți sunete și nu folosești obiecte din încăpere. Poți gesticula și indica părți ale propriului corp.',
      },
      {
        title: 'Runda deschisă (termen marcat cu roșu)',
        text: 'La termenii speciali marcați cu roșu, oricine poate ghici, iar jucătorul activ nu arată cartea nimănui. Dacă ghicește propria echipă, aceasta avansează 6 câmpuri; dacă ghicește o echipă adversă, echipa adversă avansează 4 câmpuri, iar echipa jucătorului activ avansează 2. Valoarea de pe spatele cărții nu se folosește în runda deschisă.',
      },
    ],
    scoring: [
      'Fiecare carte are valoarea 3, 4 sau 5 puncte, în funcție de teancul din care a fost luată; pionul avansează exact acel număr de câmpuri.',
      'Runda deschisă: 6 câmpuri pentru echipa care ghicește dacă este propria echipă, 4 pentru echipa adversă care ghicește și 2 pentru echipa jucătorului activ.',
      'Câștigă echipa care atinge sau depășește prima câmpul final. Nu se punctează puncte separat — doar poziția pe pistă contează.',
    ],
    tips: [
      'Alege un jucător potrivit pentru fiecare probă: cine desenează bine să primească desen, cine are energie să mimze.',
      'Împarte termenul compus în părți: descrie fiecare parte, sau desenează-le separat.',
      'Pentru mimă, folosește gesturi mari și clare, indică propriul corp și arată direcția sau dimensiunea.',
      'Stabiliți din timp convenții în echipă (de exemplu, cum arătați „carte”, „film” sau „cântec”) — fără să spuneți termenul.',
      'Alege teancul de 5 puncte doar când aveți un avans bun sau când câmpul vă permite să riscați.',
    ],
    mistakes: [
      'Să spui termenul sau o parte a lui în timpul descrierii ori al desenului.',
      'Să folosești gesturi explicative sau să vorbești în timpul probei de desen.',
      'Să scoți sunete, să vorbești sau să indici obiecte din cameră în timpul mimei.',
      'Să uiți să trimiți pionul advers un câmp înapoi când aterizezi pe câmpul lui.',
      'Să amesteci teancurile de 3, 4 și 5 puncte sau să aplicați valoarea cărții în runda deschisă.',
    ],
    variants: [
      'Joc în 3 persoane: fiecare are propriul pion, toate rundele devin deschise, iar jucătorul activ transmite termenul celorlalți doi. Dacă unul ghicește, atât cel care transmite, cât și cel care ghicește avansează cu valoarea cărții.',
      'Activity Junior are termeni mai simpli pentru copii de la 8 ani; Activity Travel elimină tabla și se joacă pe cărți.',
      'Pentru grupuri mixte, puteți alege de comun acord dificultatea 3 mai des sau puteți adapta probele pentru cine nu se simte confortabil cu mimatul.',
    ],
  },
  {
    slug: 'wingspan',
    name: 'Wingspan',
    aliases: ['wingspan joc', 'pasari'],
    tagline: 'Atrage păsări în rezerva ta, construiește un motor de acțiuni și adună ouă, hrană și puncte.',
    description:
      'Wingspan este un joc de construire de motor în care fiecare jucător administrează o rezervație naturală. Aduni hrană cu zarurile, atragi păsări cu abilități combinate în trei habitate și pornești lanțuri de acțiuni care îți aduc ouă, cărți și puncte de victorie.',
    players: { min: 1, max: 5 },
    playTime: { min: 40, max: 70 },
    age: 10,
    year: 2019,
    designer: 'Elizabeth Hargrave',
    publisher: 'Stonemaier Games',
    complexity: 3,
    complexityLabel: 'Mediu',
    categories: ['Motor building', 'Colecție', 'Strategie'],
    artKey: 'birds',
    palette: { bg: '#7fb39b', accent: '#f2c14e', ink: '#173029', soft: '#f0f8f3' },
    youtube: {
      id: 'lgDgcLI2B0U',
      title: 'Wingspan - How To Play',
      channel: 'Watch It Played',
    },
    components: [
      '170 de cărți cu păsări',
      '26 de cărți bonus',
      '5 planșete de jucător și 40 de cuburi de acțiune (8 pe culoare)',
      '75 de ouă, 103 jetoane de hrană (5 tipuri) și 5 zaruri speciale',
      '1 hrănitor de păsări (turn cu zaruri), 1 tavă pentru 3 cărți de păsări',
      '8 plăci de obiectiv rotative, 1 tablă de obiective, 1 carnețel de scor, 1 marker de primul jucător',
    ],
    setup: [
      'Amestecă păsările într-un teanc și pune 3 cărți cu fața în sus în tava pentru păsări. Amestecă la fel cărțile bonus și plăcile de obiectiv (se folosesc 4 plăci rotative pe tablă).',
      'Aruncă cele 5 zaruri în hrănitor. Fiecare jucător primește o planșetă, 8 cuburi de acțiune, 5 jetoane de hrană (câte unul din fiecare tip), 5 cărți de păsări și 2 cărți bonus.',
      'Fiecare jucător păstrează maximum 5 cărți de păsări; pentru fiecare pasăre păstrată dă jos câte 1 jeton de hrană la alegere. Din cele 2 cărți bonus păstrează 1 și aruncă pe cealaltă.',
      'Un jucător ia markerul de primul jucător; jocul durează 4 runde.',
    ],
    turns: [
      {
        title: '1. Joacă o pasăre',
        text: 'Pune un cub de acțiune pe spațiul „Joacă o pasăre”, plătește hrana indicată pe carte și ouăle cerute de coloana din habitat (prima coloană 0 ouă, a doua 1 ou, apoi 2, 3, 4). Pune pasărea în habitatul potrivit (pădure, câmpie sau mlaștină), pe primul spațiu liber din stânga, și activează doar abilitatea „când este jucată”.',
      },
      {
        title: '2. Ia hrană (pădure)',
        text: 'Pune un cub pe prima poziție liberă din rândul pădurii, ia din hrănitor numărul de zaruri indicat, apoi aruncă din nou toate zarurile rămase în hrănitor. Mută cubul de la dreapta la stânga și activează, opțional, abilitățile maro ale păsărilor din pădure.',
      },
      {
        title: '3. Ouă (câmpie)',
        text: 'Pune un cub pe prima poziție liberă din rândul câmpiei, ia numărul de ouă indicat și distribuie-le pe păsările tale, respectând capacitatea fiecăreia. Apoi activează abilitățile maro din câmpie, de la dreapta la stânga.',
      },
      {
        title: '4. Trage cărți (mlaștină)',
        text: 'Pune un cub pe prima poziție liberă din rândul mlaștinii, trage numărul indicat de cărți de păsări (din tavă sau din teanc, completând tava) și activează abilitățile maro din mlaștină.',
      },
      {
        title: '5. Sfârșitul rundei',
        text: 'Când toți jucătorii și-au folosit cuburile, runda se termină: se punctează obiectivul rundei (fiecare păstrează un cub pe tabla de obiective pentru a-și marca punctajul), se aruncă cele 3 păsări din tavă și se completează din nou, iar markerul de primul jucător trece la următorul. În rundele 2–4 ai câte un cub mai puțin disponibil: 8, 7, 6, 5 ture pe rundă.',
      },
    ],
    rules: [
      {
        title: 'Cele 4 acțiuni',
        text: 'Într-o tură alegi exact una dintre acțiuni: joacă o pasăre, ia hrană, ouă sau trage cărți. Poți alege aceeași acțiune de mai multe ori într-o rundă.',
      },
      {
        title: 'Abilități',
        text: 'Abilitățile roz se activează o singură dată, când pasărea este jucată. Abilitățile maro se activează când cubul de acțiune trece prin rândul habitatului, de la dreapta la stânga. Abilitățile turquoise se activează între turele tale, ca reacție la acțiunile adversarilor sau la propriile acțiuni, conform textului.',
      },
      {
        title: 'Obiectivele de rundă',
        text: 'Fiecare placă de obiectiv arată un criteriu (de exemplu, cele mai multe păsări în pădure, cele mai multe ouă într-un anumit tip de cuib). Pe partea verde, punctajul este pentru locurile 1, 2 și 3; pe partea albastră, 1 punct pentru fiecare element vizat, maximum 5. La egalitate, se împart punctele locurilor ocupate și se rotunjesc în jos.',
      },
      {
        title: 'Finalul jocului',
        text: 'După runda 4, se punctează: punctele de victorie de pe păsări, cărțile bonus, obiectivele de rundă, câte 1 punct pentru fiecare ou de pe păsări, câte 1 pentru fiecare jeton de hrană depozitat pe păsări și câte 1 pentru fiecare carte ascunsă sub păsări.',
      },
    ],
    scoring: [
      'Puncte de victorie de pe fiecare carte de pasăre.',
      'Cărțile bonus (îndeplinește condiția lor la finalul jocului).',
      'Obiectivele de rundă, marcate pe tabla de obiective.',
      'Câte 1 punct pentru fiecare ou de pe păsările tale, pentru fiecare jeton de hrană stocat pe păsări și pentru fiecare carte ascunsă sub păsări.',
      'La egalitate câștigă jucătorul cu cele mai multe jetoane de hrană nefolosite; dacă egalitatea persistă, victoria se împarte.',
    ],
    tips: [
      'Construiește-ți motorul devreme: păsările care aduc hrană sau cărți în primele runde valorează mai mult decât punctele lor imediate.',
      'Ai grijă la echilibrul dintre ouă, hrană și cărți — nu rămâne fără ouă când vrei să joci păsări scumpe în coloanele din dreapta.',
      'Alege cartea bonus după păsările pe care le ai deja și după obiectivele de rundă vizibile.',
      'Activează abilitățile maro în ordinea corectă (de la dreapta la stânga) și decide pentru fiecare dacă o folosești sau nu.',
      'Urmărește ce fac adversarii la obiectivele de rundă: uneori nu merită să concurezi pentru locul 1 dacă ești departe.',
    ],
    mistakes: [
      'Să joci o pasăre fără să plătești costul corect de hrană sau fără ouăle cerute de coloană.',
      'Să activezi abilitățile „când este jucată” de mai multe ori sau să le confunzi cu abilitățile maro.',
      'Să uiți că primești un număr diferit de zaruri/ture în funcție de poziția cubului pe planșetă (primul spațiu liber dă cel mai mult).',
      'Să uiți să păstrezi un cub de acțiune pe tabla de obiective pentru punctajul rundei.',
      'Să aduni greșit punctele de final: ouăle, hrana stocată și cărțile ascunse valorează fiecare câte 1 punct.',
      'Să crezi că poți ține toate cele 5 cărți de păsări la început fără să plătești câte 1 hrană pentru fiecare.',
    ],
    variants: [
      'Modul solo cu automa (un adversar automat cu propriul pachet de cărți) — are reguli separate în caietul de solo.',
      'Partea albastră a tablei de obiective oferă un joc mai puțin conflictual, potrivit pentru începători.',
      'Extensiile (European, Oceania, Asia) adaugă păsări, hrană și mecanici noi; nu se combină cu automa decât conform regulilor lor.',
    ],
  },
  {
    slug: 'finspan',
    name: 'Finspan',
    aliases: ['finspan joc', 'wingspan ocean'],
    tagline: 'Construiește un ecosistem marin: scufundă scafandri, crește pești și formează bancuri.',
    description:
      'Finspan este jocul Stonemaier despre viața marină: patru săptămâni, câte șase ture pe săptămână. În fiecare tură alegi între a juca un pește din mână și a scufunda un scafandru pe unul dintre cele trei situri de scufundare, declanșând abilități în lanț de la suprafață până la fundul oceanului.',
    players: { min: 1, max: 5 },
    playTime: { min: 45, max: 60 },
    age: 10,
    year: 2025,
    designer: "David Gordon & Michael O'Connell",
    publisher: 'Stonemaier Games',
    complexity: 3,
    complexityLabel: 'Mediu',
    categories: ['Motor building', 'Oceane', 'Strategie'],
    artKey: 'fish',
    palette: { bg: '#2a7f9e', accent: '#f4b942', ink: '#0d2731', soft: '#e8f6fa' },
    youtube: {
      id: 't-UaHY38SuY',
      title: 'Finspan - How To Play',
      channel: 'Watch It Played',
    },
    components: [
      'Planșete de ocean pentru fiecare jucător (cu zonele Sunlight, Twilight și Midnight și câte 3 situri de scufundare)',
      'Cărți cu pești (inclusiv pești de start)',
      'Jetoane de scafandri, ouă, pui și bancuri de pești',
      'Tabla realizărilor săptămânale și marcatorul de săptămână',
      'Regulament de bază și caietul pentru modul solo (Nautoma)',
    ],
    setup: [
      'Fiecare jucător primește o planșetă-ocean, 2 pești de start și 3 pești obișnuiți în mână, plus cele 2 ouă și 1 pui așezate ca în regulament.',
      'Pregătește tabla realizărilor săptămânale, pachetul de pești, rezerva de jetoane și scafandrii fiecărui jucător.',
      'Alege jucătorul de start; jocul se desfășoară în 4 săptămâni, cu câte 6 ture pentru fiecare jucător.',
    ],
    turns: [
      {
        title: '1. Alege una dintre cele două acțiuni',
        text: 'Pune un scafandru nefolosit pe planșeta ta: fie joacă un pește din mână, fie scufundă scafandrul de-a lungul unei coloane (un sit de scufundare). Nu poți face ambele în aceeași tură, decât dacă o abilitate specială îți permite.',
      },
      {
        title: '2. Joacă un pește',
        text: 'Plătește costul de pe carte (poate cere să arunci cărți, să îndepărtezi ouă ori pui sau să consumi un pește mai mic). Așază peștele într-un spațiu legal din zona indicată (Sunlight, Twilight sau Midnight) și, dacă este cazul, la situl de scufundare potrivit. Dacă acoperă un pește mai mic, acesta rămâne dedesubt și este considerat consumat. Apoi poți folosi abilitatea „WHEN PLAYED”.',
      },
      {
        title: '3. Scufundă un scafandru',
        text: 'Alege una dintre cele trei coloane și parcurge-o de sus în jos: bonusul zonei (dacă ai cel puțin un pește în acea zonă), apoi abilitățile „IF ACTIVATED” ale fiecărui pește vizibil din fiecare zonă, în ordine. La fundul sitului, dacă ești primul care scufundă acolo în săptămâna respectivă, primești și bonusul de la fundul marin.',
      },
      {
        title: '4. Sfârșitul săptămânii',
        text: 'După ce toți jucătorii au folosit 6 scafandri, se punctează realizarea săptămânii (la finalul săptămânilor 1, 2 și 3 se înregistrează punctele; după săptămâna 4 se trece direct la punctajul final). Scafandrii se retrag, iar marcatorul de primul jucător trece mai departe.',
      },
    ],
    rules: [
      {
        title: 'Ouă, pui și bancuri',
        text: 'Un ou stă pe un pește și poate ecloza în pui când o abilitate îți cere să-l întorci. Când trei pui ajung în același spațiu și nu există deja un banc acolo, îi înlocuiești cu un jeton de banc. Un spațiu poate avea cel mult un banc.',
      },
      {
        title: 'Zonele și siturile',
        text: 'Planșeta are trei zone (Sunlight, Twilight, Midnight) și trei situri de scufundare colorate. Fiecare pește indică zonele și siturile în care poate fi plasat. Peștii consumați nu mai sunt vizibili și nu activează abilități, dar valorează 1 punct la final.',
      },
      {
        title: 'Scufundarea',
        text: 'Scufundarea parcurge toată coloana, chiar dacă o zonă este goală; bonusul unei zone se aplică doar dacă ai cel puțin un pește în acea zonă din coloana respectivă. Abilitățile „GAME END” nu se activează la scufundare.',
      },
      {
        title: 'Realizările săptămânii',
        text: 'La finalul săptămânilor 1–3 se punctează realizarea săptămânii, conform tablei. Pe partea B, jucătorii care obțin cele mai multe puncte de realizare în acea săptămână primesc un bonus suplimentar de 3 puncte. A patra săptămână nu are realizare.',
      },
    ],
    scoring: [
      'La finalul jocului, după săptămâna 4: punctele de pe fiecare pește vizibil.',
      '1 punct pentru fiecare pește consumat (aflat dedesubt).',
      '1 punct pentru fiecare ou, 1 punct pentru fiecare pui și 6 puncte pentru fiecare banc.',
      'Punctele de realizare acumulate în primele trei săptămâni și eventualele bonusuri.',
      'Se aplică abilitățile „GAME END” aplicabile; câștigă jucătorul cu cele mai multe puncte.',
    ],
    tips: [
      'Scufundările devin mai puternice cu cât coloana are mai mulți pești: construiește-ți mai întâi coloana, apoi scufundă-te.',
      'Prima scufundare la un sit în fiecare săptămână prinde bonusul de la fund — planifică-ți scafandrul pentru situl pe care vrei să-l revendici primul.',
      'Ouăle și puii nu sunt doar puncte: mulți pești cer ouă sau pui ca resursă. Echilibrează creșterea cu cheltuirea.',
      'Peștii mai mici pot fi consumați de cei mari: uneori merită să plasezi un pește ieftin doar ca să-l transformi mai târziu în abilitate și punct de consum.',
      'Urmărește realizările săptămânii 1–3: punctele lor se adună și pot decide partida.',
    ],
    mistakes: [
      'Să joci un pește și să scufunzi în aceeași tură fără o abilitate care să permită asta.',
      'Să crezi că bonusul de fund al sitului se primește la fiecare scufundare: doar primul scafandru ajuns acolo în săptămâna respectivă îl primește.',
      'Să aduni bonusul unei zone fără să ai cel puțin un pește vizibil în acea zonă.',
      'Să lași mai mult de un banc în același spațiu sau să uiți că 3 pui fără banc devin automat un banc.',
      'Să uiți să punctezi peștii consumați la final sau să activezi abilități „GAME END” în timpul scufundării.',
    ],
    variants: [
      'Modul solo cu Nautoma (un adversar automat cu reguli proprii în caietul separat).',
      'Partea B a tablei de realizări adaugă un bonus de 3 puncte pentru cei mai buni la realizarea săptămânii.',
      'Extensia Sharks & Reefs adaugă recifuri de corali și reguli noi — se joacă după regulamentul ei.',
    ],
  },
  {
    slug: 'wirmspan',
    name: 'Wyrmspan',
    aliases: ['wyrmspan', 'wirmspan joc', 'dragoni'],
    tagline: 'Adună dragoni în sanctuarul tău, sapă peșteri și activează lanțuri de abilități în 4 runde.',
    description:
      'Wyrmspan este un joc independent de construire de motor, înrudit cu Wingspan, în care fiecare jucător își amenajează un sanctuar de dragoni în trei peșteri. Excavezi spații cu cărți de peșteră, atragi dragoni cu abilități puternice și explorezi galeriile pentru a activa tot mai multe efecte în lanț.',
    players: { min: 1, max: 5 },
    playTime: { min: 75, max: 90 },
    age: 14,
    year: 2024,
    designer: 'Connie Vogelmann (dezvoltator: Elizabeth Hargrave)',
    publisher: 'Stonemaier Games',
    complexity: 4,
    complexityLabel: 'Mediu–greu',
    categories: ['Motor building', 'Colecție', 'Strategie'],
    artKey: 'dragons',
    palette: { bg: '#5b3a78', accent: '#f2a65a', ink: '#1c1228', soft: '#f3ecfb' },
    youtube: {
      id: 'sQSkGQV_Pxg',
      title: 'Wyrmspan - Official How to Play Board Game - Complete, Clear, Concise Tutorial',
      channel: 'Meeple University',
    },
    components: [
      '183 de cărți dragon (148 de dragoni adulți + 35 de pui)',
      '75 de cărți de peșteră',
      '4 plăci de breaslă a dragonilor (Dragon Guild)',
      '55 de jetoane de ou, monede și markere de jucător',
      '5 planșete de jucător, planșele centrale și regulamentul',
    ],
    setup: [
      'Fiecare jucător primește o planșetă cu trei peșteri (Crimson Cavern, Golden Grotto, Amethyst Abyss); fiecare peșteră începe cu primul spațiu excavat.',
      'Amestecă pachetul de dragoni, pachetul de cărți de peșteră și plăcile de breaslă și pregătește rezerva de monede, ouă și markere, conform numărului de jucători.',
      'Fiecare primește resursele de start indicate de regulament (dragoni în mână, monede, ouă). Jocul se desfășoară în 4 runde.',
    ],
    turns: [
      {
        title: '1. Excavate — sapă un spațiu',
        text: 'Alege cel mai din stânga spațiu gol din una dintre cele trei peșteri, plătește costul acțiunii (și eventual ouăle cerute de coloanele mai târzii) și plasează o carte de peșteră pe el. Peșterile se dezvoltă de la stânga la dreapta.',
      },
      {
        title: '2. Entice — atrage un dragon',
        text: 'Plătește costul acțiunii plus costul de pe cartea dragonului. Plasează dragonul într-un spațiu deja excavat, în habitatul compatibil, respectând ordinea de la stânga la dreapta din peșteră. Apoi activează abilitatea „când este jucat” a dragonului.',
      },
      {
        title: '3. Explore — explorează o peșteră',
        text: 'Plătește costul explorării (prima explorare a unei peșteri într-o rundă este mai ieftină decât a doua sau a treia) și mută-ți exploratorul de la stânga la dreapta prin peștera aleasă. Activează, în ordine, abilitățile cărților de peșteră și ale dragonilor pe care le întâlnești. Dacă ajungi la un spațiu excavat fără dragon, te oprești acolo (semnul de stop).',
      },
      {
        title: '4. Breasla dragonilor',
        text: 'Unele efecte avansează tokenul tău pe șina Breslei Dragonilor. Când ajungi pe anumite spații, primești beneficiul indicat sau plasează unul dintre markerele tale pe placa breslei curente pentru a-i primi efectul. La finalul jocului, markerele de pe breslă aduc puncte în funcție de poziția lor.',
      },
      {
        title: '5. Sfârșitul rundei',
        text: 'Jucătorii continuă să ia ture până când aleg să treacă (pass); după ce au trecut, nu mai iau ture normale în runda respectivă. La începutul fiecărei runde primești de obicei o nouă alocare de monede și un ou. După 4 runde se face punctajul final.',
      },
    ],
    rules: [
      {
        title: 'Costurile și resursele',
        text: 'Majoritatea acțiunilor costă o monedă, iar folosirile ulterioare pot cere și ouă. Excavarea în coloanele a treia și a patra are costuri suplimentare de ouă conform planșetei. Fii atent la costul tipărit pe fiecare dragon și la habitatul lui.',
      },
      {
        title: 'Lanțuri de abilități',
        text: 'Explorarea activează abilitățile în ordinea în care exploratorul trece prin peșteră. Umple peștera cu dragoni pentru ca exploratorul să poată ajunge mai departe și să activeze mai multe efecte. Oprirea are loc doar la un spațiu excavat fără dragon.',
      },
      {
        title: 'Pui și dragoni adulți',
        text: 'Cărțile de pui au reguli proprii de plasare și pot fi transformate sau folosite ca resursă pentru anumite efecte. Citește cu atenție fiecare carte și respectă restricțiile de habitat și de ordine din peșteră.',
      },
      {
        title: 'Punctajul final',
        text: 'Se punctează punctele de pe dragonii vizibili, abilitățile de final de joc, ouăle, resursele depozitate, cărțile retrase, obiectivele publice și markerele din breasla dragonilor. Câștigă jucătorul cu cele mai multe puncte.',
      },
    ],
    scoring: [
      'Punctele de victorie tipărite pe dragonii din sanctuar.',
      'Abilitățile de final de joc și obiectivele publice îndeplinite.',
      'Ouăle, resursele depozitate și cărțile retrase conform indicațiilor de pe cărți.',
      'Markerele plasate pe plăcile Breslei Dragonilor, în funcție de poziția lor la final.',
      'Câștigă jucătorul cu cele mai multe puncte după numărătoarea finală.',
    ],
    tips: [
      'Nu te grăbi să atragi dragoni scumpi înainte să excavezi spațiile de care au nevoie: fără spațiu excavat nu îi poți plasa.',
      'Planifică-ți lanțul de explorare: dragoni care dau monede sau ouă la activare îți finanțează acțiunile următoare.',
      'Explorează de la stânga la dreapta; umple spațiile de la începutul peșterii ca să nu te oprești prematur la semnul de stop.',
      'Nu ignora Breasla Dragonilor: markerele de pe plăci pot aduce puncte importante și efecte puternice.',
      'Alege-ți o direcție (o peșteră specializată) și construiește-ți motorul în jurul ei, în loc să împrăștii resursele.',
    ],
    mistakes: [
      'Să încerci să atragi un dragon într-un spațiu care nu este încă excavat.',
      'Să explorezi de la dreapta la stânga (ca la Wingspan) — în Wyrmspan explorarea merge de la stânga la dreapta.',
      'Să uiți restricțiile de habitat ale dragonilor sau ordinea de plasare din peșteră.',
      'Să uiți costurile mai mari cu ouă pentru coloanele târzii sau pentru explorările repetate.',
      'Să treci (pass) și apoi să încerci să mai iei o tură normală în aceeași rundă.',
    ],
    variants: [
      'Modul solo cu un adversar automat (reguli separate în caietul de solo).',
      'Wyrmspan este un joc independent și nu se combină cu Wingspan sau cu extensiile acestuia.',
    ],
    note: 'Wyrmspan este jocul independent apărut în 2024 (scris uneori „wirmspan” în listă). Are reguli proprii și nu este o extensie Wingspan, deși împărtășește filozofia de motor building.',
  },
  {
    slug: 'carti-de-joc',
    name: 'Cărți de joc',
    aliases: ['septica', 'șeptică', 'cărți', 'cărți de joc șeptică', 'carti'],
    tagline: 'Pachetul clasic de 52 de cărți și Șeptica, jocul românesc de cărți cu 7 care taie orice.',
    description:
      'Un pachet standard de cărți de joc deschide sute de jocuri, iar aici pagina se concentrează pe Șeptică — jocul tradițional românesc în care 7 taie orice, 10 și așii aduc puncte, iar primul care adună cele mai multe puncte câștigă. Merge cu un pachet obișnuit de 52 de cărți sau cu un pachet nemțesc de 32.',
    players: { min: 2, max: 4 },
    playTime: { min: 15, max: 30 },
    age: 7,
    designer: 'Joc tradițional românesc',
    publisher: '—',
    complexity: 1,
    complexityLabel: 'Ușor',
    categories: ['Tradițional', 'Cărți', 'Familie'],
    artKey: 'deck',
    palette: { bg: '#c9552f', accent: '#f5eddc', ink: '#24160f', soft: '#fff1e4' },
    youtube: {
      id: 'sVy0v-cJFDE',
      title: 'Jocul Șăptică',
      channel: 'CĂLIN',
    },
    components: [
      '1 pachet standard de 52 de cărți (fără jokeri) sau un pachet de 32 de cărți nemțești',
      'Pentru Șeptică: 32 de cărți de la 7 la as, în toate cele 4 culori (7, 8, 9, 10, J, Q, K, A)',
      'Hârtie și creion pentru scor (opțional)',
    ],
    setup: [
      'Pentru Șeptică, scoate din pachet cărțile de la 7 în sus: 7, 8, 9, 10, J, Q, K și A în toate cele patru culori — 32 de cărți. La 3 jucători, scoate doi de 8 și rămân 30 de cărți.',
      'Alegeți cine împarte. Fiecare jucător primește 4 cărți, iar restul pachetului se pune pe masă cu fața în jos, ca teanc de tragere.',
      'Se joacă în sensul acelor de ceasornic, spre stânga. Primul care pune o carte este jucătorul din stânga celui care a împărțit; la jocul următor, împarte jucătorul următor.',
      'Pentru varianta în echipe la 4 jucători, partenerii stau față în față și își adună punctele.',
    ],
    turns: [
      {
        title: '1. Deschide mâna',
        text: 'Jucătorul care deschide pune pe masă orice carte, cu fața în sus. Numărul acelei cărți este „cărtea de tăiat” pentru toată mâna.',
      },
      {
        title: '2. Taie sau pune altceva',
        text: 'Pe rând, fiecare jucător pune câte o carte. Poți „tăia” cu o carte cu același număr ca prima carte din mână sau cu un 7 (șeptarul taie orice). Poți pune și orice altă carte, dar aceasta nu taie.',
      },
      {
        title: '3. Continuă sau lasă mâna',
        text: 'După ce toți au pus câte o carte, cel care a deschis verifică dacă a fost tăiat. Dacă nu l-a tăiat nimeni, ia el toate cărțile. Dacă a fost tăiat, poate continua punând încă o carte care taie, după care fiecare mai pune câte o carte; poate repeta cât timp a fost tăiat din nou și mai are o carte care taie. Dacă nu mai poate sau nu vrea, lasă mâna: cărțile le ia ultimul care a tăiat.',
      },
      {
        title: '4. Ia mâna și trage din pachet',
        text: 'Cine ia mâna (ultimul care a tăiat sau, dacă n-a tăiat nimeni, cel care a deschis) strânge cărțile de pe masă. După fiecare mână, jucătorii trag din pachet, începând cu cel care a luat mâna, până când fiecare are din nou 4 cărți. Cine a luat mâna deschide mâna următoare.',
      },
    ],
    rules: [
      {
        title: 'Ce taie?',
        text: 'Taie doar o carte cu același număr ca prima carte a mâinii sau un 7. Culoarea nu contează. Un 7 poate fi tăiat tot cu un 7 (sau, la 3 jucători, cu unul dintre cei doi de 8 rămași în joc). Ultima carte pusă nu schimbă numărul de tăiat: contează mereu prima carte din mână.',
      },
      {
        title: 'Când se termină pachetul',
        text: 'Când pachetul de tragere se termină, nu se mai trage; se joacă mai departe cu cărțile din mână până când nu mai are nimeni cărți.',
      },
      {
        title: 'Puncte',
        text: 'Fiecare 10 și fiecare as valorează câte 1 punct. Restul cărților nu aduc puncte. Sunt 8 puncte în joc la fiecare joc (8 cărți: patru 10 și patru ași).',
      },
      {
        title: 'La 3 jucători',
        text: 'Se scot doi de 8, rămân 30 de cărți. Cei doi de 8 rămași în joc taie ca șeptarii: taie orice carte, inclusiv un 7. Fiecare joacă pentru el.',
      },
      {
        title: 'În 4, în echipe',
        text: 'Partenerii stau față în față, iar punctele lor se adună. Nu ai voie să-i spui partenerului ce cărți ai. Dacă partenerul tău a tăiat, mâna este deocamdată a echipei voastre; adversarii pot tăia mai departe.',
      },
    ],
    scoring: [
      'Fiecare 10 valorează 1 punct, fiecare as valorează 1 punct; celelalte cărți 0 puncte.',
      'Jocul se termină când s-au jucat toate cărțile; fiecare își numără cărțile strânse. Sunt 8 puncte în total.',
      'Câștigă cine are mai multe puncte. La 4–4 (sau la egalitate între cei mai buni) jocul nu are câștigător.',
      'Dacă iei toate cele 8 puncte, primești o victorie dublă.',
      'Stabiliți dinainte câte jocuri câștigate trebuie pentru partidă (de exemplu 1, 3 sau 5); o victorie dublă contează ca două victorii.',
    ],
    tips: [
      'Ține șeptarii (7) pentru momentul potrivit: pot întoarce o mână care părea pierdută.',
      'Când deschizi o mână, alege o carte cu număr rar (de exemplu 8 sau 9) ca să fie greu de tăiat.',
      'Urmărește ce 10 și ași au fost jucați: punctele contează, nu doar să iei mâini.',
      'Dacă ești pe punctul de a lua o mână fără valoare, uneori e mai bine să lași adversarul să te taie și să încerci din nou.',
      'În echipe, nu comunica prin cuvinte sau gesturi ce cărți ai; joacă ce crezi că îi ajută partenerului.',
    ],
    mistakes: [
      'Să crezi că un 10 taie un as sau că culoarea contează — taie doar același număr ca prima carte sau un 7.',
      'Să crezi că ultima carte pusă schimbă numărul de tăiat: contează mereu prima carte din mână.',
      'Să continui mâna fără să fi fost tăiat: doar jucătorul care a deschis și a fost tăiat poate continua.',
      'Să uiți să tragi până la 4 cărți după fiecare mână sau să tragi în ordinea greșită (începe cel care a luat mâna).',
      'Să crezi că Șeptică este același joc cu șeptica americană (aceea seamănă mai mult cu macao).',
    ],
    variants: [
      'La 4 jucători se joacă în echipe cu partenerii față în față; la 2 sau 3 jucători se joacă individual.',
      'Reguli de casă frecvente: cine câștigă jocul deschide următorul; în trei, cei doi de 8 nu taie; se adună punctele pe mai multe jocuri în loc de jocuri câștigate. Stabiliți-le dinainte.',
      'Pachetul de 52 de cărți permite și alte jocuri clasice: Rummy, Macao, War sau Solitaire.',
    ],
    note: '„Cărți de joc” nu este un singur joc: pagina explică Șeptica, cel mai cunoscut joc românesc jucat cu pachetul standard. Ai nevoie doar de un pachet de 52 de cărți (sau de 32).',
  },
  {
    slug: 'ticket-to-ride',
    name: 'Ticket to Ride',
    aliases: ['ticket', 'trenuri', 'ticket to ride usa'],
    tagline: 'Adună cărți de tren, revendică rute între orașe și leagă-ți biletele de destinație.',
    description:
      'Ticket to Ride este jocul clasic de colectare de cărți și control teritorial pe harta Americii de Nord. Aduni cărți vagon colorate, revendici rute între orașe și încerci să completezi cât mai multe bilete de destinație, în timp ce adversarii îți taie căile.',
    players: { min: 2, max: 5 },
    playTime: { min: 30, max: 60 },
    age: 8,
    year: 2004,
    designer: 'Alan R. Moon',
    publisher: 'Days of Wonder',
    complexity: 2,
    complexityLabel: 'Ușor–mediu',
    categories: ['Strategie', 'Trenuri', 'Familie'],
    artKey: 'trains',
    palette: { bg: '#315c4c', accent: '#e9b44c', ink: '#10241c', soft: '#eef7f1' },
    youtube: {
      id: '4JhFhyvGdik',
      title: 'Ticket to Ride - How To Play',
      channel: 'Watch It Played',
    },
    components: [
      '1 tablă cu harta Americii de Nord',
      '225 de vagoane de plastic (45 în fiecare din cele 5 culori)',
      '110 cărți vagon (8 culori + locomotive)',
      '30 de bilete de destinație',
      '5 markere de punctaj, cardul de bonus „Cel mai lung traseu continuu” și regulament',
    ],
    setup: [
      'Fiecare jucător alege o culoare, ia cele 45 de vagoane, markerul de punctaj pe căsuța de start și trage 4 cărți vagon.',
      'Amestecă biletele de destinație și împarte câte 3 fiecărui jucător; fiecare trebuie să păstreze cel puțin 2 și poate păstra toate 3. Biletele returnate se pun la baza teancului.',
      'Amestecă teancul de cărți vagon și întoarce 5 cărți cu fața în sus lângă tablă. Dacă apar 3 sau mai multe locomotive printre cele 5, aruncă-le pe toate și întoarce alte 5.',
      'Pune cardul „Cel mai lung traseu continuu” lângă tablă. Jucătorii păstrează secrete biletele de destinație până la finalul jocului.',
    ],
    turns: [
      {
        title: '1. Trage cărți vagon',
        text: 'Trage 2 cărți vagon: poți lua din cele 5 cărți întoarse sau din vârful teancului. Dacă iei o locomotivă întoarsă cu fața în sus, turul tău se încheie după acea singură carte. Completează imediat locul lăsat liber în rândul cărților întoarse.',
      },
      {
        title: '2. Revendică o rută',
        text: 'Joacă un set de cărți vagon de aceeași culoare, în număr egal cu numărul de spații al rutei (sau folosește locomotive ca wild). Așază vagoanele pe ruta respectivă și avansează-ți markerul de punctaj conform tabelului de punctaj. Poți revendica o singură rută pe tur.',
      },
      {
        title: '3. Trage bilete de destinație',
        text: 'Trage 3 bilete de destinație de sus; păstrează cel puțin unul și pune restul la baza teancului. Biletele sunt un angajament: la finalul jocului, fiecare bilet completat aduce puncte, iar fiecare bilet necompletat scade puncte.',
      },
      {
        title: '4. Sfârșitul jocului',
        text: 'Când un jucător rămâne cu 2 sau mai puține vagoane la finalul turei sale, fiecare adversar mai are un singur tur, apoi jocul se încheie. Se punctează biletele de destinație și bonusul pentru cel mai lung traseu continuu.',
      },
    ],
    rules: [
      {
        title: 'Rute simple și duble',
        text: 'O rută revendicată rămâne a jucătorului care a plătit-o. Într-un joc cu 2–3 jucători, dintr-o rută dublă se poate revendica doar una dintre cele două, iar cealaltă se închide. Cu 4–5 jucători, ambele rute duble pot fi revendicate, dar nu de același jucător.',
      },
      {
        title: 'Culoarea rutei',
        text: 'O rută colorată cere cărți de acea culoare; o rută gri poate fi revendicată cu orice culoare, atâta timp cât toate cărțile sunt de aceeași culoare. Locomotivele pot înlocui orice culoare.',
      },
      {
        title: 'Biletele de destinație',
        text: 'Un bilet este completat dacă ai o cale continuă din vagoanele tale între cele două orașe. Nu contează ordinea în care ai revendicat rutele. Biletele rămân secrete până la numărătoarea finală.',
      },
      {
        title: 'Punctajul rutelor',
        text: 'Rute de 1, 2, 3, 4, 5 sau 6 spații valorează 1, 2, 4, 7, 10 sau 15 puncte. Punctele se înregistrează imediat după revendicare.',
      },
    ],
    scoring: [
      'Punctele rutelor revendicate se adună pe parcurs: 1 spațiu = 1 punct, 2 = 2, 3 = 4, 4 = 7, 5 = 10, 6 = 15.',
      'La final, adaugi valoarea fiecărui bilet de destinație completat și scazi valoarea fiecărui bilet necompletat.',
      'Bonus: 10 puncte pentru cel mai lung traseu continuu de vagoane; la egalitate, toți jucătorii aflați la egalitate primesc 10 puncte.',
      'Câștigă jucătorul cu cele mai multe puncte. La egalitate câștigă cel cu mai multe bilete de destinație completate, apoi cel cu traseul cel mai lung.',
    ],
    tips: [
      'Nu te întinde pe prea multe rute deodată: alege-ți biletele și construiește un traseu coerent.',
      'Urmărește ce cărți vagon nu apar în rândul vizibil: dacă o culoare lipsește, probabil adversarii adună pentru o rută lungă.',
      'Locomotivele sunt prețioase — folosește-le pe rute lungi sau pe rute imposibil de colorat.',
      'Uneori merită să blochezi o rută-cheie a adversarului, mai ales când ai bănuit biletele pe care le vânează.',
      'Înainte de a trage bilete noi, verifică dacă poți completa biletele pe care le ai deja: biletele necompletate costă puncte.',
    ],
    mistakes: [
      'Să uiți să scazi punctele biletelor de destinație necompletate la finalul jocului.',
      'Să crezi că poți revendica o rută cu cărți de culori diferite — toate cărțile trebuie să fie de aceeași culoare (eventual înlocuite cu locomotive).',
      'Să iei o locomotivă vizibilă și să mai tragi și a doua carte în aceeași tură (la regula clasică, turul se încheie după o locomotivă vizibilă).',
      'Să uiți că, la 2–3 jucători, dintr-o rută dublă se poate folosi doar una dintre rute.',
      'Să nu observi când un adversar are 2 sau mai puține vagoane: mai ai un singur tur după acel moment.',
      'Să uiți de bonusul de 10 puncte pentru cel mai lung traseu continuu.',
    ],
    variants: [
      'Hărți și ediții independente: Ticket to Ride Europe, Nordic Countries, Germany, Japan etc. au reguli și hărți proprii.',
      'Pentru o partidă mai scurtă, stabilește dinainte un număr maxim de bilete de destinație sau joacă doar cu biletele scurte.',
      'Ticket to Ride: First Journey este versiunea simplificată pentru copii.',
    ],
  },
  {
    slug: 'hitster',
    name: 'Hitster',
    aliases: ['hitster original', 'hitster muzica'],
    tagline: 'Ascultă hituri, ghicește anul și așază-le în ordine cronologică pe linia ta de timp.',
    description:
      'Hitster este jocul de petrecere în care muzica este eroul: un DJ scanează cărțile cu aplicația Hitster, iar jucătorii trebuie să așeze fiecare piesă înainte, după sau între hiturile de pe linia lor cronologică. Primul care plasează corect 10 cărți câștigă.',
    players: { min: 2, max: 10 },
    playTime: { min: 30, max: 30 },
    age: 16,
    year: 2022,
    designer: 'Marcus Carleson',
    publisher: 'Jumbo',
    complexity: 1,
    complexityLabel: 'Ușor',
    categories: ['Muzică', 'Petrecere', 'Familie'],
    artKey: 'music',
    palette: { bg: '#3a2d6b', accent: '#f4b942', ink: '#15102b', soft: '#f1edff' },
    youtube: {
      id: 'Y_NW6iZh1O0',
      title: 'how to play HITSTER (gameplay and rules) | SPIELREGELN TV x JUMBO',
      channel: 'SPIELREGELN TV',
    },
    components: [
      'Peste 300 de cărți de muzică (308 în ediția originală), fiecare cu un cod QR și anul apariției',
      'Jetoane Hitster (fiecare jucător sau echipă începe cu 2)',
      'Aplicația Hitster (gratuită) pentru scanarea codurilor QR și redarea pieselor',
      'Regulament',
    ],
    setup: [
      'Stabiliți dacă jucați individual sau în echipe. Fiecare jucător sau echipă primește 1 carte de muzică, așezată cu fața în sus, cu anul vizibil, ca punct de pornire al liniei cronologice, plus 2 jetoane Hitster.',
      'Puneți restul cărților într-un teanc pe masă, cu codurile QR vizibile în sus.',
      'Deschideți aplicația Hitster pe telefon și alegeți un DJ care va scana cărțile și va porni muzica. DJ-ul poate juca alături de ceilalți și poate rămâne același tot jocul sau se poate schimba.',
      'Alegeți aleatoriu o carte din teanc: jucătorul cu anul cel mai vechi începe, iar jocul continuă în sensul acelor de ceasornic. Întoarceți cărțile folosite la teanc.',
    ],
    turns: [
      {
        title: '1. DJ-ul scanează și pornește piesa',
        text: 'DJ-ul ia cartea de deasupra teancului fără să arate anul, o scanează cu aplicația Hitster și pornește piesa. Cu un cont gratuit auzi un fragment scurt; cu un cont plătit poți auzi piesa întreagă sau fragmente mai lungi.',
      },
      {
        title: '2. Așază cartea cu fața în jos',
        text: 'Jucătorul activ ia cartea și o așază cu fața în jos pe linia sa cronologică, ghicind dacă anul piesei este înainte, după sau între cărțile deja existente. Dacă anul este identic cu al unei cărți existente, o poate pune imediat înaintea sau după ea.',
      },
      {
        title: '3. Întoarce și verifică',
        text: 'Se întoarce cartea: dacă anul se află în poziția corectă, cartea rămâne pe linia ta și devine vizibilă. Dacă ai greșit, cartea se aruncă. Urmează rândul următorului jucător.',
      },
      {
        title: '4. Câștigă primul cu 10 cărți',
        text: 'Primul jucător sau prima echipă care plasează corect 10 cărți pe linia sa cronologică câștigă jocul.',
      },
    ],
    rules: [
      {
        title: 'Jetoanele Hitster',
        text: 'Fiecare începe cu 2 jetoane. În tura ta, poți cheltui 1 jeton ca să sari peste piesa curentă și să scanezi altă carte. În tura adversarului, dacă crezi că a greșit poziția, poți striga „HITSTER!”, pune 1 jeton pe linia lui acolo unde crezi că ar trebui să fie cartea; dacă ai dreptate, furi cartea și o pui pe linia ta. Dacă greșești, pierzi jetonul.',
      },
      {
        title: 'Schimbă 3 jetoane pentru o carte',
        text: 'Oricând (chiar și în afara turei tale) poți schimba 3 jetoane pe o carte din teanc, pe care o așezi direct pe linia ta, fără să ghicești. Nu poți avea niciodată mai mult de 5 jetoane.',
      },
      {
        title: 'Cum câștigi jetoane',
        text: 'În tura ta, dacă numești corect titlul piesei și artistul, primești 1 jeton bonus, chiar dacă ai plasat cartea greșit. Jetoanele cheltuite se întorc în cutie.',
      },
      {
        title: 'Moduri avansate',
        text: 'PRO: fiecare pornește cu 5 jetoane (nu mai poate câștiga altele), iar pentru a păstra sau fura o carte trebuie să numești și artistul, și titlul. EXPERT: fiecare pornește cu 3 jetoane, iar pentru a păstra sau fura cartea trebuie să spui artistul, titlul și anul exact. COOPERATIV: porniți cu 5 jetoane și o singură linie; greșelile costă câte un jeton, iar câștigați dacă plasați 10 cărți corect înainte să rămâneți fără jetoane.',
      },
    ],
    scoring: [
      'Nu se ține punctaj numeric: primul jucător sau prima echipă cu 10 cărți corecte pe linia cronologică câștigă.',
      'Jetoanele sunt resurse: 1 jeton = skip, 1 jeton = încercare de a fura o carte corect plasată („HITSTER!”), 3 jetoane = o carte direct pe linia ta.',
      'Poți număra 1 jeton bonus în tura ta dacă numești corect titlul și artistul piesei; maximum 5 jetoane.',
    ],
    tips: [
      'Gândește-te la deceniu și la stilul piesei: anii 80 sună altfel decât anii 2000, iar vocea și producția dau indicii.',
      'Nu risipi jetoanele de skip la început: păstrează-le pentru piesele complet necunoscute sau pentru a fura o carte importantă.',
      'Când un adversar are 9 cărți, urmărește-i plasarea: dacă pare să fi greșit, folosește un jeton și strigă „HITSTER!”.',
      'Numește mereu artistul și titlul când le știi: 1 jeton bonus te apropie de o carte sigură prin schimbul de 3 jetoane.',
      'Alege DJ-ul care cunoaște bine muzica și are un telefon cu aplicația deja instalată; nu uita să oprești notificările.',
    ],
    mistakes: [
      'Să crezi că trebuie să ghicești anul exact: în modul clasic este suficient să așezi cartea în ordinea corectă pe linie.',
      'Să uiți că poți pune cartea înaintea sau după una cu același an.',
      'Să nu observi că adversarul a plasat greșit și să ratezi ocazia de a striga „HITSTER!”.',
      'Să cheltui toate jetoanele pe skip-uri și să rămâi fără opțiuni de schimb sau de furat.',
      'Să joci fără să pregătești aplicația și sursa de muzică din timp: fără muzică jocul nu funcționează.',
    ],
    variants: [
      'Modurile PRO, EXPERT și COOPERATIV sunt descrise în regulament și se pot combina în cadrul aceluiași joc (fiecare jucător/echipă își alege nivelul).',
      'Puteți reduce numărul de jetoane pentru o partidă mai grea sau mări numărul de cărți necesare pentru victorie.',
      'Hitster are și versiuni tematice (de exemplu Hitster Bingo, Hitster Party) cu reguli proprii.',
    ],
    note: 'Hitster Original este versiunea de bază. Are nevoie de aplicația Hitster (telefon) pentru a scana codurile QR de pe cărți și a reda muzica; jocul nu conține CD-uri sau dispozitiv de redare.',
  },
  {
    slug: 'shit-happends',
    name: 'Shit Happens',
    aliases: ['shit happens', 'shit-happends joc'],
    tagline: 'Ghicește cât de groaznică este o situație și așază-o la locul ei pe „aleea suferinței”.',
    description:
      'Shit Happens este jocul de petrecere pentru adulți în care fiecare carte descrie o situație neplăcută, iar tu trebuie să ghicești unde se situează pe o scară a suferinței de la 1 la 100. Cu cât cunoști mai bine nenorocirile, cu atât aduni mai repede 10 cărți.',
    players: { min: 2, max: 8 },
    playTime: { min: 30, max: 60 },
    age: 18,
    year: 2016,
    designer: 'Andy Breckman',
    publisher: 'Goliath / AdMagic',
    complexity: 1,
    complexityLabel: 'Ușor',
    categories: ['Petrecere', 'Cărți', '18+'],
    artKey: 'misery',
    palette: { bg: '#2c2b27', accent: '#efb640', ink: '#161512', soft: '#fff6e0' },
    youtube: {
      id: 'kcgNsTTaYKo',
      title: 'Cum se joaca Shit Happens? Tutorial & Reguli pe scurt [#69]',
      channel: 'Joculescu by howtoplay',
    },
    components: [
      '200 de cărți cu situații neplăcute, fiecare având un indice al suferinței (Misery Index) de la 1 la 100',
      'Regulament',
    ],
    setup: [
      'Amestecă toate cărțile și împarte câte 3 fiecărui jucător.',
      'Fiecare jucător își așază cele 3 cărți cu fața în sus, în ordine crescătoare după indicele suferinței (Misery Index) — acesta este începutul „aleii suferinței” sale (Lane of Pain).',
      'Restul cărților formează teancul de tragere, cu fața în jos.',
      'Jucătorul care a împărțit începe; jocul continuă în sensul acelor de ceasornic.',
    ],
    turns: [
      {
        title: '1. Vecinul citește situația',
        text: 'Jucătorul din dreapta ta trage o carte și citește cu voce tare situația, fără să spună indicele suferinței.',
      },
      {
        title: '2. Ghicește poziția',
        text: 'Tu trebuie să spui unde se situează situația în aleea ta: înainte de prima carte, între două cărți sau după ultima. Nu trebuie să ghicești numărul exact — doar ordinea corectă.',
      },
      {
        title: '3. Verifică și continuă',
        text: 'Se întoarce cartea și se citește indicele. Dacă ai ghicit, păstrezi cartea și o așezi la locul ei pe linie, cu fața în sus. Dacă ai greșit, jucătorul din stânga ta poate fura cartea, încercând să o plaseze corect pe propria linie. Dacă și el greșește, rândul trece mai departe, până când cineva ghicește sau toți ratează.',
      },
      {
        title: '4. Câștigă primul cu 10 cărți',
        text: 'Dacă nimeni nu ghicește până când rândul ajunge înapoi la cel care a citit cartea, cartea se aruncă. Primul jucător care adună 10 cărți în aleea sa câștigă.',
      },
    ],
    rules: [
      {
        title: 'Indicele suferinței (Misery Index)',
        text: 'Fiecare situație are un indice de la 1 la 100, stabilit de un panel de specialiști (consilieri maritali, terapeuți, consilieri de carieră și asistenți sociali). Cu cât indicele este mai mare, cu atât situația este considerată mai groaznică.',
      },
      {
        title: 'Gândește-te la cel mai rău scenariu plauzibil',
        text: 'Când evaluezi o situație, presupune varianta cea mai rea, dar plauzibilă. De exemplu, la „telefonul cade în toaletă”, presupune că telefonul s-a stricat definitiv, nu că l-ai salvat miraculos.',
      },
      {
        title: 'Furtul cărții',
        text: 'Dacă jucătorul activ greșește, jucătorul din stânga lui poate încerca să plaseze cartea pe propria linie. Dacă reușește, câștigă cartea; dacă nu, următorul jucător din sensul acelor de ceasornic poate încerca. O singură încercare corectă oprește runda.',
      },
    ],
    scoring: [
      'Fiecare carte câștigată corect rămâne în aleea ta și valorează 1 carte.',
      'Nu se adună indicii numerici ai cărților: contează doar numărul de cărți câștigate.',
      'Primul jucător care ajunge la 10 cărți câștigă jocul.',
    ],
    tips: [
      'Compară situația nouă cu extremele: este mai rea decât „părinții tăi citesc jurnalul” sau decât „rămâi fără casă”?',
      'Cu cât aleea ta are mai multe cărți, cu atât intervalele sunt mai înguste — concentrează-te pe comparații relative, nu pe numere exacte.',
      'Când altcineva greșește, privește-i aleea: dacă ai o carte care acoperă un interval nou, poate fi șansa ta să furi cartea.',
      'Nu te lua după râsul celorlalți: indicii bune sunt consecințele pe termen lung, nu doar jena imediată.',
    ],
    mistakes: [
      'Să crezi că trebuie să ghicești indicele exact — este suficient să nimerești ordinea relativă.',
      'Să uiți să așezi cartea câștigată la locul ei pe linie: dacă nu respectă ordinea, aleea devine invalidă.',
      'Să sari peste rândul de furt: dacă jucătorul activ greșește, următorul jucător are dreptul să încerce.',
      'Să joci cu persoane sub 18 ani sau sensibile la umor negru: jocul este recomandat 18+.',
    ],
    variants: [
      'Shit Happens are ediții și expansiuni tematice (Too Shitty for Work, 50 Shades of Shit etc.) cu cărți noi — regulile rămân aceleași.',
      'Pentru o partidă mai scurtă, stabiliți dinainte un număr mai mic de cărți pentru victorie (de exemplu 5 sau 7).',
    ],
    note: 'Jocul este recomandat persoanelor de 18+ și conține umor negru și situații sensibile.',
  },
  {
    slug: 'saboteur',
    name: 'Saboteur',
    aliases: ['saboteur joc', 'pitici'],
    tagline: 'Pitici mineri sau saboteuri? Construiește tunelul spre aur sau blochează-i pe ceilalți.',
    description:
      'Saboteur este un joc de deducție și bluff în care fiecare jucător este fie miner, fie saboteur. Minerii încearcă să construiască un tunel continuu de la intrare până la comoară, iar saboteurii le strică uneltele, prăbușesc tunelurile și îi îndrumă spre pietre. La finalul fiecărei runde, rolurile se dezvăluie și câștigătorii împart aurul.',
    players: { min: 3, max: 10 },
    playTime: { min: 30, max: 30 },
    age: 8,
    year: 2004,
    designer: 'Frédéric Moyersoen',
    publisher: 'AMIGO',
    complexity: 2,
    complexityLabel: 'Ușor–mediu',
    categories: ['Bluff', 'Deducție', 'Familie'],
    artKey: 'dwarves',
    palette: { bg: '#3b4a5a', accent: '#e9b44c', ink: '#131b23', soft: '#eef1f5' },
    youtube: {
      id: 'FNTesrTLh4I',
      title: 'How to Play Saboteur',
      channel: 'Triple S Games',
    },
    components: [
      '44 de cărți de tunel (inclusiv cartea de start și 3 cărți de obiectiv: una cu comoara, două cu pietre)',
      '27 de cărți de acțiune (unelte stricate, reparat unelte, prăbușire, hartă)',
      '28 de cărți cu pepite de aur',
      '11 cărți de rol (7 mineri și 4 saboteuri)',
      'Regulament',
    ],
    setup: [
      'Separă cărțile de tunel, acțiune, aur și rol. Numărul de cărți de rol folosite depinde de jucători: la 3 jucători 1 saboteur + 3 mineri; la 4: 1 + 4; la 5: 2 + 4; la 6: 2 + 5; la 7: 3 + 5; la 8: 3 + 6; la 9: 3 + 7; la 10 se folosesc toate cele 11 cărți, iar una rămâne deoparte.',
      'Amestecă rolurile necesare și împarte câte una fiecărui jucător; fiecare o privește în secret și o pune cu fața în jos în fața sa. Restul de roluri rămân ascunse până la finalul rundei.',
      'Caută cartea de start (cu scară) și cele 3 cărți de obiectiv (comoara și două pietre). Amestecă obiectivele și pune-le cu fața în jos la capătul opus al mesei, cu cartea de start cu fața în sus lângă ele. Între start și obiective trebuie lăsat spațiu pentru 7 cărți de tunel.',
      'Amestecă toate cărțile de tunel rămase (40) cu cele 27 de cărți de acțiune. Împarte câte 6 cărți la 3–5 jucători, câte 5 la 6–7 jucători, câte 4 la 8–10 jucători. Restul este teancul de tragere. Amestecă separat cărțile cu aur și pune-le la îndemână.',
      'Cel mai tânăr jucător începe; jocul continuă în sensul acelor de ceasornic. Se joacă 3 runde.',
    ],
    turns: [
      {
        title: '1. Joacă o carte sau pasează',
        text: 'În tura ta trebuie să faci una dintre următoarele: să adaugi o carte de tunel în labirint (atașată de o carte de tunel existentă, cu toate marginile potrivite), să joci o carte de acțiune în fața oricărui jucător sau să pasezi aruncând o carte cu fața în jos. Apoi tragi o carte din teancul de tragere.',
      },
      {
        title: '2. Construiește tunelul',
        text: 'Cărțile de tunel se pot juca doar dacă se conectează continuu la cartea de start. Nu poți juca o carte de tunel dacă ai un simbol de unealtă stricată în fața ta (hamac, lopată sau căruț).',
      },
      {
        title: '3. Folosește cărțile de acțiune',
        text: 'Uneltele stricate (hamac, lopată, căruț) se pun în fața unui jucător și îl împiedică să joace cărți de tunel. Cărțile de reparat elimină o unealtă stricată de același tip (de la tine sau de la altcineva). Prăbușirea scoate o carte de tunel din labirint (nu startul sau obiectivele). Harta îți permite să privești în secret una dintre cele 3 cărți de obiectiv.',
      },
      {
        title: '4. Finalul rundei',
        text: 'Runda se încheie imediat când un jucător creează o cale continuă de la start până la o carte de obiectiv: se întoarce cartea de obiectiv. Dacă este comoara, minerii câștigă; dacă este piatră, runda continuă cu obiectivul întors. Runda se mai poate termina când teancul s-a golit și nimeni nu mai are cărți jucabile — atunci câștigă saboteurii.',
      },
    ],
    rules: [
      {
        title: 'Roluri și echipe',
        text: 'Minerii colaborează pentru a ajunge la comoară; saboteurii încearcă să împiedice atingerea comoarei până la epuizarea cărților. Rolurile rămân secrete până la finalul rundei, când toți își dezvăluie cartea.',
      },
      {
        title: 'Unelte stricate',
        text: 'Un jucător poate avea în față maximum câte o carte de fiecare tip de unealtă stricată. Un card de reparat cu două unelte poate repara doar una dintre ele, nu pe amândouă. Repararea se poate face doar dacă uneltele stricată corespunzătoare este deja în fața jucătorului.',
      },
      {
        title: 'Prăbușire și hartă',
        text: 'Prăbușirea se joacă în fața ta și scoate o singură carte de tunel din labirint (nu cartea de start și nici obiectivele); cartea respectivă și prăbușirea se aruncă. Harta se joacă și se aruncă imediat după ce privești un obiectiv.',
      },
      {
        title: 'Împărțirea aurului',
        text: 'Dacă minerii câștigă, jucătorul care a făcut legătura cu comoara trage un număr de cărți cu aur egal cu numărul de mineri, păstrează una în secret și le dă mai departe în sens invers acelor de ceasornic următorului miner, până când fiecare miner are câte o carte. Saboteurii nu primesc nimic. Dacă saboteurii câștigă: cu 1 saboteur, acesta primește cărți cu aur în valoare totală de 4 pepite; cu 2–3 saboteuri, fiecare primește aur în valoare de 3 pepite; cu 4 saboteuri, fiecare primește aur în valoare de 2 pepite.',
      },
    ],
    scoring: [
      'Fiecare carte cu aur are valoarea în pepite tipărită pe ea; jucătorii își păstrează aurul secret până la finalul jocului.',
      'Dacă minerii ajung la comoară, fiecare miner primește o carte cu aur; dacă nu, doar saboteurii primesc aur conform regulii de mai sus.',
      'După 3 runde, fiecare adună pepitele de pe cărțile sale de aur. Câștigă jucătorul cu cele mai multe pepite; la egalitate, victoria se împarte.',
    ],
    tips: [
      'Nu fi prea evident: un miner care construiește impecabil spre comoară sau un saboteur care strică mereu aceeași persoană își trădează rolul.',
      'Urmărește direcția tunelului: o carte de tunel care nu duce nicăieri poate fi o investiție sau o diversiune.',
      'Cărțile „Hartă” sunt utile mai ales pentru saboteuri, ca să știe care obiectiv trebuie evitat, dar și pentru mineri ca să nu construiască degeaba.',
      'Nu irosi reparările pe un singur tip de unealtă dacă adversarii au mai multe unelte stricate în joc.',
      'Când rămâi fără cărți în mână, poți doar să pasezi; planifică-ți cărțile astfel încât să nu rămâi blocat.',
    ],
    mistakes: [
      'Să joci o carte de tunel când ai o unealtă stricată în fața ta — este interzis.',
      'Să crezi că o prăbușire poate scoate cartea de start sau un obiectiv: nu poate.',
      'Să joci o reparare fără să existe o unealtă stricată corespunzătoare în fața jucătorului vizat.',
      'Să atașezi o carte de tunel care nu se conectează continuu la cartea de start sau care nu se potrivește pe margini.',
      'Să uiți că obiectivul cu piatră nu încheie runda: se întoarce și jocul continuă.',
      'Să nu împarți aurul corect între mineri sau saboteuri la finalul rundei.',
    ],
    variants: [
      'La 3–4 jucători este posibil ca în unele runde să nu existe niciun saboteur; dacă comoara nu este atinsă atunci, nimeni nu primește aur.',
      'Pentru o partidă mai lungă sau mai scurtă, puteți juca 2 sau 4 runde în loc de 3.',
      'Saboteur are expansiunea Saboteur 2 (cu echipe, uși și roluri noi) și jocuri independente (Saboteur: The Duel, Saboteur: Cave-In).',
    ],
  },
  {
    slug: 'saboteur-2',
    name: 'Saboteur 2',
    aliases: ['saboteur 2 extensie', 'saboteur2'],
    tagline: 'Extensia care împarte minerii în două echipe, adaugă roluri noi și porți, poduri și capcane.',
    description:
      'Saboteur 2 este extensia oficială pentru Saboteur: minerii se împart în echipa Albastră și echipa Verde, iar tunelurile pot fi blocate doar pentru o echipă cu ajutorul porților colorate. Apar roluri noi — Șeful, Profitatorul și Geologii — plus capcane, schimburi de mână și cărți cu cristale.',
    players: { min: 2, max: 12 },
    playTime: { min: 30, max: 45 },
    age: 8,
    year: 2011,
    designer: 'Frédéric Moyersoen',
    publisher: 'AMIGO',
    complexity: 2,
    complexityLabel: 'Ușor–mediu',
    categories: ['Bluff', 'Extensie', 'Deducție'],
    artKey: 'gems',
    palette: { bg: '#4b3f72', accent: '#55c1a8', ink: '#17122a', soft: '#f0edfb' },
    youtube: {
      id: 'qfUbNAMcgdQ',
      title: 'How To Play Saboteur 2 - Games Explained',
      channel: 'Games Explained',
    },
    components: [
      '15 cărți de rol (4 mineri albaștri, 4 mineri verzi, 1 Șef, 1 Profitator, 2 Geologi, 3 Saboteuri)',
      '30 de cărți de tunel noi (cu uși, scări, poduri, curbe duble, cristale)',
      '21 de cărți de acțiune noi (Furt, Mâini libere!, Schimbă mâna, Inspecție, Schimbă pălăriile, Prins!, Eliberat!)',
      '32 de jetoane de aur',
      'Necesită jocul de bază Saboteur (nu este inclus)',
    ],
    setup: [
      'Pune deoparte cărțile de rol și cărțile cu aur din jocul de bază — în Saboteur 2 se folosesc cele 15 cărți de rol noi și cele 32 de jetoane de aur.',
      'Pregătește cartea de start și cele 3 cărți de obiectiv ca în jocul de bază. Amestecă toate cărțile de tunel și acțiune din jocul de bază și din extensie.',
      'Înainte de fiecare rundă, ia primele 10 cărți de deasupra teancului și scoate-le din joc fără să te uiți la ele. Apoi împarte câte 6 cărți fiecărui jucător, indiferent de numărul de jucători.',
      'Amestecă toate cele 15 cărți de rol și împarte câte una fiecărui jucător, cu fața în jos. Cărțile rămase se pun deoparte, tot cu fața în jos. Cel mai tânăr jucător începe.',
    ],
    turns: [
      {
        title: '1. Alege una dintre cele 4 acțiuni',
        text: 'În tura ta poți: (1) plasa o carte de tunel în labirint și apoi tragi o carte; (2) juca o carte de acțiune și apoi tragi o carte; (3) arunca 2 cărți din mână pentru a elimina o carte din fața ta și apoi tragi o carte; sau (4) pasa aruncând 1–3 cărți cu fața în jos și trăgând același număr de cărți.',
      },
      {
        title: '2. Construiește tunelul cu echipe și porți',
        text: 'Cărțile de tunel noi aduc scări, poduri, curbe duble și uși. O ușă albastră sau verde poate fi folosită doar de echipa de aceeași culoare. Unele cărți au cristale care nu afectează traseul, dar contează pentru Geologi.',
      },
      {
        title: '3. Folosește noile cărți de acțiune',
        text: 'Furtul îți permite să iei 1 aur de la alt jucător la finalul rundei; Mâini libere! anulează un Furt; Schimbă mâna și Schimbă pălăriile schimbă cărțile dintre jucători; Inspecția te lasă să privești rolul cuiva; Prins! blochează un jucător să mai joace cărți de tunel, iar Eliberat! îl eliberează.',
      },
      {
        title: '4. Finalul rundei și aurul',
        text: 'Runda se termină când un tunel continuu atinge comoara sau când nimeni nu mai poate juca nimic. Dacă drumul spre comoară este blocat de o ușă a echipei adverse, doar echipa potrivită câștigă. Se împarte aurul conform regulilor de mai jos, apoi începe o rundă nouă; se joacă 3 runde.',
      },
    ],
    rules: [
      {
        title: 'Echipele de mineri',
        text: 'Minerii albaștri și cei verzi sunt două echipe distincte. O echipă câștigă dacă unul dintre membrii săi face legătura la comoară fără ca drumul să fie blocat de o ușă de culoarea echipei adverse sau dacă cealaltă echipă face legătura, dar drumul este blocat pentru ea de o ușă de culoarea greșită. Dacă legătura este făcută de Șef, Geolog sau Profitator și nu este blocată de o ușă adversă, ambele echipe câștigă.',
      },
      {
        title: 'Rolurile speciale',
        text: 'Șeful câștigă oricând câștigă una dintre echipe, dar primește cu 1 aur mai puțin decât ceilalți câștigători. Profitatorul câștigă atât cu minerii, cât și cu saboteurii, dar primește cu 2 mai puțin. Geologii primesc câte 1 aur pentru fiecare cristal vizibil în labirint; dacă ambii Geologi sunt în joc, își împart aurul (rotunjit în jos).',
      },
      {
        title: 'Prins! și Furt',
        text: 'Un jucător cu cartea „Prins!” în față nu mai poate juca nicio carte de tunel și, dacă runda se termină, nu este socotit câștigător și nu primește aur. Un jucător cu „Furt” în față poate lua 1 aur de la orice jucător la finalul rundei, după ce s-a împărțit aurul; jucătorii cu Furt acționează în sensul acelor de ceasornic.',
      },
      {
        title: 'Finalul jocului',
        text: 'Se joacă 3 runde. După fiecare rundă se păstrează aurul câștigat. La finalul celei de-a treia runde, câștigă jucătorul cu cele mai multe jetoane de aur; la egalitate, victoria se împarte.',
      },
    ],
    scoring: [
      'La finalul fiecărei runde, câștigătorii împart suma de aur corespunzătoare numărului lor; Șeful primește cu 1 aur mai puțin, iar Profitatorul cu 2 mai puțin.',
      'Geologii primesc câte 1 aur pentru fiecare cristal vizibil în labirint (împărțit dacă sunt amândoi în joc).',
      'Furtul permite luarea a 1 aur de la un alt jucător la finalul rundei, după distribuire.',
      'După 3 runde, câștigă jucătorul cu cele mai multe jetoane de aur.',
    ],
    tips: [
      'Nu dezvălui din prima cărei echipe aparții: construiește tuneluri utile ambelor echipe până când vezi direcția jocului.',
      'Ușile colorate sunt armă puternică: o ușă greșită poate opri toată echipa adversă dintr-o singură mutare.',
      'Dacă ești Geolog, urmărește cristalele vizibile și încearcă să le păstrezi sau să le orientezi spre tunelul principal.',
      'Cartea „Prins!” este ucigătoare pentru un miner aproape de victorie — salveaz-o pentru momentul potrivit.',
      'Fii atent la cărțile „Schimbă mâna” și „Schimbă pălăriile”: îți pot schimba complet rolul sau planurile.',
    ],
    mistakes: [
      'Să joci Saboteur 2 fără jocul de bază: extensia nu poate fi jucată singură.',
      'Să uiți să scoți primele 10 cărți din teanc înainte de fiecare rundă și să împarți câte 6 cărți tuturor.',
      'Să crezi că toți minerii sunt în aceeași echipă: albastru și verde sunt echipe separate.',
      'Să uiți că o ușă de culoarea greșită blochează doar echipa căreia nu îi aparține și că Prins! anulează șansa la aur.',
      'Să aplici reducerile greșite pentru Șef (1 aur mai puțin) și Profitator (2 mai puțin).',
      'Să uiți că Geologii punctează după cristalele vizibile din labirint, nu după aurul din comoară.',
    ],
    variants: [
      'Poți juca și cu 2 jucători sau cu până la 12 jucători datorită celor 15 cărți de rol; regulile de împărțire a aurului se adaptează numărului de câștigători.',
      'Pentru o partidă mai dinamică, puteți alege să jucați doar 2 runde sau să folosiți mai puține jetoane de aur.',
    ],
    note: 'Saboteur 2 este o extensie și necesită jocul de bază Saboteur. Include componentele din cutia de bază, dar nu le înlocuiește: cărțile de rol și aur din jocul de bază nu se folosesc în Saboteur 2.',
  },
];

function seedToGame({ ro, en: _en, ...meta }: NewGameSeed): Game {
  return { ...meta, ...ro };
}

GAMES.push(...NEW_SEEDS.map(seedToGame));

export const GAME_SLUGS: string[] = GAMES.map((game) => game.slug);

const BY_SLUG = new Map<string, Game>(GAMES.map((game) => [game.slug, game]));

const ALIAS_TO_SLUG = new Map<string, string>();
for (const game of GAMES) {
  ALIAS_TO_SLUG.set(game.slug, game.slug);
  for (const alias of game.aliases ?? []) {
    ALIAS_TO_SLUG.set(alias.toLowerCase().trim(), game.slug);
  }
}

export function normalizeSlug(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Resolves a canonical slug or an alias (including "wyrmspan", "carcassonne", "șeptică") to the matching game. */
export function resolveGameSlug(input: string): string | null {
  const raw = input.toLowerCase().trim();
  if (BY_SLUG.has(raw)) return raw;
  const direct = ALIAS_TO_SLUG.get(raw);
  if (direct) return direct;
  const normalized = normalizeSlug(input);
  if (BY_SLUG.has(normalized)) return normalized;
  const viaNormalized = ALIAS_TO_SLUG.get(normalized);
  return viaNormalized ?? null;
}

export function getGameBySlug(slug: string): Game | undefined {
  const resolved = resolveGameSlug(slug);
  return resolved ? BY_SLUG.get(resolved) : undefined;
}

export function getGame(slug: string): Game {
  const game = getGameBySlug(slug);
  if (!game) throw new Error(`Joc necunoscut: ${slug}`);
  return game;
}

export function isValidGameSlug(slug: string): boolean {
  return GAME_SLUGS.includes(slug);
}

export function formatPlayers(game: Pick<Game, 'players'>): string {
  return game.players.min === game.players.max
    ? `${game.players.min} jucător${game.players.min === 1 ? '' : 'i'}`
    : `${game.players.min}–${game.players.max} jucători`;
}

export function formatPlayTime(game: Pick<Game, 'playTime'>): string {
  return game.playTime.min === game.playTime.max
    ? `~${game.playTime.min} min`
    : `${game.playTime.min}–${game.playTime.max} min`;
}

export function formatYear(game: Pick<Game, 'year'>): string {
  return game.year ? String(game.year) : 'Tradițional';
}

const ESCAPE_FAMILY_SLUGS = new Set([
  'toxic-personalizat-de-tine',
  'insula-iubirilor-criminale',
  'cazuri-paranormale-spiritele-doftanei',
  'crima-virala',
  'dosarul-detectivului-junior',
  'starter-pack-3-cazuri-de-crima',
  'ultima-petrecere',
  'tragedia-de-pe-litoral',
  'mesagerul-lui-aegir',
  'enigma-ecaterinei',
  'furt-calificat',
  'cursa-mortala',
  '30-mini-cazuri-de-crima',
  'crima-de-la-circul-radovan',
  'crima-de-la-orfelinatul-stavrache',
  'crima-de-la-ospiciul-obregia',
  'crima-din-balta-vrajitoarelor',
  'crima-din-hotelul-cismigiu',
  'crima-din-lacul-rosu',
  'crima-din-padurea-hoia-baciu',
  'operatiunea-racovita-seiful-polar',
  'ultimul-jurnal-de-expeditie',
]);

function gameFamily(slug: string): string | null {
  if (slug === 'wingspan' || slug.startsWith('wingspan-')) return 'wingspan';
  if (slug === 'carcasone' || slug.startsWith('carcassonne-')) return 'carcassonne';
  if (slug === 'splendor' || slug.startsWith('splendor-')) return 'splendor';
  if (slug === 'exploding-kittens' || slug.startsWith('exploding-kittens-')) return 'exploding-kittens';
  if (slug === '7-wonders' || slug.startsWith('7-wonders-')) return '7-wonders';
  if (slug === 'pandemic' || slug.startsWith('pandemic-')) return 'pandemic';
  if (slug === 'unstable-unicorns' || slug.startsWith('unstable-unicorns-')) return 'unstable-unicorns';
  if (slug === 'saboteur' || slug.startsWith('saboteur-')) return 'saboteur';
  if (slug === 'azul' || slug.startsWith('azul-')) return 'azul';
  if (slug === 'codenames' || slug.startsWith('codenames-')) return 'codenames';
  if (slug === 'dixit' || slug.startsWith('dixit-')) return 'dixit';
  if (slug === 'uno' || slug.startsWith('uno-') || slug === 'dos' || slug === 'dos-second-edition') return 'uno';
  if (slug === 'alias' || slug.startsWith('alias-') || slug === 'snarf') return 'alias';
  if (slug === 'catan' || slug.startsWith('catan-')) return 'catan';
  if (slug === 'istanbul' || slug.startsWith('istanbul-')) return 'istanbul';
  if (slug === 'monopoly' || slug === 'monopoly-builder') return 'monopoly';
  if (slug === 'ark-nova' || slug.startsWith('ark-nova-')) return 'ark-nova';
  if (slug === 'canvas' || slug.startsWith('canvas-')) return 'canvas';
  if (slug === 'hanabi' || slug.startsWith('hanabi-')) return 'hanabi';
  if (slug === 'potion-explosion' || slug.startsWith('potion-explosion-')) return 'potion-explosion';
  if (slug === 'bang' || slug.startsWith('bang-')) return 'bang';
  if (slug === 'cascadia' || slug.startsWith('cascadia-')) return 'cascadia';
  if (slug === 'munchkin' || slug.startsWith('munchkin-')) return 'munchkin';
  if (slug === 'everdell' || slug.startsWith('everdell-')) return 'everdell';
  if (slug === 'sushi-go' || slug.startsWith('sushi-go-') || slug === 'sushi-roll') return 'sushi-go';
  if (slug === 'the-crew' || slug.startsWith('the-crew-')) return 'the-crew';
  if (slug === 'sequence' || slug.startsWith('sequence-')) return 'sequence';
  if (slug === 'ligretto' || slug.startsWith('ligretto-')) return 'ligretto';
  if (ESCAPE_FAMILY_SLUGS.has(slug)) return 'escape-room';
  return null;
}

export function getRelatedGames(game: Game, limit = 3): Game[] {
  const others = GAMES.filter((g) => g.slug !== game.slug);
  const family = gameFamily(game.slug);
  const scored = others.map((candidate) => {
    let score = 0;
    if (candidate.artKey === game.artKey) score += 2;
    const sharedCategories = candidate.categories.filter((c) => game.categories.includes(c)).length;
    score += sharedCategories * 2;
    if (candidate.complexity === game.complexity) score += 1;
    if (Math.abs(candidate.players.min - game.players.min) <= 1) score += 1;
    const candidateFamily = gameFamily(candidate.slug);
    if (family && candidateFamily === family) score += 10;
    if (game.slug === 'uno' && candidate.slug === 'uno-reverse') score += 10;
    if (game.slug === 'uno-reverse' && candidate.slug === 'uno') score += 10;
    if (game.slug === 'saboteur' && candidate.slug === 'saboteur-2') score += 10;
    if (game.slug === 'saboteur-2' && candidate.slug === 'saboteur') score += 10;
    return { candidate, score };
  });
  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.candidate);
}

