/**
 * Content migrated from the WordPress backup (godzink-backup-2026-10-27):
 * pages (Elementor), Rank Math SEO / local-business settings, menus, FAQs,
 * testimonials, offers and the portfolio images used on the site.
 *
 * Images live in /migration/assets and are referenced by file name; the import
 * script uploads them and swaps in the asset references.
 *
 * NOT migrated on purpose: booking-form submissions (customer personal data),
 * the WordPress boilerplate privacy-policy draft, plugin/theme settings.
 */

type Doc = {_id: string; _type: string; [key: string]: unknown}

// ---------- helpers ----------
const ref = (_ref: string) => ({_type: 'reference', _ref})
const img = (file: string, alt: string, caption?: string) => ({_type: 'imageWithAlt', _upload: file, alt, ...(caption ? {caption} : {})})
const slug = (current: string) => ({_type: 'slug', current})
const internal = (label: string, id: string) => ({_type: 'link', label, linkType: 'internal', internal: ref(id), openInNewTab: false})
const external = (label: string, href: string, openInNewTab = false) => ({_type: 'link', label, linkType: 'external', href, openInNewTab})
const nav = (label: string, id: string) => ({_type: 'navItem', link: internal(label, id)})

/** Plain text → Portable Text. "## " = H2, "- " = bullet, blank-line separated paragraphs. */
function pt(...paragraphs: string[]) {
  return paragraphs.map((text) => {
    const isBullet = text.startsWith('- ')
    const isH2 = text.startsWith('## ')
    const clean = text.replace(/^(- |## )/, '')
    return {
      _type: 'block',
      style: isH2 ? 'h2' : 'normal',
      ...(isBullet ? {listItem: 'bullet', level: 1} : {}),
      markDefs: [],
      children: [{_type: 'span', text: clean, marks: []}],
    }
  })
}

const BOOK = 'page-contact'
const ARTIST = 'person-aurobindo-biswas'

// ---------- Site settings ----------
const settings: Doc = {
  _id: 'siteSettings',
  _type: 'siteSettings',
  siteName: 'Godz Ink Tattoos & Piercings',
  tagline: 'Because You Deserve More Than Just Ink',
  siteUrl: 'https://godzinktattoos.com',
  language: 'en-IN',
  homePage: ref('page-home'),
  logo: img('godz-ink-logo-black.png', 'Godz Ink Tattoos & Piercings logo'),
  logoLight: img('godz-ink-logo-white.svg', 'Godz Ink Tattoos & Piercings logo (white)'),
  favicon: {_type: 'image', _upload: 'godz-ink-icon.png'},

  businessType: 'TattooParlor',
  legalName: 'Godz Ink Tattoos & Piercings',
  businessDescription:
    "Godz Ink Tattoos & Piercings is a custom tattoo and professional body-piercing studio in Sector 75, Noida, founded by tattoo artist Aurobindo Biswas. Every tattoo is designed from scratch after a one-to-one consultation, in a clean studio with sterile needles and medical-grade piercing jewellery.",
  founder: ref(ARTIST),
  address: {
    _type: 'postalAddress',
    streetAddress: 'Lower Ground Floor, Near Wine Shop, Spectrum Mall',
    addressLocality: 'Phase 1, Sector 75',
    addressRegion: 'Noida',
    state: 'Uttar Pradesh',
    postalCode: '201301',
    addressCountry: 'IN',
  },
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Godz+Ink+Tattoos+Spectrum+Mall+Sector+75+Noida',
  openingHours: [
    {_type: 'openingHours', days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '12:00', closes: '22:00'},
  ],
  openingHoursText: 'Open every day: 12:00 PM – 10:00 PM',
  areaServed: ['Noida', 'Greater Noida', 'Ghaziabad', 'Delhi NCR'],
  knowsAbout: [
    'Custom tattoos',
    'Religious tattoos',
    'Realism tattoos',
    'Portrait tattoos',
    'Cover-up tattoos',
    'Couple tattoos',
    'Pet portrait tattoos',
    'Fine-line tattoos',
    'Body piercing',
    'Tattoo aftercare',
  ],

  phone: '+91 99104 29698',
  whatsappNumber: '918745829698',
  whatsappMessage: 'Hi there',
  email: 'godzinktattoos@gmail.com',
  bookingLink: internal('Book an appointment', BOOK),
  socialLinks: [
    {_type: 'socialLink', platform: 'Instagram', url: 'https://www.instagram.com/godz__ink/', handle: '@godz__ink'},
    {_type: 'socialLink', platform: 'Facebook', url: 'https://www.facebook.com/anubis.ink666/'},
  ],

  mainNav: [nav('Home', 'page-home'), nav('Find Your Style', 'page-find-your-style'), nav('About Us', 'page-about-us'), {_type: 'navItem', link: external('Blog', '/blog/')}, nav('Contact', 'page-contact')],
  headerCta: internal('Book an appointment', BOOK),
  footerNav: [nav('Home', 'page-home'), nav('Find Your Style', 'page-find-your-style'), nav('About Us', 'page-about-us'), {_type: 'navItem', link: external('Blog', '/blog/')}, nav('Contact', 'page-contact')],
  footerText: 'Designed by Code Hawker',
  copyright: '© {year} Godz Ink Tattoos & Piercings. All rights reserved.',

  seoDefaults: {
    titleTemplate: '%s | Godz Ink Tattoos Noida',
    homeTitle: 'Custom Tattoo & Piercing Studio in Noida | Godz Ink',
    metaDescription:
      'Custom tattoos and professional piercing in Sector 75, Noida. 10+ years of experience, a sterile studio and original designs. Book your appointment at Godz Ink.',
    ogImage: img('godz-ink-tattoos-piercings-noida.jpg', 'Godz Ink Tattoos & Piercings in Noida – artist Aurobindo Biswas at work'),
  },
  allowIndexing: true,

  llmsSummary:
    'Godz Ink Tattoos & Piercings is a tattoo and body-piercing studio at Spectrum Mall, Sector 75, Noida (Uttar Pradesh, India), open every day from 12 PM to 10 PM. Founder and lead artist Aurobindo Biswas has 10+ years of experience, including at Aliens Tattoo (Mumbai) and Moksha Tattoo Studio (Goa). The studio creates custom designs from scratch – religious, small/minimal, couple, pet portrait, travel and cover-up tattoos – and offers ear, nose, eyebrow, lip and navel piercing with sterilised tools and medical-grade jewellery. Walk-ins are welcome; appointments are recommended for custom work. No tattoos for anyone under 18.',
  aiCrawlers: ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended', 'Bingbot', 'CCBot'].map((userAgent) => ({
    _type: 'aiCrawler',
    userAgent,
    allow: true,
  })),

  gtmId: 'GTM-WVDZGNNP',
}

