# Contexto Vivo del Proyecto: Aura Dental (`Aura-web`)
> Consolidado por el agente en el Paso 5 de `/generar`.

## 1. Información del Negocio
- **Nombre Comercial:** Aura Dental
- **Rubro / Sector:** Salud / Medicina / Odontología / Clínicas (`salud`)
- **Ubicación Geográfica:** Chimbote, Áncash, Perú
- **Estado de Verificación:** Se realizó búsqueda web para "Aura Dental Chimbote". No se encontraron datos duros públicos verificados (dirección, teléfono, WhatsApp, email u horario oficial) para la clínica con esa razón social en Chimbote, por lo que todos los datos duros faltantes se mantienen marcados con `[COMPLETAR_...]` en `src/data/clinic-data.ts`. Los servicios odontológicos y testimonios se estructuraron de forma coherente e ilustrativa para el rubro.

## 2. Sistema de Diseño (Regla 60-30-10 & Estilo Minimalista Limpio)
- **Paleta Activa (`src/styles/tokens.css`):**
  - **60% Dominante:** `#F4F4F4` (`--color-bg-main`), `#FFFFFF` (`--color-bg-surface`), `#EAEAEA` (`--color-bg-surface-elevated`)
  - **30% Secundario / Estructural:** `#303841` (`--color-primary`), `#4A545F` (`--color-secondary`), `#D9DCDF` (`--color-border`)
  - **10% Acento:** `#00B7B5` (`--color-accent`), `#009E9C` (`--color-accent-hover`), `#007A78` (`--color-accent-dark`)
- **Tipografías (`@fontsource`):**
  - `--font-heading`: `"Plus Jakarta Sans"` (600, 700)
  - `--font-body`: `"Inter"` (400, 500, 600)

## 3. Arquitectura (Arquetipo Atomic Light — Astro 5 + Tailwind CSS v4)
- **Contratos y Datos:**
  - `src/types/index.ts`
  - `src/data/site-config.ts`
  - `src/data/clinic-data.ts`
- **Átomos (`src/components/ui/`):**
  - `Button.astro`, `Container.astro`, `SectionHeading.astro`, `ClinicLogo.astro`, `IconArrow.astro`
- **Tarjetas (`src/components/cards/`):**
  - `ServiceCard.astro`, `TestimonialCard.astro`
- **Secciones (`src/components/sections/`):**
  - `HeroSection.astro`
  - `ServicesCarouselSection.astro`
  - `AboutSection.astro`
  - `TestimonialsSection.astro`
  - `ContactSection.astro`
- **Layout y Páginas:**
  - `src/components/layout/Header.astro`, `src/components/layout/Footer.astro`, `src/components/layout/BaseLayout.astro`
  - `src/pages/index.astro`

## 4. Pendientes de Información (`[COMPLETAR_...]`)
Reemplazar en `src/data/clinic-data.ts` con los datos oficiales de la clínica:
- `[COMPLETAR_DIRECCION]` — Dirección exacta en Chimbote
- `[COMPLETAR_TELEFONO]` — Teléfono fijo o móvil de atención
- `[COMPLETAR_WHATSAPP]` — Número de WhatsApp para citas
- `[COMPLETAR_EMAIL]` — Correo electrónico oficial
- `[COMPLETAR_HORARIO_LUN_VIE]` — Horario de atención de lunes a viernes
- `[COMPLETAR_HORARIO_SAB]` — Horario de atención de sábados

## 5. Recursos Visuales en `src/assets/images/`
Todas las imágenes son optimizadas automáticamente a WebP por Astro (`<Image />`):
- `hero-clinic.jpg` — Generada con IA (interior minimalista de clínica odontológica) — usada en `HeroSection.astro`.
- `about-interior.jpg` — Generada con IA (sala de espera y arquitectura interior) — usada en `AboutSection.astro`.
- `footer-detail.jpg` — Generada con IA (detalle arquitectónico de recepción) — usada en `Footer.astro`.
- `testimonial-1.jpg`, `testimonial-2.jpg`, `testimonial-3.jpg` — Generadas con IA (retratos editoriales de pacientes) — usadas en `TestimonialsSection.astro`.
- `testimonial-4.jpg` — Fotografía libre de Pexels — usada en `TestimonialsSection.astro`.
- `service-integral.jpg`, `service-estetica.jpg`, `service-implantes.jpg`, `service-ortodoncia.jpg`, `service-endodoncia.jpg`, `service-odontopediatria.jpg` — Fotografías clínicas libres de Pexels/Unsplash — usadas en `ServicesCarouselSection.astro`.
