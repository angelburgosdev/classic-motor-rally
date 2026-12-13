import { DecimalPipe } from '@angular/common';
import { Component, computed, effect, inject, input } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { BODY_LABELS, CATEGORY_LABELS } from '../../core/models/vehicle.model';
import { VehicleService } from '../../core/services/vehicle.service';

/**
 * Ficha técnica detallada de un vehículo.
 * El parámetro `:id` de la ruta llega directamente al `input()` gracias a
 * `withComponentInputBinding()` (configurado en app.config.ts).
 */
@Component({
  selector: 'app-vehicle-detail',
  imports: [RouterLink, DecimalPipe],
  templateUrl: './vehicle-detail.html',
  styleUrl: './vehicle-detail.scss',
})
export class VehicleDetail {
  private readonly vehicleService = inject(VehicleService);
  private readonly title = inject(Title);

  /** Slug del vehículo, recibido desde la URL /catalogo/:id */
  readonly id = input.required<string>();

  readonly status = this.vehicleService.status;

  /** Lista ordenada por dorsal (para la navegación anterior / siguiente). */
  private readonly ordered = computed(() =>
    [...this.vehicleService.vehicles()].sort((a, b) => a.dorsal - b.dorsal),
  );

  private readonly index = computed(() => this.ordered().findIndex((v) => v.id === this.id()));

  readonly vehicle = computed(() => this.ordered()[this.index()]);
  readonly previous = computed(() => this.ordered()[this.index() - 1]);
  readonly next = computed(() => this.ordered()[this.index() + 1]);

  readonly categoryLabel = computed(() => {
    const v = this.vehicle();
    return v ? CATEGORY_LABELS[v.category] : '';
  });

  readonly bodyLabel = computed(() => {
    const v = this.vehicle();
    return v ? BODY_LABELS[v.bodyType] : '';
  });

  /** Dato técnico derivado: kg que mueve cada CV (menos = más ágil). */
  readonly weightToPower = computed(() => {
    const v = this.vehicle();
    return v ? v.weight / v.power : 0;
  });

  constructor() {
    // Título de pestaña dinámico con el nombre del coche (accesibilidad / SEO).
    effect(() => {
      const v = this.vehicle();
      if (v) this.title.setTitle(`${v.brand} ${v.model} (${v.year}) · I Rally Classic Motor`);
    });
  }
}
