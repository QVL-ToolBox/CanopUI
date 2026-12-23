import { useCallback } from "react";
import { runSharedElementTransition } from "./sharedElementTransition";
import { useReducedMotion } from "./useReducedMotion";

export type SharedElementTransition = (id: string, update: () => void) => void;

/**
 * Transforme l'élément marqué par `sharedElement(id)` avant `update` en celui qui porte le même
 * `id` après. `update` doit changer l'écran de façon synchrone : un `setState`, ou la navigation du
 * routeur en mode synchrone. Sans support du navigateur ou en mouvement réduit, seul `update` est
 * exécuté.
 */
export function useSharedElementTransition(): SharedElementTransition {
  const reduced = useReducedMotion();
  return useCallback(
    (id: string, update: () => void) => runSharedElementTransition({ id, update, reduced }),
    [reduced],
  );
}
