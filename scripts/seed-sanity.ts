import fs from 'node:fs'
import path from 'node:path'
import { createClient } from 'next-sanity'

interface PortableTextBlockInput {
  _type: 'block'
  _key: string
  style: 'normal'
  markDefs: never[]
  children: Array<{
    _type: 'span'
    _key: string
    text: string
    marks: never[]
  }>
}

interface ImageReference {
  _type: 'image'
  asset: {
    _type: 'reference'
    _ref: string
  }
  alt?: string
  hotspot?: {
    _type: 'sanity.imageHotspot'
    x: number
    y: number
    width: number
    height: number
  }
}

interface GalleryImageInput extends ImageReference {
  _key: string
  caption?: string
}

interface ProjectSeedInput {
  _id: string
  title: string
  slug: string
  category:
    | 'residential'
    | 'retail'
    | 'office'
    | 'hospitality'
    | 'competition'
    | 'furniture'
  affiliation:
    | 'dekoruma'
    | 'bobos-design'
    | 'freelance'
    | 'binus-university'
    | 'competition'
    | 'personal'
  status: 'completed' | 'ongoing' | 'conceptual'
  year?: number
  location?: string
  areaSqm?: number
  style?: string
  role?: string
  clientLabel?: string
  award?: string
  attributionNote?: string
  coverFile: string
  coverAlt: string
  gallery: Array<{
    file: string
    alt: string
    caption: string
  }>
  brief: string
  conceptParagraphs?: string[]
  deliverables?: string[]
  featured: boolean
  displayOrder: number
}

function loadEnvLocal(envPath: string): void {
  if (!fs.existsSync(envPath)) return
  const raw = fs.readFileSync(envPath, 'utf8')
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const eqIndex = trimmed.indexOf('=')
    if (eqIndex <= 0) continue
    const key = trimmed.slice(0, eqIndex).trim()
    let value = trimmed.slice(eqIndex + 1).trim()
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }
    if (process.env[key] === undefined) {
      process.env[key] = value
    }
  }
}

function makeBlock(key: string, text: string): PortableTextBlockInput {
  return {
    _type: 'block',
    _key: key,
    style: 'normal',
    markDefs: [],
    children: [
      {
        _type: 'span',
        _key: `${key}-span`,
        text,
        marks: [],
      },
    ],
  }
}

const MEDIA_DIR = path.join(
  process.cwd(),
  'assets-raw',
  'extracted',
  'ppt',
  'media',
)

