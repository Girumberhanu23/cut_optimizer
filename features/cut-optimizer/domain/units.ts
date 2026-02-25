import type { UnitMode } from "./types";

export const MM_PER_INCH = 25.4;

export const formatFixed = (value: number, digits = 1) => value.toFixed(digits);

const formatDecimal = (value: number, digits = 3) => {
  const fixed = value.toFixed(digits);
  return fixed.replace(/\.0+$|(?<=\.[0-9]*[1-9])0+$/g, "");
};

const gcd = (a: number, b: number): number => {
  if (b === 0) {
    return a;
  }
  return gcd(b, a % b);
};

const toMixedFraction = (value: number, denominator = 16) => {
  const safe = Math.max(value, 0);
  let whole = Math.floor(safe);
  let numerator = Math.round((safe - whole) * denominator);

  if (numerator === denominator) {
    whole += 1;
    numerator = 0;
  }

  if (numerator === 0) {
    return `${whole}`;
  }

  const divisor = gcd(numerator, denominator);
  const reducedNumerator = numerator / divisor;
  const reducedDenominator = denominator / divisor;

  if (whole === 0) {
    return `${reducedNumerator}/${reducedDenominator}`;
  }

  return `${whole} ${reducedNumerator}/${reducedDenominator}`;
};

const parseInchesExpression = (value: string): number | null => {
  const cleaned = value.replaceAll('"', "").trim();

  if (!cleaned) {
    return null;
  }

  if (cleaned.includes(" ")) {
    const parts = cleaned.split(/\s+/);
    if (parts.length === 2 && parts[1].includes("/")) {
      const whole = Number(parts[0]);
      const fractionParts = parts[1].split("/");
      const numerator = Number(fractionParts[0]);
      const denominator = Number(fractionParts[1]);
      if (
        Number.isFinite(whole) &&
        Number.isFinite(numerator) &&
        Number.isFinite(denominator) &&
        denominator !== 0
      ) {
        return whole + numerator / denominator;
      }
      return null;
    }
  }

  if (cleaned.includes("/")) {
    const [numeratorRaw, denominatorRaw] = cleaned.split("/");
    const numerator = Number(numeratorRaw);
    const denominator = Number(denominatorRaw);
    if (
      Number.isFinite(numerator) &&
      Number.isFinite(denominator) &&
      denominator !== 0
    ) {
      return numerator / denominator;
    }
    return null;
  }

  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : null;
};

const parseFeetAndInches = (value: string): number | null => {
  const cleaned = value.replaceAll('"', "").trim();
  const match = cleaned.match(/^(-?\d+)\s*'?\s*(.*)$/);

  if (!match) {
    return null;
  }

  const feet = Number(match[1]);
  const inchesRaw = match[2].trim();

  if (!Number.isFinite(feet)) {
    return null;
  }

  if (!inchesRaw) {
    return feet * 12;
  }

  const inches = parseInchesExpression(inchesRaw);
  if (inches === null) {
    return null;
  }

  return feet * 12 + inches;
};

export const formatLengthInput = (millimeters: number, unit: UnitMode) => {
  const mm = Math.max(millimeters, 0);
  const inches = mm / MM_PER_INCH;

  if (unit === "metric") {
    return formatDecimal(mm, 2);
  }

  if (unit === "decimalInches") {
    return `${formatDecimal(inches, 3)}"`;
  }

  if (unit === "decimalFeetInches") {
    const feet = Math.floor(inches / 12);
    const inchRemainder = inches - feet * 12;
    return `${feet}' ${formatDecimal(inchRemainder, 3)}"`;
  }

  if (unit === "fractionalInches") {
    return `${toMixedFraction(inches)}"`;
  }

  const feet = Math.floor(inches / 12);
  const inchRemainder = inches - feet * 12;
  return `${feet}' ${toMixedFraction(inchRemainder)}"`;
};

export const parseLengthInput = (value: string, unit: UnitMode): number | null => {
  if (!value.trim()) {
    return 0;
  }

  if (unit === "metric") {
    const parsed = Number(value.trim());
    return Number.isFinite(parsed) ? parsed : null;
  }

  if (unit === "decimalInches" || unit === "fractionalInches") {
    const inches = parseInchesExpression(value);
    return inches === null ? null : inches * MM_PER_INCH;
  }

  const inches = parseFeetAndInches(value);
  return inches === null ? null : inches * MM_PER_INCH;
};

export const formatLengthLabel = (millimeters: number, unit: UnitMode) => {
  if (unit === "metric") {
    return `${formatFixed(millimeters, 1)} mm`;
  }

  if (unit === "decimalInches") {
    return `${formatFixed(millimeters / MM_PER_INCH, 2)} in`;
  }

  return formatLengthInput(millimeters, unit);
};
