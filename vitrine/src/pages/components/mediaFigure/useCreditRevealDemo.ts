import { useCallback, useState } from "react";

export interface UseCreditRevealDemoResult {
  revealed: boolean;
  toggle: () => void;
}

export function useCreditRevealDemo(): UseCreditRevealDemoResult {
  const [revealed, setRevealed] = useState(false);
  const toggle = useCallback(() => setRevealed((value) => !value), []);
  return { revealed, toggle };
}
