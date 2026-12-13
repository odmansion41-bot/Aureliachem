import type {
  HeroContent,
  HomeContent,
  AboutContent,
  ContactContent,
} from "@/lib/types";

export const DEFAULT_HERO: HeroContent = {
  eyebrow: "Global Specialty Chemical Manufacturer • Est. 1998",
  headlinePrefix: "Powering the Future of",
  headlineHighlight: "Clean & Personal Care",
  headlineSuffix: "Chemistry",
  subheadline:
    "We engineer ultra-pure surfactants, emulsifiers, soap bases, and dermaceutical actives trusted by detergent, bathing soap, body cream, and skincare brands across 60+ countries.",
  primaryCtaLabel: "Explore Chemical Catalog",
  primaryCtaHref: "#catalog",
  secondaryCtaLabel: "Watch Company Film",
  videoUrl:
    "https://videos.pexels.com/video-files/8485641/8485641-hd_1920_1080_25fps.mp4",
  posterUrl: "/images/hero-poster.jpg",
  companyFilmUrl:
    "https://videos.pexels.com/video-files/9244464/9244464-hd_1920_1080_25fps.mp4",
  companyFilmTitle: "Inside AureliaChem Global — Precision Formulation at Scale",
  floatingCardTitle: "99.8% Batch Purity",
  floatingCardSubtitle: "ISO 9001:2015 & GMP verified across US, Canada & Japan",
};

export const DEFAULT_HOME: HomeContent = {
  stats: [
    { value: "28+", label: "Years of Excellence" },
    { value: "3", label: "Global Hubs (US, CA, JP)" },
    { value: "140+", label: "Active Formulations" },
    { value: "420+", label: "Enterprise Partners" },
  ],
  trustBadges: [
    "ISO 9001:2015",
    "ISO 22716 GMP",
    "EU REACH Compliant",
    "FDA Registered Facility",
    "EcoVadis Gold",
    "Global Merchant Certified",
  ],
  categoriesEyebrow: "Core Production Verticals",
  categoriesTitle: "Precision Chemicals for Every Formulation",
  categoriesSubtitle:
    "From high-foaming industrial surfactants to clinical-grade skincare actives, our four specialized divisions supply consistent, traceable raw materials worldwide.",
  productsEyebrow: "Featured Raw Materials & Items",
  productsTitle: "Explore Our Chemical Catalog",
  productsSubtitle:
    "Every batch ships with a full Certificate of Analysis (COA), Safety Data Sheet (SDS), and international export compliance documentation.",
  videosEyebrow: "Inside Our Operations",
  videosTitle: "See Our Chemistry in Motion",
  videosSubtitle:
    "Step inside our sunlit GMP laboratories, surfactant testing suites, and precision cosmetic emulsion lines across North America and Asia.",
  certEyebrow: "Verified International Standing",
  certTitle: "Certified for Global Merchant & Operations",
  certDescription:
    "AureliaChem Global holds active accreditation for cross-border chemical manufacturing, bulk merchant trade, and regulated international distribution—ensuring frictionless customs clearance, transparent provenance, and bank-grade trade compliance.",
  certHighlights: [
    "Authorized cross-border merchant for 60+ import/export jurisdictions",
    "Full GHS, REACH, TSCA, DSL (Canada) & CSCL (Japan) regulatory alignment",
    "Independently audited ISO 9001:2015 & ISO 22716 Cosmetic GMP plants",
    "Verified AML/KYC corporate governance & sustainable ESG supply chain",
  ],
  globalEyebrow: "Global Footprint",
  globalTitle: "Strategically Positioned Across Three Nations",
  globalSubtitle:
    "Manufacturing, R&D, and bonded logistics hubs in the United States, Canada, and Japan guarantee rapid lead times and localized technical support.",
  ctaTitle: "Ready to Source, Partner, or Invest?",
  ctaSubtitle:
    "Connect with our formulation engineers, global trade desk, or investor relations team for technical dossiers, bulk pricing, and strategic opportunities.",
  ctaPrimaryLabel: "Request a Quote / Enquiry",
  ctaSecondaryLabel: "Partnerships & Investment",
};

