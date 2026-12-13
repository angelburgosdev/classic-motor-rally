# I Rally & Concentración Histórica Classic Motor

Plataforma web oficial del **I Rally & Concentración Histórica Classic Motor**, desarrollada en
**Angular 22** con Standalone Components, Signals y SCSS modular con metodología BEM.

> Trabajo evaluable **DIW-T1** · 2.º DAW · Joyfe · Evaluación I (Navidad 2026/2027)

## Enlaces

| | |
| --- | --- |
| **Repositorio público** | https://github.com/angelburgosdev/classic-motor-rally _(pendiente de publicar)_ |
| **Aplicación en producción** | https://classic-motor-rally.vercel.app _(pendiente de desplegar)_ |

---

## Funcionalidades

| Ruta | Página | Contenido |
| --- | --- | --- |
| `/` | Inicio | Banner con cuenta atrás, cifras del evento, vehículos destacados, categorías y mapa interactivo (OpenStreetMap) del punto de encuentro. |
| `/catalogo` | Catálogo | Listado filtrable en tiempo real (texto, categoría, década y orden) con **Signals**. |
| `/catalogo/:id` | Ficha técnica | Año, categoría, motor, cilindrada, potencia, peso, relación peso/potencia, equipo e historial. |
| `/itinerario` | Itinerario | Mapa SVG interactivo de las etapas y cronograma de la jornada filtrable por tipo. |
| `/inscripcion` | Inscripción | Formulario reactivo con validación (DNI/NIE con letra de control, mayoría de edad, vehículo histórico ≥ 25 años, matrícula, teléfono…) y precio calculado en vivo. |
| `/guia-estilo` | Guía de estilo | Tokens leídos en vivo (paleta con contraste WCAG, tipografía, espaciado, breakpoints), botones en todos sus estados y componentes base. |

## Requisitos técnicos y dónde se cumplen

| Requisito | Implementación |
| --- | --- |
| Standalone Components | Todos los componentes (`src/app/**`). No existe ningún `NgModule`. |
| `provideRouter` | `src/app/app.config.ts` + `src/app/app.routes.ts` (rutas lazy con `loadComponent`, incluida `/guia-estilo`). |
| Signals (`signal`, `computed`) | Filtro del catálogo en `src/app/pages/catalog/catalog.ts` (4 `signal` + `computed` `filteredVehicles`). También en servicios, cuenta atrás, itinerario y formulario. |
| Mock JSON local | `public/data/vehicles.json` y `public/data/program.json`, leídos con `HttpClient` en `src/app/core/services/`. |
| Flexbox y CSS Grid | Layouts propios en todas las páginas (sin frameworks CSS). |
| `_variables.scss` | `src/styles/abstracts/_variables.scss`: colores, fuentes, tamaños, espaciados, radios, sombras y breakpoints. |
| BEM ≤ 3 niveles | Bloques `.block`, elementos `&__element`, modificadores `&--modifier`. Ningún archivo supera 3 niveles de anidamiento. |
| Mobile-First 375/768/1440 | Mixin `mq()` en `src/styles/abstracts/_mixins.scss` → `@media (min-width: 375px / 768px / 1440px)`. |
| HTML5 semántico | `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `figure`, `address`, `time`, `dl`. |
| `lang`, `alt`, `:focus-visible` | `<html lang="es">` en `src/index.html`; `alt` descriptivo en todas las imágenes; anillo de foco global en `src/styles/base/_base.scss`. |
| Frameworks CSS | No se utiliza ninguno: todo el CSS es propio. |

## Estructura del proyecto

```
src/
├── app/
│   ├── app.ts / app.config.ts / app.routes.ts
│   ├── core/
│   │   ├── models/        → interfaces TypeScript (Vehicle, Stage, Activity…)
│   │   └── services/      → VehicleService, ProgramService (HttpClient + signals)
│   ├── layout/            → Header (menú responsive) y Footer
│   ├── shared/            → VehicleCard, Countdown, Logo
│   └── pages/             → Home, Catalog, VehicleDetail, Itinerary, Registration, StyleGuide, NotFound
├── styles/
│   ├── abstracts/         → _variables.scss (tokens) + _mixins.scss (mq, container, focus-ring…)
│   ├── base/              → _reset, _tokens (custom properties), _base (tipografía y foco)
│   └── components/        → .button, .badge, .field, .section, .page-intro (BEM globales)
└── styles.scss            → punto de entrada
public/
├── data/                  → mock JSON
└── img/cars/              → ilustraciones SVG originales de los vehículos
```

## Puesta en marcha

Requisitos: Node.js 22.22.3+ o 24.15+ (recomendado 24 LTS) y npm.

```bash
npm install
npm start           # http://localhost:4200
npm run build       # genera dist/classic-motor/browser
```

### Despliegue

- **Vercel**: importar el repositorio; *Framework preset* Angular, *Output directory* `dist/classic-motor/browser`. El archivo `vercel.json` redirige todas las rutas a `index.html` (SPA).
- **Netlify**: *Build command* `npm run build`, *Publish directory* `dist/classic-motor/browser`. El archivo `public/_redirects` ya incluye la regla SPA.

---

