import type { DishCategory, GalleryFilter, Locale, PageId } from '../types';

export interface TranslationPack {
  nav: Record<PageId, string>;
  menuOpen: string;
  menuClose: string;
  callNow: string;
  copyPhone: string;
  copyEmail: string;
  copied: string;
  backToTop: string;
  otherSectionsTitle: string;
  otherSectionsSubtitle: string;
  skipToContent: string;
  marqueeItems: string[];
  hero: {
    eyebrow: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    stripAddress: string;
    stripPrice: string;
    stripHours: string;
    stripContact: string;
    locationNote: string;
    prevSlide: string;
    nextSlide: string;
    goToSlide: (n: number) => string;
  };
  home: {
    heritageLabel: string;
    heritageTitle: string;
    heritageBody: string;
    heritageCta: string;
    motto: string;
    spacesLabel: string;
    spacesTitle: string;
    spacesSubtitle: string;
    spacesCta: string;
    dishesLabel: string;
    dishesTitle: string;
    dishesSubtitle: string;
    dishesCta: string;
    servicesLabel: string;
    servicesTitle: string;
    servicesCta: string;
  };
  history: {
    pageLabel: string;
    pageTitle: string;
    lead: string;
    motto: string;
    yearsLabel: string;
    timelineHeading: string;
    timelineInstruction: string;
    archiveHeading: string;
    archiveSubtitle: string;
    foundedCardLabel: string;
    familyCardLabel: string;
    familyCardValue: string;
    generationCardLabel: string;
    generationCardValue: string;
    stickyTitle: string;
    statusPending: string;
    statusActive: string;
    statusCompleted: string;
    moreDetails: string;
    hideDetails: string;
  };
  spaces: {
    pageLabel: string;
    pageTitle: string;
    lead: string;
    servicesHeading: string;
    servicesSubtitle: string;
    servicesList: {
      title: string;
      description: string;
    }[];
    viewPhoto: string;
  };
  gallery: {
    pageLabel: string;
    pageTitle: string;
    lead: string;
    filterLabel: string;
    filters: Record<GalleryFilter, string>;
    categories: Record<DishCategory, string>;
    photosHeading: string;
    dishesHeading: string;
    dishCount: (n: number) => string;
    openLightbox: string;
    noPhotosForCategory: string;
    withPhotoLabel: string;
    menuNote: string;
    allergenTitle: string;
    allergenNote: string;
    lightboxPrev: string;
    lightboxNext: string;
    lightboxClose: string;
  };
  reviews: {
    eyebrow: string;
    title: string;
    countLabel: (n: number) => string;
    topicsLabel: string;
    ownerNoteLabel: string;
    googleCta: string;
    tripAdvisorCta: string;
    originalLanguageNote: string;
    prevReview: string;
    nextReview: string;
    goToReview: (n: number) => string;
  };
  contact: {
    pageLabel: string;
    pageTitle: string;
    lead: string;
    hoursHeading: string;
    addressHeading: string;
    addressDirections: string;
    openMaps: string;
    phoneHeading: string;
    phoneHint: string;
    emailHeading: string;
    emailHint: string;
    socialsHeading: string;
    socialsHint: string;
    guidesHeading: string;
    guidesHint: string;
    tripAdvisorLabel: string;
    ohGarrotxaLabel: string;
  };
  footer: {
    tagline: string;
    hoursTitle: string;
    contactTitle: string;
    navigationTitle: string;
    rights: string;
  };
  assistant: {
    eyebrow: string;
    title: string;
    subtitle: string;
    navLabel: string;
    openButton: string;
    closeButton: string;
    placeholder: string;
    sendButton: string;
    clearButton: string;
    thinking: string;
    welcome: string;
    errorGeneric: string;
    errorQuotaDaily: string;
    quotaPlaceholder: string;
    prompts: string[];
  };
}

export const LOCALE_LABELS: Record<Locale, string> = {
  ca: 'CA',
  es: 'ES',
  en: 'EN',
  fr: 'FR',
};

export const LOCALE_NAMES: Record<Locale, string> = {
  ca: 'Català',
  es: 'Castellà',
  en: 'English',
  fr: 'Français',
};