export const DEFAULT_ABOUT: AboutContent = {
  heroEyebrow: "About AureliaChem Global",
  heroTitle: "Nearly Three Decades of Brighter, Safer Chemistry",
  heroSubtitle:
    "Founded in 1998 in Houston, Texas, we have grown into a globally certified specialty chemical manufacturer supplying leading home-care and personal-care brands from the United States, Canada, and Japan.",
  heroImageUrl: "/images/about-facility.jpg",
  storyEyebrow: "Our Heritage & Story",
  storyTitle: "Built on Purity, Precision, and Global Trust",
  storyParagraphs: [
    "AureliaChem Global began in 1998 as a dedicated surfactant and oleochemical blending laboratory serving regional detergent and soap producers. Our founding chemists set an uncompromising standard: every drum, tote, and sachet must deliver repeatable molecular purity and complete regulatory transparency.",
    "Over the past 28 years, we expanded beyond home-care surfactants into refined bathing soap bases, rich body cream emulsifiers, and high-efficacy dermaceutical skincare actives. Today, our integrated facilities in Houston (US), Toronto (Canada), and Osaka (Japan) combine automated GMP production with collaborative R&D studios.",
    "As a Certified Global Merchant & Operations enterprise, we partner with multinational FMCG leaders, contract manufacturers, and emerging indie beauty houses—delivering reliable supply chains, sustainable green-chemistry alternatives, and hands-on formulation support.",
  ],
  missionTitle: "Our Mission",
  missionText:
    "To manufacture ultra-pure, sustainably sourced specialty chemicals that empower brands worldwide to create safer, gentler, and higher-performing detergents, soaps, creams, and skincare products.",
  visionTitle: "Our Vision",
  visionText:
    "To be the world's most trusted and transparent specialty chemical partner—setting the global benchmark for green formulation science, operational integrity, and cross-border merchant excellence.",
  valuesTitle: "The Principles Behind Every Batch",
  valuesSubtitle:
    "Four non-negotiable pillars guide our laboratories, plants, and international trade teams.",
  values: [
    {
      title: "Uncompromising Purity",
      description:
        "Every production lot undergoes multi-stage HPLC, GC-MS, and microbiological screening prior to release.",
      icon: "ShieldCheck",
    },
    {
      title: "Sustainable Chemistry",
      description:
        "RSPO-certified feedstocks, biodegradable surfactants, and closed-loop water recovery across all three plants.",
      icon: "Leaf",
    },
    {
      title: "Collaborative R&D",
      description:
        "Our chemists work directly with client formulators to optimize viscosity, foam profile, stability, and skin feel.",
      icon: "FlaskConical",
    },
    {
      title: "Global Trade Integrity",
      description:
        "Accredited cross-border merchant status with transparent documentation, ethical sourcing, and on-time delivery.",
      icon: "Globe",
    },
  ],
  timelineEyebrow: "Our Journey",
  timelineTitle: "Milestones Since 1998",
  branchesEyebrow: "International Presence",
  branchesTitle: "Our Global Branches",
  branchesSubtitle:
    "Three interconnected hubs across North America and East Asia serving clients on six continents.",
  stats: [
    { value: "1998", label: "Year Founded" },
    { value: "680+", label: "Chemists & Specialists" },
    { value: "185K MT", label: "Annual Output Capacity" },
    { value: "60+", label: "Export Countries" },
  ],
};

export const DEFAULT_CONTACT: ContactContent = {
  heroEyebrow: "Contact & Global Desk",
  heroTitle: "Let's Build Your Next Formulation Together",
  heroSubtitle:
    "Whether you are sourcing bulk chemical raw materials, exploring a regional distribution partnership, or evaluating institutional investment, our dedicated teams are ready to respond.",
  officeHours: "Monday – Friday: 08:00 – 18:00 (Local Branch Time)",
  responseNote:
    "All enquiries receive a tracked reference code immediately and a specialist response within 1 business day.",
  tracks: [
    {
      key: "enquiry",
      title: "Product & Bulk Enquiries",
      description:
        "Request pricing, minimum order quantities, COA/SDS documentation, free lab samples, or custom blending support.",
      email: "enquiries@aureliachem.com",
      sla: "Response within 4–12 business hours",
    },
    {
      key: "partnership",
      title: "Strategic Partnerships",
      description:
        "Explore authorized distribution, toll manufacturing, joint R&D programs, and private-label raw material supply.",
      email: "partnerships@aureliachem.com",
      sla: "Response within 1 business day",
    },
    {
      key: "investment",
      title: "Investment & Corporate Relations",
      description:
        "Connect with our executive desk regarding expansion capital, ESG disclosures, audited filings, and equity opportunities.",
      email: "investors@aureliachem.com",
      sla: "Direct executive liaison within 24 hours",
    },
  ],
};

export const DEFAULT_SETTINGS = {
  id: 1,
  companyName: "AureliaChem Global",
  tagline: "Specialty Chemicals for Home & Personal Care",
  logoUrl: "/images/logo-mark.png",
  primaryEmail: "enquiries@aureliachem.com",
  partnershipsEmail: "partnerships@aureliachem.com",
  investorsEmail: "investors@aureliachem.com",
  primaryPhone: "+1 (713) 555-0194",
  hqAddress: "4800 Bayport Innovation Pkwy, Suite 600, Houston, TX 77062, USA",
  footerAbout:
    "A globally certified specialty chemical manufacturer supplying ultra-pure raw materials for detergents, bathing soaps, body creams, and advanced skincare formulations since 1998.",
  copyrightText: "AureliaChem Global Inc. All rights reserved.",
  certBadgeTitle: "Certified Global Merchant",
  certBadgeSubtitle: "Verified International Operations",
  certBadgeCode: "GMO-INT-1998-8492",
  certBadgeStandards: "ISO 9001:2015 • ISO 22716 GMP • REACH • TSCA",
  certBadgeIssuer: "International Chemical Trade & Merchant Accreditation Board",
  foundedYear: 1998,
  heroJson: DEFAULT_HERO,
  homeJson: DEFAULT_HOME,
  aboutJson: DEFAULT_ABOUT,
  contactJson: DEFAULT_CONTACT,
};

