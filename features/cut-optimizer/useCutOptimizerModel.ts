"use client";

import { useMemo, useState } from "react";

import { INITIAL_PARTS, INITIAL_STOCKS, UNIT_OPTIONS, createId } from "./domain/constants";
import { optimizeCutPlan } from "./domain/optimizer";
import {
  buildMissingByPart,
  buildPanelBalance,
  buildRequiredPanels,
  buildStockSummary,
  buildTotals,
} from "./domain/selectors";
import type { PartItem, StockItem, UnitMode } from "./domain/types";

export function useCutOptimizerModel() {
  const [projectName, setProjectName] = useState("Kitchen Cabinet Batch");
  const [unitMode, setUnitMode] = useState<UnitMode>("metric");
  const [kerf, setKerf] = useState(3);
  const [stocks, setStocks] = useState<StockItem[]>(INITIAL_STOCKS);
  const [parts, setParts] = useState<PartItem[]>(INITIAL_PARTS);

  const result = useMemo(
    () => optimizeCutPlan(stocks, parts, kerf),
    [stocks, parts, kerf],
  );

  const missingByPart = useMemo(
    () => buildMissingByPart(result.unplaced),
    [result.unplaced],
  );

  const stockSummary = useMemo(
    () => buildStockSummary(result.bars),
    [result.bars],
  );

  const requiredPanels = useMemo(
    () => buildRequiredPanels(parts),
    [parts],
  );

  const panelBalance = useMemo(
    () => buildPanelBalance(parts, result.bars),
    [parts, result.bars],
  );

  const totals = useMemo(
    () => buildTotals(result.bars, parts),
    [result.bars, parts],
  );

  const updateStock = (id: string, key: keyof StockItem, value: string | number | boolean) => {
    setStocks((current) =>
      current.map((stock) =>
        stock.id === id
          ? {
              ...stock,
              [key]: value,
            }
          : stock,
      ),
    );
  };

  const updatePart = (id: string, key: keyof PartItem, value: string | number) => {
    setParts((current) =>
      current.map((part) =>
        part.id === id
          ? {
              ...part,
              [key]: value,
            }
          : part,
      ),
    );
  };

  const addStock = () => {
    setStocks((current) => [
      ...current,
      {
        id: createId(),
        label: `Stock ${current.length + 1}`,
        length: 2400,
        width: 0,
        quantity: 1,
        unlimited: false,
      },
    ]);
  };

  const addPart = () => {
    setParts((current) => [
      ...current,
      {
        id: createId(),
        label: `Part ${current.length + 1}`,
        length: 300,
        width: 0,
        quantity: 1,
      },
    ]);
  };

  const removeStock = (id: string) => {
    setStocks((current) => current.filter((stock) => stock.id !== id));
  };

  const removePart = (id: string) => {
    setParts((current) => current.filter((part) => part.id !== id));
  };

  return {
    projectName,
    unitMode,
    kerf,
    stocks,
    parts,
    result,
    missingByPart,
    stockSummary,
    requiredPanels,
    panelBalance,
    totals,
    unitOptions: UNIT_OPTIONS,
    setProjectName,
    setUnitMode,
    setKerf,
    updateStock,
    updatePart,
    addStock,
    addPart,
    removeStock,
    removePart,
  };
}
