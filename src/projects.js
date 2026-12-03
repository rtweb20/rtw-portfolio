/**
 * Proyectos reales del portafolio RTW.
 * Para sumar una web, copiá un objeto, completá sus campos y pegá el bloque
 * dentro del arreglo. Las categorías admitidas se derivan de estos datos.
 * Para una demo en video, agregá video y usá imagen como portada.
 * Si no hay un sitio público, omití el campo url.
 */
export const projects = [
  {
    id: 'quiero-pizza',
    titulo: 'Quiero Pizza',
    categoria: 'Webs',
    rubro: 'Gastronomía',
    descripcion: 'Sitio para una pizzería con acceso a pedidos y una sección con información del local.',
    imagen: '/assets/projects/quiero-pizza.webp',
    video: '/assets/projects/quiero-pizza.mp4',
  },
  {
    id: 'mon-parfum',
    titulo: 'Mon-Parfum',
    categoria: 'Catálogos',
    rubro: 'Perfumería',
    descripcion: 'Tienda online de perfumes, con catálogo organizado para descubrir fragancias.',
    imagen: '/assets/projects/mon-parfum.png',
    url: 'https://mon-parfum-2k0l.onrender.com',
    destacado: true,
    tecnologias: ['Catálogo online', 'Tienda digital'],
  },
  {
    id: 'tienda-limpieza',
    titulo: 'Tienda de limpieza',
    categoria: 'Catálogos',
    rubro: 'Artículos de limpieza',
    descripcion: 'Catálogo digital para una tienda de productos de limpieza y cuidado del hogar.',
    imagen: '/assets/projects/tienda-limpieza.png',
    url: 'https://limpieza-tienda.onrender.com',
    destacado: true,
    tecnologias: ['Catálogo online', 'Tienda digital'],
  },
  {
    id: 'hamburguesa-bandido',
    titulo: 'Hamburguesa Bandido',
    categoria: 'Webs',
    rubro: 'Gastronomía',
    descripcion: 'Sitio para una hamburguesería con carta digital y acceso a pedidos.',
    imagen: '/assets/projects/download.webp',
  },
  {
    id: 'blessed',
    titulo: 'Blessed',
    categoria: 'Sistemas',
    rubro: 'Barbería',
    descripcion: 'Panel de gestión para registrar cortes y consultar resúmenes diarios, pagos semanales y propinas.',
    imagen: '/assets/projects/download (1).webp',
  },
];