export const TRANSLATIONS: Record<Locale, TranslationPack> = {
  ca: {
    nav: {
      home: 'Inici',
      history: "L'Snack",
      spaces: 'Espais',
      gallery: 'Carta',
      contact: 'Horari i Contacte',
    },
    menuOpen: 'Obrir menú',
    menuClose: 'Tancar menú',
    callNow: 'Trucar',
    copyPhone: 'Copiar telèfon',
    copyEmail: 'Copiar correu',
    copied: 'Copiat',
    backToTop: 'Amunt',
    otherSectionsTitle: 'Veure els altres apartats',
    otherSectionsSubtitle: 'Trieu una altra secció:',
    skipToContent: 'Saltar al contingut principal',
    marqueeItems: [
      'SNACK BAR TORRENT',
      'PA ARTESANAL',
      'FORN DE LLENYA',
      'AMER DES DE 1968',
      'TAPES I PLATS COMBINATS',
    ],
    hero: {
      eyebrow: 'Plaça Carme Grau, 2 · Amer, Girona · Des de 1968',
      subtitle: 'Cuina propera, tapes, entrepans i plats combinats.',
      ctaPrimary: 'Veure la carta i galeria',
      ctaSecondary: 'Horari i contacte',
      stripAddress: 'Adreça',
      stripPrice: 'Rang de preus',
      stripHours: 'Horari',
      stripContact: 'Contacte i reserves',
      locationNote: 'Just al semàfor · Prop de la parada de bus',
      prevSlide: 'Foto anterior',
      nextSlide: 'Foto següent',
      goToSlide: (n: number) => `Anar a la foto ${n}`,
    },
    home: {
      heritageLabel: 'Història familiar',
      heritageTitle: 'Des del 21 de juny de 1968 al centre d’Amer',
      heritageBody:
        'Inaugurat per la família Torrent-Lanchas i avui en mans de la segona generació. Apostem per la qualitat dels productes, la innovació, la comoditat i el tracte proper de sempre.',
      heritageCta: "Descobrir L'Snack",
      motto: 'Més de 50 anys al servei del client',
      spacesLabel: 'Els nostres espais',
      spacesTitle: 'Espais interiors i terrassa exterior',
      spacesSubtitle:
        'Comptem amb dos amplis menjadors interiors amb barra completa i una terrassa ombrívola a la Plaça Carme Grau, pensats per gaudir d’un esmorzar, un vermut o un àpat en bona companyia.',
      spacesCta: 'Veure tots els espais',
      dishesLabel: 'La nostra cuina',
      dishesTitle: 'Tapes, amanides, entrepans, plats i postres',
      dishesSubtitle:
        'Una carta completa amb 46 propostes entre tapes, amanides i pasta, entrepans, plats combinats, postres i begudes.',
      dishesCta: 'Veure tota la carta',
      servicesLabel: 'Serveis durant tot el dia',
      servicesTitle: 'Del primer esmorzar als sopars de colla',
      servicesCta: 'Consultar tots els serveis',
    },
    history: {
      pageLabel: '1968 – Actualitat',
      pageTitle: "L'Snack",
      lead: 'Inaugurat el 21 de juny de 1968 per la família Torrent-Lanchas a Amer. Actualment en mans de la segona generació, apostant per la qualitat dels productes, la innovació, la comoditat i el servei al client.',
      motto: 'Més de 50 anys al servei del client',
      yearsLabel: 'anys d’història',
      timelineHeading: 'Trajectòria (1968 – Actualitat)',
      timelineInstruction: 'Feu scroll cap avall per completar la trajectòria o premeu qualsevol etapa:',
      archiveHeading: 'Arxiu històric',
      archiveSubtitle: 'Tres mirades a l’evolució del local al llarg de les dècades.',
      foundedCardLabel: 'Data d’inauguració',
      familyCardLabel: 'Família fundadora',
      familyCardValue: 'Família Torrent-Lanchas',
      generationCardLabel: 'Direcció actual',
      generationCardValue: 'Segona generació',
      stickyTitle: "L'Snack · Història",
      statusPending: 'Pendent',
      statusActive: 'Etapa activa',
      statusCompleted: 'Completada',
      moreDetails: 'Veure més detalls',
      hideDetails: 'Amagar detalls',
    },
    spaces: {
      pageLabel: 'Instal·lacions',
      pageTitle: 'Espais i Serveis',
      lead: 'Disposem de 2 amplis menjadors interiors i la terrassa exterior a la Plaça Carme Grau.',
      servicesHeading: 'Serveis durant tot el dia',
      servicesSubtitle: 'Cuina oberta i opcions pensades per a cada moment.',
      servicesList: [
        {
          title: 'Esmorzars',
          description: 'Per començar el dia amb energia: cafès, pastes i entrepans acabats de fer.',
        },
        {
          title: 'Dinars',
          description: 'Cuina casolana, variada i equilibrada en un ambient tranquil al centre del poble.',
        },
        {
          title: 'Plat del dia',
          description: 'Proposta diària elaborada amb productes de temporada i servei àgil.',
        },
        {
          title: 'Menús per a colles',
          description: 'Opcions tancades i flexibles pensades per a grups d’amics, associacions i famílies.',
        },
        {
          title: 'Menjar per emportar',
          description: 'Tapes, entrepans i plats preparats per recollir i gaudir a casa o a la ruta.',
        },
      ],
      viewPhoto: 'Ampliar foto',
    },
    gallery: {
      pageLabel: 'Carta i fotografia',
      pageTitle: 'Galeria i Carta',
      lead: 'Exploreu totes les nostres tapes, amanides, entrepans, plats combinats i postres.',
      filterLabel: 'Filtrar per categoria',
      filters: {
        all: 'Veure tots',
        amanides: 'Amanides i pasta',
        entrepans: 'Entrepans',
        plats: 'Plats combinats',
        postres: 'Postres',
        tapes: 'Tapes',
        begudes: 'Begudes',
      },
      categories: {
        tapes: 'Tapes',
        amanides: 'Amanides i pasta',
        entrepans: 'Entrepans',
        plats: 'Plats combinats',
        postres: 'Postres',
        begudes: 'Begudes',
      },
      photosHeading: 'Fotografies destacades',
      dishesHeading: 'Carta completa de plats',
      dishCount: (n: number) => `${n} ${n === 1 ? 'plat' : 'plats'}`,
      openLightbox: 'Veure imatge gran',
      noPhotosForCategory: 'Mostrant la llista completa d’aquesta categoria a continuació.',
      withPhotoLabel: 'Foto disponible',
      menuNote: 'Per a menús per a colles o encàrrecs per emportar, pregunteu-nos directament o truqueu al 972 43 00 73.',
      allergenTitle: 'Al·lèrgens i intoleràncies',
      allergenNote: 'Tot el menjar per a persones amb al·lèrgies o intoleràncies es fa a traça: la cuina no barreja altres aliments durant l’elaboració. Aviseu sempre el personal en fer la comanda o truqueu al 972 43 00 73.',
      lightboxPrev: 'Foto anterior',
      lightboxNext: 'Foto següent',
      lightboxClose: 'Tancar (ESC)',
    },
    reviews: {
      eyebrow: 'Ressenyes reals de Google',
      title: 'Què diuen els nostres clients',
      countLabel: (n: number) => `Basat en ${n} ressenyes a Google`,
      topicsLabel: 'Més esmentat pels clients',
      ownerNoteLabel: 'Resposta del restaurant',
      googleCta: 'Llegir totes les ressenyes a Google',
      tripAdvisorCta: 'Veure a TripAdvisor',
      originalLanguageNote: 'Ressenyes mostrades en el seu idioma original.',
      prevReview: 'Ressenya anterior',
      nextReview: 'Ressenya següent',
      goToReview: (n: number) => `Anar a la ressenya ${n}`,
    },
    contact: {
      pageLabel: 'Visiteu-nos a Amer',
      pageTitle: 'Horari i Contacte',
      lead: 'Som al centre d’Amer, just al semàfor i prop de la parada de bus. Reservar taula o demanar informació per a grups és molt senzill.',
      hoursHeading: 'Horari d’obertura',
      addressHeading: 'Adreça i com arribar',
      addressDirections: 'Al centre del poble, just al semàfor i prop de la parada de bus.',
      openMaps: 'Obrir ubicació a Google Maps',
      phoneHeading: 'Telèfon de contacte i reserves',
      phoneHint: 'Premeu per trucar directament o copieu el número.',
      emailHeading: 'Correu electrònic',
      emailHint: 'Per a consultes, encàrrecs o pressupostos per a grups.',
      socialsHeading: 'Xarxes socials',
      socialsHint: 'Seguiu les novetats i els plats del dia.',
      guidesHeading: 'Valoracions i guies',
      guidesHint: 'Consulteu la nostra fitxa i opinions a plataformes externes.',
      tripAdvisorLabel: 'Veure a TripAdvisor',
      ohGarrotxaLabel: 'Fitxa a OH! Garrotxa',
    },
    footer: {
      tagline: 'Més de 50 anys al servei del client al centre d’Amer.',
      hoursTitle: 'Horari',
      contactTitle: 'Contacte',
      navigationTitle: 'Seccions',
      rights: 'Snack Bar Torrent · Amer, Girona.',
    },
    assistant: {
      eyebrow: 'Assistent intel·ligent · Snack Bar Torrent',
      title: 'En què et podem ajudar?',
      subtitle:
        'Pregunta qualsevol cosa sobre la carta, ingredients, vins, al·lèrgens, horaris, reserves per a grups o recomanacions per a la teva visita a Amer.',
      navLabel: 'Assistent IA',
      openButton: 'Assistent',
      closeButton: 'Tancar xat',
      placeholder: 'Escriu la teva pregunta sobre plats, horaris, reserves, grups...',
      sendButton: 'Enviar',
      clearButton: 'Nova conversa',
      thinking: 'Pensant la millor resposta...',
      welcome:
        'Hola! Sóc l’assistent de Snack Bar Torrent. Et puc recomanar plats i vins de la nostra carta, resoldre dubtes d’ingredients o al·lèrgens, informar-te de l’horari exacte o proposar-te un pla a Amer.',
      errorGeneric:
        "En aquest moment l'assistent no està disponible, torna a provar demà. Si tens qualsevol dubte o vols reservar, truca'ns al 972 43 00 73 o escriu-nos a lluiscornet@hotmail.com.",
      errorQuotaDaily:
        "No es poden enviar més missatges avui perquè s'ha arribat al límit diari de consultes. Torna-ho a provar demà. Si tens qualsevol dubte o vols reservar, truca'ns al 972 43 00 73 o escriu-nos a lluiscornet@hotmail.com.",
      quotaPlaceholder: 'Límit diari assolit · Torna demà',
      prompts: [
        'Recomana’m un sopar per a 2 persones',
        'Quines amanides i postres teniu?',
        'Quin horari feu i com puc reservar?',
        'Quines tapes recomaneu per compartir?',
        'Quin vi combina amb la mitjana de vedella?',
        'Quines opcions vegetarianes hi ha?',
      ],
    },
  },

  es: {
    nav: {
      home: 'Inicio',
      history: "L'Snack",
      spaces: 'Espacios',
      gallery: 'Carta',
      contact: 'Horario y Contacto',
    },
    menuOpen: 'Abrir menú',
    menuClose: 'Cerrar menú',
    callNow: 'Llamar',
    copyPhone: 'Copiar teléfono',
    copyEmail: 'Copiar correo',
    copied: 'Copiado',
    backToTop: 'Subir',
    otherSectionsTitle: 'Ver los otros apartados',
    otherSectionsSubtitle: 'Elija otra sección:',
    skipToContent: 'Saltar al contenido principal',
    marqueeItems: [
      'SNACK BAR TORRENT',
      'PAN ARTESANAL',
      'HORNO DE LEÑA',
      'AMER DESDE 1968',
      'TAPAS Y PLATOS COMBINADOS',
    ],
    hero: {
      eyebrow: 'Plaça Carme Grau, 2 · Amer, Girona · Desde 1968',
      subtitle: 'Cocina cercana, tapas, bocadillos y platos combinados.',
      ctaPrimary: 'Ver carta y galería',
      ctaSecondary: 'Horario y contacto',
      stripAddress: 'Dirección',
      stripPrice: 'Rango de precios',
      stripHours: 'Horario',
      stripContact: 'Contacto y reservas',
      locationNote: 'Justo en el semáforo · Cerca de la parada de bus',
      prevSlide: 'Foto anterior',
      nextSlide: 'Foto siguiente',
      goToSlide: (n: number) => `Ir a la foto ${n}`,
    },
    home: {
      heritageLabel: 'Historia familiar',
      heritageTitle: 'Desde el 21 de junio de 1968 en el centro de Amer',
      heritageBody:
        'Inaugurado por la familia Torrent-Lanchas y hoy en manos de la segunda generación. Apostamos por la calidad de los productos, la innovación, la comodidad y el trato cercano de siempre.',
      heritageCta: "Descubrir L'Snack",
      motto: 'Más de 50 años al servicio del cliente',
      spacesLabel: 'Nuestros espacios',
      spacesTitle: 'Espacios interiores y terraza exterior',
      spacesSubtitle:
        'Contamos con dos amplios comedores interiores con barra completa y una terraza sombreada en la Plaça Carme Grau, pensados para disfrutar de un desayuno, un vermut o una comida en buena compañía.',
      spacesCta: 'Ver todos los espacios',
      dishesLabel: 'Nuestra cocina',
      dishesTitle: 'Tapas, ensaladas, bocadillos, platos y postres',
      dishesSubtitle:
        'Una carta completa con 46 propuestas entre tapas, ensaladas y pasta, bocadillos, platos combinados, postres y bebidas.',
      dishesCta: 'Ver toda la carta',
      servicesLabel: 'Servicios todo el día',
      servicesTitle: 'Del primer desayuno a las cenas de grupo',
      servicesCta: 'Consultar todos los servicios',
    },
    history: {
      pageLabel: '1968 – Actualidad',
      pageTitle: "L'Snack",
      lead: 'Inaugurado el 21 de junio de 1968 por la familia Torrent-Lanchas en Amer. Actualmente en manos de la segunda generación, apostando por la calidad de los productos, la innovación, la comodidad y el servicio al cliente.',
      motto: 'Más de 50 años al servicio del cliente',
      yearsLabel: 'años de historia',
      timelineHeading: 'Trayectoria (1968 – Actualidad)',
      timelineInstruction: 'Desplácese hacia abajo para completar la trayectoria o pulse cualquier etapa:',
      archiveHeading: 'Archivo histórico',
      archiveSubtitle: 'Tres miradas a la evolución del local a lo largo de las décadas.',
      foundedCardLabel: 'Fecha de inauguración',
      familyCardLabel: 'Familia fundadora',
      familyCardValue: 'Familia Torrent-Lanchas',
      generationCardLabel: 'Dirección actual',
      generationCardValue: 'Segunda generación',
      stickyTitle: "L'Snack · Historia",
      statusPending: 'Pendiente',
      statusActive: 'Etapa activa',
      statusCompleted: 'Completada',
      moreDetails: 'Ver más detalles',
      hideDetails: 'Ocultar detalles',
    },
    spaces: {
      pageLabel: 'Instalaciones',
      pageTitle: 'Espacios y Servicios',
      lead: 'Disponemos de 2 amplios comedores interiores y la terraza exterior en la Plaça Carme Grau.',
      servicesHeading: 'Servicios durante todo el día',
      servicesSubtitle: 'Cocina abierta y opciones pensadas para cada momento.',
      servicesList: [
        {
          title: 'Desayunos',
          description: 'Para empezar el día con energía: cafés, bollería y bocadillos recién hechos.',
        },
        {
          title: 'Comidas',
          description: 'Cocina casera, variada y equilibrada en un ambiente tranquilo en el centro del pueblo.',
        },
        {
          title: 'Plato del día',
          description: 'Propuesta diaria elaborada con productos de temporada y servicio ágil.',
        },
        {
          title: 'Menús para grupos',
          description: 'Opciones cerradas y flexibles pensadas para grupos de amigos, asociaciones y familias.',
        },
        {
          title: 'Comida para llevar',
          description: 'Tapas, bocadillos y platos listos para recoger y disfrutar en casa o en ruta.',
        },
      ],
      viewPhoto: 'Ampliar foto',
    },
    gallery: {
      pageLabel: 'Carta y fotografía',
      pageTitle: 'Galería y Carta',
      lead: 'Explore todas nuestras tapas, ensaladas, bocadillos, platos combinados y postres.',
      filterLabel: 'Filtrar por categoría',
      filters: {
        all: 'Ver todos',
        amanides: 'Ensaladas y pasta',
        entrepans: 'Bocadillos',
        plats: 'Platos combinados',
        postres: 'Postres',
        tapes: 'Tapas',
        begudes: 'Bebidas',
      },
      categories: {
        tapes: 'Tapas',
        amanides: 'Ensaladas y pasta',
        entrepans: 'Bocadillos',
        plats: 'Platos combinados',
        postres: 'Postres',
        begudes: 'Bebidas',
      },
      photosHeading: 'Fotografías destacadas',
      dishesHeading: 'Carta completa de platos',
      dishCount: (n: number) => `${n} ${n === 1 ? 'plato' : 'platos'}`,
      openLightbox: 'Ver imagen grande',
      noPhotosForCategory: 'Mostrando la lista completa de esta categoría a continuación.',
      withPhotoLabel: 'Foto disponible',
      menuNote: 'Para menús para grupos o encargos para llevar, pregúntenos directamente o llame al 972 43 00 73.',
      allergenTitle: 'Alérgenos e intolerancias',
      allergenNote: 'Toda la comida para personas con alergias o intolerancias se prepara a traza: la cocina no mezcla otros alimentos durante la elaboración. Avise siempre al personal al hacer su pedido o llame al 972 43 00 73.',
      lightboxPrev: 'Foto anterior',
      lightboxNext: 'Foto siguiente',
      lightboxClose: 'Cerrar (ESC)',
    },
    reviews: {
      eyebrow: 'Reseñas reales de Google',
      title: 'Qué dicen nuestros clientes',
      countLabel: (n: number) => `Basado en ${n} reseñas en Google`,
      topicsLabel: 'Más mencionado por los clientes',
      ownerNoteLabel: 'Respuesta del restaurante',
      googleCta: 'Leer todas las reseñas en Google',
      tripAdvisorCta: 'Ver en TripAdvisor',
      originalLanguageNote: 'Reseñas mostradas en su idioma original.',
      prevReview: 'Reseña anterior',
      nextReview: 'Reseña siguiente',
      goToReview: (n: number) => `Ir a la reseña ${n}`,
    },
    contact: {
      pageLabel: 'Visítenos en Amer',
      pageTitle: 'Horario y Contacto',
      lead: 'Estamos en el centro de Amer, justo en el semáforo y cerca de la parada de bus. Reservar mesa o pedir información para grupos es muy sencillo.',
      hoursHeading: 'Horario de apertura',
      addressHeading: 'Dirección y cómo llegar',
      addressDirections: 'En el centro del pueblo, justo en el semáforo y cerca de la parada de bus.',
      openMaps: 'Abrir ubicación en Google Maps',
      phoneHeading: 'Teléfono de contacto y reservas',
      phoneHint: 'Pulse para llamar directamente o copie el número.',
      emailHeading: 'Correo electrónico',
      emailHint: 'Para consultas, encargos o presupuestos para grupos.',
      socialsHeading: 'Redes sociales',
      socialsHint: 'Siga las novedades y los platos del día.',
      guidesHeading: 'Valoraciones y guías',
      guidesHint: 'Consulte nuestra ficha y opiniones en plataformas externas.',
      tripAdvisorLabel: 'Ver en TripAdvisor',
      ohGarrotxaLabel: 'Ficha en OH! Garrotxa',
    },
    footer: {
      tagline: 'Más de 50 años al servicio del cliente en el centro de Amer.',
      hoursTitle: 'Horario',
      contactTitle: 'Contacto',
      navigationTitle: 'Secciones',
      rights: 'Snack Bar Torrent · Amer, Girona.',
    },
    assistant: {
      eyebrow: 'Asistente inteligente · Snack Bar Torrent',
      title: '¿En qué te podemos ayudar?',
      subtitle:
        'Pregunta cualquier cosa sobre la carta, ingredientes, vinos, alérgenos, horarios, reservas para grupos o planes en Amer.',
      navLabel: 'Asistente IA',
      openButton: 'Asistente',
      closeButton: 'Cerrar chat',
      placeholder: 'Escribe tu pregunta sobre platos, horarios, reservas, grupos...',
      sendButton: 'Enviar',
      clearButton: 'Nueva conversación',
      thinking: 'Preparando la mejor respuesta...',
      welcome:
        '¡Hola! Soy el asistente de Snack Bar Torrent. Puedo recomendarte platos y vinos de la carta, resolver dudas sobre ingredientes o alérgenos, darte el horario exacto o sugerirte qué ver en Amer.',
      errorGeneric:
        'En este momento el asistente no está disponible, vuelve a probar mañana. Si tienes cualquier duda o quieres reservar, llámanos al 972 43 00 73 o escríbenos a lluiscornet@hotmail.com.',
      errorQuotaDaily:
        'Hoy no se pueden enviar más mensajes porque se ha alcanzado el límite diario de consultas. Vuelve a intentarlo mañana. Si tienes cualquier duda o quieres reservar, llámanos al 972 43 00 73 o escríbenos a lluiscornet@hotmail.com.',
      quotaPlaceholder: 'Límite diario alcanzado · Vuelve mañana',
      prompts: [
        'Recomiéndame una cena para 2 personas',
        '¿Qué ensaladas y postres tenéis?',
        '¿Qué horario hacéis y cómo reservar?',
        '¿Qué tapas recomendáis para compartir?',
        '¿Qué vino combina con el entrecot de ternera?',
        '¿Qué opciones vegetarianas hay?',
      ],
    },
  },

  en: {
    nav: {
      home: 'Home',
      history: 'Our Story',
      spaces: 'Spaces',
      gallery: 'Menu',
      contact: 'Hours & Contact',
    },
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    callNow: 'Call',
    copyPhone: 'Copy phone',
    copyEmail: 'Copy email',
    copied: 'Copied',
    backToTop: 'Top',
    otherSectionsTitle: 'Explore other sections',
    otherSectionsSubtitle: 'Choose another section:',
    skipToContent: 'Skip to main content',
    marqueeItems: [
      'SNACK BAR TORRENT',
      'ARTISAN BREAD',
      'WOOD-FIRED OVEN',
      'AMER SINCE 1968',
      'TAPAS & COMBO PLATES',
    ],
    hero: {
      eyebrow: 'Plaça Carme Grau, 2 · Amer, Girona · Since 1968',
      subtitle: 'Local cooking, tapas, sandwiches, and combo plates.',
      ctaPrimary: 'View menu & gallery',
      ctaSecondary: 'Hours & contact',
      stripAddress: 'Address',
      stripPrice: 'Price range',
      stripHours: 'Opening hours',
      stripContact: 'Contact & bookings',
      locationNote: 'Right by the traffic light · Near the bus stop',
      prevSlide: 'Previous photo',
      nextSlide: 'Next photo',
      goToSlide: (n: number) => `Go to photo ${n}`,
    },
    home: {
      heritageLabel: 'Family heritage',
      heritageTitle: 'Snack Bar Torrent in Amer since June 21, 1968',
      heritageBody:
        'Founded by the Torrent-Lanchas family and now led by the second generation. We remain dedicated to quality ingredients, thoughtful updates, comfort, and warm personal service.',
      heritageCta: 'Read our story',
      motto: 'Over 50 years at our guests’ service',
      spacesLabel: 'Our spaces',
      spacesTitle: 'Indoor dining rooms & outdoor terrace',
      spacesSubtitle:
        'Two spacious indoor dining rooms with a full bar and a shaded terrace on Plaça Carme Grau, ideal for breakfast, vermouth, or a relaxed meal together.',
      spacesCta: 'Explore all spaces',
      dishesLabel: 'From the kitchen',
      dishesTitle: 'Tapas, salads, sandwiches, plates, and desserts',
      dishesSubtitle:
        'A complete menu of 46 options including tapas, salads & pasta, sandwiches, combo plates, desserts, and drinks.',
      dishesCta: 'Browse full menu',
      servicesLabel: 'All-day service',
      servicesTitle: 'From early breakfasts to group celebrations',
      servicesCta: 'View all services',
    },
    history: {
      pageLabel: '1968 – Today',
      pageTitle: 'Our Story',
      lead: 'Opened on June 21, 1968 by the Torrent-Lanchas family in Amer. Currently run by the second generation, focused on product quality, innovation, comfort, and customer service.',
      motto: 'Over 50 years at our guests’ service',
      yearsLabel: 'years of history',
      timelineHeading: 'Timeline (1968 – Today)',
      timelineInstruction: 'Scroll down to fill in our story or click any milestone to jump there:',
      archiveHeading: 'Historical archive',
      archiveSubtitle: 'Three moments tracing the evolution of our space over the decades.',
      foundedCardLabel: 'Opening date',
      familyCardLabel: 'Founding family',
      familyCardValue: 'Torrent-Lanchas family',
      generationCardLabel: 'Current stewardship',
      generationCardValue: 'Second generation',
      stickyTitle: "L'Snack · Story",
      statusPending: 'Upcoming',
      statusActive: 'Active stage',
      statusCompleted: 'Completed',
      moreDetails: 'Show details',
      hideDetails: 'Hide details',
    },
    spaces: {
      pageLabel: 'Inside & outside',
      pageTitle: 'Spaces & Services',
      lead: 'We feature two spacious indoor dining rooms and an outdoor terrace on Plaça Carme Grau.',
      servicesHeading: 'All-day services',
      servicesSubtitle: 'Open kitchen and flexible dining designed around your day.',
      servicesList: [
        {
          title: 'Breakfasts',
          description: 'Start the morning right with coffee, pastries, and freshly toasted sandwiches.',
        },
        {
          title: 'Lunches',
          description: 'Hearty, balanced home-style cooking in a calm village setting.',
        },
        {
          title: 'Dish of the day',
          description: 'A daily special prepared with seasonal ingredients and prompt service.',
        },
        {
          title: 'Group menus',
          description: 'Flexible set menus tailored for friends, clubs, associations, and families.',
        },
        {
          title: 'Takeaway',
          description: 'Tapas, sandwiches, and plates prepared to pick up and enjoy at home or on the go.',
        },
      ],
      viewPhoto: 'Enlarge photo',
    },
    gallery: {
      pageLabel: 'Menu & photography',
      pageTitle: 'Gallery & Menu',
      lead: 'Browse all of our tapas, salads, sandwiches, combo plates, and homemade desserts.',
      filterLabel: 'Filter by category',
      filters: {
        all: 'View all',
        amanides: 'Salads & pasta',
        entrepans: 'Sandwiches',
        plats: 'Combo plates',
        postres: 'Desserts',
        tapes: 'Tapas',
        begudes: 'Drinks',
      },
      categories: {
        tapes: 'Tapas',
        amanides: 'Salads & pasta',
        entrepans: 'Sandwiches',
        plats: 'Combo plates',
        postres: 'Desserts',
        begudes: 'Drinks',
      },
      photosHeading: 'Featured photography',
      dishesHeading: 'Complete dish list',
      dishCount: (n: number) => `${n} ${n === 1 ? 'dish' : 'dishes'}`,
      openLightbox: 'Open full image',
      noPhotosForCategory: 'Showing the complete dish list for this category below.',
      withPhotoLabel: 'Photo available',
      menuNote: 'For group menus or takeaway orders, please ask our team or call +34 972 43 00 73.',
      allergenTitle: 'Allergens & intolerances',
      allergenNote: 'All dishes for guests with allergies or intolerances are prepared separately with strict care: the kitchen does not mix other foods during preparation. Please always inform our staff when ordering or call +34 972 43 00 73.',
      lightboxPrev: 'Previous photo',
      lightboxNext: 'Next photo',
      lightboxClose: 'Close (ESC)',
    },
    reviews: {
      eyebrow: 'Verified Google Reviews',
      title: 'What our guests say',
      countLabel: (n: number) => `Based on ${n} Google reviews`,
      topicsLabel: 'Most mentioned by guests',
      ownerNoteLabel: 'Owner reply',
      googleCta: 'Read all reviews on Google',
      tripAdvisorCta: 'View on TripAdvisor',
      originalLanguageNote: 'Reviews displayed in their original language.',
      prevReview: 'Previous review',
      nextReview: 'Next review',
      goToReview: (n: number) => `Go to review ${n}`,
    },
    contact: {
      pageLabel: 'Visit us in Amer',
      pageTitle: 'Hours & Contact',
      lead: 'Find us in central Amer, right by the traffic light and near the bus stop. Booking a table or inquiring about groups is quick and easy.',
      hoursHeading: 'Opening hours',
      addressHeading: 'Address & directions',
      addressDirections: 'Right in the town center, at the traffic light and close to the bus stop.',
      openMaps: 'Open location in Google Maps',
      phoneHeading: 'Phone & reservations',
      phoneHint: 'Tap to call directly or copy the number.',
      emailHeading: 'Email',
      emailHint: 'For inquiries, takeaway orders, or group quotes.',
      socialsHeading: 'Social media',
      socialsHint: 'Follow us for updates and daily specials.',
      guidesHeading: 'Reviews & guides',
      guidesHint: 'Check our listing and guest reviews on external guides.',
      tripAdvisorLabel: 'View on TripAdvisor',
      ohGarrotxaLabel: 'Listing on OH! Garrotxa',
    },
    footer: {
      tagline: 'Over 50 years at our guests’ service in Amer.',
      hoursTitle: 'Hours',
      contactTitle: 'Contact',
      navigationTitle: 'Sections',
      rights: 'Snack Bar Torrent · Amer, Girona.',
    },
    assistant: {
      eyebrow: 'Smart Assistant · Snack Bar Torrent',
      title: 'How can we help you?',
      subtitle:
        'Ask anything about our menu, ingredients, wines, allergens, opening hours, group bookings, or visiting Amer.',
      navLabel: 'AI Assistant',
      openButton: 'Assistant',
      closeButton: 'Close chat',
      placeholder: 'Ask about dishes, hours, reservations, groups...',
      sendButton: 'Send',
      clearButton: 'New chat',
      thinking: 'Finding the best answer...',
      welcome:
        'Hello! I am the Snack Bar Torrent assistant. I can recommend dishes and wines from our menu, answer ingredient or allergen questions, share exact opening hours, or suggest things to do in Amer.',
      errorGeneric:
        'The assistant is currently unavailable, please try again tomorrow. If you have any questions or would like to book, call us at 972 43 00 73 or email lluiscornet@hotmail.com.',
      errorQuotaDaily:
        'No more messages can be sent today because the daily question limit has been reached. Please come back tomorrow. If you have any questions or would like to book, call us at 972 43 00 73 or email lluiscornet@hotmail.com.',
      quotaPlaceholder: 'Daily limit reached · Come back tomorrow',
      prompts: [
        'Recommend a dinner for 2 people',
        'Which salads and desserts do you have?',
        'What are your hours and how do I book?',
        'Which tapas do you recommend to share?',
        'Which wine pairs with the 400g beef steak?',
        'What vegetarian options are available?',
      ],
    },
  },

  fr: {
    nav: {
      home: 'Accueil',
      history: 'Histoire',
      spaces: 'Espaces',
      gallery: 'Carte',
      contact: 'Horaires et Contact',
    },
    menuOpen: 'Ouvrir le menu',
    menuClose: 'Fermer le menu',
    callNow: 'Appeler',
    copyPhone: 'Copier le numéro',
    copyEmail: 'Copier l’e-mail',
    copied: 'Copié',
    backToTop: 'Haut',
    otherSectionsTitle: 'Voir les autres rubriques',
    otherSectionsSubtitle: 'Choisissez une autre rubrique :',
    skipToContent: 'Aller au contenu principal',
    marqueeItems: [
      'SNACK BAR TORRENT',
      'PAIN ARTISANAL',
      'FOUR À BOIS',
      'AMER DEPUIS 1968',
      'TAPAS ET ASSIETTES COMBINÉES',
    ],
    hero: {
      eyebrow: 'Plaça Carme Grau, 2 · Amer, Gérone · Depuis 1968',
      subtitle: 'Cuisine chaleureuse, tapas, sandwichs et assiettes combinées.',
      ctaPrimary: 'Voir la carte et galerie',
      ctaSecondary: 'Horaires et contact',
      stripAddress: 'Adresse',
      stripPrice: 'Gamme de prix',
      stripHours: 'Horaires',
      stripContact: 'Contact et réservations',
      locationNote: 'Juste au feu · Près de l’arrêt de bus',
      prevSlide: 'Photo précédente',
      nextSlide: 'Photo suivante',
      goToSlide: (n: number) => `Aller à la photo ${n}`,
    },
    home: {
      heritageLabel: 'Histoire familiale',
      heritageTitle: 'Depuis le 21 juin 1968 au centre d’Amer',
      heritageBody:
        'Inauguré par la famille Torrent-Lanchas et aujourd’hui tenu par la deuxième génération. Nous privilégions la qualité des produits, l’innovation, le confort et un accueil attentionné.',
      heritageCta: 'Découvrir notre histoire',
      motto: 'Plus de 50 ans au service du client',
      spacesLabel: 'Nos espaces',
      spacesTitle: 'Espaces intérieurs et terrasse extérieure',
      spacesSubtitle:
        'Deux grandes salles intérieures avec bar complet et une terrasse ombragée sur la Plaça Carme Grau, idéales pour un petit-déjeuner, un vermouth ou un repas convivial.',
      spacesCta: 'Découvrir les espaces',
      dishesLabel: 'Notre cuisine',
      dishesTitle: 'Tapas, salades, sandwichs, plats et desserts',
      dishesSubtitle:
        'Une carte complète de 46 propositions : tapas, salades et pâtes, sandwichs, assiettes combinées, desserts et boissons.',
      dishesCta: 'Voir toute la carte',
      servicesLabel: 'Services toute la journée',
      servicesTitle: 'Du petit-déjeuner matinal aux repas de groupe',
      servicesCta: 'Voir tous les services',
    },
    history: {
      pageLabel: '1968 – Aujourd’hui',
      pageTitle: 'Notre Histoire',
      lead: 'Inauguré le 21 juin 1968 par la famille Torrent-Lanchas à Amer. Aujourd’hui entre les mains de la deuxième génération, engagée pour la qualité des produits, l’innovation, le confort et le service client.',
      motto: 'Plus de 50 ans au service du client',
      yearsLabel: 'ans d’histoire',
      timelineHeading: 'Parcours (1968 – Aujourd’hui)',
      timelineInstruction: 'Faites défiler vers le bas pour compléter le parcours ou cliquez sur une étape :',
      archiveHeading: 'Archives historiques',
      archiveSubtitle: 'Trois regards sur l’évolution du lieu au fil des décennies.',
      foundedCardLabel: 'Date d’inauguration',
      familyCardLabel: 'Famille fondatrice',
      familyCardValue: 'Famille Torrent-Lanchas',
      generationCardLabel: 'Direction actuelle',
      generationCardValue: 'Deuxième génération',
      stickyTitle: "L'Snack · Histoire",
      statusPending: 'À venir',
      statusActive: 'Étape active',
      statusCompleted: 'Terminée',
      moreDetails: 'Voir les détails',
      hideDetails: 'Masquer les détails',
    },
    spaces: {
      pageLabel: 'Lieux & accueil',
      pageTitle: 'Espaces et Services',
      lead: 'Nous disposons de deux grandes salles intérieures et de la terrasse extérieure sur la Plaça Carme Grau.',
      servicesHeading: 'Services toute la journée',
      servicesSubtitle: 'Cuisine ouverte et formules adaptées à chaque moment.',
      servicesList: [
        {
          title: 'Petits-déjeuners',
          description: 'Pour bien commencer la journée : cafés, viennoiseries et sandwichs préparés minute.',
        },
        {
          title: 'Déjeuners',
          description: 'Une cuisine maison, généreuse et équilibrée dans un cadre paisible au centre du village.',
        },
        {
          title: 'Plat du jour',
          description: 'Une suggestion quotidienne élaborée avec des produits de saison et un service rapide.',
        },
        {
          title: 'Menus pour groupes',
          description: 'Des formules souples pensées pour les groupes d’amis, associations et familles.',
        },
        {
          title: 'Plats à emporter',
          description: 'Tapas, sandwichs et plats prêts à emporter pour déguster chez vous ou en balade.',
        },
      ],
      viewPhoto: 'Agrandir la photo',
    },
    gallery: {
      pageLabel: 'Carte et photographies',
      pageTitle: 'Galerie et Carte',
      lead: 'Découvrez l’ensemble de nos tapas, salades, sandwichs, assiettes combinées et desserts.',
      filterLabel: 'Filtrer par catégorie',
      filters: {
        all: 'Voir tout',
        amanides: 'Salades et pâtes',
        entrepans: 'Sandwichs',
        plats: 'Assiettes combinées',
        postres: 'Desserts',
        tapes: 'Tapas',
        begudes: 'Boissons',
      },
      categories: {
        tapes: 'Tapas',
        amanides: 'Salades et pâtes',
        entrepans: 'Sandwichs',
        plats: 'Assiettes combinées',
        postres: 'Desserts',
        begudes: 'Boissons',
      },
      photosHeading: 'Photographies à la une',
      dishesHeading: 'Carte complète des plats',
      dishCount: (n: number) => `${n} ${n === 1 ? 'plat' : 'plats'}`,
      openLightbox: 'Voir en grand',
      noPhotosForCategory: 'La liste complète de cette catégorie figure ci-dessous.',
      withPhotoLabel: 'Photo disponible',
      menuNote: 'Pour les menus de groupe ou les commandes à emporter, appelez le +34 972 43 00 73.',
      allergenTitle: 'Allergènes et intolérances',
      allergenNote: 'Tous les plats destinés aux personnes souffrant d’allergies ou d’intolérances sont préparés séparément avec soin : la cuisine ne mélange pas d’autres aliments lors de la préparation. Prévenez toujours notre équipe lors de votre commande ou appelez le +34 972 43 00 73.',
      lightboxPrev: 'Photo précédente',
      lightboxNext: 'Photo suivante',
      lightboxClose: 'Fermer (ESC)',
    },
    reviews: {
      eyebrow: 'Avis vérifiés Google',
      title: 'Ce que disent nos clients',
      countLabel: (n: number) => `Basé sur ${n} avis Google`,
      topicsLabel: 'Les plus mentionnés par les clients',
      ownerNoteLabel: 'Réponse du restaurant',
      googleCta: 'Lire tous les avis sur Google',
      tripAdvisorCta: 'Voir sur TripAdvisor',
      originalLanguageNote: 'Avis affichés dans leur langue d’origine.',
      prevReview: 'Avis précédent',
      nextReview: 'Avis suivant',
      goToReview: (n: number) => `Aller à l’avis ${n}`,
    },
    contact: {
      pageLabel: 'Nous rendre visite à Amer',
      pageTitle: 'Horaires et Contact',
      lead: 'Nous sommes situés au centre d’Amer, juste au feu et près de l’arrêt de bus. Réserver une table ou un groupe est simple et rapide.',
      hoursHeading: 'Horaires d’ouverture',
      addressHeading: 'Adresse et accès',
      addressDirections: 'Au centre du village, juste au feu de signalisation et près de l’arrêt de bus.',
      openMaps: 'Ouvrir dans Google Maps',
      phoneHeading: 'Téléphone et réservations',
      phoneHint: 'Appuyez pour appeler directement ou copiez le numéro.',
      emailHeading: 'Adresse e-mail',
      emailHint: 'Pour toute question, commande ou devis pour groupes.',
      socialsHeading: 'Réseaux sociaux',
      socialsHint: 'Suivez nos actualités et les plats du jour.',
      guidesHeading: 'Avis et guides',
      guidesHint: 'Consultez notre fiche et nos avis sur les guides externes.',
      tripAdvisorLabel: 'Voir sur TripAdvisor',
      ohGarrotxaLabel: 'Fiche sur OH! Garrotxa',
    },
    footer: {
      tagline: 'Plus de 50 ans au service du client au centre d’Amer.',
      hoursTitle: 'Horaires',
      contactTitle: 'Contact',
      navigationTitle: 'Rubriques',
      rights: 'Snack Bar Torrent · Amer, Gérone.',
    },
    assistant: {
      eyebrow: 'Assistant intelligent · Snack Bar Torrent',
      title: 'Comment pouvons-nous vous aider ?',
      subtitle:
        'Posez toutes vos questions sur la carte, les ingrédients, les vins, les allergènes, les horaires, les groupes ou votre visite à Amer.',
      navLabel: 'Assistant IA',
      openButton: 'Assistant',
      closeButton: 'Fermer le chat',
      placeholder: 'Posez votre question sur les plats, horaires, réservations...',
      sendButton: 'Envoyer',
      clearButton: 'Nouvelle conversation',
      thinking: 'Rédaction de la réponse...',
      welcome:
        'Bonjour ! Je suis l’assistant du Snack Bar Torrent. Je peux vous recommander des plats et des vins, répondre sur les ingrédients ou allergènes, vous donner les horaires exacts ou vous conseiller sur Amer.',
      errorGeneric:
        "L'assistant n'est pas disponible pour le moment, réessayez demain. Pour toute question ou réservation, appelez-nous au 972 43 00 73 ou écrivez-nous à lluiscornet@hotmail.com.",
      errorQuotaDaily:
        "Il n'est plus possible d'envoyer de messages aujourd'hui car la limite quotidienne de questions a été atteinte. Revenez demain. Pour toute question ou réservation, appelez-nous au 972 43 00 73 ou écrivez-nous à lluiscornet@hotmail.com.",
      quotaPlaceholder: 'Limite quotidienne atteinte · Revenez demain',
      prompts: [
        'Recommande-moi un dîner pour 2 personnes',
        'Quelles salades et desserts proposez-vous ?',
        'Quels sont vos horaires et comment réserver ?',
        'Quelles tapas conseillez-vous à partager ?',
        'Quel vin va avec l’entrecôte de bœuf 400 g ?',
        'Quelles options végétariennes avez-vous ?',
      ],
    },
  },
};
