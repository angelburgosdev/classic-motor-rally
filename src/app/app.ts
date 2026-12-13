import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './layout/footer/footer';
import { Header } from './layout/header/header';

/**
 * Componente raíz (standalone). Solo define el esqueleto semántico:
 * enlace de salto → <header> → <main> con el router → <footer>.
 */
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer],
  template: `
    <a class="skip-link" href="#contenido">Saltar al contenido principal</a>
    <app-header />
    <main id="contenido" class="app-main" tabindex="-1">
      <router-outlet />
    </main>
    <app-footer />
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
    }

    .app-main {
      flex: 1;
    }

    .app-main:focus {
      outline: none;
    }
  `,
})
export class App {}
