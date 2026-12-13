import { Component, computed, inject } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { ProgramService } from '../../core/services/program.service';
import { VehicleService } from '../../core/services/vehicle.service';
import { Countdown } from '../../shared/countdown/countdown';
import { VehicleCard } from '../../shared/vehicle-card/vehicle-card';

@Component({
  selector: 'app-home',
  imports: [RouterLink, VehicleCard, Countdown],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  private readonly vehicleService = inject(VehicleService);
  private readonly programService = inject(ProgramService);
  private readonly sanitizer = inject(DomSanitizer);

  readonly event = this.programService.event;
  readonly featured = this.vehicleService.featured;
  readonly vehiclesStatus = this.vehicleService.status;

  /** Cifras clave calculadas a partir de los JSON. */
  readonly stats = computed(() => [
    { value: this.event()?.totalKm ?? '—', label: 'kilómetros de ruta' },
    { value: this.programService.regularityStages().length, label: 'tramos de regularidad' },
    { value: this.vehicleService.vehicles().length, label: 'vehículos confirmados' },
    { value: this.event()?.maxEntries ?? '—', label: 'plazas disponibles' },
  ]);

  /**
   * URL del mapa interactivo de OpenStreetMap construida con las coordenadas
   * del JSON. Angular exige marcarla como segura para usarla en un <iframe>.
   */
  readonly mapUrl = computed<SafeResourceUrl | null>(() => {
    const e = this.event();
    if (!e) return null;
    const d = 0.012;
    const bbox = [e.lng - d, e.lat - d / 2, e.lng + d, e.lat + d / 2].join(',');
    return this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${e.lat},${e.lng}`,
    );
  });

  readonly mapLink = computed(() => {
    const e = this.event();
    return e
      ? `https://www.openstreetmap.org/?mlat=${e.lat}&mlon=${e.lng}#map=16/${e.lat}/${e.lng}`
      : '#';
  });
}
