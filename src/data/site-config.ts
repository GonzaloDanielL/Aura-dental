import type { SiteMetadata, NavigationItem } from '../types/index.js';

export const siteMetadata: SiteMetadata = {
  name: 'Aura Dental',
  tagline: 'Clínica Odontológica en Chimbote',
  description:
    'Atención odontológica integral, estética dental, ortodoncia e implantología en Chimbote, Perú. Diagnóstico preciso y cuidado dental personalizado.',
  city: 'Chimbote, Perú',
};

export const mainNavigation: NavigationItem[] = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Testimonios', href: '#testimonios' },
  { label: 'Contacto', href: '#contacto' },
];

export const footerNavigation: NavigationItem[] = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Clínica', href: '#nosotros' },
  { label: 'Testimonios', href: '#testimonios' },
  { label: 'Ubicación', href: '#contacto' },
];
