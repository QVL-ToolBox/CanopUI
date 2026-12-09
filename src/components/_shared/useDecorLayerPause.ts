import { useInView } from "./useInView";

interface DecorLayerPause {
  ref: (node: HTMLDivElement | null) => void;
  paused: boolean;
}

export function useDecorLayerPause(tabHidden: boolean): DecorLayerPause {
  const { ref, inView } = useInView<HTMLDivElement>({ once: false, amount: 0 });
  return { ref, paused: tabHidden || !inView };
}
