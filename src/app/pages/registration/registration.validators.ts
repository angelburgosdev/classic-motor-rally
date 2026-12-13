import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

const DNI_LETTERS = 'TRWAGMYFPDXBNJZSQVHLCKE';

/**
 * Valida un DNI (8 dígitos + letra) o NIE (X/Y/Z + 7 dígitos + letra)
 * comprobando que la letra de control es la correcta (módulo 23).
 */
export const dniNieValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const value = String(control.value ?? '').toUpperCase().trim();
  if (!value) return null; // del "obligatorio" se encarga Validators.required

  const match = /^([XYZ]?)(\d{7,8})([A-Z])$/.exec(value);
  if (!match) return { dniFormat: true };

  const [, prefix, digits, letter] = match;
  const nieMap: Record<string, string> = { X: '0', Y: '1', Z: '2' };
  const number = Number((prefix ? nieMap[prefix] : '') + digits);
  const validLength = prefix ? digits.length === 7 : digits.length === 8;

  if (!validLength) return { dniFormat: true };
  return DNI_LETTERS[number % 23] === letter ? null : { dniLetter: true };
};

/** El participante debe tener al menos `minAge` años. */
export function minAgeValidator(minAge: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;
    const birth = new Date(control.value);
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) age--;
    return age >= minAge ? null : { minAge: { required: minAge, actual: age } };
  };
}

/**
 * Un vehículo se considera histórico con 25 años o más de antigüedad
 * (criterio habitual de la normativa de vehículos históricos).
 */
export function historicVehicleValidator(minYears = 25, oldestYear = 1900): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const raw = control.value;
    if (raw === null || raw === '') return null;
    const year = Number(raw);
    const maxYear = new Date().getFullYear() - minYears;
    if (!Number.isInteger(year) || year < oldestYear) return { yearRange: { min: oldestYear, max: maxYear } };
    return year <= maxYear ? null : { notHistoric: { max: maxYear } };
  };
}
