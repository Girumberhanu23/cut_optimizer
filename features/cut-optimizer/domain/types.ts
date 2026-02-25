export type UnitMode =
  | "metric"
  | "decimalInches"
  | "decimalFeetInches"
  | "fractionalInches"
  | "fractionalFeetInches";

export type UnitOption = {
  value: UnitMode;
  label: string;
  example: string;
};

export type StockItem = {
  id: string;
  label: string;
  length: number;
  width: number;
  quantity: number;
  unlimited: boolean;
};

export type PartItem = {
  id: string;
  label: string;
  length: number;
  width: number;
  quantity: number;
};

export type Piece = {
  sourceId: string;
  label: string;
  length: number;
};

export type PlannedBar = {
  stockId: string;
  stockLabel: string;
  stockLength: number;
  pieces: Piece[];
};

export type OptimizationResult = {
  bars: PlannedBar[];
  unplaced: Piece[];
  totalDemandLength: number;
  totalProducedLength: number;
  totalStockLength: number;
  totalWaste: number;
  totalKerfLoss: number;
  utilization: number;
};

export type MissingPartSummary = {
  label: string;
  count: number;
};

export type StockSummary = {
  label: string;
  length: number;
  quantity: number;
};

export type LayoutPattern = {
  stockLabel: string;
  stockLength: number;
  pieces: Piece[];
  repetition: number;
  layoutId: string;
  partLength: number;
  cutsCount: number;
  kerfLoss: number;
  waste: number;
};

export type PanelRow = {
  label: string;
  length: number;
  qty: number;
};

export type OptimizationTotals = {
  totalPiecesProduced: number;
  totalCutsProduced: number;
  totalDemandPieces: number;
};

export type RequiredPanel = {
  sourceId: string;
  label: string;
  length: number;
  width: number;
  quantity: number;
};

export type PanelBalanceRow = {
  sourceId: string;
  label: string;
  length: number;
  width: number;
  requiredQty: number;
  producedQty: number;
  missingQty: number;
  extraQty: number;
};
