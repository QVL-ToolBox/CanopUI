import { useState } from "react";

export function useWasStacked(stacked: boolean): boolean {
  const [wasStacked, setWasStacked] = useState(stacked);
  if (stacked && !wasStacked) setWasStacked(true);
  return wasStacked;
}
