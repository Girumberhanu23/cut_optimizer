import type { OptimizationResult, PartItem, Piece, PlannedBar, StockItem } from "./types";

export function optimizeCutPlan(
  stockItems: StockItem[],
  partItems: PartItem[],
  kerf: number,
): OptimizationResult {
  const validStocks = stockItems.filter(
    (stock) => stock.length > 0 && (stock.unlimited || stock.quantity > 0),
  );
  const validParts = partItems.filter(
    (part) => part.length > 0 && part.quantity > 0,
  );

  const pieces: Piece[] = validParts.flatMap((part) =>
    Array.from({ length: part.quantity }, () => ({
      sourceId: part.id,
      label: part.label,
      length: part.length,
    })),
  );

  pieces.sort((a, b) => b.length - a.length);

  const bars: PlannedBar[] = [];
  const stockUsage = new Map<string, number>();
  const normalizedKerf = Math.max(kerf, 0);

  const usedLength = (bar: PlannedBar) => {
    const totalPartLength = bar.pieces.reduce((sum, piece) => sum + piece.length, 0);
    const cuts = Math.max(bar.pieces.length - 1, 0);
    return totalPartLength + cuts * normalizedKerf;
  };

  const canFit = (bar: PlannedBar, pieceLength: number) => {
    const additionalLength = pieceLength + (bar.pieces.length > 0 ? normalizedKerf : 0);
    return usedLength(bar) + additionalLength <= bar.stockLength + 1e-7;
  };

  const remainingLengthAfterPlacement = (bar: PlannedBar, pieceLength: number) => {
    const additionalLength = pieceLength + (bar.pieces.length > 0 ? normalizedKerf : 0);
    return bar.stockLength - (usedLength(bar) + additionalLength);
  };

  const pickNewStock = (pieceLength: number): StockItem | null => {
    let selected: StockItem | null = null;
    let smallestRemaining = Number.POSITIVE_INFINITY;

    for (const stock of validStocks) {
      const usedCount = stockUsage.get(stock.id) ?? 0;
      const available = stock.unlimited || usedCount < stock.quantity;
      const canPlace = pieceLength <= stock.length + 1e-7;

      if (!available || !canPlace) {
        continue;
      }

      const remainder = stock.length - pieceLength;
      if (remainder < smallestRemaining) {
        smallestRemaining = remainder;
        selected = stock;
      }
    }

    return selected;
  };

  const unplaced: Piece[] = [];

  for (const piece of pieces) {
    let bestBarIndex = -1;
    let tightestFit = Number.POSITIVE_INFINITY;

    for (let i = 0; i < bars.length; i += 1) {
      const bar = bars[i];
      if (!canFit(bar, piece.length)) {
        continue;
      }

      const remainder = remainingLengthAfterPlacement(bar, piece.length);
      if (remainder < tightestFit) {
        tightestFit = remainder;
        bestBarIndex = i;
      }
    }

    if (bestBarIndex >= 0) {
      bars[bestBarIndex].pieces.push(piece);
      continue;
    }

    const stock = pickNewStock(piece.length);
    if (!stock) {
      unplaced.push(piece);
      continue;
    }

    stockUsage.set(stock.id, (stockUsage.get(stock.id) ?? 0) + 1);
    bars.push({
      stockId: stock.id,
      stockLabel: stock.label,
      stockLength: stock.length,
      pieces: [piece],
    });
  }

  const totalDemandLength = validParts.reduce(
    (sum, part) => sum + part.length * part.quantity,
    0,
  );
  const totalProducedLength = bars.reduce(
    (sum, bar) => sum + bar.pieces.reduce((a, p) => a + p.length, 0),
    0,
  );
  const totalStockLength = bars.reduce((sum, bar) => sum + bar.stockLength, 0);
  const totalKerfLoss = bars.reduce(
    (sum, bar) => sum + Math.max(bar.pieces.length - 1, 0) * normalizedKerf,
    0,
  );
  const totalWaste = Math.max(totalStockLength - totalProducedLength - totalKerfLoss, 0);
  const utilization = totalStockLength > 0 ? (totalProducedLength / totalStockLength) * 100 : 0;

  return {
    bars,
    unplaced,
    totalDemandLength,
    totalProducedLength,
    totalStockLength,
    totalWaste,
    totalKerfLoss,
    utilization,
  };
}
