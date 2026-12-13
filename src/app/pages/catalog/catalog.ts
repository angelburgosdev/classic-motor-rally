import { Component, computed, inject, signal } from '@angular/core';
import {
  CATEGORY_LABELS,
  Vehicle,
  VehicleCategory,
} from '../../core/models/vehicle.model';
import { VehicleService } from '../../core/services/vehicle.service';
import { VehicleCard } from '../../shared/vehicle-card/vehicle-card';

export type SortOption = 'dorsal' | 'year-asc' | 'year-desc' | 'power-desc';
type CategoryFilter = VehicleCategory | 'all';

/**
 * Catálogo interactivo de vehículos.
 *
 * ESTADO REACTIVO CON SIGNALS
 * ---------------------------
 *  · 4 signals guardan los criterios que elige el usuario
 *    (texto, categoría, década y orden).
 *  · `filteredVehicles` es un `computed` que combina la lista del servicio con
 *    esos 4 signals. Angular lo recalcula automáticamente (y solo cuando cambia
 *    alguno de ellos), por eso el filtrado es instantáneo y en tiempo real.
 */
@Component({
  selector: 'app-catalog',
  imports: [VehicleCard],
  templateUrl: './catalog.html',
  styleUrl: './catalog.scss',
})
export class Catalog {
  private readonly vehicleService = inject(VehicleService);

  readonly status = this.vehicleService.status;
  readonly vehicles = this.vehicleService.vehicles;

  // --- Estado de los filtros (signals escribibles) -----------------------------
  readonly searchTerm = signal('');
  readonly category = signal<CategoryFilter>('all');
  readonly decade = signal<number | 'all'>('all');
  readonly sortBy = signal<SortOption>('dorsal');

  // --- Datos derivados (computed) -------------------------------------------------
  readonly categories = computed(() => {
    const all = this.vehicles();
    const options: { value: CategoryFilter; label: string; count: number }[] = [
      { value: 'all', label: 'Todas', count: all.length },
    ];
    (Object.keys(CATEGORY_LABELS) as VehicleCategory[]).forEach((key) =>
      options.push({
        value: key,
        label: CATEGORY_LABELS[key],
        count: all.filter((v) => v.category === key).length,
      }),
    );
    return options;
  });

  /** Décadas presentes en los datos (1950, 1960, 1970…), ordenadas. */
  readonly decades = computed(() =>
    [...new Set(this.vehicles().map((v) => Math.floor(v.year / 10) * 10))].sort((a, b) => a - b),
  );

  /** Resultado final: filtrar por texto + categoría + década y ordenar. */
  readonly filteredVehicles = computed<Vehicle[]>(() => {
    const term = this.normalize(this.searchTerm().trim());
    const category = this.category();
    const decade = this.decade();

    const result = this.vehicles().filter((v) => {
      const matchesTerm =
        !term || this.normalize(`${v.brand} ${v.model} ${v.country} ${v.driver}`).includes(term);
      const matchesCategory = category === 'all' || v.category === category;
      const matchesDecade = decade === 'all' || Math.floor(v.year / 10) * 10 === decade;
      return matchesTerm && matchesCategory && matchesDecade;
    });

    return result.sort(this.sorter(this.sortBy()));
  });

  readonly resultCount = computed(() => this.filteredVehicles().length);

  readonly hasActiveFilters = computed(
    () =>
      this.searchTerm() !== '' ||
      this.category() !== 'all' ||
      this.decade() !== 'all' ||
      this.sortBy() !== 'dorsal',
  );

  // --- Manejadores de eventos del template -----------------------------------------
  onSearch(event: Event): void {
    this.searchTerm.set((event.target as HTMLInputElement).value);
  }

  onDecade(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.decade.set(value === 'all' ? 'all' : Number(value));
  }

  onSort(event: Event): void {
    this.sortBy.set((event.target as HTMLSelectElement).value as SortOption);
  }

  resetFilters(): void {
    this.searchTerm.set('');
    this.category.set('all');
    this.decade.set('all');
    this.sortBy.set('dorsal');
  }

  // --- Utilidades privadas ------------------------------------------------------------
  /** Minúsculas y sin tildes, para que "citroen" encuentre "Citroën". */
  private normalize(text: string): string {
    return text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '');
  }

  private sorter(option: SortOption): (a: Vehicle, b: Vehicle) => number {
    switch (option) {
      case 'year-asc':
        return (a, b) => a.year - b.year;
      case 'year-desc':
        return (a, b) => b.year - a.year;
      case 'power-desc':
        return (a, b) => b.power - a.power;
      default:
        return (a, b) => a.dorsal - b.dorsal;
    }
  }
}
