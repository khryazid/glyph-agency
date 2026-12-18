export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.glyphagency.tech";

export const AGENCY = {
  name: "Glyph Agency",
  shortName: "Glyph",
  tagline:
    "Software a medida, páginas web comerciales, redes sociales y Meta Ads para negocios y empresas.",
  location: "Venezuela · Atención Remota Internacional",
  heroEyebrow: "Glyph Agency · Software & Mercadeo Digital",
  linkedinUrl: "https://www.linkedin.com/in/khyazid",
  danielaLinkedinUrl: "https://www.linkedin.com/in/daniela-quiroz-ba4418246",
  instagramUrl: "https://www.instagram.com/khr_yazid/",
  xUrl: "https://x.com/khr_yazid",
  githubUrl: "https://github.com/khryazid",
} as const;

export interface CofounderProfile {
  id: string;
  name: string;
  initials: string;
  role: string;
  credential?: string;
  specialty: string;
  bio: string;
  highlights: string[];
  linkedinUrl: string;
  accentBg: string;
  accentText: string;
}

export const COFOUNDERS: CofounderProfile[] = [
  {
    id: "khristian",
    name: "Khristian Ali",
    initials: "KA",
    role: "Cofundador · Desarrollo de Software, Webs y Automatización",
    specialty: "Sistemas de Gestión, Webs Comerciales y Automatización",
    bio: "Dirige la creación de aplicaciones internas para inventario, almacén, ventas multimoneda, portales B2B y automatizaciones con IA que reducen errores operativos y ahorran horas de trabajo diario.",
    highlights: [
      "Sistemas de ventas, inventario y compras asistidas por IA",
      "Plataformas mayoristas B2B con operación móvil y sin internet",
      "Flujos entre áreas con compuertas de control y CRM con alertas",
    ],
    linkedinUrl: "https://www.linkedin.com/in/khyazid",
    accentBg: "#171717",
    accentText: "#ffffff",
  },
  {
    id: "daniela",
    name: "Daniela Quiroz",
    initials: "DQ",
    role: "Cofundadora · Estrategia, Redes Sociales y Meta Ads",
    credential: "Licenciada en Administración (Mención Mercadeo) · UCAT",
    specialty: "Community Management, Diseño Visual y Pauta en Meta",
    bio: "Licenciada en Administración mención Mercadeo (Universidad Católica del Táchira). Lidera la estrategia de marca, la gestión diaria de redes sociales para negocios, el diseño de piezas visuales y campañas pagadas en Instagram y Facebook.",
    highlights: [
      "Community Management para empresas y marcas",
      "Diseño gráfico limpio y coherente para redes sociales",
      "Campañas segmentadas en Meta Ads (Instagram y Facebook)",
    ],
    linkedinUrl: "https://www.linkedin.com/in/daniela-quiroz-ba4418246",
    accentBg: "#ff8400",
    accentText: "#18181b",
  },
];

export type HeroCategory =
  | "Sistema a Medida"
  | "Web Comercial"
  | "Redes y Meta Ads"
  | "Plan Integral";

export const HERO_CATEGORY_PILLS: HeroCategory[] = [
  "Sistema a Medida",
  "Web Comercial",
  "Redes y Meta Ads",
  "Plan Integral",
];

export const HERO_TYPEWRITER_EXAMPLES: string[] = [
  "Necesitamos un sistema de ventas e inventario que trabaje incluso sin internet...",
  "Buscamos llevar nuestras redes sociales con diseño profesional y campañas en Instagram...",
  "Queremos una página web moderna que genere confianza y capte clientes por WhatsApp...",
  "Necesitamos ordenar las cobranzas en dólares y bolívares y automatizar reportes...",
];

export type ProjectTab = "all" | "gestion" | "web-marketing";

