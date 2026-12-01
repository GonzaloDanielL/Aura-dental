import type {
  DentalService,
  AboutHighlight,
  TestimonialItem,
  ContactInfo,
} from '../types/index.js';

import heroClinicImg from '../assets/images/hero-clinic.jpg';
import aboutInteriorImg from '../assets/images/about-interior.jpg';
import footerDetailImg from '../assets/images/footer-detail.jpg';
import serviceIntegralImg from '../assets/images/service-integral.jpg';
import serviceEsteticaImg from '../assets/images/service-estetica.jpg';
import serviceImplantesImg from '../assets/images/service-implantes.jpg';
import serviceOrtodonciaImg from '../assets/images/service-ortodoncia.jpg';
import serviceEndodonciaImg from '../assets/images/service-endodoncia.jpg';
import serviceOdontopediatriaImg from '../assets/images/service-odontopediatria.jpg';
import testimonial1Img from '../assets/images/testimonial-1.jpg';
import testimonial2Img from '../assets/images/testimonial-2.jpg';
import testimonial3Img from '../assets/images/testimonial-3.jpg';
import testimonial4Img from '../assets/images/testimonial-4.jpg';

export const heroData = {
  headline: 'Odontología moderna en Chimbote',
  subheadline:
    'Diagnóstico digital y tratamientos odontológicos precisos para cuidar tu salud bucal con calidez y transparencia.',
  ctaLabel: 'Agendar evaluación',
  ctaHref: '#contacto',
  concepts: ['Diagnóstico Digital', 'Estética Dental', 'Ortodoncia', 'Implantología'],
  image: heroClinicImg,
  imageAlt: 'Interior minimalista y luminoso de la clínica odontológica Aura Dental en Chimbote',
};

export const dentalServices: DentalService[] = [
  {
    id: 'odontologia-integral',
    title: 'Odontología Integral',
    summary: 'Evaluación preventiva, profilaxis ultrasónica y restauraciones conservadoras para el cuidado diario.',
    ctaLabel: 'Consultar',
    ctaHref: '#contacto',
    image: serviceIntegralImg,
    imageAlt: 'Consulta de odontología integral y diagnóstico clínico en Aura Dental',
  },
  {
    id: 'estetica-dental',
    title: 'Estética Dental',
    summary: 'Blanqueamiento clínico, carillas y diseño armónico de sonrisa respetando la estructura natural.',
    ctaLabel: 'Consultar',
    ctaHref: '#contacto',
    image: serviceEsteticaImg,
    imageAlt: 'Sonrisa natural saludable tras tratamiento de estética dental',
  },
  {
    id: 'implantologia',
    title: 'Implantología Oral',
    summary: 'Rehabilitación fija de piezas dentales mediante planificación precisa y materiales biocompatibles.',
    ctaLabel: 'Consultar',
    ctaHref: '#contacto',
    image: serviceImplantesImg,
    imageAlt: 'Equipamiento clínico moderno para implantología oral en Aura Dental',
  },
  {
    id: 'ortodoncia',
    title: 'Ortodoncia',
    summary: 'Alineación dental con brackets convencionales, estéticos o alineadores transparentes a medida.',
    ctaLabel: 'Consultar',
    ctaHref: '#contacto',
    image: serviceOrtodonciaImg,
    imageAlt: 'Atención especializada de ortodoncia y alineación dental',
  },
  {
    id: 'endodoncia',
    title: 'Endodoncia',
    summary: 'Tratamientos de conducto con instrumentación precisa para conservar piezas dentales sin dolor.',
    ctaLabel: 'Consultar',
    ctaHref: '#contacto',
    image: serviceEndodonciaImg,
    imageAlt: 'Sala clínica equipada para procedimientos de endodoncia',
  },
  {
    id: 'odontopediatria',
    title: 'Odontopediatría',
    summary: 'Cuidado bucal preventivo y acompañamiento amigable diseñado para niños y adolescentes.',
    ctaLabel: 'Consultar',
    ctaHref: '#contacto',
    image: serviceOdontopediatriaImg,
    imageAlt: 'Equipo odontológico brindando atención cercana en clínica',
  },
];

export const aboutHighlight: AboutHighlight = {
  heading: 'Precisión clínica en un entorno sereno',
  description:
    'En Aura Dental combinamos protocolos estrictos de bioseguridad, equipamiento diagnóstico actualizado y explicaciones claras en cada etapa de tu tratamiento en Chimbote.',
  ctaLabel: 'Conocer horarios',
  ctaHref: '#contacto',
  image: aboutInteriorImg,
  imageAlt: 'Arquitectura interior minimalista y sala de espera de Aura Dental',
};

export const testimonialsData: TestimonialItem[] = [
  {
    id: 'testimonio-1',
    quote:
      'Me explicaron cada paso del diagnóstico antes de iniciar mi tratamiento. La atención fue puntual, ordenada y sin molestias.',
    authorName: 'Valeria Mendoza',
    authorDetail: 'Paciente de Estética Dental',
    image: testimonial1Img,
    imageAlt: 'Retrato de Valeria Mendoza, paciente de Aura Dental',
  },
  {
    id: 'testimonio-2',
    quote:
      'El ambiente de la clínica transmite mucha tranquilidad desde que llegas. Recomiendo su enfoque preventivo y claro.',
    authorName: 'Carlos Paredes',
    authorDetail: 'Paciente de Odontología Integral',
    image: testimonial2Img,
    imageAlt: 'Retrato de Carlos Paredes, paciente de Aura Dental',
  },
  {
    id: 'testimonio-3',
    quote:
      'Llevé a cabo mi rehabilitación dental con seguimiento constante en cada cita. Destaco la limpieza e higiene del consultorio.',
    authorName: 'Lucía Vásquez',
    authorDetail: 'Paciente de Implantología',
    image: testimonial3Img,
    imageAlt: 'Retrato de Lucía Vásquez, paciente de Aura Dental',
  },
  {
    id: 'testimonio-4',
    quote:
      'Excelente trato durante todo mi control de ortodoncia. Las citas siempre empiezan a tiempo y resuelven todas mis dudas.',
    authorName: 'Mateo Salcedo',
    authorDetail: 'Paciente de Ortodoncia',
    image: testimonial4Img,
    imageAlt: 'Retrato de Mateo Salcedo, paciente de Aura Dental',
  },
];

export const contactInfo: ContactInfo = {
  heading: 'Agenda tu cita en Chimbote',
  address: 'Av Grau Mz 1, Chimbote, Áncash, Perú',
  phone: '+51 999 111 222',
  whatsapp: '+51 999 111 222',
  email: 'aura@gmail.com',
  accessNote: 'Atención previa cita en Chimbote. Estacionamiento y acceso peatonal según sede.',
  mapQuery: 'Chimbote, Ancash, Peru',
  schedule: [
    { days: 'Lunes a Viernes', hours: '9:00 am - 6:00 pm' },
    { days: 'Sábados', hours: '9:00 am - 12:00 am' },
    { days: 'Domingos y Feriados', hours: 'Cerrado' },
  ],
};

export const footerVisual = {
  image: footerDetailImg,
  imageAlt: 'Detalle arquitectónico de la recepción minimalista de Aura Dental',
};
