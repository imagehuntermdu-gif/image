export const STUDIO_INFO = {
  brandName: "IMAGE HUNTER'S",
  phoneDisplay: '+91 70104 55413',
  phoneRaw: '7010455413',
  phoneHref: 'tel:+917010455413',
  whatsappNumber: '917010455413',
  email: 'bookings@imagehuntersmadurai.com',
  instagramHandle: '@imagehunters.madurai',
  instagramUrl: 'https://www.instagram.com/imagehunters.madurai/',
  location: 'Madurai, Tamil Nadu, India',
  addressLine: 'KK Nagar, Madurai – 625020, Tamil Nadu',
  coverage: 'Serving Celebrations Across All of Tamil Nadu',
  hours: 'Monday – Sunday · 9:30 AM – 8:30 PM (By Appointment)',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const STUDIO_IMAGES = {
  wedding: '/src/assets/images/hero_luxury_wedding_1796397210478.jpg',
  engagement: '/src/assets/images/portfolio_engagement_couple_1796397211793.jpg',
  babyShower: '/src/assets/images/portfolio_baby_shower_1796397212001.jpg',
  newborn: '/src/assets/images/portfolio_newborn_editorial_1796397212146.jpg',
  corporate: '/src/assets/images/portfolio_corporate_gala_1796397214699.jpg',
  product: '/src/assets/images/portfolio_luxury_product_1796397215991.jpg',
} as const;

export type PortfolioSlug =
  | 'wedding'
  | 'engagement'
  | 'baby-shower'
  | 'born-baby-shoot'
  | 'corporate-event'
  | 'product-shoot';

export type PackageCategoryKey =
  | 'wedding'
  | 'engagement'
  | 'baby-shower'
  | 'born-baby-shoot'
  | 'corporate-event';

export type ImageTreatment = 'color' | 'monochrome' | 'warm-cinema' | 'noir-gold';

export interface GalleryPhoto {
  id: string;
  title: string;
  subtitle: string;
  location: string;
  year: string;
  category: PortfolioSlug;
  categoryLabel: string;
  image: string;
  aspect: 'wide' | 'tall' | 'square' | 'portrait';
  objectPosition?: string;
  scaleClass?: string;
  treatment: ImageTreatment;
  exif: string;
  story: string;
}

export interface PortfolioCategory {
  slug: PortfolioSlug;
  number: string;
  title: string;
  shortTitle: string;
  tagline: string;
  heroImage: string;
  heroPosition?: string;
  locationHighlight: string;
  editorialIntro: string;
  directorQuote: string;
  deliverableSummary: string;
  packageKey?: PackageCategoryKey;
  gallery: GalleryPhoto[];
}

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  {
    slug: 'wedding',
    number: '01',
    title: 'Wedding',
    shortTitle: 'Wedding',
    tagline: 'Sacred rituals, silk heritage, and unscripted emotion captured with international cinema craft.',
    heroImage: STUDIO_IMAGES.wedding,
    heroPosition: 'center 25%',
    locationHighlight: 'Madurai · Chettinad · Coimbatore · Chennai',
    editorialIntro:
      'South Indian weddings unfold like grand epics—woven with dawn muhurtham lamps, woven Kanjeevaram gold, temple music, and fleeting glances between families. We document every chapter with quiet restraint and magazine-grade artistry.',
    directorQuote:
      'We do not interrupt the ceremony to manufacture a pose; we step into the shadows and wait for light and devotion to converge.',
    deliverableSummary: 'Fine-art candid stills · 4K theatrical wedding cinema · Handbound Italian heirloom albums',
    packageKey: 'wedding',
    gallery: [
      {
        id: 'wed-01',
        title: 'Twilight Muhurtham Courtyard',
        subtitle: 'Ananya & Karthik',
        location: 'Heritage Mandapam, Madurai',
        year: '2026',
        category: 'wedding',
        categoryLabel: 'Wedding',
        image: STUDIO_IMAGES.wedding,
        aspect: 'wide',
        objectPosition: 'center 28%',
        treatment: 'color',
        exif: '50mm · f/1.2 · 1/250s · ISO 400',
        story: 'Framed between carved granite pillars as brass kuthuvilakku lamps cast warm gold across crimson Kanjeevaram silk.',
      },
      {
        id: 'wed-02',
        title: 'The Quiet Glance — Silver Print Study',
        subtitle: 'Bridal & Groom Portraiture',
        location: 'Thirumalai Courtyard, Madurai',
        year: '2026',
        category: 'wedding',
        categoryLabel: 'Wedding',
        image: STUDIO_IMAGES.wedding,
        aspect: 'tall',
        objectPosition: '52% 24%',
        scaleClass: 'scale-[1.35]',
        treatment: 'monochrome',
        exif: '85mm · f/1.4 · 1/400s · ISO 320',
        story: 'Rendered in archival monochrome to honor timeless facial expression, traditional temple gold, and unguarded joy.',
      },
      {
        id: 'wed-03',
        title: 'Golden Hour Colonnade Procession',
        subtitle: 'Reception Portrait Series',
        location: 'Chettinad Mansion, Karaikudi',
        year: '2025',
        category: 'wedding',
        categoryLabel: 'Wedding',
        image: STUDIO_IMAGES.engagement,
        aspect: 'portrait',
        objectPosition: '50% 35%',
        treatment: 'warm-cinema',
        exif: '80mm · f/2.0 · 1/500s · ISO 200',
        story: 'Late-afternoon sunlight pouring through century-old stone arches before the evening reception banquet.',
      },
      {
        id: 'wed-04',
        title: 'Temple Gold & Bridal Heirloom Detail',
        subtitle: 'Couture & Jewellery Editorial',
        location: 'Madurai Bridal Suite',
        year: '2026',
        category: 'wedding',
        categoryLabel: 'Wedding',
        image: STUDIO_IMAGES.product,
        aspect: 'square',
        objectPosition: '36% 52%',
        scaleClass: 'scale-[1.12]',
        treatment: 'noir-gold',
        exif: '90mm Macro · f/2.8 · 1/160s · ISO 100',
        story: 'Every bridal trousseau tells a generational story—shot on dark stone with sculptural rim lighting.',
      },
      {
        id: 'wed-05',
        title: 'Sacred Silk & Courtyard Geometry',
        subtitle: 'Anamorphic Cinema Frame',
        location: 'Meenakshi Heritage Hall, Madurai',
        year: '2026',
        category: 'wedding',
        categoryLabel: 'Wedding',
        image: STUDIO_IMAGES.wedding,
        aspect: 'wide',
        objectPosition: '50% 42%',
        scaleClass: 'scale-[1.15]',
        treatment: 'warm-cinema',
        exif: '35mm Anamorphic · T1.8 · ISO 640',
        story: 'Color-graded in our signature warm-obsidian cinema LUT for theatrical large-format projection.',
      },
      {
        id: 'wed-06',
        title: 'Bridal Grace in Morning Light',
        subtitle: 'Getting Ready Monograph',
        location: 'Coimbatore Estate',
        year: '2025',
        category: 'wedding',
        categoryLabel: 'Wedding',
        image: STUDIO_IMAGES.babyShower,
        aspect: 'portrait',
        objectPosition: '56% 22%',
        scaleClass: 'scale-[1.22]',
        treatment: 'noir-gold',
        exif: '50mm · f/1.4 · 1/320s · ISO 250',
        story: 'Natural window illumination grazing jasmine strands and handloom gold zari moments before the ceremony.',
      },
    ],
  },
  {
    slug: 'engagement',
    number: '02',
    title: 'Engagement',
    shortTitle: 'Engagement',
    tagline: 'Editorial couple portraiture and intimate betrothal stories shaped by golden light and architecture.',
    heroImage: STUDIO_IMAGES.engagement,
    heroPosition: 'center 30%',
    locationHighlight: 'Kodaikanal · Mahabalipuram · Madurai · Ooty',
    editorialIntro:
      'An engagement marks the quiet threshold before two lives formally unite. Whether photographed amid Tamil Nadu’s mist-draped hill stations, coastal stone temples, or an opulent evening betrothal, we craft editorial portraits with poetic stillness.',
    directorQuote:
      'Great couple photography feels effortless—anchored by honest chemistry, refined styling guidance, and sculptural natural light.',
    deliverableSummary: 'Pre-wedding editorial shoots · Ring ceremony coverage · Highlight cinema reels',
    packageKey: 'engagement',
    gallery: [
      {
        id: 'eng-01',
        title: 'Beneath the Heritage Arches',
        subtitle: 'Divya & Arjun',
        location: 'Stone Colonnade, Karaikudi',
        year: '2026',
        category: 'engagement',
        categoryLabel: 'Engagement',
        image: STUDIO_IMAGES.engagement,
        aspect: 'wide',
        objectPosition: 'center 35%',
        treatment: 'color',
        exif: '80mm · f/1.8 · 1/640s · ISO 160',
        story: 'Champagne couture and tailored charcoal silhouetted against low golden sun flaring through carved stone.',
      },
      {
        id: 'eng-02',
        title: 'Silhouettes in Monochrome',
        subtitle: 'Fine-Art Silver Edition',
        location: 'Mahabalipuram Coast',
        year: '2026',
        category: 'engagement',
        categoryLabel: 'Engagement',
        image: STUDIO_IMAGES.engagement,
        aspect: 'tall',
        objectPosition: '52% 28%',
        scaleClass: 'scale-[1.32]',
        treatment: 'monochrome',
        exif: '50mm · f/1.4 · 1/1000s · ISO 100',
        story: 'Stripping away color focuses attention on posture, interlocked hands, and the architectural rhythm of shadow.',
      },
      {
        id: 'eng-03',
        title: 'Candlelit Betrothal Portrait',
        subtitle: 'Evening Ring Exchange',
        location: 'Heritage Courtyard, Madurai',
        year: '2026',
        category: 'engagement',
        categoryLabel: 'Engagement',
        image: STUDIO_IMAGES.wedding,
        aspect: 'portrait',
        objectPosition: '51% 26%',
        scaleClass: 'scale-[1.28]',
        treatment: 'warm-cinema',
        exif: '85mm · f/1.4 · 1/200s · ISO 500',
        story: 'Warm ambient lamp glow celebrating traditional silk elegance during an intimate family betrothal.',
      },
      {
        id: 'eng-04',
        title: 'Bespoke Ring & Fragrance Study',
        subtitle: 'Engagement Detail Plate',
        location: 'Chennai Luxury Suite',
        year: '2025',
        category: 'engagement',
        categoryLabel: 'Engagement',
        image: STUDIO_IMAGES.product,
        aspect: 'square',
        objectPosition: '60% 48%',
        treatment: 'noir-gold',
        exif: '90mm Macro · f/2.8 · 1/125s · ISO 100',
        story: 'Art-directed detail frames designed to open the first spread of your linen engagement keepsake album.',
      },
      {
        id: 'eng-05',
        title: 'Dusk Promenade — Cinema Still',
        subtitle: 'Save-the-Date Teaser Frame',
        location: 'Kodaikanal Estate',
        year: '2026',
        category: 'engagement',
        categoryLabel: 'Engagement',
        image: STUDIO_IMAGES.engagement,
        aspect: 'wide',
        objectPosition: '50% 45%',
        scaleClass: 'scale-[1.12]',
        treatment: 'noir-gold',
        exif: '35mm Cinema Prime · T1.5 · ISO 320',
        story: 'An unhurried walk captured at 24fps for the couple’s theatrical save-the-date film.',
      },
    ],
  },
  {
    slug: 'baby-shower',
    number: '03',
    title: 'Baby Shower',
    shortTitle: 'Baby Shower',
    tagline: 'Graceful Valaikaappu ceremonies and serene maternity portraiture imbued with warmth and reverence.',
    heroImage: STUDIO_IMAGES.babyShower,
    heroPosition: 'center 25%',
    locationHighlight: 'Madurai · Trichy · Salem · Coimbatore',
    editorialIntro:
      'From the luminous chime of Valaikaappu bangles and fragrant jasmine strands to quiet solo maternity portraits, we photograph motherhood with serene dignity, soft directional window light, and editorial calm.',
    directorQuote:
      'Motherhood carries a quiet radiance that needs no artificial props—only soft light, heritage textures, and genuine tenderness.',
    deliverableSummary: 'Valaikaappu ceremony coverage · Editorial maternity portraits · Family heirloom prints',
    packageKey: 'baby-shower',
    gallery: [
      {
        id: 'bs-01',
        title: 'Window Light & Kanjeevaram Grace',
        subtitle: 'Meenakshi’s Valaikaappu',
        location: 'Heritage Residence, Madurai',
        year: '2026',
        category: 'baby-shower',
        categoryLabel: 'Baby Shower',
        image: STUDIO_IMAGES.babyShower,
        aspect: 'wide',
        objectPosition: '54% 28%',
        treatment: 'color',
        exif: '50mm · f/1.4 · 1/320s · ISO 200',
        story: 'Sculptural natural daylight entering through carved teak shutters illuminates champagne silk and emerald borders.',
      },
      {
        id: 'bs-02',
        title: 'Hands of Anticipation — Monochrome',
        subtitle: 'Intimate Maternity Study',
        location: 'Madurai Studio Courtyard',
        year: '2026',
        category: 'baby-shower',
        categoryLabel: 'Baby Shower',
        image: STUDIO_IMAGES.babyShower,
        aspect: 'tall',
        objectPosition: '56% 40%',
        scaleClass: 'scale-[1.35]',
        treatment: 'monochrome',
        exif: '85mm · f/1.8 · 1/250s · ISO 320',
        story: 'A classic black-and-white study celebrating traditional glass bangles and quiet maternal joy.',
      },
      {
        id: 'bs-03',
        title: 'Heirloom Gold & Jasmine Blessings',
        subtitle: 'Ceremonial Detail Plate',
        location: 'Trichy Family Home',
        year: '2025',
        category: 'baby-shower',
        categoryLabel: 'Baby Shower',
        image: STUDIO_IMAGES.product,
        aspect: 'square',
        objectPosition: '38% 55%',
        treatment: 'warm-cinema',
        exif: '90mm Macro · f/2.8 · 1/160s · ISO 125',
        story: 'Documenting generational gold ornaments gifted during the Valaikaappu blessing ritual.',
      },
      {
        id: 'bs-04',
        title: 'Evening Courtyard Celebration',
        subtitle: 'Family Gathering',
        location: 'Coimbatore Pavilion',
        year: '2026',
        category: 'baby-shower',
        categoryLabel: 'Baby Shower',
        image: STUDIO_IMAGES.babyShower,
        aspect: 'wide',
        objectPosition: '50% 22%',
        scaleClass: 'scale-[1.08]',
        treatment: 'noir-gold',
        exif: '35mm · f/1.4 · 1/200s · ISO 400',
        story: 'Warm tonal grading blending dark carved woodwork with the luminous gold zari of the occasion.',
      },
      {
        id: 'bs-05',
        title: 'The Coming Chapter',
        subtitle: 'Next Milestone Preview',
        location: 'IMAGE HUNTER’S Atelier, Madurai',
        year: '2026',
        category: 'baby-shower',
        categoryLabel: 'Baby Shower',
        image: STUDIO_IMAGES.newborn,
        aspect: 'portrait',
        objectPosition: '50% 38%',
        treatment: 'warm-cinema',
        exif: '85mm · f/1.4 · 1/250s · ISO 200',
        story: 'Many of our Valaikaappu families return weeks later to document their newborn’s very first portrait.',
      },
    ],
  },
  {
    slug: 'born-baby-shoot',
    number: '04',
    title: 'Born Baby Shoot',
    shortTitle: 'Born Baby Shoot',
    tagline: 'Timeless fine-art newborn portraiture crafted in a calm, temperature-controlled, baby-safe studio.',
    heroImage: STUDIO_IMAGES.newborn,
    heroPosition: 'center 35%',
    locationHighlight: 'Madurai Studio & In-Home Sessions Across Tamil Nadu',
    editorialIntro:
      'The first fourteen days of life pass in a heartbeat. Moving away from cluttered props, IMAGE HUNTER’S embraces organic linen wraps, warm Rembrandt studio light, and serene patience—creating museum-quality newborn portraits you will treasure for decades.',
    directorQuote:
      'Newborn photography is an art of gentleness: slow rhythms, sanitized organic textiles, and whisper-quiet lighting.',
    deliverableSummary: 'Baby-led unhurried sessions · Organic luxury wraps · Fine-art cotton rag prints',
    packageKey: 'born-baby-shoot',
    gallery: [
      {
        id: 'nb-01',
        title: 'First Slumber in Organic Linen',
        subtitle: 'Baby Aarav · 11 Days Old',
        location: 'IMAGE HUNTER’S Studio, Madurai',
        year: '2026',
        category: 'born-baby-shoot',
        categoryLabel: 'Born Baby Shoot',
        image: STUDIO_IMAGES.newborn,
        aspect: 'tall',
        objectPosition: '50% 42%',
        treatment: 'color',
        exif: '85mm · f/1.4 · 1/250s · ISO 200',
        story: 'Soft directional studio light cradles tiny resting hands and delicate newborn features against deep matte charcoal.',
      },
      {
        id: 'nb-02',
        title: 'Tiny Fingers — Archival Monochrome',
        subtitle: 'Fine-Art Detail Study',
        location: 'Madurai Atelier',
        year: '2026',
        category: 'born-baby-shoot',
        categoryLabel: 'Born Baby Shoot',
        image: STUDIO_IMAGES.newborn,
        aspect: 'square',
        objectPosition: '46% 52%',
        scaleClass: 'scale-[1.35]',
        treatment: 'monochrome',
        exif: '85mm · f/1.8 · 1/200s · ISO 250',
        story: 'Printed on museum-grade matte archival paper, timeless monochrome captures the fragility of week one.',
      },
      {
        id: 'nb-03',
        title: 'Warmth & Stillness',
        subtitle: 'Rembrandt Light Edition',
        location: 'In-Home Session, Tirunelveli',
        year: '2025',
        category: 'born-baby-shoot',
        categoryLabel: 'Born Baby Shoot',
        image: STUDIO_IMAGES.newborn,
        aspect: 'wide',
        objectPosition: '52% 45%',
        scaleClass: 'scale-[1.14]',
        treatment: 'warm-cinema',
        exif: '50mm · f/1.4 · 1/320s · ISO 160',
        story: 'Widescreen portrait framed for nursery wall art in custom champagne-gold float frames.',
      },
      {
        id: 'nb-04',
        title: 'Mother & Beginning',
        subtitle: 'Maternity to Newborn Series',
        location: 'Madurai Heritage Home',
        year: '2026',
        category: 'born-baby-shoot',
        categoryLabel: 'Born Baby Shoot',
        image: STUDIO_IMAGES.babyShower,
        aspect: 'portrait',
        objectPosition: '54% 25%',
        treatment: 'noir-gold',
        exif: '50mm · f/1.4 · 1/250s · ISO 200',
        story: 'Paired with our maternity sessions to form a two-chapter family monograph.',
      },
      {
        id: 'nb-05',
        title: 'Quiet Horizon',
        subtitle: 'Minimalist Heirloom Plate',
        location: 'IMAGE HUNTER’S Studio, Madurai',
        year: '2026',
        category: 'born-baby-shoot',
        categoryLabel: 'Born Baby Shoot',
        image: STUDIO_IMAGES.newborn,
        aspect: 'portrait',
        objectPosition: '58% 36%',
        scaleClass: 'scale-[1.22]',
        treatment: 'noir-gold',
        exif: '85mm · f/1.4 · 1/250s · ISO 200',
        story: 'Balanced negative space in deep obsidian draws every gaze to peaceful expression.',
      },
    ],
  },
  {
    slug: 'corporate-event',
    number: '05',
    title: 'Corporate Event',
    shortTitle: 'Corporate Event',
    tagline: 'Executive galas, leadership summits, and luxury brand launches documented with editorial precision.',
    heroImage: STUDIO_IMAGES.corporate,
    heroPosition: 'center 38%',
    locationHighlight: 'Chennai · Coimbatore · Madurai · Hosur',
    editorialIntro:
      'Leading institutions, luxury hospitality brands, and executive forums across Tamil Nadu rely on IMAGE HUNTER’S for discreet, rapid-turnaround visual coverage that elevates press releases, annual reports, and brand films.',
    directorQuote:
      'Corporate photography should never look sterile—we bring architectural framing and cinematic polish to every keynote and gala.',
    deliverableSummary: 'Multi-camera event coverage · Same-day press selects · 4K corporate aftermovies',
    packageKey: 'corporate-event',
    gallery: [
      {
        id: 'corp-01',
        title: 'Executive Keynote Under Champagne Beams',
        subtitle: 'South India Leadership Forum',
        location: 'Grand Ballroom, Chennai',
        year: '2026',
        category: 'corporate-event',
        categoryLabel: 'Corporate Event',
        image: STUDIO_IMAGES.corporate,
        aspect: 'wide',
        objectPosition: 'center 42%',
        treatment: 'color',
        exif: '35mm · f/1.8 · 1/250s · ISO 1250',
        story: 'Architectural wide-angle coverage capturing stage presence, atmospheric lighting, and executive audience engagement.',
      },
      {
        id: 'corp-02',
        title: 'Black-Tie Gala & Keynote Monochrome',
        subtitle: 'Annual Awards Evening',
        location: 'Coimbatore Trade Convention',
        year: '2026',
        category: 'corporate-event',
        categoryLabel: 'Corporate Event',
        image: STUDIO_IMAGES.corporate,
        aspect: 'tall',
        objectPosition: '76% 42%',
        scaleClass: 'scale-[1.32]',
        treatment: 'monochrome',
        exif: '70-200mm · f/2.8 · 1/320s · ISO 1600',
        story: 'Crisp documentary monochrome tailored for executive publications and corporate annual reports.',
      },
      {
        id: 'corp-03',
        title: 'Luxury Brand Showcase & Product Reveal',
        subtitle: 'Flagship Jewellery Launch',
        location: 'Madurai Heritage Pavilion',
        year: '2026',
        category: 'corporate-event',
        categoryLabel: 'Corporate Event',
        image: STUDIO_IMAGES.product,
        aspect: 'square',
        objectPosition: '50% 50%',
        treatment: 'noir-gold',
        exif: '85mm · f/2.0 · 1/200s · ISO 400',
        story: 'Dedicated tabletop and press imagery produced alongside live gala coverage for immediate media release.',
      },
      {
        id: 'corp-04',
        title: 'Audience Immersion — Cinema Scope',
        subtitle: 'Aftermovie Keyframe',
        location: 'ITC Ballroom, Chennai',
        year: '2025',
        category: 'corporate-event',
        categoryLabel: 'Corporate Event',
        image: STUDIO_IMAGES.corporate,
        aspect: 'wide',
        objectPosition: '32% 52%',
        scaleClass: 'scale-[1.15]',
        treatment: 'warm-cinema',
        exif: '24mm Cinema · T2.0 · ISO 1000',
        story: 'Warm ambient color grading capturing candid executive networking and gala atmosphere.',
      },
    ],
  },
  {
    slug: 'product-shoot',
    number: '06',
    title: 'Product Shoot',
    shortTitle: 'Product Shoot',
    tagline: 'Sculptural commercial still-life photography for heritage gold jewellery, couture silk, and luxury goods.',
    heroImage: STUDIO_IMAGES.product,
    heroPosition: 'center 50%',
    locationHighlight: 'Madurai Commercial Studio · On-Location Across Tamil Nadu',
    editorialIntro:
      'Designed for luxury jewellery houses, Kanjeevaram textile ateliers, fine fragrances, and artisan brands. We craft moody, tactile commercial campaigns using precision studio strobes, dark basalt surfaces, and flawless retouching.',
    directorQuote:
      'Luxury product imagery sells emotion before specification—every glint of 22k gold and glass reflection is sculpted by hand.',
    deliverableSummary: 'Campaign hero visuals · High-resolution e-commerce suites · Macro cinema product reels',
    gallery: [
      {
        id: 'prod-01',
        title: '22K Temple Heritage & Noir Fragrance',
        subtitle: 'Madurai Fine Jewellery Campaign',
        location: 'IMAGE HUNTER’S Commercial Stage',
        year: '2026',
        category: 'product-shoot',
        categoryLabel: 'Product Shoot',
        image: STUDIO_IMAGES.product,
        aspect: 'wide',
        objectPosition: 'center 50%',
        treatment: 'color',
        exif: '90mm Macro · f/8 · 1/160s · ISO 100',
        story: 'Handcrafted South Indian temple gold and smoked-glass parfum set upon honed black basalt with controlled warm rim light.',
      },
      {
        id: 'prod-02',
        title: 'Filigree & Gem Detail — Macro Study',
        subtitle: 'High-Jewellery Lookbook',
        location: 'Madurai Studio',
        year: '2026',
        category: 'product-shoot',
        categoryLabel: 'Product Shoot',
        image: STUDIO_IMAGES.product,
        aspect: 'tall',
        objectPosition: '36% 58%',
        scaleClass: 'scale-[1.4]',
        treatment: 'noir-gold',
        exif: '90mm Macro · f/11 · Focus Stacked · ISO 100',
        story: 'Focus-stacked precision lighting revealing microscopic craftsmanship across ruby cabochons and antique gold.',
      },
      {
        id: 'prod-03',
        title: 'Parfum d’Or — Glass & Shadow',
        subtitle: 'Monochrome Print Campaign',
        location: 'Commercial Studio, Madurai',
        year: '2026',
        category: 'product-shoot',
        categoryLabel: 'Product Shoot',
        image: STUDIO_IMAGES.product,
        aspect: 'portrait',
        objectPosition: '76% 42%',
        scaleClass: 'scale-[1.35]',
        treatment: 'monochrome',
        exif: '100mm Macro · f/9 · 1/160s · ISO 100',
        story: 'Architectural light carving sharp specular edges along dark tinted glass for print billboard placement.',
      },
      {
        id: 'prod-04',
        title: 'Kanjeevaram Silk & Bridal Couture Editorial',
        subtitle: 'Textile House Lookbook',
        location: 'Heritage Courtyard, Madurai',
        year: '2026',
        category: 'product-shoot',
        categoryLabel: 'Product Shoot',
        image: STUDIO_IMAGES.wedding,
        aspect: 'square',
        objectPosition: '49% 46%',
        scaleClass: 'scale-[1.3]',
        treatment: 'warm-cinema',
        exif: '85mm · f/2.0 · 1/250s · ISO 200',
        story: 'On-location editorial campaign showcasing handloom zari weave texture and rich bridal drape.',
      },
    ],
  },
];

