# Politica de confidențialitate

_Ultima actualizare: 29 decembrie 2026_

Versiunea în aplicație: `/legal/privacy` (RO/EN). Această pagină este documentul sursă pentru operator și trebuie revizuită înainte de lansarea publică.

**Operator:** Daniel Pîrvu — proiect personal BoardGameConn, România. Contact: daniel.catalin.pirvu@gmail.com.

BoardGameConn oferă un catalog de jocuri de societate, colecție personală/wishlist, profil public opțional și organizarea serilor de jocuri. Nu oferă camere online, apeluri video sau jocuri în rețea.

### Ce date prelucrăm
- **Cont Clerk:** nume, email, username, fotografie, identificatori tehnici. Parola este gestionată de Clerk.
- **Colecție/wishlist:** sluguri de jocuri în `unsafeMetadata.boardGameConn.collections` (sau localStorage în modul demo).
- **Profil public:** nume, username, fotografie și jocurile din colecție/wishlist, fără email sau telefon.
- **Evenimente:** titlu, descriere, dată/oră, fus orar, loc/adresă, jocuri, organizator, participanți (nume, email, telefon), vizibilitate.
- **Notificări:** emailurile și telefoanele participanților pentru emailuri (Resend), programări Cal.com și linkuri WhatsApp deschise manual de organizator.
- **Date tehnice:** adresa IP pentru limitarea cererilor abuzive; erorile tehnice pot fi trimise către Sentry, configurat fără colectarea implicită de identitate, cookie-uri, antete, corpuri de cerere sau parametri din URL.

### Scopuri și temeiuri
- Cont, colecție, profil public — executarea serviciului (profilul public se bazează pe alegerea utilizatorului de a-și seta username).
- Evenimente și notificări — executarea serviciului și interesul legitim de organizare; organizatorul trebuie să aibă un temei valabil pentru datele participanților.
- Securitate și limitarea abuzurilor — interes legitim.
- Diagnosticarea erorilor — interes legitim; dacă legea impune consimțământul, acesta va fi solicitat.
- Obligații legale — când este necesar.

### Destinatari
Clerk, Cal.com, Resend, Sentry, furnizorul de găzduire și, opțional, WhatsApp/Meta când apeși un link `wa.me`. Datele nu sunt vândute și nu sunt folosite pentru publicitate. Transferurile în afara SEE necesită mecanisme legale valabile (SCC, decizie de adecvare sau altele) verificate înainte de lansare.

### Perioade de păstrare
- Cont și colecție: cât timp contul există sau până la ștergere.
- Evenimente și participanți: până la ștergerea evenimentului ori pentru o perioadă rezonabilă de administrare/apărare a drepturilor.
- Date din browser: până la ștergerea lor din browser.
- Emailuri/programări: conform politicilor Resend și Cal.com.

### Drepturi
Acces, rectificare, ștergere, restricționare, portabilitate, opoziție și retragerea consimțământului. Cererile se trimit la daniel.catalin.pirvu@gmail.com. Poți depune plângere la ANSPDCP (România) sau la autoritatea locală.

### Securitate și minori
HTTPS în producție, secrete doar pe server, controlul accesului, limitarea ratelor. Aplicația nu se adresează copiilor sub 16 ani; datele unui minor se introduc doar cu acordul părintelui/reprezentantului legal.

> **Notă:** completează înainte de producție datele oficiale de identificare ale operatorului, adresa și, dacă este cazul, DPO. Acest document nu constituie consultanță juridică.
