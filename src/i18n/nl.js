// Dutch texts of the interface, keyed by the English text used in the code.
// Rules (Zdeny, 30. 11. 2026):
// - RaisingAmsterdam is never translated.
// - No prices or counts beyond what the English text already says.
// - Informal "je/jij". "Babysitter" = oppas, "request" = oproep,
//   "listing" = advertentie, "membership" = lidmaatschap.
// A missing entry is not an error: the text then shows in English.
export default {
  // ── Top bar and footer (App.jsx) ─────────────────────────────────────────
  'Loading…': 'Laden…',
  Home: 'Home',
  Listings: 'Advertenties',
  Meet: 'Ontmoeten',
  Guides: 'Gidsen',
  Families: 'Gezinnen',
  Dashboard: 'Dashboard',
  'My listings': 'Mijn advertenties',
  'My requests': 'Mijn oproepen',
  'Sign out': 'Uitloggen',
  'Sign in / Join free': 'Inloggen / Gratis aanmelden',
  'Need a babysitter today? Send an SOS': 'Vandaag een oppas nodig? Stuur een SOS',
  'Delete account': 'Account verwijderen',
  Privacy: 'Privacy',
  Terms: 'Voorwaarden',
  'More from us:': 'Meer van ons:',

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
  'December offer, then {price}': 'decemberaanbieding, daarna {price}',
  'December offer for the first 100 families. After that {price}.':
    'Decemberaanbieding voor de eerste 100 gezinnen. Daarna {price}.',
  'Unlocking contact is for members. Please activate your membership first.':
    'Contact opnemen is voor leden. Activeer eerst je lidmaatschap.',
  'This listing has no contact number yet.': 'Deze advertentie heeft nog geen telefoonnummer.',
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
  '<0>December offer:</0> {now} once instead of <1>{full}</1>, for the first 100 families.':
    '<0>Decemberaanbieding:</0> eenmalig {now} in plaats van <1>{full}</1>, voor de eerste 100 gezinnen.',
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
  'Browse all listings →': 'Bekijk alle advertenties →',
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
    'Typ de code hier. Nieuwe oppas? Hierna plaats je je gratis advertentie, zodat gezinnen je kunnen vinden.',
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
  'See how to post your listing': 'Zo plaats je je advertentie',
  '2 minutes, start to finish': '2 minuten, van begin tot eind',
  'How to post your listing on RaisingAmsterdam': 'Zo plaats je je advertentie op RaisingAmsterdam',
  'Play the 2-minute video on how to post your listing':
    'Speel de video van 2 minuten af over het plaatsen van je advertentie',
  'Preview of the tutorial showing babysitters how to post a listing on RaisingAmsterdam':
    'Voorbeeld van de uitlegvideo waarin oppassen zien hoe ze een advertentie plaatsen op RaisingAmsterdam',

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
  'Browse listings': 'Bekijk advertenties',
  'Browse all listings': 'Bekijk alle advertenties',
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
  '<0>{now} once</0> for the first 100 families this December (then {full}), incl. VAT — no subscription, no recurring fees.':
    '<0>Eenmalig {now}</0> voor de eerste 100 gezinnen in december (daarna {full}), incl. btw. Geen abonnement, geen terugkerende kosten.',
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
}
