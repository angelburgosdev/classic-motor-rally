import { Component, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs';
import { Logo } from '../../shared/logo/logo';

interface NavItem {
  label: string;
  path: string;
  exact: boolean;
}

/**
 * Cabecera con navegación principal.
 * En móvil el menú se pliega tras un botón accesible (aria-expanded);
 * el estado abierto/cerrado es un signal.
 */
@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, Logo],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  readonly navItems: NavItem[] = [
    { label: 'Inicio', path: '/', exact: true },
    { label: 'Catálogo', path: '/catalogo', exact: false },
    { label: 'Itinerario', path: '/itinerario', exact: false },
    { label: 'Inscripción', path: '/inscripcion', exact: false },
    { label: 'Guía de estilo', path: '/guia-estilo', exact: false },
  ];

  /** ¿Está desplegado el menú móvil? */
  readonly menuOpen = signal(false);

  constructor() {
    // Cierra el menú móvil al completar cualquier navegación.
    inject(Router)
      .events.pipe(
        filter((e) => e instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.menuOpen.set(false));
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }
}
