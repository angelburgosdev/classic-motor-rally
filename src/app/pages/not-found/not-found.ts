import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <section class="section not-found" aria-labelledby="nf-title">
      <div class="container not-found__inner">
        <p class="not-found__code" aria-hidden="true">404</p>
        <h1 id="nf-title" class="not-found__title">Te has salido del road-book</h1>
        <p class="not-found__text">La página que buscas no existe o ha cambiado de ruta.</p>
        <a class="button" routerLink="/">Volver al inicio</a>
      </div>
    </section>
  `,
  styles: `
    @use 'abstracts' as *;

    .not-found {
      &__inner {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: space(4);
        text-align: center;
      }

      &__code {
        @include mono;
        font-size: fs('4xl');
        font-weight: fw('bold');
        color: $color-secondary;
      }

      &__title {
        @include heading('xl');
      }

      &__text {
        color: $color-text-muted;
      }
    }
  `,
})
export class NotFound {}
