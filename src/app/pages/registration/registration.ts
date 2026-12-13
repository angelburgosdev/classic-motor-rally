import { CurrencyPipe } from '@angular/common';
import {
  afterNextRender,
  Component,
  computed,
  ElementRef,
  inject,
  Injector,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { AbstractControl, NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { startWith } from 'rxjs';
import { CATEGORY_LABELS, VehicleCategory } from '../../core/models/vehicle.model';
import {
  dniNieValidator,
  historicVehicleValidator,
  minAgeValidator,
} from './registration.validators';

/** Precios de inscripción (€). */
const BASE_FEE = 120;
const GUEST_FEE = 45;

/** Etiquetas legibles para el resumen de errores. */
const FIELD_LABELS: Record<string, string> = {
  'driver.firstName': 'Nombre',
  'driver.lastName': 'Apellidos',
  'driver.idNumber': 'DNI / NIE',
  'driver.birthDate': 'Fecha de nacimiento',
  'driver.email': 'Correo electrónico',
  'driver.phone': 'Teléfono',
  'vehicle.brand': 'Marca',
  'vehicle.model': 'Modelo',
  'vehicle.year': 'Año de fabricación',
  'vehicle.plate': 'Matrícula',
  'vehicle.category': 'Categoría',
  'extras.guests': 'Acompañantes',
  'legal.rules': 'Aceptación del reglamento',
  'legal.privacy': 'Política de privacidad',
};

@Component({
  selector: 'app-registration',
  imports: [ReactiveFormsModule, RouterLink, CurrencyPipe],
  templateUrl: './registration.html',
  styleUrl: './registration.scss',
})
export class Registration {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);

  readonly categories = Object.entries(CATEGORY_LABELS) as [VehicleCategory, string][];
  readonly maxYear = new Date().getFullYear() - 25;

  /** Formulario reactivo agrupado en participante, vehículo, extras y legal. */
  readonly form = this.fb.group({
    driver: this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      idNumber: ['', [Validators.required, dniNieValidator]],
      birthDate: ['', [Validators.required, minAgeValidator(18)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^(\+34\s?)?[6-9]\d{2}\s?\d{3}\s?\d{3}$/)]],
      coDriver: [''],
    }),
    vehicle: this.fb.group({
      brand: ['', Validators.required],
      model: ['', Validators.required],
      year: ['', [Validators.required, historicVehicleValidator()]],
      plate: [
        '',
        [
          Validators.required,
          // Formatos admitidos: 1234 ABC · M-1234-AB · M-123456 · 1234-H-BBB
          Validators.pattern(/^([0-9]{4}\s?[A-Z]{3}|[A-Z]{1,2}-?[0-9]{4,6}(-?[A-Z]{1,2})?|[0-9]{4}-?H-?[A-Z]{3})$/i),
        ],
      ],
      category: ['' as VehicleCategory | '', Validators.required],
    }),
    extras: this.fb.group({
      guests: [0, [Validators.min(0), Validators.max(4)]],
      notes: ['', Validators.maxLength(300)],
    }),
    legal: this.fb.group({
      rules: [false, Validators.requiredTrue],
      privacy: [false, Validators.requiredTrue],
    }),
  });

  /** ¿Se ha intentado enviar? (para mostrar todos los errores a la vez). */
  readonly submitted = signal(false);
  /** Datos de la inscripción confirmada (null hasta que se envía bien). */
  readonly confirmation = signal<ReturnType<Registration['form']['getRawValue']> | null>(null);

  /** Valores del formulario convertidos a signal para calcular el precio en vivo. */
  private readonly formValue = toSignal(
    this.form.valueChanges.pipe(startWith(this.form.getRawValue())),
    { initialValue: this.form.getRawValue() },
  );

  readonly guests = computed(() => Number(this.formValue().extras?.guests ?? 0) || 0);
  readonly total = computed(() => BASE_FEE + this.guests() * GUEST_FEE);
  readonly baseFee = BASE_FEE;
  readonly guestFee = GUEST_FEE;
  readonly notesLength = computed(() => this.formValue().extras?.notes?.length ?? 0);

  /** Lista de errores para el resumen accesible tras un envío fallido. */
  readonly errorSummary = signal<{ id: string; label: string }[]>([]);

  // --- Helpers usados por la plantilla ---------------------------------------------
  control(path: string): AbstractControl {
    return this.form.get(path)!;
  }

  isInvalid(path: string): boolean {
    const c = this.control(path);
    return c.invalid && (c.touched || this.submitted());
  }

  isValid(path: string): boolean {
    const c = this.control(path);
    return c.valid && c.touched && c.value !== '';
  }

  /** Mensaje de error legible para un campo (o cadena vacía si no hay). */
  errorFor(path: string): string {
    const errors = this.control(path).errors;
    if (!errors) return '';
    // Validators.requiredTrue también devuelve { required: true }
    if (errors['required'] && path.startsWith('legal')) return 'Debes aceptarlo para continuar.';
    if (errors['required']) return 'Este campo es obligatorio.';
    if (errors['minlength']) return `Introduce al menos ${errors['minlength'].requiredLength} caracteres.`;
    if (errors['maxlength']) return `Máximo ${errors['maxlength'].requiredLength} caracteres.`;
    if (errors['email']) return 'Introduce un correo válido (ej.: nombre@dominio.es).';
    if (errors['dniFormat']) return 'Formato no válido. Ej.: 12345678Z o X1234567L.';
    if (errors['dniLetter']) return 'La letra de control no corresponde al número.';
    if (errors['minAge']) return 'El piloto debe ser mayor de edad (18 años).';
    if (errors['notHistoric']) return `Solo vehículos fabricados en ${errors['notHistoric'].max} o antes.`;
    if (errors['yearRange']) return 'Introduce un año de fabricación válido.';
    if (errors['min'] || errors['max']) return 'Entre 0 y 4 acompañantes.';
    if (errors['pattern']) {
      return path.endsWith('phone')
        ? 'Teléfono español de 9 dígitos (ej.: 612 345 678).'
        : 'Matrícula no válida (ej.: 1234 ABC, M-1234-AB, 1234-H-BBB).';
    }
    return 'Valor no válido.';
  }

  /** Id del DOM de un campo a partir de su ruta (driver.email → f-driver-email). */
  fieldId(path: string): string {
    return 'f-' + path.replace('.', '-');
  }

  // --- Envío ------------------------------------------------------------------------
  onSubmit(): void {
    this.submitted.set(true);

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      const invalid = Object.keys(FIELD_LABELS).filter((p) => this.control(p).invalid);
      this.errorSummary.set(invalid.map((p) => ({ id: this.fieldId(p), label: FIELD_LABELS[p] })));
      // Lleva el foco al resumen de errores para que se anuncie (WCAG 3.3.1)
      this.focusAfterRender('#error-summary');
      return;
    }

    this.errorSummary.set([]);
    this.confirmation.set(this.form.getRawValue());
    this.focusAfterRender('#confirmation');
  }

  /** Mueve el foco a un elemento cuando Angular ya lo ha pintado en el DOM. */
  private focusAfterRender(selector: string): void {
    afterNextRender(
      () => this.host.nativeElement.querySelector<HTMLElement>(selector)?.focus(),
      { injector: this.injector },
    );
  }

  focusField(event: Event, id: string): void {
    event.preventDefault();
    this.host.nativeElement.querySelector<HTMLElement>('#' + id)?.focus();
  }

  categoryLabel(value: string): string {
    return CATEGORY_LABELS[value as VehicleCategory] ?? '';
  }

  reset(): void {
    this.form.reset();
    this.submitted.set(false);
    this.confirmation.set(null);
    this.errorSummary.set([]);
  }
}
