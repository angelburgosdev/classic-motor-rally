import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { ProgramData } from '../models/program.model';
import { LoadStatus } from './vehicle.service';

/**
 * Servicio con la información del evento, el cronograma y las etapas,
 * leídos del mock JSON local `public/data/program.json`.
 */
@Injectable({ providedIn: 'root' })
export class ProgramService {
  private readonly http = inject(HttpClient);

  private readonly _data = signal<ProgramData | null>(null);
  private readonly _status = signal<LoadStatus>('loading');

  readonly status = this._status.asReadonly();
  readonly event = computed(() => this._data()?.event ?? null);
  readonly activities = computed(() => this._data()?.activities ?? []);
  readonly stages = computed(() => this._data()?.stages ?? []);

  /** Solo los tramos cronometrados. */
  readonly regularityStages = computed(() =>
    this.stages().filter((s) => s.type === 'regularity'),
  );

  constructor() {
    this.http.get<ProgramData>('data/program.json').subscribe({
      next: (data) => {
        this._data.set(data);
        this._status.set('ready');
      },
      error: () => this._status.set('error'),
    });
  }
}
