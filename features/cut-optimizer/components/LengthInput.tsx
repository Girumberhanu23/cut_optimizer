"use client";

import { useEffect, useState } from "react";

import type { UnitMode } from "../domain/types";
import { formatLengthInput, parseLengthInput } from "../domain/units";

type LengthInputProps = {
  valueMm: number;
  unit: UnitMode;
  minMm?: number;
  className: string;
  ariaLabel: string;
  onCommit: (valueMm: number) => void;
};

export function LengthInput({
  valueMm,
  unit,
  minMm = 0,
  className,
  ariaLabel,
  onCommit,
}: LengthInputProps) {
  const [text, setText] = useState(formatLengthInput(valueMm, unit));

  useEffect(() => {
    setText(formatLengthInput(valueMm, unit));
  }, [valueMm, unit]);

  const commitValue = () => {
    const parsed = parseLengthInput(text, unit);
    if (parsed === null) {
      setText(formatLengthInput(valueMm, unit));
      return;
    }

    const safeValue = Math.max(parsed, minMm);
    onCommit(safeValue);
    setText(formatLengthInput(safeValue, unit));
  };

  return (
    <input
      type="text"
      value={text}
      onChange={(event) => setText(event.target.value)}
      onBlur={commitValue}
      onKeyDown={(event) => {
        if (event.key === "Enter") {
          event.currentTarget.blur();
        }
      }}
      inputMode="decimal"
      className={className}
      aria-label={ariaLabel}
    />
  );
}
