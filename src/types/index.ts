import type { ImageMetadata } from 'astro';

// Contratos de datos Contract-First para Aura Dental
export interface SiteMetadata {
  name: string;
  tagline: string;
  description: string;
  city: string;
  url?: string;
}

export interface NavigationItem {
  label: string;
  href: string;
}

export interface DentalService {
  id: string;
  title: string;
  summary: string;
  ctaLabel: string;
  ctaHref: string;
  image: ImageMetadata;
  imageAlt: string;
}

export interface AboutHighlight {
  heading: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  image: ImageMetadata;
  imageAlt: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  authorName: string;
  authorDetail: string;
  image: ImageMetadata;
  imageAlt: string;
}

export interface ClinicScheduleRow {
  days: string;
  hours: string;
}

export interface ContactInfo {
  heading: string;
  address: string;
  phone: string;
  whatsapp: string;
  email: string;
  accessNote: string;
  mapQuery: string;
  schedule: ClinicScheduleRow[];
}
