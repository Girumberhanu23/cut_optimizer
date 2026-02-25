import type { PartItem, StockItem, UnitOption } from "./types";

export const createId = () =>
  `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

export const INITIAL_STOCKS: StockItem[] = [
  {
    id: createId(),
    label: "Board 2440 mm",
    length: 2440,
    width: 0,
    quantity: 10,
    unlimited: false,
  },
  {
    id: createId(),
    label: "Board 3050 mm",
    length: 3050,
    width: 0,
    quantity: 5,
    unlimited: false,
  },
];

export const INITIAL_PARTS: PartItem[] = [
  { id: createId(), label: "Side Panel", length: 830, width: 0, quantity: 4 },
  { id: createId(), label: "Shelf", length: 610, width: 0, quantity: 6 },
  { id: createId(), label: "Rail", length: 420, width: 0, quantity: 8 },
];

export const UNIT_OPTIONS: UnitOption[] = [
  { value: "metric", label: "Generic/Metric", example: "400" },
  { value: "decimalInches", label: "Decimal inches", example: "15.75\"" },
  {
    value: "decimalFeetInches",
    label: "Decimal feet & inches",
    example: "1' 3.75\"",
  },
  { value: "fractionalInches", label: "Fractional inches", example: "15 3/4\"" },
  {
    value: "fractionalFeetInches",
    label: "Fractional feet & inches",
    example: "1' 3 3/4\"",
  },
];