export const DEFAULT_CATEGORIES = [
  {
    slug: "detergents",
    name: "Detergent Chemicals",
    tagline: "High-efficiency surfactants & builders",
    description:
      "Anionic and non-ionic surfactants, chelating builders, and brightening agents engineered for liquid, powder, and pod laundry & dishwashing detergents.",
    imageUrl: "/images/cat-detergents.jpg",
    iconName: "Sparkles",
    sortOrder: 1,
  },
  {
    slug: "bathing-soap",
    name: "Bathing Soap Bases",
    tagline: "Refined soap noodles, lye & lather boosters",
    description:
      "RSPO-certified vegetable soap noodles, ultra-pure glycerin, caustic soda pearls, and gentle amphoteric surfactants for luxury toilet and antibacterial soaps.",
    imageUrl: "/images/cat-soap.jpg",
    iconName: "Droplets",
    sortOrder: 2,
  },
  {
    slug: "body-cream",
    name: "Body Cream & Lotion",
    tagline: "Silky emulsifiers, waxes & humectants",
    description:
      "Cosmetic-grade fatty alcohols, emulsifying waxes, stearic acid, and botanical esters that deliver velvety stability and long-lasting hydration.",
    imageUrl: "/images/cat-cream.jpg",
    iconName: "HeartHandshake",
    sortOrder: 3,
  },
  {
    slug: "skincare",
    name: "Skincare Actives",
    tagline: "Clinical-grade dermaceutical ingredients",
    description:
      "High-purity hyaluronic acid, niacinamide USP, provitamin B5, and soothing bio-actives formulated for serums, toners, and restorative facial care.",
    imageUrl: "/images/cat-skincare.jpg",
    iconName: "FlaskConical",
    sortOrder: 4,
  },
];