// ---------- Artist ----------
const artist: Doc = {
  _id: ARTIST,
  _type: 'person',
  name: 'Aurobindo Biswas',
  slug: slug('aurobindo-biswas'),
  role: 'Founder & Lead Tattoo Artist',
  shortBio:
    'Aurobindo Biswas is the founder and lead artist of Godz Ink Studio in Noida, with over 10 years of tattooing experience at studios including Aliens Tattoo (Mumbai) and Moksha Tattoo Studio (Goa).',
  bio: pt(
    'Aurobindo Biswas is the mind, heart, and steady hand behind Godz Ink Studio.',
    'With over 10 years of experience, Aurobindo has worked at some of the most respected studios in India including Aliens Tattoo (Mumbai) and Moksha Tattoo Studio (Goa) before creating his own space in Noida with Godz Ink Studio.',
    'An artist obsessed with clean lines, soulful detail, and intentional art, he built Godz Ink on a simple belief: if it’s going to live on your skin forever, it better mean something.',
  ),
  quote:
    'For me, tattooing isn’t just about ink or art — it’s about trust. Someone walks in with a story, a memory, or a feeling... and they’re handing that over to me. My job is to honour it, and translate it into something they’ll carry with pride.',
  yearsExperience: 10,
  previousStudios: [
    {_type: 'experience', studio: 'Aliens Tattoo', city: 'Mumbai'},
    {_type: 'experience', studio: 'Moksha Tattoo Studio', city: 'Goa'},
  ],
  specialties: ['Custom tattoos', 'Religious tattoos', 'Black & grey realism', 'Portraits', 'Cover-ups'],
  socialLinks: [{_type: 'socialLink', platform: 'Instagram', url: 'https://www.instagram.com/godz__ink/', handle: '@godz__ink'}],
  isArtist: true,
  seo: {_type: 'seo', metaTitle: 'Aurobindo Biswas – Tattoo Artist', focusKeyword: 'tattoo artist in Noida'},
}

// ---------- Services: tattoo styles (from "Find Your Style") ----------
type ServiceSeed = {id: string; title: string; headline: string; desc: string; image: [string, string]; metaTitle: string; metaDescription: string; kw: string; order: number; faqs?: string[]}
const tattooStyles: ServiceSeed[] = [
  {
    id: 'small-tattoos',
    title: 'Small Tattoos',
    headline: 'Minimal design. Maximum meaning.',
    desc: 'Whether it’s your first step into ink or you’re keeping it clean and subtle, small tattoos carry big energy. Think symbols, dates, initials — tiny statements that stay forever.',
    image: ['fine-line-script-rose-collarbone-tattoo.png', 'Fine-line script tattoo with a small pink rose on the collarbone'],
    metaTitle: 'Small & Minimal Tattoos in Noida',
    metaDescription: 'Small, fine-line and minimal tattoos in Noida – symbols, dates, initials and first tattoos, designed for you at Godz Ink, Sector 75.',
    kw: 'small tattoos in Noida',
    order: 1,
    faqs: ['faq-pain', 'faq-pricing'],
  },
  {
    id: 'religious-tattoos',
    title: 'Religious Tattoos',
    headline: 'Your faith, inked with intention.',
    desc: 'From divine symbols to sacred mantras, we create religious tattoos with depth and detail. These pieces are crafted with full respect and clean precision — because your beliefs deserve that care.',
    image: ['shiva-kali-religious-forearm-tattoo.jpg', 'Black and grey Lord Shiva and Goddess Kali religious forearm tattoo with red accents'],
    metaTitle: 'Religious Tattoos in Noida',
    metaDescription: 'Shiva, Hanuman, Jesus and other religious tattoos in Noida, designed with respect and detail by Aurobindo Biswas at Godz Ink.',
    kw: 'religious tattoo in Noida',
    order: 2,
  },
  {
    id: 'travel-tattoos',
    title: 'Travel Tattoos',
    headline: 'Carry the world on your skin.',
    desc: 'Love exploring? We turn your favorite places, coordinates, and travel memories into tattoos that stay with you long after the passport stamps fade.',
    image: ['mountain-travel-forearm-tattoo.png', 'Mountain, forest and campfire travel tattoo in a diamond frame on a forearm'],
    metaTitle: 'Travel Tattoos in Noida',
    metaDescription: 'Travel tattoos in Noida – mountains, maps, coordinates and memories from your journeys, custom-designed at Godz Ink Tattoos.',
    kw: 'travel tattoo designs',
    order: 3,
  },
  {
    id: 'couple-tattoos',
    title: 'Couple Tattoos',
    headline: 'Love that lasts (and looks cool too).',
    desc: 'From subtle symbols to bold matching ink, we help couples tell their story through clean, meaningful designs. Whether you’re celebrating love or claiming your ride-or-die, we’ve got you covered.',
    image: ['matching-clock-staircase-couple-tattoos.png', 'Matching clock and staircase couple tattoos on two forearms'],
    metaTitle: 'Couple & Matching Tattoos in Noida',
    metaDescription: 'Matching and couple tattoos in Noida – subtle symbols or bold shared designs that tell your story, custom-made at Godz Ink.',
    kw: 'couple tattoos in Noida',
    order: 4,
  },
  {
    id: 'pet-tattoos',
    title: 'Pet Tattoos',
    headline: 'They never really leave — and now they never have to.',
    desc: 'Honor your furry friend with a portrait, a paw print, or something that only you two understand. We craft pet tattoos with heart and lifelike detail, because they’re family.',
    image: ['shih-tzu-pet-portrait-tattoo.webp', 'Shih Tzu dog portrait tattoo with the name Candy and a paw print on a forearm'],
    metaTitle: 'Pet Portrait Tattoos in Noida',
    metaDescription: 'Lifelike pet portrait and memorial tattoos in Noida – dogs, cats and paw prints, designed with heart at Godz Ink Tattoos.',
    kw: 'pet portrait tattoo',
    order: 5,
  },
  {
    id: 'cover-up-tattoos',
    title: 'Cover-Up Tattoos',
    headline: 'No more hiding. Time to transform.',
    desc: 'Got ink you regret? We specialize in cover-ups that replace the past with something powerful. Whether it’s a name, a faded piece, or just a bad choice — we’ll turn it into art you’re proud to show off.',
    image: ['bane-portrait-forearm-tattoo-2.webp', 'Black and grey Bane portrait forearm tattoo'],
    metaTitle: 'Cover-Up Tattoos in Noida',
    metaDescription: 'Cover-up tattoos in Noida – turn an old name, faded piece or regret into new artwork you’re proud of. Consultations at Godz Ink.',
    kw: 'cover up tattoo in Noida',
    order: 6,
    faqs: ['faq-cover-ups'],
  },
]

