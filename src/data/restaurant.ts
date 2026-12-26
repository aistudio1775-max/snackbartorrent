import type { DishItem, PhotoAsset, SpaceZone, TimelineEntry } from '../types';

/**
 * Configuració central del restaurant.
 * Qualsevol canvi d'horari, xarxes socials o dades de contacte
 * s'actualitza automàticament a tota la web (Portada, Contacte i Peu de pàgina).
 */
export const RESTAURANT_CONFIG = {
  name: 'Snack Bar Torrent',
  foundedYear: 1968,
  foundedDate: {
    ca: '21 de juny de 1968',
    es: '21 de junio de 1968',
    en: 'June 21, 1968',
    fr: '21 juin 1968',
  },
  addressLine: 'Plaça Carme Grau, 2',
  cityLine: '17170 Amer, Girona',
  fullAddress: 'Plaça Carme Grau, 2, Amer, Girona',
  mapsUrl:
    'https://www.google.es/maps/place/Snack+Bar+Torrent/@42.009587,2.6015617,1015m/data=!3m2!1e3!4b1!4m6!3m5!1s0x12bad061f6b7b0e7:0x160730aa51b7be6e!8m2!3d42.009583!4d2.604142!16s%2Fg%2F1tg3dgv0?hl=es&entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D',
  phoneDisplay: '972 43 00 73',
  phoneHref: 'tel:+34972430073',
  email: 'lluiscornet@hotmail.com',
  emailHref: 'mailto:lluiscornet@hotmail.com',
  priceRange: '10 – 20 €',
  socials: {
    facebook: 'https://www.facebook.com/snackbartorrent/',
    instagram: 'https://www.instagram.com/snackbartorrent?gwpx=MTExaG43MmYxbmx1aA%3D%3D',
  },
  externalLinks: {
    googleMaps:
      'https://www.google.es/maps/place/Snack+Bar+Torrent/@42.009587,2.6015617,1015m/data=!3m2!1e3!4b1!4m6!3m5!1s0x12bad061f6b7b0e7:0x160730aa51b7be6e!8m2!3d42.009583!4d2.604142!16s%2Fg%2F1tg3dgv0?hl=es&entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D',
    tripAdvisor:
      'https://www.tripadvisor.es/Restaurant_Review-g1236041-d8630260-Reviews-Snack_Bar_Torrent-Amer_Province_of_Girona_Catalonia.html',
    ohGarrotxa: 'https://ohgarrotxa.com/es/gastronomia/restaurante-snack-bar-torrent/',
  },
  // Bloc d'horari únic i unificat (s'actualitza igual a Portada, Contacte i Peu de pàgina)
  openingHours: {
    summary: {
      ca: 'Dt – Dg: 07:00 – 22:00 · Dl: Tancat',
      es: 'Ma – Do: 07:00 – 22:00 · Lu: Cerrado',
      en: 'Tue – Sun: 07:00 – 22:00 · Mon: Closed',
      fr: 'Mar – Dim: 07:00 – 22:00 · Lun: Fermé',
    },
    summerNote: {
      ca: 'A l’estiu sol tancar 1 h més tard (fins a les 23:00).',
      es: 'En verano suele cerrar 1 h más tarde (hasta las 23:00).',
      en: 'Usually closes 1 h later in summer (until 23:00).',
      fr: 'En été, ferme souvent 1 h plus tard (jusqu’à 23:00).',
    },
    rows: [
      {
        id: 'mon',
        days: { ca: 'Dilluns', es: 'Lunes', en: 'Monday', fr: 'Lundi' },
        hours: { ca: 'Tancat', es: 'Cerrado', en: 'Closed', fr: 'Fermé' },
      },
      {
        id: 'tue-sun',
        days: {
          ca: 'Dimarts – Diumenge',
          es: 'Martes – Domingo',
          en: 'Tuesday – Sunday',
          fr: 'Mardi – Dimanche',
        },
        hours: '07:00 – 22:00',
      },
    ],
    note: {
      ca: 'Durant l’estiu l’horari sol acabar 1 hora més tard (fins a les 23:00). L’horari podria canviar en festius o dates especials; confirmeu-ho trucant al 972 43 00 73.',
      es: 'Durante el verano el horario suele terminar 1 hora más tarde (hasta las 23:00). El horario podría cambiar en festivos o fechas especiales; confírmelo llamando al 972 43 00 73.',
      en: 'During summer, closing time is usually 1 hour later (until 23:00). Hours may change on public holidays or special dates; please confirm by calling 972 43 00 73.',
      fr: 'En été, la fermeture a généralement lieu 1 heure plus tard (jusqu’à 23:00). Les horaires peuvent varier les jours fériés ; veuillez confirmer au 972 43 00 73.',
    },
  },
} as const;

export const PHOTOS = {
  heroFacade: '/assets/aistudio/image_2c526dc8.png',
  heroTerraceEntrance: '/assets/aistudio/image_4ecb6a22.png',
  heroTerraceTables: '/assets/aistudio/image_311318da.png',
  heroInteriorRoom: '/assets/aistudio/image_09164b48.png',
  heroPanorama: '/assets/aistudio/image_0ad0f1f5.png',
  menuBanner: '/assets/aistudio/image_4b7a57eb.png',
  spacesBanner: '/assets/aistudio/image_3495f7ad.png',
  indoorBanner: '/assets/aistudio/image_4f2fc855.png',
  squareSculpture: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_10.53.40__7__6cbe5714.jpeg',
  archive1968: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_10.53.40__5__42024749.jpeg',
  archiveVintageInterior: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_10.53.40__4__4da599f4.jpeg',
  interiorBarWide: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_10.53.40__3__f391a48c.jpeg',
  interiorBarPortrait: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_10.53.40__1__11af6296.jpeg',
  interiorChalkboard: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_10.53.40__6__7d1205b6.jpeg',
  interiorReservatNight: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_10.53.41__11__c9d7f934.jpeg',
  reservatHistoricInterior: '/assets/aistudio/image_3e27f2ae.png',
  reservatHistoricFacade: '/assets/aistudio/image_37714415.png',
  terraceWide: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_10.53.40__8__4f4e6766.jpeg',
  terraceSummer: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_10.53.40__9__142e7e57.jpeg',
  terraceNight: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_10.53.40__2__8853f585.jpeg',
  terraceAwningVertical: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_10.53.41__3__447d840f.jpeg',
  dishBraves: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_10.53.41__2__ab20afdf.jpeg',
  dishSalmonSalad: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_10.53.41_64224be5.jpeg',
  dishFreshSalad: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_10.53.41__4__488406d1.jpeg',
  dishClubSandwich: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_10.53.41__6__bb2ca7e3.jpeg',
  dishKebab: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_10.53.41__9__5115d664.jpeg',
  dishCombinedPlate: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_10.53.41__5__44c17a10.jpeg',
  dishChocolateDessert: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_10.53.41__1__effbb880.jpeg',
  dishAssortitTapes: '/assets/aistudio/image_b0f56a81.png',
  dishPastisXocolata: '/assets/aistudio/image_d7b172b7.png',
  dishKebabStudio: '/assets/aistudio/image_49742fea.png',
  dishCrepeXocolata: '/assets/aistudio/image_f36d5f91.png',
  dishCombinedPlateBurger: '/assets/aistudio/image_d814ecc2.png',
  dishAmanidaCabra: '/assets/aistudio/image_400aeb38.png',
  dishFormatgeFresc: '/assets/aistudio/image_fecf6741.png',
  dishFormatgeFrescCodony: '/assets/aistudio/image_a0db45d6.png',
  dishCabraSalmo: '/assets/aistudio/image_11e81de8.png',
  dishTwisterLlagosti: '/assets/aistudio/image_4a79a053.png',
  dishSticksMozzarella: '/assets/aistudio/image_760fd9e6.png',
  dishCroquetesBacalla: '/assets/aistudio/image_54c49ac3.png',
  dishMinitrianglesBrie: '/assets/aistudio/image_86951c4c.png',
  dishNuggetsPollastre: '/assets/aistudio/image_f90bdd5e.png',
  dishAletesPollastre: '/assets/aistudio/image_66f4eb78.png',
  dishEmbotitsArtesanals: '/assets/aistudio/image_a23736a1.png',
  dishEntrepaTruita: '/assets/aistudio/image_f172d590.png',
  dishFlamCasa: '/assets/aistudio/image_9c67b2c5.png',
  dishCoulantXocolata: '/assets/aistudio/image_009769e6.png',
  dishPastisFormatge: '/assets/aistudio/image_5e34e9f2.png',
} as const;

