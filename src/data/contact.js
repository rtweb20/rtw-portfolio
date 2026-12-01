/** Reemplazá los valores vacíos cuando RTW tenga canales públicos confirmados. */
export const contact = {
  whatsappNumber: '', // Formato internacional sin +, espacios ni guiones: 549...
  instagramHandle: '', // Solo el usuario, sin @
  email: '',
};

export const whatsappUrl = (message = 'Hola, quiero consultar por una página web.') =>
  contact.whatsappNumber
    ? `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`
    : null;

export const instagramUrl = () =>
  contact.instagramHandle ? `https://instagram.com/${contact.instagramHandle}` : null;