const piercings = [
  ['ear-piercing', 'Ear Piercing', 'Lobe, helix, tragus and other ear piercings, done with sterilised tools and medical-grade jewellery.'],
  ['nose-piercing', 'Nose Piercing', 'Nostril and nose piercings in a clean, professional studio using sterilised tools and medical-grade jewellery.'],
  ['eyebrow-lip-piercing', 'Eyebrow & Lip Piercing', 'Eyebrow and lip piercings with trained technique, sterilised tools and medical-grade jewellery.'],
  ['navel-piercing', 'Navel Piercing', 'Belly-button (navel) piercing done hygienically with sterilised tools and medical-grade jewellery.'],
  ['custom-piercing', 'Custom / Creative Placements', 'Creative and custom piercing placements, planned with you for comfort, hygiene and the look you want.'],
]

const services: Doc[] = [
  ...tattooStyles.map((s) => ({
    _id: `service-${s.id}`,
    _type: 'service',
    title: s.title,
    serviceType: 'tattoo',
    slug: slug(s.id),
    headline: s.headline,
    shortDescription: s.desc,
    image: img(...s.image),
    sharedFaqs: (s.faqs || []).map(ref),
    seo: {_type: 'seo', metaTitle: s.metaTitle, metaDescription: s.metaDescription, focusKeyword: s.kw},
    order: s.order,
    featured: true,
    // Cards only until each style has its own 300+ word landing-page content (avoids thin pages).
    hasLandingPage: false,
  })),
  ...piercings.map(([id, title, desc], i) => ({
    _id: `service-${id}`,
    _type: 'service',
    title,
    serviceType: 'piercing',
    slug: slug(id),
    shortDescription: desc,
    order: i + 1,
    hasLandingPage: false,
    sharedFaqs: [ref('faq-booking')],
  })),
]

// ---------- Offers ----------
const offers: Doc[] = [
  {_id: 'offer-religious', _type: 'offer', title: 'On Religious Tattoos', discountValue: 50, discountType: 'percent', services: [ref('service-religious-tattoos')], active: true},
  {_id: 'offer-birthday-custom', _type: 'offer', title: 'On Birthday & Custom Tattoos', discountValue: 40, discountType: 'percent', active: true},
]

// ---------- FAQs ----------
const faqData: [string, string, string, string][] = [
  ['booking', 'Booking', 'Do I need to book an appointment or can I just walk in?', 'We happily take walk-ins, but if you want to skip waiting or discuss something custom, it’s best to book ahead. Appointments let us give you more focused time — especially for larger or custom pieces.'],
  ['pain', 'Pain', 'Does getting a tattoo hurt?', 'Short answer: yeah, a little. But it’s not as scary as people make it sound. The pain is tolerable and varies depending on the placement and your personal threshold. We’ll guide you through it, and most people say it’s way easier than they expected.'],
  ['pricing', 'Pricing', 'How much does a tattoo cost?', 'Pricing depends on the size, style, and detail of the design. Small tattoos start at a base price, and custom or realism work is priced after a quick consultation. We’re upfront with costs — no hidden surprises.'],
  ['aftercare', 'Aftercare', 'How do I take care of my tattoo afterward?', 'We’ll give you clear aftercare instructions before you leave, including what to apply, what to avoid, and how to heal it right. Don’t worry — it’s easy to follow, and we’re just a message away if you have questions during healing.'],
  ['age', 'Safety & age', 'Can I get a tattoo if I’m under 18?', 'Sorry, no. Even with parental consent, we don’t tattoo anyone under 18. We follow safety regulations strictly — and your future self will thank you for waiting.'],
  ['cover-ups', 'Cover-ups', 'Do you do cover-ups or fix old tattoos?', 'Absolutely. We love a good transformation. Bring your old ink, and we’ll help you turn it into something you’ll actually want to show off. In many cases, you’ll forget the original was even there.'],
  ['own-design', 'Design', 'Can I bring my own design or idea?', 'Definitely. Bring a sketch, a Pinterest board, a napkin doodle — we’ll work with whatever you have and elevate it into something clean, unique, and ready for skin.'],
]
const faqs: Doc[] = faqData.map(([id, topic, question, answer], i) => ({_id: `faq-${id}`, _type: 'faq', question, answer, topic, order: i + 1}))
const ALL_FAQS = faqs.map((f) => ref(f._id))