export const GOOGLE_REVIEWS_SUMMARY = {
  rating: '4,0',
  ratingValue: 4.0,
  totalReviews: 956,
  topics: {
    ca: [
      { label: 'Entrepans', count: 33 },
      { label: 'Plats combinats', count: 11 },
      { label: 'Tapes', count: 10 },
      { label: 'Econòmic', count: 4 },
    ],
    es: [
      { label: 'Bocadillos', count: 33 },
      { label: 'Platos combinados', count: 11 },
      { label: 'Tapas', count: 10 },
      { label: 'Económico', count: 4 },
    ],
    en: [
      { label: 'Sandwiches', count: 33 },
      { label: 'Combo plates', count: 11 },
      { label: 'Tapas', count: 10 },
      { label: 'Good value', count: 4 },
    ],
    fr: [
      { label: 'Sandwichs', count: 33 },
      { label: 'Assiettes combinées', count: 11 },
      { label: 'Tapas', count: 10 },
      { label: 'Économique', count: 4 },
    ],
  },
} as const;

export const GOOGLE_REVIEWS = [
  {
    id: 'rev-silvia',
    author: 'Silvia Rueda',
    meta: {
      ca: 'Local Guide · 21 ressenyes',
      es: 'Local Guide · 21 reseñas',
      en: 'Local Guide · 21 reviews',
      fr: 'Local Guide · 21 avis',
    },
    date: {
      ca: 'Fa 2 setmanes',
      es: 'Hace 2 semanas',
      en: '2 weeks ago',
      fr: 'Il y a 2 semaines',
    },
    quote: 'Nos ha gustado mucho!! El pan del bocata y el de la hamburguesa muy bueno y crujientes!!!',
    rating: 5,
  },
  {
    id: 'rev-inter-maresme',
    author: 'Inter Maresme',
    meta: {
      ca: 'Local Guide · 186 ressenyes',
      es: 'Local Guide · 186 reseñas',
      en: 'Local Guide · 186 reviews',
      fr: 'Local Guide · 186 avis',
    },
    date: {
      ca: 'Fa 6 anys',
      es: 'Hace 6 años',
      en: '6 years ago',
      fr: 'Il y a 6 ans',
    },
    quote:
      'Es un clásico ir aquí, el servicio es muy bueno, las chicas y chicos que trabajan son super atent@s. Hacen buenos bocadillos, platos combinados, bravas, fingers...',
    rating: 5,
  },
  {
    id: 'rev-rafael',
    author: 'Rafael Z',
    meta: {
      ca: 'Local Guide · 119 ressenyes',
      es: 'Local Guide · 119 reseñas',
      en: 'Local Guide · 119 reviews',
      fr: 'Local Guide · 119 avis',
    },
    date: {
      ca: 'Fa 7 anys',
      es: 'Hace 7 años',
      en: '7 years ago',
      fr: 'Il y a 7 ans',
    },
    quote:
      'Comida estupenda precio muy razonable y la calidad es estupenda. Sobre todo las patatas con carne de Olot son deliciosas y baratas.',
    rating: 5,
  },
  {
    id: 'rev-marta',
    author: 'Marta L.',
    meta: {
      ca: 'Local Guide · 365 ressenyes · 10–20 €',
      es: 'Local Guide · 365 reseñas · 10–20 €',
      en: 'Local Guide · 365 reviews · €10–20',
      fr: 'Local Guide · 365 avis · 10–20 €',
    },
    date: {
      ca: 'Fa 3 anys',
      es: 'Hace 3 años',
      en: '3 years ago',
      fr: 'Il y a 3 ans',
    },
    quote:
      'Servicio correcto, terraza, local amplio. Relación calidad precio correcta. Comida vegetariana: Variedad de ensaladas.',
    rating: 4,
    ownerReply:
      'Disponemos de un baño en la planta baja adaptado para personas con discapacidades físicas o con dificultades motrices.',
  },
  {
    id: 'rev-pilar',
    author: 'Pilar R',
    meta: {
      ca: '14 ressenyes',
      es: '14 reseñas',
      en: '14 reviews',
      fr: '14 avis',
    },
    date: {
      ca: 'Fa 10 mesos',
      es: 'Hace 10 meses',
      en: '10 months ago',
      fr: 'Il y a 10 mois',
    },
    quote:
      'Buen servicio. Atentos, muy amables y serviciales. Género de calidad. Gran variedad de platos. Preparan una tisana de cava deliciosa.',
    rating: 5,
  },
  {
    id: 'rev-tomy',
    author: 'Tomy',
    meta: {
      ca: 'Local Guide · 39 ressenyes',
      es: 'Local Guide · 39 reseñas',
      en: 'Local Guide · 39 reviews',
      fr: 'Local Guide · 39 avis',
    },
    date: {
      ca: 'Fa 3 anys',
      es: 'Hace 3 años',
      en: '3 years ago',
      fr: 'Il y a 3 ans',
    },
    quote: 'Este es el mejor y más sabroso sándwich de tres capas que he probado.',
    rating: 5,
  },
  {
    id: 'rev-jessy',
    author: 'Jessy',
    meta: {
      ca: 'Local Guide · 120 ressenyes',
      es: 'Local Guide · 120 reseñas',
      en: 'Local Guide · 120 reviews',
      fr: 'Local Guide · 120 avis',
    },
    date: {
      ca: 'Fa 4 anys',
      es: 'Hace 4 años',
      en: '4 years ago',
      fr: 'Il y a 4 ans',
    },
    quote:
      'Ideal para tomar algo y picar unas tapas,no hay gran variedad pero las hamburguesas de fin de semana están deliciosas y de calidad. Son grandes.',
    rating: 4,
  },
  {
    id: 'rev-angel',
    author: 'angel guardia',
    meta: {
      ca: 'Local Guide · 472 ressenyes · 1–10 €',
      es: 'Local Guide · 472 reseñas · 1–10 €',
      en: 'Local Guide · 472 reviews · €1–10',
      fr: 'Local Guide · 472 avis · 1–10 €',
    },
    date: {
      ca: 'Fa 1 any',
      es: 'Hace 1 año',
      en: '1 year ago',
      fr: 'Il y a 1 an',
    },
    quote: 'Exelent sitio para comer y desayunar algo. Con una buena terraza.',
    rating: 5,
  },
] as const;

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 'era-1968',
    year: 1968,
    label: {
      ca: '1968',
      es: '1968',
      en: '1968',
      fr: '1968',
    },
    title: {
      ca: '1968',
      es: '1968',
      en: '1968',
      fr: '1968',
    },
    body: {
      ca: 'La família Torrent-Lanchas inaugura el bar-restaurant a Amer el 21 de juny de 1968, convertint-lo en punt de trobada del poble.',
      es: 'La familia Torrent-Lanchas inaugura el bar-restaurante en Amer el 21 de junio de 1968, convirtiéndolo en punto de encuentro del pueblo.',
      en: 'The Torrent-Lanchas family opens the bar-restaurant in Amer on June 21, 1968, turning it into a meeting point for the village.',
      fr: 'La famille Torrent-Lanchas inaugure le bar-restaurant à Amer le 21 juin 1968, en faisant un lieu de rencontre du village.',
    },
    image: PHOTOS.archive1968,
    imageAlt: {
      ca: 'Façana original del Torrent Snack Bar',
      es: 'Fachada original del Torrent Snack Bar',
      en: 'Original facade of Torrent Snack Bar',
      fr: 'Façade originale du Torrent Snack Bar',
    },
    imageCaption: {
      ca: '1968 · Inauguració a Amer',
      es: '1968 · Inauguración en Amer',
      en: '1968 · Opening in Amer',
      fr: '1968 · Inauguration à Amer',
    },
  },
  {
    id: 'era-evolucio',
    label: {
      ca: 'Evolució',
      es: 'Evolución',
      en: 'Evolution',
      fr: 'Évolution',
    },
    title: {
      ca: 'Evolució',
      es: 'Evolución',
      en: 'Evolution',
      fr: 'Évolution',
    },
    body: {
      ca: 'El local va variant progressivament i s’hi fan reformes per millorar el servei, la comoditat i els espais (menjadors i terrassa).',
      es: 'El local va variando de forma progresiva y se hacen reformas para mejorar el servicio, la comodidad y los espacios (comedores y terraza).',
      en: 'The venue evolves gradually and undergoes renovations to improve service, comfort, and its spaces (dining rooms and terrace).',
      fr: 'Le lieu évolue progressivement et connaît des rénovations pour améliorer le service, le confort et ses espaces (salles et terrasse).',
    },
    image: PHOTOS.archiveVintageInterior,
    imageAlt: {
      ca: 'Interior històric del Torrent Snack Bar',
      es: 'Interior histórico del Torrent Snack Bar',
      en: 'Historic interior of Torrent Snack Bar',
      fr: 'Intérieur historique du Torrent Snack Bar',
    },
    imageCaption: {
      ca: 'Evolució dels espais',
      es: 'Evolución de los espacios',
      en: 'Evolution of the spaces',
      fr: 'Évolution des espaces',
    },
  },
  {
    id: 'era-generacio',
    label: {
      ca: 'Segona generació',
      es: 'Segunda generación',
      en: 'Second generation',
      fr: 'Deuxième génération',
    },
    title: {
      ca: 'Segona generació',
      es: 'Segunda generación',
      en: 'Second generation',
      fr: 'Deuxième génération',
    },
    body: {
      ca: 'La família continua al capdavant apostant per la qualitat, la innovació, el pa de forn de llenya i els serveis de tot el dia.',
      es: 'La familia continúa al frente apostando por la calidad, la innovación, el pan de horno de leña y los servicios de todo el día.',
      en: 'The family continues at the helm, committed to quality, innovation, wood-fired oven bread, and all-day service.',
      fr: 'La famille reste aux commandes en misant sur la qualité, l’innovation, le pain au four à bois et le service continu.',
    },
    image: PHOTOS.interiorBarWide,
    imageAlt: {
      ca: 'Menjador principal actual del Snack Bar Torrent',
      es: 'Comedor principal actual del Snack Bar Torrent',
      en: 'Main dining room of Snack Bar Torrent',
      fr: 'Salle principale du Snack Bar Torrent',
    },
    imageCaption: {
      ca: 'Segona generació · Qualitat i servei',
      es: 'Segunda generación · Calidad y servicio',
      en: 'Second generation · Quality & service',
      fr: 'Deuxième génération · Qualité et service',
    },
  },
  {
    id: 'era-avui',
    year: 2026,
    label: {
      ca: 'Actualitat',
      es: 'Actualidad',
      en: 'Today',
      fr: 'Aujourd’hui',
    },
    title: {
      ca: 'Actualitat',
      es: 'Actualidad',
      en: 'Today',
      fr: 'Aujourd’hui',
    },
    body: {
      ca: 'Referent de cuina casolana, tapes, esmorzars, dinars, menús per a colles i esdeveniments a Plaça Carme Grau, 2.',
      es: 'Referente de cocina casera, tapas, desayunos, comidas, menús para grupos y eventos en Plaça Carme Grau, 2.',
      en: 'A reference for home-style cooking, tapas, breakfasts, lunches, group menus, and events at Plaça Carme Grau, 2.',
      fr: 'Une référence de cuisine maison, tapas, petits-déjeuners, déjeuners, menus de groupes et événements à Plaça Carme Grau, 2.',
    },
    image: PHOTOS.heroFacade,
    imageAlt: {
      ca: 'Snack Bar Torrent',
      es: 'Snack Bar Torrent',
      en: 'Snack Bar Torrent',
      fr: 'Snack Bar Torrent',
    },
    imageCaption: {
      ca: 'Actualitat · 2026 · Plaça Carme Grau, 2',
      es: 'Actualidad · 2026 · Plaça Carme Grau, 2',
      en: 'Today · 2026 · Plaça Carme Grau, 2',
      fr: 'Aujourd’hui · 2026 · Plaça Carme Grau, 2',
    },
  },
];

