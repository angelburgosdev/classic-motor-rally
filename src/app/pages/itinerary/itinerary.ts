import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Activity, ActivityType, Stage } from '../../core/models/program.model';
import { ProgramService } from '../../core/services/program.service';

/** Segmento del mapa: une la etapa anterior con la actual. */
interface RouteSegment {
  id: string;
  path: string;
  type: Stage['type'];
}

type ActivityFilter = ActivityType | 'all';

@Component({
  selector: 'app-itinerary',
  imports: [RouterLink],
  templateUrl: './itinerary.html',
  styleUrl: './itinerary.scss',
})
export class Itinerary {
  private readonly program = inject(ProgramService);

  readonly event = this.program.event;
  readonly stages = this.program.stages;
  readonly status = this.program.status;

  // --- Cronograma -------------------------------------------------------------
  readonly activityFilters: { value: ActivityFilter; label: string }[] = [
    { value: 'all', label: 'Toda la jornada' },
    { value: 'stage', label: 'Tramos' },
    { value: 'social', label: 'Social' },
    { value: 'ceremony', label: 'Ceremonias' },
    { value: 'admin', label: 'Verificaciones' },
  ];

  readonly activityFilter = signal<ActivityFilter>('all');

  readonly visibleActivities = computed<Activity[]>(() => {
    const filter = this.activityFilter();
    const list = this.program.activities();
    return filter === 'all' ? list : list.filter((a) => a.type === filter);
  });

  readonly typeLabels: Record<ActivityType, string> = {
    admin: 'Verificaciones',
    social: 'Social',
    stage: 'Tramo',
    ceremony: 'Ceremonia',
  };

  // --- Mapa de etapas -------------------------------------------------------------
  /** Id de la etapa seleccionada (por defecto, la salida). */
  readonly selectedId = signal('s0');

  readonly selectedStage = computed(
    () => this.stages().find((s) => s.id === this.selectedId()) ?? this.stages()[0],
  );

  /** Km acumulados hasta la etapa seleccionada (incluida). */
  readonly accumulatedKm = computed(() => {
    const selected = this.selectedStage();
    if (!selected) return 0;
    return this.stages()
      .filter((s) => s.order <= selected.order)
      .reduce((total, s) => total + s.km, 0);
  });

  /** Segmentos curvos del trazado SVG, calculados a partir de las coordenadas. */
  readonly segments = computed<RouteSegment[]>(() => {
    const s = this.stages();
    return s.slice(1).map((stage, i) => {
      const from = s[i];
      // Punto de control desplazado para dar una curva suave de carretera de montaña
      const cx = (from.x + stage.x) / 2 + (i % 2 === 0 ? 30 : -30);
      const cy = (from.y + stage.y) / 2 + (i % 2 === 0 ? -25 : 25);
      return {
        id: stage.id,
        path: `M${from.x},${from.y} Q${cx},${cy} ${stage.x},${stage.y}`,
        type: stage.type,
      };
    });
  });

  selectStage(id: string): void {
    this.selectedId.set(id);
  }
}