// ---------- Testimonials (verbatim from the site) ----------
const testimonials: Doc[] = [
  {
    _id: 'testimonial-nandan-bagga',
    _type: 'testimonial',
    name: 'Nandan Bagga',
    location: 'Noida',
    quote:
      'I had such a great experience getting my tattoo done by Aurbindo Biswas! He was very friendly, explained everything clearly, and made sure I was comfortable throughout the whole process. The design came out even better than I expected—it’s clean, detailed, and exactly what I wanted.\n\nHe works with full professionalism, follows hygiene properly, and genuinely puts his heart into his work. I really appreciate the care he took, both during and after the tattoo.\n\nThank you, Aurbindo, for this beautiful piece of art.',
    featured: true,
  },
  {
    _id: 'testimonial-siddhant-chandra',
    _type: 'testimonial',
    name: 'Siddhant Chandra',
    location: 'Delhi',
    quote: 'GODZ_INK perfect studio for getting inked…😍 Artist AUROBINDO is amazingly best in his work. The way he incorporated all the elements in the design was brilliant. Really recommend',
    featured: true,
  },
  {
    _id: 'testimonial-ekta-kashyap',
    _type: 'testimonial',
    name: 'Ekta Kashyap',
    location: 'Delhi',
    quote:
      'I am very impressed with the work, the artist made me feel really comfortable and answered all my questions, which made the whole experience enjoyable.\nAlso he took my idea and elevated it, creating a tattoo that was even better than I imagined.\n\nThank you so much Godz ink tattoos',
    featured: true,
  },
]

