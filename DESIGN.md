---
name: Precision Support Interface
colors:
  surface: '#fbf8fa'
  surface-dim: '#dcd9db'
  surface-bright: '#fbf8fa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3f4'
  surface-container: '#f0edef'
  surface-container-high: '#eae7e9'
  surface-container-highest: '#e4e2e3'
  on-surface: '#1b1b1d'
  on-surface-variant: '#45474c'
  inverse-surface: '#303032'
  inverse-on-surface: '#f3f0f2'
  outline: '#75777d'
  outline-variant: '#c5c6cd'
  surface-tint: '#545f73'
  primary: '#091426'
  on-primary: '#ffffff'
  primary-container: '#1e293b'
  on-primary-container: '#8590a6'
  inverse-primary: '#bcc7de'
  secondary: '#505f76'
  on-secondary: '#ffffff'
  secondary-container: '#d0e1fb'
  on-secondary-container: '#54647a'
  tertiary: '#1e1200'
  on-tertiary: '#ffffff'
  tertiary-container: '#35260c'
  on-tertiary-container: '#a38c6a'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d8e3fb'
  primary-fixed-dim: '#bcc7de'
  on-primary-fixed: '#111c2d'
  on-primary-fixed-variant: '#3c475a'
  secondary-fixed: '#d3e4fe'
  secondary-fixed-dim: '#b7c8e1'
  on-secondary-fixed: '#0b1c30'
  on-secondary-fixed-variant: '#38485d'
  tertiary-fixed: '#fadfb8'
  tertiary-fixed-dim: '#ddc39d'
  on-tertiary-fixed: '#271902'
  on-tertiary-fixed-variant: '#564427'
  background: '#fbf8fa'
  on-background: '#1b1b1d'
  surface-variant: '#e4e2e3'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 30px
    fontWeight: '700'
    lineHeight: 38px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  headline-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-base:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  data-mono:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-max: 1440px
  sidebar-width: 280px
  gutter: 1.5rem
  margin-page: 2rem
  stack-gap: 1rem
---

## Brand & Style
This design system is engineered for high-density technical support environments where clarity, speed of recognition, and professional reliability are paramount. The aesthetic follows a **Corporate Modern** approach with a focus on functional minimalism. 

The target audience consists of technical dispatchers and engineers who require a "heads-up display" experience. The UI evokes a sense of calm authority through a structured grid, generous whitespace within data-heavy views, and a sophisticated neutral palette that allows semantic status colors to remain highly visible without causing cognitive fatigue.

## Colors
The color strategy utilizes a deep Navy Blue (`#1e293b`) for primary structural elements like sidebars and headers to provide a strong visual anchor. The background uses a very soft Light Gray (`#f8fafc`) to reduce screen glare during long shifts.

Semantic colors are strictly reserved for categorization and status signaling. Each category has a dedicated hue to allow for instant peripheral recognition in data tables and kanban views:
- **IT:** Blue (Reliability)
- **Electrical:** Amber (Energy/Caution)
- **Building:** Green (Safety/Structure)
- **Security:** Red (Urgency/Protection)
- **Telecom:** Indigo (Connectivity)

## Typography
Inter is the foundational typeface for this design system, chosen for its exceptional legibility in digital interfaces and neutral character. 

- **Hierarchy:** Use `display-lg` only for primary dashboard overviews. `headline-md` serves as the standard card and section title.
- **Data Display:** For ticket IDs, IP addresses, or technical coordinates, use the `data-mono` (Geist) variant to ensure character distinction (e.g., distinguishing '0' from 'O').
- **Labels:** Use `label-caps` for table headers and small metadata tags to create a clear visual distinction from interactive body text.

## Layout & Spacing
The layout follows a **Fixed Sidebar / Fluid Content** model. The sidebar remains anchored at 280px to provide persistent navigation, while the main content area utilizes a 12-column fluid grid.

