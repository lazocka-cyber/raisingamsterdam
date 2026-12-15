import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const DIST = new URL('../dist/', import.meta.url)
const SITE = 'https://raisingamsterdam.com'

const sharedLinks = [
  ['Home', '/'],
  ['Babysitters and family services', '/listings'],
  ['Parent meetups', '/meetups'],
  ['Expat parent guides', '/guides'],
  ['Urgent childcare SOS', '/sos'],
  ['Join RaisingAmsterdam', '/register'],
]

const pages = [
  {
    path: 'listings',
    title: 'Babysitters in Amsterdam & local family services | RaisingAmsterdam',
    description: 'Find babysitters, nannies, parent communities and trusted local family services for expat families in Amsterdam.',
    heading: 'Babysitters and family services in Amsterdam',
    copy: 'Browse community listings from babysitters, nannies, local family services and parent groups in Amsterdam. Filter by language and the ages of the children you need help with.',
    nl: {
      title: 'Oppas in Amsterdam & lokale diensten voor gezinnen | RaisingAmsterdam',
      description: 'Vind oppassen, nanny\'s, oudergroepen en betrouwbare lokale diensten voor gezinnen in Amsterdam.',
      heading: 'Oppassen en diensten voor gezinnen in Amsterdam',
      copy: 'Bekijk profielen van oppassen, nanny\'s, lokale diensten voor gezinnen en oudergroepen in Amsterdam. Filter op taal en op de leeftijd van de kinderen waarvoor je hulp zoekt.',
    },
  },
  {
    path: 'meetups',
    title: 'Parent meetups in Amsterdam | RaisingAmsterdam',
    description: 'Meet other international and expat parents at friendly, local family meetups in Amsterdam.',
    heading: 'Meet expat parents in Amsterdam',
    copy: 'Discover local meetups where international parents and their children can connect, share experiences and feel at home in Amsterdam.',
  },
  {
    path: 'guides',
    title: 'Guides for expat parents in Amsterdam | RaisingAmsterdam',
    description: 'Plain-English guides to Dutch childcare, healthcare, schools, kraamzorg, first aid, paperwork and swimming for expat parents.',
    heading: 'Guides for expat parents in the Netherlands',
    copy: 'Understand the Dutch system with practical, plain-English information for international families living in Amsterdam.',
    links: [
      ['Childcare and daycare in the Netherlands', '/guides/childcare-and-daycare.html'],
      ["Children's healthcare in the Netherlands", '/guides/childrens-healthcare.html'],
      ['Midwife and kraamzorg', '/guides/birth-and-kraamzorg.html'],
      ['Primary school in Amsterdam', '/guides/primary-school-amsterdam.html'],
      ['Registration and waiting lists', '/guides/registration-and-waiting-lists.html'],
      ['Child and baby first aid', '/guides/child-first-aid.html'],
      ['Peuterspeelzaal and voorschool', '/guides/peuterspeelzaal-voorschool-amsterdam.html'],
      ['Swimming and the zwemdiploma', '/guides/swimming-and-zwemdiploma.html'],
      ['When your child is sick: daycare, leave and same-day care', '/guides/sick-child-daycare-amsterdam.html'],
    ],
  },
  {
    path: 'sos',
    title: 'Urgent childcare help in Amsterdam | RaisingAmsterdam SOS',
    description: 'Ask the RaisingAmsterdam parent community for urgent, last-minute childcare help in Amsterdam.',
    heading: 'Urgent childcare help in Amsterdam',
    copy: 'The SOS board connects local parents who need last-minute childcare with available community members in Amsterdam.',
    nl: {
      title: 'Dringend oppas nodig in Amsterdam | RaisingAmsterdam SOS',
      description: 'Vraag de community van RaisingAmsterdam om dringende oppashulp op het laatste moment in Amsterdam.',
      heading: 'Dringend oppas nodig in Amsterdam',
      copy: 'Het SOS-bord brengt ouders die op het laatste moment opvang nodig hebben in contact met beschikbare oppassen en diensten in Amsterdam.',
    },
  },
  {
    path: 'for-parents',
    title: 'Find a babysitter in Amsterdam | Post a free request | RaisingAmsterdam',
    description: 'Post your neighbourhood, days and your kids\' ages for free. Babysitters in Amsterdam reply and you choose who to message. One payment, no subscription.',
    heading: 'Post once. Babysitters in Amsterdam come to you.',
    copy: 'Parents in Amsterdam post a free request. Babysitters who can help reply. One payment of 24.95 euro unlocks WhatsApp for every babysitter and family service, with no subscription.',
    nl: {
      title: 'Oppas vinden in Amsterdam | Plaats een gratis oproep | RaisingAmsterdam',
      description: 'Plaats gratis je buurt, de dagen en de leeftijd van je kinderen. Oppassen in Amsterdam reageren en jij kiest wie je een bericht stuurt. Eén betaling, geen abonnement.',
      heading: 'Plaats één oproep. Oppassen in Amsterdam komen naar jou.',
      copy: 'Ouders in Amsterdam plaatsen een gratis oproep. Oppassen die kunnen helpen reageren. Met één betaling van 24,95 euro ontgrendel je WhatsApp voor elke oppas en dienst voor gezinnen, zonder abonnement.',
    },
  },
  {
    path: 'families',
    title: 'Families looking for a babysitter in Amsterdam | RaisingAmsterdam',
    description: 'Parents in Amsterdam post what childcare help they need. Babysitters and local services can offer help for free.',
    heading: 'Families looking for help in Amsterdam',
    copy: 'Parents post a free request with their neighbourhood, days and children\'s ages. Babysitters and services in Amsterdam can offer help.',
    nl: {
      title: 'Gezinnen die een oppas zoeken in Amsterdam | RaisingAmsterdam',
      description: 'Ouders in Amsterdam plaatsen welke hulp ze nodig hebben. Oppassen en lokale diensten kunnen gratis hulp aanbieden.',
      heading: 'Gezinnen die hulp zoeken in Amsterdam',
      copy: 'Ouders plaatsen een gratis oproep met hun buurt, de dagen en de leeftijd van hun kinderen. Oppassen en diensten in Amsterdam kunnen hulp aanbieden.',
    },
  },
  {
    path: 'membership',
    title: 'RaisingAmsterdam membership for expat parents',
    description: 'See how RaisingAmsterdam membership unlocks direct contact with babysitters, services and other parents in Amsterdam.',
    heading: 'RaisingAmsterdam membership',
    copy: 'Join the community for free, browse local listings and meetups, and choose when you want to unlock direct contact.',
    nl: {
      title: 'RaisingAmsterdam lidmaatschap voor ouders in Amsterdam',
      description: 'Lees hoe het lidmaatschap van RaisingAmsterdam direct contact ontgrendelt met oppassen, diensten en andere ouders in Amsterdam.',
      heading: 'RaisingAmsterdam lidmaatschap',
      copy: 'Meld je gratis aan, bekijk lokale profielen en bijeenkomsten, en kies zelf wanneer je direct contact wilt ontgrendelen.',
    },
  },
  {
    path: 'register',
    title: 'Join RaisingAmsterdam & post a babysitter listing',
    description: 'Join the Amsterdam expat parent community or watch the 2-minute tutorial showing babysitters how to create and publish a listing.',
    heading: 'Join RaisingAmsterdam',
    copy: 'Create a free account to browse, post a listing and meet other expat parents. Babysitters can watch the two-minute tutorial to see the complete listing process.',
    links: [['Watch the babysitter listing tutorial on YouTube', 'https://www.youtube.com/watch?v=GcOP2vPfZio']],
    nl: {
      title: 'Meld je aan bij RaisingAmsterdam & maak je oppasprofiel',
      description: 'Meld je gratis aan bij de community voor ouders in Amsterdam, of bekijk de uitleg van 2 minuten waarin oppassen zien hoe ze een profiel maken.',
      heading: 'Meld je aan bij RaisingAmsterdam',
      copy: 'Maak een gratis account aan om rond te kijken, een profiel te maken en andere ouders te ontmoeten. Oppassen zien in de uitleg van twee minuten hoe het maken van een profiel werkt.',
    },
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: 'Babysitting Jobs in Amsterdam | Be First in Line When Parents Arrive',
      description: 'A two-minute tutorial showing babysitters how to create an account and publish a listing on RaisingAmsterdam.',
      thumbnailUrl: ['https://img.youtube.com/vi/GcOP2vPfZio/maxresdefault.jpg'],
      uploadDate: '2026-08-28T12:28:56-07:00',
      duration: 'PT2M18S',
      embedUrl: 'https://www.youtube-nocookie.com/embed/GcOP2vPfZio',
      contentUrl: 'https://www.youtube.com/watch?v=GcOP2vPfZio',
      publisher: {
        '@type': 'Organization',
        name: 'RaisingAmsterdam',
        url: SITE,
        logo: { '@type': 'ImageObject', url: `${SITE}/icons/apple-touch-icon.png` },
      },
    },
  },
]