const PUBLISHED_PROJECTS: ProjectSeedInput[] = [
  {
    _id: 'project-javanese-nordic-house',
    title: 'Residential House — Javanese Heritage & Nordic Minimalism',
    slug: 'javanese-heritage-nordic-house',
    category: 'residential',
    affiliation: 'binus-university',
    status: 'conceptual',
    year: 2023,
    location: 'South Tangerang, Indonesia',
    areaSqm: 150,
    style: 'Organic, Warm, Timeless',
    role: 'Interior Designer (Studio Project — Semester 2)',
    attributionNote:
      'Conceptual university studio project — Bina Nusantara (BINUS) University, Semester 2.',
    coverFile: 'image35.png',
    coverAlt:
      'Foyer and living room render blending warm teak millwork, woven rattan accents, and Nordic daylighting',
    gallery: [
      {
        file: 'image33.png',
        alt: '150 sqm single-floor residential layout plan showing bedrooms, living room, kitchen, and backyard',
        caption: 'Floorplan & Site Layout',
      },
      {
        file: 'image32.png',
        alt: 'Spatial zoning and circulation diagram for the east-facing residential house',
        caption: 'Spatial Plan Diagram',
      },
      {
        file: 'image42.png',
        alt: 'Living room seating area with warm wood paneling and natural daylight',
        caption: 'Living Room',
      },
      {
        file: 'image43.png',
        alt: 'Foyer and living room transition with woven craft accents and timber joinery',
        caption: 'Foyer & Living Room',
      },
      {
        file: 'image46.png',
        alt: 'Open-plan kitchen and dining area with light timber cabinetry',
        caption: 'Kitchen & Dining Area',
      },
      {
        file: 'image48.png',
        alt: 'Dining table and kitchen island perspective under warm pendant lighting',
        caption: 'Kitchen & Dining Perspective',
      },
      {
        file: 'image49.png',
        alt: 'Bedroom 1 interior with warm timber headboard and built-in storage',
        caption: 'Bedroom 1',
      },
      {
        file: 'image50.png',
        alt: 'Bedroom 1 perspective showing study desk and daylight window',
        caption: 'Bedroom 1 Perspective',
      },
      {
        file: 'image55.png',
        alt: 'Master bedroom featuring woven rattan bedframe and serene neutral walls',
        caption: 'Master Bedroom',
      },
      {
        file: 'image56.png',
        alt: 'Master bedroom wardrobe and dressing corner detail',
        caption: 'Master Bedroom Detail',
      },
      {
        file: 'image60.png',
        alt: 'Bedroom 2 designed with light oak furniture and soft textile layering',
        caption: 'Bedroom 2',
      },
      {
        file: 'image61.png',
        alt: 'Bedroom 2 opposite perspective showing storage and window light',
        caption: 'Bedroom 2 Perspective',
      },
    ],
    brief:
      'This 150 sqm single-floor house in South Tangerang has three bedrooms, two bathrooms, a kitchen, dining area, living room, guest reception, laundry room, and backyard. Facing east, large front and side windows bring morning sunlight into the main rooms.',
    conceptParagraphs: [
      'For my first studio project, I designed a three-bedroom, two-bathroom house around a specific cultural background. I was paired with a classmate from a Javanese family who told me about her family’s connection to traditional Javanese arts and her grandparents’ former anyaman (woven craft) workshop in their village.',
      'Built around that story, the house is planned for a Javanese family of four. It combines woven craft and traditional Javanese details with Scandinavian simplicity so the rooms feel warm and work for everyday life.',
    ],
    deliverables: [
      'Concept & Cultural Research',
      'Floorplan & Spatial Zoning',
      'Material Board',
      '3D Modeling & Rendering',
    ],
    featured: true,
    displayOrder: 1,
  },
  {
    _id: 'project-pet-friendly-hotel',
    title: 'Pet-Friendly Hotel & Offices — "The Precious Bond"',
    slug: 'the-precious-bond-pet-friendly-hotel',
    category: 'hospitality',
    affiliation: 'binus-university',
    status: 'conceptual',
    year: 2024,
    location: 'Bandung, Indonesia',
    style: 'Timeless, Chic, Kindred',
    role: 'Interior Designer (Studio Project — Semester 5)',
    award: 'Best Design Award — Interior Design Technology Studio: Hotel (2024)',
    attributionNote:
      'Conceptual university studio project — BINUS University, Semester 5 (Best Design Award, 2024).',
    coverFile: 'image120.png',
    coverAlt:
      'Pet-friendly hotel lounge interior with durable warm upholstery, stone surfaces, and pet circulation zones',
    gallery: [
      {
        file: 'image116.png',
        alt: 'Site plan showing interconnected office building and pet-friendly hotel structures in Bandung',
        caption: 'Site Plan — Development Overview',
      },
      {
        file: 'image117.png',
        alt: 'Secondary site and ground-level zoning plan connecting hospitality and office functions',
        caption: 'Site Plan — Ground Zoning',
      },
      {
        file: 'image118.png',
        alt: 'Hotel lobby reception with warm timber paneling and pet-accessible seating',
        caption: 'Lobby',
      },
      {
        file: 'image119.png',
        alt: 'Hotel restaurant dining room designed for guests and companion pets',
        caption: 'Restaurant',
      },
      {
        file: 'image121.png',
        alt: 'Dedicated indoor-outdoor pet park integrated within the hotel grounds',
        caption: 'Pet Park',
      },
      {
        file: 'image122.png',
        alt: 'Superior guest room featuring pet-friendly built-in nook and warm lighting',
        caption: 'Superior Room',
      },
      {
        file: 'image123.png',
        alt: 'Suite room living and sleeping area with bespoke pet-friendly joinery',
        caption: 'Suite Room',
      },
      {
        file: 'image124.png',
        alt: 'Suite room lounge angle showing material palette and curved millwork',
        caption: 'Suite Room Perspective',
      },
      {
        file: 'image125.png',
        alt: 'Superior room perspective showing wardrobe, bed, and pet resting alcove',
        caption: 'Superior Room Perspective',
      },
    ],
    brief:
      'This conceptual development in Bandung connects two buildings on one site: an office block and a pet-friendly hotel, bringing business and leisure spaces together.',
    conceptParagraphs: [
      'This studio project looks at how hotels treat guests traveling with pets. Many hotels call themselves pet-friendly because they allow animals inside, yet they stop at entry rules and overlook furniture and amenities for the animals themselves.',
      'Here, the materials, furniture, and room layouts are chosen for both pets and their owners, keeping the comfort and look of an upscale hotel.',
    ],
    deliverables: [
      'Hospitality & Site Masterplan',
      'Pet-Friendly Material Specification',
      'Custom Furniture Integration',
      '3D Visualization',
    ],
    featured: true,
    displayOrder: 2,
  },
  {
    _id: 'project-porsche-office',
    title: 'Porsche Office — "Geometric Flow"',
    slug: 'porsche-office-geometric-flow',
    category: 'office',
    affiliation: 'binus-university',
    status: 'conceptual',
    year: 2024,
    location: 'Menara BNI, 25th & 26th Floors, Central Jakarta',
    style: 'Luxury, Innovation, Masculine',
    role: 'Interior Designer (Studio Project — Semester 4)',
    attributionNote:
      'Conceptual academic brand study — BINUS University, Semester 4 (not a commercial commission by Porsche).',
    coverFile: 'image95.png',
    coverAlt:
      'Porsche conceptual office lobby featuring sculpted geometric ceiling lines and dark stone finishes',
    gallery: [
      {
        file: 'image93.png',
        alt: '25th floor office layout plan for Menara BNI Central Jakarta',
        caption: 'Floorplan — 25th Floor',
      },
      {
        file: 'image94.png',
        alt: '26th floor office layout plan showing executive, meeting, and town hall zones',
        caption: 'Floorplan — 26th Floor',
      },
      {
        file: 'image96.png',
        alt: 'Exhibition area displaying decorative replica car frame with geometric lighting',
        caption: 'Exhibition Area',
      },
      {
        file: 'image97.png',
        alt: 'Office cafeteria with clean European lines and warm timber contrast',
        caption: 'Cafeteria',
      },
      {
        file: 'image98.png',
        alt: 'Open working area organized for organic circulation',
        caption: 'Working Area',
      },
      {
        file: 'image99.png',
        alt: 'Multi-level town hall gathering space',
        caption: 'Town Hall',
      },
      {
        file: 'image100.png',
        alt: 'Executive office with dark bronze accents and city skyline views',
        caption: 'Executive Office',
      },
      {
        file: 'image101.png',
        alt: 'Meeting room with linear acoustic ceiling and glass partition',
        caption: 'Meeting Room',
      },
    ],
    brief:
      'This conceptual two-floor office occupies the 25th and 26th floors of Menara BNI in Central Jakarta, near bus and train stations. Because the space is planned as a working office rather than a showroom, the display cars are lightweight fiber-and-metal replicas used for decoration only.',
    conceptParagraphs: [
      'For this conceptual studio brief, I designed a corporate office for Porsche. I looked to European interior design, pairing clean lines and geometric forms with easy, organic movement across both floors.',
      'The geometry draws on De Stijl and Piet Mondrian, and the interior forms borrow from the sculpted lines of Porsche’s cars.',
    ],
    deliverables: [
      'Two-Floor Space Planning',
      'De Stijl & Brand Concept Study',
      '3D Modeling & Rendering',
    ],
    featured: true,
    displayOrder: 3,
  },
  {
    _id: 'project-francis-artisan-bakery',
    title: 'Francis Artisan Bakery (Conceptual Retail)',
    slug: 'francis-artisan-bakery-conceptual-retail',
    category: 'retail',
    affiliation: 'binus-university',
    status: 'conceptual',
    year: 2023,
    location: 'South Jakarta, Indonesia',
    areaSqm: 27.2,
    style: 'Modern, Industrial, Japanese',
    role: 'Interior Designer (Studio Project — Semester 3)',
    attributionNote:
      'Conceptual academic brand study — BINUS University, Semester 3 (not a commercial commission by Francis Artisan Bakery).',
    coverFile: 'image79.png',
    coverAlt:
      'Conceptual Francis Artisan Bakery storefront render with warm timber display counters and Japanese minimalism',
    gallery: [
      {
        file: 'image75.png',
        alt: '27.2 sqm retail floorplan on a Jakarta shopping mall bridge',
        caption: 'Retail Floorplan (27.2 sqm)',
      },
      {
        file: 'image76.png',
        alt: 'Interior elevation study showing bakery display shelving and signage',
        caption: 'Elevation Study A',
      },
      {
        file: 'image77.png',
        alt: 'Secondary interior elevation study detailing counter height and lighting',
        caption: 'Elevation Study B',
      },
      {
        file: 'image78.png',
        alt: '3D exterior angle of the compact mall-bridge bakery kiosk',
        caption: 'Storefront Perspective',
      },
      {
        file: 'image80.png',
        alt: 'Interior counter perspective highlighting warm wood and industrial plaster',
        caption: 'Counter & Display View',
      },
      {
        file: 'image81.png',
        alt: 'Customer circulation view across the compact bakery interior',
        caption: 'Interior Circulation View',
      },
    ],
    brief:
      'This conceptual retail project fits into a 27.2 sqm windowless box on a busy shopping mall bridge in South Jakarta. With heavy foot traffic passing between two wings of the mall, the storefront has to catch attention without breaking from the bakery’s Japanese aesthetic.',
    conceptParagraphs: [
      'Developed as a conceptual studio project for Francis Artisan Bakery, the layout draws on traditional Japanese interiors and adapts them to a modern mall setting. Minimal forms and clear visual contrast help the windowless 27.2 sqm box stand out to passing shoppers while staying consistent with the brand.',
    ],
    deliverables: [
      'Compact Retail Floorplan',
      'Interior Elevations',
      'Material & Lighting Concept',
      '3D Visualization',
    ],
    featured: true,
    displayOrder: 4,
  },
  {
    _id: 'project-tortoise-house-daikin',
    title: 'Tortoise-Inspired House — Daikin Designer Awards 2024',
    slug: 'tortoise-inspired-house-daikin-awards',
    category: 'competition',
    affiliation: 'competition',
    status: 'conceptual',
    year: 2024,
    location: 'Kota Baru Parahyangan',
    role: 'Team Interior Designer (Competition Collaboration)',
    attributionNote:
      'Conceptual competition entry created with university colleagues for Daikin Designer Awards 2024.',
    coverFile: 'image128.png',
    coverAlt:
      'Tortoise-inspired residential interior render for Daikin Designer Awards 2024',
    gallery: [
      {
        file: 'image127.png',
        alt: 'Living and dining visualization of the tortoise-inspired house',
        caption: 'Living & Dining Visualization',
      },
      {
        file: 'image129.png',
        alt: 'Interior perspective emphasizing durable natural materials and calm daylight',
        caption: 'Interior Material Study',
      },
      {
        file: 'image130.png',
        alt: 'Bedroom and private sanctuary render for multi-generational living',
        caption: 'Private Sanctuary View',
      },
    ],
    brief:
      'A conceptual residential entry for the Daikin Designer Awards 2024 in Kota Baru Parahyangan, designed with university classmates.',
    conceptParagraphs: [
      'I worked with university colleagues on this tortoise-inspired house for the Daikin Designer Awards 2024. Taking cues from the tortoise’s long life and resilience, we aimed for a durable home that families could pass down across generations.',
    ],
    deliverables: [
      'Competition Concept Development',
      '3D Interior Visualization',
    ],
    featured: false,
    displayOrder: 5,
  },
  {
    _id: 'project-cibubur-office-freelance',
    title: 'Office Design — Cibubur',
    slug: 'cibubur-office-design',
    category: 'office',
    affiliation: 'freelance',
    status: 'completed',
    year: 2024,
    location: 'Cibubur',
    areaSqm: 200,
    clientLabel: 'Company A',
    role: 'Freelance Interior Designer',
    attributionNote:
      'Freelance commission completed September 2024. Client identity anonymized as Company A.',
    coverFile: 'image152.png',
    coverAlt:
      'Completed 200 sqm Cibubur office interior render for Company A',
    gallery: [
      {
        file: 'image149.png',
        alt: 'Cibubur office workspace layout and 3D perspective',
        caption: 'Workspace Overview',
      },
      {
        file: 'image150.jpeg',
        alt: 'Office room angle showing desk arrangement and wall finishes',
        caption: 'Workstation Zone',
      },
      {
        file: 'image151.jpeg',
        alt: 'Secondary office view detailing storage and lighting',
        caption: 'Interior Detail',
      },
    ],
    brief:
      'A 200 sqm freelance office interior in Cibubur for Company A, completed in September 2024.',
    deliverables: ['Spatial Layout', '3D Interior Visualization'],
    featured: false,
    displayOrder: 6,
  },
  {
    _id: 'project-kelapa-gading-apartment-freelance',
    title: 'Apartment Design — Kelapa Gading',
    slug: 'kelapa-gading-apartment-design',
    category: 'residential',
    affiliation: 'freelance',
    status: 'completed',
    year: 2024,
    location: 'Kelapa Gading, Jakarta',
    clientLabel: 'Mr E',
    role: 'Freelance Interior Designer',
    attributionNote:
      'Freelance residential commission completed September 2024. Client identity anonymized as Mr E.',
    coverFile: 'image154.png',
    coverAlt:
      'Completed Kelapa Gading apartment interior render for Mr E',
    gallery: [
      {
        file: 'image153.png',
        alt: 'Kelapa Gading apartment living and storage view',
        caption: 'Apartment Interior View',
      },
    ],
    brief:
      'A freelance apartment interior in Kelapa Gading for Mr E, completed in September 2024.',
    deliverables: ['Interior Concept', '3D Interior Visualization'],
    featured: false,
    displayOrder: 7,
  },
  {
    _id: 'project-red-fox-stool',
    title: 'Stool Design ("Red Fox" Inspired)',
    slug: 'red-fox-inspired-stool',
    category: 'furniture',
    affiliation: 'binus-university',
    status: 'completed',
    location: 'Jakarta, Indonesia',
    clientLabel: 'BINUS University',
    role: 'Furniture Designer (University Assignment)',
    attributionNote:
      'University furniture design assignment — Bina Nusantara (BINUS) University.',
    coverFile: 'image159.jpeg',
    coverAlt:
      'Completed Red Fox inspired timber stool prototype photograph',
    gallery: [
      {
        file: 'image156.png',
        alt: 'Initial Red Fox stool form study and elevation drawing',
        caption: 'Form Study A',
      },
      {
        file: 'image157.png',
        alt: 'Faceted geometric pattern exploration referencing a fox face',
        caption: 'Pattern & Structure Study',
      },
      {
        file: 'image158.png',
        alt: 'Stool joinery and proportion detail drawing',
        caption: 'Joinery & Proportion Study',
      },
    ],
    brief:
      'My first university furniture assignment, using the Red Fox as the starting point for a stool design.',
    conceptParagraphs: [
      'Created for a university furniture class, this stool takes its cue from the Red Fox. The pattern is an abstract study of the fox’s facial structure.',
    ],
    deliverables: ['Concept Sketching', 'Furniture Prototyping'],
    featured: false,
    displayOrder: 8,
  },
  {
    _id: 'project-room-divider-cat-tree',
    title: 'Multifunctional Room Divider & Cat Tree',
    slug: 'multifunctional-room-divider-cat-tree',
    category: 'furniture',
    affiliation: 'binus-university',
    status: 'completed',
    location: 'Jakarta, Indonesia',
    clientLabel: 'BINUS University',
    role: 'Furniture Designer (University Assignment)',
    attributionNote:
      'University furniture design assignment tailored to the pet-friendly hotel studio concept — BINUS University.',
    coverFile: 'image160.png',
    coverAlt:
      'Multifunctional timber room divider, storage unit, and integrated cat tree 3D study',
    gallery: [
      {
        file: 'image161.png',
        alt: 'Front elevation showing staggered shelves and cat climbing platforms',
        caption: 'Front Elevation & Climbing Levels',
      },
      {
        file: 'image162.png',
        alt: 'Side profile detailing shelving depth and structural framing',
        caption: 'Side Profile Study',
      },
      {
        file: 'image163.png',
        alt: 'Plan view showing footprint and spatial separation',
        caption: 'Top Plan View',
      },
      {
        file: 'image164.png',
        alt: 'Detail view of resting alcove and storage compartment',
        caption: 'Resting Alcove Detail',
      },
    ],
    brief:
      'A multifunctional piece designed for a studio hotel room concept, combining a room divider, storage unit, and cat tree.',
    conceptParagraphs: [
      'This was my second furniture design project for a university assignment, made to fit a hotel room concept from studio class. Beyond dividing the room and holding storage, it doubles as a cat tree with spaces for cats to play and rest.',
    ],
    deliverables: ['Furniture Concept', 'Orthographic Views', '3D Modeling'],
    featured: false,
    displayOrder: 9,
  },
]