export const DEFAULT_PRODUCTS = [
  // Detergents
  {
    categorySlug: "detergents",
    name: "SLES 70% (Sodium Lauryl Ether Sulfate)",
    slug: "sles-70-surfactant",
    casNumber: "68585-34-2",
    purity: "70.0% ± 2%",
    grade: "Cosmetic & Detergent Grade",
    packaging: "170 kg HDPE Drum / 1,000 kg IBC",
    shortDesc:
      "Low-dioxane anionic surfactant providing rich, stable foam and superior grease-cutting detergency.",
    description:
      "AureliaChem SLES 70% is a biodegradable, pale-clear viscous paste derived from natural fatty alcohols. Engineered with ultra-low 1,4-dioxane content (<10 ppm), it delivers rapid dissolution, crisp rinsing, and outstanding hard-water tolerance for premium liquid detergents, dishwashing liquids, and body washes.",
    applications:
      "Liquid laundry detergent, dishwashing liquid, shampoo, hand wash, industrial degreasers",
    imageUrl: "/images/cat-detergents.jpg",
    videoUrl:
      "https://videos.pexels.com/video-files/10188154/10188154-hd_1920_1080_25fps.mp4",
    featured: true,
    sortOrder: 1,
  },
  {
    categorySlug: "detergents",
    name: "LABSA 96% (Linear Alkyl Benzene Sulphonic Acid)",
    slug: "labsa-96",
    casNumber: "27176-87-0",
    purity: "96.0% min",
    grade: "Industrial Detergent Grade",
    packaging: "215 kg Drum / ISO Tank",
    shortDesc:
      "Primary workhorse anionic surfactant with high active matter and exceptional soil-suspension power.",
    description:
      "Produced via continuous SO3 film sulfonation, our LABSA 96% offers bright low-color consistency, minimal free sulfuric acid, and rapid neutralization with sodium hydroxide or soda ash. Ideal for high-efficiency detergent powders, cakes, and concentrated liquid cleaners.",
    applications:
      "Detergent powder, laundry bars, concentrated liquid cleaners, textile scouring",
    imageUrl:
      "https://images.pexels.com/photos/8927674/pexels-photo-8927674.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    videoUrl: "",
    featured: true,
    sortOrder: 2,
  },
  {
    categorySlug: "detergents",
    name: "Dense Soda Ash (Sodium Carbonate 99.2%)",
    slug: "sodium-carbonate-dense",
    casNumber: "497-19-8",
    purity: "99.2% min",
    grade: "Technical / Detergent Grade",
    packaging: "25 kg / 50 kg PP Bag / 1 MT Jumbo",
    shortDesc:
      "Free-flowing alkaline builder that softens wash water and boosts surfactant stain-removal efficiency.",
    description:
      "High-whiteness granular sodium carbonate manufactured to strict iron and chloride limits. Acts as an essential pH buffer, alkalinity source, and water-softening builder in compact and conventional washing powders.",
    applications:
      "Laundry washing powder, automatic dishwasher tablets, effervescent bath salts",
    imageUrl:
      "https://images.pexels.com/photos/10188002/pexels-photo-10188002.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    videoUrl: "",
    featured: false,
    sortOrder: 3,
  },
  // Bathing Soap
  {
    categorySlug: "bathing-soap",
    name: "Refined Soap Noodles 80/20 (RSPO)",
    slug: "refined-soap-noodles-80-20",
    casNumber: "61789-31-9",
    purity: "78% TFM min",
    grade: "Toilet Soap Grade (RSPO MB)",
    packaging: "25 kg Kraft-PE Bag / 1 MT Tote",
    shortDesc:
      "Ultra-white 80% palm / 20% palm kernel vegetable soap noodles for creamy, long-lasting bath bars.",
    description:
      "Milled from sustainably certified RSPO feedstocks, our 80/20 soap noodles feature low free alkali, uniform moisture (13–14%), and bright ivory whiteness. They extrude smoothly with zero cracking and readily accept fragrances, botanical extracts, and moisturizing additives.",
    applications:
      "Luxury toilet soap, baby soap bars, antibacterial bathing soap, hotel amenity bars",
    imageUrl: "/images/cat-soap.jpg",
    videoUrl:
      "https://videos.pexels.com/video-files/4178366/4178366-hd_1906_1080_25fps.mp4",
    featured: true,
    sortOrder: 4,
  },
  {
    categorySlug: "bathing-soap",
    name: "Refined Vegetable Glycerin USP 99.7%",
    slug: "vegetable-glycerin-usp",
    casNumber: "56-81-5",
    purity: "99.7% min",
    grade: "USP / EP / Cosmetic Grade",
    packaging: "250 kg Drum / 1,250 kg IBC",
    shortDesc:
      "Crystal-clear, odorless plant-derived humectant imparting superior skin softness and bar clarity.",
    description:
      "Triple-distilled, palm-free and RSPO-verified options available. Our USP-grade glycerin provides exceptional moisture retention, smooth rheology, and solvent compatibility across transparent glycerin soaps, bathing gels, and skincare creams.",
    applications:
      "Transparent glycerin soap, moisturizing bath bars, shower gels, lotions, oral care",
    imageUrl:
      "https://images.pexels.com/photos/4889033/pexels-photo-4889033.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    videoUrl: "",
    featured: true,
    sortOrder: 5,
  },
  {
    categorySlug: "bathing-soap",
    name: "Cocamidopropyl Betaine (CAPB 35%)",
    slug: "cocamidopropyl-betaine-35",
    casNumber: "61789-40-0",
    purity: "35.0% Solids",
    grade: "Mild Cosmetic Grade",
    packaging: "200 kg HDPE Drum / 1,000 kg IBC",
    shortDesc:
      "Coconut-derived amphoteric co-surfactant that boosts creamy lather while reducing skin irritation.",
    description:
      "A gentle, biodegradable foam booster and viscosity builder engineered with ultra-low amidoamine and monochloroacetic acid residues. Synergizes with SLES and sulfate-free surfactants for luxurious, cushiony lather in sensitive-skin cleansing.",
    applications:
      "Liquid bathing soap, baby wash, facial cleansers, bubble bath, sulfate-free shampoo",
    imageUrl:
      "https://images.pexels.com/photos/6690844/pexels-photo-6690844.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    videoUrl: "",
    featured: false,
    sortOrder: 6,
  },
  // Body Cream
  {
    categorySlug: "body-cream",
    name: "Emulsifying Wax NF (Polawax-Type)",
    slug: "emulsifying-wax-nf",
    casNumber: "67762-27-0",
    purity: "99.5% min",
    grade: "NF / Cosmetic Grade",
    packaging: "25 kg Carton (Pastilles)",
    shortDesc:
      "Self-emulsifying non-ionic wax pastilles creating glossy, ultra-stable oil-in-water body creams.",
    description:
      "Precision-blended cetearyl alcohol and polysorbate 60 pastilles formulated for effortless melt-and-mix processing. Produces elegant, non-greasy emulsions with outstanding freeze-thaw stability across wide pH ranges and high oil loads.",
    applications:
      "Body creams, daily moisturizing lotions, hand butters, sunscreen emulsions, conditioners",
    imageUrl: "/images/cat-cream.jpg",
    videoUrl:
      "https://videos.pexels.com/video-files/4350888/4350888-hd_1920_1080_30fps.mp4",
    featured: true,
    sortOrder: 7,
  },
  {
    categorySlug: "body-cream",
    name: "Cetyl Alcohol C16 (98% Cosmetic Flakes)",
    slug: "cetyl-alcohol-c16",
    casNumber: "36653-82-4",
    purity: "98.0% min",
    grade: "Cosmetic / Pharma Grade",
    packaging: "25 kg Multi-Wall Bag",
    shortDesc:
      "Plant-derived fatty alcohol co-emulsifier delivering rich body, slip, and velvety skin after-feel.",
    description:
      "Derived from renewable vegetable oils, our high-purity C16 cetyl alcohol acts as an emollient, opacifier, and viscosity regulator. Stabilizes emulsions without heaviness and imparts a refined powdery-soft finish to premium body creams.",
    applications:
      "Rich body creams, barrier lotions, hair masks, anhydrous balms, cleansing milks",
    imageUrl:
      "https://images.pexels.com/photos/8015461/pexels-photo-8015461.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    videoUrl: "",
    featured: true,
    sortOrder: 8,
  },
  {
    categorySlug: "body-cream",
    name: "Triple-Pressed Stearic Acid 1842",
    slug: "stearic-acid-triple-pressed",
    casNumber: "57-11-4",
    purity: "99.0% min",
    grade: "Cosmetic & Soap Grade",
    packaging: "25 kg Bag / 500 kg Super Sack",
    shortDesc:
      "Snow-white beaded fatty acid imparting pearlescent structure and cushion to creams and lotions.",
    description:
      "Low-iodine, odor-neutral triple-pressed vegetable stearic acid. Provides dependable thickening, emulsion stabilization, and classic pearlescent sheen in vanishing creams, body butters, shaving foams, and hardened bath soaps.",
    applications:
      "Body butter, vanishing cream, shaving cream, lotion thickener, soap hardener",
    imageUrl:
      "https://images.pexels.com/photos/7691112/pexels-photo-7691112.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    videoUrl: "",
    featured: false,
    sortOrder: 9,
  },
  // Skincare
  {
    categorySlug: "skincare",
    name: "Sodium Hyaluronate (Multi-Weight HA)",
    slug: "sodium-hyaluronate-ha",
    casNumber: "9067-32-7",
    purity: "99.2% Assay",
    grade: "Bio-Fermented Cosmetic Grade",
    packaging: "1 kg Foil Tin / 5 kg Drum",
    shortDesc:
      "Non-animal bio-fermented hyaluronic acid powder delivering deep multi-layer dermal hydration.",
    description:
      "Manufactured via controlled microbial fermentation in our Osaka GMP cleanroom, available in ultra-low (10 kDa), medium (500 kDa), and high (1.8 MDa) molecular weights. Delivers crystal-clear aqueous solutions, instant plumping hydration, and superior barrier comfort.",
    applications:
      "Hydrating facial serums, sheet masks, eye gels, essences, luxury moisturizers",
    imageUrl: "/images/cat-skincare.jpg",
    videoUrl:
      "https://videos.pexels.com/video-files/4763619/4763619-hd_1920_1080_25fps.mp4",
    featured: true,
    sortOrder: 10,
  },
  {
    categorySlug: "skincare",
    name: "Niacinamide PC (Vitamin B3, Low-Acid)",
    slug: "niacinamide-pc-usp",
    casNumber: "98-92-0",
    purity: "99.5% min",
    grade: "USP / Personal Care Grade",
    packaging: "25 kg Fiber Drum",
    shortDesc:
      "Ultra-low nicotinic acid Vitamin B3 active for brightening, pore refinement, and barrier repair.",
    description:
      "Specially purified for leave-on skincare with residual nicotinic acid strictly below 100 ppm to prevent flushing. Clinically proven to improve skin tone uniformity, regulate sebum, strengthen ceramide synthesis, and reduce visible redness.",
    applications:
      "Brightening serums, barrier repair creams, anti-blemish toners, daily SPF moisturizers",
    imageUrl:
      "https://images.pexels.com/photos/7691164/pexels-photo-7691164.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    videoUrl: "",
    featured: true,
    sortOrder: 11,
  },
  {
    categorySlug: "skincare",
    name: "D-Panthenol 75W (Provitamin B5)",
    slug: "d-panthenol-75w",
    casNumber: "81-13-0",
    purity: "75.0% Aqueous",
    grade: "USP / EP Cosmetic Grade",
    packaging: "5 kg / 25 kg HDPE Jerrycan",
    shortDesc:
      "Soothing, water-soluble provitamin B5 supporting rapid skin conditioning and moisture retention.",
    description:
      "Easy-to-handle aqueous solution of pure D-Panthenol designed for cold-process skincare and haircare systems. Converts to pantothenic acid on the skin to calm irritation, accelerate barrier recovery, and enhance softness and elasticity.",
    applications:
      "Soothing serums, after-sun gels, baby skincare, facial mists, conditioning creams",
    imageUrl:
      "https://images.pexels.com/photos/7670737/pexels-photo-7670737.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    videoUrl: "",
    featured: false,
    sortOrder: 12,
  },
];

