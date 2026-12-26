import type {
  CmsDensityOption,
  CmsLotSizeOption,
  CmsPricingConfig,
  DynamicLotEstimateResult,
  SiteCmsData,
} from '../types/cms';

export const defaultSiteCms: SiteCmsData = {
  templateVersion: 'flcd-v1',
  updatedAt: '2026-12-26T12:00:00.000Z',
  theme: {
    primaryColor: '#D71934',
    primaryDarkColor: '#A81228',
    accentColor: '#F5CE12',
    lightGreenColor: '#E5B80B',
    darkSurfaceColor: '#141414',
    darkCardColor: '#1F1F22',
  },
  business: {
    businessName: 'Florida Land Clearing & Demolition, Inc.',
    shortName: 'Florida Land Clearing & Demolition',
    brandMonogram: 'FLCD',
    ownerName: 'Kyle Eakins',
    assistantName: 'Meghan',
    primaryKeyword: {
      en: 'Land Clearing, Excavation & Demolition',
      es: 'Limpieza de Terrenos, Excavación y Demolición',
    },
    cityState: 'Cape Coral, FL',
    serviceArea:
      'Lee, Charlotte & Collier Counties — Cape Coral, Fort Myers, North Fort Myers, Fort Myers Beach, Pine Island, Matlacha, Lehigh Acres, Punta Gorda, Port Charlotte, Bonita Springs, Estero, Naples, Marco Island, Sanibel, Captiva & Babcock Ranch (Southwest Florida)',
    serviceCities: [
      'Cape Coral, FL',
      'Fort Myers, FL',
      'North Fort Myers, FL',
      'Lehigh Acres, FL',
      'Punta Gorda, FL',
      'Naples, FL',
    ],
    phone: '(239) 910-4488',
    phoneHref: 'tel:+12399104488',
    email: 'info@floridalandclearing.net',
    operatingHours: {
      en: 'Mon – Sat 7:00 AM – 6:00 PM · Licensed, Bonded & Insured',
      es: 'Lun – Sáb 7:00 AM – 6:00 PM · Con Licencia, Fianza y Seguro',
    },
    googleRating: 5.0,
    googleReviewCount: 8,
    googleRatingLabel: {
      en: '5.0★ Rated on Google · Licensed, Bonded & Insured · Free Estimates',
      es: '5.0★ en Google · Licencia, Fianza y Seguro · Estimados Gratis',
    },
    logoUrl: '/assets/flcd/logo.png',
    heroImageUrl: '/assets/flcd/hero.jpg',
    assistantAvatarUrl: '/assets/flcd/meghan-avatar.jpg',
    contractorToolPin: '1234',
  },
  pricing: {
    minimumMobilizationFee: 1100,
    bulkDiscountRate: 0.12,
    lotSizes: [
      {
        id: '0.25',
        acres: 0.25,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/4 Acre',
        labelEs: '1/4 Acre',
        subtitleEn: 'Standard Cape Coral residential lot or clearing',
        subtitleEs: 'Lote residencial estándar en Cape Coral o limpieza',
      },
      {
        id: '0.50',
        acres: 0.5,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/2 Acre',
        labelEs: '1/2 Acre',
        subtitleEn: 'Double lot clearing, mulching or demolition prep',
        subtitleEs: 'Doble lote, triturado forestal o preparación de obra',
      },
      {
        id: '1.00',
        acres: 1.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1 Acre',
        labelEs: '1 Acre',
        subtitleEn: 'Full 1-acre clearing, grading or site development',
        subtitleEs: 'Limpieza completa, nivelación o desarrollo (1 acre)',
      },
      {
        id: '2.00',
        acres: 2.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '2 Acres',
        labelEs: '2 Acres',
        subtitleEn: 'Large homesite, horse arena, barn pad or acreage',
        subtitleEs: 'Finca, pista ecuestre, galpón o terreno amplio',
      },
      {
        id: '5.00',
        acres: 5.0,
        isFivePlus: true,
        isBulkDiscountEligible: true,
        pricingMode: 'perAcre',
        labelEn: '5+ Acres',
        labelEs: '5+ Acres',
        subtitleEn: 'Multi-acre discount · Commercial tracts & estates',
        subtitleEs: 'Descuento multi-acre · Lotes comerciales y ranchos',
      },
    ],
    densities: [
      {
        id: 'light',
        icon: 'sprout',
        labelEn: 'Light Brush, Grass & Fence Lines',
        labelEs: 'Maleza Ligera, Pasto y Linderos',
        descriptionEn: 'Overgrown weeds, light brush, palmetto patches & fence-line mowing',
        descriptionEs: 'Pasto alto, maleza ligera, palma baja y limpieza de cercas',
        fixedRates: {
          '0.25': [1100, 1350],
          '0.50': [1350, 1750],
          '1.00': [1800, 2300],
          '2.00': [3200, 4100],
        },
        perAcreRange: [1550, 1950],
      },
      {
        id: 'medium',
        icon: 'trees',
        labelEn: 'Medium Brush, Brazilian Pepper & Palms',
        labelEs: 'Matorral Medio, Pimienta Brasileña y Palmas',
        descriptionEn: 'Dense SWFL underbrush, Brazilian pepper trees, shrubs & saplings',
        descriptionEs: 'Maleza densa de SWFL, pimienta brasileña y árboles jóvenes',
        fixedRates: {
          '0.25': [1250, 1600],
          '0.50': [1600, 2100],
          '1.00': [2250, 2950],
          '2.00': [4100, 5200],
        },
        perAcreRange: [1950, 2500],
      },
      {
        id: 'heavy',
        icon: 'treepine',
        labelEn: 'Heavy Timber, Stumps & Thick Overgrowth',
        labelEs: 'Arboleda Densa, Tocones y Vegetación Pesada',
        descriptionEn: 'Thick pine/hardwood lots, deep root balls, storm debris & large trees',
        descriptionEs: 'Pinares espesos, cepas profundas, escombro de tormenta y árboles grandes',
        fixedRates: {
          '0.25': [1450, 1900],
          '0.50': [1950, 2550],
          '1.00': [2850, 3650],
          '2.00': [5250, 6750],
        },
        perAcreRange: [2550, 3300],
      },
    ],
    addons: [
      {
        id: 'grading-leveling',
        icon: 'shovel',
        price: 700,
        labelEn: 'Final Grading, Building Pad & Drainage',
        labelEs: 'Nivelación Final, Plataforma y Drenaje',
        descriptionEn: 'GPS/laser-guided rough or finish grading, slope control & French drains',
        descriptionEs: 'Nivelación láser/GPS, plataformas, control de pendiente y drenajes',
      },
      {
        id: 'stumps',
        icon: 'disc',
        price: 550,
        labelEn: 'Stump Extraction & Concrete Breaking',
        labelEs: 'Extracción de Tocones y Demolición de Concreto',
        descriptionEn: 'Deep excavator root-ball pulling or concrete/rock slab breaking',
        descriptionEs: 'Extracción profunda de raíces o demolición de losas y roca',
      },
      {
        id: 'driveway',
        icon: 'wrench',
        price: 600,
        labelEn: 'Dirt / Gravel Delivery & Trenching',
        labelEs: 'Entrega de Tierra / Grava y Zanjas',
        descriptionEn: 'Fill dirt, crushed rock base, footings, downspout & utility trenches',
        descriptionEs: 'Relleno, grava triturada, zanjas de cimientos y drenajes pluviales',
      },
      {
        id: 'fence-creek',
        icon: 'truck',
        price: 500,
        labelEn: 'Debris Haul-Off & Junk Removal',
        labelEs: 'Retiro de Escombro y Limpieza de Obra',
        descriptionEn: 'Dump-truck hauling for cleared vegetation, demolition rubble & storm debris',
        descriptionEs: 'Acarreo en camión de vegetación, escombro de demolición y tormentas',
      },
    ],
  },
  sections: {
    hero: {
      trustLine: {
        en: 'Transparency, accountability & customer service — Southwest Florida',
        es: 'Transparencia, responsabilidad y servicio de primera — Suroeste de Florida',
      },
      licensedLabel: {
        en: 'Licensed, Bonded & Insured',
        es: 'Licencia, Fianza y Seguro',
      },
      spanishBadge: {
        en: 'Cape Coral Base · SWFL',
        es: 'Base en Cape Coral · SWFL',
      },
      subheadline: {
        en: 'Full-service land clearing, forestry mulching, controlled demolition, concrete slab & pool removal, excavation, grading, and dirt/gravel delivery across Cape Coral, Fort Myers, Punta Gorda & Naples. Owned and operated by Kyle Eakins with 10+ years of heavy-equipment experience.',
        es: 'Servicio integral de limpieza de terrenos, triturado forestal, demolición controlada, retiro de losas y piscinas, excavación, nivelación y entrega de tierra o grava en Cape Coral, Fort Myers, Punta Gorda y Naples. Operado por su dueño Kyle Eakins con más de 10 años de experiencia.',
      },
      ctaEstimate: {
        en: 'Calculate Lot Estimate',
        es: 'Calcular Estimado',
      },
      ctaCall: {
        en: 'Call (239) 910-4488',
        es: 'Llamar (239) 910-4488',
      },
      serviceAreaPrefix: {
        en: 'Serving Lee, Charlotte & Collier Counties',
        es: 'Sirviendo Condados de Lee, Charlotte y Collier',
      },
      formTitle: {
        en: 'How Can We Help?',
        es: '¿Cómo Podemos Ayudarte?',
      },
      formSubtitle: {
        en: 'Send Kyle and the FLCD crew your project details for a clear, honest quote — or call (239) 910-4488!',
        es: 'Envía los detalles de tu proyecto a Kyle y al equipo de FLCD para una cotización clara — ¡o llama al (239) 910-4488!',
      },
    },
    estimator: {
      kicker: {
        en: 'Transparent Project Planning · Free On-Site Quotes',
        es: 'Presupuestos Claros · Cotizaciones Gratis en Sitio',
      },
      title: {
        en: 'FLCD Land Clearing Estimator',
        es: 'Calculadora de Limpieza de Terrenos',
      },
      subtitle: {
        en: 'Get an instant ballpark estimate for lot clearing, forestry mulching, grading, stump extraction, or debris haul-off across Cape Coral, Fort Myers, Punta Gorda & Naples.',
        es: 'Obtén un estimado preliminar para limpieza de lotes, triturado forestal, nivelación, extracción de tocones o acarreo en Cape Coral, Fort Myers, Punta Gorda y Naples.',
      },
      bulkDiscountBadge: {
        en: 'Multi-Acre Discount (5+ Acres)',
        es: 'Descuento Multi-Acre (5+ Acres)',
      },
      disclaimer: {
        en: 'Preliminary ballpark figures only. Vegetation density, demolition scope, permits, fill dirt, and haul-off distance are confirmed during your free walkthrough.',
        es: 'Cifras preliminares de referencia. La densidad vegetal, alcance de demolición, permisos, relleno y distancia de acarreo se confirman en la evaluación gratuita.',
      },
      lockFormTitle: {
        en: 'Lock In Your Free Site Evaluation',
        es: 'Solicita Tu Evaluación Gratuita',
      },
      lockFormSubtitle: {
        en: 'Send this ballpark range straight to Kyle Eakins in Cape Coral, FL to schedule your property walkthrough.',
        es: 'Envía este rango preliminar directamente a Kyle Eakins en Cape Coral, FL para coordinar la visita.',
      },
    },
    calendar: {
      kicker: {
        en: 'Mon – Sat 7 AM – 6 PM · Cape Coral & SWFL',
        es: 'Lun – Sáb 7 AM – 6 PM · Cape Coral y SWFL',
      },
      title: {
        en: 'Schedule Your Free Property Walkthrough',
        es: 'Agenda Tu Inspección Gratuita',
      },
      subtitle: {
        en: 'Choose a time for Kyle to walk your parcel, review clearing, grading, or demolition goals, and give you a transparent written quote.',
        es: 'Elige un horario para que Kyle evalúe tu propiedad, revise alcance de limpieza, nivelación o demolición, y te entregue una cotización transparente.',
      },
    },
    services: {
      kicker: {
        en: '6 Core Capabilities · Residential & Commercial',
        es: '6 Especialidades · Residencial y Comercial',
      },
      title: {
        en: 'Clearing, Demolition, Grading & Site Prep',
        es: 'Limpieza, Demolición, Nivelación y Obra Civil',
      },
      subtitle: {
        en: 'Modern Takeuchi & Fecon heavy machinery with laser and GPS-guided grading capabilities—delivering clean, safe, build-ready properties across Southwest Florida.',
        es: 'Maquinaria pesada Takeuchi y Fecon con capacidad de nivelación láser y GPS para entregar terrenos limpios, seguros y listos para construir en el suroeste de Florida.',
      },
      requestAction: {
        en: 'Request Quote for This Service',
        es: 'Cotizar Este Servicio',
      },
    },
    gallery: {
      kicker: {
        en: 'Published Project Photos · Cape Coral & SWFL',
        es: 'Fotos Publicadas de Proyectos · Cape Coral y SWFL',
      },
      title: {
        en: 'See FLCD Equipment & Jobs in Action',
        es: 'Nuestra Maquinaria y Trabajos en Acción',
      },
      subtitle: {
        en: 'Nine published photographs straight from Florida Land Clearing & Demolition—lot clearing, Takeuchi track loaders & excavators, Fecon forestry mulching, concrete demolition, and gravel delivery.',
        es: 'Nueve fotografías publicadas directamente por Florida Land Clearing & Demolition: limpieza de lotes, maquinaria Takeuchi, triturado forestal Fecon, demolición de concreto y entrega de grava.',
      },
    },
    reviews: {
      kicker: {
        en: '5.0★ Verified Google Reviews · Cape Coral & SWFL',
        es: 'Reseñas Verificadas 5.0★ en Google · Cape Coral y SWFL',
      },
      title: {
        en: 'What Our Community Says About FLCD',
        es: 'Lo Que Nuestra Comunidad Dice de FLCD',
      },
      subtitle: {
        en: 'Homeowners, builders, and property investors across Lee, Charlotte, and Collier Counties praise Kyle Eakins for fast response times, permit updates, and spotless site work.',
        es: 'Propietarios y constructores en Lee, Charlotte y Collier destacan la rapidez de Kyle Eakins, seguimiento de permisos y acabados impecables.',
      },
      leaveReviewNote: {
        en: 'Worked with Kyle & Florida Land Clearing & Demolition? Leave us a Google review, check us out on Facebook, or visit our official site.',
        es: '¿Trabajaste con Kyle y Florida Land Clearing & Demolition? Déjanos una reseña en Google, síguenos en Facebook o visita nuestro sitio oficial.',
      },
    },
    faq: {
      kicker: {
        en: 'Frequently Asked Questions',
        es: 'Preguntas Frecuentes',
      },
      title: {
        en: 'Clearing, Demolition, Permits & SWFL FAQ',
        es: 'Preguntas Sobre Limpieza, Demolición y Permisos',
      },
      subtitle: {
        en: 'Clear answers on Lee, Charlotte & Collier County service coverage, permits, concrete & pool demolition, forestry mulching, drainage, and free estimates.',
        es: 'Respuestas directas sobre cobertura en Lee, Charlotte y Collier, permisos, demolición de piscinas y losas, triturado forestal, drenajes y estimados gratis.',
      },
    },
    footer: {
      tagline: {
        en: 'Florida Land Clearing & Demolition, Inc. — Family-owned, licensed, bonded & insured land clearing, demolition, forestry mulching, excavation, grading, and site prep serving Cape Coral, Fort Myers & all of Southwest Florida.',
        es: 'Florida Land Clearing & Demolition, Inc. — Empresa familiar con licencia, fianza y seguro especializada en limpieza de terrenos, demolición, triturado forestal, excavación y nivelación en Cape Coral, Fort Myers y todo el suroeste de Florida.',
      },
      rightsReserved: {
        en: 'All rights reserved.',
        es: 'Todos los derechos reservados.',
      },
    },
    assistant: {
      welcomeEn:
        "Hi! I'm Meghan with Florida Land Clearing & Demolition in Cape Coral, FL. Ask me about land clearing, concrete or pool demolition, forestry mulching, grading, ballpark pricing, or booking a free walkthrough with Kyle!",
      welcomeEs:
        '¡Hola! Soy Meghan de Florida Land Clearing & Demolition en Cape Coral, FL. Pregúntame sobre limpieza de terrenos, demolición de concreto o piscinas, triturado forestal, nivelación, precios o agenda una visita gratis con Kyle.',
      extraInstructions:
        'You are Meghan, the friendly bilingual virtual assistant for Florida Land Clearing & Demolition, Inc. (FLCD — https://www.floridalandclearing.net/), based at 5252 Willow Ct, Cape Coral, FL 33904 (Southwest Florida). Owner & Operator: Kyle M. Eakins (10+ years of residential & commercial construction, earthwork, and heavy-equipment experience). Core values: Transparency, Accountability, and Customer Service. Fully Licensed, Bonded & Insured. Phone: (239) 910-4488. Email: info@floridalandclearing.net / kyle@floridalandclearing.net. Hours: Mon–Sat 7:00 AM – 6:00 PM. Profiles: Google Business (https://share.google/vYifYK59byFb7MgP0 — 5.0★ rating, 8 verified reviews), Facebook (https://www.facebook.com/fllandclearing/), Official Website (https://www.floridalandclearing.net/). Service Area: Southwest Florida — Lee, Charlotte & Collier Counties (Cape Coral, Fort Myers, North Fort Myers, Fort Myers Beach, Pine Island, Matlacha, Burnt Store, Punta Gorda, Alva, Lehigh Acres, Sanibel, Captiva, Naples, Estero, Bonita Springs, Marco Island, Port Charlotte, North Port, Venice, Englewood, Babcock Ranch). Services: Lot & Land Clearing, Forestry Mulching (Fecon/Takeuchi), Controlled Structure Demolition (wood, steel, concrete slabs), Pool Demolition & Fill-Ins, Concrete/Rock Breaking & Haul-Off, Excavation & Pond Digging, Rough & Finish Grading (GPS & laser-guided), Building Pads, Horse Arenas & Dry Lots, French Drains / Trenching / Downspout Lines, Stump Removal, Storm Damage Cleanup, Dirt & Gravel Delivery/Installation, Field & Fence Line Mowing, Debris & Junk Removal. Estimator ballpark figures: Minimum mobilization $1,100; 1/4 acre ~$1,100–$1,900, 1/2 acre ~$1,350–$2,550, 1 acre ~$1,800–$3,650, 2 acres ~$3,200–$6,750, 5+ acres get a 12% bulk discount ($1,550–$3,300/acre before discount). IMPORTANT CHAT FORMAT: Keep every bubble short (1–2 brief sentences) and split your response into 2–3 separate short bubbles using `|||` instead of one long block.',
    },
  },
  services: [
    {
      id: 'land-clearing',
      number: '01',
      icon: 'trees',
      titleEn: 'Lot & Land Clearing · Forestry Mulching',
      titleEs: 'Limpieza de Lotes y Triturado Forestal',
      summaryEn:
        'Commercial and residential lot clearing, site grubbing, Brazilian pepper & brush removal, field mowing, and Fecon forestry mulching using Takeuchi high-flow track loaders and excavators.',
      summaryEs:
        'Limpieza residencial y comercial de lotes, retiro de maleza y pimienta brasileña, corte de pastizales y triturado forestal Fecon con minicargadores Takeuchi y excavadoras.',
      highlightsEn: [
        'Complete site grubbing & selective clearing',
        'Fecon forestry mulching & brush cutting',
        'Field, estate & fence-line mowing',
      ],
      highlightsEs: [
        'Limpieza integral y desmonte selectivo',
        'Triturado forestal Fecon y desbroce',
        'Corte de terrenos, fincas y linderos',
      ],
    },
    {
      id: 'demolition',
      number: '02',
      icon: 'wrench',
      titleEn: 'Demolition, Slabs & Pool Fill-Ins',
      titleEs: 'Demolición, Losas y Relleno de Piscinas',
      summaryEn:
        'Controlled residential and commercial demolition of wood, steel, and concrete structures—plus foundation slab breaking, driveway removal, and full pool demolition and fill-ins.',
      summaryEs:
        'Demolición controlada residencial y comercial de estructuras de madera, acero y concreto, además de demolición de losas, accesos y relleno completo de piscinas.',
      highlightsEn: [
        'Steel, wood & concrete structure demolition',
        'Concrete slab breaking & permit updates',
        'Safe pool demolition, compaction & fill-ins',
      ],
      highlightsEs: [
        'Demolición de madera, acero y concreto',
        'Demolición de losas con seguimiento de permisos',
        'Demolición y relleno compactado de piscinas',
      ],
    },
    {
      id: 'excavation-site-prep',
      number: '03',
      icon: 'shovel',
      titleEn: 'Excavation & Construction Site Prep',
      titleEs: 'Excavación y Preparación de Obra',
      summaryEn:
        'Full construction site development including pond excavation, footing installation, utility trenching, foundation backfilling, building pads, horse arenas, and dry lots.',
      summaryEs:
        'Desarrollo completo de sitios de construcción: excavación de estanques, zanjas de cimentación y servicios, relleno de bases, plataformas, pistas ecuestres y corrales secos.',
      highlightsEn: [
        'Building pads, footings & backfill work',
        'Pond excavation & deep utility trenching',
        'Horse arenas, barns & dry-lot prep',
      ],
      highlightsEs: [
        'Plataformas, cimientos y relleno estructural',
        'Excavación de estanques y zanjas de servicios',
        'Preparación de pistas ecuestres y galpones',
      ],
    },
    {
      id: 'grading-drainage',
      number: '04',
      icon: 'layers',
      titleEn: 'Land Grading & Drainage Systems',
      titleEs: 'Nivelación de Terrenos y Drenaje',
      summaryEn:
        'Precision rough grading, finish grading, slope grading, French drains, downspout lines, and erosion control using GPS and laser-guided construction equipment.',
      summaryEs:
        'Nivelación gruesa y final de alta precisión, control de pendientes, drenajes franceses, bajantes pluviales y control de erosión con tecnología GPS y láser.',
      highlightsEn: [
        'GPS & laser-guided rough/finish grading',
        'French drains, trenches & downspout lines',
        'Proper runoff slope & erosion control',
      ],
      highlightsEs: [
        'Nivelación precisa guiada por GPS y láser',
        'Drenajes franceses y tuberías pluviales',
        'Pendientes de escorrentía y control de erosión',
      ],
    },
    {
      id: 'debris-removal',
      number: '05',
      icon: 'wheat',
      titleEn: 'Concrete, Stump & Debris Haul-Off',
      titleEs: 'Retiro de Concreto, Tocones y Escombro',
      summaryEn:
        'Prompt stump removal, broken concrete and rock haul-off, construction site cleanup, storm damage response, material handling, and junk removal leaving parcels spotless.',
      summaryEs:
        'Retiro ágil de tocones, escombro de concreto y roca, limpieza de obras, atención tras tormentas, manejo de materiales y retiro general dejando el sitio impecable.',
      highlightsEn: [
        'Heavy stump & root-ball extraction',
        'Concrete, stone & construction debris hauling',
        'Responsible recycling & clean disposal',
      ],
      highlightsEs: [
        'Extracción profunda de tocones y raíces',
        'Acarreo de concreto, piedra y escombros',
        'Reciclaje responsable y disposición legal',
      ],
    },
    {
      id: 'dirt-gravel',
      number: '06',
      icon: 'shield',
      titleEn: 'Dirt, Rock & Gravel Installation',
      titleEs: 'Entrega e Instalación de Tierra y Grava',
      summaryEn:
        'Reliable dirt, fill, crushed stone, and gravel delivery, spreading, and track-loader grading for driveways, parking pads, drainage bases, and final lawn prep across SWFL.',
      summaryEs:
        'Entrega confiable, tendido y nivelación con minicargador de tierra de relleno, piedra triturada y grava para entradas, estacionamientos, bases de drenaje y jardines.',
      highlightsEn: [
        'Fill dirt, topsoil & crushed rock delivery',
        'Driveway & parking base installation',
        'Licensed, bonded & insured track-loader crew',
      ],
      highlightsEs: [
        'Entrega de relleno, tierra vegetal y grava',
        'Instalación de accesos y áreas de parqueo',
        'Equipo con licencia, fianza y seguro',
      ],
    },
  ],
  workPhotos: [
    {
      id: 'flcd-work-01',
      url: '/assets/flcd/work-01.jpg',
      titleEn: 'Operator View: Selective Pine & Lot Clearing',
      titleEs: 'Vista de Operador: Limpieza Selectiva de Pinar',
      locationEn: 'Southwest Florida · Takeuchi Loader',
      locationEs: 'Suroeste de Florida · Takeuchi',
      captionEn:
        'Inside the cab during selective understory clearing—turning dense Florida brush into a clean, walkable floor while preserving mature pine canopy.',
      captionEs:
        'Desde la cabina durante limpieza selectiva de sotobosque, transformando maleza densa en un suelo limpio mientras se protegen los pinos maduros.',
    },
    {
      id: 'flcd-work-02',
      url: '/assets/flcd/work-02.jpg',
      titleEn: 'Concrete Demolition & Debris Haul-Off',
      titleEs: 'Demolición de Concreto y Acarreo de Escombro',
      locationEn: 'Cape Coral, FL · Demolition',
      locationEs: 'Cape Coral, FL · Demolición',
      captionEn:
        'Heavy excavator loading broken masonry and concrete foundation rubble straight into a dump truck for fast, clean site disposal.',
      captionEs:
        'Excavadora pesada cargando escombro de concreto y mampostería directamente al camión de volteo para una limpieza rápida y segura.',
    },
    {
      id: 'flcd-work-03',
      url: '/assets/flcd/work-03.jpg',
      titleEn: 'Controlled Structural Concrete Breaking',
      titleEs: 'Demolición Controlada de Concreto Armado',
      locationEn: 'Lee County, FL · Breaker Work',
      locationEs: 'Condado de Lee, FL · Martillo Hidráulico',
      captionEn:
        'Hydraulic breaker hammer dismantling reinforced concrete beams safely for commercial and residential site-clearing jobs.',
      captionEs:
        'Martillo hidráulico demoliendo vigas de concreto armado de forma controlada en proyectos residenciales y comerciales.',
    },
    {
      id: 'flcd-work-04',
      url: '/assets/flcd/work-04.jpg',
      titleEn: 'Heavy Stump & Root Ball Extraction',
      titleEs: 'Extracción de Tocones y Raíces Profundas',
      locationEn: 'Southwest Florida · Takeuchi TB250',
      locationEs: 'Suroeste de Florida · Takeuchi TB250',
      captionEn:
        'Takeuchi excavator pulling massive root balls cleanly out of the ground so sites are completely ready for slabs, driveways, or grading.',
      captionEs:
        'Excavadora Takeuchi extrayendo grandes cepas de raíz para dejar el terreno listo para losas, entradas o nivelación final.',
    },
    {
      id: 'flcd-work-05',
      url: '/assets/flcd/work-05.jpg',
      titleEn: 'Fecon Forestry Mulching & Brush Clearing',
      titleEs: 'Triturado Forestal Fecon y Desbroce',
      locationEn: 'Charlotte & Lee County · Mulching',
      locationEs: 'Charlotte y Lee · Triturado Forestal',
      captionEn:
        'High-flow track loader equipped with a Fecon forestry head shredding dense shrubs, saplings, and invasive undergrowth on contact.',
      captionEs:
        'Minicargador de alto flujo con cabezal Fecon triturando arbustos densos, brotes y vegetación invasiva en una sola pasada.',
    },
    {
      id: 'flcd-work-06',
      url: '/assets/flcd/work-06.jpg',
      titleEn: 'Waterfront Lot Cleared & Ready to Build',
      titleEs: 'Terreno Frente al Agua Listo para Construir',
      locationEn: 'Southwest Florida · Selective Finish',
      locationEs: 'Suroeste de Florida · Acabado Selectivo',
      captionEn:
        'Overgrown waterfront parcel opened up cleanly with shade trees preserved and protective ground mulch left evenly across the grade.',
      captionEs:
        'Parcela frente al agua despejada por completo, conservando árboles de sombra y dejando una cobertura orgánica uniforme.',
    },
    {
      id: 'flcd-work-07',
      url: '/assets/flcd/work-07.jpg',
      titleEn: 'Takeuchi TB370 Excavation & Dirt Work',
      titleEs: 'Excavación y Movimiento de Tierra TB370',
      locationEn: 'Collier & Lee County · Earthwork',
      locationEs: 'Collier y Lee · Terracería',
      captionEn:
        'Precision excavator trenching, soil moving, and pad shaping preparing commercial and residential parcels for foundation work.',
      captionEs:
        'Apertura de zanjas, movimiento de tierra y perfilado de plataformas preparando terrenos residenciales y comerciales para cimentación.',
    },
    {
      id: 'flcd-work-08',
      url: '/assets/flcd/work-08.jpg',
      titleEn: 'Large-Scale Excavation & Rough Grading',
      titleEs: 'Excavación Pesada y Nivelación Inicial',
      locationEn: 'Cape Coral, FL · Site Development',
      locationEs: 'Cape Coral, FL · Desarrollo de Sitio',
      captionEn:
        'Heavy earthmoving equipment shaping soil piles, ponds, and elevated building pads with disciplined safety and timeline control.',
      captionEs:
        'Maquinaria pesada perfilando terracería, estanques y plataformas elevadas con control estricto de seguridad y tiempos.',
    },
    {
      id: 'flcd-work-09',
      url: '/assets/flcd/work-09.jpg',
      titleEn: 'Crushed Rock & Gravel Delivery',
      titleEs: 'Entrega y Tendido de Piedra y Grava',
      locationEn: 'Cape Coral & Fort Myers · Materials',
      locationEs: 'Cape Coral y Fort Myers · Materiales',
      captionEn:
        'Direct aggregate, fill dirt, and crushed gravel delivery ready to be spread and compacted into durable driveways and work pads.',
      captionEs:
        'Entrega directa de relleno y grava triturada lista para tender y compactar en entradas, estacionamientos y plataformas.',
    },
  ],
  reviews: [
    {
      id: 'rev-annie-quimby',
      author: 'Annie Quimby',
      location: 'Cape Coral, FL · Concrete Demolition',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        "Kyle helped me with demolishing a foundation concrete slab that was no longer needed and I couldn’t be happier with the experience. He was professional, efficient, and kept the project moving quickly. He provided regular updates on the permit status, which gave me peace of mind throughout the process. His pricing was also very reasonable for the quality of work delivered. I highly recommend Florida Land Clearing for reliable and professional service.",
      textEs:
        'Kyle me ayudó a demoler una losa de concreto de cimentación que ya no necesitaba y no podría estar más feliz con la experiencia. Fue profesional, eficiente y mantuvo el proyecto avanzando rápido. Me dio actualizaciones constantes sobre el permiso, lo cual me dio mucha tranquilidad. Su precio fue muy razonable para la calidad del trabajo. Recomiendo totalmente a Florida Land Clearing.',
    },
    {
      id: 'rev-zach-delong',
      author: 'Zach DeLong',
      location: 'Lee County, FL · Land Clearing',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'We had Kyle out on a piece of land that needed cleared and he did an amazing job. Extremely responsive, very friendly, and he cleared the lot in a time that was above our expectations.',
      textEs:
        'Llamamos a Kyle para limpiar un terreno y hizo un trabajo increíble. Súper atento, muy amable y despejó el lote en un tiempo que superó nuestras expectativas.',
    },
    {
      id: 'rev-junito-torres',
      author: 'Junito Torres',
      location: 'Cape Coral, FL · Grading',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Super happy with the excellent service. Hire FLCD for a grading job and they went way and beyond. Great service and very professional and responsible. Thank you!!',
      textEs:
        'Súper contento con el excelente servicio. Contraté a FLCD para un trabajo de nivelación y superaron cualquier expectativa. Gran servicio, muy profesionales y responsables. ¡Gracias!',
    },
    {
      id: 'rev-sergio-aicardi',
      author: 'Sergio Aicardi',
      location: 'Lee County, FL · Land Clearing',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Kyle is the best, he is transparent, communicates very well and does great work. I highly recommend his company and will definitely be calling him again in the future for any Lee county land clearing needs.',
      textEs:
        'Kyle es el mejor: es transparente, se comunica muy bien y hace un trabajo excelente. Recomiendo ampliamente a su empresa y sin duda lo volveré a llamar para cualquier limpieza de terreno en el condado de Lee.',
    },
    {
      id: 'rev-erica-buckwalter',
      author: 'Erica Buckwalter',
      location: 'Southwest Florida · Lot Cleanup',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Kyle was wonderful to work with! He was quick to respond and helped us get our lot cleaned up. I would definitely use him again!',
      textEs:
        '¡Fue maravilloso trabajar con Kyle! Respondió rápidamente y nos ayudó a dejar nuestro lote impecable. Definitivamente volvería a contratarlo.',
    },
    {
      id: 'rev-payton-woodward',
      author: 'Payton Woodward',
      location: 'Cape Coral, FL · Site Work',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        "A very professional company you can count on to get whatever job you need done. Mr Kyle is a good boss and knows what he’s doing",
      textEs:
        'Una empresa muy profesional en la que puedes confiar para sacar adelante cualquier trabajo que necesites. Kyle sabe exactamente lo que hace.',
    },
  ],
  faqs: [
    {
      id: 'faq-area',
      questionEn: 'What areas and counties do you serve in Southwest Florida?',
      questionEs: '¿Qué ciudades y condados atienden en el suroeste de Florida?',
      answerEn:
        'Based in Cape Coral, FL (5252 Willow Ct, 33904), we serve Lee, Charlotte, and Collier Counties—including Cape Coral, Fort Myers, North Fort Myers, Fort Myers Beach, Pine Island, Matlacha, Burnt Store, Punta Gorda, Alva, Lehigh Acres, Sanibel, Captiva, Naples, Estero, Bonita Springs, Marco Island, Port Charlotte, North Port, Venice, Englewood, and Babcock Ranch.',
      answerEs:
        'Desde Cape Coral, FL (5252 Willow Ct, 33904), atendemos los condados de Lee, Charlotte y Collier: Cape Coral, Fort Myers, North Fort Myers, Fort Myers Beach, Pine Island, Matlacha, Punta Gorda, Lehigh Acres, Sanibel, Captiva, Naples, Estero, Bonita Springs, Marco Island, Port Charlotte y Babcock Ranch.',
    },
    {
      id: 'faq-licensed',
      questionEn: 'Are you licensed, bonded, and insured?',
      questionEs: '¿Cuentan con licencia, fianza y seguro?',
      answerEn:
        'Yes. Florida Land Clearing & Demolition, Inc. is fully licensed, bonded, and insured for residential and commercial land clearing, excavation, grading, and structural demolition across Southwest Florida.',
      answerEs:
        'Sí. Florida Land Clearing & Demolition, Inc. cuenta con licencia, fianza y seguro completo para trabajos residenciales y comerciales de limpieza de terrenos, excavación, nivelación y demolición en el suroeste de Florida.',
    },
    {
      id: 'faq-demolition',
      questionEn: 'What types of demolition and concrete removal do you handle?',
      questionEs: '¿Qué tipos de demolición y retiro de concreto realizan?',
      answerEn:
        'We perform controlled demolition of residential and commercial wood, steel, and concrete structures, foundation slab breaking, driveway and parking lot removal, and full pool demolition with compacted fill-in—keeping clients updated on permits from start to finish.',
      answerEs:
        'Realizamos demolición controlada residencial y comercial de madera, acero y concreto, demolición de losas y cimientos, retiro de entradas y demolición con relleno compactado de piscinas, informando siempre sobre el estatus de permisos.',
    },
    {
      id: 'faq-permits',
      questionEn: 'Do you assist with local Cape Coral & SWFL permit updates?',
      questionEs: '¿Ayudan con seguimiento de permisos en Cape Coral y SWFL?',
      answerEn:
        'Yes. Cape Coral and Southwest Florida lots can involve demolition permits, setback checks, and environmental rules (such as burrowing owls or protected vegetation). Kyle communicates clearly throughout permitting so your job stays compliant and on schedule.',
      answerEs:
        'Sí. Los lotes en Cape Coral y SWFL pueden requerir permisos de demolición, revisiones de retiro y normas ambientales. Kyle mantiene comunicación constante sobre el estatus del permiso para cumplir con cada requisito.',
    },
    {
      id: 'faq-grading-drainage',
      questionEn: 'Do you offer finish grading, French drains, and dirt/gravel delivery?',
      questionEs: '¿Ofrecen nivelación final, drenajes franceses y entrega de tierra o grava?',
      answerEn:
        'Yes! Beyond clearing and demolition, FLCD provides GPS and laser-guided rough and finish grading, building pads, horse arenas, pond excavation, French drains, downspout lines, foundation backfill, and direct dirt, rock, and gravel delivery and installation.',
      answerEs:
        '¡Sí! Además de limpieza y demolición, realizamos nivelación gruesa y final guiada por GPS y láser, plataformas de obra, pistas ecuestres, excavación de estanques, drenajes franceses, relleno de cimientos y entrega de tierra y grava.',
    },
    {
      id: 'faq-cost',
      questionEn: 'How do I get an estimate and are walkthroughs free?',
      questionEs: '¿Cómo obtengo un estimado y las evaluaciones son gratis?',
      answerEn:
        'Use the instant Lot Estimator above for a preliminary range, book a free walkthrough on our live calendar, chat with Meghan, or call Kyle Eakins directly at (239) 910-4488 (info@floridalandclearing.net). Every quote is transparent and obligation-free.',
      answerEs:
        'Usa la calculadora de arriba para ver un rango preliminar, agenda una visita gratis en el calendario, habla con Meghan o llama directo a Kyle Eakins al (239) 910-4488 (info@floridalandclearing.net). Cada cotización es clara y sin compromiso.',
    },
  ],
};