const noIndexRoutes = ['delete-account', 'dashboard', 'my-listings', 'post-listing', 'meetups/new', 'sos/new', 'families/new', 'my-requests']

const escapeHtml = (value) => value
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')

// Dutch versions (since 30. 11. 2026): a page with an `nl` block is also written
// to /nl/<path> with its own title, description and canonical. Both language
// versions point at each other with hreflang, so Google shows the right one.
// Pages without `nl` are not indexed under /nl (vercel.json serves the noindex
// app shell there) until their interface is translated.
function hreflangLinks(page) {
  if (!page.nl) return ''
  return [
    ['en', `${SITE}/${page.path}`],
    ['nl', `${SITE}/nl/${page.path}`],
    ['x-default', `${SITE}/${page.path}`],
  ]
    .map(([lang, href]) => `\n    <link rel="alternate" hreflang="${lang}" href="${href}" />`)
    .join('')
}

function dutchPage(page) {
  return { ...page, ...page.nl, path: `nl/${page.path}`, lang: 'nl', hreflang: hreflangLinks(page), links: undefined, jsonLd: undefined }
}

function replaceHead(html, page, robots = 'index, follow, max-snippet:-1, max-image-preview:large') {
  const canonical = `${SITE}/${page.path}`
  if (page.lang === 'nl') {
    html = html
      .replace('<html lang="en">', '<html lang="nl">')
      .replace('<meta property="og:locale" content="en_US" />', '<meta property="og:locale" content="nl_NL" />')
      // Dutch share image (Zdeny 15. 12. 2026): /nl links show the NL picture.
      .replaceAll(`${SITE}/og-image.jpg`, `${SITE}/og-image-nl.jpg`)
      .replace(
        /<meta property="og:image:alt"[^>]*>/,
        '<meta property="og:image:alt" content="RaisingAmsterdam: oppassen en diensten voor gezinnen in Amsterdam, met SOS-hulp" />',
      )
  }
  const alternates = page.hreflang ?? hreflangLinks(page)
  const jsonLd = page.jsonLd
    ? `\n    <script type="application/ld+json">${JSON.stringify(page.jsonLd)}</script>`
    : ''
  return html
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(page.title)}</title>`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${escapeHtml(page.description)}" />`)
    .replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${canonical}" />`)
    .replace(/<meta name="robots"[^>]*>/, `<meta name="robots" content="${robots}" />`)
    .replace(/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${escapeHtml(page.title)}" />`)
    .replace(/<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${escapeHtml(page.description)}" />`)
    .replace(/<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${canonical}" />`)
    .replace(/<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${escapeHtml(page.title)}" />`)
    .replace(/<meta name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${escapeHtml(page.description)}" />`)
    .replace('</head>', `${alternates}${jsonLd}\n  </head>`)
}

const sharedLinksNl = [
  ['Oppas vinden in Amsterdam', '/nl/for-parents'],
  ['Gezinnen die hulp zoeken', '/nl/families'],
  ['Meld je aan bij RaisingAmsterdam', '/nl/register'],
  ['RaisingAmsterdam lidmaatschap', '/nl/membership'],
  ['RaisingAmsterdam', '/nl'],
  ['Oppassen en diensten voor gezinnen', '/nl/listings'],
  ['Dringend oppas nodig: SOS', '/nl/sos'],
  ['Gidsen voor ouders (Engels)', '/guides'],
]

function renderFallback(page) {
  const links = [...(page.links || []), ...(page.lang === 'nl' ? sharedLinksNl : sharedLinks)]
    .map(([label, href]) => `<li><a href="${href}">${escapeHtml(label)}</a></li>`)
    .join('')
  return `<main><h1>${escapeHtml(page.heading)}</h1><p>${escapeHtml(page.copy)}</p><nav aria-label="RaisingAmsterdam pages"><ul>${links}</ul></nav></main>`
}

function setRoot(html, content) {
  return html.replace('<div id="root"></div>', `<div id="root">${content}</div>`)
}

async function writeRoute(path, html) {
  const directory = join(DIST.pathname, path)
  await mkdir(directory, { recursive: true })
  await writeFile(join(directory, 'index.html'), html)
}

const template = await readFile(new URL('index.html', DIST), 'utf8')

const dutchPages = pages.filter((page) => page.nl).map(dutchPage)
for (const page of [...pages, ...dutchPages]) {
  await writeRoute(page.path, setRoot(replaceHead(template, page), renderFallback(page)))
}

// Home in Dutch: /nl, paired with the English home (/) through hreflang.
const homeAlternates = [
  ['en', `${SITE}/`],
  ['nl', `${SITE}/nl`],
  ['x-default', `${SITE}/`],
]
  .map(([lang, href]) => `\n    <link rel="alternate" hreflang="${lang}" href="${href}" />`)
  .join('')
const dutchHome = {
  path: 'nl',
  lang: 'nl',
  hreflang: homeAlternates,
  title: 'RaisingAmsterdam | Oppas vinden in Amsterdam',
  description: 'Oppassen, diensten voor gezinnen en dringende SOS-hulp voor ouders in Amsterdam.',
  heading: 'Oppassen in Amsterdam',
  copy: 'Engelssprekende oppassen voor internationale gezinnen in Amsterdam. Je stuurt ze een bericht op WhatsApp.',
}
await writeRoute('nl', setRoot(replaceHead(template, dutchHome), renderFallback(dutchHome)))
await writeFile(new URL('index.html', DIST), template.replace('</head>', `${homeAlternates}\n  </head>`))

const noIndexPage = {
  path: 'app',
  title: 'RaisingAmsterdam',
  description: 'RaisingAmsterdam account area.',
  heading: 'RaisingAmsterdam',
  copy: 'This page is part of the RaisingAmsterdam account area.',
}
const noIndexHtml = setRoot(replaceHead(template, noIndexPage, 'noindex, follow'), renderFallback(noIndexPage))
await writeFile(new URL('app-shell.html', DIST), noIndexHtml)
for (const route of noIndexRoutes) await writeRoute(route, noIndexHtml)

const notFoundPage = {
  path: '404',
  title: 'Page not found | RaisingAmsterdam',
  description: 'The requested RaisingAmsterdam page could not be found.',
  heading: 'Page not found',
  copy: 'The page you requested does not exist. Use the links below to continue.',
}
const notFoundHtml = setRoot(replaceHead(template, notFoundPage, 'noindex, follow'), renderFallback(notFoundPage))
await writeFile(new URL('404.html', DIST), notFoundHtml)

console.log(`Generated ${pages.length} public SEO pages, ${dutchPages.length} Dutch pages, ${noIndexRoutes.length} noindex app routes and 404.html.`)
