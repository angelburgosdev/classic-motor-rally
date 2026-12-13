import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { Vehicle } from '../models/vehicle.model';

/** Estado de la carga de datos. */
export type LoadStatus = 'loading' | 'ready' | 'error';

/**
 * Servicio de datos de vehículos.
 *
 * - Lee el mock JSON local `public/data/vehicles.json` con HttpClient (una sola vez).
 * - Guarda el resultado en un `signal` privado y lo expone en solo lectura,
 *   de modo que cualquier componente que lo lea se actualiza solo.
 */
@Injectable({ providedIn: 'root' })
export class VehicleService {
  private readonly http = inject(HttpClient);

  private readonly _vehicles = signal<Vehicle[]>([]);
  private readonly _status = signal<LoadStatus>('loading');

  /** Lista completa de vehículos (solo lectura). */
  readonly vehicles = this._vehicles.asReadonly();
  /** Estado de la petición: loading | ready | error. */
  readonly status = this._status.asReadonly();

  /** Vehículos marcados como destacados (para la portada). */
  readonly featured = computed(() => this._vehicles().filter((v) => v.featured));

  constructor() {
    this.load();
  }

  /** Lanza (o relanza) la petición al JSON local. */
  load(): void {
    this._status.set('loading');
    this.http.get<Vehicle[]>('data/vehicles.json').subscribe({
      next: (data) => {
        this._vehicles.set(data);
        this._status.set('ready');
      },
      error: () => this._status.set('error'),
    });
  }

  /** Devuelve un vehículo por su id (slug) o `undefined` si no existe. */
  getById(id: string): Vehicle | undefined {
    return this._vehicles().find((v) => v.id === id);
  }
}