export const DEFAULT_VIDEOS = [
  {
    title: "Precision Laboratory Synthesis & QA",
    category: "R&D & Quality",
    description:
      "Inside our sunlit analytical laboratory where every chemical lot is titrated, verified, and certified for global export.",
    videoUrl:
      "https://videos.pexels.com/video-files/8485641/8485641-hd_1920_1080_25fps.mp4",
    posterUrl: "/images/hero-poster.jpg",
    duration: "0:12",
    featured: true,
    sortOrder: 1,
  },
  {
    title: "Surfactant & Detergent Foaming Science",
    category: "Detergents",
    description:
      "Evaluating foam stability, clarity, and rapid-rinse performance of our SLES 70% and biodegradable surfactant blends.",
    videoUrl:
      "https://videos.pexels.com/video-files/10188154/10188154-hd_1920_1080_25fps.mp4",
    posterUrl: "/images/cat-detergents.jpg",
    duration: "1:53",
    featured: false,
    sortOrder: 2,
  },
  {
    title: "Ultra-Pure Soap & Lather Micro-Testing",
    category: "Bathing Soap",
    description:
      "Backlit optical inspection of micro-bubble density and gentle surface tension for bathing soap and liquid wash bases.",
    videoUrl:
      "https://videos.pexels.com/video-files/4178366/4178366-hd_1906_1080_25fps.mp4",
    posterUrl: "/images/cat-soap.jpg",
    duration: "0:11",
    featured: false,
    sortOrder: 3,
  },
  {
    title: "Skincare Active & Serum Formulation",
    category: "Skincare",
    description:
      "Precision dosing of bio-fermented sodium hyaluronate and niacinamide into crystal-clear dermaceutical serum systems.",
    videoUrl:
      "https://videos.pexels.com/video-files/4763619/4763619-hd_1920_1080_25fps.mp4",
    posterUrl: "/images/cat-skincare.jpg",
    duration: "0:13",
    featured: false,
    sortOrder: 4,
  },
  {
    title: "Cosmetic Emulsion & Cream Texture Lab",
    category: "Body Cream",
    description:
      "Sensory and viscosity validation for velvety oil-in-water body creams and moisturizing lotions built with our waxes.",
    videoUrl:
      "https://videos.pexels.com/video-files/4350888/4350888-hd_1920_1080_30fps.mp4",
    posterUrl: "/images/cat-cream.jpg",
    duration: "0:10",
    featured: false,
    sortOrder: 5,
  },
];