export interface ProjectItem {
  id: string;
  tab: Exclude<ProjectTab, "all">;
  category: string;
  shortLabel: string;
  title: string;
  tagline: string;
  summary: string;
  problem: string;
  solution: string;
  gradient: string;
  accentColor: string;
  demoUrl?: string;
  demoLabel?: string;
  demoHint?: string;
  features: string[];
  highlights: string[];
  mockupLines: { title: string; subtitle: string; stat: string }[];
  metrics: { label: string; value: string }[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "glyphcore-b2b",
    tab: "gestion",
    category: "Sistema a Medida",
    shortLabel: "Distribuidoras y Mayoristas",
    title: "GlyphCore B2B",
    tagline:
      "Control total de rutas, ventas a crédito y cobranzas sin depender de internet.",
    summary:
      "Plataforma comercial diseñada para distribuidoras con vendedores en calle y despachos diarios: registra pedidos, controla créditos vencidos y mantiene el stock exacto incluso sin señal.",
    problem:
      "Los equipos comerciales perdían pedidos en ruta por mala conexión y tardaban días en conciliar pagos y comisiones.",
    solution:
      "Creamos una herramienta ágil donde el vendedor factura desde el teléfono aunque esté desconectado y la oficina ve cada abono y despacho al instante.",
    gradient:
      "linear-gradient(155deg, #ffa033 0%, #ff8400 35%, #ff8ee5 72%, #d559ff 100%)",
    accentColor: "#ff8400",
    demoUrl: "https://b2b.glyphagency.tech",
    demoLabel: "Probar demo B2B",
    demoHint:
      "Al abrir, pulsa abajo «Vista Interactiva» para recorrer sus 3 portales sin clave.",
    features: ["Trabajo sin internet", "Multimoneda USD / Bs", "Facturación rápida"],
    highlights: [
      "Toma de pedidos en calle sin depender de datos móviles",
      "Control automático de cuentas por cobrar y límites de crédito",
      "Catálogo actualizado con precios y descuentos por cliente",
      "Reportes diarios claros para gerencia y comisiones",
    ],
    mockupLines: [
      {
        title: "Cobranza y Rutas al Día",
        subtitle: "Estado real de cuentas y despachos",
        stat: "Control total",
      },
      {
        title: "Pedido Móvil en Calle",
        subtitle: "Funciona aunque caiga la señal",
        stat: "Sin conexión",
      },
      {
        title: "Precios USD / Bolívares",
        subtitle: "Conversión clara en cada factura",
        stat: "Exacto",
      },
    ],
    metrics: [
      { label: "Operación", value: "Continuidad total" },
      { label: "Moneda", value: "Dólares y Bolívares" },
      { label: "Enfoque", value: "Ventas B2B" },
    ],
  },
  {
    id: "redes-meta-ads",
    tab: "web-marketing",
    category: "Redes y Meta Ads",
    shortLabel: "Instagram y Facebook",
    title: "Redes Sociales & Meta Ads",
    tagline:
      "Gestión profesional de redes, diseño limpio y campañas pagadas para atraer clientes.",
    summary:
      "Servicio estratégico y operativo pensado para dueños de negocio que necesitan presencia constante y profesional en Instagram y Facebook sin dedicar horas improvisando publicaciones ni desperdiciando presupuesto en anuncios sin segmentación.",
    problem:
      "Publicar sin rumbo, con diseños desordenados o usando el botón promocionar sin estrategia termina generando poco alcance comercial y cero clientes calificados.",
    solution:
      "Estructuramos tu calendario mensual, diseñamos piezas visuales claras y alineadas a tu marca, gestionamos tu comunidad y configuramos campañas segmentadas en Meta Ads.",
    gradient:
      "linear-gradient(155deg, #ffc157 0%, #ff8400 45%, #ff8ee5 100%)",
    accentColor: "#ff8400",
    features: [
      "Community Management",
      "Diseño para Redes",
      "Campañas Meta Ads",
    ],
    highlights: [
      "Planificación mensual y grilla de contenido enfocada en ventas",
      "Diseño gráfico limpio y funcional para feed, historias y portadas",
      "Gestión diaria de comunidad, mensajes clave y coherencia de marca",
      "Campañas publicitarias en Instagram y Facebook orientadas a consultas reales",
    ],
    mockupLines: [
      {
        title: "Calendario y Community",
        subtitle: "Presencia activa y constante cada semana",
        stat: "Instagram + FB",
      },
      {
        title: "Diseño Gráfico Comercial",
        subtitle: "Piezas claras que transmiten confianza",
        stat: "Identidad visual",
      },
      {
        title: "Campañas en Meta Ads",
        subtitle: "Segmentación directa hacia clientes potenciales",
        stat: "Consultas reales",
      },
    ],
    metrics: [
      { label: "Gestión", value: "Contenido y Pauta" },
      { label: "Dirección", value: "Mercadeo y Estrategia" },
      { label: "Objetivo", value: "Visibilidad y Ventas" },
    ],
  },
  {
    id: "glyph-auto",
    tab: "gestion",
    category: "Sistema a Medida",
    shortLabel: "Operaciones y Despachos",
    title: "Glyph Auto",
    tagline:
      "Coordinación multi-departamento con compuertas anti-error antes de cada entrega.",
    summary:
      "Sistema operativo y administrativo diseñado para conectar Ventas, Gerencia, Caja, Preparación Técnica y Documentación en tiempo real mediante reglas estrictas por cargo.",
    problem:
      "Las entregas se retrasaban o salían incompletas cuando administración, taller y despacho dependían de mensajes sueltos o planillas manuales.",
    solution:
      "Implementamos 6 roles con vista adaptada, cotizador multimoneda en vivo y una Compuerta de Entrega de 3 Barreras que solo libera la salida cuando todo está aprobado en verde.",
    gradient:
      "linear-gradient(155deg, #60a5fa 0%, #4f46e5 52%, #9333ea 100%)",
    accentColor: "#4f46e5",
    demoUrl: "https://auto.glyphagency.tech",
    demoLabel: "Probar demo en vivo",
    demoHint:
      "Acceso directo sin clave · Alterna entre 6 cargos desde «Ver como:» en la barra superior.",
    features: ["6 Roles en Vivo", "Compuerta Anti-Error", "Cotizador Instantáneo"],
    highlights: [
      "Permisos por cargo sin exponer costos internos al equipo de ventas",
      "Cotizador de contado, financiamiento directo y bancario con exportación",
      "Revisión técnica con checklist de 5 pasos bloqueante hasta completar 5/5",
      "Historial inmutable de movimientos y acta de entrega lista para imprimir",
    ],
    mockupLines: [
      {
        title: "Compuerta de Entrega 3/3",
        subtitle: "Pago, revisión y documentos en verde",
        stat: "Cero errores",
      },
      {
        title: "Selector «Ver como:»",
        subtitle: "Dirección, Gerencia, Ventas, Caja, Taller",
        stat: "6 roles activos",
      },
      {
        title: "Cotizador Multimoneda",
        subtitle: "Resumen listo para WhatsApp o PDF",
        stat: "Al instante",
      },
    ],
    metrics: [
      { label: "Control", value: "Compuerta 3 barreras" },
      { label: "Roles", value: "6 áreas conectadas" },
      { label: "Auditoría", value: "Historial inmutable" },
    ],
  },
  {
    id: "sistema-pos-pyme",
    tab: "gestion",
    category: "Punto de Venta & IA",
    shortLabel: "Comercios y Repuestos",
    title: "Sistema POS & Inventario IA",
    tagline:
      "Caja rápida, lectura de facturas de compra con IA y cierre diario transparente en USD y Bs.",
    summary:
      "Software comercial e inventario hecho para tiendas, repuestos y ferreterías que necesitan cobrar en múltiples métodos, cargar facturas de proveedores con IA y ver existencias reales.",
    problem:
      "Transcribir facturas largas a mano genera errores de costos y existencias, mientras la caja al cierre tarda horas en cuadrar entre dólares y bolívares.",
    solution:
      "Integramos caja ágil con pagos mixtos, Kardex auditable con alertas de reposición, lectura inteligente de facturas con IA y cierre diario por método de pago.",
    gradient:
      "linear-gradient(155deg, #ffd166 0%, #ff9b21 48%, #ff6b6b 100%)",
    accentColor: "#ff9b21",
    demoUrl: "https://pos.glyphagency.tech",
    demoLabel: "Probar demo POS",
    demoHint:
      "Acceso directo sin clave · Incluye lectura de facturas con IA, Kardex y selector «Ver como:».",
    features: ["Facturas con IA", "Pagos Mixtos", "Cierre Diario"],
    highlights: [
      "Lectura asistida por IA para extraer renglones y costos de facturas de compra",
      "Cobro ágil con efectivo, punto de venta, pago móvil, Zelle o pesos COP",
      "Alertas tempranas de inventario mínimo y agotado con Kardex auditable",
      "Cierres diarios X / Z por usuario y método de pago listos para imprimir",
    ],
    mockupLines: [
      {
        title: "Compras Asistidas con IA",
        subtitle: "Carga facturas de proveedor sin transcribir",
        stat: "Lectura IA",
      },
      {
        title: "Caja Rápida Multimoneda",
        subtitle: "USD, Bolívares a tasa BCV y pesos COP",
        stat: "Pagos mixtos",
      },
      {
        title: "Stock y Cierre Diario",
        subtitle: "Kardex en tiempo real y arqueo exacto",
        stat: "Cero fugas",
      },
    ],
    metrics: [
      { label: "Recepción", value: "Lectura IA" },
      { label: "Cierre", value: "En segundos" },
      { label: "Ideal para", value: "Tiendas y PyMEs" },
    ],
  },
  {
    id: "glyph-crm",
    tab: "gestion",
    category: "Sistema a Medida",
    shortLabel: "Seguimiento y Alertas",
    title: "Glyph CRM",
    tagline:
      "Seguimiento de clientes por etapas, alertas automáticas +24h y propuestas en 1 clic.",
    summary:
      "Plataforma comercial para no perder consultas de WhatsApp ni correos: organiza cada prospecto por etapa, prioriza atrasos y genera cotizaciones digitales compartibles.",
    problem:
      "Las consultas que entran por web, redes o WhatsApp se enfrían cuando quedan perdidas en chats personales sin seguimiento ni alertas.",
    solution:
      "Centralizamos el embudo comercial con tablero visual en PC y móvil, alertas cuando un cliente responde o supera el tiempo límite, y envío directo de propuestas.",
    gradient:
      "linear-gradient(155deg, #34d399 0%, #10b981 50%, #059669 100%)",
    accentColor: "#10b981",
    demoUrl: "https://crm.glyphagency.tech",
    demoLabel: "Probar demo CRM",
    demoHint:
      "Al abrir, pulsa el botón verde «Entrar a Demo Interactiva» para probarlo con datos de ejemplo.",
    features: ["Alertas +24h", "WhatsApp + Correo", "Propuestas Web"],
    highlights: [
      "Cola prioritaria para responder primero a clientes pendientes o atrasados",
      "Historial cronológico completo de WhatsApp, llamadas y correos por cliente",
      "Remitente personalizado por cada asesor o correo general configurable",
      "Propuestas comerciales digitales imprimibles listas para compartir",
    ],
    mockupLines: [
      {
        title: "Embudo Comercial Visual",
        subtitle: "Nuevo → Contactado → Propuesta → Cerrado",
        stat: "Cero fugas",
      },
      {
        title: "Alertas por Atraso +24h",
        subtitle: "Prioriza quién respondió o espera respuesta",
        stat: "En tiempo real",
      },
      {
        title: "Propuestas Compartibles",
        subtitle: "Enlace web profesional e imprimible",
        stat: "Cierre rápido",
      },
    ],
    metrics: [
      { label: "Seguimiento", value: "Alertas +24h" },
      { label: "Canales", value: "WhatsApp y Correo" },
      { label: "Cotizaciones", value: "Enlace web y PDF" },
    ],
  },
  {
    id: "glyphix-salud",
    tab: "gestion",
    category: "Gestión Clínica",
    shortLabel: "Clínicas y Consultorios",
    title: "Glyphix",
    tagline:
      "Agenda diaria de citas, pacientes y control financiero de consultorios en orden.",
    summary:
      "Sistema pensado para consultorios, clínicas y centros de servicio que necesitan organizar citas, atención diaria y control de ingresos sin depender de libretas.",
    problem:
      "Llevar citas en papel o chats genera solapamientos de horario y dificulta saber cuánto se cobró y qué pacientes requieren seguimiento.",
    solution:
      "Centralizamos agenda diaria, ficha de paciente, flujo de caja y recordatorios rápidos por WhatsApp en una interfaz clara y veloz.",
    gradient:
      "linear-gradient(160deg, #ff70e0 0%, #d559ff 50%, #9b4dff 100%)",
    accentColor: "#d559ff",
    demoUrl: "https://demos.glyphagency.tech/demos/citas?rubro=odontologia&cliente=Centro%20Clinico",
    demoLabel: "Probar demo de citas",
    demoHint:
      "Demo interactiva en vivo de agenda diaria, recordatorios por WhatsApp y control de cobros.",
    features: ["Agenda Diaria", "Control de Caja", "Recordatorios WA"],
    highlights: [
      "Agenda por especialista y horario sin choques ni citas duplicadas",
      "Confirmación y recordatorio en 1 clic hacia el WhatsApp del paciente",
      "Registro de abonos, saldo pendiente e ingresos diarios en USD y Bs",
      "Historial ordenado por paciente adaptable a clínica o barbería",
    ],
    mockupLines: [
      {
        title: "Agenda y Recepción",
        subtitle: "Turnos diarios sin solapamientos",
        stat: "Flujo ágil",
      },
      {
        title: "Confirmación por WhatsApp",
        subtitle: "Reduce inasistencias en cada jornada",
        stat: "1 clic",
      },
      {
        title: "Flujo de Caja del Día",
        subtitle: "Cobros por cita y método de pago",
        stat: "Ordenado",
      },
    ],
    metrics: [
      { label: "Enfoque", value: "Citas y Salud" },
      { label: "Confirmación", value: "Vía WhatsApp" },
      { label: "Finanzas", value: "Caja al día" },
    ],
  },
  {
    id: "catalogo-tienda-digital",
    tab: "gestion",
    category: "Sistema a Medida",
    shortLabel: "Tiendas y Pedidos Online",
    title: "Catálogo & Tienda Digital",
    tagline:
      "Vitrina online con precios en dólares y bolívares a tasa BCV y pedido listo para WhatsApp.",
    summary:
      "Catálogo autoadministrable conectado a WhatsApp para comercios y ferreterías que quieren mostrar su stock con precios actualizados automáticamente cada día.",
    problem:
      "Actualizar precios en bolívares manualmente cada mañana y anotar pedidos incompletos por chat consume tiempo y genera errores al cobrar.",
    solution:
      "Con solo actualizar la tasa del día todo el catálogo recalcula en Bs automáticamente, y el cliente arma su carrito y envía el pedido ordenado a tu WhatsApp.",
    gradient:
      "linear-gradient(155deg, #38bdf8 0%, #2563eb 55%, #1d4ed8 100%)",
    accentColor: "#2563eb",
    demoUrl: "https://demos.glyphagency.tech/demos/tienda",
    demoLabel: "Probar demo tienda",
    demoHint:
      "Explora el catálogo interactivo con recálculo automático en Bs y armado de pedido para WhatsApp.",
    features: ["Tasa BCV en Vivo", "Pedido WhatsApp", "Stock Actualizado"],
    highlights: [
      "Precios visibles en USD y bolívares calculados al instante según tasa del día",
      "Carrito rápido en celular sin registros complejos para el comprador",
      "Resumen estructurado del pedido listo para despachar en tienda o delivery",
      "Panel simple para activar ofertas y controlar disponibilidad",
    ],
    mockupLines: [
      {
        title: "Catálogo con Tasa del Día",
        subtitle: "Actualiza un valor y recalcula toda la tienda",
        stat: "USD / Bs",
      },
      {
        title: "Carrito Directo a WhatsApp",
        subtitle: "El pedido llega con cantidades y total listo",
        stat: "Sin fricción",
      },
      {
        title: "Gestión en Minutos",
        subtitle: "Edita productos y stock desde el teléfono",
        stat: "Autogestionable",
      },
    ],
    metrics: [
      { label: "Precios", value: "Recálculo en vivo" },
      { label: "Pedidos", value: "Directo a WhatsApp" },
      { label: "Ideal para", value: "Tiendas y Repuestos" },
    ],
  },
  {
    id: "aerolex-global",
    tab: "web-marketing",
    category: "Web Comercial",
    shortLabel: "Empresas y Servicios",
    title: "AeroLex Global",
    tagline:
      "Presencia web corporativa diseñada para proyectar seriedad y captar cotizaciones.",
    summary:
      "Sitio web empresarial creado para presentar servicios complejos con claridad ejecutiva, elevar la confianza de nuevos clientes y convertir visitas en contactos comerciales.",
    problem:
      "Una empresa con gran trayectoria perdía contratos frente a competidores porque su web lucía anticuada, lenta o difícil de navegar en teléfono.",
    solution:
      "Diseñamos una vitrina digital rápida, clara y enfocada en que cualquier prospecto entienda el servicio y solicite cotización en segundos.",
    gradient:
      "linear-gradient(155deg, #4b83ff 0%, #6d59ff 50%, #ff8ee5 100%)",
    accentColor: "#546dff",
    features: ["Diseño Corporativo", "Adaptado a Móvil", "Captación de Clientes"],
    highlights: [
      "Estructura clara que explica el valor del servicio desde el primer segundo",
      "Botones y formularios directos hacia cotización y WhatsApp comercial",
      "Navegación limpia pensada para clientes que revisan desde el teléfono",
      "Base optimizada para posicionarse y acompañar pauta digital",
    ],
    mockupLines: [
      {
        title: "Propuesta Clara al Entrar",
        subtitle: "El cliente entiende qué ofreces al instante",
        stat: "Impacto inicial",
      },
      {
        title: "Contacto Sin Fricción",
        subtitle: "Solicitudes listas por correo o WhatsApp",
        stat: "Más consultas",
      },
      {
        title: "Imagen Corporativa Sólida",
        subtitle: "Eleva el valor percibido de tu empresa",
        stat: "Alta confianza",
      },
    ],
    metrics: [
      { label: "Objetivo", value: "Captar clientes" },
      { label: "Experiencia", value: "Móvil y Escritorio" },
      { label: "Resultado", value: "Imagen Profesional" },
    ],
  },
  {
    id: "suite-verticales",
    tab: "web-marketing",
    category: "Web + Operación",
    shortLabel: "Tiendas, Gimnasios y Hoteles",
    title: "Suite Comercial por Rubro",
    tagline:
      "Tu web comercial conectada con atención en redes y operación ordenada por industria.",
    summary:
      "Ecosistema digital adaptable según tu tipo de negocio: unimos imagen en línea, captación desde redes y herramientas de gestión diarias pensadas para cada rubro.",
    problem:
      "Tener la web por un lado, las redes por otro y los clientes anotados en libretas rompe la experiencia y hace perder ventas ya interesadas.",
    solution:
      "Integramos presencia web, estrategia en redes y módulos operativos hechos para tiendas, gimnasios, estudios y hoteles.",
    gradient:
      "linear-gradient(155deg, #5ce1e6 0%, #4b83ff 52%, #b56bff 100%)",
    accentColor: "#4b83ff",
    features: ["Catálogo Online", "Cobro de Planes", "Imagen Unificada"],
    highlights: [
      "Catálogo web o landing comercial conectada con pedidos por WhatsApp",
      "Control de membresías, vencimientos y asistencias para gimnasios",
      "Gestión visual de habitaciones, reservas y cobros para hoteles",
      "Coherencia total entre lo que muestras en redes y cómo atiendes al cliente",
    ],
    mockupLines: [
      {
        title: "Tiendas y Catálogos",
        subtitle: "Vitrina online + pedidos ordenados",
        stat: "Venta ágil",
      },
      {
        title: "Gimnasios y Centros",
        subtitle: "Control de mensualidades y renovación",
        stat: "Cero fugas",
      },
      {
        title: "Hoteles y Posadas",
        subtitle: "Reservas claras y recepción en orden",
        stat: "Control diario",
      },
    ],
    metrics: [
      { label: "Integración", value: "Web + Redes + Gestión" },
      { label: "Adaptación", value: "Según tu rubro" },
      { label: "Crecimiento", value: "Escalable por etapas" },
    ],
  },
];

