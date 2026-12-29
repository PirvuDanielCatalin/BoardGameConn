import type { Locale } from '@/i18n/config';

export const LEGAL_SLUGS = ['privacy', 'gdpr', 'terms', 'cookies'] as const;
export type LegalSlug = (typeof LEGAL_SLUGS)[number];

export interface LegalSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface LegalDocument {
  slug: LegalSlug;
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}

export function isLegalSlug(value: string): value is LegalSlug {
  return (LEGAL_SLUGS as readonly string[]).includes(value);
}

export const LEGAL_CONTACT_EMAIL = 'daniel.catalin.pirvu@gmail.com';
export const LEGAL_OPERATOR = 'Daniel Pîrvu — proiect personal BoardGameConn, România';

const UPDATED: Record<Locale, string> = {
  ro: '29 decembrie 2026',
  en: '29 December 2026',
};

const CONTENT: Record<Locale, Record<LegalSlug, LegalDocument>> = {
  ro: {
    privacy: {
      slug: 'privacy',
      title: 'Politica de confidențialitate',
      updated: UPDATED.ro,
      intro:
        'Această politică explică ce date prelucrează BoardGameConn, de ce le folosim, cui le putem transmite și ce drepturi ai. BoardGameConn este un proiect personal pentru catalogul de jocuri de societate, colecția personală și organizarea serilor de jocuri; nu oferă camere online, apeluri video sau jocuri în rețea.',
      sections: [
        {
          heading: '1. Operatorul de date',
          paragraphs: [
            `Operator: ${LEGAL_OPERATOR}. Contact pentru orice întrebare sau cerere privind datele personale: ${LEGAL_CONTACT_EMAIL}.`,
            'Înainte de publicarea în producție, operatorul trebuie să completeze datele oficiale de identificare și, dacă este cazul, să desemneze un responsabil cu protecția datelor (DPO).',
          ],
        },
        {
          heading: '2. Ce date colectăm',
          bullets: [
            'Cont și autentificare (prin Clerk): nume, adresă de email, nume de utilizator, fotografie de profil și identificatori tehnici ai contului. Parola este gestionată de Clerk, nu este stocată de BoardGameConn.',
            'Colecție și wishlist: slugurile jocurilor salvate în metadatele contului Clerk (`unsafeMetadata.boardGameConn.collections`). În modul demo, colecția este salvată doar în memoria locală a browserului.',
            'Profil public: numele, numele de utilizator, fotografia și jocurile din colecție/wishlist, fără email sau telefon, pentru utilizatorii care au ales un username public.',
            'Evenimente: titlu, descriere, dată și oră, fus orar, loc și adresă, jocurile alese, numele și emailul organizatorului, numele, emailul și/sau telefonul participanților, vizibilitatea evenimentului.',
            'Notificări: adresele de email și numerele de telefon introduse pentru participanți sunt folosite pentru emailuri (Resend), programări Cal.com și linkuri WhatsApp deschise manual de organizator.',
            'Date tehnice: adresa IP este folosită temporar pentru limitarea solicitărilor abuzive, iar erorile tehnice pot fi trimise către Sentry. Integrarea Sentry este configurată fără colectarea implicită de identitate, cookie-uri, antete, corpuri de cerere sau parametri din URL.',
          ],
        },
        {
          heading: '3. Scopuri și temeiuri juridice',
          bullets: [
            'Crearea și administrarea contului, salvarea colecției și afișarea profilului public — executarea serviciului cerut de tine și, după caz, consimțământul pentru profilul public.',
            'Crearea evenimentelor, programarea în Cal.com și trimiterea invitațiilor sau notificărilor de anulare — executarea serviciului și interesul legitim de a organiza evenimentul. Organizatorul trebuie să aibă un temei pentru datele participanților pe care le introduce.',
            'Limitarea abuzurilor și securitatea aplicației — interesul legitim de a proteja serviciul.',
            'Diagnosticarea erorilor și îmbunătățirea stabilității — interesul legitim de a menține aplicația funcțională; dacă legea locală impune consimțământul, acesta va fi solicitat separat.',
            'îndeplinirea obligațiilor legale — când este necesar.',
          ],
        },
        {
          heading: '4. Destinatari și împuterniciți',
          paragraphs: [
            'Putem transmite datele necesare către furnizorii care ne ajută să operăm aplicația: Clerk (autentificare), Cal.com (programări), Resend (email), Sentry (monitorizarea erorilor), furnizorul de găzduire și, opțional, WhatsApp/Meta atunci când apeși un link wa.me. Acești furnizori prelucrează datele conform contractelor și politicilor lor.',
            'Datele nu sunt vândute și nu sunt folosite pentru publicitate. Transferurile în afara Spațiului Economic European pot avea loc către furnizori din SUA pe baza clauzelor contractuale standard sau a altor mecanisme legale aplicabile; verifică documentele de conformitate ale fiecărui furnizor înainte de lansare.',
          ],
        },
        {
          heading: '5. Perioada de păstrare',
          bullets: [
            'Datele contului și colecția — cât timp contul există sau până la ștergerea lor din setările Clerk.',
            'Evenimentele și participanții — până la ștergerea evenimentului ori până la o perioadă rezonabilă pentru administrarea și apărarea drepturilor, dacă nu se aplică o altă perioadă legală.',
            'Datele din browser (colecția în mod demo, limba, cache PWA) — până când le ștergi din browser.',
            'Emailurile și programările — conform politicilor de retenție ale Resend și Cal.com; copiile tehnice de securitate pot fi păstrate un timp limitat.',
          ],
        },
        {
          heading: '6. Drepturile tale',
          paragraphs: [
            'În Uniunea Europeană/SEE ai dreptul de acces, rectificare, ștergere, restricționare, portabilitate, opoziție și de a retrage consimțământul. Poți trimite cererea la adresa de contact de mai sus. Ai și dreptul de a depune plângere la Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal (ANSPDCP) în România sau la autoritatea locală din țara ta.',
          ],
        },
        {
          heading: '7. Securitate și minori',
          paragraphs: [
            'Aplicăm măsuri tehnice rezonabile: HTTPS în producție, păstrarea secretelor doar pe server, controlul accesului și limitarea ratelor. Nicio transmisie prin internet nu este absolut sigură.',
            'Aplicația nu se adresează copiilor sub 16 ani. Dacă un minor este invitat la un eveniment, datele lui trebuie introduse numai cu acordul părintelui sau al reprezentantului legal.',
          ],
        },
        {
          heading: '8. Modificări',
          paragraphs: [
            'Putem actualiza politica periodic. Data ultimei modificări este afișată în partea de sus; modificările importante vor fi semnalate în aplicație sau prin email, dacă este cazul.',
          ],
        },
      ],
    },
    gdpr: {
      slug: 'gdpr',
      title: 'GDPR și drepturile tale',
      updated: UPDATED.ro,
      intro:
        'Această pagină rezumă modul în care BoardGameConn aplică Regulamentul (UE) 2016/679 (GDPR) și cum îți poți exercita drepturile. Ea completează Politica de confidențialitate.',
      sections: [
        {
          heading: '1. Rolul operatorului și al împuterniciților',
          paragraphs: [
            `BoardGameConn acționează ca operator pentru datele contului, ale colecției și ale evenimentelor organizate în aplicație. Operatorul este ${LEGAL_OPERATOR}, contact: ${LEGAL_CONTACT_EMAIL}.`,
            'Clerk, Cal.com, Resend, Sentry și furnizorul de găzduire acționează, după caz, ca împuterniciți sau operatori independenți pentru propriile servicii. Înainte de producție, verifică și păstrează acordurile de prelucrare a datelor (DPA) ale fiecărui furnizor.',
          ],
        },
        {
          heading: '2. Categorii de date și temeiuri',
          bullets: [
            'Date de cont și profil public: nume, email, username, fotografie, colecție/wishlist — executarea serviciului; pentru profilul public, consimțământul utilizatorului care își setează username.',
            'Date de eveniment: titlu, descriere, dată, loc, jocuri, organizator și participanți (nume, email, telefon) — executarea serviciului și interesul legitim de organizare. Organizatorul răspunde pentru a avea un temei valabil pentru datele participanților.',
            'Date tehnice și de securitate: IP pentru limitarea cererilor, jurnale și erori — interes legitim. Sentry este configurat fără colectarea implicită de date personale.',
            'Date pentru notificări: emailul și telefonul sunt folosite pentru a pregăti mesajele cerute de organizator. WhatsApp este deschis manual; aplicația nu trimite mesaje automat prin WhatsApp.',
          ],
        },
        {
          heading: '3. Transferuri internaționale',
          paragraphs: [
            'Unii furnizori pot stoca sau prelucra date în afara SEE, inclusiv în SUA. Înainte de lansare, verifică baza legală a fiecărui transfer (decizie de adecvare, clauze contractuale standard, Data Privacy Framework sau alt mecanism) și actualizează documentația internă.',
          ],
        },
        {
          heading: '4. Drepturile persoanei vizate',
          bullets: [
            'Acces, rectificare, ștergere, restricționare, portabilitate, opoziție și retragerea consimțământului.',
            'Dreptul de a nu fi supus unei decizii automate cu efecte juridice — aplicația nu ia decizii automate și nu folosește profilare pentru publicitate.',
            'Poți trimite cererea la adresa de contact; putem solicita informații rezonabile pentru a verifica identitatea.',
            'Poți depune plângere la ANSPDCP (România) sau la autoritatea de supraveghere locală.',
          ],
        },
        {
          heading: '5. Obligații în caz de incident',
          paragraphs: [
            'Dacă are loc o încălcare a securității datelor care poate prezenta un risc pentru drepturile tale, operatorul va documenta incidentul și, dacă este necesar, îl va notifica autorității competente în termenele legale și persoanelor afectate.',
          ],
        },
        {
          heading: '6. Cookie-uri și stocare locală',
          paragraphs: [
            'Folosim doar cookie-uri și stocare locală strict necesare/functionale: limba aleasă, sesiunea de autentificare Clerk și colecția salvată local în modul demo. Detalii în Politica de cookie-uri. Nu folosim publicitate sau analiză comportamentală.',
          ],
        },
      ],
    },
    terms: {
      slug: 'terms',
      title: 'Termeni și condiții',
      updated: UPDATED.ro,
      intro:
        'Prin folosirea BoardGameConn accepți acești termeni. Dacă nu ești de acord, te rugăm să nu folosești aplicația. Termenii se aplică împreună cu Politica de confidențialitate, pagina GDPR și Politica de cookie-uri.',
      sections: [
        {
          heading: '1. Serviciul',
          paragraphs: [
            'BoardGameConn oferă un catalog de jocuri de societate cu reguli și informații în română și engleză, o colecție personală și un wishlist, profil public opțional și instrumente pentru organizarea de evenimente (programare Cal.com, email prin Resend, linkuri WhatsApp și fișiere `.ics`). Aplicația nu oferă camere online, apeluri video, jocuri în rețea sau sesiuni live.',
          ],
        },
        {
          heading: '2. Cont și utilizare acceptabilă',
          bullets: [
            'Ești responsabil pentru datele de autentificare și pentru activitatea din contul tău.',
            'Nu folosi aplicația pentru spam, hărțuire, conținut ilegal, încălcarea drepturilor altora sau pentru a trimite notificări fără acordul persoanelor vizate.',
            'Organizatorul evenimentului trebuie să aibă un temei legal pentru a introduce numele, emailul și telefonul participanților și pentru a le trimite invitații.',
            'Este interzisă încercarea de a compromite securitatea, a extrage date în masă sau a perturba funcționarea serviciului.',
          ],
        },
        {
          heading: '3. Evenimente și notificări',
          paragraphs: [
            'Organizatorul este responsabil pentru corectitudinea informațiilor evenimentului și pentru respectarea regulilor locului unde se desfășoară. Programările Cal.com și emailurile Resend depind de servicii terțe și pot eșua sau pot fi limitate de disponibilitatea acestora. Linkurile WhatsApp sunt pregătite local și se deschid doar când apeși pe ele; mesajul este trimis din contul tău WhatsApp, conform termenilor WhatsApp/Meta.',
          ],
        },
        {
          heading: '4. Servicii terțe și conținut',
          paragraphs: [
            'Clerk, Cal.com, Resend, WhatsApp/Meta, Sentry și furnizorul de găzduire au propriile termene și politici. Numele jocurilor, imaginile și mărcile aparțin deținătorilor lor; informațiile din catalog sunt oferite în scop informativ și pot fi actualizate. Nu suntem afiliați cu editorii sau autorii jocurilor prezentate.',
          ],
        },
        {
          heading: '5. Disponibilitate și limitarea răspunderii',
          paragraphs: [
            'Aplicația este oferită „așa cum este”, fără garanții privind disponibilitatea neîntreruptă sau lipsa erorilor. În limitele permise de lege, operatorul nu răspunde pentru daune indirecte, pierderea de date din cauze externe sau utilizarea serviciilor terțe. Acești termeni nu limitează drepturile consumatorilor prevăzute de legea aplicabilă.',
          ],
        },
        {
          heading: '6. Încetarea și modificarea',
          paragraphs: [
            'Putem suspenda sau șterge conținutul care încalcă termenii sau putem modifica serviciul și acești termeni. Modificările vor fi afișate pe această pagină cu data actualizării. Poți înceta folosirea aplicației oricând și îți poți șterge contul/datele conform Politicii de confidențialitate.',
          ],
        },
        {
          heading: '7. Legea aplicabilă și contact',
          paragraphs: [
            'Acești termeni sunt guvernați de legea română, fără a limita protecțiile obligatorii pentru consumatori din țara ta. Pentru întrebări: ' + LEGAL_CONTACT_EMAIL + '.',
          ],
        },
      ],
    },
    cookies: {
      slug: 'cookies',
      title: 'Politica de cookie-uri',
      updated: UPDATED.ro,
      intro:
        'BoardGameConn folosește doar cookie-uri și stocare locală necesare pentru funcționarea aplicației. Nu folosim cookie-uri de publicitate, pixeli de urmărire sau analiză comportamentală.',
      sections: [
        {
          heading: '1. Cookie-uri și stocare folosite',
          bullets: [
            '`bgc_lang` — cookie funcțional care reține limba aleasă (română/engleză) și permite randarea corectă pe server; expiră după perioada stabilită de browser sau până la ștergere.',
            '`bgc:lang` (localStorage) — păstrează preferința de limbă în browser pentru interfața client.',
            'Clerk — când autentificarea este activată, Clerk poate seta cookie-uri esențiale pentru sesiune și securitate. Fără ele contul și colecția sincronizată nu pot funcționa.',
            'Colecția locală (localStorage) — în modul demo, jocurile din colecție/wishlist sunt păstrate în browser.',
            'Cache PWA și service worker — memorează temporar fișierele aplicației și paginile vizitate pentru funcționarea offline.',
          ],
        },
        {
          heading: '2. Ce nu folosim',
          paragraphs: [
            'Nu folosim cookie-uri de publicitate, remarketing, pixeli sociali sau instrumente de analiză comportamentală. Sentry este configurat pentru raportarea erorilor fără colectarea implicită de cookie-uri, identitate, antete, corpuri de cerere sau parametri din URL.',
          ],
        },
        {
          heading: '3. Consimțământ și control',
          paragraphs: [
            'Cookie-urile strict necesare și stocarea locală funcțională nu necesită consimțământ în majoritatea jurisdicțiilor. Poți șterge oricând cookie-urile și datele site-ului din setările browserului; unele funcții (limba salvată, colecția demo, autentificarea) pot deveni indisponibile. Dacă în viitor adăugăm analiză sau publicitate, vom actualiza această politică și vom cere consimțământ înainte.',
          ],
        },
        {
          heading: '4. Cookie-uri terțe',
          paragraphs: [
            'Clerk, Cal.com și Resend pot folosi propriile cookie-uri pe domeniile lor atunci când interacționezi cu serviciile lor. Linkurile wa.me deschid WhatsApp/Meta pe site-ul lor, unde se aplică politica lor de cookie-uri. Contact: ' + LEGAL_CONTACT_EMAIL + '.',
          ],
        },
      ],
    },
  },
  en: {
    privacy: {
      slug: 'privacy',
      title: 'Privacy policy',
      updated: UPDATED.en,
      intro:
        'This policy explains what data BoardGameConn processes, why we use it, who we may share it with and what rights you have. BoardGameConn is a personal project for a board-game catalogue, personal collection and game-night planning; it does not provide online rooms, video calls or network play.',
      sections: [
        {
          heading: '1. Data controller',
          paragraphs: [
            'Controller: Daniel Pîrvu — personal BoardGameConn project, Romania. Contact for any privacy question or request: ' + LEGAL_CONTACT_EMAIL + '.',
            'Before production launch, the operator must complete the official identification details and, where required, appoint a data protection officer (DPO).',
          ],
        },
        {
          heading: '2. Data we collect',
          bullets: [
            'Account and authentication (via Clerk): name, email address, username, profile photo and technical account identifiers. Passwords are managed by Clerk and are not stored by BoardGameConn.',
            'Collection and wishlist: game slugs stored in Clerk account metadata (`unsafeMetadata.boardGameConn.collections`). In demo mode the collection is stored only in browser local storage.',
            'Public profile: name, username, photo and collection/wishlist games, without email or phone, for users who choose a public username.',
            'Events: title, description, date and time, time zone, place and address, selected games, organiser name and email, participant names, emails and/or phone numbers, event visibility.',
            'Notifications: participant email addresses and phone numbers are used for emails (Resend), Cal.com bookings and WhatsApp links opened manually by the organiser.',
            'Technical data: the IP address is used temporarily for abuse rate limiting, and technical errors may be sent to Sentry. Sentry is configured without automatic collection of identity, cookies, headers, request bodies or URL query parameters.',
          ],
        },
        {
          heading: '3. Purposes and legal bases',
          bullets: [
            'Creating and managing the account, saving the collection and displaying the public profile — performance of the requested service and, where applicable, consent for the public profile.',
            'Creating events, booking through Cal.com and sending invitations or cancellation notices — performance of the service and the legitimate interest of organising the event. The organiser must have a lawful basis for the participant data they enter.',
            'Abuse prevention and application security — legitimate interest in protecting the service.',
            'Error diagnostics and stability improvements — legitimate interest in keeping the application working; if local law requires consent, it will be requested separately.',
            'Compliance with legal obligations — where necessary.',
          ],
        },
        {
          heading: '4. Recipients and processors',
          paragraphs: [
            'We may share the necessary data with providers that help us run the application: Clerk (authentication), Cal.com (bookings), Resend (email), Sentry (error monitoring), the hosting provider and, optionally, WhatsApp/Meta when you open a wa.me link. These providers process data under their own contracts and policies.',
            'Data is not sold and is not used for advertising. Transfers outside the European Economic Area may go to US providers under standard contractual clauses or other applicable legal mechanisms; check each provider’s compliance documents before launch.',
          ],
        },
        {
          heading: '5. Retention',
          bullets: [
            'Account data and collection — for as long as the account exists or until you delete them in Clerk settings.',
            'Events and participants — until the event is deleted or for a reasonable period needed to administer and defend rights, unless a legal period applies.',
            'Browser data (demo collection, language, PWA cache) — until you clear it in your browser.',
            'Emails and bookings — according to Resend and Cal.com retention policies; technical security copies may be kept for a limited time.',
          ],
        },
        {
          heading: '6. Your rights',
          paragraphs: [
            'In the EU/EEA you have the right to access, rectify, erase, restrict, port, object and withdraw consent. Send requests to the contact address above. You may also lodge a complaint with the Romanian data protection authority (ANSPDCP) or your local supervisory authority.',
          ],
        },
        {
          heading: '7. Security and children',
          paragraphs: [
            'We apply reasonable technical measures: HTTPS in production, server-only secrets, access control and rate limiting. No internet transmission is completely secure.',
            'The application is not directed at children under 16. If a minor is invited to an event, their data must only be entered with a parent or legal guardian’s consent.',
          ],
        },
        {
          heading: '8. Changes',
          paragraphs: [
            'We may update this policy periodically. The last-updated date appears at the top; material changes will be highlighted in the application or by email where appropriate.',
          ],
        },
      ],
    },
    gdpr: {
      slug: 'gdpr',
      title: 'GDPR and your rights',
      updated: UPDATED.en,
      intro:
        'This page summarises how BoardGameConn applies Regulation (EU) 2016/679 (GDPR) and how you can exercise your rights. It supplements the Privacy policy.',
      sections: [
        {
          heading: '1. Controller and processor roles',
          paragraphs: [
            'BoardGameConn acts as controller for account, collection and event data organised in the application. The operator is Daniel Pîrvu — personal BoardGameConn project, Romania; contact: ' + LEGAL_CONTACT_EMAIL + '.',
            'Clerk, Cal.com, Resend, Sentry and the hosting provider act, as applicable, as processors or independent controllers for their own services. Before production, review and keep each provider’s data processing agreement (DPA).',
          ],
        },
        {
          heading: '2. Data categories and legal bases',
          bullets: [
            'Account and public profile data: name, email, username, photo, collection/wishlist — performance of the service; for the public profile, the user’s consent when choosing a username.',
            'Event data: title, description, date, place, games, organiser and participants (name, email, phone) — performance of the service and legitimate interest in organising the event. The organiser is responsible for having a valid basis for participant data.',
            'Technical and security data: IP for rate limiting, logs and errors — legitimate interest. Sentry is configured without automatic personal-data collection.',
            'Notification data: email and phone are used to prepare messages requested by the organiser. WhatsApp is opened manually; the application does not send WhatsApp messages automatically.',
          ],
        },
        {
          heading: '3. International transfers',
          paragraphs: [
            'Some providers may store or process data outside the EEA, including in the US. Before launch, check each transfer’s legal basis (adequacy decision, standard contractual clauses, Data Privacy Framework or another mechanism) and update internal documentation.',
          ],
        },
        {
          heading: '4. Data subject rights',
          bullets: [
            'Access, rectification, erasure, restriction, portability, objection and withdrawal of consent.',
            'The right not to be subject to automated decisions with legal effect — the application makes no automated decisions and does not use profiling for advertising.',
            'Send requests to the contact address; we may ask for reasonable information to verify identity.',
            'You may complain to ANSPDCP (Romania) or your local supervisory authority.',
          ],
        },
        {
          heading: '5. Incident obligations',
          paragraphs: [
            'If a personal data breach occurs that may pose a risk to your rights, the operator will document it and, where required, notify the competent authority within the legal deadlines and the affected individuals.',
          ],
        },
        {
          heading: '6. Cookies and local storage',
          paragraphs: [
            'We use only strictly necessary/functional cookies and local storage: the chosen language, the Clerk authentication session and the demo collection saved locally. See the Cookie policy for details. We do not use advertising or behavioural analytics.',
          ],
        },
      ],
    },
    terms: {
      slug: 'terms',
      title: 'Terms and conditions',
      updated: UPDATED.en,
      intro:
        'By using BoardGameConn you accept these terms. If you do not agree, please do not use the application. These terms apply together with the Privacy policy, GDPR page and Cookie policy.',
      sections: [
        {
          heading: '1. The service',
          paragraphs: [
            'BoardGameConn provides a board-game catalogue with rules and information in Romanian and English, a personal collection and wishlist, an optional public profile and tools for organising events (Cal.com booking, email via Resend, WhatsApp links and `.ics` files). The application does not provide online rooms, video calls, network play or live sessions.',
          ],
        },
        {
          heading: '2. Account and acceptable use',
          bullets: [
            'You are responsible for your login credentials and activity in your account.',
            'Do not use the application for spam, harassment, illegal content, infringement of others’ rights or sending notifications without the recipients’ consent.',
            'The event organiser must have a lawful basis for entering participants’ names, emails and phone numbers and for sending them invitations.',
            'Attempting to compromise security, scrape data at scale or disrupt the service is prohibited.',
          ],
        },
        {
          heading: '3. Events and notifications',
          paragraphs: [
            'The organiser is responsible for the accuracy of event information and for complying with the venue’s rules. Cal.com bookings and Resend emails depend on third-party services and may fail or be limited by their availability. WhatsApp links are prepared locally and open only when clicked; the message is sent from your own WhatsApp account under WhatsApp/Meta terms.',
          ],
        },
        {
          heading: '4. Third-party services and content',
          paragraphs: [
            'Clerk, Cal.com, Resend, WhatsApp/Meta, Sentry and the hosting provider have their own terms and policies. Game names, images and trademarks belong to their owners; catalogue information is provided for information purposes and may change. We are not affiliated with the publishers or designers of the games shown.',
          ],
        },
        {
          heading: '5. Availability and limitation of liability',
          paragraphs: [
            'The application is provided “as is”, without warranties of uninterrupted availability or freedom from errors. To the extent permitted by law, the operator is not liable for indirect damages, data loss from external causes or use of third-party services. These terms do not limit mandatory consumer rights under applicable law.',
          ],
        },
        {
          heading: '6. Termination and changes',
          paragraphs: [
            'We may suspend or remove content that breaches these terms or modify the service and these terms. Changes will be shown on this page with the updated date. You may stop using the application at any time and delete your account/data under the Privacy policy.',
          ],
        },
        {
          heading: '7. Governing law and contact',
          paragraphs: [
            'These terms are governed by Romanian law, without limiting mandatory consumer protections in your country. Questions: ' + LEGAL_CONTACT_EMAIL + '.',
          ],
        },
      ],
    },
    cookies: {
      slug: 'cookies',
      title: 'Cookie policy',
      updated: UPDATED.en,
      intro:
        'BoardGameConn uses only cookies and local storage necessary for the application to work. We do not use advertising cookies, tracking pixels or behavioural analytics.',
      sections: [
        {
          heading: '1. Cookies and storage used',
          bullets: [
            '`bgc_lang` — functional cookie storing the chosen language (Romanian/English) so the server renders the right locale; expires according to browser settings or until deleted.',
            '`bgc:lang` (localStorage) — keeps the language preference in the browser for the client interface.',
            'Clerk — when authentication is enabled, Clerk may set essential session and security cookies. Without them the account and synced collection cannot work.',
            'Local collection (localStorage) — in demo mode, collection/wishlist games are kept in the browser.',
            'PWA cache and service worker — temporarily stores application files and visited pages for offline use.',
          ],
        },
        {
          heading: '2. What we do not use',
          paragraphs: [
            'We do not use advertising, remarketing, social pixels or behavioural analytics. Sentry is configured for error reporting without automatic collection of cookies, identity, headers, request bodies or URL query parameters.',
          ],
        },
        {
          heading: '3. Consent and control',
          paragraphs: [
            'Strictly necessary cookies and functional local storage do not require consent in most jurisdictions. You can clear cookies and site data in your browser at any time; some functions (saved language, demo collection, authentication) may become unavailable. If we add analytics or advertising in the future, we will update this policy and ask for consent first.',
          ],
        },
        {
          heading: '4. Third-party cookies',
          paragraphs: [
            'Clerk, Cal.com and Resend may use their own cookies on their domains when you interact with their services. wa.me links open WhatsApp/Meta on their site, where their cookie policy applies. Contact: ' + LEGAL_CONTACT_EMAIL + '.',
          ],
        },
      ],
    },
  },
};

export function getLegalDocument(locale: Locale, slug: string): LegalDocument | null {
  if (!isLegalSlug(slug)) return null;
  return CONTENT[locale][slug];
}

export function listLegalDocuments(locale: Locale): LegalDocument[] {
  return LEGAL_SLUGS.map((slug) => CONTENT[locale][slug]);
}

export const LEGAL_UI: Record<Locale, { back: string; updated: string; home: string; toc: string }> = {
  ro: {
    back: 'Înapoi la pagina principală',
    updated: 'Ultima actualizare',
    home: 'Pagina principală',
    toc: 'Cuprins',
  },
  en: {
    back: 'Back to home',
    updated: 'Last updated',
    home: 'Home',
    toc: 'Contents',
  },
};