export const SPACE_ZONES: SpaceZone[] = [
  {
    id: 'interiors',
    title: {
      ca: 'Espais interiors',
      es: 'Espacios interiores',
      en: 'Indoor spaces',
      fr: 'Espaces intérieurs',
    },
    subtitle: {
      ca: 'Menjadors amplis, lluminosos i barra completa',
      es: 'Comedores amplios, luminosos y barra completa',
      en: 'Spacious, bright dining rooms & full bar',
      fr: 'Salles spacieuses, lumineuses et grand comptoir',
    },
    description: {
      ca: 'El cor del restaurant des de 1968. Dos amplis menjadors interiors còmodes i acollidors pensats tant per a un esmorzar ràpid abans de començar el dia com per a un dinar, tapes per compartir o un sopar tranquil.',
      es: 'El corazón del restaurante desde 1968. Dos amplios comedores interiores cómodos y acogedores pensados tanto para un desayuno rápido antes de empezar el día como para una comida, tapas o una cena tranquila.',
      en: 'The heart of the restaurant since 1968. Two spacious, welcoming indoor dining rooms suited equally to a quick morning breakfast, lunch, shared tapas, or a relaxed evening meal.',
      fr: 'Le cœur du restaurant depuis 1968. Deux grandes salles intérieures confortables et accueillantes, parfaites pour un petit-déjeuner matinal, un déjeuner, des tapas ou un dîner détendu.',
    },
    highlights: {
      ca: ['Servei àgil de barra i taula', 'Dos amplis menjadors interiors', 'Ambient tranquil i familiar'],
      es: ['Servicio ágil de barra y mesa', 'Dos amplios comedores interiores', 'Ambiente tranquilo y familiar'],
      en: ['Counter and full table service', 'Two spacious indoor dining rooms', 'Calm, family-friendly atmosphere'],
      fr: ['Service rapide au bar et à table', 'Deux grandes salles intérieures', 'Ambiance calme et familiale'],
    },
    images: [
      {
        id: 'indoor-banner',
        src: PHOTOS.indoorBanner,
        alt: {
          ca: 'Vista panoràmica dels espais interiors del Snack Bar Torrent',
          es: 'Vista panorámica de los espacios interiores del Snack Bar Torrent',
          en: 'Panoramic view of the indoor spaces at Snack Bar Torrent',
          fr: 'Vue panoramique des espaces intérieurs du Snack Bar Torrent',
        },
        caption: {
          ca: 'Espais interiors · Menjadors i barra',
          es: 'Espacios interiores · Comedores y barra',
          en: 'Indoor spaces · Dining rooms & bar',
          fr: 'Espaces intérieurs · Salles et bar',
        },
        category: 'space',
        aspect: 'landscape',
      },
      {
        id: 'main-dining-wide',
        src: PHOTOS.interiorBarWide,
        alt: {
          ca: 'Menjador principal i barra completa del Snack Bar Torrent',
          es: 'Comedor principal y barra completa del Snack Bar Torrent',
          en: 'Main dining room and bar counter at Snack Bar Torrent',
          fr: 'Salle principale et grand bar du Snack Bar Torrent',
        },
        caption: {
          ca: 'Espais interiors · Barra i taules',
          es: 'Espacios interiores · Barra y mesas',
          en: 'Indoor spaces · Bar and tables',
          fr: 'Espaces intérieurs · Bar et tables',
        },
        category: 'space',
        aspect: 'landscape',
      },
      {
        id: 'main-dining-portrait',
        src: PHOTOS.interiorBarPortrait,
        alt: {
          ca: 'Detall de taules i cadires del menjador principal',
          es: 'Detalle de mesas y sillas del comedor principal',
          en: 'Tables and seating inside the main dining room',
          fr: 'Tables et chaises dans la salle principale',
        },
        caption: {
          ca: 'Espais interiors · Llum natural',
          es: 'Espacios interiores · Luz natural',
          en: 'Indoor spaces · Natural light',
          fr: 'Espaces intérieurs · Lumière naturelle',
        },
        category: 'space',
        aspect: 'portrait',
      },
    ],
  },
  {
    id: 'exteriors',
    title: {
      ca: 'Espais exteriors',
      es: 'Espacios exteriores',
      en: 'Outdoor spaces',
      fr: 'Espaces extérieurs',
    },
    subtitle: {
      ca: 'La Terrassa a la fresca de la Plaça Carme Grau',
      es: 'La Terraza al aire libre en la Plaça Carme Grau',
      en: 'Open-air terrace on Plaça Carme Grau',
      fr: 'La Terrasse en plein air sur la Plaça Carme Grau',
    },
    description: {
      ca: 'Ideal per gaudir a la fresca d’un vermut, un cafè o un àpat amb amics i família. Ampla, ombrívola sota els tendals i amb vista directa a la plaça del poble tant de dia com a les nits d’estiu.',
      es: 'Ideal para disfrutar al aire libre de un vermut, un café o una comida con amigos y familia. Amplia, sombreada bajo los toldos y con vistas directas a la plaza del pueblo tanto de día como en las noches de verano.',
      en: 'Ideal for an outdoor vermouth, morning coffee, or long meal with friends and family. Shaded beneath generous awnings with direct views over Amer’s square from daytime to summer evenings.',
      fr: 'Idéale pour savourer en plein air un vermouth, un café ou un repas entre amis. Spacieuse, ombragée sous les auvents et ouverte sur la place du village de jour comme les soirs d’été.',
    },
    highlights: {
      ca: ['Tendals amplis i ombra', 'Vermuts i sopars d’estiu', 'Accés directe a peu de plaça'],
      es: ['Toldos amplios y sombra', 'Vermuts y cenas de verano', 'Acceso directo desde la plaza'],
      en: ['Shaded awning seating', 'Vermouths and summer evenings', 'Step-free square access'],
      fr: ['Auvents spacieux et ombre', 'Vermouths et soirées d’été', 'Accès direct sur la place'],
    },
    images: [
      {
        id: 'terrace-wide',
        src: PHOTOS.terraceWide,
        alt: {
          ca: 'Terrassa exterior de l’Snack Bar Torrent a la Plaça Carme Grau',
          es: 'Terraza exterior del Snack Bar Torrent en la Plaça Carme Grau',
          en: 'Outdoor terrace of Snack Bar Torrent on Plaça Carme Grau',
          fr: 'Terrasse extérieure du Snack Bar Torrent sur la Plaça Carme Grau',
        },
        caption: {
          ca: 'La Terrassa · Plaça Carme Grau, 2',
          es: 'La Terraza · Plaça Carme Grau, 2',
          en: 'The Terrace · Plaça Carme Grau, 2',
          fr: 'La Terrasse · Plaça Carme Grau, 2',
        },
        category: 'space',
        aspect: 'landscape',
      },
      {
        id: 'terrace-summer',
        src: PHOTOS.terraceSummer,
        alt: {
          ca: 'Terrassa assolellada amb para-sols i baladres florits',
          es: 'Terraza soleada con sombrillas y adelfas en flor',
          en: 'Sunny terrace with parasols and blooming oleander',
          fr: 'Terrasse ensoleillée avec parasols et lauriers-roses',
        },
        caption: {
          ca: 'La Terrassa · Ambient d’estiu',
          es: 'La Terraza · Ambiente de verano',
          en: 'The Terrace · Summer atmosphere',
          fr: 'La Terrasse · Ambiance d’été',
        },
        category: 'space',
        aspect: 'square',
      },
      {
        id: 'terrace-night',
        src: PHOTOS.terraceNight,
        alt: {
          ca: 'Terrassa de nit amb la plaça il·luminada i la lluna',
          es: 'Terraza de noche con la plaza iluminada y la luna',
          en: 'Evening terrace overlooking the lit square under the moon',
          fr: 'Terrasse le soir donnant sur la place illuminée',
        },
        caption: {
          ca: 'La Terrassa · Nits tranquil·les a Amer',
          es: 'La Terraza · Noches tranquilas en Amer',
          en: 'The Terrace · Quiet evenings in Amer',
          fr: 'La Terrasse · Douces soirées à Amer',
        },
        category: 'space',
        aspect: 'portrait',
      },
    ],
  },
];