export function createStarterTemplateCms(): SiteCmsData {
  const clone = structuredClone(defaultSiteCms);
  clone.updatedAt = new Date().toISOString();
  return clone;
}

export function interpolateClearingRangeForAcres(
  pricing: CmsPricingConfig,
  density: CmsDensityOption,
  rawAcres: number
): [number, number] {
  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const minFee = pricing.minimumMobilizationFee || 1100;

  if (safeAcres >= 5) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const anchors: Array<{ acres: number; range: [number, number] }> = [];
  for (const lot of pricing.lotSizes) {
    const fixed = density.fixedRates[lot.id];
    if (lot.pricingMode === 'fixed' && fixed && lot.acres > 0 && lot.acres < 5) {
      anchors.push({ acres: lot.acres, range: [fixed[0], fixed[1]] });
    }
  }
  anchors.sort((a, b) => a.acres - b.acres);

  const fiveAcreAnchor: [number, number] = [
    Math.round(density.perAcreRange[0] * 5),
    Math.round(density.perAcreRange[1] * 5),
  ];

  if (anchors.length === 0) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const first = anchors[0];
  if (safeAcres <= first.acres) {
    if (Math.abs(safeAcres - first.acres) < 0.0001) {
      return [Math.max(minFee, first.range[0]), Math.max(minFee, first.range[1])];
    }
    const ratio = safeAcres / first.acres;
    const estMin = Math.max(minFee, Math.round(first.range[0] * ratio));
    const estMax = Math.max(estMin, Math.round(first.range[1] * ratio));
    return [estMin, estMax];
  }

  const allAnchors = [...anchors, { acres: 5, range: fiveAcreAnchor }];
  for (let i = 0; i < allAnchors.length - 1; i++) {
    const lo = allAnchors[i];
    const hi = allAnchors[i + 1];
    if (safeAcres <= hi.acres + 0.0001) {
      if (Math.abs(safeAcres - hi.acres) < 0.0001) {
        return [Math.max(minFee, hi.range[0]), Math.max(minFee, hi.range[1])];
      }
      const span = hi.acres - lo.acres;
      const t = span > 0 ? (safeAcres - lo.acres) / span : 0;
      const estMin = Math.max(minFee, Math.round(lo.range[0] + (hi.range[0] - lo.range[0]) * t));
      const estMax = Math.max(estMin, Math.round(lo.range[1] + (hi.range[1] - lo.range[1]) * t));
      return [estMin, estMax];
    }
  }

  const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
  const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
  return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
}