const DRAFT_BOBOS_PROJECTS: ProjectSeedInput[] = [
  {
    _id: 'drafts.project-bobos-pik-eldest-bedroom',
    title: 'Bedroom Design (Eldest Sibling) — Pantai Indah Kapuk',
    slug: 'pik-eldest-bedroom-renovation',
    category: 'residential',
    affiliation: 'bobos-design',
    status: 'ongoing',
    year: 2025,
    location: 'Pantai Indah Kapuk, Jakarta',
    clientLabel: 'Mrs J',
    role: 'Intern Interior Designer',
    attributionNote:
      'Designed during internship at Bobos Design (under supervision of principal/senior designer)',
    coverFile: 'image132.png',
    coverAlt:
      'Eldest sibling bedroom renovation 3D render in Pantai Indah Kapuk',
    gallery: [
      {
        file: 'image133.png',
        alt: 'Eldest sibling bedroom wardrobe and study area render',
        caption: 'Wardrobe & Study Elevation',
      },
      {
        file: 'image134.png',
        alt: 'Bedroom seating and lighting detail render',
        caption: 'Lighting & Finish Detail',
      },
      {
        file: 'image135.png',
        alt: 'Opposite angle of the eldest sibling bedroom renovation',
        caption: 'Bedroom Perspective',
      },
    ],
    brief:
      'An ongoing bedroom renovation in Pantai Indah Kapuk for Mrs J, carried from concept board to final 3D renders during my internship at Bobos Design.',
    conceptParagraphs: [
      'I worked on this bedroom renovation during my internship at Bobos Design, under the supervision of the principal designer. I put together the initial concept and moodboard, then moved into 3D design development and produced the final 3D renderings.',
    ],
    deliverables: ['Concept & Moodboard', '3D Design Development', '3D Renderings'],
    featured: false,
    displayOrder: 10,
  },
  {
    _id: 'drafts.project-bobos-pik-shared-bedroom',
    title: 'Shared Sibling Bedroom Design (Japanese-Inspired) — Pantai Indah Kapuk',
    slug: 'pik-shared-japanese-bedroom',
    category: 'residential',
    affiliation: 'bobos-design',
    status: 'ongoing',
    year: 2025,
    location: 'Pantai Indah Kapuk, Jakarta',
    clientLabel: 'Mrs J',
    role: 'Intern Interior Designer',
    attributionNote:
      'Designed during internship at Bobos Design (under supervision of principal/senior designer)',
    coverFile: 'image138.png',
    coverAlt:
      'Japanese-inspired shared sibling bedroom 3D render with built-in storage',
    gallery: [
      {
        file: 'image136.png',
        alt: 'Shared sibling bedroom twin bed and timber joinery view',
        caption: 'Sleeping Zone & Timber Joinery',
      },
      {
        file: 'image137.png',
        alt: 'Built-in shelving and toy storage wall elevation',
        caption: 'Built-In Toy & Book Storage',
      },
      {
        file: 'image139.png',
        alt: 'Japanese-inspired study and play corner render',
        caption: 'Study & Play Corner',
      },
    ],
    brief:
      'An ongoing Japanese-inspired shared bedroom for a brother and sister in Pantai Indah Kapuk (Mrs J residence), with built-in storage for toys and books.',
    conceptParagraphs: [
      'Part of the same Pantai Indah Kapuk residence as the eldest sibling’s room, this shared bedroom for a brother and sister was developed during my internship at Bobos Design under supervision. The clients asked for a different look here: a Japanese-inspired room with plenty of built-in storage for toys and books.',
    ],
    deliverables: ['Concept Development', 'Built-In Storage 3D', '3D Renderings'],
    featured: false,
    displayOrder: 11,
  },
  {
    _id: 'drafts.project-bobos-gandaria-showroom',
    title: 'Showroom Design — Gandaria',
    slug: 'gandaria-showroom-design',
    category: 'retail',
    affiliation: 'bobos-design',
    status: 'ongoing',
    year: 2025,
    location: 'Gandaria, Jakarta Selatan',
    role: 'Intern Interior Designer',
    attributionNote:
      'Designed during internship at Bobos Design (under supervision of principal/senior designer)',
    coverFile: 'image141.png',
    coverAlt:
      'Gandaria showroom interior render highlighting rock-textured wall panels and accent lighting',
    gallery: [
      {
        file: 'image140.png',
        alt: 'Showroom entry and feature wall panel composition',
        caption: 'Feature Wall Panel Entry',
      },
      {
        file: 'image142.png',
        alt: 'Showroom display angle with architectural lighting placement',
        caption: 'Lighting & Display Study',
      },
      {
        file: 'image143.png',
        alt: 'Overall showroom perspective highlighting stone textures',
        caption: 'Showroom Perspective',
      },
    ],
    brief:
      'An ongoing showroom project in Gandaria, South Jakarta, centered on rock-feature wall panels and lighting layout.',
    conceptParagraphs: [
      'This showroom was already underway when I joined Bobos Design as an intern. Working with the senior designer, I developed a room layout built around rock-feature wall panels, assisted with lighting placement, and produced the final renders.',
    ],
    deliverables: [
      'Feature Wall Room Design',
      'Lighting Placement Assistance',
      'Final 3D Renderings',
    ],
    featured: false,
    displayOrder: 12,
  },
  {
    _id: 'drafts.project-bobos-gandaria-meeting-rooms',
    title: 'Meeting Room Design — Gandaria',
    slug: 'gandaria-meeting-rooms',
    category: 'office',
    affiliation: 'bobos-design',
    status: 'ongoing',
    year: 2025,
    location: 'Gandaria, Jakarta Selatan',
    role: 'Intern Interior Designer',
    attributionNote:
      'Designed during internship at Bobos Design (under supervision of principal/senior designer)',
    coverFile: 'image146.png',
    coverAlt:
      'Adjoining office meeting rooms 3D render in Gandaria designed within budget constraints',
    gallery: [
      {
        file: 'image144.png',
        alt: 'Primary meeting room table and wall paneling view',
        caption: 'Meeting Room A',
      },
      {
        file: 'image145.png',
        alt: 'Adjoining meeting room perspective with warm neutral palette',
        caption: 'Meeting Room B',
      },
      {
        file: 'image147.png',
        alt: 'Detail view of acoustic partition and material selection',
        caption: 'Partition & Material Detail',
      },
    ],
    brief:
      'An ongoing concept for two adjoining meeting rooms in Gandaria, South Jakarta, planned to stay within a tight client budget.',
    conceptParagraphs: [
      'During my internship at Bobos Design, I developed the concept for two adjoining meeting rooms under studio supervision. The main constraint was designing a clean, well-finished space while staying within the client’s tight budget.',
    ],
    deliverables: ['Meeting Room Concept', '3D Interior Visualization'],
    featured: false,
    displayOrder: 13,
  },
]

