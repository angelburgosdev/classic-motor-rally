import { afterNextRender, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { VehicleService } from '../../core/services/vehicle.service';
import { VehicleCard } from '../../shared/vehicle-card/vehicle-card';

interface ColorToken {
  name: string;
  scss: string;
  value: string;
  /** Contraste frente a marfil (fondo) y tinta (texto). */
  contrastIvory: number;
  contrastInk: number;
}

interface ScaleToken {
  name: string;
  value: string;
  px: number;
}

/** Grupos de la paleta: nombre del grupo → tokens (sin el prefijo --color-). */
const COLOR_GROUPS: { title: string; tokens: string[] }[] = [
  {
    title: 'Marca',
    tokens: ['racing-green', 'racing-green-dark', 'racing-green-light', 'burgundy', 'burgundy-dark', 'leather', 'leather-light', 'brass'],
  },
  { title: 'Cromados', tokens: ['chrome', 'chrome-light', 'chrome-dark'] },
  { title: 'Neutros', tokens: ['ivory', 'paper', 'ink', 'ink-soft', 'white'] },
  { title: 'Estados', tokens: ['success', 'error', 'warning'] },
];

const FONT_SIZES = ['xs', 'sm', 'base', 'md', 'lg', 'xl', '2xl', '3xl', '4xl'];
const SPACING = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];
const BREAKPOINTS = ['mobile', 'tablet', 'desktop'];

/**
 * Guía de estilo interactiva (/guia-estilo).
 *
 * Los valores NO están copiados a mano: _tokens.scss vuelca los mapas de
 * _variables.scss como custom properties (--color-*, --fs-*, --space-*…) y
 * este componente las lee en tiempo real con getComputedStyle. Si se cambia
 * un color en _variables.scss, la guía lo refleja automáticamente.
 */
@Component({
  selector: 'app-style-guide',
  imports: [VehicleCard, RouterLink],
  templateUrl: './style-guide.html',
  styleUrl: './style-guide.scss',
})
export class StyleGuide {
  private readonly vehicleService = inject(VehicleService);

  readonly colorGroups = signal<{ title: string; tokens: ColorToken[] }[]>([]);
  readonly fontSizes = signal<ScaleToken[]>([]);
  readonly spacing = signal<ScaleToken[]>([]);
  readonly breakpoints = signal<{ name: string; value: string }[]>([]);
  readonly fonts = signal<{ name: string; role: string; value: string }[]>([]);

  /** Vehículo de ejemplo para mostrar la tarjeta real del catálogo. */
  readonly sampleVehicle = computed(() => this.vehicleService.vehicles()[0]);

  readonly buttonVariants = [
    { label: 'Primario', modifier: '' },
    { label: 'Secundario', modifier: 'button--secondary' },
    { label: 'Contorno', modifier: 'button--ghost' },
  ];

  readonly buttonStates = [
    { label: 'Normal', modifier: '' },
    { label: 'Hover', modifier: 'button--is-hover' },
    { label: 'Activo', modifier: 'button--is-active' },
    { label: 'Foco', modifier: 'button--is-focus' },
    { label: 'Deshabilitado', modifier: 'button--is-disabled' },
  ];

  /** Muestra de texto editable para probar la jerarquía tipográfica. */
  readonly sampleText = signal('Precisión de época, al segundo');

  constructor() {
    // Se lee el DOM solo en el navegador y tras el primer renderizado.
    afterNextRender(() => this.readTokens());
  }

  onSampleText(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.sampleText.set(value || 'Precisión de época, al segundo');
  }

  /** Clase CSS del indicador de contraste según WCAG 2.1. */
  wcagLevel(ratio: number): 'AAA' | 'AA' | 'AA grande' | 'No apto' {
    if (ratio >= 7) return 'AAA';
    if (ratio >= 4.5) return 'AA';
    if (ratio >= 3) return 'AA grande';
    return 'No apto';
  }

  private readTokens(): void {
    const styles = getComputedStyle(document.documentElement);
    const read = (prop: string) => styles.getPropertyValue(prop).trim();
    const rootPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    const toPx = (v: string) => (v.endsWith('rem') ? parseFloat(v) * rootPx : parseFloat(v) || 0);

    const ivory = read('--color-ivory');
    const ink = read('--color-ink');

    this.colorGroups.set(
      COLOR_GROUPS.map((group) => ({
        title: group.title,
        tokens: group.tokens.map((name) => {
          const value = read(`--color-${name}`);
          return {
            name,
            scss: `color('${name}')`,
            value,
            contrastIvory: contrastRatio(value, ivory),
            contrastInk: contrastRatio(value, ink),
          };
        }),
      })),
    );

    this.fontSizes.set(
      FONT_SIZES.map((name) => {
        const value = read(`--fs-${name}`);
        return { name, value, px: toPx(value) };
      }).reverse(),
    );

    this.spacing.set(
      SPACING.map((name) => {
        const value = read(`--space-${name}`);
        return { name, value, px: toPx(value) };
      }),
    );

    this.breakpoints.set(BREAKPOINTS.map((name) => ({ name, value: read(`--bp-${name}`) })));

    this.fonts.set([
      { name: 'Display', role: 'Titulares y cifras destacadas', value: read('--font-display') },
      { name: 'Body', role: 'Texto corrido, formularios y navegación', value: read('--font-body') },
      { name: 'Mono', role: 'Datos técnicos, tiempos y dorsales', value: read('--font-mono') },
    ]);
  }
}

// --- Cálculo de contraste WCAG (luminancia relativa) ------------------------------------
function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  const n = parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function luminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(a: string, b: string): number {
  if (!a.startsWith('#') || !b.startsWith('#')) return 0;
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return Math.round(((l1 + 0.05) / (l2 + 0.05)) * 100) / 100;
}