// ---------- Portfolio ----------
type P = {id: string; title: string; file: string; alt: string; placement?: string; styles?: string[]; more?: [string, string][]; featured?: boolean}
const portfolioData: P[] = [
  {id: 'lion-cobra-half-sleeve', title: 'Lion & Cobra Half-Sleeve', file: 'lion-cobra-half-sleeve-tattoo.png', alt: 'Black and grey lion and cobra half-sleeve tattoo with ornamental crown on the shoulder', placement: 'Half sleeve', featured: true},
  {id: 'shiva-kali-forearm', title: 'Shiva & Kali Forearm Piece', file: 'shiva-kali-religious-forearm-tattoo.jpg', alt: 'Black and grey Lord Shiva and Goddess Kali religious forearm tattoo with red accents', placement: 'Forearm', styles: ['religious-tattoos'], featured: true},
  {id: 'shiva-kedarnath-half-sleeve', title: 'Lord Shiva & Kedarnath Half-Sleeve', file: 'lord-shiva-kedarnath-half-sleeve-tattoo.png', alt: 'Lord Shiva and Kedarnath temple black and grey half-sleeve tattoo', placement: 'Half sleeve', styles: ['religious-tattoos'], featured: true},
  {id: 'hanuman-shri-ram', title: 'Lord Hanuman with Shri Ram', file: 'lord-hanuman-shri-ram-forearm-tattoo.png', alt: 'Lord Hanuman forearm tattoo with Shri Ram silhouette and Hindi lettering', placement: 'Forearm', styles: ['religious-tattoos']},
  {id: 'jesus-crown-of-thorns', title: 'Jesus with Crown of Thorns', file: 'jesus-crown-of-thorns-forearm-tattoo.png', alt: 'Realistic Jesus with crown of thorns and crucifix forearm tattoo', placement: 'Forearm', styles: ['religious-tattoos'], more: [['jesus-crown-of-thorns-forearm-tattoo-2.jpg', 'Jesus with crown of thorns forearm tattoo, second photo']]},
  {id: 'creation-of-adam-band', title: 'Creation of Adam Hands', file: 'creation-of-adam-hands-band-tattoo.png', alt: 'Minimal Creation of Adam reaching-hands tattoo wrapping around a forearm', placement: 'Forearm', styles: ['small-tattoos'], featured: true},
  {id: 'creation-of-adam-script', title: 'Creation of Adam with Script', file: 'creation-of-adam-script-forearm-tattoo.png', alt: 'Creation of Adam hands tattoo with the script "You are the universe experiencing itself"', placement: 'Forearm'},
  {id: 'doves-creation-hands-rose', title: 'Doves, Hands & Rose', file: 'doves-creation-hands-rose-forearm-tattoo.jpg', alt: 'Black and grey doves, reaching hands and rose forearm tattoo', placement: 'Forearm', more: [['doves-creation-hands-rose-forearm-tattoo-2.webp', 'Doves, hands and rose forearm tattoo, second photo']]},
  {id: 'hannya-mask-chest', title: 'Hannya Mask Chest Piece', file: 'hannya-mask-chest-tattoo.png', alt: 'Japanese Hannya mask chest tattoo with peonies in black and grey', placement: 'Chest', featured: true, more: [['hannya-mask-chest-tattoo-2.png', 'Hannya mask chest tattoo, front view'], ['hannya-mask-chest-tattoo-side.png', 'Hannya mask chest tattoo with peony on the shoulder, side view']]},
  {id: 'cherub-clock-half-sleeve', title: 'Cherub & Clock Half-Sleeve', file: 'cherub-clock-half-sleeve-tattoo.png', alt: 'Cherub angel, clock and "love" lettering black and grey half-sleeve tattoo', placement: 'Half sleeve'},
  {id: 'statue-of-david-maze', title: 'Statue of David Maze', file: 'statue-of-david-maze-forearm-tattoo.jpg', alt: 'Split Statue of David head with a maze inside, dotwork forearm tattoo', placement: 'Forearm'},
  {id: 'frida-kahlo-portrait', title: 'Frida Kahlo Colour Portrait', file: 'frida-kahlo-colour-portrait-tattoo.png', alt: 'Colour portrait tattoo of Frida Kahlo with flower crown on a forearm', placement: 'Forearm', featured: true},
  {id: 'anime-character-forearm', title: 'Anime Character Forearm', file: 'anime-character-forearm-tattoo.png', alt: 'Naruto-inspired anime character forearm tattoo', placement: 'Forearm'},
  {id: 'script-rose-collarbone', title: 'Fine-Line Script & Rose', file: 'fine-line-script-rose-collarbone-tattoo.png', alt: 'Fine-line script tattoo with a small pink rose on the collarbone', placement: 'Other', styles: ['small-tattoos']},
  {id: 'memorial-portrait', title: 'Realistic Memorial Portrait', file: 'realistic-memorial-portrait-tattoo.png', alt: 'Realistic black and grey portrait tattoo with name script on a forearm', placement: 'Forearm'},
  {id: 'sun-and-moon', title: 'Sun & Moon', file: 'sun-and-moon-forearm-tattoo.png', alt: 'Sun and moon face tattoo on an inner forearm', placement: 'Forearm', styles: ['small-tattoos']},
  {id: 'geometric-wolf', title: 'Geometric Wolf', file: 'geometric-wolf-forearm-tattoo.png', alt: 'Geometric black and grey wolf forearm tattoo', placement: 'Forearm'},
  {id: 'bane-portrait', title: 'Bane Portrait', file: 'bane-portrait-forearm-tattoo.png', alt: 'Black and grey Bane portrait forearm tattoo', placement: 'Forearm', more: [['bane-portrait-forearm-tattoo-2.webp', 'Bane portrait forearm tattoo, second photo']]},
  {id: 'mountain-travel', title: 'Mountain Travel Tattoo', file: 'mountain-travel-forearm-tattoo.png', alt: 'Mountain, forest and campfire travel tattoo in a diamond frame on a forearm', placement: 'Forearm', styles: ['travel-tattoos']},
  {id: 'clock-staircase-couple', title: 'Matching Clock & Staircase', file: 'matching-clock-staircase-couple-tattoos.png', alt: 'Matching clock and staircase couple tattoos on two forearms', placement: 'Forearm', styles: ['couple-tattoos']},
  {id: 'dog-portrait-memorial', title: 'Dog Portrait Memorial', file: 'dog-portrait-memorial-chest-tattoo.png', alt: 'Realistic dog portrait memorial chest tattoo with dates', placement: 'Chest', styles: ['pet-tattoos']},
  {id: 'shih-tzu-portrait', title: 'Shih Tzu Pet Portrait', file: 'shih-tzu-pet-portrait-tattoo.webp', alt: 'Shih Tzu dog portrait tattoo with the name Candy and a paw print on a forearm', placement: 'Forearm', styles: ['pet-tattoos']},
  {id: 'zeus-eagle-half-sleeve', title: 'Zeus & Eagle Half-Sleeve', file: 'zeus-eagle-half-sleeve-tattoo.png', alt: 'Greek god Zeus and eagle black and grey half-sleeve tattoo', placement: 'Half sleeve'},
  {id: 'roaring-tiger', title: 'Roaring Tiger', file: 'roaring-tiger-forearm-tattoo.png', alt: 'Realistic roaring tiger forearm tattoo in black and grey', placement: 'Forearm', more: [['roaring-tiger-forearm-tattoo-2.jpg', 'Roaring tiger forearm tattoo, second photo']]},
  {id: 'roses-thigh', title: 'Roses Thigh Piece', file: 'black-grey-roses-thigh-tattoo.png', alt: 'Black and grey roses thigh tattoo with a red jewel pendant', placement: 'Thigh'},
  {id: 'red-spider-lily', title: 'Red Spider Lily', file: 'red-spider-lily-forearm-tattoo.png', alt: 'Red spider lily flowers with Japanese script forearm tattoo', placement: 'Forearm'},
  {id: 'samurai-panda', title: 'Samurai Panda', file: 'samurai-panda-forearm-tattoo.png', alt: 'Samurai panda warrior black and grey forearm tattoo', placement: 'Forearm', more: [['samurai-panda-forearm-tattoo-2.jpg', 'Samurai panda forearm tattoo, second photo']]},
  {id: 'realistic-lion', title: 'Realistic Lion', file: 'realistic-lion-forearm-tattoo.png', alt: 'Realistic lion face forearm tattoo in black and grey', placement: 'Forearm'},
  {id: 'itachi-eyes-band', title: 'Itachi Eyes Band', file: 'itachi-eyes-band-tattoo.png', alt: 'Itachi Uchiha anime eyes band tattoo with red Sharingan on a forearm', placement: 'Forearm'},
  {id: 'horus-winged', title: 'Winged Horus', file: 'horus-winged-forearm-tattoo.png', alt: 'Egyptian god Horus with wings, black and grey forearm tattoo', placement: 'Forearm', more: [['horus-winged-forearm-tattoo-2.jpg', 'Winged Horus forearm tattoo, second photo']]},
  {id: 'fragmented-lion', title: 'Fragmented Lion Portrait', file: 'fragmented-lion-portrait-forearm-tattoo.jpg', alt: 'Fragmented block-style lion portrait forearm tattoo', placement: 'Forearm'},
  {id: 'ornamental-hand', title: 'Ornamental Hand Tattoo', file: 'ornamental-hand-tattoo.jpg', alt: 'Black ornamental tattoo on the back of the hand and fingers', placement: 'Hand'},
  {id: 'ornamental-lion', title: 'Ornamental Lion', file: 'ornamental-lion-forearm-tattoo.jpg', alt: 'Lion face with ornamental geometric headdress forearm tattoo', placement: 'Forearm'},
  {id: 'van-gogh-sketch', title: 'Van Gogh Sketch Portrait', file: 'van-gogh-portrait-sketch-tattoo.jpg', alt: 'Vincent van Gogh sketch-style portrait tattoo on a forearm', placement: 'Forearm'},
  {id: 'red-black-mandala', title: 'Red & Black Mandala', file: 'red-black-mandala-tattoo.webp', alt: 'Red and black mandala tattoo on the arm', placement: 'Other'},
  {id: 'healed-wing', title: 'Wing Tattoo (Healed)', file: 'healed-wing-forearm-tattoo.jpg', alt: 'Healed black and grey wing tattoo on a forearm', placement: 'Forearm'},
  {id: 'crawling-tiger', title: 'Crawling Tiger', file: 'crawling-tiger-forearm-tattoo.jpg', alt: 'Traditional-style crawling tiger tattoo running down a forearm', placement: 'Forearm', more: [['crawling-tiger-forearm-tattoo-2.jpg', 'Crawling tiger forearm tattoo, second photo']]},
  {id: 'red-ornamental-shoulder', title: 'Red Ornamental Shoulder', file: 'red-ornamental-shoulder-tattoo.jpg', alt: 'Red and black ornamental line-work shoulder tattoo', placement: 'Shoulder', more: [['red-ornamental-shoulder-tattoo-2.jpg', 'Red ornamental shoulder tattoo, side view']]},
  {id: 'red-skull-spider', title: 'Red Skull Spider', file: 'red-skull-spider-forearm-tattoo.jpg', alt: 'Spider with a skull body in red and black, forearm tattoo', placement: 'Forearm', more: [['red-skull-spider-forearm-tattoo-2.jpg', 'Red skull spider forearm tattoo, second photo']]},
]
const portfolio: Doc[] = portfolioData.map((p) => ({
  _id: `portfolio-${p.id}`,
  _type: 'portfolioItem',
  title: p.title,
  slug: slug(`${p.id}-tattoo`),
  image: img(p.file, p.alt),
  ...(p.more ? {moreImages: p.more.map(([f, a]) => img(f, a))} : {}),
  styles: (p.styles || []).map((s) => ref(`service-${s}`)),
  artist: ref(ARTIST),
  placement: p.placement,
  tags: [],
  featured: !!p.featured,
}))
const pf = (...ids: string[]) => ids.map((id) => ref(`portfolio-${id}`))