export const DEFAULT_BRANCHES = [
  {
    country: "United States",
    countryCode: "US",
    city: "Houston, Texas",
    roleLabel: "Global Headquarters & Primary Plant",
    address: "4800 Bayport Innovation Pkwy, Suite 600, Houston, TX 77062, USA",
    phone: "+1 (713) 555-0194",
    email: "us-hq@aureliachem.com",
    establishedYear: 1998,
    facilitySize: "240,000 sq ft • 110K MT/yr",
    specialty:
      "Large-scale surfactant sulfonation, detergent builders, executive headquarters, and Americas export terminal.",
    imageUrl: "/images/branch-us.jpg",
    mapX: 23,
    mapY: 42,
    isHq: true,
    sortOrder: 1,
  },
  {
    country: "Canada",
    countryCode: "CA",
    city: "Toronto, Ontario",
    roleLabel: "North America Blending & Logistics Hub",
    address: "1250 Queensway Commerce Blvd, Unit 4, Toronto, ON M8Z 1S4, Canada",
    phone: "+1 (416) 555-0168",
    email: "canada@aureliachem.com",
    establishedYear: 2011,
    facilitySize: "135,000 sq ft • 45K MT/yr",
    specialty:
      "Sustainable soap noodle finishing, green-chemistry emulsifiers, body cream bases, and bonded transatlantic distribution.",
    imageUrl: "/images/branch-canada.jpg",
    mapX: 27,
    mapY: 32,
    isHq: false,
    sortOrder: 2,
  },
  {
    country: "Japan",
    countryCode: "JP",
    city: "Osaka, Kansai",
    roleLabel: "APAC R&D Center & Skincare Actives Plant",
    address: "3-7-12 Nanko-Kita, Suminoe-ku, Osaka 559-0034, Japan",
    phone: "+81 6-5550-0142",
    email: "japan@aureliachem.com",
    establishedYear: 2017,
    facilitySize: "98,000 sq ft • 30K MT/yr",
    specialty:
      "Bio-fermented hyaluronic acid, USP skincare actives, ultra-pure cosmetic cleanrooms, and Asia-Pacific client innovation lab.",
    imageUrl: "/images/branch-japan.jpg",
    mapX: 83,
    mapY: 39,
    isHq: false,
    sortOrder: 3,
  },
];

