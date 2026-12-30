import { FAQ_ITEMS } from '../../lib/faq-data';

/**
 * Copy table del sitio Fluid (español único).
 */
export const es = {
  site: {
    description:
      'Fluid Soluciones Dinámicas brinda soluciones industriales integrales: válvulas, actuadores, cañerías, bridas, accesorios e instrumentos de medición, con asesoramiento técnico y cobertura nacional.',
    descriptionShort:
      'Soluciones industriales para control y conducción de fluidos.',
    ogTitle: 'Fluid — Soluciones Dinámicas',
    ogDescription:
      'Aliado estratégico para la industria argentina. Productos de calidad, respaldo técnico especializado y una red logística en crecimiento.',
  },

  layout: {
    skipToContent: 'Saltar al contenido',
    changeLanguage: 'Cambiar idioma',
    toggleNavigation: 'Abrir o cerrar menú',
    darkTheme: 'Activar tema oscuro',
    lightTheme: 'Activar tema claro',
    searchPlaceholder: 'Buscar productos…',
    searchNoResults: 'No encontramos productos para esa búsqueda.',
    searchHint: 'Escribí al menos 2 caracteres',
  },

  nav: {
    brand: 'FLUID',
    cta: 'Ventas',
    allProducts: 'Todos los productos',
    searchTitle: 'Buscá un producto',
    searchHint: 'Válvulas, actuadores, cañerías…',
    labels: {
      about: 'Nosotros',
      products: 'Productos',
      services: 'Servicios',
      clients: 'Clientes',
      contact: 'Contacto',
    },
    footer: {
      sectionTitles: {
        explore: 'Explorar',
        company: 'Empresa',
        contact: 'Contacto',
      },
      links: {
        products: 'Productos',
        about: 'Nosotros',
        services: 'Servicios',
        clients: 'Clientes',
        contact: 'Contacto',
        quote: 'Pedir cotización',
      },
      hiringBadge: '',
      stayUpToDate: 'Cotizaciones',
      stayUpToDateContent:
        'Escribinos a cotizaciones@fluidsoluciones.com y te respondemos con una propuesta a medida.',
      quote: {
        question: '¿Tenés una especificación?',
        answer: 'La cotizamos.',
        whatsapp: 'Escribinos por WhatsApp',
        copyLabel: 'Copiar correo de cotizaciones',
        copied: 'Correo copiado',
        copyError: 'No se pudo copiar el correo',
      },
      locations: {
        title: 'Cómo ubicarnos',
        operations: 'Centro de operaciones',
        cordoba: 'Provincia de Córdoba',
        cordobaDetail: 'Depósito y origen de la compañía',
        phone: 'Teléfono',
        map: 'Ver en el mapa',
      },
      craftedBy: 'Desarrollado por',
      newsletterDemoMessage:
        'El formulario todavía no envía mensajes. Escribinos por correo o WhatsApp.',
    },
    megaMenu: {
      services: {
        guides: { title: '', description: '' },
        integrations: { title: '', description: '' },
        experts: { title: '', description: '' },
        tools: { title: '', description: '' },
        plans: { title: '', description: '' },
        community: { title: '', description: '' },
      },
      successStories: '',
      successStory: { description: '', imageAlt: '' },
      learnMore: 'Conocer más',
    },
  },

  forms: {
    email: 'Email',
    emailAddress: 'Correo electrónico',
    emailPlaceholder: 'tu@empresa.com',
    emailInvalid: 'Incluí un correo válido para que podamos responderte',
    subscribe: 'Enviar',
    phone: 'Teléfono',
    password: 'Contraseña',
    confirmPassword: 'Confirmar contraseña',
    forgotPassword: '¿Olvidaste tu contraseña?',
    passwordHint: 'Mínimo 8 caracteres',
    passwordMismatch: 'Las contraseñas no coinciden',
    rememberMe: 'Recordarme',
    acceptTerms: 'Acepto los ',
    termsAndConditions: 'Términos y Condiciones',
    or: 'O',
    demoFallbackMessage:
      'Demo visual — este formulario no está conectado a un backend.',
  },

  auth: {
    logIn: 'Ingresar',
    signIn: 'Iniciar sesión',
    signUp: 'Registrarse',
    signInWithGoogle: 'Continuar con Google',
    signUpWithGoogle: 'Registrarse con Google',
    noAccountYet: '¿Todavía no tenés cuenta?',
    signUpHere: 'Registrate acá',
    alreadyHaveAccount: '¿Ya tenés cuenta?',
    signInHere: 'Iniciá sesión',
    forgotPasswordTitle: '¿Olvidaste tu contraseña?',
    rememberYourPassword: '¿Recordás tu contraseña?',
    resetPassword: 'Restablecer contraseña',
    credentialsDemoNotice: 'Demo — no hay autenticación conectada.',
    recoveryDemoNotice: 'Demo — recuperación no conectada.',
    signInDemoMessage: 'Demo — inicio de sesión no conectado.',
    registerDemoMessage: 'Demo — registro no conectado.',
    recoverDemoMessage: 'Demo — recuperación no conectada.',
  },

  share: {
    share: 'Compartir',
    shareOn: (platform: string) => `Compartir en ${platform}`,
    copied: 'Copiado',
    copyLink: 'Copiar enlace',
  },

  banner: {
    dismiss: 'Cerrar',
    region: 'Banner informativo',
  },

  blog: {
    readMore: 'Leer más',
    minRead: (minutes: number) => `${minutes} min de lectura`,
    relatedArticles: 'Artículos relacionados',
    wasHelpful: '¿Te resultó útil?',
    yes: 'Sí',
    no: 'No',
    ogSection: 'Blog',
  },

  insights: {
    readMore: 'Leer más',
    tableOfContents: 'Contenido',
    ogSection: 'Insights',
  },

  products: {
    ogSection: 'Productos',
    tabs: 'Pestañas',
    comingSoon: 'Próximamente',
    viewCatalog: 'Ver catálogo',
    specs: 'Especificaciones generales',
    features: 'Características',
    variants: 'Variantes',
    docs: 'Documentos',
    viewCatalogPdf: 'Ver catálogo PDF',
    viewDocs: 'Ver documentos',
    fact: 'Dato técnico',
    about: 'Sobre este producto',
    brands: 'Marcas:',
    otherLines: 'Otras categorías del catálogo',
    related: 'Otros modelos de esta familia',
    viewAll: 'Ver todos',
    advice: {
      title: '¿Dudas con este producto?',
      withSpecs:
        'Consultanos por dimensionamiento, materiales especiales o disponibilidad.',
      withoutSpecs:
        'Consultanos por medidas, series, espesores y stock disponible.',
    },
    requestQuote: 'Solicitar cotización',
    backToCategory: 'Volver a la categoría',
    backToProducts: 'Volver a productos',
    allFamilies: 'Todas las familias',
    filterPlaceholder: 'Filtrar por modelo, serie o norma…',
    familyFilter: 'Familia',
  },

  notFound: {
    title: 'Página no encontrada',
    subTitle: 'Esta ruta no forma parte del sitio de Fluid.',
    content:
      'Podés volver al inicio o explorar el catálogo de productos industriales.',
    goHome: 'Ir al inicio',
    catalog: 'Explorar catálogo',
    linesLabel: 'Categorías del catálogo',
    goBack: 'Volver',
  },

  home: {
    banner: '',
    hero: {
      phrase:
        'Somos tu socio estratégico en la provisión de productos para control y conducción de fluidos.',
      primaryBtn: 'Explorar catálogo',
      secondaryBtn: 'Solicitar cotización',
    },
    whyFluid: {
      eyebrow: 'Soluciones Dinámicas',
      title: 'Por qué elegir FLUID',
      subTitle: 'Lo que sumamos además del producto.',
      items: [
        {
          image: '/home/asesor.webp',
          title: 'Un asesor de principio a fin',
          body: 'Te acompaña desde que aparece la necesidad hasta que se cierra el pedido.',
        },
        {
          image: '/home/linea-completa.webp',
          title: 'La línea completa en un proveedor',
          body: 'Pedís la válvula junto con su actuador, los caños, las bridas y los instrumentos.',
        },
        {
          image: '/home/proyecto.webp',
          title: 'Proyectos a medida',
          body: 'Cuando el pedido no sale de un catálogo, armamos el conjunto que hace falta.',
        },
      ],
    },
    clients: {
      title: 'Empresas que confían en nosotros',
      subTitle: 'Algunas de las marcas con las que trabajamos día a día.',
      link: 'Ver todos los clientes',
    },
    categories: {
      brandsLabel: 'Marcas que trabajamos',
      featuredNote:
        'Mariposa, esféricas, cuchilla, retención, esclusas y automatizadas.',
      title: 'Catálogo industrial',
      subTitle: 'Elegí una categoría y buscá el producto por familia.',
    },
    value: {
      title: 'Un aliado estratégico para la industria',
      subTitle:
        'Orientamos nuestros esfuerzos a optimizar el abastecimiento industrial con propuestas eficientes y adaptadas a cada proyecto.',
      items: [
        {
          title: 'Productos de marcas líderes',
          body: 'Válvulas, cañerías, bridas, accesorios e instrumentos con altos estándares de calidad, seguridad y confiabilidad.',
        },
        {
          title: 'Respaldo técnico especializado',
          body: 'Asesores técnico-comerciales que acompañan desde la detección de necesidades hasta el cierre.',
        },
        {
          title: 'Stock y logística',
          body: 'Centro de Operaciones en General Pacheco y warehouse en Córdoba para mejorar disponibilidad y tiempos de entrega.',
        },
      ],
    },
    logistics: {
      title: 'Dónde estamos',
      subTitle:
        'Empezamos en Córdoba y con los años llegamos a Buenos Aires, donde en 2025 abrimos nuestro primer depósito propio.',
      cta: 'Conocer la empresa',
    },
    faqTitle: 'Preguntas frecuentes',
    heroAlt: {
      title: '¿Necesitás una cotización?',
      subTitle: 'Escribinos por correo o WhatsApp.',
      btn: 'Ir a contacto',
    },
  },

  about: {
    title: 'Nosotros',
    metaDescription:
      'Fluid Soluciones Dinámicas: historia, misión, visión, valores, organigrama y red logística.',
    ogTitle: 'Nosotros | Fluid',
    heading: 'Quiénes somos',
    intro:
      'Somos un equipo con más de veinte años en el mercado industrial. Arrancamos en Córdoba y crecimos hacia el resto del país.',
    origin: 'Origen en',
    sectors: 'Trabajamos con industria general, agro y minería.',
    teamAlt: 'Equipo de Fluid Soluciones Dinámicas',
    mission: 'Misión',
    vision: 'Visión',
    values: 'Valores',
    timeline: {
      title: 'Evolución y crecimiento',
      subTitle: 'Cómo fuimos creciendo desde 2018.',
    },
    orgChart: {
      title: 'Organigrama operativo',
      subTitle: 'Quién hace qué en Fluid.',
      salesByZone: 'Vendedores por zona',
    },
    coverage: {
      body: 'Los dos depósitos que tenemos hoy y los dos puntos que queremos abrir.',
      cta: 'Contactar equipo comercial',
    },
  },

  services: {
    title: 'Servicios',
    metaDescription:
      'Asesoramiento técnico-comercial, abastecimiento industrial, stock estratégico y cobertura nacional.',
    ogTitle: 'Servicios | Fluid',
    intro: {
      title: 'Cómo te ayudamos',
      subTitle:
        'Además de venderte el material, te asesoramos, lo conseguimos, lo entregamos y armamos conjuntos cuando hace falta.',
      cta: 'Solicitar cotización',
      catalog: 'Explorar catálogo',
    },
    processTitle: 'Cómo trabajamos',
    processSubTitle: 'Así sigue un pedido desde que nos escribís.',
    pause: 'Pausar',
    play: 'Reproducir',
    process: [
      {
        icon: 'chatBubble' as const,
        label: 'Consulta',
        title: 'Nos contás qué necesitás',
        body: 'Por correo, teléfono o WhatsApp.',
      },
      {
        icon: 'tools' as const,
        label: 'Asesoría',
        title: 'Definimos el material',
        body: 'Un asesor lo revisa con vos y propone cómo resolverlo.',
      },
      {
        icon: 'clipboard' as const,
        label: 'Cotización',
        title: 'Recibís la cotización',
        body: 'Con precios y plazos de entrega.',
      },
      {
        icon: 'check' as const,
        label: 'Pedido',
        title: 'Preparamos el pedido',
        body: 'Con tu orden de compra, lo sacamos del depósito o se lo compramos al proveedor.',
      },
      {
        icon: 'mapPin' as const,
        label: 'Entrega',
        title: 'Te lo entregamos',
        body: 'En las condiciones que acordamos.',
      },
    ],
    articles: {
      guidance: {
        title: 'Asesoramiento técnico-comercial',
        subTitle:
          'Acompañamos la selección de productos y soluciones industriales con una gestión consultiva y de largo plazo.',
        imageAlts: [
          'Asesoramiento técnico industrial',
          'Equipo comercial Fluid',
        ],
      },
      craftsmanship: {
        title: 'Abastecimiento y stock',
        subTitle:
          'Stock estratégico de válvulas, actuadores, cañerías y accesorios para entrega ágil.',
        imageAlts: ['Depósito industrial'],
        cta: 'Ver productos',
      },
      oversight: {
        title: 'Cobertura comercial',
        subTitle:
          'Equipo comercial por zonas y red logística que fortalece la atención en todo el país.',
        imageAlts: ['Cobertura nacional', 'Red logística'],
      },
      maintenance: {
        title: 'Proyectos especiales',
        subTitle:
          'Participamos en soluciones especiales, ensambles y atención de emergencias operativas.',
        imageAlts: ['Proyecto industrial'],
      },
      bespoke: {
        title: 'Gestión eficiente',
        subTitle:
          'Procesos, CRM y mejora continua para responder con rapidez a las demandas del mercado.',
        imageAlts: ['Gestión industrial', 'Indicadores de operación'],
        cta: 'Contactar',
      },
    },
    stats: {
      title: 'Compromiso operativo',
      subTitle:
        'Trabajamos para superar expectativas y construir relaciones de largo plazo basadas en confianza y transparencia.',
      mainStatTitle: 'Nacional',
      mainStatSubTitle: 'Cobertura comercial y técnica en expansión',
      stats: [
        { stat: 'Pacheco', description: 'Centro de Operaciones' },
        { stat: 'Córdoba', description: 'Warehouse estratégico' },
        { stat: 'NOA / Sur', description: 'Expansión proyectada' },
      ],
    },
  },

  clientsPage: {
    title: 'Clientes y socios',
    metaDescription:
      'Empresas e industrias que confían en Fluid Soluciones Dinámicas para sus operaciones de control y conducción de fluidos.',
    ogTitle: 'Clientes | Fluid',
    subTitle: 'Marcas con las que trabajamos día a día',
    listLabel: 'Empresas clientes',
    countLabel: 'empresas que confían',
    invite: {
      title: '¿Sumamos la tuya?',
      body: 'Contanos qué necesitás y te pasamos una cotización.',
      cta: 'Pedir cotización',
    },
  },
  contact: {
    title: 'Contacto',
    metaDescription:
      'Contactá a Fluid Soluciones Dinámicas por email, teléfono, WhatsApp o visitá nuestro Centro de Operaciones en General Pacheco.',
    ogTitle: 'Contacto | Fluid',
    heading: 'Hablemos de tu proyecto',
    subTitle:
      'Para cotizar, consultar algo técnico o seguir un pedido, usá el medio que te quede más cómodo.',
    channels: 'Canales directos',
    depotAlt: 'Depósito de Fluid en General Pacheco',
    guide: {
      title: 'Qué conviene mandarnos',
      subTitle:
        'Con estos datos cotizamos más rápido. Si te falta alguno, escribinos igual.',
      items: [
        'Fluido, presión y temperatura de operación',
        'Diámetro nominal y serie / norma de conexión',
        'Accionamiento manual, neumático o eléctrico',
        'Planta o localidad de destino para logística',
      ],
    },
    email: 'Email',
    emailPlaceholder: 'ingenieria@tuempresa.com',
    detailsPlaceholder:
      'Indicá modelos, medidas, cantidades o requerimiento de proceso…',
    formTitle: 'Envianos un mensaje',
    formSubTitle:
      'Este formulario todavía no envía mensajes. Por ahora escribinos por correo o WhatsApp.',
    firstName: 'Nombre',
    lastName: 'Apellido',
    details: 'Detalle de la consulta',
    send: 'Enviar mensaje',
    demoMessage:
      'Gracias. (Demo visual — el formulario aún no envía mensajes reales.)',
    knowledgeHeading: 'Productos',
    knowledgeContent: 'Explorá el catálogo industrial de Fluid.',
    knowledgeLink: 'Ver productos',
    faqHeading: 'FAQ',
    faqContent: 'Respuestas rápidas sobre cobertura, stock y cotizaciones.',
    faqLink: 'Ver preguntas frecuentes',
    officeHeading: 'Centro de Operaciones',
    officeContent: 'Santiago de Chile 2555, General Pacheco, Buenos Aires',
    emailHeading: 'Correo',
    emailContent: 'Escribinos a',
  },

  blogIndex: {
    title: 'Blog',
    metaDescription: '',
    ogTitle: '',
    heading: '',
    subTitle: '',
    insightsHeading: '',
    insightsSubTitle: '',
    noPosts: '',
    noInsights: '',
  },

  productsIndex: {
    title: 'Productos',
    metaDescription:
      'Catálogo Fluid: válvulas, actuadores, caños, bridas, instrumentación y áreas clasificadas.',
    ogTitle: 'Productos | Fluid',
    heading: 'Catálogo industrial',
    subTitle:
      'Explorá nuestras 5 categorías principales de control, conducción, instrumentación y áreas clasificadas con fichas técnicas y documentación.',
    lines: 'Categorías del catálogo',
    metrics: {
      products: 'Modelos y series',
      families: 'Familias',
      docs: 'Fichas y manuales PDF',
    },
    directory: 'Acceso directo por familia',
    productCount: (count: number) =>
      count === 1 ? '1 modelo' : `${count} modelos`,
    project: {
      title: '¿Proyecto integral o parada de planta?',
      body: 'Enviá tu listado de materiales o condiciones de proceso y nuestro equipo técnico-comercial te asesora en el dimensionamiento y stock disponible.',
      quote: 'Solicitar cotización',
      services: 'Ver servicios',
    },
    stats: {
      title: 'Calidad y confiabilidad',
      subTitle:
        'Trabajamos con marcas líderes nacionales e internacionales para los procesos productivos de nuestros clientes.',
      benefits: [
        'Asesoramiento técnico-comercial especializado.',
        'Stock estratégico para respuesta ágil.',
        'Documentación y fichas técnicas disponibles.',
      ],
    },
  },

  data: {
    faqs: {
      subTitle: '',
      faqs: FAQ_ITEMS.map(item => ({
        question: item.q,
        answer: item.a,
      })),
    },
    features: [],
    pricing: [],
  },
};
