import type {
  MissingPartSummary,
  OptimizationResult,
  OptimizationTotals,
  PanelBalanceRow,
  PartItem,
  Piece,
  RequiredPanel,
  StockSummary,
} from "./types";

export const buildMissingByPart = (unplacedPieces: Piece[]): MissingPartSummary[] => {
  const summary = new Map<string, { label: string; count: number }>();

  unplacedPieces.forEach((piece) => {
    const current = summary.get(piece.sourceId) ?? { label: piece.label, count: 0 };
    summary.set(piece.sourceId, { ...current, count: current.count + 1 });
  });

  return [...summary.values()].sort((a, b) => b.count - a.count);
};

export const buildStockSummary = (bars: OptimizationResult["bars"]): StockSummary[] => {
  const grouped = new Map<string, StockSummary>();

  bars.forEach((bar) => {
    const key = `${bar.stockLabel}-${bar.stockLength}`;
    const existing = grouped.get(key);

    if (existing) {
      existing.quantity += 1;
    } else {
      grouped.set(key, {
        label: bar.stockLabel,
        length: bar.stockLength,
        quantity: 1,
      });
    }
  });

  return [...grouped.values()].sort((a, b) => b.length - a.length);
};

export const buildRequiredPanels = (parts: PartItem[]): RequiredPanel[] =>
  parts
    .filter((part) => part.length > 0 && part.quantity > 0)
    .map((part) => ({
      sourceId: part.id,
      label: part.label,
      length: part.length,
      width: part.width,
      quantity: part.quantity,
    }))
    .sort((a, b) => b.length - a.length);

export const buildPanelBalance = (
  parts: PartItem[],
  bars: OptimizationResult["bars"],
): PanelBalanceRow[] => {
  const required = buildRequiredPanels(parts);
  const producedBySource = new Map<string, number>();

  bars.forEach((bar) => {
    bar.pieces.forEach((piece) => {
      producedBySource.set(piece.sourceId, (producedBySource.get(piece.sourceId) ?? 0) + 1);
    });
  });

  return required.map((panel) => {
    const producedQty = producedBySource.get(panel.sourceId) ?? 0;
    const missingQty = Math.max(panel.quantity - producedQty, 0);
    const extraQty = Math.max(producedQty - panel.quantity, 0);

    return {
      sourceId: panel.sourceId,
      label: panel.label,
      length: panel.length,
      width: panel.width,
      requiredQty: panel.quantity,
      producedQty,
      missingQty,
      extraQty,
    };
  });
};

export const buildTotals = (
  bars: OptimizationResult["bars"],
  parts: PartItem[],
): OptimizationTotals => {
  const totalPiecesProduced = bars.reduce((sum, bar) => sum + bar.pieces.length, 0);
  const totalCutsProduced = bars.reduce(
    (sum, bar) => sum + Math.max(bar.pieces.length - 1, 0),
    0,
  );
  const totalDemandPieces = parts.reduce(
    (sum, part) => sum + (part.length > 0 && part.quantity > 0 ? part.quantity : 0),
    0,
  );

  return {
    totalPiecesProduced,
    totalCutsProduced,
    totalDemandPieces,
  };
};