export type FilmCategory = 'All' | 'Wedding Films' | 'Engagement Films' | 'Event Highlights' | 'Promotional';

export interface FilmItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<FilmCategory, 'All'>;
  duration: string;
  location: string;
  year: string;
  thumbnail: string;
  objectPosition?: string;
  treatment: ImageTreatment;
  aspectBadge: string;
  directorNote: string;
  specs: string;
  chapters: { time: string; label: string; image: string; position?: string; treatment?: ImageTreatment }[];
}

export const STUDIO_FILMS: FilmItem[] = [
  {
    id: 'film-madurai-royal',
    title: 'Sacred Twilight in Madurai',
    subtitle: 'Ananya & Karthik — Theatrical Wedding Feature',
    category: 'Wedding Films',
    duration: '06:42',
    location: 'Madurai Heritage Mandapam',
    year: '2026',
    thumbnail: STUDIO_IMAGES.wedding,
    objectPosition: 'center 28%',
    treatment: 'color',
    aspectBadge: '4K · 2.39:1 Anamorphic',
    directorNote:
      'Woven around live Nadaswaram recordings, whispered vows, and flickering brass oil lamps—a multi-camera wedding cinema piece built to feel like an art-house feature.',
    specs: 'Sony FX6 & FX3 · Cinema Primes · 24fps · Live Multi-Track Audio',
    chapters: [
      { time: '00:00', label: 'I. Dawn Lamps & Silk', image: STUDIO_IMAGES.wedding, position: '50% 30%', treatment: 'warm-cinema' },
      { time: '01:54', label: 'II. Bridal Heirloom Details', image: STUDIO_IMAGES.product, position: '40% 50%', treatment: 'noir-gold' },
      { time: '03:40', label: 'III. The Sacred Courtyard', image: STUDIO_IMAGES.wedding, position: '50% 24%', treatment: 'color' },
      { time: '05:15', label: 'IV. Twilight Procession', image: STUDIO_IMAGES.engagement, position: '50% 34%', treatment: 'monochrome' },
    ],
  },
  {
    id: 'film-chettinad-promise',
    title: 'Golden Hour at Chettinad',
    subtitle: 'Divya & Arjun — Engagement Cinema Reel',
    category: 'Engagement Films',
    duration: '03:18',
    location: 'Karaikudi & Madurai',
    year: '2026',
    thumbnail: STUDIO_IMAGES.engagement,
    objectPosition: 'center 32%',
    treatment: 'warm-cinema',
    aspectBadge: '4K · 60fps Slow Motion',
    directorNote:
      'Shot exclusively during the final forty minutes of golden hour beneath historic stone arches, paired with an evocative ambient score and unscripted voiceover.',
    specs: 'Gimbal Cinema Rig · 35mm & 85mm Primes · Film Emulation Grade',
    chapters: [
      { time: '00:00', label: 'I. Stone & Sunlight', image: STUDIO_IMAGES.engagement, position: '50% 32%', treatment: 'color' },
      { time: '01:12', label: 'II. The Promise', image: STUDIO_IMAGES.engagement, position: '52% 28%', treatment: 'monochrome' },
      { time: '02:20', label: 'III. Evening Candlelight', image: STUDIO_IMAGES.wedding, position: '50% 30%', treatment: 'noir-gold' },
    ],
  },
  {
    id: 'film-valaikaappu-grace',
    title: 'A Quiet Blessing',
    subtitle: 'Meenakshi — Valaikaappu & Motherhood Highlight',
    category: 'Event Highlights',
    duration: '02:55',
    location: 'Madurai Heritage Courtyard',
    year: '2026',
    thumbnail: STUDIO_IMAGES.babyShower,
    objectPosition: 'center 25%',
    treatment: 'color',
    aspectBadge: '4K · Natural Light',
    directorNote:
      'Capturing the gentle melody of glass bangles, three generations of blessings, and quiet family warmth in an intimate heirloom highlight reel.',
    specs: 'Full-Frame 10-Bit 4:2:2 · 50mm f/1.2 · Natural Ambient Sound',
    chapters: [
      { time: '00:00', label: 'I. Morning Courtyard Light', image: STUDIO_IMAGES.babyShower, position: '54% 28%', treatment: 'color' },
      { time: '01:15', label: 'II. Traditional Blessings', image: STUDIO_IMAGES.babyShower, position: '56% 35%', treatment: 'monochrome' },
      { time: '02:10', label: 'III. New Chapter Preview', image: STUDIO_IMAGES.newborn, position: '50% 42%', treatment: 'warm-cinema' },
    ],
  },
  {
    id: 'film-executive-summit',
    title: 'Vision 2026 Gala Aftermovie',
    subtitle: 'Executive Summit & Brand Evening',
    category: 'Event Highlights',
    duration: '02:30',
    location: 'Chennai Grand Ballroom',
    year: '2026',
    thumbnail: STUDIO_IMAGES.corporate,
    objectPosition: 'center 42%',
    treatment: 'color',
    aspectBadge: '4K · Multi-Cam Edit',
    directorNote:
      'High-impact rhythmic pacing combining keynote soundbites, architectural sweeping gimbal shots, and black-tie networking delivered within 72 hours.',
    specs: '3-Camera Sync · Direct Board Audio · Broadcast Color Pipeline',
    chapters: [
      { time: '00:00', label: 'I. Arrival & Architecture', image: STUDIO_IMAGES.corporate, position: '35% 45%', treatment: 'color' },
      { time: '01:02', label: 'II. Keynote Spotlight', image: STUDIO_IMAGES.corporate, position: '72% 40%', treatment: 'monochrome' },
      { time: '01:55', label: 'III. Gala Finale', image: STUDIO_IMAGES.corporate, position: '50% 48%', treatment: 'warm-cinema' },
    ],
  },
  {
    id: 'film-gold-atelier',
    title: 'Lustre of Heritage Gold',
    subtitle: 'Luxury Jewellery & Fragrance Campaign Film',
    category: 'Promotional',
    duration: '01:15',
    location: 'Madurai Commercial Stage',
    year: '2026',
    thumbnail: STUDIO_IMAGES.product,
    objectPosition: 'center 50%',
    treatment: 'noir-gold',
    aspectBadge: '4K · Macro Motion Control',
    directorNote:
      'Precision motorized slider passes across 22k temple gold craftsmanship and obsidian stone, crafted for luxury showroom screens and digital campaigns.',
    specs: '90mm Cinema Macro · Precision LED Rim Rig · 120fps High-Speed',
    chapters: [
      { time: '00:00', label: 'I. Obsidian & Rim Light', image: STUDIO_IMAGES.product, position: '50% 50%', treatment: 'color' },
      { time: '00:35', label: 'II. Filigree Reveal', image: STUDIO_IMAGES.product, position: '36% 58%', treatment: 'noir-gold' },
      { time: '00:58', label: 'III. Signature Emblem', image: STUDIO_IMAGES.product, position: '72% 44%', treatment: 'monochrome' },
    ],
  },
  {
    id: 'film-newborn-whisper',
    title: 'First Fourteen Days',
    subtitle: 'Fine-Art Newborn Portrait Film',
    category: 'Promotional',
    duration: '01:48',
    location: 'IMAGE HUNTER’S Atelier, Madurai',
    year: '2026',
    thumbnail: STUDIO_IMAGES.newborn,
    objectPosition: 'center 42%',
    treatment: 'warm-cinema',
    aspectBadge: '4K · Studio Portrait Film',
    directorNote:
      'Delicate slow-motion frames preserving tiny stretches, peaceful breathing, and tactile linen textures for new parents.',
    specs: 'Silent Shutter Cinema Mode · Soft Continuous Daylight LEDs',
    chapters: [
      { time: '00:00', label: 'I. Gentle Light', image: STUDIO_IMAGES.newborn, position: '50% 42%', treatment: 'color' },
      { time: '00:52', label: 'II. Monochrome Stillness', image: STUDIO_IMAGES.newborn, position: '48% 48%', treatment: 'monochrome' },
    ],
  },
];

