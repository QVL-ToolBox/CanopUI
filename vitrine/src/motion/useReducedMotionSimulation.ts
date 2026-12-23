import { useCallback, useEffect, useSyncExternalStore } from "react";
import { useReducedMotion } from "@canop/ui";
import {
  isReducedMotionSimulated,
  simulateReducedMotion,
  subscribeToReducedMotionSimulation,
} from "./reducedMotionSimulation";

export interface UseReducedMotionSimulationResult {
  reduced: boolean;
  simulated: boolean;
  forcedBySystem: boolean;
  toggleSimulation: () => void;
}

export function useReducedMotionSimulation(): UseReducedMotionSimulationResult {
  const forcedBySystem = useReducedMotion();
  const simulated = useSyncExternalStore(
    subscribeToReducedMotionSimulation,
    isReducedMotionSimulated,
  );

  useEffect(() => () => simulateReducedMotion(false), []);

  const toggleSimulation = useCallback(
    () => simulateReducedMotion(!isReducedMotionSimulated()),
    [],
  );

  return { reduced: forcedBySystem || simulated, simulated, forcedBySystem, toggleSimulation };
}
