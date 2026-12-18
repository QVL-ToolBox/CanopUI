import { useEffect, useRef, useState } from "react";

export interface XpGain {
  amount: number;
  key: number;
}

const GAIN_VISIBLE_MS = 1400;

export function useXpGain(value: number, enabled: boolean): XpGain | null {
  const [gain, setGain] = useState<XpGain | null>(null);
  const previousValueToDetectActualGain = useRef(value);
  const sequence = useRef(0);

  useEffect(() => {
    const before = previousValueToDetectActualGain.current;
    previousValueToDetectActualGain.current = value;
    if (!enabled || value <= before) {
      setGain(null);
      return;
    }
    sequence.current += 1;
    setGain({ amount: value - before, key: sequence.current });
    const id = window.setTimeout(() => setGain(null), GAIN_VISIBLE_MS);
    return () => window.clearTimeout(id);
  }, [value, enabled]);

  return gain;
}