export interface ProcessStep {
  id: string;
  number: string;
  title: string;
  badge: string;
  description: string;
  gradient: string;
  mockupTag: string;
  mockupTitle: string;
  mockupBullets: string[];
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: "diagnostico",
    number: "01",
    title: "Entendemos tu negocio y tus metas",
    badge: "Sesión inicial",
    description:
      "Conversamos sobre cómo opera hoy tu empresa, qué te frena administrativamente o cómo quieres atraer más clientes por internet, redes y pauta.",
    gradient:
      "linear-gradient(135deg, #d7ecff 0%, #eaf5ff 55%, #f6fbff 100%)",
    mockupTag: "Paso 01 · Diagnóstico",
    mockupTitle: "Mapa claro de prioridades para tu empresa",
    mockupBullets: [
      "Identificamos fugas de tiempo, desorden en caja o fallas de visibilidad",
      "Definimos qué resuelve software, qué resuelve tu web y qué impulsan tus redes",
      "Propuesta transparente de alcance, tiempos y presupuesto sin tecnicismos",
    ],
  },
  {
    id: "construccion",
    number: "02",
    title: "Diseñamos y construimos a medida",
    badge: "Avances semanales",
    description:
      "Trabajamos en paralelo la base digital: desarrollamos tu sistema o web comercial y damos forma a tu imagen visual y estrategia de contenido en Meta.",
    gradient:
      "linear-gradient(135deg, #e7ffd7 0%, #f1ffe6 55%, #fcfff9 100%)",
    mockupTag: "Paso 02 · Ejecución",
    mockupTitle: "Entregas visibles cada semana",
    mockupBullets: [
      "Pantallas intuitivas que tu equipo entiende desde el primer día",
      "Línea gráfica coherente para web, Instagram y Facebook",
      "Ajustes continuos con tus comentarios antes de salir al público",
    ],
  },
  {
    id: "lanzamiento",
    number: "03",
    title: "Lanzamiento, campañas y acompañamiento",
    badge: "Puesta en marcha",
    description:
      "Dejamos el sistema o web operando con tu equipo capacitado, activamos la gestión de redes o campañas en Meta Ads y te acompañamos para seguir escalando.",
    gradient:
      "linear-gradient(135deg, #ffe7f7 0%, #fff0fa 55%, #fff9fd 100%)",
    mockupTag: "Paso 03 · Crecimiento",
    mockupTitle: "Tu negocio vendiendo con orden y respaldo",
    mockupBullets: [
      "Capacitación práctica incluida para todo tu personal",
      "Seguimiento mensual de redes sociales, diseño y rendimiento en Meta Ads",
      "Soporte directo con los cofundadores para nuevas etapas de crecimiento",
    ],
  },
];

