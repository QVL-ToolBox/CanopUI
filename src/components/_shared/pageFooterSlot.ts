import {
  createContext,
  useCallback,
  useContext,
  useId,
  useLayoutEffect,
  useMemo,
  useState,
} from "react";
import type { ReactNode } from "react";

export interface PageFooterSlot {
  footer: ReactNode;
  owner: string | undefined;
  claim: (id: string) => () => void;
}

export const PageFooterContext = createContext<PageFooterSlot | null>(null);

export interface UsePageFooterSlotResult {
  slot: PageFooterSlot | null;
  claimedByPage: boolean;
}

export function usePageFooterSlot(footer: ReactNode): UsePageFooterSlotResult {
  const [claims, setClaims] = useState<readonly string[]>([]);
  const claim = useCallback((id: string) => {
    setClaims((ids) => [...ids, id]);
    return () => setClaims((ids) => ids.filter((other) => other !== id));
  }, []);
  const owner = claims[0];
  const slot = useMemo(() => (footer ? { footer, owner, claim } : null), [footer, owner, claim]);
  return { slot, claimedByPage: owner !== undefined };
}

export function useClaimedPageFooter(enabled: boolean): ReactNode {
  const id = useId();
  const slot = useContext(PageFooterContext);
  const claim = enabled ? slot?.claim : undefined;
  useLayoutEffect(() => claim?.(id), [claim, id]);
  return enabled && slot?.owner === id ? slot.footer : undefined;
}
