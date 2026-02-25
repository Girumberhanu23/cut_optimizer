"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { LengthInput } from "@/features/cut-optimizer/components/LengthInput";
import { useCutOptimizerModel } from "@/features/cut-optimizer/useCutOptimizerModel";
import { formatFixed, formatLengthInput, formatLengthLabel } from "@/features/cut-optimizer/domain/units";
import type { UnitMode } from "@/features/cut-optimizer/domain/types";

const pieceColor = (index: number) => {
  const tones = [
    "bg-cyan-300 text-cyan-950",
    "bg-violet-300 text-violet-950",
    "bg-emerald-300 text-emerald-950",
    "bg-amber-300 text-amber-950",
    "bg-rose-300 text-rose-950",
    "bg-sky-300 text-sky-950",
  ];

  return tones[index % tones.length];
};

export default function Home() {
  const {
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
    unitOptions,
    setProjectName,
    setUnitMode,
    setKerf,
    updateStock,
    updatePart,
    addStock,
    addPart,
    removeStock,
    removePart,
  } = useCutOptimizerModel();

  const [themeMode, setThemeMode] = useState<"dark" | "light">(() => {
    if (typeof window === "undefined") {
      return "dark";
    }

    const stored = window.localStorage.getItem("cut-optimizer-theme");
    if (stored === "light" || stored === "dark") {
      return stored;
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  useEffect(() => {
    window.localStorage.setItem("cut-optimizer-theme", themeMode);
  }, [themeMode]);

  return (
    <div
      className={`relative isolate min-h-screen ${
        themeMode === "dark"
          ? "bg-zinc-950 text-zinc-100 theme-dark"
          : "bg-slate-50 text-slate-900 theme-light"
      }`}
    >
      <div
        className={`pointer-events-none absolute inset-0 -z-10 ${
          themeMode === "dark"
            ? "bg-[radial-gradient(circle_at_top_left,theme(colors.indigo.500/20),transparent_40%),radial-gradient(circle_at_bottom_right,theme(colors.cyan.500/15),transparent_42%)]"
            : "bg-[radial-gradient(circle_at_top_left,rgba(99,102,241,0.28),transparent_50%),radial-gradient(circle_at_bottom_right,rgba(14,165,233,0.24),transparent_52%)]"
        }`}
      />
      <main className="relative mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-10 md:px-8">
        <header className="rounded-2xl border border-zinc-800/80 bg-zinc-900/60 px-4 py-3 shadow-xl backdrop-blur-xl">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold">Cut Optimizer</p>
              <p className="text-xs text-zinc-400">Smart cut planning platform</p>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href="/contact"
                className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition hover:border-indigo-400"
              >
                Contact Us
              </Link>
              <button
                onClick={() => setThemeMode((current) => (current === "dark" ? "light" : "dark"))}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-700 bg-zinc-900 text-sm text-zinc-100 transition hover:border-indigo-400"
                aria-label={`Switch to ${themeMode === "dark" ? "light" : "dark"} mode`}
                title={`Switch to ${themeMode === "dark" ? "light" : "dark"} mode`}
              >
                {themeMode === "dark" ? "☀️" : "🌙"}
              </button>
            </div>
          </div>
        </header>

        <section className="rounded-3xl border border-zinc-800/80 bg-zinc-900/60 p-6 shadow-2xl backdrop-blur-xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-3">
              <p className="inline-flex rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-indigo-200">
                Smart Cut Planning Platform
              </p>
              <h1 className="text-4xl font-semibold tracking-tight text-white md:text-5xl">
                Beautifully Efficient Cut Optimization
              </h1>
              <p className="max-w-2xl text-sm leading-6 text-zinc-300 md:text-base">
                Plan stock usage, reduce offcut waste, and review bar-by-bar cut patterns with
                instant optimization metrics.
              </p>
            </div>
            <div className="w-full rounded-2xl border border-zinc-700/70 bg-zinc-950/70 p-4 md:w-96">
              <label className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-zinc-400">
                Project Name
              </label>
              <input
                value={projectName}
                onChange={(event) => setProjectName(event.target.value)}
                className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-3 py-2.5 text-sm text-zinc-100 outline-none transition focus:border-indigo-400"
              />
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-zinc-700/70 bg-zinc-950/70 p-3">
              <p className="text-xs text-zinc-400">Bars Planned</p>
              <p className="mt-1 text-2xl font-semibold text-white">{result.bars.length}</p>
            </div>
            <div className="rounded-xl border border-zinc-700/70 bg-zinc-950/70 p-3">
              <p className="text-xs text-zinc-400">Utilization</p>
              <p className="mt-1 text-2xl font-semibold text-emerald-300">{formatFixed(result.utilization, 1)}%</p>
            </div>
            <div className="rounded-xl border border-zinc-700/70 bg-zinc-950/70 p-3">
              <p className="text-xs text-zinc-400">Waste</p>
              <p className="mt-1 text-2xl font-semibold text-amber-300">
                {formatLengthLabel(result.totalWaste, unitMode)}
              </p>
            </div>
            <div className="rounded-xl border border-zinc-700/70 bg-zinc-950/70 p-3">
              <p className="text-xs text-zinc-400">Kerf Width</p>
              <p className="mt-1 text-2xl font-semibold text-cyan-300">
                {formatLengthLabel(Math.max(kerf, 0), unitMode)}
              </p>
            </div>
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-2">
          <div className="rounded-3xl border border-zinc-800/80 bg-zinc-900/60 p-5 shadow-xl backdrop-blur-xl">
            <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="text-xl font-semibold">Stock Materials</h2>
                <p className="text-xs text-zinc-400">Name, length, width, quantity, unlimited mode</p>
              </div>
              <button
                onClick={addStock}
                className={`w-full rounded-xl px-3 py-2 text-xs font-semibold transition sm:w-auto ${
                  themeMode === "dark"
                    ? "border border-zinc-600 bg-zinc-800 text-zinc-100 hover:border-indigo-400 hover:bg-zinc-700"
                    : "border border-indigo-300 bg-indigo-600 text-white hover:border-indigo-400 hover:bg-indigo-700"
                }`}
              >
                Add Stock
              </button>
            </div>

            <div className="space-y-3">
              {stocks.map((stock) => (
                <div
                  key={stock.id}
                  className="grid grid-cols-1 gap-2 rounded-2xl border border-zinc-800 bg-zinc-950/70 p-3 sm:grid-cols-2 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_auto]"
                >
                  <div className="min-w-0">
                    <label className="mb-1 block text-[10px] uppercase tracking-wide text-zinc-500">
                      Name
                    </label>
                    <input
                      value={stock.label}
                      onChange={(event) => updateStock(stock.id, "label", event.target.value)}
                      className="w-full min-w-0 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="min-w-0">
                    <label className="mb-1 block text-[10px] uppercase tracking-wide text-zinc-500">
                      Length
                    </label>
                    <LengthInput
                      valueMm={stock.length}
                      unit={unitMode}
                      minMm={1}
                      onCommit={(valueMm) => updateStock(stock.id, "length", valueMm)}
                      className="w-full min-w-0 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm"
                      ariaLabel="Stock length"
                    />
                  </div>
                  <div className="min-w-0">
                    <label className="mb-1 block text-[10px] uppercase tracking-wide text-zinc-500">
                      Width
                    </label>
                    <LengthInput
                      valueMm={stock.width}
                      unit={unitMode}
                      minMm={0}
                      onCommit={(valueMm) => updateStock(stock.id, "width", valueMm)}
                      className="w-full min-w-0 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm"
                      ariaLabel="Stock width"
                    />
                  </div>
                  <div className="min-w-0">
                    <label className="mb-1 block text-[10px] uppercase tracking-wide text-zinc-500">
                      Quantity
                    </label>
                    <div className="grid min-w-0 grid-cols-[1fr_auto] gap-2">
                      <input
                        type="number"
                        min={0}
                        value={Number.isFinite(stock.quantity) ? stock.quantity : 0}
                        disabled={stock.unlimited}
                        onChange={(event) =>
                          updateStock(stock.id, "quantity", Number(event.target.value) || 0)
                        }
                        className="w-full min-w-0 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm disabled:opacity-40"
                        aria-label="Stock quantity"
                      />
                      <label className="flex items-center gap-1 whitespace-nowrap rounded-lg border border-zinc-700 bg-zinc-900 px-2 text-xs text-zinc-300">
                        <input
                          type="checkbox"
                          checked={stock.unlimited}
                          onChange={(event) =>
                            updateStock(stock.id, "unlimited", event.target.checked)
                          }
                        />
                        ∞
                      </label>
                    </div>
                  </div>
                  <button
                    onClick={() => removeStock(stock.id)}
                    className="w-full rounded-lg border border-zinc-700 px-3 py-2 text-xs text-zinc-300 transition hover:border-rose-400 hover:text-rose-300 sm:w-auto xl:justify-self-end"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-zinc-800/80 bg-zinc-900/60 p-5 shadow-xl backdrop-blur-xl">
            <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="text-xl font-semibold">Required Parts</h2>
                <p className="text-xs text-zinc-400">Part name, length, width, quantity</p>
              </div>
              <button
                onClick={addPart}
                className={`w-full rounded-xl px-3 py-2 text-xs font-semibold transition sm:w-auto ${
                  themeMode === "dark"
                    ? "border border-zinc-600 bg-zinc-800 text-zinc-100 hover:border-indigo-400 hover:bg-zinc-700"
                    : "border border-indigo-300 bg-indigo-600 text-white hover:border-indigo-400 hover:bg-indigo-700"
                }`}
              >
                Add Part
              </button>
            </div>

            <div className="space-y-3">
              {parts.map((part) => (
                <div
                  key={part.id}
                  className="grid grid-cols-1 gap-2 rounded-2xl border border-zinc-800 bg-zinc-950/70 p-3 sm:grid-cols-2 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_auto]"
                >
                  <div className="min-w-0">
                    <label className="mb-1 block text-[10px] uppercase tracking-wide text-zinc-500">
                      Name
                    </label>
                    <input
                      value={part.label}
                      onChange={(event) => updatePart(part.id, "label", event.target.value)}
                      className="w-full min-w-0 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="min-w-0">
                    <label className="mb-1 block text-[10px] uppercase tracking-wide text-zinc-500">
                      Length
                    </label>
                    <LengthInput
                      valueMm={part.length}
                      unit={unitMode}
                      minMm={1}
                      onCommit={(valueMm) => updatePart(part.id, "length", valueMm)}
                      className="w-full min-w-0 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm"
                      ariaLabel="Part length"
                    />
                  </div>
                  <div className="min-w-0">
                    <label className="mb-1 block text-[10px] uppercase tracking-wide text-zinc-500">
                      Width
                    </label>
                    <LengthInput
                      valueMm={part.width}
                      unit={unitMode}
                      minMm={0}
                      onCommit={(valueMm) => updatePart(part.id, "width", valueMm)}
                      className="w-full min-w-0 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm"
                      ariaLabel="Part width"
                    />
                  </div>
                  <div className="min-w-0">
                    <label className="mb-1 block text-[10px] uppercase tracking-wide text-zinc-500">
                      Quantity
                    </label>
                    <input
                      type="number"
                      min={1}
                      value={Number.isFinite(part.quantity) ? part.quantity : 0}
                      onChange={(event) =>
                        updatePart(part.id, "quantity", Number(event.target.value) || 0)
                      }
                      className="w-full min-w-0 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm"
                      aria-label="Part quantity"
                    />
                  </div>
                  <button
                    onClick={() => removePart(part.id)}
                    className="w-full rounded-lg border border-zinc-700 px-3 py-2 text-xs text-zinc-300 transition hover:border-rose-400 hover:text-rose-300 sm:w-auto xl:justify-self-end"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="result-panel rounded-3xl border border-zinc-800/80 bg-zinc-900/60 p-4 shadow-xl backdrop-blur-xl md:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-semibold">Result</h2>
            <div className="flex flex-wrap items-center gap-2">
              <button className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs text-zinc-200 hover:border-zinc-500">
                New
              </button>
              <button className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs text-zinc-200 hover:border-zinc-500">
                Edit
              </button>
              <button className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs text-zinc-200 hover:border-zinc-500">
                Feedback
              </button>
              <select
                value={unitMode}
                onChange={(event) => setUnitMode(event.target.value as UnitMode)}
                className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs text-zinc-100"
              >
                {unitOptions.map((unit) => (
                  <option key={unit.value} value={unit.value}>
                    Units: {unit.label} ({unit.example})
                  </option>
                ))}
              </select>
              <button className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs text-zinc-200 hover:border-zinc-500">
                Print / Export
              </button>
            </div>
          </div>

          <div className="mb-4 flex border-b border-zinc-800 text-sm">
            <button className="rounded-t-lg border border-b-0 border-zinc-700 bg-zinc-900 px-4 py-2 text-zinc-100">
              Solution
            </button>
            <button className="rounded-t-lg border border-transparent px-4 py-2 text-zinc-500">
              Configuration
            </button>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-950/60">
            <div className="grid lg:grid-cols-2">
              <div className="border-b border-zinc-800 p-4 lg:border-b-0 lg:border-r">
                <h3 className="mb-3 text-2xl font-medium">Required stocks</h3>
                <div className="space-y-2 text-sm">
                  <div className="grid grid-cols-[1fr_auto] border-b border-zinc-800 pb-2 text-xs uppercase tracking-wide text-zinc-400">
                    <span>Stock dimensions</span>
                    <span>Quantity</span>
                  </div>
                  {stockSummary.length === 0 ? (
                    <p className="text-zinc-500">No stock used yet.</p>
                  ) : (
                    stockSummary.map((stock) => (
                      <div
                        key={`${stock.label}-${stock.length}`}
                        className="grid grid-cols-[1fr_auto] items-center border-b border-zinc-900/80 pb-2"
                      >
                        <div>
                          <p className="text-zinc-200">{formatLengthInput(stock.length, unitMode)}</p>
                          <p className="text-xs text-zinc-500">{stock.label}</p>
                        </div>
                        <p className="text-lg font-semibold text-emerald-300">{stock.quantity}</p>
                      </div>
                    ))
                  )}
                  <div className="grid grid-cols-[1fr_auto] items-center pt-2 text-lg font-semibold">
                    <span>Total</span>
                    <span className="text-emerald-300">
                      {stockSummary.reduce((sum, stock) => sum + stock.quantity, 0)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-4">
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                    <span className="text-zinc-400">Total required length (Quantity)</span>
                    <strong>
                      {formatLengthLabel(result.totalDemandLength, unitMode)} ({totals.totalDemandPieces})
                    </strong>
                  </div>
                  <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                    <span className="text-zinc-400">Used stocks total length (Yield)</span>
                    <strong>
                      {formatLengthLabel(result.totalStockLength, unitMode)} ({formatFixed(result.utilization, 2)}%)
                    </strong>
                  </div>
                  <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                    <span className="text-zinc-400">Total cutting layouts</span>
                    <strong>{result.bars.length}</strong>
                  </div>
                  <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                    <span className="text-zinc-400">Total cuts length (Quantity)</span>
                    <strong>
                      {formatLengthLabel(result.totalProducedLength, unitMode)} ({totals.totalPiecesProduced})
                    </strong>
                  </div>
                  <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                    <span className="text-zinc-400">The number of cuts</span>
                    <strong>{totals.totalCutsProduced}</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-400">Waste offcut</span>
                    <strong>{formatLengthLabel(result.totalWaste, unitMode)}</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-2xl border border-zinc-800 bg-zinc-950/60 p-4">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-2xl font-medium">Cutting layouts</h3>
              <div className="flex items-center gap-2">
                <label className="text-xs uppercase tracking-[0.12em] text-zinc-500">Saw Kerf</label>
                <LengthInput
                  valueMm={kerf}
                  unit={unitMode}
                  minMm={0}
                  onCommit={(valueMm) => setKerf(valueMm)}
                  className="w-28 rounded-lg border border-zinc-700 bg-zinc-900 px-2 py-1.5 text-xs text-zinc-100"
                  ariaLabel="Saw kerf"
                />
              </div>
            </div>

            {result.bars.length === 0 ? (
              <p className="rounded-lg border border-zinc-800 bg-zinc-900/60 p-4 text-sm text-zinc-500">
                No cut layouts generated yet. Add stock and part data.
              </p>
            ) : (
              <div className="grid gap-3 lg:grid-cols-[1fr_1.7fr]">
                <div className="rounded-lg border border-zinc-800 bg-zinc-900/80 p-3">
                  <p className="mb-2 text-xs uppercase tracking-wide text-zinc-500">
                    Required panel dimensions
                  </p>
                  <div className="mb-3 max-h-40 space-y-1 overflow-y-auto pr-1">
                    <div className="grid grid-cols-[1fr_1fr_auto] gap-2 border-b border-zinc-800 pb-2 text-xs uppercase tracking-wide text-zinc-500">
                      <span>Panel</span>
                      <span>Dimension (L × W)</span>
                      <span>Qty</span>
                    </div>
                    {requiredPanels.map((panel) => (
                      <div
                        key={panel.sourceId}
                        className="grid grid-cols-[1fr_1fr_auto] gap-2 rounded-md border border-zinc-800 bg-zinc-950/80 px-2 py-1.5 text-sm"
                      >
                        <span className="min-w-0 truncate">{panel.label}</span>
                        <span>
                          {formatLengthInput(panel.length, unitMode)} × {formatLengthInput(panel.width, unitMode)}
                        </span>
                        <strong>{panel.quantity}</strong>
                      </div>
                    ))}
                  </div>

                  <p className="mb-2 text-xs uppercase tracking-wide text-zinc-500">Planning check</p>
                  <div className="max-h-[14rem] space-y-1 overflow-y-auto pr-1">
                    <div className="grid grid-cols-[1fr_auto_auto_auto] gap-2 border-b border-zinc-800 pb-2 text-xs uppercase tracking-wide text-zinc-500">
                      <span>Panel</span>
                      <span>Req</span>
                      <span>Plan</span>
                      <span>Δ</span>
                    </div>
                    {panelBalance.map((panel) => (
                      <div
                        key={panel.sourceId}
                        className="grid grid-cols-[1fr_auto_auto_auto] gap-2 rounded-md border border-zinc-800 bg-zinc-950/80 px-2 py-1.5 text-sm"
                      >
                        <span className="min-w-0 truncate">
                          {panel.label} ({formatLengthInput(panel.length, unitMode)} × {formatLengthInput(panel.width, unitMode)})
                        </span>
                        <strong>{panel.requiredQty}</strong>
                        <strong>{panel.producedQty}</strong>
                        <strong
                          className={panel.missingQty > 0 ? "text-amber-300" : panel.extraQty > 0 ? "text-cyan-300" : "text-emerald-300"}
                        >
                          {panel.missingQty > 0 ? `-${panel.missingQty}` : panel.extraQty > 0 ? `+${panel.extraQty}` : "0"}
                        </strong>
                      </div>
                    ))}
                  </div>
                  <div className="mt-2 border-t border-zinc-800 pt-2 text-xs text-zinc-500">
                    {requiredPanels.length} required panel types
                  </div>
                </div>

                <div className="rounded-lg border border-zinc-800 bg-zinc-900/80 p-3">
                  <div className="mb-2 text-xs text-zinc-500">All layouts visualization</div>
                  <div className="max-h-[26rem] space-y-2 overflow-y-auto pr-1">
                    {result.bars.map((bar, barIndex) => {
                      const usedLength = bar.pieces.reduce((sum, piece) => sum + piece.length, 0);
                      const cutsCount = Math.max(bar.pieces.length - 1, 0);
                      const kerfLoss = cutsCount * Math.max(kerf, 0);
                      const waste = Math.max(bar.stockLength - usedLength - kerfLoss, 0);

                      return (
                        <div
                          key={`${bar.stockId}-${barIndex}`}
                          className="rounded-md border border-zinc-800 bg-zinc-950/80 p-2"
                        >
                          <div className="mb-1 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
                            <span>
                              Layout {barIndex + 1} · {bar.stockLabel} · {formatLengthInput(bar.stockLength, unitMode)}
                            </span>
                            <span>
                              Pieces {bar.pieces.length} · Waste {formatLengthLabel(waste, unitMode)}
                            </span>
                          </div>
                          <div className="flex h-12 w-full overflow-hidden rounded-md border border-zinc-700 bg-zinc-900">
                            {bar.pieces.map((piece, pieceIndex) => {
                              const widthPct = (piece.length / bar.stockLength) * 100;
                              return (
                                <div
                                  key={`${piece.sourceId}-${pieceIndex}`}
                                  className={`flex items-center justify-center border-r border-zinc-900 text-[10px] font-semibold ${pieceColor(pieceIndex)}`}
                                  style={{ width: `${Math.max(widthPct, 2.2)}%` }}
                                  title={`${piece.label} - ${formatLengthLabel(piece.length, unitMode)}`}
                                >
                                  {formatLengthInput(piece.length, unitMode)}
                                </div>
                              );
                            })}
                            {waste > 0 && (
                              <div
                                className="flex items-center justify-center bg-zinc-700/80 px-2 text-[10px] font-semibold text-zinc-200"
                                style={{ width: `${Math.max((waste / bar.stockLength) * 100, 2)}%` }}
                                title={`Waste ${formatLengthLabel(waste, unitMode)}`}
                              >
                                Waste
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          {missingByPart.length > 0 && (
            <div className="mt-4 rounded-xl border border-amber-700/50 bg-amber-950/30 p-3 text-sm text-amber-200">
              <p className="mb-1 font-semibold">Unfulfilled demand</p>
              <ul className="space-y-1 text-xs">
                {missingByPart.map((entry) => (
                  <li key={entry.label} className="flex justify-between gap-4">
                    <span>{entry.label}</span>
                    <span>{entry.count} missing</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

      </main>

      <footer
        className={`relative z-10 mt-8 h-24 w-full border-t shadow-xl backdrop-blur-xl ${
          themeMode === "dark"
            ? "border-zinc-800/80 bg-zinc-900/70"
            : "border-indigo-200 bg-white/90"
        }`}
      >
        <div className="mx-auto flex h-full w-full max-w-7xl items-center justify-between px-4 text-xs text-zinc-300 md:px-8">
          <p>© {new Date().getFullYear()} Cut Optimizer</p>
          <p>Developed by Girum Berhanu</p>
          <div className="flex items-center gap-3">
            <Link href="/contact" className="hover:text-indigo-300">
              Contact
            </Link>
            <span>All rights reserved.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
