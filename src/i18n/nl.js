// Dutch texts of the interface, keyed by the English text used in the code.
// Rules (Zdeny, 30. 11. 2026):
// - RaisingAmsterdam is never translated.
// - No prices or counts beyond what the English text already says.
// - Informal "je/jij". "Babysitter" = oppas, "request" = oproep,
//   "listing" = profiel (never "advertentie": we are a noticeboard, not a
//   job board; same choice as KindOppas), "membership" = lidmaatschap.
// A missing entry is not an error: the text then shows in English.
export default {
  // ── Top bar and footer (App.jsx) ─────────────────────────────────────────
  'Loading…': 'Laden…',
  Home: 'Home',
  Listings: 'Oppas & diensten',
  Meet: 'Ontmoeten',
  Guides: 'Gidsen',
  Families: 'Gezinnen',
  Dashboard: 'Dashboard',
  'My listings': 'Mijn profiel',
  'My requests': 'Mijn oproepen',
  'Sign out': 'Uitloggen',
  'Sign in / Join free': 'Inloggen / Gratis aanmelden',
  'Need a babysitter today? Send an SOS': 'Vandaag een oppas nodig? Stuur een SOS',
  'Delete account': 'Account verwijderen',
  Privacy: 'Privacy',
  Terms: 'Voorwaarden',
  'More from us:': 'Meer van ons:',
  'Membership payments are handled by <0>{seller}</0> · KvK {kvk}':
    'Betalingen voor het lidmaatschap via <0>{seller}</0> · KvK {kvk}',

  // ── Values stored in the database (shown translated, stored in English) ──
  'Monday-Friday mornings': 'Maandag-vrijdag ochtend',
  'Monday-Friday afternoons': 'Maandag-vrijdag middag',
  'Monday-Friday evenings': 'Maandag-vrijdag avond',
  Weekends: 'Weekend',
  'Flexible / on-call': 'Flexibel / op afroep',
  'Overnight stays': 'Overnachting',
  '0-1 year': '0-1 jaar',
  '1-2 years': '1-2 jaar',
  '2-4 years': '2-4 jaar',
  '4-6 years': '4-6 jaar',
  '6-12 years': '6-12 jaar',
  'Less than 1 year': 'Minder dan 1 jaar',
  '3-5 years': '3-5 jaar',
  '5+ years': '5+ jaar',
  Babysitter: 'Oppas',
  Services: 'Diensten',
  Community: 'Community',

  // ── Shared (listingUtils, contactGuard) ──────────────────────────────────
  today: 'vandaag',
  yesterday: 'gisteren',
  '{n} days ago': '{n} dagen geleden',
  'First 100 families, then {price}': 'eerste 100 gezinnen, daarna {price}',
  'Offer for the first 100 families. After that {price}.':
    'Aanbieding voor de eerste 100 gezinnen. Daarna {price}.',
  'Unlocking contact is for members. Please activate your membership first.':
    'Contact opnemen is voor leden. Activeer eerst je lidmaatschap.',
  'This listing has no contact number yet.': 'Dit profiel heeft nog geen telefoonnummer.',
  "Please don't write a phone number, email or link here. You unlock WhatsApp after a babysitter replies.":
    'Zet hier geen telefoonnummer, e-mailadres of link. WhatsApp ontgrendel je nadat een oppas heeft gereageerd.',
  'Something went wrong. Please try again.': 'Er ging iets mis. Probeer het opnieuw.',

  // ── /for-parents ─────────────────────────────────────────────────────────
  'For parents in Amsterdam': 'Voor ouders in Amsterdam',
  'Post once.': 'Plaats één oproep.',
  'Babysitters come to you.': 'Oppassen komen naar jou.',
  'Tell us your neighbourhood, days and your kids’ ages. Babysitters who can help reply, and you choose who to message.':
    'Vertel ons je buurt, de dagen en de leeftijd van je kinderen. Oppassen die kunnen helpen reageren, en jij kiest wie je een bericht stuurt.',
  'Post your free request →': 'Plaats je gratis oproep →',
  '<0>First 100 families:</0> {now} once instead of <1>{full}</1>.':
    '<0>Eerste 100 gezinnen:</0> eenmalig {now} in plaats van <1>{full}</1>.',
  'Free to post · {price} once to message · No subscription':
    'Gratis plaatsen · eenmalig {price} om te berichten · Geen abonnement',
  Babysitters: 'Oppassen',
  'Family services': 'Diensten voor gezinnen',
  'References from families': 'Referenties van gezinnen',
  'We’re new in Amsterdam. The more families post, the more babysitters join. Posting costs nothing.':
    'We zijn nieuw in Amsterdam. Hoe meer gezinnen een oproep plaatsen, hoe meer oppassen zich aanmelden. Plaatsen kost niets.',
  "Example: a parent's request with three babysitters who want to help":
    'Voorbeeld: een oproep van een ouder met drie oppassen die willen helpen',
  Example: 'Voorbeeld',
  '{n}+ years experience': '{n}+ jaar ervaring',
  'How it works': 'Zo werkt het',
  'Post what you need': 'Plaats wat je nodig hebt',
  'Your neighbourhood, the days you need help and your kids’ ages. Free.':
    'Je buurt, de dagen waarop je hulp nodig hebt en de leeftijd van je kinderen. Gratis.',
  'Babysitters reply': 'Oppassen reageren',
  'Babysitters who can help tap “I can help”. You see their profile and references.':
    'Oppassen die kunnen helpen tikken op “Ik kan helpen”. Je ziet hun profiel en referenties.',
  'Message them on WhatsApp': 'Stuur ze een bericht op WhatsApp',
  'Pick who you like. One payment of {price} unlocks WhatsApp for every babysitter and service.':
    'Kies wie je aanspreekt. Met één betaling van {price} ontgrendel je WhatsApp voor elke oppas en dienst.',
  'Not only babysitters': 'Niet alleen oppassen',
  'Local family services in Amsterdam are on RaisingAmsterdam too.':
    'Ook lokale diensten voor gezinnen in Amsterdam staan op RaisingAmsterdam.',
  'Tutors & homework help': 'Bijles & huiswerkbegeleiding',
  'Dutch lessons for parents': 'Nederlandse les voor ouders',
  'Kids yoga': 'Kinderyoga',
  'Birthday parties': 'Kinderfeestjes',
  'Private chef & family meals': 'Privékok & gezinsmaaltijden',
  'Cleaning & home help': 'Schoonmaak & hulp in huis',
  'Browse all listings →': 'Bekijk alle profielen →',
  'One payment. No subscription.': 'Eén betaling. Geen abonnement.',
  'Post your requests': 'Oproepen plaatsen',
  'See who wants to help': 'Zien wie wil helpen',
  Free: 'Gratis',
  'WhatsApp every babysitter & service': 'WhatsApp met elke oppas & dienst',
  '{price} once': 'eenmalig {price}',
  'Send an SOS when you need someone fast': 'Een SOS sturen als je snel iemand nodig hebt',
  Included: 'Inbegrepen',
  Access: 'Toegang',
  Lifetime: 'Voor altijd',
  'Incl. VAT. You only pay when you want to message someone.':
    'Incl. btw. Je betaalt pas als je iemand een bericht wilt sturen.',
  'See babysitters': 'Bekijk oppassen',

  // ── Share card on the home page (ShareCard) ──────────────────────────────
  'Know someone who could use this?': 'Ken je iemand die dit kan gebruiken?',
  'Pass it on to friends or family.': 'Stuur het door aan vrienden of familie.',
  'Share': 'Deel',
  'Copied': 'Gekopieerd',
  'Copy this address:': 'Kopieer dit adres:',

  // ── SOS card (SosSpotlight) ──────────────────────────────────────────────
  'Post an SOS': 'Plaats een SOS',
  'Their phones ping': 'Hun telefoon gaat af',
  'They WhatsApp you': 'Ze appen je',
  'Need a babysitter today?': 'Vandaag een oppas nodig?',
  'Send an SOS. Babysitters and services who turned on alerts get a ping on their phone right away, and message you on WhatsApp.':
    'Stuur een SOS. Oppassen en diensten die meldingen hebben aangezet krijgen meteen een melding op hun telefoon en sturen je een bericht op WhatsApp.',
  'Send an SOS': 'Stuur een SOS',
  'Babysitter? Turn on SOS alerts': 'Oppas? Zet SOS-meldingen aan',
  'Open the SOS board': 'Open het SOS-bord',
  'Sending an SOS is for members: {price} once{offer}, no subscription. Helping out is free.':
    'Een SOS sturen is voor leden: eenmalig {price}{offer}, geen abonnement. Helpen is gratis.',

  // ── /families/new (request form) ─────────────────────────────────────────
  'Add your neighbourhood so babysitters know where you are.':
    'Vul je buurt in, zodat oppassen weten waar je woont.',
  'Pick at least one moment you need help.': 'Kies minstens één moment waarop je hulp nodig hebt.',
  'You already have 3 open requests. Close one under My requests first.':
    'Je hebt al 3 open oproepen. Sluit er eerst één onder Mijn oproepen.',
  "Couldn't post your request — please try again.":
    'Je oproep kon niet worden geplaatst. Probeer het opnieuw.',
  "Couldn't post your request — please post it again.":
    'Je oproep kon niet worden geplaatst. Plaats hem opnieuw.',
  'Your request is live! Babysitters can see it now.':
    'Je oproep staat online! Oppassen kunnen hem nu zien.',
  'What help do you need?': 'Welke hulp heb je nodig?',
  'Free. Babysitters near you reply.': 'Gratis. Oppassen bij jou in de buurt reageren.',
  Neighbourhood: 'Buurt',
  'When?': 'Wanneer?',
  'Age of your children': 'Leeftijd van je kinderen',
  'A few words (optional)': 'Een paar woorden (optioneel)',
  '· no phone number or email': '· geen telefoonnummer of e-mailadres',
  'One toddler, bedtime at 19:30. English or Dutch.':
    'Eén peuter, bedtijd om 19:30. Engels of Nederlands.',
  'Posting…': 'Plaatsen…',
  'Post my request': 'Plaats mijn oproep',
  'Post my request →': 'Plaats mijn oproep →',
  'No phone number needed. You choose who to message.':
    'Geen telefoonnummer nodig. Jij kiest wie je een bericht stuurt.',
  'Next: a free account, so you can see who replies. No phone number needed.':
    'Hierna: een gratis account, zodat je ziet wie reageert. Geen telefoonnummer nodig.',

  // ── /my-requests ─────────────────────────────────────────────────────────
  new: 'nieuw',
  'Unlock with membership': 'Ontgrendel met lidmaatschap',
  locked: 'vergrendeld',
  '+ New request': '+ Nieuwe oproep',
  '1 babysitter wants to help you': '1 oppas wil je helpen',
  '{n} babysitters want to help you': '{n} oppassen willen je helpen',
  'Unlock WhatsApp to message them directly. {price} once, no subscription.':
    'Ontgrendel WhatsApp om ze direct een bericht te sturen. Eenmalig {price}, geen abonnement.',
  'Unlock WhatsApp': 'Ontgrendel WhatsApp',
  'Loading your requests…': 'Je oproepen worden geladen…',
  "Couldn't load your requests. Check your connection and refresh the page.":
    'Je oproepen konden niet worden geladen. Controleer je verbinding en ververs de pagina.',
  "You haven't posted a request yet.": 'Je hebt nog geen oproep geplaatst.',
  'Post a free request': 'Plaats een gratis oproep',
  'posted {when}': 'geplaatst: {when}',
  closed: 'gesloten',
  'No replies yet': 'Nog geen reacties',
  '1 reply': '1 reactie',
  '{n} replies': '{n} reacties',
  'Babysitters can see your request now. Check back here for replies.':
    'Oppassen kunnen je oproep nu zien. Kijk hier later of er reacties zijn.',
  'Found someone ✓ close this request': 'Iemand gevonden ✓ sluit deze oproep',
  'Close this request?': 'Deze oproep sluiten?',
  "Babysitters will no longer see it and can't reply. This can't be undone.":
    'Oppassen zien hem dan niet meer en kunnen niet reageren. Dit kan niet ongedaan worden gemaakt.',
  'Keep it open': 'Open laten',
  'Closing…': 'Sluiten…',
  'Yes, close it': 'Ja, sluiten',

  // ── Alerts (NotifyButton) ────────────────────────────────────────────────
  '📲 To get SOS alerts on iPhone: tap <0>Share</0> → <1>Add to Home Screen</1>, then open the app from there and allow notifications.':
    '📲 SOS-meldingen op je iPhone: tik op <0>Deel</0> → <1>Zet op beginscherm</1>, open de app daarna vanaf je beginscherm en sta meldingen toe.',
  '🔔 Sign in to get alerted about new SOS requests.': '🔔 Log in om een melding te krijgen bij nieuwe SOS-oproepen.',
  '🔕 Notifications are blocked. Enable them for this site in your browser settings to get SOS alerts.':
    '🔕 Meldingen zijn geblokkeerd. Zet ze voor deze site aan in de instellingen van je browser om SOS-meldingen te krijgen.',
  '✅ SOS alerts are on': '✅ SOS-meldingen staan aan',
  'Get pinged the moment a family posts an SOS.': 'Krijg een melding zodra een gezin een SOS plaatst.',
  '🔔 Get SOS alerts': '🔔 SOS-meldingen aanzetten',
  '🔔 Get an alert when a babysitter replies.': '🔔 Krijg een melding als een oppas reageert.',
  'On iPhone this works once RaisingAmsterdam is on your home screen:':
    'Op de iPhone werkt dit zodra RaisingAmsterdam op je beginscherm staat:',
  '1. In Safari tap <0>Share</0> (on newer iPhones under <1>···</1>)':
    '1. Tik in Safari op <0>Deel</0> (op nieuwere iPhones onder <1>···</1>)',
  '2. Choose <0>Add to Home Screen</0>': '2. Kies <0>Zet op beginscherm</0>',
  '3. Open the app from the new icon and tap <0>Turn on alerts</0>':
    '3. Open de app via het nieuwe icoon en tik op <0>Meldingen aanzetten</0>',
  '🔔 Sign in to get alerts when a babysitter replies.': '🔔 Log in om een melding te krijgen als een oppas reageert.',
  '🔕 Notifications are blocked. Enable them for this site in your browser settings to hear when a babysitter replies.':
    '🔕 Meldingen zijn geblokkeerd. Zet ze voor deze site aan in de instellingen van je browser om te horen wanneer een oppas reageert.',
  '✅ Alerts are on — we ping you when a babysitter replies':
    '✅ Meldingen staan aan. Je krijgt een melding als een oppas reageert',
  'Get an alert when a babysitter replies.': 'Krijg een melding als een oppas reageert.',
  '🔔 Turn on alerts': '🔔 Meldingen aanzetten',
  'Enabling…': 'Aanzetten…',
  'Could not enable notifications.': 'Meldingen konden niet worden aangezet.',
  'Turn off': 'Uitzetten',

  // ── /register ────────────────────────────────────────────────────────────
  'Type the code here. New babysitter? Next you post your free listing so families can find you.':
    'Typ de code hier. Nieuwe oppas? Hierna maak je je gratis profiel, zodat gezinnen je kunnen vinden.',
  'Type the code here, then post your free request. Babysitters near you reply.':
    'Typ de code hier en plaats daarna je gratis oproep. Oppassen bij jou in de buurt reageren.',
  'Type the code here and your request goes live. Babysitters near you can then reply.':
    'Typ de code hier en je oproep staat online. Oppassen bij jou in de buurt kunnen dan reageren.',
  'Continue with Google': 'Doorgaan met Google',
  "That sign-in link has expired or was already used. Enter your email below and we'll send you a fresh one.":
    'Die inloglink is verlopen of al gebruikt. Vul hieronder je e-mailadres in en we sturen je een nieuwe.',
  "That code doesn't match or has expired. Check the newest e-mail, or send a new code.":
    'Die code klopt niet of is verlopen. Kijk in de nieuwste e-mail, of stuur een nieuwe code.',
  'Watch how it works (2 min)': 'Bekijk hoe het werkt (2 min)',
  'Last step: publish your request': 'Laatste stap: zet je oproep online',
  'Post your free request': 'Plaats je gratis oproep',
  'Babysit for families in <0>Amsterdam</0>': 'Oppassen bij gezinnen in <0>Amsterdam</0>',
  'Sign in or join free': 'Log in of meld je gratis aan',
  'Free for babysitters. Always.': 'Gratis voor oppassen. Altijd.',
  'Families message you on WhatsApp.': 'Gezinnen sturen je een bericht op WhatsApp.',
  'Your profile is ready in 2 minutes.': 'Je profiel is in 2 minuten klaar.',
  'Your request is saved. Create your free account so babysitters can see it, and you can see who replies.':
    'Je oproep is bewaard. Maak je gratis account aan, zodat oppassen hem kunnen zien en jij ziet wie reageert.',
  'Create your free account, then tell babysitters what you need. They reply, you choose who to message.':
    'Maak je gratis account aan en vertel oppassen wat je nodig hebt. Zij reageren, jij kiest wie je een bericht stuurt.',
  'One free account for everything on RaisingAmsterdam. No password, we email you a code.':
    'Eén gratis account voor alles op RaisingAmsterdam. Geen wachtwoord, we mailen je een code.',
  'Step 2 of 2: your free account': 'Stap 2 van 2: je gratis account',
  'Step 1 of 2: create your account · Step 2: post your request':
    'Stap 1 van 2: maak je account aan · Stap 2: plaats je oproep',
  'Check your email 📬 We sent a {n}-digit code to {email}.':
    'Check je e-mail 📬 We hebben een code van {n} cijfers gestuurd naar {email}.',
  '{n}-digit code': 'Code van {n} cijfers',
  'Checking…': 'Controleren…',
  'Sign in': 'Inloggen',
  'No e-mail? Check your spam folder, or': 'Geen e-mail? Kijk in je spammap, of',
  'send a new code': 'stuur een nieuwe code',
  'use a different email': 'gebruik een ander e-mailadres',
  or: 'of',
  "Enter your email and we'll send you a {n}-digit code. No password needed.":
    'Vul je e-mailadres in en we sturen je een code van {n} cijfers. Geen wachtwoord nodig.',
  "No Google account? We'll email you a {n}-digit code.":
    'Geen Google-account? We mailen je een code van {n} cijfers.',
  'Your email': 'Je e-mailadres',
  'Sending…': 'Versturen…',
  'Send me a code': 'Stuur mij een code',
  'Already bought access? Sign in, then add your key on the <0>Membership</0> page.':
    'Al toegang gekocht? Log in en vul daarna je sleutel in op de pagina <0>Lidmaatschap</0>.',
  'Looking for a babysitter instead?': 'Zoek je juist een oppas?',
  'Offering a family service? Join here too, it is free.':
    'Bied je een dienst voor gezinnen aan? Meld je ook hier aan, het is gratis.',
  'See how to post your listing': 'Zo maak je je profiel',
  '2 minutes, start to finish': '2 minuten, van begin tot eind',
  'How to post your listing on RaisingAmsterdam': 'Zo maak je je profiel op RaisingAmsterdam',
  'Play the 2-minute video on how to post your listing':
    'Speel de video van 2 minuten af over het maken van je profiel',
  'Preview of the tutorial showing babysitters how to post a listing on RaisingAmsterdam':
    'Voorbeeld van de uitlegvideo waarin oppassen zien hoe ze een profiel maken op RaisingAmsterdam',

  // ── /membership ──────────────────────────────────────────────────────────
  'Thank you for your payment!': 'Bedankt voor je betaling!',
  'Become a member': 'Word lid',
  'Sign in with the same account you used before paying, and your membership will be there.':
    'Log in met hetzelfde account dat je vóór het betalen gebruikte, dan staat je lidmaatschap klaar.',
  "Sign in first (it's free) — then unlock contact whenever you're ready.":
    'Log eerst in (dat is gratis). Daarna ontgrendel je contact wanneer je er klaar voor bent.',
  "You're a member!": 'Je bent lid!',
  'You can now message babysitters and local services directly on WhatsApp — anytime, no subscription.':
    'Je kunt oppassen en lokale diensten nu direct een bericht sturen op WhatsApp. Altijd, zonder abonnement.',
  'See who replied to your requests': 'Bekijk wie op je oproepen heeft gereageerd',
  'Browse listings': 'Bekijk profielen',
  'Browse all listings': 'Bekijk alle profielen',
  'Payment received': 'Betaling ontvangen',
  'Unlocking your membership… this takes a few seconds.':
    'Je lidmaatschap wordt ontgrendeld… dit duurt een paar seconden.',
  'Almost there': 'Bijna klaar',
  "Your payment is still being confirmed. Please refresh this page in a few minutes. If it still doesn't unlock, email <0>raisingamsterdam.info@gmail.com</0> and we'll sort it out right away.":
    'Je betaling wordt nog bevestigd. Ververs deze pagina over een paar minuten. Lukt het dan nog niet, mail dan naar <0>raisingamsterdam.info@gmail.com</0> en we lossen het meteen op.',
  Refresh: 'Verversen',
  'Enter your access key, or buy access below.': 'Vul je toegangssleutel in, of koop hieronder toegang.',
  'This purchase was refunded, so it can no longer unlock access.':
    'Deze aankoop is terugbetaald en geeft daarom geen toegang meer.',
  'That key looks invalid. Double-check it, or buy access below.':
    'Die sleutel lijkt niet te kloppen. Controleer hem, of koop hieronder toegang.',
  'Could not verify your key right now. Please try again.':
    'Je sleutel kon nu niet worden gecontroleerd. Probeer het opnieuw.',
  'Unlock contact': 'Ontgrendel contact',
  '<0>{now} once</0> for the first 100 families (then {full}), incl. VAT — no subscription, no recurring fees.':
    '<0>Eenmalig {now}</0> voor de eerste 100 gezinnen (daarna {full}), incl. btw. Geen abonnement, geen terugkerende kosten.',
  '<0>{full} once</0>, incl. VAT — no subscription, no recurring fees.':
    '<0>Eenmalig {full}</0>, incl. btw. Geen abonnement, geen terugkerende kosten.',
  'Membership unlocks:': 'Met het lidmaatschap kun je:',
  '<0>Send an SOS</0> when you need a sitter fast: babysitters and services with alerts on get a ping right away':
    '<0>Een SOS sturen</0> als je snel een oppas nodig hebt: oppassen en diensten met meldingen aan krijgen meteen een melding',
  'Message babysitters & local services directly on WhatsApp':
    'Oppassen & lokale diensten direct een bericht sturen op WhatsApp',
  'See which babysitters replied to your request — and message them':
    'Zien welke oppassen op je oproep hebben gereageerd, en ze een bericht sturen',
  'Reach out as often as you like — pay once, keep forever':
    'Zo vaak contact opnemen als je wilt: één keer betalen, voor altijd toegang',
  'Support a small, ad-free community for expat parents 💛':
    'Een kleine, reclamevrije community voor expat-ouders steunen 💛',
  'Get access': 'Krijg toegang',
  '<0>Pay with iDEAL, card or Apple Pay.</0> Secure checkout by Stripe. Your membership unlocks automatically right after paying — no key needed. The checkout and your bank statement show <1>{seller}</1>, our payment partner.':
    '<0>Betaal met iDEAL, creditcard of Apple Pay.</0> Veilig afrekenen via Stripe. Je lidmaatschap wordt direct na het betalen automatisch ontgrendeld, zonder sleutel. Op de betaalpagina en je bankafschrift staat <1>{seller}</1>, onze betaalpartner.',
  'Or pay with Gumroad (card, PayPal):': 'Of betaal via Gumroad (creditcard, PayPal):',
  'Pay via Gumroad': 'Betaal via Gumroad',
  'Already paid? Paste the access key from your Gumroad email:':
    'Al betaald? Plak hier de toegangssleutel uit je e-mail van Gumroad:',
  'Your access key': 'Je toegangssleutel',
  'Unlocking…': 'Ontgrendelen…',
  '🔓 Unlock with my key': '🔓 Ontgrendel met mijn sleutel',
  'First 100 families pay {now} instead of {full}.':
    'De eerste 100 gezinnen betalen {now} in plaats van {full}.',
  'Use this link to get the discount': 'Gebruik deze link voor de korting',
  '<0>Secure payment via Gumroad.</0> Gumroad is a US payment platform that creators worldwide have used since 2011. It is less known in Europe, so the name may be new to you. You can pay by card, PayPal or Apple Pay where available. We never see your card details, and your access key arrives by email right away. Gumroad charges in US dollars, so your bank may add a small conversion fee.':
    '<0>Veilig betalen via Gumroad.</0> Gumroad is een Amerikaans betaalplatform dat makers wereldwijd sinds 2011 gebruiken. In Europa is het minder bekend, dus de naam is misschien nieuw voor je. Je kunt betalen met creditcard, PayPal of Apple Pay waar dat beschikbaar is. Wij zien je kaartgegevens nooit en je toegangssleutel komt meteen per e-mail. Gumroad rekent af in Amerikaanse dollars, dus je bank kan een kleine omrekenkost rekenen.',

  // ── Languages a babysitter speaks (stored in English) ───────────────────
  English: 'Engels',
  Dutch: 'Nederlands',
  French: 'Frans',
  German: 'Duits',
  Spanish: 'Spaans',
  Other: 'Anders',
  'To be agreed with the parents': 'In overleg met de ouders',

  // ── "Your listing isn't live" dialog (ListingGate) ───────────────────────
  "Your listing isn't live yet!": 'Je profiel staat nog niet online!',
  'Signing up is only step 1. Until you post your listing, <0>parents cannot see you at all</0> — your profile is invisible.':
    'Aanmelden is pas stap 1. Zolang je je profiel niet afmaakt, <0>kunnen ouders je helemaal niet zien</0>.',
  '✍️ Finish my listing (2 min)': '✍️ Maak mijn profiel af (2 min)',
  'Leave anyway — I understand nobody can find me': 'Toch weggaan. Ik begrijp dat niemand mij kan vinden',

  // ── References (ReferencesManager) ───────────────────────────────────────
  'Copy this link:': 'Kopieer deze link:',
  "Couldn't save — please try again.": 'Opslaan is niet gelukt. Probeer het opnieuw.',
  '⭐ Get references': '⭐ Vraag referenties',
  "Families you've worked for can vouch for you — no account needed. You approve each one before it shows.":
    'Gezinnen waarvoor je hebt gewerkt kunnen iets over je schrijven, zonder account. Jij keurt elke referentie goed voordat hij zichtbaar is.',
  'Send on WhatsApp': 'Stuur via WhatsApp',
  'Copied ✓': 'Gekopieerd ✓',
  'Copy link': 'Kopieer link',
  '1 new reference to approve': '1 nieuwe referentie om goed te keuren',
  '{n} new references to approve': '{n} nieuwe referenties om goed te keuren',
  'Show on my profile': 'Toon op mijn profiel',
  "Don't show": 'Niet tonen',
  '{n} on your profile': '{n} op je profiel',
  Hide: 'Verbergen',

  // ── SOS alerts card ──────────────────────────────────────────────────────
  'Turn on SOS alerts': 'Zet SOS-meldingen aan',
  'Families who need a sitter fast send an SOS. With alerts on, your phone pings right away and you can be the one who helps.':
    'Gezinnen die snel een oppas nodig hebben sturen een SOS. Met meldingen aan krijg je meteen een melding op je telefoon en kun jij degene zijn die helpt.',

  // ── /dashboard ───────────────────────────────────────────────────────────
  'Post your first listing': 'Maak je eerste profiel',
  'Tell families who you are and how you can help.': 'Vertel gezinnen wie je bent en hoe je kunt helpen.',
  Start: 'Begin',
  'Add a photo': 'Voeg een foto toe',
  'A friendly face gets far more replies from parents.':
    'Met een vriendelijk gezicht krijg je veel meer reacties van ouders.',
  'Add photo': 'Foto toevoegen',
  'Complete your profile': 'Maak je profiel compleet',
  'Add a description, the languages you speak and your availability.':
    'Voeg een beschrijving toe, de talen die je spreekt en je beschikbaarheid.',
  Finish: 'Afmaken',
  "You're all set! 🎉": 'Je bent helemaal klaar! 🎉',
  'Your profile is complete and live. Parents can now find and message you.':
    'Je profiel is compleet en staat online. Ouders kunnen je nu vinden en een bericht sturen.',
  'Finish setting up your profile': 'Maak je profiel af',
  '{done} of {total} done — just a couple more steps to start getting replies.':
    '{done} van {total} klaar. Nog een paar stappen en je krijgt reacties.',
  'App added to your home screen': 'App staat op je beginscherm',
  "You're all set — open RaisingAmsterdam any time straight from your home screen, and you'll be able to receive SOS alerts.":
    'Alles staat klaar. Open RaisingAmsterdam wanneer je wilt vanaf je beginscherm; je kunt nu SOS-meldingen ontvangen.',
  "Open this page in <0>Safari</0> (it won't work in Chrome or in-app browsers on iPhone).":
    'Open deze pagina in <0>Safari</0> (in Chrome of in de browser van een andere app werkt het op de iPhone niet).',
  'Tap the <0>Share</0> button — the square with an arrow pointing up ⬆️ — in the bar at the bottom of the screen.':
    'Tik op de knop <0>Deel</0>, het vierkant met de pijl omhoog ⬆️, in de balk onderaan het scherm.',
  'In the menu that slides up, scroll down and tap <0>Add to Home Screen</0>.':
    'Scrol in het menu dat omhoog schuift naar beneden en tik op <0>Zet op beginscherm</0>.',
  'Tap <0>Add</0> in the top-right corner.': 'Tik rechtsboven op <0>Voeg toe</0>.',
  'Done! The <0>RaisingAmsterdam</0> icon is now on your home screen — open it from there from now on.':
    'Klaar! Het icoon van <0>RaisingAmsterdam</0> staat nu op je beginscherm. Open de app voortaan vanaf daar.',
  '📌 On iPhone, adding the app to your home screen is required to receive SOS alerts. Once added, open the app and tap “🔔 Get SOS alerts” on the SOS page to turn on notifications.':
    '📌 Op de iPhone moet de app op je beginscherm staan om SOS-meldingen te ontvangen. Open daarna de app en tik op de SOS-pagina op “🔔 SOS-meldingen aanzetten”.',
  'Open this page in <0>Chrome</0>.': 'Open deze pagina in <0>Chrome</0>.',
  'Tap the menu — the three dots ⋮ in the top-right corner.': 'Tik op het menu, de drie puntjes ⋮ rechtsboven.',
  'Tap <0>Install app</0> (on some phones it says <1>Add to Home screen</1>).':
    'Tik op <0>App installeren</0> (op sommige telefoons staat er <1>Toevoegen aan startscherm</1>).',
  'Confirm by tapping <0>Install</0> / <1>Add</1>.': 'Bevestig met <0>Installeren</0> / <1>Toevoegen</1>.',
  'Done! The <0>RaisingAmsterdam</0> icon is now on your home screen.':
    'Klaar! Het icoon van <0>RaisingAmsterdam</0> staat nu op je startscherm.',
  '🔔 After installing, open the app and tap “Get SOS alerts” on the SOS page to turn on notifications.':
    '🔔 Open na het installeren de app en tik op de SOS-pagina op “SOS-meldingen aanzetten”.',
  "You're on a computer right now. To add RaisingAmsterdam to your phone, open <0>raisingamsterdam.com</0> on your phone and follow the steps below.":
    'Je zit nu achter een computer. Om RaisingAmsterdam op je telefoon te zetten, open je <0>raisingamsterdam.com</0> op je telefoon en volg je de stappen hieronder.',
  '📱 On iPhone (Safari)': '📱 Op de iPhone (Safari)',
  'Open the page in <0>Safari</0>.': 'Open de pagina in <0>Safari</0>.',
  'Tap the <0>Share</0> button ⬆️ at the bottom.': 'Tik onderaan op de knop <0>Deel</0> ⬆️.',
  'Scroll down and tap <0>Add to Home Screen</0>.': 'Scrol naar beneden en tik op <0>Zet op beginscherm</0>.',
  '📌 On iPhone this is required to receive SOS alerts.': '📌 Op de iPhone is dit nodig om SOS-meldingen te ontvangen.',
  '🤖 On Android (Chrome)': '🤖 Op Android (Chrome)',
  'Open the page in <0>Chrome</0>.': 'Open de pagina in <0>Chrome</0>.',
  'Tap the menu ⋮ (top-right).': 'Tik op het menu ⋮ (rechtsboven).',
  'Tap <0>Install app</0> / <1>Add to Home screen</1>.': 'Tik op <0>App installeren</0> / <1>Toevoegen aan startscherm</1>.',
  'Confirm with <0>Install</0> / <1>Add</1>.': 'Bevestig met <0>Installeren</0> / <1>Toevoegen</1>.',
  'Add the app to your home screen': 'Zet de app op je beginscherm',
  'Need someone today? Send an SOS': 'Vandaag iemand nodig? Stuur een SOS',
  'Open SOS board': 'Open het SOS-bord',
  'Babysitters and services who turned on alerts get a ping on their phone right away, and message you on WhatsApp. Sending an SOS is for members.':
    'Oppassen en diensten die meldingen hebben aangezet krijgen meteen een melding op hun telefoon en sturen je een bericht op WhatsApp. Een SOS sturen is voor leden.',
  'Welcome! 👋': 'Welkom! 👋',
  "Here's how to find help in Amsterdam.": 'Zo vind je hulp in Amsterdam.',
  'Tell babysitters what you need': 'Vertel oppassen wat je nodig hebt',
  "Post your neighbourhood, days and your children's ages. Babysitters who can help reply, and you see them under My requests.":
    'Plaats je buurt, de dagen en de leeftijd van je kinderen. Oppassen die kunnen helpen reageren, en je ziet ze onder Mijn oproepen.',
  'Find babysitters & local services': 'Vind oppassen & lokale diensten',
  'Find a babysitter': 'Vind een oppas',
  'Local services': 'Lokale diensten',
  'Browse trusted babysitters and family services in Amsterdam. Use the filters to narrow by area, language and age group.':
    'Bekijk betrouwbare oppassen en diensten voor gezinnen in Amsterdam. Gebruik de filters om te zoeken op buurt, taal en leeftijdsgroep.',
  'How to get in touch': 'Zo neem je contact op',
  'Browse babysitters': 'Bekijk oppassen',
  'Found someone? Open their listing and tap <0>Contact via WhatsApp</0> to message them directly — no middleman, no waiting.':
    'Iemand gevonden? Open het profiel en tik op <0>Contact via WhatsApp</0> om direct een bericht te sturen. Geen tussenpersoon, geen wachttijd.',
  '💜 Member': '💜 Lid',
  'Free account': 'Gratis account',
  '{price} once{offer} — no subscription. Send an SOS when you need someone fast, and message babysitters and local services directly on WhatsApp, as often as you like.':
    'Eenmalig {price}{offer}, geen abonnement. Stuur een SOS als je snel iemand nodig hebt en stuur oppassen en lokale diensten direct een bericht op WhatsApp, zo vaak als je wilt.',
  "✍️ Your listing isn't live yet — publish it now (2 min)":
    '✍️ Je profiel staat nog niet online. Maak het nu af (2 min)',
  '＋ Offer babysitting or a service — post a listing (free)':
    '＋ Bied oppas of een dienst aan: maak een profiel (gratis)',

  // ── /families ────────────────────────────────────────────────────────────
  '1 person has offered help': '1 persoon heeft hulp aangeboden',
  '{n} people have offered help': '{n} mensen hebben hulp aangeboden',
  "Couldn't send your offer — please try again.": 'Je aanbod kon niet worden verstuurd. Probeer het opnieuw.',
  'Your request · see who replied': 'Jouw oproep · bekijk wie heeft gereageerd',
  '✓ You offered help': '✓ Je hebt hulp aangeboden',
  Withdraw: 'Intrekken',
  'I can help · sign up free': 'Ik kan helpen · meld je gratis aan',
  'I can help · post your free listing first': 'Ik kan helpen · maak eerst je gratis profiel',
  '🙋 I can help': '🙋 Ik kan helpen',
  'Families looking for help': 'Gezinnen die hulp zoeken',
  'Parents in Amsterdam post what they need. Babysitters and services can offer help — free.':
    'Ouders in Amsterdam plaatsen wat ze nodig hebben. Oppassen en diensten kunnen gratis hulp aanbieden.',
  'Looking for a babysitter?': 'Zoek je een oppas?',
  'Post a free request. Babysitters near you reply.':
    'Plaats een gratis oproep. Oppassen bij jou in de buurt reageren.',
  'Offer help with:': 'Bied hulp aan met:',
  'Loading requests…': 'Oproepen worden geladen…',
  'Could not load requests:': 'Oproepen konden niet worden geladen:',
  'No requests right now.': 'Op dit moment zijn er geen oproepen.',
  'When a family posts what they need, it shows up here.':
    'Zodra een gezin plaatst wat het nodig heeft, zie je het hier.',

  // ── /my-listings ─────────────────────────────────────────────────────────
  View: 'Bekijken',
  Edit: 'Bewerken',
  'Delete?': 'Verwijderen?',
  'Deleting…': 'Verwijderen…',
  'Yes, delete': 'Ja, verwijderen',
  Cancel: 'Annuleren',
  Delete: 'Verwijderen',
  'Listing deleted.': 'Profiel verwijderd.',
  'Manage the listings you’ve posted.': 'Beheer de profielen die je hebt gemaakt.',
  '+ New listing': '+ Nieuw profiel',
  'Loading your listings…': 'Je profielen worden geladen…',
  'Something went wrong:': 'Er ging iets mis:',
  'You haven’t posted any listings yet.': 'Je hebt nog geen profiel gemaakt.',

  // ── /post-listing (listing form) ─────────────────────────────────────────
  'Could not process that image.': 'Die afbeelding kon niet worden verwerkt.',
  'Could not read that image.': 'Die afbeelding kon niet worden gelezen.',
  'What you offer': 'Wat je aanbiedt',
  'Contact & area': 'Contact & buurt',
  'Finishing touches': 'De puntjes op de i',
  'Part {n} of 3 — {label}': 'Deel {n} van 3: {label}',
  '(optional)': '(optioneel)',
  "Couldn't save your choice — please try again.": 'Je keuze kon niet worden opgeslagen. Probeer het opnieuw.',
  "This listing couldn't be loaded, or it isn't yours to edit.":
    'Dit profiel kon niet worden geladen, of het is niet van jou.',
  'Please choose an image file (JPG or PNG).': 'Kies een afbeelding (JPG of PNG).',
  'That image is enormous — please pick one under 25 MB.':
    'Die afbeelding is erg groot. Kies er een van minder dan 25 MB.',
  'Please sign in again to upload a photo.': 'Log opnieuw in om een foto te uploaden.',
  'Upload failed. Please try again.': 'Uploaden is niet gelukt. Probeer het opnieuw.',
  'Please add a short title, e.g. "Experienced babysitter in De Pijp".':
    'Voeg een korte titel toe, bijvoorbeeld "Ervaren oppas in De Pijp".',
  'Please describe what you offer — parents read this first.':
    'Beschrijf wat je aanbiedt. Dit lezen ouders als eerste.',
  'Please pick at least one age group you work with.': 'Kies minstens één leeftijdsgroep waarmee je werkt.',
  'Please enter a WhatsApp number so parents can contact you.':
    'Vul een WhatsApp-nummer in, zodat ouders contact met je kunnen opnemen.',
  'Enter a valid WhatsApp number, e.g. +31612345678 or 0612345678.':
    'Vul een geldig WhatsApp-nummer in, bijvoorbeeld +31612345678 of 0612345678.',
  'Please fill in a postcode — not sure? Just type 0000.':
    'Vul een postcode in. Weet je hem niet? Typ dan 0000.',
  'Your listing is live! 🎉': 'Je profiel staat online! 🎉',
  'Please fill in title, category and postcode.': 'Vul de titel, de categorie en de postcode in.',
  'Please enter a WhatsApp number so members can contact you.':
    'Vul een WhatsApp-nummer in, zodat leden contact met je kunnen opnemen.',
  'Listing updated! ✅': 'Profiel bijgewerkt! ✅',
  Photo: 'Foto',
  'Your listing': 'Je profiel',
  'Uploading…': 'Uploaden…',
  'Change photo': 'Andere foto',
  '📷 Upload photo': '📷 Foto uploaden',
  Remove: 'Verwijderen',
  "A friendly face helps parents choose you. Any photo works — we'll resize it for you.":
    'Een vriendelijk gezicht helpt ouders om voor jou te kiezen. Elke foto is goed, wij passen het formaat aan.',
  Price: 'Prijs',
  '(recommended)': '(aanbevolen)',
  '€12/hour': '€12/uur',
  'Area(s)': 'Buurt(en)',
  "Where you work / where you're based": 'Waar je werkt / waar je woont',
  'Years of experience': 'Jaren ervaring',
  'Select…': 'Kies…',
  'Languages spoken': 'Talen die je spreekt',
  Availability: 'Beschikbaarheid',
  'Loading your listing…': 'Je profiel wordt geladen…',
  'STEP 2 OF 2': 'STAP 2 VAN 2',
  "You're in! 🎉 One thing left…": 'Je bent binnen! 🎉 Nog één ding…',
  'Which one are you?': 'Wat past bij jou?',
  '🍼 I offer babysitting or a service': '🍼 Ik bied oppas of een dienst aan',
  'Post your free listing so families can find you — takes 2 minutes.':
    'Maak je gratis profiel zodat gezinnen je kunnen vinden. Het kost 2 minuten.',
  "👨‍👩‍👧 I'm a parent looking for help": '👨‍👩‍👧 Ik ben een ouder en zoek hulp',
  'One moment…': 'Een moment…',
  'Tell us what you need — babysitters reply. Free.': 'Vertel wat je nodig hebt, oppassen reageren. Gratis.',
  'Edit listing': 'Profiel bewerken',
  'Update your listing details below.': 'Pas hieronder de gegevens van je profiel aan.',
  'Basic info': 'Basisgegevens',
  Title: 'Titel',
  'Experienced babysitter in De Pijp': 'Ervaren oppas in De Pijp',
  Category: 'Categorie',
  Description: 'Beschrijving',
  'Tell families about yourself…': 'Vertel gezinnen iets over jezelf…',
  'Location & rate': 'Locatie & tarief',
  Postcode: 'Postcode',
  'Experience & availability': 'Ervaring & beschikbaarheid',
  'Age groups you work with': 'Leeftijdsgroepen waarmee je werkt',
  Contact: 'Contact',
  'WhatsApp number': 'WhatsApp-nummer',
  '+31612345678 or 0612345678': '+31612345678 of 0612345678',
  'Members will contact you via WhatsApp': 'Leden nemen contact met je op via WhatsApp',
  'Saving…': 'Opslaan…',
  '✅ Save changes': '✅ Wijzigingen opslaan',
  'Post a listing': 'Maak een profiel',
  '✍️ Step 2 of 2: publish your listing': '✍️ Stap 2 van 2: maak je profiel',
  'Just a few questions — takes 2 minutes.': 'Een paar vragen, het kost 2 minuten.',
  'Without a listing, your profile stays invisible.': 'Zonder profiel kunnen gezinnen je niet vinden.',
  '✍️ Picked up where you left off — your answers were saved.':
    '✍️ Je gaat verder waar je was gebleven. Je antwoorden zijn bewaard.',
  'What do you offer?': 'Wat bied je aan?',
  'I offer…': 'Ik bied aan…',
  'What you offer — tell the families about yourself': 'Wat je aanbiedt: vertel gezinnen iets over jezelf',
  "I'm a warm, reliable sitter with 5 years of experience…":
    'Ik ben een warme, betrouwbare oppas met 5 jaar ervaring…',
  'Next → contact details': 'Verder → contactgegevens',
  'How can parents reach you?': 'Hoe kunnen ouders je bereiken?',
  'Parents will contact you via WhatsApp — this is how families reach you.':
    'Ouders nemen contact met je op via WhatsApp. Zo bereiken gezinnen je.',
  'Not from Amsterdam or not sure? Just type <0>0000</0>.':
    'Niet uit Amsterdam of weet je het niet? Typ dan <0>0000</0>.',
  'Publishing…': 'Plaatsen…',
  '🎉 Publish my listing': '🎉 Zet mijn profiel online',
  '← Back': '← Terug',
  '🎉 Your listing is live!': '🎉 Je profiel staat online!',
  "A photo and a few details get you far more replies — add them now while you're here, or skip and do it later.":
    'Met een foto en een paar details krijg je veel meer reacties. Voeg ze nu toe, of sla dit over en doe het later.',
  'One more thing: turn on SOS alerts': 'Nog één ding: zet SOS-meldingen aan',
  'Stand out (optional)': 'Val op (optioneel)',
  '💾 Save details': '💾 Details opslaan',
  "Skip — I'm done": 'Overslaan, ik ben klaar',
  'Your listing is LIVE!': 'Je profiel staat ONLINE!',
  'Families in Amsterdam can now find you.': 'Gezinnen in Amsterdam kunnen je nu vinden.',

  // ── /sos (board) and /sos/new ────────────────────────────────────────────
  'Only babysitters and services with a listing can contact families.':
    'Alleen oppassen en diensten met een profiel kunnen contact opnemen met gezinnen.',
  'Could not load the contact. Please try again.': 'Het contact kon niet worden geladen. Probeer het opnieuw.',
  'This SOS is no longer open.': 'Deze SOS is niet meer open.',
  Today: 'Vandaag',
  '🚨 SOS · needs a sitter': '🚨 SOS · zoekt een oppas',
  TODAY: 'VANDAAG',
  'As soon as possible': 'Zo snel mogelijk',
  'This is your request.': 'Dit is jouw oproep.',
  'Mark filled': 'Opgelost',
  '💬 I can help · sign in': '💬 Ik kan helpen · log in',
  'Only signed-in babysitters and services see the family’s WhatsApp.':
    'Alleen ingelogde oppassen en diensten zien het WhatsApp-nummer van het gezin.',
  '💬 I can help · post your free listing first': '💬 Ik kan helpen · maak eerst je gratis profiel',
  '💬 Open WhatsApp': '💬 Open WhatsApp',
  '💬 Help out — message on WhatsApp': '💬 Help mee: stuur een bericht op WhatsApp',
  'Post your free listing': 'Maak je gratis profiel',
  'Sign in to post SOS': 'Log in om een SOS te plaatsen',
  '🔒 Unlock to post SOS': '🔒 Ontgrendel om een SOS te plaatsen',
  '+ Post SOS': '+ Plaats SOS',
  '🚨 SOS babysitters': '🚨 SOS-oppas',
  'Families who need a sitter at short notice. Can you help?':
    'Gezinnen die op korte termijn een oppas nodig hebben. Kun jij helpen?',
  '<0>How SOS works:</0> stuck without a sitter? Members post a quick request. It shows up here in red, and babysitters who turned on alerts get a ping right away. Only signed-in babysitters and services with a listing see your WhatsApp number. Helping out is free; turn on alerts below so you never miss an SOS.':
    '<0>Zo werkt SOS:</0> zit je zonder oppas? Leden plaatsen een korte oproep. Die verschijnt hier in het rood, en oppassen die meldingen hebben aangezet krijgen meteen een melding. Alleen ingelogde oppassen en diensten met een profiel zien je WhatsApp-nummer. Helpen is gratis; zet hieronder meldingen aan, dan mis je geen SOS.',
  'Loading SOS requests…': 'SOS-oproepen worden geladen…',
  'No SOS requests right now. 🎉': 'Op dit moment zijn er geen SOS-oproepen. 🎉',
  "When a family needs urgent help, it'll show up here.":
    'Zodra een gezin dringend hulp nodig heeft, zie je het hier.',
  'Posting SOS is a member feature': 'Een SOS plaatsen is voor leden',
  'Become a member to post urgent requests and reach babysitters in seconds. Browsing and helping out stays free for everyone.':
    'Word lid om dringende oproepen te plaatsen en oppassen binnen een paar seconden te bereiken. Rondkijken en helpen blijft voor iedereen gratis.',
  'Please pick the date you need help.': 'Kies de datum waarop je hulp nodig hebt.',
  'Please add an area or a postcode so sitters know where you are.':
    'Vul een buurt of postcode in, zodat oppassen weten waar je woont.',
  'You can post up to 3 SOS requests in 24 hours, for the next 3 days.':
    'Je kunt maximaal 3 SOS-oproepen per 24 uur plaatsen, voor de komende 3 dagen.',
  'Please check the details: a shorter note or time, and a valid WhatsApp number.':
    'Controleer de gegevens: een kortere notitie of tijd, en een geldig WhatsApp-nummer.',
  'Your SOS is live — sitters can see it now! 🚨': 'Je SOS staat online. Oppassen kunnen hem nu zien! 🚨',
  '🚨 Need a sitter now': '🚨 Nu een oppas nodig',
  'Post an urgent request and available sitters in Amsterdam can reach you right away.':
    'Plaats een dringende oproep en beschikbare oppassen in Amsterdam kunnen je meteen bereiken.',
  'When do you need help? *': 'Wanneer heb je hulp nodig? *',
  Time: 'Tijd',
  'e.g. tonight 18:00–22:00': 'bijv. vanavond 18:00–22:00',
  Area: 'Buurt',
  "Child's age": 'Leeftijd van je kind',
  Note: 'Notitie',
  'Anything sitters should know…': 'Wat oppassen moeten weten…',
  'Your WhatsApp number *': 'Je WhatsApp-nummer *',
  'Sitters will message you here. Only signed-in babysitters and services with a listing on RaisingAmsterdam can see this number.':
    'Oppassen sturen je hier een bericht. Alleen ingelogde oppassen en diensten met een profiel op RaisingAmsterdam kunnen dit nummer zien.',
  '🚨 Post SOS request': '🚨 Plaats SOS-oproep',

  // ── Home ─────────────────────────────────────────────────────────────────
  'Find trusted babysitters': 'Vind betrouwbare oppassen',
  'Meet expat parents nearby': 'Ontmoet expat-ouders in de buurt',
  'Discover local services': 'Ontdek lokale diensten',
  'Babysitters in <0>Amsterdam</0>': 'Oppassen in <0>Amsterdam</0>',
  'English-speaking babysitters for international families. You message them on WhatsApp.':
    'Engelssprekende oppassen voor internationale gezinnen. Je stuurt ze een bericht op WhatsApp.',
  'I need a babysitter': 'Ik zoek een oppas',
  'See babysitters · free to look': 'Gratis rondkijken',
  'I am a babysitter': 'Ik ben oppas',
  'Get found by families · always free': 'Laat gezinnen je vinden · altijd gratis',
  'Babysitters get a ping on their phone': 'Oppassen krijgen een melding op hun telefoon',
  'Send SOS': 'Stuur SOS',
  'Babysitters on RaisingAmsterdam': 'Oppassen op RaisingAmsterdam',
  'See all babysitters →': 'Bekijk alle oppassen →',

  // ── /listings and /listings/:id ──────────────────────────────────────────
  All: 'Alles',
  'Everything in one place — babysitters, local services and community groups.':
    'Alles op één plek: oppassen, lokale diensten en communitygroepen.',
  '🍼 Babysitters offering childcare — browse profiles, reviews and rates.':
    '🍼 Oppassen die kinderopvang aanbieden: bekijk profielen, beoordelingen en tarieven.',
  '🛠 Paid local services for families — cleaning, tutoring, classes, photography and more.':
    '🛠 Betaalde lokale diensten voor gezinnen: schoonmaak, bijles, lessen, fotografie en meer.',
  '🤝 Community & groups — playgroups, language groups and (often free) activities to join.':
    '🤝 Community & groepen: speelgroepen, taalgroepen en (vaak gratis) activiteiten om aan mee te doen.',
  'Sign in to contact': 'Log in om contact op te nemen',
  '🔒 Unlock to contact': '🔒 Ontgrendel om contact op te nemen',
  '💬 Contact via WhatsApp': '💬 Contact via WhatsApp',
  'Trusted babysitters and local family services in Amsterdam — for a little more peace of mind.':
    'Betrouwbare oppassen en lokale diensten voor gezinnen in Amsterdam, voor wat meer rust.',
  '1 family needs a sitter right now': '1 gezin heeft nu een oppas nodig',
  '{n} families need a sitter right now': '{n} gezinnen hebben nu een oppas nodig',
  'See SOS →': 'Bekijk SOS →',
  '🔍 Search by name, area, keyword…': '🔍 Zoek op naam, buurt, trefwoord…',
  '🗣 Any language': '🗣 Elke taal',
  '👶 Any age group': '👶 Elke leeftijdsgroep',
  '✕ Clear': '✕ Wissen',
  'Loading listings…': 'Profielen worden geladen…',
  'Could not load listings:': 'Profielen konden niet worden geladen:',
  'No listings match your search. Try clearing the filters.':
    'Geen profielen gevonden voor je zoekopdracht. Wis de filters en probeer het opnieuw.',
  'No listings yet. Be the first to post!': 'Nog geen profielen. Maak als eerste een profiel!',
  '1 listing': '1 resultaat',
  '1 listing found': '1 resultaat gevonden',
  '{n} listings': '{n} resultaten',
  '{n} listings found': '{n} resultaten gevonden',
  '← Back to listings': '← Terug naar overzicht',
  '{n} years': '{n} jaar',
  'Loading listing…': 'Profiel wordt geladen…',
  'Could not load listing:': 'Profiel kon niet worden geladen:',
  'This listing doesn’t exist anymore.': 'Dit profiel bestaat niet meer.',
  '1 review': '1 beoordeling',
  '{n} reviews': '{n} beoordelingen',
  Experience: 'Ervaring',
  'Age groups': 'Leeftijdsgroepen',
  Languages: 'Talen',

  // ── Reviews ──────────────────────────────────────────────────────────────
  'Used this service? Leave a review': 'Deze dienst gebruikt? Schrijf een beoordeling',
  'to review this service': 'om deze dienst te beoordelen',
  'Been to this group? Leave a review': 'Bij deze groep geweest? Schrijf een beoordeling',
  'to review this group': 'om deze groep te beoordelen',
  'Worked with this babysitter? Leave a review': 'Met deze oppas gewerkt? Schrijf een beoordeling',
  'to review this babysitter': 'om deze oppas te beoordelen',
  'Leave a review': 'Schrijf een beoordeling',
  'to leave a review': 'om een beoordeling te schrijven',
  'Please pick a star rating.': 'Kies een aantal sterren.',
  'Could not save your review.': 'Je beoordeling kon niet worden opgeslagen.',
  Reviews: 'Beoordelingen',
  'Edit your review': 'Bewerk je beoordeling',
  'Share your experience (optional)…': 'Deel je ervaring (optioneel)…',
  'Update review': 'Beoordeling bijwerken',
  'Submit review': 'Beoordeling plaatsen',
  'Loading reviews…': 'Beoordelingen worden geladen…',
  "No reviews yet. Send your link to families you've worked for.":
    'Nog geen beoordelingen. Stuur je link naar gezinnen waarvoor je hebt gewerkt.',
  'No reviews yet — be the first to leave one.': 'Nog geen beoordelingen. Schrijf de eerste.',
  Reference: 'Referentie',
  '✓ Verified member': '✓ Geverifieerd lid',
  "Couldn't close the request. Check your connection and try again.":
    'De oproep kon niet worden gesloten. Controleer je verbinding en probeer het opnieuw.',

  // ── Alerts everywhere (11. 12. 2026) ─────────────────────────────────────
  '📲 To get alerts on iPhone: in Safari tap <0>Share</0> → <1>Add to Home Screen</1>, then open the app from the new icon and tap “Turn on alerts”.':
    '📲 Meldingen op je iPhone: tik in Safari op <0>Deel</0> → <1>Zet op beginscherm</1>, open de app daarna via het nieuwe icoon en tik op “Meldingen aanzetten”.',
  '🔔 Sign in to get alerted when a family needs a babysitter.': '🔔 Log in om een melding te krijgen als een gezin een oppas zoekt.',
  '🔕 Notifications are blocked. Enable them for this site in your browser settings to get alerts.':
    '🔕 Meldingen zijn geblokkeerd. Zet ze voor deze site aan in de instellingen van je browser om meldingen te krijgen.',
  '✅ Alerts are on — new family requests and SOS': '✅ Meldingen staan aan: nieuwe oproepen van gezinnen en SOS',
  'Get pinged the moment a family posts a request or an SOS.': 'Krijg een melding zodra een gezin een oproep of een SOS plaatst.',
  'Turn on alerts': 'Zet meldingen aan',
  'When a family posts a request or an urgent SOS, your phone pings right away, so you can be the first to reply. Listings with alerts on get a 🔔 badge and show higher in the list.':
    'Als een gezin een oproep of een dringende SOS plaatst, krijg je meteen een melding op je telefoon en kun jij als eerste reageren. Profielen met meldingen aan krijgen een 🔔-label en staan hoger in de lijst.',
  'One more thing: turn on alerts': 'Nog één ding: zet meldingen aan',
  'Babysitter? Turn on alerts': 'Oppas? Zet meldingen aan',
  "You're all set — open RaisingAmsterdam any time straight from your home screen, and you'll be able to receive alerts.":
    'Je bent er klaar voor. Open RaisingAmsterdam voortaan direct vanaf je beginscherm, dan kun je meldingen ontvangen.',
  '📌 On iPhone, adding the app to your home screen is required to receive alerts. Once added, open the app from the new icon and tap “🔔 Turn on alerts”.':
    '📌 Op de iPhone moet de app op je beginscherm staan om meldingen te ontvangen. Open daarna de app via het nieuwe icoon en tik op “🔔 Meldingen aanzetten”.',
  '🔔 After installing, open the app and tap “🔔 Turn on alerts”.': '🔔 Open na het installeren de app en tik op “🔔 Meldingen aanzetten”.',
  '📌 On iPhone this is required to receive alerts.': '📌 Op de iPhone is dit nodig om meldingen te ontvangen.',
  '🔔 Know the moment a babysitter replies': '🔔 Weet het meteen als een oppas reageert',
  'Turn on alerts and your phone pings when a babysitter offers to help, so you can book before someone else does.':
    'Zet meldingen aan en je krijgt een melding op je telefoon zodra een oppas hulp aanbiedt. Zo kun jij boeken voordat iemand anders dat doet.',
  'Sent! Want to be first for the next family too?': 'Verstuurd! Wil je bij het volgende gezin ook de eerste zijn?',
  'Be the first to know when a family needs you': 'Weet als eerste wanneer een gezin jou nodig heeft',
  'Turn on alerts and your phone pings the moment a family posts a request. Families usually go with the babysitter who replies first.':
    'Zet meldingen aan en je krijgt een melding op je telefoon zodra een gezin een oproep plaatst. Gezinnen kiezen meestal de oppas die het eerst reageert.',
  '🔔 Listings with alerts on get a badge and show higher in the list':
    '🔔 Profielen met meldingen aan krijgen een label en staan hoger in de lijst',
  Later: 'Later',
  'On iPhone, 3 short steps:': 'Op de iPhone, 3 korte stappen:',
  'Continue without alerts this time': 'Deze keer doorgaan zonder meldingen',
  'On iPhone, alerts only work from the app icon on your home screen. It takes 1 minute:':
    'Op de iPhone werken meldingen alleen via het app-icoon op je beginscherm. Het duurt 1 minuut:',
  'Tap <0>Share</0> in the Safari bar at the bottom': 'Tik onderin de Safari-balk op <0>Deel</0>',
  'Newer iPhones: tap the address at the bottom, then <0>···</0>, then <1>Share</1>':
    'Nieuwere iPhones: tik onderin op het adres, dan op <0>···</0> en dan op <1>Deel</1>',
  'Scroll down, choose <0>Add to Home Screen</0>, then <1>Add</1>':
    'Scroll omlaag, kies <0>Zet op beginscherm</0> en dan <1>Voeg toe</1>',
  'Open RaisingAmsterdam from the <0>new icon</0>': 'Open RaisingAmsterdam via het <0>nieuwe icoon</0>',
  'It asks you to sign in once more with a code from your email. That is normal: the icon has its own login. Then tap <0>Turn on alerts</0>.':
    'Je logt daar nog één keer in met een code uit je e-mail. Dat is normaal: het icoon heeft een eigen login. Tik daarna op <0>Meldingen aanzetten</0>.',
  'Share is in the Safari bar below': 'Deel zit in de Safari-balk hieronder',
  '⚠️ Without RaisingAmsterdam on your home screen as a web app, you miss its most important feature: alerts.':
    '⚠️ Zonder RaisingAmsterdam als web-app op je beginscherm mis je de belangrijkste functie: meldingen.',
  '⚠️ Without alerts you miss the most important feature of RaisingAmsterdam.':
    '⚠️ Zonder meldingen mis je de belangrijkste functie van RaisingAmsterdam.',
  'You need alerts on to keep using RaisingAmsterdam with your listing. It takes a few seconds and it is free.':
    'Om RaisingAmsterdam met je profiel te blijven gebruiken, moeten meldingen aan staan. Het kost een paar seconden en het is gratis.',
  'It does not work on this device. Continue without alerts':
    'Het werkt niet op dit apparaat. Doorgaan zonder meldingen',
  'This person gets a phone alert the moment a family posts a request':
    'Deze persoon krijgt een melding op de telefoon zodra een gezin een oproep plaatst',
  '🔔 Alerts on · hears from families right away': '🔔 Meldingen aan · hoort meteen van gezinnen',
  'Do you look after children? Choose Babysitter. That is where parents look first, and only babysitters get an email when a family posts a request.':
    'Pas je op kinderen? Kies dan Oppas. Daar kijken ouders het eerst, en alleen oppassen krijgen een e-mail als een gezin een oproep plaatst.',
}