/**
 * Tots els 46 plats exactes de la carta, dividits en les 6 categories.
 */
export const DISHES: DishItem[] = [
  // TAPES (8)
  {
    id: 'assortit-tapes',
    category: 'tapes',
    name: { ca: 'Assortit de tapes', es: 'Surtido de tapas', en: 'Assorted tapas platter', fr: 'Assortiment de tapas' },
    image: PHOTOS.dishAssortitTapes,
  },
  {
    id: 'patates-braves',
    category: 'tapes',
    name: { ca: 'Patates braves', es: 'Patatas bravas', en: 'Patatas bravas', fr: 'Patatas braves' },
    image: PHOTOS.dishBraves,
  },
  {
    id: 'croquetes-bacalla',
    category: 'tapes',
    name: { ca: 'Croquetes de bacallà', es: 'Croquetas de bacalao', en: 'Cod croquettes', fr: 'Croquettes de morue' },
    image: PHOTOS.dishCroquetesBacalla,
  },
  {
    id: 'aletes-pollastre',
    category: 'tapes',
    name: { ca: 'Aletes de pollastre', es: 'Alitas de pollo', en: 'Chicken wings', fr: 'Ailes de poulet' },
    image: PHOTOS.dishAletesPollastre,
  },
  {
    id: 'minitriangles-brie',
    category: 'tapes',
    name: { ca: 'Minitriangles de brie', es: 'Minitriángulos de brie', en: 'Brie mini triangles', fr: 'Mini-triangles de brie' },
    image: PHOTOS.dishMinitrianglesBrie,
  },
  {
    id: 'nuggets-pollastre',
    category: 'tapes',
    name: { ca: 'Nuggets de pollastre', es: 'Nuggets de pollo', en: 'Chicken nuggets', fr: 'Nuggets de poulet' },
    image: PHOTOS.dishNuggetsPollastre,
  },
  {
    id: 'sticks-mozzarella',
    category: 'tapes',
    name: { ca: 'Sticks de mozzarel·la', es: 'Sticks de mozzarella', en: 'Mozzarella sticks', fr: 'Bâtonnets de mozzarella' },
    image: PHOTOS.dishSticksMozzarella,
  },
  {
    id: 'twister-llagosti',
    category: 'tapes',
    name: { ca: 'Twister de llagostí', es: 'Twister de langostino', en: 'Crispy prawn twisters', fr: 'Twister de gambas' },
    image: PHOTOS.dishTwisterLlagosti,
  },

  // AMANIDES I PASTA (11 exact items)
  {
    id: 'amanida-de-nous',
    category: 'amanides',
    name: { ca: 'De Nous', es: 'De Nueces', en: 'Walnut Salad', fr: 'Aux Noix' },
    description: {
      ca: 'Enciam, pollastre rostit, formatge, bacon i nous.',
      es: 'Lechuga, pollo asado, queso, bacon y nueces.',
      en: 'Lettuce, roasted chicken, cheese, bacon, and walnuts.',
      fr: 'Laitue, poulet rôti, fromage, bacon et noix.',
    },
  },
  {
    id: 'amanida-verda',
    category: 'amanides',
    name: { ca: 'Verda', es: 'Verde', en: 'Green Salad', fr: 'Verte' },
    description: {
      ca: 'Fulles d’enciam, tomàquet, olives i ceba tendra.',
      es: 'Hojas de lechuga, tomate, aceitunas y cebolla tierna.',
      en: 'Lettuce leaves, tomato, olives, and spring onion.',
      fr: 'Feuilles de laitue, tomate, olives et oignon frais.',
    },
  },
  {
    id: 'amanida-marinera',
    category: 'amanides',
    name: { ca: 'Marinera', es: 'Marinera', en: 'Seafood Salad', fr: 'Marinera' },
    description: {
      ca: 'Enciam, formatge, york, surimi, ou dur, llagostins i salsa rosa.',
      es: 'Lechuga, queso, york, surimi, huevo duro, langostinos y salsa rosa.',
      en: 'Lettuce, cheese, ham, surimi, boiled egg, prawns, and Marie Rose sauce.',
      fr: 'Laitue, fromage, jambon blanc, surimi, œuf dur, crevettes et sauce cocktail.',
    },
  },
  {
    id: 'amanida-tonyina',
    category: 'amanides',
    name: { ca: 'De Tonyina', es: 'De Atún', en: 'Tuna Salad', fr: 'Au Thon' },
    description: {
      ca: 'Enciam, tomàquet, tonyina i olives.',
      es: 'Lechuga, tomate, atún y aceitunas.',
      en: 'Lettuce, tomato, tuna, and olives.',
      fr: 'Laitue, tomate, thon et olives.',
    },
  },
  {
    id: 'amanida-formatge-cabra',
    category: 'amanides',
    name: { ca: 'Formatge de cabra', es: 'Queso de cabra', en: 'Goat Cheese Salad', fr: 'Fromage de chèvre' },
    description: {
      ca: 'Enciam, fruits secs, pollastre, bacon, formatge de cabra i confitura de tomàquet.',
      es: 'Lechuga, frutos secos, pollo, bacon, queso de cabra y confitura de tomate.',
      en: 'Lettuce, nuts, chicken, bacon, goat cheese, and tomato jam.',
      fr: 'Laitue, fruits secs, poulet, bacon, chèvre et confiture de tomate.',
    },
    image: PHOTOS.dishAmanidaCabra,
  },
  {
    id: 'amanida-cabra-pesto',
    category: 'amanides',
    name: { ca: 'Formatge de cabra al Pesto', es: 'Queso de cabra al Pesto', en: 'Goat Cheese & Pesto', fr: 'Chèvre au Pesto' },
    description: {
      ca: 'Enciam, ametlles, tomàquet cherry, salsa pesto i formatge de cabra.',
      es: 'Lechuga, almendras, tomate cherry, salsa pesto y queso de cabra.',
      en: 'Lettuce, almonds, cherry tomatoes, pesto sauce, and goat cheese.',
      fr: 'Laitue, amandes, tomates cerises, sauce pesto et fromage de chèvre.',
    },
  },
  {
    id: 'pasta-snack',
    category: 'amanides',
    name: { ca: 'Pasta Snack', es: 'Pasta Snack', en: 'Snack Pasta', fr: 'Pâtes Snack' },
    description: {
      ca: 'Espirals tricolors, vinagreta suau d’olives, formatge i pernil.',
      es: 'Espirales tricolores, vinagreta suave de aceitunas, queso y jamón.',
      en: 'Tricolor spirals, mild olive vinaigrette, cheese, and ham.',
      fr: 'Spirales tricolores, vinaigrette douce aux olives, fromage et jambon.',
    },
  },
  {
    id: 'pasta-4-formatges',
    category: 'amanides',
    name: { ca: 'Pasta 4 formatges', es: 'Pasta 4 quesos', en: 'Four-cheese pasta', fr: 'Pâtes aux 4 fromages' },
    description: {
      ca: 'Pasta amb salsa cremosa de quatre formatges.',
      es: 'Pasta con salsa cremosa de cuatro quesos.',
      en: 'Pasta in a creamy four-cheese sauce.',
      fr: 'Pâtes avec sauce crémeuse aux quatre fromages.',
    },
  },
  {
    id: 'formatge-cabra-salmo',
    category: 'amanides',
    name: { ca: 'Formatge de cabra i salmó', es: 'Queso de cabra y salmón', en: 'Goat Cheese & Salmon', fr: 'Chèvre et saumon' },
    description: {
      ca: 'Enciam, tomàquet cherry, vinagreta suau, salmó fumat i formatge de cabra.',
      es: 'Lechuga, tomate cherry, vinagreta suave, salmón ahumado y queso de cabra.',
      en: 'Lettuce, cherry tomatoes, light vinaigrette, smoked salmon, and goat cheese.',
      fr: 'Laitue, tomates cerises, vinaigrette douce, saumon fumé et chèvre.',
    },
    image: PHOTOS.dishCabraSalmo,
  },
  {
    id: 'formatge-fresc-codony',
    category: 'amanides',
    name: { ca: 'Formatge fresc i codony', es: 'Queso fresco y membrillo', en: 'Fresh Cheese & Quince', fr: 'Fromage frais et coing' },
    description: {
      ca: 'Enciam, ametlles, codonyat i formatge fresc.',
      es: 'Lechuga, almendras, membrillo y queso fresco.',
      en: 'Lettuce, almonds, quince paste, and fresh cheese.',
      fr: 'Laitue, amandes, pâte de coing et fromage frais.',
    },
    image: PHOTOS.dishFormatgeFrescCodony,
  },
  {
    id: 'formatge-fresc',
    category: 'amanides',
    name: { ca: 'Formatge fresc', es: 'Queso fresco', en: 'Fresh Cheese Salad', fr: 'Fromage frais' },
    image: PHOTOS.dishFormatgeFresc,
  },

  // ENTREPANS (4)
  {
    id: 'entrepa-truita',
    category: 'entrepans',
    name: { ca: 'Entrepà de truita', es: 'Bocadillo de tortilla', en: 'Omelette sandwich', fr: 'Sandwich à l’omelette' },
    image: PHOTOS.dishEntrepaTruita,
  },
  {
    id: 'embotits-artesanals',
    category: 'entrepans',
    name: { ca: 'Embotits artesanals', es: 'Embutidos artesanales', en: 'Artisan cured meats sandwich', fr: 'Charcuterie artisanale' },
    image: PHOTOS.dishEmbotitsArtesanals,
  },
  {
    id: 'kebab',
    category: 'entrepans',
    name: { ca: 'Kebab', es: 'Kebab', en: 'Kebab sandwich', fr: 'Kebab' },
    image: PHOTOS.dishKebabStudio,
  },
  {
    id: 'tres-pisos',
    category: 'entrepans',
    name: { ca: 'Tres pisos', es: 'Tres pisos', en: 'Triple-decker club sandwich', fr: 'Sandwich trois étages' },
    image: PHOTOS.dishClubSandwich,
  },

  // PLATS COMBINATS (6 exact items)
  {
    id: 'pit-pollastre-ou-patates',
    category: 'plats',
    name: { ca: 'Pit de pollastre, ou i patates', es: 'Pechuga de pollo, huevo y patatas', en: 'Chicken breast, fried egg & fries', fr: 'Blanc de poulet, œuf et frites' },
  },
  {
    id: 'amanida-cabra-pollastre-cruixent',
    category: 'plats',
    name: {
      ca: 'Amanida de formatge de cabra amb pit de pollastre cruixent',
      es: 'Ensalada de queso de cabra con pechuga de pollo crujiente',
      en: 'Goat cheese salad with crispy chicken breast',
      fr: 'Salade de chèvre au blanc de poulet croustillant',
    },
  },
  {
    id: 'combinat-botifarra-llom-hamburguesa',
    category: 'plats',
    name: {
      ca: 'Combinat de Botifarra, llom o hamburguesa',
      es: 'Combinado de Butifarra, lomo o hamburguesa',
      en: 'Combo plate: Catalan sausage, pork loin, or burger',
      fr: 'Assiette combinée : boutifarre, longe ou burger',
    },
    description: {
      ca: 'Amanida, ou ferrat i patates.',
      es: 'Ensalada, huevo frito y patatas.',
      en: 'Salad, fried egg, and fries.',
      fr: 'Salade, œuf au plat et frites.',
    },
    image: PHOTOS.dishCombinedPlateBurger,
  },
  {
    id: 'mitjana-vedella-400',
    category: 'plats',
    name: { ca: 'Mitjana de vedella de 400 gr', es: 'Entrecot de ternera de 400 gr', en: '400g beef rib-eye steak', fr: 'Entrecôte de bœuf 400 g' },
    description: {
      ca: 'Amb patates o amanida verda.',
      es: 'Con patatas o ensalada verde.',
      en: 'Served with fries or green salad.',
      fr: 'Avec frites ou salade verte.',
    },
  },
  {
    id: 'mitjana-girona',
    category: 'plats',
    name: { ca: 'Mitjana de Girona amb patates', es: 'Entrecot de Girona con patatas', en: 'Girona beef steak with fries', fr: 'Entrecôte de Gérone aux frites' },
  },
  {
    id: 'patates-fingers-pollastre',
    category: 'plats',
    name: { ca: 'Patates amb fingers de pollastre', es: 'Patatas con fingers de pollo', en: 'Fries with chicken tenders', fr: 'Frites et aiguillettes de poulet' },
  },

  // POSTRES (7 exact items)
  {
    id: 'pastis-xocolata',
    category: 'postres',
    name: { ca: 'Pastís de xocolata (casolà)', es: 'Pastel de chocolate (casero)', en: 'Chocolate cake (homemade)', fr: 'Gâteau au chocolat (maison)' },
    image: PHOTOS.dishPastisXocolata,
  },
  {
    id: 'pastis-formatge',
    category: 'postres',
    name: { ca: 'Pastís de formatge (casolà)', es: 'Pastel de queso (casero)', en: 'Cheesecake (homemade)', fr: 'Gâteau au fromage (maison)' },
    image: PHOTOS.dishPastisFormatge,
  },
  {
    id: 'iogurt-la-fageda',
    category: 'postres',
    name: { ca: 'Iogurt natural de la Fageda', es: 'Yogur natural de la Fageda', en: 'La Fageda natural yogurt', fr: 'Yaourt nature La Fageda' },
  },
  {
    id: 'crepe-biscuit-xocolata',
    category: 'postres',
    name: { ca: 'Crèpe amb biscuit i xocolata', es: 'Crepe con biscuit y chocolate', en: 'Crepe with biscuit ice cream & chocolate', fr: 'Crêpe biscuit et chocolat' },
    image: PHOTOS.dishCrepeXocolata,
  },
  {
    id: 'flam-casa',
    category: 'postres',
    name: { ca: 'Flam de la casa', es: 'Flan de la casa', en: 'House flan', fr: 'Flan maison' },
    image: PHOTOS.dishFlamCasa,
  },
  {
    id: 'gelat-biscuit-xocolata',
    category: 'postres',
    name: { ca: 'Gelat de biscuit amb xocolata', es: 'Helado de biscuit con chocolate', en: 'Biscuit ice cream with chocolate', fr: 'Glace biscuit au chocolat' },
  },
  {
    id: 'coulant-xocolata',
    category: 'postres',
    name: { ca: 'Coulant de xocolata', es: 'Coulant de chocolate', en: 'Warm chocolate fondant', fr: 'Coulant au chocolat' },
    image: PHOTOS.dishCoulantXocolata,
  },

  // BEGUDES (10 exact items)
  {
    id: 'sangria',
    category: 'begudes',
    name: { ca: 'Sangria (1 l / ½ l)', es: 'Sangría (1 l / ½ l)', en: 'Sangria (1 L / ½ L)', fr: 'Sangria (1 l / ½ l)' },
  },
  {
    id: 'tisana-cava',
    category: 'begudes',
    name: { ca: 'Tisana de cava (1 l / ½ l)', es: 'Tisana de cava (1 l / ½ l)', en: 'Cava sangria (1 L / ½ L)', fr: 'Tisane de cava (1 l / ½ l)' },
  },
  {
    id: 'lambrusco-rosat',
    category: 'begudes',
    name: { ca: 'Lambrusco rosat', es: 'Lambrusco rosado', en: 'Rosé Lambrusco', fr: 'Lambrusco rosé' },
  },
  {
    id: 'vi-blanc-penedes',
    category: 'begudes',
    name: { ca: 'Vi Blanc de l’any (Penedès)', es: 'Vino Blanco del año (Penedès)', en: 'Young white wine (Penedès)', fr: 'Vin blanc de l’année (Penedès)' },
  },
  {
    id: 'enate-negre',
    category: 'begudes',
    name: { ca: 'Enate Cabernet Sauvignon – Merlot (negre)', es: 'Enate Cabernet Sauvignon – Merlot (tinto)', en: 'Enate Cabernet Sauvignon – Merlot (red)', fr: 'Enate Cabernet Sauvignon – Merlot (rouge)' },
  },
  {
    id: 'enate-rosat',
    category: 'begudes',
    name: { ca: 'Enate Cabernet Sauvignon (rosat)', es: 'Enate Cabernet Sauvignon (rosado)', en: 'Enate Cabernet Sauvignon (rosé)', fr: 'Enate Cabernet Sauvignon (rosé)' },
  },
  {
    id: 'rosat-casa',
    category: 'begudes',
    name: { ca: 'Rosat de la casa (1/5 l / ¾ l)', es: 'Rosado de la casa (1/5 l / ¾ l)', en: 'House rosé (1/5 L / ¾ L)', fr: 'Rosé maison (1/5 l / ¾ l)' },
  },
  {
    id: 'cune-crianca',
    category: 'begudes',
    name: { ca: 'Cune criança', es: 'Cune crianza', en: 'Cune Crianza', fr: 'Cune Crianza' },
  },
  {
    id: 'negre-casa',
    category: 'begudes',
    name: { ca: 'Negre de la casa', es: 'Tinto de la casa', en: 'House red wine', fr: 'Rouge maison' },
  },
  {
    id: 'protos-roble',
    category: 'begudes',
    name: { ca: 'Protos “Roble”', es: 'Protos “Roble”', en: 'Protos “Roble”', fr: 'Protos « Roble »' },
  },
];

