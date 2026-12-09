import Box from "@mui/material/Box";
import { decorRootSx } from "../_shared/decorLayerSx";
import { ChristmasSceneLayer } from "./ChristmasSceneLayer";
import { useChristmasDecor } from "./useChristmasDecor";

interface ChristmasSeasonBackdropProps {
  behindPageContent: boolean;
}

export function ChristmasSeasonBackdrop({ behindPageContent }: ChristmasSeasonBackdropProps) {
  const decor = useChristmasDecor();
  const layer = <ChristmasSceneLayer {...decor} />;
  return behindPageContent ? <Box sx={decorRootSx(true)}>{layer}</Box> : layer;
}