export function calculateCustomAcreageEstimate(
  pricing: CmsPricingConfig,
  rawAcres: number,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];
  const minFee = pricing.minimumMobilizationFee || 1100;

  if (!density) {
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const [rawBaseMin, rawBaseMax] = interpolateClearingRangeForAcres(pricing, density, safeAcres);
  const baseMin = Math.max(minFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = safeAcres >= 5 && pricing.bulkDiscountRate > 0;
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(minFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: false,
    isPerAcreRate: safeAcres >= 5,
    perAcreRange: density.perAcreRange,
  };
}

export function getDensityPreviewForLot(
  density: CmsDensityOption,
  lot?: CmsLotSizeOption
): { min: number; max: number; isPerAcre: boolean } {
  if (!lot || lot.pricingMode === 'perAcre') {
    return {
      min: density.perAcreRange[0],
      max: density.perAcreRange[1],
      isPerAcre: true,
    };
  }

  const fixed = density.fixedRates[lot.id];
  if (fixed) {
    return {
      min: fixed[0],
      max: fixed[1],
      isPerAcre: false,
    };
  }

  return {
    min: Math.round(density.perAcreRange[0] * lot.acres),
    max: Math.round(density.perAcreRange[1] * lot.acres),
    isPerAcre: false,
  };
}

export function calculateDynamicLotEstimate(
  pricing: CmsPricingConfig,
  lotSizeId: string,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const lot =
    pricing.lotSizes.find((item) => item.id === lotSizeId) ?? pricing.lotSizes[0];
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];

  if (!lot || !density) {
    const minFee = pricing.minimumMobilizationFee || 1100;
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const isPerAcreRate = lot.pricingMode === 'perAcre';
  const fixed = density.fixedRates[lot.id];
  const rawBaseMin = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[0] * lot.acres)
    : fixed[0];
  const rawBaseMax = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[1] * lot.acres)
    : fixed[1];

  const baseMin = Math.max(pricing.minimumMobilizationFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = Boolean(lot.isBulkDiscountEligible && pricing.bulkDiscountRate > 0);
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(pricing.minimumMobilizationFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: Boolean(lot.isFivePlus),
    isPerAcreRate,
    perAcreRange: density.perAcreRange,
  };
}