export const DEFAULT_MILESTONES = [
  {
    year: "1998",
    title: "Founded in Houston, Texas",
    description:
      "AureliaChem opens its first specialty surfactant laboratory and 18,000 sq ft blending plant serving North American detergent and soap makers.",
    sortOrder: 1,
  },
  {
    year: "2005",
    title: "ISO 9001 & Cosmetic GMP Accreditation",
    description:
      "Expanded into personal-care emulsifiers and fatty alcohols, earning ISO 9001 and GMP certifications for cosmetic-grade manufacturing.",
    sortOrder: 2,
  },
  {
    year: "2011",
    title: "Canada Branch Launch — Toronto",
    description:
      "Inaugurated our Toronto blending and bonded logistics hub to serve Canadian, northern US, and European personal-care partners.",
    sortOrder: 3,
  },
  {
    year: "2017",
    title: "Japan R&D Hub — Osaka",
    description:
      "Opened our flagship APAC dermaceutical innovation center and bio-fermentation cleanroom specializing in high-purity skincare actives.",
    sortOrder: 4,
  },
  {
    year: "2022",
    title: "Global Merchant & EcoVadis Gold Status",
    description:
      "Awarded Certified Global Merchant & Operations accreditation across 60+ trade corridors alongside EcoVadis Gold sustainability recognition.",
    sortOrder: 5,
  },
  {
    year: "Today",
    title: "185,000 MT Annual Global Capacity",
    description:
      "Serving 420+ enterprise partners across six continents with 140+ traceable chemical formulations and 24/7 digital compliance support.",
    sortOrder: 6,
  },
];