- **Desktop:** 12 columns, 24px (1.5rem) gutters, 32px (2rem) outer margins.
- **Tablet:** 8 columns, 16px (1rem) gutters, 24px (1.5rem) outer margins.
- **Mobile:** 4 columns, 16px (1rem) gutters, 16px (1rem) outer margins. Sidebars should collapse into a bottom sheet or a hamburger overlay.

Spacing follows an 8px (0.5rem) linear scale to ensure mathematical harmony across all components.

## Elevation & Depth
This design system utilizes **Tonal Layering** combined with Tailwind-inspired soft shadows to define hierarchy.

- **Level 0 (Background):** `#f8fafc` — The canvas.
- **Level 1 (Cards/Surface):** `#ffffff` — Used for all primary content containers. Features a `shadow-sm` (subtle border-like shadow) to separate it from the background.
- **Level 2 (Interactive/Floating):** `#ffffff` — Used for dropdowns, modals, and active tooltips. Features a `shadow-xl` with a 15% opacity Navy Blue tint to create a sense of physical lift.

Borders are kept minimal, using `1px` solid `#e2e8f0` for internal card dividers and table rows.

## Shapes
The design language uses a **Rounded** philosophy to soften the technical nature of the data. 

- **Standard Containers:** Use `rounded-2xl` (1rem / 16px) for main dashboard cards and large modal containers.
- **Buttons & Inputs:** Use `rounded-lg` (0.5rem / 8px) to maintain a professional, clickable appearance.
- **Status Badges:** Use full pill-shaped rounding (`rounded-full`) to distinguish them from interactive buttons.

## Components

### Cards
Cards are the primary container. They must feature a white background, `rounded-2xl` corners, and a subtle `shadow-sm`. Header sections within cards should have a 1px bottom border.

### Status Badges
Badges use a "Low-Chroma" fill style: a 10% opacity background of the semantic color with 100% opacity text of the same color. This ensures the dashboard remains colorful but readable.

### Data Tables
Tables should prioritize horizontal space. Headers are `label-caps` in Slate Gray. Rows feature a subtle hover state (`bg-slate-50`) and a 1px bottom border. Avoid vertical grid lines.

### Sidebar Navigation
The sidebar uses the Navy Blue (`#1e293b`) background. Nav items should have an "Active" state consisting of a left-aligned 4px primary blue border and a subtle background highlight.

### Search Headers
The global search bar should be "sticky" at the top of the viewport. It uses a `shadow-sm` on scroll and features a prominent magnifying glass icon with a keyboard shortcut hint (e.g., `⌘K`) in the trailing position.

### Buttons
- **Primary:** Solid Navy Blue with white text.
- **Secondary:** White background, Slate Gray border, Navy Blue text.
- **Semantic:** Used sparingly for destructive (Red) or success (Green) actions.

---

## Evolution & Accessibility (Dark Mode & Asset Loading)

### Tema Escuro (Dark Mode)
O sistema possui suporte automático para Tema Escuro. Ele é ativado via CSS nativo usando a query `@media (prefers-color-scheme: dark)`, a qual detecta a preferência do sistema operacional do usuário.
Adicionalmente, os seletores de variáveis associados a `[data-theme="dark"]` estão implementados e documentados para permitir que uma funcionalidade futura de troca manual de tema (*theme toggle* via JavaScript) seja integrada de maneira direta no console de gerenciamento.

### Carregamento de Recursos Visuais (Imagens e Avatares)
Como parte da auditoria técnica de performance e acessibilidade:
* **Carregamento Preguiçoso (Lazy Loading)**: As imagens de perfil e avatares técnicos utilizam o atributo nativo `loading="lazy"` para poupar consumo de rede e otimizar a renderização inicial.
* **Migração para CDN Própria/Local**: Para produção e sustentabilidade a longo prazo, planeja-se migrar as fotos de perfil de técnicos hospedadas no domínio externo `lh3.googleusercontent.com` para a pasta física de assets locais (`assets/avatars/`) ou um domínio CDN unificado próprio da empresa.