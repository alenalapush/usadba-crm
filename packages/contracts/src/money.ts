/**
 * Денежные суммы хранятся и передаются только в копейках (minor units).
 * Branded type не даёт случайно сложить рубли с копейками.
 */
export type Kopecks = number & { readonly __brand: 'Kopecks' };

/** Значение уже в копейках. */
export const kopecks = (value: number): Kopecks => {
  if (!Number.isInteger(value)) {
    throw new Error('Сумма в копейках должна быть целым числом');
  }
  return value as Kopecks;
};

/** Значение в рублях (может быть дробным) → копейки. */
export const rubles = (value: number): Kopecks => kopecks(Math.round(value * 100));

/** Копейки → строка в рублях с двумя знаками. */
export const toRubles = (value: Kopecks): string => (value / 100).toFixed(2);
