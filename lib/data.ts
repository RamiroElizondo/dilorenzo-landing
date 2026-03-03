// ===========================================
// DILORENZO PEINADOS - DATOS EDITABLES
// Edita este archivo para actualizar el contenido
// ===========================================

export const siteConfig = {
  name: "Dilorenzo Peinados",
  description: "Más de 100 años en San Juan, Argentina. Peluquería y peinados masculinos y femeninos.",
  url: "https://dilorenzopeinados.com",
  logo: "/images/logo.png",
}

export const navLinks = [
  { label: "Principal", href: "#hero" },
  { label: "Servicios", href: "#servicios" },
  { label: "Historia", href: "#historia" },
  { label: "Galería", href: "#galeria" },
  { label: "Noticias", href: "#noticias" },
  { label: "Contacto", href: "#contacto" },
]

export const hero = {
  title: "Cortes y peinados masculinos y femeninos",
  subtitle: "Más de 100 años en San Juan",
  ctaPrimary: "Reservar por WhatsApp",
  ctaSecondary: "Ver galería",
  backgroundImage: "/images/hero-bg.jpg",
}

export const whatsappNumbers = {
  uomo: {
    number: "2645671619",
    label: "UOMO",
    description: "Cortes y peinados masculinos",
  },
  dona: {
    number: "2645665803",
    label: "DONA",
    description: "Cortes y peinados femeninos",
  },
}

export const servicesUomo = [
  {
    id: "corte-uomo",
    title: "Corte Clásico",
    description: "Cortes tradicionales y modernos con técnicas de precisión.",
    icon: "scissors",
    price: "Desde $3.500",
  },
  {
    id: "peinado-uomo",
    title: "Peinado",
    description: "Peinados para eventos especiales con productos premium.",
    icon: "sparkles",
    price: "Desde $2.500",
  },
  {
    id: "barba-uomo",
    title: "Barba",
    description: "Perfilado y diseño de barba con navaja y máquina.",
    icon: "user",
    price: "Desde $2.000",
  },
  {
    id: "color-uomo",
    title: "Color",
    description: "Cobertura de canas y colores naturales.",
    icon: "palette",
    price: "Desde $4.500",
  },
]

export const servicesDona = [
  {
    id: "corte-dona",
    title: "Corte",
    description: "Cortes personalizados para todo tipo de cabello y estilo.",
    icon: "scissors",
    price: "Desde $5.000",
  },
  {
    id: "peinado-dona",
    title: "Peinado",
    description: "Peinados elegantes para eventos, bodas y celebraciones.",
    icon: "sparkles",
    price: "Desde $4.500",
  },
  {
    id: "color-dona",
    title: "Color",
    description: "Tinturas, mechas, balayage y técnicas de coloración.",
    icon: "palette",
    price: "Desde $8.000",
  },
  {
    id: "eventos-dona",
    title: "Eventos",
    description: "Servicio completo para novias, quinceañeras y fiestas.",
    icon: "crown",
    price: "Consultar",
  },
]

export const timeline = [
  {
    year: "1920",
    title: "Tradición",
    description: "Don Giuseppe Dilorenzo abre las puertas del primer salón en el corazón de San Juan, trayendo las técnicas más refinadas de la barbería italiana.",
  },
  {
    year: "1960",
    title: "Familia",
    description: "La segunda generación toma las riendas, expandiendo el negocio y sumando servicios femeninos bajo la dirección de María Dilorenzo.",
  },
  {
    year: "1990",
    title: "Evolución",
    description: "Modernización completa del salón, incorporando las últimas tendencias internacionales sin perder la esencia artesanal.",
  },
  {
    year: "2020",
    title: "100 Años",
    description: "Un siglo de historia, confianza y excelencia. Cuatro generaciones dedicadas al arte del peinado en San Juan.",
  },
]

export const galleryImages = [
  { id: 1, src: "/images/gallery/1.jpg", alt: "Corte masculino clásico", category: "Cortes" },
  { id: 2, src: "/images/gallery/2.jpg", alt: "Peinado de novia", category: "Peinados" },
  { id: 3, src: "/images/gallery/3.jpg", alt: "Interior del salón", category: "Salón" },
  { id: 4, src: "/images/gallery/4.jpg", alt: "Coloración femenina", category: "Cortes" },
  { id: 5, src: "/images/gallery/5.jpg", alt: "Evento especial", category: "Eventos" },
  { id: 6, src: "/images/gallery/6.jpg", alt: "Corte moderno", category: "Cortes" },
  { id: 7, src: "/images/gallery/7.jpg", alt: "Peinado elegante", category: "Peinados" },
  { id: 8, src: "/images/gallery/8.jpg", alt: "Detalle del salón", category: "Salón" },
]

export const galleryCategories = ["Todos", "Cortes", "Peinados", "Eventos", "Salón"]

export const news = [
  {
    id: 1,
    title: "Celebramos 100 años de historia",
    excerpt: "Dilorenzo Peinados cumple un siglo sirviendo a la comunidad sanjuanina con dedicación y excelencia.",
    date: "15 de Marzo, 2024",
    image: "/images/news/100-years.jpg",
    slug: "100-anos-historia",
  },
  {
    id: 2,
    title: "Nuevas tendencias primavera 2024",
    excerpt: "Descubrí los cortes y colores que marcarán tendencia esta temporada en nuestro salón.",
    date: "1 de Septiembre, 2024",
    image: "/images/news/trends.jpg",
    slug: "tendencias-primavera-2024",
  },
  {
    id: 3,
    title: "Cursos de perfeccionamiento",
    excerpt: "Nuestro equipo participó de capacitaciones internacionales para traerte lo último en técnicas.",
    date: "20 de Julio, 2024",
    image: "/images/news/courses.jpg",
    slug: "cursos-perfeccionamiento",
  },
]

export const contact = {
  address: "Av. San Martín 456, San Juan, Argentina",
  phone: "+54 264 567 1619",
  email: "info@dilorenzopeinados.com",
  mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3402.548!2d-68.537!3d-31.537!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDMyJzEzLjIiUyA2OMKwMzInMTMuMiJX!5e0!3m2!1ses!2sar!4v1234567890",
  hours: [
    { day: "Lunes a Viernes", time: "9:00 - 20:00" },
    { day: "Sábados", time: "9:00 - 18:00" },
    { day: "Domingos", time: "Cerrado" },
  ],
  social: {
    instagram: "https://instagram.com/dilorenzopeinados",
    facebook: "https://facebook.com/dilorenzopeinados",
    whatsapp: "https://wa.me/2645671619",
  },
}

export const footer = {
  copyright: "© 2026 Dilorenzo Peinados. Todos los derechos reservados.",
  createdBy: "Creado por Tu Nombre / Agencia",
}

export const serviceOptions = [
  "Corte",
  "Peinado",
  "Color",
  "Barba",
  "Evento especial",
  "Otro",
]

export const timePreferences = [
  "Mañana (9:00 - 12:00)",
  "Mediodía (12:00 - 15:00)",
  "Tarde (15:00 - 18:00)",
  "Noche (18:00 - 20:00)",
]