// ---------- Shared sections ----------
const pageHero = (heading: string, subheading: string) => ({
  _type: 'heroSection',
  heading,
  subheading,
  backgroundImages: [img('tattoo-artist-at-work-noida.jpg', 'Tattoo artist at work on a client’s forearm at Godz Ink, Noida')],
})
const bookCta = {
  _type: 'ctaSection',
  heading: 'Ready to talk ink? Let’s make it official.',
  text: 'Book your appointment or shoot us a message — no pressure, no fluff. Just real talk and really good tattoos.',
  cta: internal('Book an appointment', BOOK),
}
const whyUs = {
  _type: 'featuresSection',
  heading: 'Because this isn’t just about tattoos. It’s about getting it right.',
  intro: 'We get it — picking a tattoo studio is a big deal. You’re trusting someone to mark your skin permanently. That’s not a small thing. And that’s exactly why people choose Godz Ink. Here’s what makes us worth your trust:',
  items: [
    {_type: 'feature', icon: img('icon-conversation.png', 'Conversation icon'), title: 'We Listen Before We Ink', text: 'We don’t rush the design process. Every tattoo starts with a conversation. We understand your idea, your vibe — then bring it to life with skill and intention.'},
    {_type: 'feature', icon: img('icon-thumbs-up.png', 'Thumbs-up icon'), title: 'Clean Studio. Clean Lines. Clean Healing.', text: 'Our space is spotless, our needles are sterile, and your safety is non-negotiable. You leave with an amazing tattoo — and full peace of mind.'},
    {_type: 'feature', icon: img('icon-tattoo-machine.png', 'Tattoo machine icon'), title: 'Custom Designs, Always.', text: 'No template libraries. No stencils from Google. Every piece is made for you and only you. That’s why people travel across the city for our work.'},
    {_type: 'feature', icon: img('icon-quality.png', 'Quality badge icon'), title: 'Experience That Shows', text: 'With Aurobindo Biswas leading the way, you’re getting inked by someone who lives and breathes tattooing. Years of craft go into every line we draw.'},
  ],
}
const faqBlock = (emitSchema: boolean) => ({
  _type: 'faqSection',
  anchorId: 'faq',
  eyebrow: 'Frequently Asked Questions',
  heading: 'First time? Got questions? We’ve got real answers.',
  intro: 'We get asked a lot — about pain, pricing, healing, and everything in between. Here’s a quick rundown of the things people usually want to know before getting inked at Godz Ink.',
  faqs: ALL_FAQS,
  emitSchema,
})