/**
 * Galeria fotogràfica real per al mur visual amb lightbox.
 */
export const GALLERY_PHOTOS: PhotoAsset[] = [
  {
    id: 'g-braves',
    src: PHOTOS.dishBraves,
    alt: {
      ca: 'Patates braves acabades de fer amb salsa',
      es: 'Patatas bravas recién hechas con salsa',
      en: 'Freshly fried patatas bravas with dipping sauce',
      fr: 'Patatas braves croustillantes avec sauce',
    },
    caption: {
      ca: 'Tapes · Patates braves',
      es: 'Tapas · Patatas bravas',
      en: 'Tapas · Patatas bravas',
      fr: 'Tapas · Patatas braves',
    },
    category: 'tapes',
    aspect: 'landscape',
  },
  {
    id: 'g-tres-pisos',
    src: PHOTOS.dishClubSandwich,
    alt: {
      ca: 'Entrepà Tres pisos de pa torrat amb pollastre, enciam i tomàquet',
      es: 'Sándwich Tres pisos de pan tostado con pollo, lechuga y tomate',
      en: 'Toasted triple-decker club sandwich with chicken, lettuce, and tomato',
      fr: 'Sandwich trois étages grillé au poulet, laitue et tomate',
    },
    caption: {
      ca: 'Entrepans · Tres pisos',
      es: 'Bocadillos · Tres pisos',
      en: 'Sandwiches · Triple-decker club sandwich',
      fr: 'Sandwichs · Sandwich trois étages',
    },
    category: 'entrepans',
    aspect: 'landscape',
  },
  {
    id: 'g-salmon-salad',
    src: PHOTOS.dishSalmonSalad,
    alt: {
      ca: 'Amanida de formatge fresc, salmó fumat i fruits secs',
      es: 'Ensalada de queso fresco, salmón ahumado y frutos secos',
      en: 'Salad with fresh cheese, smoked salmon, and toasted nuts',
      fr: 'Salade au fromage frais, saumon fumé et fruits secs',
    },
    caption: {
      ca: 'Amanides · Formatge de cabra i salmó',
      es: 'Ensaladas · Queso de cabra y salmón',
      en: 'Salads · Goat cheese & salmon',
      fr: 'Salades · Chèvre et saumon',
    },
    category: 'amanides',
    aspect: 'landscape',
  },
  {
    id: 'g-combined-plate',
    src: PHOTOS.dishCombinedPlate,
    alt: {
      ca: 'Plat combinat de llom a la planxa amb patates fregides i amanida',
      es: 'Plato combinado de lomo a la plancha con patatas fritas y ensalada',
      en: 'Combo plate with grilled pork loin, fries, and fresh salad',
      fr: 'Assiette combinée d’échine grillée, frites et salade',
    },
    caption: {
      ca: 'Plats · Plats combinats',
      es: 'Platos · Platos combinados',
      en: 'Plates · Combo plates',
      fr: 'Plats · Assiettes combinées',
    },
    category: 'plats',
    aspect: 'landscape',
  },
  {
    id: 'g-assortit-tapes',
    src: PHOTOS.dishAssortitTapes,
    alt: {
      ca: 'Assortit de tapes amb pinxos, croquetes, calamars, nuggets, sticks de mozzarel·la, twisters de llagostí, triangles de brie i xampinyons',
      es: 'Surtido de tapas con pinchos, croquetas, calamares, nuggets, sticks de mozzarella, twisters de langostino, triángulos de brie y champiñones',
      en: 'Assorted tapas platter with skewers, croquettes, calamari, nuggets, mozzarella sticks, prawn twisters, brie triangles, and mushrooms',
      fr: 'Assortiment de tapas avec brochettes, croquettes, calamars, nuggets, bâtonnets de mozzarella, twisters de gambas, triangles de brie et champignons',
    },
    caption: {
      ca: 'Tapes · Assortit de tapes',
      es: 'Tapas · Surtido de tapas',
      en: 'Tapas · Assorted tapas platter',
      fr: 'Tapas · Assortiment de tapas',
    },
    category: 'tapes',
    aspect: 'landscape',
  },
  {
    id: 'g-pastis-xocolata',
    src: PHOTOS.dishPastisXocolata,
    alt: {
      ca: 'Porció de pastís de xocolata casolà amb cobertura desfeta de xocolata negra',
      es: 'Porción de pastel de chocolate casero con cobertura fundida de chocolate negro',
      en: 'Slice of homemade chocolate cake drizzled with dark chocolate ganache',
      fr: 'Part de gâteau au chocolat maison nappé de chocolat noir fondant',
    },
    caption: {
      ca: 'Postres · Pastís de xocolata (casolà)',
      es: 'Postres · Pastel de chocolate (casero)',
      en: 'Desserts · Chocolate cake (homemade)',
      fr: 'Desserts · Gâteau au chocolat (maison)',
    },
    category: 'postres',
    aspect: 'landscape',
  },
  {
    id: 'g-kebab',
    src: PHOTOS.dishKebabStudio,
    alt: {
      ca: 'Entrepà de kebab en pa artesanal cruixent amb enciam i salsa blanca',
      es: 'Bocadillo de kebab en pan artesanal crujiente con lechuga y salsa blanca',
      en: 'Kebab sandwich on crusty artisan bread with lettuce and white sauce',
      fr: 'Sandwich kebab dans du pain artisanal croustillant avec laitue et sauce blanche',
    },
    caption: {
      ca: 'Entrepans · Kebab',
      es: 'Bocadillos · Kebab',
      en: 'Sandwiches · Kebab',
      fr: 'Sandwichs · Kebab',
    },
    category: 'entrepans',
    aspect: 'landscape',
  },
  {
    id: 'g-crepe-xocolata',
    src: PHOTOS.dishCrepeXocolata,
    alt: {
      ca: 'Crèpe enrotllat amb gelat de biscuit i salsa de xocolata calenta',
      es: 'Crepe enrollado con helado de biscuit y salsa de chocolate caliente',
      en: 'Rolled crepe filled with biscuit ice cream and warm chocolate sauce',
      fr: 'Crêpe roulée à la glace biscuit et sauce au chocolat chaude',
    },
    caption: {
      ca: 'Postres · Crèpe amb biscuit i xocolata',
      es: 'Postres · Crepe con biscuit y chocolate',
      en: 'Desserts · Crepe with biscuit ice cream & chocolate',
      fr: 'Desserts · Crêpe biscuit et chocolat',
    },
    category: 'postres',
    aspect: 'landscape',
  },
  {
    id: 'g-combined-plate-burger',
    src: PHOTOS.dishCombinedPlateBurger,
    alt: {
      ca: 'Plat combinat d’hamburguesa amb ou ferrat, patates fregides i amanida',
      es: 'Plato combinado de hamburguesa con huevo frito, patatas fritas y ensalada',
      en: 'Combo plate with grilled burger patty, fried egg, fries, and salad',
      fr: 'Assiette combinée de burger, œuf au plat, frites et salade',
    },
    caption: {
      ca: 'Plats · Combinat d’hamburguesa',
      es: 'Platos · Combinado de hamburguesa',
      en: 'Plates · Burger combo plate',
      fr: 'Plats · Assiette combinée burger',
    },
    category: 'plats',
    aspect: 'landscape',
  },
  {
    id: 'g-amanida-cabra',
    src: PHOTOS.dishAmanidaCabra,
    alt: {
      ca: 'Amanida de formatge de cabra amb pollastre, bacon, fruits secs i confitura de tomàquet',
      es: 'Ensalada de queso de cabra con pollo, bacon, frutos secos y confitura de tomate',
      en: 'Goat cheese salad with chicken, bacon, nuts, and tomato jam',
      fr: 'Salade de fromage de chèvre au poulet, bacon, fruits secs et confiture de tomate',
    },
    caption: {
      ca: 'Amanides · Formatge de cabra',
      es: 'Ensaladas · Queso de cabra',
      en: 'Salads · Goat Cheese Salad',
      fr: 'Salades · Fromage de chèvre',
    },
    category: 'amanides',
    aspect: 'landscape',
  },
  {
    id: 'g-formatge-fresc-codony',
    src: PHOTOS.dishFormatgeFrescCodony,
    alt: {
      ca: 'Amanida de formatge fresc a daus amb codonyat, ametlles i enciam',
      es: 'Ensalada de queso fresco en dados con membrillo, almendras y lechuga',
      en: 'Fresh cheese salad with diced quince paste, almonds, and lettuce',
      fr: 'Salade de fromage frais en dés avec pâte de coing, amandes et laitue',
    },
    caption: {
      ca: 'Amanides · Formatge fresc i codony',
      es: 'Ensaladas · Queso fresco y membrillo',
      en: 'Salads · Fresh Cheese & Quince',
      fr: 'Salades · Fromage frais et coing',
    },
    category: 'amanides',
    aspect: 'landscape',
  },
  {
    id: 'g-formatge-fresc',
    src: PHOTOS.dishFormatgeFresc,
    alt: {
      ca: 'Amanida de formatge fresc amb tomàquet, enciam i olives',
      es: 'Ensalada de queso fresco con tomate, lechuga y aceitunas',
      en: 'Fresh cheese salad with sliced tomato, lettuce, and olives',
      fr: 'Salade de fromage frais avec tomate, laitue et olives',
    },
    caption: {
      ca: 'Amanides · Formatge fresc',
      es: 'Ensaladas · Queso fresco',
      en: 'Salads · Fresh Cheese Salad',
      fr: 'Salades · Fromage frais',
    },
    category: 'amanides',
    aspect: 'landscape',
  },
  {
    id: 'g-cabra-salmo',
    src: PHOTOS.dishCabraSalmo,
    alt: {
      ca: 'Amanida de formatge de cabra i salmó fumat amb tomàquet cherry i enciam',
      es: 'Ensalada de queso de cabra y salmón ahumado con tomate cherry y lechuga',
      en: 'Goat cheese and smoked salmon salad with cherry tomatoes and lettuce',
      fr: 'Salade de fromage de chèvre et saumon fumé avec tomates cerises et laitue',
    },
    caption: {
      ca: 'Amanides · Formatge de cabra i salmó',
      es: 'Ensaladas · Queso de cabra y salmón',
      en: 'Salads · Goat Cheese & Salmon',
      fr: 'Salades · Chèvre et saumon',
    },
    category: 'amanides',
    aspect: 'landscape',
  },
  {
    id: 'g-twister-llagosti',
    src: PHOTOS.dishTwisterLlagosti,
    alt: {
      ca: 'Twisters cruixents de llagostí servits en plat blanc',
      es: 'Twisters crujientes de langostino servidos en plato blanco',
      en: 'Crispy prawn twisters served on a white plate',
      fr: 'Twisters croustillants de gambas servis sur assiette blanche',
    },
    caption: {
      ca: 'Tapes · Twister de llagostí',
      es: 'Tapas · Twister de langostino',
      en: 'Tapas · Crispy prawn twisters',
      fr: 'Tapas · Twister de gambas',
    },
    category: 'tapes',
    aspect: 'landscape',
  },
  {
    id: 'g-sticks-mozzarella',
    src: PHOTOS.dishSticksMozzarella,
    alt: {
      ca: 'Sticks de mozzarel·la arrebossats amb salsa',
      es: 'Sticks de mozzarella rebozados con salsa',
      en: 'Breaded mozzarella sticks with dipping sauce',
      fr: 'Bâtonnets de mozzarella panés avec sauce',
    },
    caption: {
      ca: 'Tapes · Sticks de mozzarel·la',
      es: 'Tapas · Sticks de mozzarella',
      en: 'Tapas · Mozzarella sticks',
      fr: 'Tapas · Bâtonnets de mozzarella',
    },
    category: 'tapes',
    aspect: 'landscape',
  },
  {
    id: 'g-croquetes-bacalla',
    src: PHOTOS.dishCroquetesBacalla,
    alt: {
      ca: 'Croquetes de bacallà daurades acabades de fregir',
      es: 'Croquetas de bacalao doradas recién fritas',
      en: 'Golden freshly fried cod croquettes',
      fr: 'Croquettes de morue dorées tout juste frites',
    },
    caption: {
      ca: 'Tapes · Croquetes de bacallà',
      es: 'Tapas · Croquetas de bacalao',
      en: 'Tapas · Cod croquettes',
      fr: 'Tapas · Croquettes de morue',
    },
    category: 'tapes',
    aspect: 'landscape',
  },
  {
    id: 'g-minitriangles-brie',
    src: PHOTOS.dishMinitrianglesBrie,
    alt: {
      ca: 'Minitriangles de formatge brie arrebossats i cruixents',
      es: 'Minitriángulos de queso brie rebozados y crujientes',
      en: 'Crispy breaded brie mini triangles',
      fr: 'Mini-triangles de fromage brie panés et croustillants',
    },
    caption: {
      ca: 'Tapes · Minitriangles de brie',
      es: 'Tapas · Minitriángulos de brie',
      en: 'Tapas · Brie mini triangles',
      fr: 'Tapas · Mini-triangles de brie',
    },
    category: 'tapes',
    aspect: 'landscape',
  },
  {
    id: 'g-nuggets-pollastre',
    src: PHOTOS.dishNuggetsPollastre,
    alt: {
      ca: 'Nuggets de pollastre cruixents amb salsa barbacoa',
      es: 'Nuggets de pollo crujientes con salsa barbacoa',
      en: 'Crispy chicken nuggets with barbecue sauce',
      fr: 'Nuggets de poulet croustillants avec sauce barbecue',
    },
    caption: {
      ca: 'Tapes · Nuggets de pollastre',
      es: 'Tapas · Nuggets de pollo',
      en: 'Tapas · Chicken nuggets',
      fr: 'Tapas · Nuggets de poulet',
    },
    category: 'tapes',
    aspect: 'landscape',
  },
  {
    id: 'g-aletes-pollastre',
    src: PHOTOS.dishAletesPollastre,
    alt: {
      ca: 'Aletes de pollastre daurades i cruixents servides en plat blanc',
      es: 'Alitas de pollo doradas y crujientes servidas en plato blanco',
      en: 'Golden crispy chicken wings served on a white plate',
      fr: 'Ailes de poulet dorées et croustillantes servies sur assiette blanche',
    },
    caption: {
      ca: 'Tapes · Aletes de pollastre',
      es: 'Tapas · Alitas de pollo',
      en: 'Tapas · Chicken wings',
      fr: 'Tapas · Ailes de poulet',
    },
    category: 'tapes',
    aspect: 'landscape',
  },
  {
    id: 'g-embotits-artesanals',
    src: PHOTOS.dishEmbotitsArtesanals,
    alt: {
      ca: 'Selecció d’embotits artesanals catalans',
      es: 'Selección de embutidos artesanales catalanes',
      en: 'Selection of artisan Catalan cured meats',
      fr: 'Sélection de charcuterie artisanale catalane',
    },
    caption: {
      ca: 'Entrepans · Embotits artesanals',
      es: 'Bocadillos · Embutidos artesanales',
      en: 'Sandwiches · Artisan cured meats',
      fr: 'Sandwichs · Charcuterie artisanale',
    },
    category: 'entrepans',
    aspect: 'landscape',
  },
  {
    id: 'g-entrepa-truita',
    src: PHOTOS.dishEntrepaTruita,
    alt: {
      ca: 'Entrepà de truita a la francesa en pa amb tomàquet',
      es: 'Bocadillo de tortilla a la francesa en pan con tomate',
      en: 'French omelette sandwich on tomato-rubbed bread',
      fr: 'Sandwich à l’omelette sur pain frotté à la tomate',
    },
    caption: {
      ca: 'Entrepans · Entrepà de truita',
      es: 'Bocadillos · Bocadillo de tortilla',
      en: 'Sandwiches · Omelette sandwich',
      fr: 'Sandwichs · Sandwich à l’omelette',
    },
    category: 'entrepans',
    aspect: 'landscape',
  },
  {
    id: 'g-flam-casa',
    src: PHOTOS.dishFlamCasa,
    alt: {
      ca: 'Flam casolà amb caramel líquid servit en plat blanc',
      es: 'Flan casero con caramelo líquido servido en plato blanco',
      en: 'Homemade flan with caramel sauce on a white plate',
      fr: 'Flan maison au caramel servi sur assiette blanche',
    },
    caption: {
      ca: 'Postres · Flam de la casa',
      es: 'Postres · Flan de la casa',
      en: 'Desserts · House flan',
      fr: 'Desserts · Flan maison',
    },
    category: 'postres',
    aspect: 'landscape',
  },
  {
    id: 'g-coulant-xocolata',
    src: PHOTOS.dishCoulantXocolata,
    alt: {
      ca: 'Coulant de xocolata acompanyat de nata muntada',
      es: 'Coulant de chocolate acompañado de nata montada',
      en: 'Warm chocolate fondant served with whipped cream',
      fr: 'Coulant au chocolat accompagné de crème fouettée',
    },
    caption: {
      ca: 'Postres · Coulant de xocolata',
      es: 'Postres · Coulant de chocolate',
      en: 'Desserts · Warm chocolate fondant',
      fr: 'Desserts · Coulant au chocolat',
    },
    category: 'postres',
    aspect: 'landscape',
  },
  {
    id: 'g-pastis-formatge',
    src: PHOTOS.dishPastisFormatge,
    alt: {
      ca: 'Porció de pastís de formatge casolà amb pell de taronja',
      es: 'Porción de pastel de queso casero con piel de naranja',
      en: 'Slice of homemade cheesecake garnished with orange peel',
      fr: 'Part de gâteau au fromage maison avec zeste d’orange',
    },
    caption: {
      ca: 'Postres · Pastís de formatge (casolà)',
      es: 'Postres · Pastel de queso (casero)',
      en: 'Desserts · Cheesecake (homemade)',
      fr: 'Desserts · Gâteau au fromage (maison)',
    },
    category: 'postres',
    aspect: 'landscape',
  },
];