export interface ServiceOffering {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: string;
  portfolioSlug: PortfolioSlug;
}

export const STUDIO_SERVICES: ServiceOffering[] = [
  {
    number: '01',
    title: 'Luxury Wedding Photography',
    subtitle: 'Candid Documentary & Fine-Art Editorial',
    description:
      'Multi-day Tamil, Chettinad, Christian, Muslim, and destination weddings captured with refined documentary empathy and Vogue-inspired couple portraiture.',
    highlights: [
      'Lead candid photographers & traditional ritual specialists',
      'Signature warm-obsidian & timeless true-to-silk color grading',
      'Handcrafted Italian lay-flat heirloom albums & archival online gallery',
    ],
    image: STUDIO_IMAGES.wedding,
    portfolioSlug: 'wedding',
  },
  {
    number: '02',
    title: 'Cinematic Wedding & Event Films',
    subtitle: '4K Theatrical Storytelling',
    description:
      'Narrative-driven cinema films blending ambient soundscapes, vows, multi-camera coverage, stabilized gimbal motion, and licensed aerial drone cinematography.',
    highlights: [
      '4K theatrical highlight trailers (3–5 mins) & full feature films',
      'Multi-track wireless audio capture for speeches & sacred chants',
      'Instagram-ready vertical luxury teaser reels within 7 days',
    ],
    image: STUDIO_IMAGES.engagement,
    portfolioSlug: 'engagement',
  },
  {
    number: '03',
    title: 'Engagement & Pre-Wedding Editorials',
    subtitle: 'Art-Directed Couple Portraiture',
    description:
      'Bespoke destination couple sessions across Kodaikanal, Chettinad, Mahabalipuram, Ooty, and Madurai—complete with styling direction and location scouting.',
    highlights: [
      'Wardrobe palette & golden-hour location curation',
      'Editorial posing guidance that keeps emotion authentic',
      'Save-the-date portrait collection & cinema motion reel',
    ],
    image: STUDIO_IMAGES.engagement,
    portfolioSlug: 'engagement',
  },
  {
    number: '04',
    title: 'Baby Shower & Fine-Art Newborn',
    subtitle: 'Valaikaappu · Maternity · First 14 Days',
    description:
      'Dignified Valaikaappu coverage paired with calm, temperature-controlled, baby-safe studio newborn photography using organic handwoven wraps.',
    highlights: [
      'Unhurried baby-led portrait sessions with sanitized textiles',
      'Sculptural Rembrandt studio lighting & timeless monochrome prints',
      'Custom framed wall art & two-chapter family keepsake albums',
    ],
    image: STUDIO_IMAGES.newborn,
    portfolioSlug: 'born-baby-shoot',
  },
  {
    number: '05',
    title: 'Corporate Galas & Executive Events',
    subtitle: 'Conferences · Launches · Leadership Portraits',
    description:
      'Discreet, high-polish visual coverage for corporate summits, luxury brand inaugurations, executive portraits, and black-tie award nights across Tamil Nadu.',
    highlights: [
      'Same-day curated press selects for media & LinkedIn release',
      'Multi-camera keynote documentation & 4K event aftermovies',
      'On-site executive headshot lounge available on request',
    ],
    image: STUDIO_IMAGES.corporate,
    portfolioSlug: 'corporate-event',
  },
  {
    number: '06',
    title: 'Commercial & Luxury Product Shoots',
    subtitle: 'Jewellery · Kanjeevaram Textiles · Lifestyle',
    description:
      'High-resolution studio still-life and campaign direction tailored for South India’s finest jewellery houses, silk boutiques, fragrances, and architectural brands.',
    highlights: [
      'Macro focus-stacked 22k gold & gemstone studio photography',
      'Bespoke dark-stone set styling & precision color calibration',
      'Billboard-ready print masters & high-speed macro product reels',
    ],
    image: STUDIO_IMAGES.product,
    portfolioSlug: 'product-shoot',
  },
];

