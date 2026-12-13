import { Routes } from '@angular/router';

/**
 * Rutas de la aplicación.
 * Cada página es un Standalone Component cargado de forma diferida
 * (`loadComponent`), así cada sección se descarga solo cuando se visita.
 * La propiedad `title` actualiza el <title> del documento (accesibilidad).
 */
export const routes: Routes = [
  {
    path: '',
    title: 'Inicio · I Rally Classic Motor',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },
  {
    path: 'catalogo',
    title: 'Catálogo de vehículos · I Rally Classic Motor',
    loadComponent: () => import('./pages/catalog/catalog').then((m) => m.Catalog),
  },
  {
    path: 'catalogo/:id',
    title: 'Ficha técnica · I Rally Classic Motor',
    loadComponent: () =>
      import('./pages/vehicle-detail/vehicle-detail').then((m) => m.VehicleDetail),
  },
  {
    path: 'itinerario',
    title: 'Itinerario y programa · I Rally Classic Motor',
    loadComponent: () => import('./pages/itinerary/itinerary').then((m) => m.Itinerary),
  },
  {
    path: 'inscripcion',
    title: 'Inscripción · I Rally Classic Motor',
    loadComponent: () =>
      import('./pages/registration/registration').then((m) => m.Registration),
  },
  {
    path: 'guia-estilo',
    title: 'Guía de estilo · I Rally Classic Motor',
    loadComponent: () => import('./pages/style-guide/style-guide').then((m) => m.StyleGuide),
  },
  {
    path: '**',
    title: 'Página no encontrada · I Rally Classic Motor',
    loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound),
  },
];
