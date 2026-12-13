import { DecimalPipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CATEGORY_LABELS, Vehicle } from '../../core/models/vehicle.model';

/**
 * Tarjeta descriptiva de un vehículo (presentacional: solo recibe datos).
 * Se usa en la portada (destacados) y en el catálogo.
 */
@Component({
  selector: 'app-vehicle-card',
  imports: [RouterLink, DecimalPipe],
  templateUrl: './vehicle-card.html',
  styleUrl: './vehicle-card.scss',
})
export class VehicleCard {
  /** Vehículo a mostrar (obligatorio). */
  readonly vehicle = input.required<Vehicle>();
  /** Nivel del encabezado para mantener la jerarquía correcta en cada página. */
  readonly headingLevel = input<2 | 3>(3);

  readonly categoryLabel = computed(() => CATEGORY_LABELS[this.vehicle().category]);
}