export interface PackageTier {
  id: string;
  tier: 'Basic' | 'Standard' | 'Premium';
  tagline: string;
  defaultPrice: string;
  recommended?: boolean;
  team: string;
  coverage: string;
  turnaround: string;
  deliverables: string[];
}

export interface PackageCategoryConfig {
  key: PackageCategoryKey;
  label: string;
  subtitle: string;
  tiers: PackageTier[];
}

export const LUXURY_PACKAGES: PackageCategoryConfig[] = [
  {
    key: 'wedding',
    label: 'Wedding',
    subtitle: 'Bespoke coverage for intimate muhurthams to multi-day royal celebrations across Tamil Nadu.',
    tiers: [
      {
        id: 'wedding-basic',
        tier: 'Basic',
        tagline: 'Essential Single-Event Candid & Traditional Coverage',
        defaultPrice: '₹65,000',
        team: '1 Candid Photographer · 1 Traditional Photographer · 1 Traditional Videographer',
        coverage: '1 Main Session (Up to 8 Hours)',
        turnaround: '30 Days Delivery',
        deliverables: [
          '350+ signature color-graded candid & ritual photographs',
          'Full traditional HD video edit of the ceremony',
          '1 luxury 40-sheet matte lay-flat wedding album',
          'Private high-resolution online gallery for family download',
          'Complimentary sneak-peek set of 25 images within 72 hours',
        ],
      },
      {
        id: 'wedding-standard',
        tier: 'Standard',
        tagline: 'Signature Two-Session Editorial Photography & 4K Cinema',
        defaultPrice: '₹1,25,000',
        recommended: true,
        team: '2 Candid Photographers · 1 Traditional Photographer · 2 Cinema Filmmakers',
        coverage: 'Reception + Muhurtham (2 Sessions)',
        turnaround: '35 Days Delivery',
        deliverables: [
          '650+ fine-art edited stills with dedicated couple portrait session',
          '4K cinematic wedding highlight film (4–5 minutes) + full documentary cut',
          '2 vertical luxury teaser reels within 7 days of the wedding',
          '2 handcrafted Italian leatherette albums (60 sheets each) + keepsake box',
          'Dedicated pre-wedding consultation & timeline planning',
        ],
      },
      {
        id: 'wedding-premium',
        tier: 'Premium',
        tagline: 'The Royal Monograph — Complete Multi-Day Cinema & Stills',
        defaultPrice: '₹2,10,000',
        team: 'Lead Creative Director · 2 Candid · 1 Traditional · 3 Cinema Crew + Aerial Drone',
        coverage: 'Full Multi-Day Coverage (Haldi / Sangeet, Reception & Wedding)',
        turnaround: '40 Days Delivery',
        deliverables: [
          '1,100+ editorial & documentary images graded in full archival quality',
          'Theatrical 4K wedding feature film + 60-second cinema trailer + full event film',
          'Licensed aerial drone cinematography & live multi-track audio recording',
          'Complimentary outdoor pre-wedding editorial session anywhere in Tamil Nadu',
          '2 heirloom linen & champagne-foil albums + 2 parent mini-books + framed wall print',
        ],
      },
    ],
  },
  {
    key: 'engagement',
    label: 'Engagement',
    subtitle: 'Editorial betrothal coverage and art-directed couple portraiture crafted in golden light.',
    tiers: [
      {
        id: 'engagement-basic',
        tier: 'Basic',
        tagline: 'Intimate Ring Ceremony & Couple Portraits',
        defaultPrice: '₹28,000',
        team: '1 Lead Candid Photographer · 1 Lighting Assistant',
        coverage: 'Up to 4 Hours',
        turnaround: '14 Days Delivery',
        deliverables: [
          '180+ finely curated & color-graded engagement photographs',
          'Dedicated 30-minute editorial couple portrait session at venue',
          'Private high-resolution digital gallery with archival cloud backup',
          '15 preview photographs delivered within 48 hours',
        ],
      },
      {
        id: 'engagement-standard',
        tier: 'Standard',
        tagline: 'Editorial Stills + Cinematic Betrothal Reel',
        defaultPrice: '₹48,000',
        recommended: true,
        team: '1 Candid Photographer · 1 Traditional Photographer · 1 Cinematographer',
        coverage: 'Up to 6 Hours',
        turnaround: '18 Days Delivery',
        deliverables: [
          '320+ curated candid, family & ceremonial photographs',
          '4K cinematic engagement highlight reel (2–3 minutes)',
          '1 luxury 30-sheet linen lay-flat engagement album',
          'Curated social preview bundle within 48 hours',
        ],
      },
      {
        id: 'engagement-premium',
        tier: 'Premium',
        tagline: 'Ceremony Coverage + Destination Pre-Wedding Editorial',
        defaultPrice: '₹85,000',
        team: '2 Photographers · 2 Cinematographers · Stylist Consultation',
        coverage: 'Full Ceremony + Half-Day Outdoor Editorial Session',
        turnaround: '21 Days Delivery',
        deliverables: [
          '500+ magazine-grade photographs across ceremony & outdoor shoot',
          '4K theatrical save-the-date & engagement highlight film (4 minutes)',
          'Location scouting & wardrobe color palette curation',
          '1 handcrafted 45-sheet Italian keepsake album + 2 framed fine-art prints',
        ],
      },
    ],
  },
  {
    key: 'baby-shower',
    label: 'Baby Shower',
    subtitle: 'Serene Valaikaappu celebrations and dignified fine-art maternity portraiture.',
    tiers: [
      {
        id: 'baby-shower-basic',
        tier: 'Basic',
        tagline: 'Classic Valaikaappu Ceremony Photography',
        defaultPrice: '₹22,000',
        team: '1 Lead Candid Photographer',
        coverage: 'Up to 4 Hours',
        turnaround: '12 Days Delivery',
        deliverables: [
          '160+ warmly graded ceremony & family blessing photographs',
          'Dedicated solo maternity portrait sequence in natural light',
          'Private online gallery for effortless family sharing',
          '12 curated preview frames within 48 hours',
        ],
      },
      {
        id: 'baby-shower-standard',
        tier: 'Standard',
        tagline: 'Valaikaappu Stills, Cinema Highlight & Keepsake Album',
        defaultPrice: '₹38,000',
        recommended: true,
        team: '1 Candid Photographer · 1 Traditional Photographer · 1 Cinematographer',
        coverage: 'Up to 6 Hours',
        turnaround: '15 Days Delivery',
        deliverables: [
          '280+ curated candid, ritual & heirloom detail photographs',
          '4K emotional Valaikaappu highlight film (2–3 minutes)',
          '1 handcrafted 25-sheet silk-finish keepsake album',
          'Complimentary monochrome portrait series of the expectant mother',
        ],
      },
      {
        id: 'baby-shower-premium',
        tier: 'Premium',
        tagline: 'Complete Valaikaappu + Studio Luxury Maternity Editorial',
        defaultPrice: '₹62,000',
        team: '2 Photographers · 1 Cinema Filmmaker · Dedicated Lighting Director',
        coverage: 'Full Ceremony + Private Editorial Maternity Session',
        turnaround: '18 Days Delivery',
        deliverables: [
          '420+ fine-art & documentary photographs across both sessions',
          '4K cinema highlight film + vertical keepsake reel',
          'Studio & heritage courtyard editorial maternity portraits',
          '1 luxury 35-sheet linen album + museum-framed nursery wall print',
        ],
      },
    ],
  },
  {
    key: 'born-baby-shoot',
    label: 'Born Baby Shoot',
    subtitle: 'Baby-led, sanitized fine-art newborn sessions designed for timeless monochrome and warm studio portraiture.',
    tiers: [
      {
        id: 'newborn-basic',
        tier: 'Basic',
        tagline: 'Minimalist Fine-Art Newborn Portrait Session',
        defaultPrice: '₹18,000',
        team: '1 Newborn Portrait Specialist · 1 Trained Baby Handler',
        coverage: 'Up to 2 Hours (Baby-Led Pace)',
        turnaround: '10 Days Delivery',
        deliverables: [
          '20 fine-art retouched high-resolution portraits (color & monochrome)',
          '2 organic linen & cashmere-textured studio setups',
          'Temperature-controlled, sanitized Madurai studio experience',
          'Private archival digital gallery',
        ],
      },
      {
        id: 'newborn-standard',
        tier: 'Standard',
        tagline: 'Signature Heirloom Newborn & Parent Portraits',
        defaultPrice: '₹32,000',
        recommended: true,
        team: '1 Lead Portrait Artist · 1 Trained Baby Safety Assistant',
        coverage: 'Up to 3.5 Hours (Unhurried Feed & Comfort Breaks)',
        turnaround: '12 Days Delivery',
        deliverables: [
          '38 museum-retouched portraits including macro hands & feet studies',
          '4 curated fine-art setups + intimate mother, father & sibling frames',
          '1 bespoke 20-sheet cotton-paper heirloom newborn book',
          '3 fine-art archival prints mounted for nursery framing',
        ],
      },
      {
        id: 'newborn-premium',
        tier: 'Premium',
        tagline: 'The First Chapter — Complete Studio / In-Home & Portrait Film',
        defaultPrice: '₹52,000',
        team: 'Lead Photographer · Newborn Handler · Portrait Filmmaker',
        coverage: 'Half-Day Studio or In-Home Luxury Setup (Anywhere in Tamil Nadu)',
        turnaround: '14 Days Delivery',
        deliverables: [
          '60+ fine-art retouched photographs in signature color & silver monochrome',
          '1–2 minute 4K slow-motion newborn keepsake portrait film',
          '5 bespoke organic linen & woven setups + full family editorial portraits',
          '1 handcrafted linen heirloom album + custom champagne-gold framed wall triptych',
        ],
      },
    ],
  },
  {
    key: 'corporate-event',
    label: 'Corporate Event',
    subtitle: 'Executive summits, black-tie galas, and luxury brand launches with rapid media delivery.',
    tiers: [
      {
        id: 'corporate-basic',
        tier: 'Basic',
        tagline: 'Half-Day Executive Summit or Launch Photography',
        defaultPrice: '₹25,000',
        team: '1 Commercial Event Photographer',
        coverage: 'Up to 4 Hours',
        turnaround: '48 Hours Delivery',
        deliverables: [
          '150+ crisp editorial event, keynote & networking photographs',
          '20 same-day press & LinkedIn selects delivered within 4 hours',
          'Full commercial usage license for PR, web & annual reports',
          'High-resolution organized digital media vault',
        ],
      },
      {
        id: 'corporate-standard',
        tier: 'Standard',
        tagline: 'Full-Day Multi-Angle Photography & Event Aftermovie',
        defaultPrice: '₹55,000',
        recommended: true,
        team: '2 Commercial Photographers · 1 Cinematographer',
        coverage: 'Full Day (Up to 8 Hours)',
        turnaround: '72 Hours Delivery',
        deliverables: [
          '350+ architectural, keynote, VIP & candid gala photographs',
          '2–3 minute 4K brand aftermovie with licensed soundtrack & color grade',
          '40 same-day curated press stills for live social & PR release',
          'Dedicated brand watermark & press-kit formatting on request',
        ],
      },
      {
        id: 'corporate-premium',
        tier: 'Premium',
        tagline: 'Flagship Gala Production, Live Media Desk & Executive Portraits',
        defaultPrice: '₹1,10,000',
        team: '2 Photographers · 2 Cinema Crew · On-Site Photo Editor · Audio Tech',
        coverage: 'Full Event + Evening Gala (Up to 12 Hours)',
        turnaround: '48–72 Hours Full Delivery',
        deliverables: [
          '650+ commercial-grade photographs with real-time on-site media editing',
          '4K flagship event aftermovie + 3 executive interview highlight reels',
          'Dedicated pop-up studio lounge for VIP & leadership portraits',
          'Multi-city Tamil Nadu travel coordination & full commercial rights',
        ],
      },
    ],
  },
];

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  event: string;
  location: string;
}

