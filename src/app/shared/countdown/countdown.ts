import { Component, computed, DestroyRef, inject, input, signal } from '@angular/core';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

/**
 * Cuenta atrás hasta la salida del rally.
 * `now` es un signal que se actualiza cada segundo y `timeLeft` se
 * recalcula sola con `computed` (sin suscripciones manuales).
 */
@Component({
  selector: 'app-countdown',
  template: `
    @if (finished()) {
      <p class="countdown__done">¡El rally ya está en marcha!</p>
    } @else {
      <div role="timer" aria-label="Tiempo restante hasta la salida">
        <ol class="countdown">
          @for (unit of units(); track unit.label) {
            <li class="countdown__unit">
              <span class="countdown__value">{{ unit.value }}</span>
              <span class="countdown__label">{{ unit.label }}</span>
            </li>
          }
        </ol>
      </div>
    }
  `,
  styleUrl: './countdown.scss',
})
export class Countdown {
  /** Fecha objetivo en formato ISO 8601. */
  readonly target = input.required<string>();

  private readonly now = signal(Date.now());

  readonly timeLeft = computed<TimeLeft>(() => {
    const diff = Math.max(0, new Date(this.target()).getTime() - this.now());
    return {
      days: Math.floor(diff / 86_400_000),
      hours: Math.floor((diff / 3_600_000) % 24),
      minutes: Math.floor((diff / 60_000) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  });

  readonly finished = computed(() => new Date(this.target()).getTime() <= this.now());

  readonly units = computed(() => {
    const t = this.timeLeft();
    const pad = (n: number) => String(n).padStart(2, '0');
    return [
      { label: 'días', value: String(t.days) },
      { label: 'horas', value: pad(t.hours) },
      { label: 'min', value: pad(t.minutes) },
      { label: 'seg', value: pad(t.seconds) },
    ];
  });

  constructor() {
    const id = setInterval(() => this.now.set(Date.now()), 1000);
    inject(DestroyRef).onDestroy(() => clearInterval(id));
  }
}