export const CAPABILITY_BADGES = [
  { label: "Funciona sin internet", detail: "Tu caja y pedidos nunca se paran" },
  { label: "Redes sociales y Diseño", detail: "Presencia profesional en Instagram y FB" },
  { label: "Campañas Meta Ads", detail: "Anuncios enfocados en atraer clientes" },
  { label: "Multimoneda USD / Bs", detail: "Precios y cobranzas siempre claros" },
  { label: "Reportes claros PDF", detail: "Cierres, ventas y resultados medibles" },
  { label: "Respaldo directo", detail: "Acompañamiento real de principio a fin" },
];

export interface ScaleCategoryPill {
  label: string;
  bg: string;
  text: string;
  category: HeroCategory;
}

export const SCALE_CATEGORY_PILLS: ScaleCategoryPill[] = [
  {
    label: "sistemas de gestión",
    bg: "#ff6ef2",
    text: "#1a0418",
    category: "Sistema a Medida",
  },
  {
    label: "redes y Meta Ads",
    bg: "#ff9b21",
    text: "#1f0d00",
    category: "Redes y Meta Ads",
  },
  {
    label: "webs comerciales",
    bg: "#9ef756",
    text: "#0f2200",
    category: "Web Comercial",
  },
  {
    label: "planes integrales",
    bg: "#7ce8ff",
    text: "#00232b",
    category: "Plan Integral",
  },
];

