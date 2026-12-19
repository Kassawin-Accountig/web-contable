// ─────────────────────────────────────────────────────────────
//  Datos del sitio. Edita SOLO este archivo para cambiar textos,
//  contacto y precios. Los [CORCHETES] son pendientes.
// ─────────────────────────────────────────────────────────────
export const site = {
  marca: 'Contable JS',
  nombre: 'Joaquín Sepúlveda',
  bajada: 'Asesoría contable y tributaria',
  descripcion:
    'Contador online para personas, emprendedores y pymes en todo Chile: declaración de renta, IVA mensual (F29), inicio de actividades y contabilidad mensual. Atención por videollamada con cita.',
  telefonoVisible: '+56 9 8414 1027',
  telefonoE164: '+56984141027',
  whatsapp: '56984141027',
  whatsappMensaje: 'Hola Joaquín, quiero hacer una consulta contable.',
  correo: '[TU CORREO]',
  horario: [
    { dias: 'Lunes a viernes', horas: '9:00 a 18:00' },
    { dias: 'Sábado', horas: '9:00 a 16:00' },
  ],
  horarioNota: 'Solo con cita agendada',
  // Para datos estructurados (Google / buscadores con IA)
  horarioSchema: [
    { dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '18:00' },
    { dayOfWeek: ['Saturday'], opens: '09:00', closes: '16:00' },
  ],
  // Formspree: crea un formulario en https://formspree.io y pega aquí tu endpoint.
  formEndpoint: 'https://formspree.io/f/[TU_ID]',
} as const;

export const whatsappUrl = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappMensaje)}`;

export const nav = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#proceso', label: 'Cómo trabajo' },
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#preguntas', label: 'Preguntas' },
  { href: '#contacto', label: 'Contacto' },
];

export const servicios = [
  {
    icono: 'user',
    titulo: 'Personas',
    bajada: 'Trabajadores, jubilados y profesionales independientes.',
    items: ['Declaración de renta (Operación Renta)', 'Boletas de honorarios y retenciones', 'Revisión de devoluciones del SII'],
    destacado: false,
  },
  {
    icono: 'star',
    titulo: 'Emprendedores',
    bajada: 'Si estás partiendo o ya vendes y quieres estar al día.',
    items: ['Inicio de actividades en el SII', 'Declaración mensual de IVA (F29)', 'Elección de régimen tributario'],
    destacado: true,
  },
  {
    icono: 'building',
    titulo: 'Pymes',
    bajada: 'Empresas que necesitan orden mensual y reportes claros.',
    items: ['Contabilidad mensual completa', 'Remuneraciones y liquidaciones', 'Regularización de atrasos'],
    destacado: false,
  },
] as const;

export const pasos = [
  { titulo: 'Diagnóstico gratis', texto: 'Conversamos 20 minutos por videollamada sobre tu situación y tus documentos.' },
  { titulo: 'Propuesta por escrito', texto: 'Recibes qué haré, en qué plazo y el precio cerrado.' },
  { titulo: 'Manos a la obra', texto: 'Ordeno, declaro y regularizo. Te aviso de cada avance.' },
];

export const preguntas = [
  { p: '¿Qué documentos necesito para la primera reunión?', r: 'Solo tu RUT y, si los tienes, tus últimos formularios del SII. En el diagnóstico te digo exactamente qué más hace falta.' },
  { p: '¿Atiendes de forma presencial o remota?', r: 'Atiendo de forma remota, por videollamada, en todo Chile.' },
  { p: '¿Cuánto cuesta y cómo se paga?', r: 'Depende del servicio y del tamaño de tu caso. Después de la reunión de diagnóstico gratuita por videollamada, te envío por escrito un presupuesto con precio cerrado: qué incluye, plazos y forma de pago. Sin cobros sorpresa.' },
  { p: '¿Cuál es tu horario de atención?', r: 'Lunes a viernes de 9:00 a 18:00 y sábados de 9:00 a 16:00, siempre con cita agendada.' },
  { p: '¿Cómo protegen mis datos tributarios?', r: 'Uso tu información solo para tu trámite y no la comparto con terceros. El detalle está en la política de privacidad.' },
];

export const motivos = [
  { value: 'renta', label: 'Declaración de renta' },
  { value: 'inicio', label: 'Inicio de actividades' },
  { value: 'iva', label: 'IVA mensual (F29)' },
  { value: 'pyme', label: 'Contabilidad para mi pyme' },
  { value: 'otra', label: 'Otra consulta' },
];

// Clientes: publica nombre y testimonio SOLO con autorización escrita del cliente.
export const clientes = [
  {
    nombre: 'Corredora de Propiedades L. Ortiz', // [CONFIRMAR NOMBRE EXACTO]
    rubro: 'Pyme, corretaje de propiedades',
    servicio: '[Servicio contratado]',
    testimonio: '[Testimonio de la clienta, con su autorización]',
    logo: 'ortiz', // archivo opcional: src/assets/fotos/ortiz.png
  },
];