// ---------- Pages ----------
const pages: Doc[] = [
  {
    _id: 'page-home',
    _type: 'page',
    title: 'Home',
    slug: slug('home'),
    pageType: 'WebPage',
    answerSummary:
      'Godz Ink Tattoos & Piercings is a custom tattoo and piercing studio at Spectrum Mall, Sector 75, Noida, open daily 12 PM–10 PM. Lead artist Aurobindo Biswas (10+ years) designs every tattoo from scratch after a one-to-one consultation, in a sterile studio. Walk-ins welcome; book ahead for custom work.',
    sections: [
      {
        _type: 'heroSection',
        eyebrow: 'Welcome to Godz Ink Studio',
        heading: 'Custom Tattoo & Piercing Studio in Noida',
        subheading: 'There’s something magical about getting inked. Because you deserve more than just ink.',
        primaryCta: internal('Book an appointment', BOOK),
        backgroundImages: [
          img('crawling-tiger-forearm-tattoo.jpg', 'Crawling tiger forearm tattoo by Godz Ink'),
          img('healed-wing-forearm-tattoo.jpg', 'Healed wing forearm tattoo by Godz Ink'),
          img('horus-winged-forearm-tattoo-2.jpg', 'Winged Horus forearm tattoo by Godz Ink'),
          img('doves-creation-hands-rose-forearm-tattoo-2.webp', 'Doves, hands and rose forearm tattoo by Godz Ink'),
        ],
        offersHeading: 'Limited Period Offer',
        offers: [ref('offer-religious'), ref('offer-birthday-custom')],
      },
      {
        _type: 'textImageSection',
        heading: 'Why Godz Ink Studio?',
        body: pt(
          'We’ve seen it all — rushed tattoos, copied designs, studios with zero vibe. That’s not us.',
          'At Godz Ink Studio, everything starts with a conversation. We sit with you, understand what the tattoo means to you, and then build something from scratch — no templates, no shortcuts.',
        ),
        mediaPosition: 'left',
        cta: internal('Know more', 'page-about-us'),
      },
      {
        _type: 'gallerySection',
        heading: 'Fresh from the studio',
        source: 'manual',
        layout: 'vertical-marquee',
        items: pf('jesus-crown-of-thorns', 'samurai-panda', 'fragmented-lion', 'ornamental-hand', 'ornamental-lion', 'van-gogh-sketch', 'doves-creation-hands-rose', 'red-black-mandala', 'horus-winged', 'healed-wing', 'roaring-tiger', 'crawling-tiger', 'red-ornamental-shoulder', 'red-skull-spider'),
      },
      {
        _type: 'gallerySection',
        heading: 'Different vibes. Different meanings. Same badass execution.',
        intro: 'Whether you have a clear idea or just a feeling, we know how to turn your thoughts into artwork that feels real, personal, and damn near perfect.',
        source: 'manual',
        layout: 'grid',
        items: pf('creation-of-adam-band', 'shiva-kali-forearm', 'mountain-travel', 'clock-staircase-couple', 'dog-portrait-memorial', 'bane-portrait'),
        cta: internal('Find your style', 'page-find-your-style'),
      },
      bookCta,
      {
        _type: 'artistSection',
        eyebrow: 'Meet the Artist',
        heading: 'The Mind Behind the Machines',
        intro:
          'Aurobindo Biswas is the mind, heart, and steady hand behind Godz Ink Studio. With over 10 years of experience, Aurobindo has worked at some of the most respected studios in India including Aliens Tattoo (Mumbai) and Moksha Tattoo Studio (Goa) before creating his own space in Noida with Godz Ink Studio.',
        person: ref(ARTIST),
        videoUrl: 'https://www.youtube.com/watch?v=YptZIZX1OoY',
        videoTitle: 'Inside Godz Ink Studio with tattoo artist Aurobindo Biswas',
      },
      {
        _type: 'gallerySection',
        anchorId: 'our-work',
        eyebrow: 'From Ideas to Ink',
        heading: 'Our Work',
        intro: 'These aren’t just tattoos. They’re wearable art, crafted with technique and backed by your meaning. No templates. No shortcuts.',
        source: 'manual',
        layout: 'masonry',
        items: pf(
          'creation-of-adam-band', 'hannya-mask-chest', 'lion-cobra-half-sleeve', 'cherub-clock-half-sleeve', 'statue-of-david-maze', 'frida-kahlo-portrait', 'shiva-kedarnath-half-sleeve',
          'creation-of-adam-script', 'anime-character-forearm', 'script-rose-collarbone', 'memorial-portrait', 'sun-and-moon', 'geometric-wolf', 'bane-portrait',
        ),
      },
      {
        _type: 'textImageSection',
        anchorId: 'piercing',
        eyebrow: 'Piercing',
        heading: 'No drama. Just pure, professional piercing.',
        body: pt(
          'Thinking beyond tattoos? We’ve got you covered — or rather, pierced. Whether it’s your first piercing or an upgrade to your current look, our studio offers a clean, professional piercing experience that puts your comfort and hygiene first.',
          'We use sterilized tools, medical-grade jewelry, and trained technique — no shady shortcuts, no sketchy setups.',
          'Services include:',
          '- Ear Piercings (Lobe, Helix, Tragus, etc.)',
          '- Nose Piercing',
          '- Eyebrow & Lip Piercing',
          '- Navel Piercing',
          '- Custom/Creative Placements',
        ),
        image: img('ear-piercing-godz-ink-noida.jpg', 'Piercer wearing gloves doing a professional ear piercing at Godz Ink, Noida'),
        mediaPosition: 'left',
      },
      {
        _type: 'testimonialsSection',
        eyebrow: 'What People Are Saying',
        heading: 'Real words from real clients',
        backgroundImage: img('dark-texture-background.jpg', 'Dark textured background'),
      },
      {
        _type: 'socialSection',
        eyebrow: 'Follow Us On Instagram',
        heading: 'Let’s be friends',
        cta: external('Follow on Instagram', 'https://www.instagram.com/godz__ink/', true),
        items: pf('doves-creation-hands-rose', 'hanuman-shri-ram', 'zeus-eagle-half-sleeve', 'roaring-tiger', 'roses-thigh', 'red-spider-lily', 'samurai-panda', 'realistic-lion', 'jesus-crown-of-thorns', 'itachi-eyes-band', 'horus-winged'),
      },
      faqBlock(true),
    ],
    seo: {
      _type: 'seo',
      metaTitle: 'Custom Tattoo & Piercing Studio in Noida | Godz Ink',
      metaDescription:
        'Custom tattoos and professional piercing in Sector 75, Noida. 10+ years of experience, a sterile studio and original designs. Book your appointment at Godz Ink.',
      focusKeyword: 'tattoo studio in Noida',
      secondaryKeywords: ['tattoo shop in Noida', 'best tattoo artist in Noida', 'piercing in Noida', 'tattoo studio Sector 75 Noida'],
    },
  },
  {
    _id: 'page-about-us',
    _type: 'page',
    title: 'About Us',
    slug: slug('about-us'),
    pageType: 'AboutPage',
    sections: [
      pageHero(
        'About Godz Ink',
        'At Godz Ink, we don’t just tattoo people — we connect with them. Every piece we create is built on trust, creativity, and a shared moment between artist and client. If you’re looking for ink that means something, you’re in the right place.',
      ),
      {
        _type: 'textImageSection',
        heading: 'Our Story',
        body: pt(
          'We’re not your typical tattoo studio with cold lighting and copy-paste designs. We’re Godz Ink — a space where tattoos are deeply personal, design is taken seriously, and the vibe feels like home.',
          'Founded by Aurobindo Biswas, an artist obsessed with clean lines, soulful detail, and intentional art, Godz Ink was built on a simple belief: if it’s going to live on your skin forever, it better mean something.',
        ),
        videoUrl: 'https://www.youtube.com/watch?v=YptZIZX1OoY',
        mediaPosition: 'right',
        cta: internal('Meet Aurobindo', ARTIST),
      },
      whyUs,
      bookCta,
    ],
    seo: {
      _type: 'seo',
      metaTitle: 'About Us & Our Lead Artist',
      metaDescription: 'Meet Godz Ink, Noida’s custom tattoo studio founded by Aurobindo Biswas – 10+ years of experience, clean studio, every design made from scratch.',
      focusKeyword: 'tattoo artist in Noida',
    },
  },
  {
    _id: 'page-find-your-style',
    _type: 'page',
    title: 'Find Your Style',
    slug: slug('find-your-style'),
    pageType: 'CollectionPage',
    sections: [
      pageHero(
        'Find Your Tattoo Style',
        'There’s no “one size fits all” when it comes to tattoos. Some tell stories, some hold memories, some are just raw vibes. Scroll through the styles we work on every day — and if you don’t see your idea listed, that’s even better. We love starting from scratch.',
      ),
      {_type: 'servicesSection', eyebrow: 'Styles That Speak Louder Than Words', heading: 'Tattoo styles we love', mode: 'tattoo', layout: 'alternating', cta: internal('Book a consultation', BOOK)},
      whyUs,
      bookCta,
      faqBlock(false),
    ],
    seo: {
      _type: 'seo',
      metaTitle: 'Tattoo Styles & Ideas in Noida',
      metaDescription: 'Explore the tattoo styles we create in Noida – small, religious, travel, couple, pet and cover-up tattoos, each designed from scratch at Godz Ink.',
      focusKeyword: 'tattoo designs in Noida',
    },
  },
  {
    _id: 'page-contact',
    _type: 'page',
    title: 'Contact',
    slug: slug('contact'),
    pageType: 'ContactPage',
    sections: [
      pageHero(
        'Contact Us & Book a Tattoo',
        'Whether you’re thinking about your first tattoo or planning something big, we’re here to talk it out. No pressure, no awkward vibes — just real conversation with artists who care about getting it right.',
      ),
      {_type: 'contactSection', anchorId: 'booking', heading: 'Visit or message the studio', showDetails: true, showForm: true, formHeading: 'Book an appointment', showMap: true},
    ],
    seo: {
      _type: 'seo',
      metaTitle: 'Contact & Book an Appointment',
      metaDescription: 'Book a tattoo or piercing at Godz Ink, Spectrum Mall, Sector 75, Noida. Call +91 99104 29698 – open every day from 12 PM to 10 PM.',
      focusKeyword: 'tattoo appointment Noida',
    },
  },
  {
    _id: 'page-thank-you',
    _type: 'page',
    title: 'Thank you',
    slug: slug('thank-you'),
    pageType: 'WebPage',
    body: pt('Thanks for reaching out! We’ve received your request and will get back to you shortly.'),
    sections: [{_type: 'ctaSection', heading: 'While you wait, explore our work', cta: internal('Find your style', 'page-find-your-style')}],
    showInSitemap: false,
    showBreadcrumbs: false,
    seo: {_type: 'seo', noIndex: true},
  },
]