export const DEFAULT_POLICIES = [
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    summary:
      "How we collect, process, safeguard, and respect personal and corporate contact data across our global digital properties.",
    lastUpdated: "January 15, 2026",
    sortOrder: 1,
    content: `1. Scope & Commitment
AureliaChem Global ("we", "our", "us") respects the privacy of visitors, procurement officers, partners, and investors interacting with our websites and branch offices in the United States, Canada, and Japan. This policy aligns with GDPR, CCPA/CPRA, PIPEDA (Canada), and APPI (Japan).

2. Information We Collect
When you submit an enquiry, partnership request, or investment message, we collect your name, business email address, phone number, company affiliation, country, product interest, and message contents. We also collect minimal technical telemetry (browser type, IP region, and session cookies) strictly required for security and performance.

3. How We Use Information
We process submitted data solely to respond to commercial enquiries, issue technical documentation (COA/SDS), evaluate partnership and investment proposals, fulfill regulatory KYC/AML screening for cross-border trade, and improve our customer service. We never sell personal data to third-party brokers.

4. International Data Transfers & Security
Data may be securely routed to the appropriate regional branch (Houston, Toronto, or Osaka) using encrypted TLS connections, strict role-based access controls, and vetted sub-processors bound by standard contractual clauses.

5. Your Rights
You may request access, correction, portability, or deletion of your personal data at any time by contacting privacy@aureliachem.com. We respond to verified requests within 30 calendar days.`,
  },
  {
    slug: "terms-of-service",
    title: "Terms & Conditions of Sale",
    summary:
      "Standard commercial terms governing website use, quotations, bulk chemical orders, specifications, and liability.",
    lastUpdated: "January 15, 2026",
    sortOrder: 2,
    content: `1. Acceptance of Terms
By accessing this website or submitting a commercial purchase order to AureliaChem Global, you agree to be bound by these Terms & Conditions, unless superseded by a mutually executed Master Supply Agreement.

2. Product Specifications & Intended Use
All chemical raw materials are supplied for industrial, commercial, or cosmetic manufacturing use only—not for direct retail consumption. Technical specifications, CAS numbers, and purity assays are confirmed in the batch-specific Certificate of Analysis (COA) issued prior to dispatch.

3. Quotations, Pricing & Payment
Quotations are valid for 15 calendar days unless stated otherwise and are quoted under agreed Incoterms® 2020 (EXW, FOB, CIF, or DDP). Standard payment terms are established following corporate credit and merchant compliance verification.

4. Inspection & Claims
Buyers must inspect shipments upon receipt and notify AureliaChem Global in writing of any shortage, seal damage, or specification variance within 10 business days of delivery, retaining unopened reference samples for joint laboratory verification.

5. Intellectual Property & Governing Law
All formulations, trademarks, technical dossiers, and website materials remain the property of AureliaChem Global. Disputes are governed by the laws of the contracting branch jurisdiction (Texas, USA; Ontario, Canada; or Osaka, Japan).`,
  },
  {
    slug: "cookie-policy",
    title: "Cookie Policy",
    summary:
      "Details on essential cookies and browser storage used to maintain security, authentication, and site responsiveness.",
    lastUpdated: "January 15, 2026",
    sortOrder: 3,
    content: `1. What Are Cookies?
Cookies are small text files stored by your browser to enable reliable website functionality, maintain secure sessions, and remember user preferences.

2. Categories of Cookies We Use
• Strictly Necessary Cookies: Required for core routing, form protection, and authenticated administrator sessions (HttpOnly, SameSite=Lax).
• Functional Preferences: Optional storage used to remember dismissed notices or selected product catalog filters during your visit.
We do not deploy intrusive cross-site advertising trackers on our corporate portal.

3. Managing Cookies
You may clear or restrict cookies through your browser settings at any time. Disabling strictly necessary cookies may prevent access to authenticated portal features.`,
  },
  {
    slug: "quality-gmp-policy",
    title: "Quality Assurance & GMP Policy",
    summary:
      "Our ISO 9001:2015 and ISO 22716 Cosmetic GMP quality management framework, lot traceability, and testing protocols.",
    lastUpdated: "February 2, 2026",
    sortOrder: 4,
    content: `1. Quality Management System
Every AureliaChem Global manufacturing site operates under an integrated Quality Management System audited annually to ISO 9001:2015 and ISO 22716 (Cosmetic Good Manufacturing Practices).

2. Raw Material Qualification & Traceability
Incoming feedstocks are sourced exclusively from audited suppliers and verified against strict impurity, heavy-metal, and sustainability criteria (including RSPO Mass Balance for palm-derived oleochemicals). Each finished batch carries a unique lot code enabling full forward and backward traceability.

3. Analytical Release Testing
No lot is released for shipment until our in-house QA laboratories confirm compliance with assay, pH, color (APHA/Gardner), moisture, viscosity, and microbiological thresholds. Every shipment is accompanied by a signed COA and current SDS.

4. Continuous Improvement
We maintain formal CAPA (Corrective and Preventive Action), change-control notification, and customer-audit programs to ensure uninterrupted excellence for regulated brand owners.`,
  },
  {
    slug: "chemical-safety-ehs-policy",
    title: "Chemical Safety, EHS & SDS Policy",
    summary:
      "Environmental, Health & Safety standards, GHS hazard communication, responsible handling, and sustainability targets.",
    lastUpdated: "February 2, 2026",
    sortOrder: 5,
    content: `1. Health, Safety & Environment First
We safeguard our workforce, partner communities, and the environment through zero-harm engineering controls, automated closed-loop transfer systems, and continuous EHS training across all three facilities.

2. GHS Labeling & Safety Data Sheets
All drums, IBC totes, bags, and ISO tanks carry compliant Globally Harmonized System (GHS) hazard labeling. Up-to-date 16-section Safety Data Sheets (SDS) are supplied in the destination country's official language prior to dispatch.

3. Regulatory Compliance
Our portfolio is maintained in active compliance with US TSCA & OSHA HazCom, Canada DSL/WHMIS, Japan CSCL/ISHA, and EU REACH/CLP requirements for exported materials.

4. Environmental Stewardship
We prioritize readily biodegradable surfactants, low-dioxane sulfonation, solvent-free synthesis, closed-loop cooling water recycling, and measurable year-over-year reductions in Scope 1 and Scope 2 carbon intensity.`,
  },
  {
    slug: "global-merchant-compliance-policy",
    title: "Global Trade & Merchant Compliance Policy",
    summary:
      "Accredited global merchant governance covering AML/KYC, sanctions screening, anti-bribery, and ethical sourcing.",
    lastUpdated: "February 20, 2026",
    sortOrder: 6,
    content: `1. Certified Global Merchant Standing
AureliaChem Global holds active accreditation (Certificate ID: GMO-INT-1998-8492) authorizing cross-border bulk chemical merchant operations, international letters of credit, and regulated multi-jurisdictional trade.

2. Sanctions, Export Controls & Dual-Use Screening
All counterparties, end-use declarations, and shipping routes are screened against applicable US OFAC, UN, Canadian, Japanese, and EU export-control and sanctions lists. We do not supply restricted precursors without verified government licensing.

3. Anti-Bribery & Anti-Corruption
We enforce a strict zero-tolerance policy against bribery, facilitation payments, and improper inducements in full compliance with the US FCPA, Canada CFPOA, and Japan Unfair Competition Prevention Act.

4. Ethical Supply Chain & Human Rights
Suppliers must adhere to our Supplier Code of Conduct prohibiting forced labor, child labor, unsafe working conditions, and illegal deforestation.`,
  },
  {
    slug: "shipping-returns-policy",
    title: "Shipping, Logistics & Bulk Supply Policy",
    summary:
      "Global freight options, dangerous-goods packaging, lead times, sample requests, and return/replacement procedures.",
    lastUpdated: "January 28, 2026",
    sortOrder: 7,
    content: `1. Packaging & UN Certification
Products ship in UN-certified HDPE drums, steel drums, 1,000 L IBC totes, multi-wall moisture-barrier bags, or dedicated food/cosmetic-grade ISO tank containers with tamper-evident seals.

2. Dispatch & Lead Times
In-stock catalog items typically dispatch within 3–5 business days from the nearest hub (Houston, Toronto, or Osaka). Custom blends and made-to-order skincare actives ship within 2–4 weeks of order confirmation.

3. International Freight & Documentation
Our export desk coordinates ocean (FCL/LCL), air freight, and bonded road/rail transport, providing Commercial Invoice, Packing List, Bill of Lading, Certificate of Origin, COA, SDS, and DG declarations where applicable.

4. Returns & Non-Conformance
Due to chemical integrity and regulatory rules, opened containers cannot be returned. If an unopened batch is verified as out-of-specification or damaged in transit under our Incoterm responsibility, we promptly arrange replacement, credit, or compliant disposal at our expense.`,
  },
];
