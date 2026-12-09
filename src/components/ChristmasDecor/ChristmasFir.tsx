import Box from "@mui/material/Box";
import type { ChristmasFirSpec } from "./christmasSceneTypes";
import { ChristmasFirLights } from "./ChristmasFirLights";
import { firGlyphs } from "./firGeometry";
import { firSx } from "./landscapeSx";

interface ChristmasFirProps {
  spec: ChristmasFirSpec;
  animated: boolean;
}

export function ChristmasFir({ spec, animated }: ChristmasFirProps) {
  const glyph = firGlyphs[spec.shape];
  const lights = glyph.lights[spec.strands];
  return (
    <Box sx={(theme) => firSx(theme, spec)}>
      <svg viewBox="0 0 60 100">
        <path data-part="trunk" d={glyph.trunk} />
        <path d={glyph.boughs} fill="currentColor" />
        <path data-part="shade" d={glyph.shade} />
        <path data-part="snow" d={glyph.snow} />
        {lights ? (
          <>
            <path data-part="strand" d={lights.wire} strokeWidth="0.35" />
            <path data-part="unlit" d={lights.unlit} />
          </>
        ) : null}
      </svg>
      {lights ? (
        <ChristmasFirLights lights={lights} mirrored={spec.mirrored} chasing={animated} />
      ) : null}
    </Box>
  );
}