export interface ServiceCardItem {
  id: string;
  variant: "software" | "marketing" | "agency";
  title: string;
  description: string;
  ctaLabel: string;
  presetCategory: HeroCategory;
  presetBrief: string;
}

export const SERVICE_CARDS: ServiceCardItem[] = [
  {
    id: "software-web",
    variant: "software",
    title: "Software a Medida & Webs",
    description:
      "Sistemas de ventas, inventario, clínicas o distribuidoras que operan hasta sin internet, junto con webs corporativas pensadas para vender.",
    ctaLabel: "Cotizar sistema o web",
    presetCategory: "Sistema a Medida",
    presetBrief:
      "Hola equipo de Glyph Agency, queremos cotizar un sistema a medida o página web comercial para ordenar y hacer crecer nuestro negocio.",
  },
  {
    id: "redes-meta",
    variant: "marketing",
    title: "Redes Sociales, Diseño & Meta Ads",
    description:
      "Gestión profesional como Community Manager, diseño limpio para tu marca y campañas segmentadas en Instagram y Facebook enfocadas en resultados.",
    ctaLabel: "Impulsar mis redes",
    presetCategory: "Redes y Meta Ads",
    presetBrief:
      "Hola equipo de Glyph Agency, nos interesa la gestión de redes sociales, diseño de contenido y campañas publicitarias en Instagram y Facebook.",
  },
  {
    id: "plan-integral",
    variant: "agency",
    title: "Estrategia Integral Glyph",
    description:
      "Une imagen comercial, pauta en Meta, página web y control operativo interno bajo un mismo equipo directivo que entiende administración y tecnología.",
    ctaLabel: "Solicitar plan integral",
    presetCategory: "Plan Integral",
    presetBrief:
      "Hola equipo de Glyph Agency, queremos evaluar un plan integral que combine web o sistema interno con estrategia de redes y Meta Ads.",
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-servicios",
    question: "¿Puedo contratar solo redes sociales o solo software, o ambos juntos?",
    answer:
      "Sí. Cada área funciona de forma independiente según lo que tu empresa necesite hoy: puedes contratar únicamente la gestión de redes sociales, diseño y pauta en Meta Ads, únicamente tu web o sistema de gestión, o combinar ambos frentes en un plan integral.",
  },
  {
    id: "faq-redes-meta",
    question: "¿Qué incluye el servicio de Redes Sociales y Meta Ads?",
    answer:
      "Trabajamos planificación estratégica de contenido, gestión diaria como Community Manager, diseño gráfico limpio adaptado a tu marca para Instagram y Facebook, y montaje de campañas pagadas en Meta Ads segmentadas para generar conversaciones y prospectos reales.",
  },
  {
    id: "faq-offline",
    question: "¿Los sistemas siguen funcionando si falla la conexión a internet?",
    answer:
      "Sí. Diseñamos los sistemas de punto de venta, inventario y toma de pedidos para que tu equipo siga cobrando y registrando operaciones con normalidad sin internet, actualizándose de forma automática cuando vuelve la señal.",
  },
  {
    id: "faq-monedas",
    question: "¿Se adaptan al manejo de dólares, bolívares y pagos mixtos?",
    answer:
      "Totalmente. El cálculo multimoneda, las tasas diarias, las cuentas por cobrar y los pagos combinados en efectivo, punto o transferencia forman parte natural de nuestras soluciones para negocios.",
  },
  {
    id: "faq-tiempos",
    question: "¿En cuánto tiempo podemos ver resultados o empezar a operar?",
    answer:
      "Una campaña de redes y presencia comercial puede activarse en los primeros días tras definir la estrategia. Una página web comercial o sistema a medida toma entre 2 y 6 semanas según el alcance, siempre con avances visibles cada semana.",
  },
  {
    id: "faq-remoto",
    question: "¿Atienden negocios fuera de Venezuela?",
    answer:
      "Sí. Trabajamos de forma remota con empresas y comercios en Venezuela y el exterior, adaptando horarios, monedas, flujos comerciales y tono de marca a cada mercado.",
  },
];
