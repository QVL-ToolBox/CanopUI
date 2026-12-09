import Box from "@mui/material/Box";
import Portal from "@mui/material/Portal";
import type { ReactNode } from "react";
import { overlayLayerSx, type DecorScope } from "./decorLayerSx";
import { useDecorLayerPause } from "./useDecorLayerPause";

interface DecorOverlayLayerProps {
  scope: DecorScope;
  tabHidden: boolean;
  revealed: boolean;
  zIndex: number;
  toneVariables: Record<string, string>;
  children: ReactNode;
}

export function DecorOverlayLayer({
  scope,
  tabHidden,
  revealed,
  zIndex,
  toneVariables,
  children,
}: DecorOverlayLayerProps) {
  const { ref, paused } = useDecorLayerPause(tabHidden);

  const layer = (
    <Box
      ref={ref}
      aria-hidden="true"
      data-paused={paused ? "true" : "false"}
      sx={[overlayLayerSx({ scope, paused, revealed }, zIndex), toneVariables]}
    >
      {revealed ? children : null}
    </Box>
  );
  return scope === "viewport" ? <Portal>{layer}</Portal> : layer;
}