async function main(): Promise<void> {
  loadEnvLocal(path.join(process.cwd(), '.env.local'))

  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID?.trim()
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET?.trim()
  const token = process.env.SANITY_API_WRITE_TOKEN?.trim()

  const missing: string[] = []
  if (!projectId) missing.push('NEXT_PUBLIC_SANITY_PROJECT_ID')
  if (!dataset) missing.push('NEXT_PUBLIC_SANITY_DATASET')
  if (!token) missing.push('SANITY_API_WRITE_TOKEN')

  if (missing.length > 0) {
    console.error(
      `Missing required environment variable(s) in .env.local or shell: ${missing.join(', ')}`,
    )
    process.exit(1)
  }

  const allProjects = [...PUBLISHED_PROJECTS, ...DRAFT_BOBOS_PROJECTS]
  const referencedFiles = new Set<string>(['image19.jpeg'])
  for (const project of allProjects) {
    referencedFiles.add(project.coverFile)
    for (const item of project.gallery) {
      referencedFiles.add(item.file)
    }
  }

  for (const fileName of referencedFiles) {
    const fullPath = path.join(MEDIA_DIR, fileName)
    if (!fs.existsSync(fullPath)) {
      console.error(`Missing media file: ${fullPath}`)
      process.exit(1)
    }
  }

  const client = createClient({
    projectId,
    dataset,
    apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2026-12-29',
    token,
    useCdn: false,
  })

  const existingAssets = await client.fetch<
    Array<{ _id: string; originalFilename?: string | null }>
  >(
    '*[_type == "sanity.imageAsset" && defined(originalFilename)]{ _id, originalFilename }',
  )

  const assetMap = new Map<string, string>()
  for (const asset of existingAssets) {
    if (asset.originalFilename && !assetMap.has(asset.originalFilename)) {
      assetMap.set(asset.originalFilename, asset._id)
    }
  }

  let uploadedImages = 0
  let reusedImages = 0

  async function ensureImageAsset(fileName: string): Promise<string> {
    const existingId = assetMap.get(fileName)
    if (existingId) {
      reusedImages += 1
      return existingId
    }

    const fullPath = path.join(MEDIA_DIR, fileName)
    const buffer = fs.readFileSync(fullPath)
    const ext = path.extname(fileName).toLowerCase()
    const contentType = ext === '.png' ? 'image/png' : 'image/jpeg'

    const uploaded = await client.assets.upload('image', buffer, {
      filename: fileName,
      contentType,
    })

    assetMap.set(fileName, uploaded._id)
    uploadedImages += 1
    return uploaded._id
  }

  const portraitAssetId = await ensureImageAsset('image19.jpeg')

  const profileDoc = {
    _id: 'profile',
    _type: 'profile',
    fullName: 'Akifah Destiara "Tiara" Herlambang',
    headline:
      'Interior and furniture design, from floor plans to 3D renders',
    shortBio:
      'I am an interior designer at Dekoruma in South Jakarta, working on residential, retail, office, hospitality, and furniture projects.',
    fullBio: [
      makeBlock(
        'bio-1',
        'My portfolio brings together university studio work, a Daikin Designer Awards entry, freelance residential and office commissions, and furniture assignments. Most projects move from moodboards and AutoCAD drawings into SketchUp, Enscape, and D5 3D renders.',
      ),
      makeBlock(
        'bio-2',
        'In 2024, my hospitality studio project received the Best Design Award for Interior Design Technology Studio: Hotel at BINUS University. Beyond coursework, I completed internships in interior design at Bobos Design and in arts education at British School Jakarta, and I speak Bahasa Indonesia, English, and French (B1.1).',
      ),
    ],
    portrait: {
      _type: 'image',
      asset: {
        _type: 'reference',
        _ref: portraitAssetId,
      },
      alt: 'Portrait of Akifah Destiara "Tiara" Herlambang',
      crop: {
        _type: 'sanity.imageCrop',
        top: 0.1,
        bottom: 0,
        left: 0,
        right: 0,
      },
      hotspot: {
        _type: 'sanity.imageHotspot',
        x: 0.5,
        y: 0.32,
        width: 0.6,
        height: 0.6,
      },
    },
    experience: [
      {
        _key: 'exp-bobos',
        _type: 'experienceItem',
        company: 'Bobos Design',
        role: 'Intern Interior Designer',
        period: 'August 2025 – January 2026',
        description:
          'Developed concept boards, 3D interior models, lighting placements, and final renderings for ongoing residential and commercial projects under principal and senior designer supervision.',
        attributionNote:
          'Internship project plates are held as private drafts pending NDA clearance.',
      },
      {
        _key: 'exp-bsj',
        _type: 'experienceItem',
        company: 'British School Jakarta',
        role: 'Arts Intern',
        period: 'February 2025 – June 2025',
      },
      {
        _key: 'exp-mikata',
        _type: 'experienceItem',
        company: 'PT. Mikata Transportasi Logistik',
        role: 'Social Media Intern',
        period: 'August 2023 – November 2023',
      },
      {
        _key: 'exp-lsm',
        _type: 'experienceItem',
        company: 'PT. Layanan Simpan Mandiri',
        role: 'Social Media Marketing Intern',
        period: 'September 2022 – February 2023',
      },
      {
        _key: 'exp-binus',
        _type: 'experienceItem',
        company: 'Bina Nusantara (BINUS) University',
        role: 'Bachelor of Interior Design',
        period: '2022 – Present',
        description:
          'Best Design Award — Interior Design Technology Studio: Hotel (2024). Merchandise Design Team, Binusian Gaming (2022–2023); Project Leader, Character Building Kewarganegaraan (2022–2023).',
      },
    ],
    services: [
      'Residential & Commercial Interior Design',
      'Spatial Planning & Interior Styling',
      '3D Modeling & Photorealistic Rendering',
      'Custom Furniture Design',
      'Concept Boards & Graphic Documentation',
    ],
    tools: [
      'SketchUp',
      'AutoCAD',
      'Enscape',
      'D5 Render',
      'Adobe Photoshop',
      'Canva',
    ],
    contact: {
      email: 'destiara.herlambang@gmail.com',
      phone: '0878-8075-9191',
      instagramUrl: 'https://www.instagram.com/tiaraaherlambang/',
      location: 'South Jakarta, Indonesia',
    },
  }

  await client.createOrReplace(profileDoc)

  async function buildProjectDoc(project: ProjectSeedInput) {
    const coverAssetId = await ensureImageAsset(project.coverFile)
    const galleryDocs: GalleryImageInput[] = []

    for (let i = 0; i < project.gallery.length; i += 1) {
      const item = project.gallery[i]
      const assetId = await ensureImageAsset(item.file)
      galleryDocs.push({
        _key: `plate-${i + 1}`,
        _type: 'image',
        asset: {
          _type: 'reference',
          _ref: assetId,
        },
        alt: item.alt,
        caption: item.caption,
      })
    }

    return {
      _id: project._id,
      _type: 'project',
      title: project.title,
      slug: {
        _type: 'slug',
        current: project.slug,
      },
      category: project.category,
      affiliation: project.affiliation,
      status: project.status,
      ...(project.year !== undefined ? { year: project.year } : {}),
      ...(project.location ? { location: project.location } : {}),
      ...(project.areaSqm !== undefined ? { areaSqm: project.areaSqm } : {}),
      ...(project.style ? { style: project.style } : {}),
      ...(project.role ? { role: project.role } : {}),
      ...(project.clientLabel ? { clientLabel: project.clientLabel } : {}),
      ...(project.award ? { award: project.award } : {}),
      ...(project.attributionNote
        ? { attributionNote: project.attributionNote }
        : {}),
      coverImage: {
        _type: 'image',
        asset: {
          _type: 'reference',
          _ref: coverAssetId,
        },
        alt: project.coverAlt,
      },
      gallery: galleryDocs,
      brief: project.brief,
      ...(project.conceptParagraphs && project.conceptParagraphs.length > 0
        ? {
            concept: project.conceptParagraphs.map((paragraph, idx) =>
              makeBlock(`concept-${idx + 1}`, paragraph),
            ),
          }
        : {}),
      ...(project.deliverables ? { deliverables: project.deliverables } : {}),
      featured: project.featured,
      displayOrder: project.displayOrder,
    }
  }

  let publishedProjectsCount = 0
  for (const project of PUBLISHED_PROJECTS) {
    const doc = await buildProjectDoc(project)
    await client.createOrReplace(doc)
    publishedProjectsCount += 1
  }

  let draftProjectsCount = 0
  for (const draft of DRAFT_BOBOS_PROJECTS) {
    const doc = await buildProjectDoc(draft)
    await client.createOrReplace(doc)
    draftProjectsCount += 1
  }

  console.log(
    JSON.stringify(
      {
        uploadedImages,
        reusedImages,
        totalReferencedImages: referencedFiles.size,
        publishedDocs: 1 + publishedProjectsCount,
        publishedProfile: 1,
        publishedProjects: publishedProjectsCount,
        draftDocs: draftProjectsCount,
      },
      null,
      2,
    ),
  )
}

main().catch((err) => {
  console.error('Sanity seed failed:', err)
  process.exit(1)
})