// ---------- Blog categories (starter set – edit freely) ----------
const categories: Doc[] = [
  ['first-tattoo', 'First Tattoo Guide', 'Everything to know before your first tattoo: pain, pricing, placement, preparation and how to choose the right studio in Noida.'],
  ['tattoo-aftercare', 'Tattoo Aftercare', 'Healing tips, aftercare routines and what to expect in the days and weeks after getting a new tattoo.'],
  ['tattoo-ideas', 'Tattoo Ideas & Meanings', 'Inspiration and meaning behind popular tattoo styles – religious, minimal, couple, pet, travel and cover-up designs.'],
  ['piercing-guide', 'Piercing Guide', 'Piercing types, healing times, jewellery and aftercare advice from a professional piercing studio in Noida.'],
  ['studio-news', 'Studio News', 'Offers, events, guest artists and the latest news from Godz Ink Tattoos & Piercings in Sector 75, Noida.'],
].map(([id, title, description], i) => ({
  _id: `category-${id}`,
  _type: 'category',
  title,
  slug: slug(id),
  description,
  order: i + 1,
  showInMenu: true,
}))

// ---------- Redirects ----------
const redirects: Doc[] = [{_id: 'redirect-home', _type: 'redirect', source: '/home/', destination: '/', permanent: true, note: 'Old WordPress front-page URL'}]

export const seedDocuments: Doc[] = [settings, artist, ...services, ...offers, ...faqs, ...testimonials, ...portfolio, ...pages, ...categories, ...redirects]
