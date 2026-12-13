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

Requisitos: Node.js 20.19+ (recomendado 22 LTS) y npm.

```bash
npm install
npm start           # http://localhost:4200
npm run build       # genera dist/classic-motor/browser
```

### Despliegue

- **Vercel**: importar el repositorio; *Framework preset* Angular, *Output directory* `dist/classic-motor/browser`. El archivo `vercel.json` redirige todas las rutas a `index.html` (SPA).
- **Netlify**: *Build command* `npm run build`, *Publish directory* `dist/classic-motor/browser`. El archivo `public/_redirects` ya incluye la regla SPA.

---

## Declaración del uso de herramientas de apoyo e Inteligencia Artificial

**Herramientas consultadas**

- **Claude (Anthropic)** — asistente de IA.
- Documentación oficial de Angular (angular.dev), MDN Web Docs y pautas WCAG 2.1 (W3C).

**Áreas del código donde prestaron asistencia**

- Propuesta de la arquitectura de carpetas, de los tokens de `_variables.scss` y de los mixins SCSS.
- Generación del código base de los componentes standalone, los servicios con signals y el filtrado del catálogo.
- Validadores personalizados del formulario (DNI/NIE, edad mínima, antigüedad del vehículo).
- Datos de ejemplo del mock JSON (participantes ficticios) e ilustraciones SVG de los vehículos.
- Redacción de comentarios y de este README.

**Validaciones realizadas**

- Compilación de producción (`ng build`) sin errores ni avisos.
- Revisión visual en 375 px, 768 px y 1440 px de todas las páginas.
- Pruebas manuales del filtrado del catálogo, del formulario (envío con errores, letra de DNI incorrecta, vehículo no histórico y envío correcto) y de la navegación por teclado (`Tab`, enlace de salto y foco visible).
- Comprobación del contraste de la paleta (calculado en la propia guía de estilo) y de que ningún archivo SCSS supera 3 niveles de anidamiento.
- Lectura y comprensión de todo el código, con modificaciones propias para la defensa.

**Cláusula obligatoria:**

«El alumno debe ser capaz de explicar y modificar en directo cualquier parte de su código; lo que no sepa explicar no se considerará de su autoría».

---

*Proyecto académico. Los participantes, pilotos y datos del evento son ficticios. Los nombres de
modelos de automóvil se usan con fines descriptivos.*