export const CLIENT_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-01',
    quote:
      'Before meeting IMAGE HUNTER’S, we worried wedding photography would feel staged and intrusive. Their team blended seamlessly into our twilight Madurai muhurtham—delivering a film and heirloom album that looks straight out of an international fashion magazine.',
    author: 'Dr. Ananya & Karthik Sundaram',
    role: 'Bride & Groom',
    event: 'Luxury Heritage Wedding',
    location: 'Madurai, Tamil Nadu',
  },
  {
    id: 'test-02',
    quote:
      'For our Chettinad engagement and Coimbatore reception, they guided every lighting nuance without rushing a single family ritual. Seeing our gallery brought tears to both our parents—the gold silk tones and skin textures are extraordinarily true.',
    author: 'Divya & Arjun Rajendran',
    role: 'Couple',
    event: 'Engagement & Multi-Day Wedding',
    location: 'Karaikudi & Coimbatore',
  },
  {
    id: 'test-03',
    quote:
      'We commissioned IMAGE HUNTER’S for both my Valaikaappu and our eleven-day-old son’s studio portraits. Their patience, sterile organic wraps, and serene studio atmosphere made us feel completely cared for—every frame now hangs in our home.',
    author: 'Meenakshi & Vignesh Natarajan',
    role: 'Parents',
    event: 'Baby Shower & Born Baby Shoot',
    location: 'Madurai, Tamil Nadu',
  },
  {
    id: 'test-04',
    quote:
      'We needed press-ready photography and an executive aftermovie for our 400-guest Chennai leadership forum. Their team delivered forty immaculate press selects the same evening and a crisp 4K brand film within seventy-two hours.',
    author: 'Raghavan Subramanian',
    role: 'Director of Brand Experience, South Crest Holdings',
    event: 'Annual Corporate Gala',
    location: 'Chennai, Tamil Nadu',
  },
];

export const TAMIL_NADU_CITIES = [
  'Madurai (Home Studio)',
  'Chennai',
  'Coimbatore',
  'Karaikudi · Chettinad',
  'Kodaikanal',
  'Trichy',
  'Thanjavur',
  'Tirunelveli',
  'Ooty · Coonoor',
  'Mahabalipuram',
  'Salem',
  'Rameswaram',
];

export const STUDIO_METRICS = [
  { value: '450+', label: 'Luxury Weddings & Celebrations' },
  { value: '10+', label: 'Years Crafting Visual Stories' },
  { value: '38', label: 'Tamil Nadu Districts Covered' },
  { value: '4K', label: 'Cinema & Archival Print Pipeline' },
];
