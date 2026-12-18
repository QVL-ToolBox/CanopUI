import Box from "@mui/material/Box";
import { VisuallyHidden } from "../VisuallyHidden";
import { medalTone } from "./podiumPlaces";
import { podiumPlaceSx } from "./podiumSx";
import { PodiumCrest } from "./PodiumCrest";
import { PodiumStep } from "./PodiumStep";
import type { PodiumPlaceModel } from "./usePodium";
import { usePodiumPlaceMotion } from "./usePodiumPlaceMotion";

interface PodiumPlaceProps {
  model: PodiumPlaceModel;
  youLabel: string;
  animated: boolean;
}

export function PodiumPlace({ model, youLabel, animated }: PodiumPlaceProps) {
  const { place, entry, rankText, xpText } = model;
  const tone = medalTone(entry.rank);
  const { step, crest } = usePodiumPlaceMotion(place, animated);
  const current = entry.current ?? false;

  return (
    <Box
      component="li"
      value={entry.rank}
      aria-current={current ? "true" : undefined}
      sx={podiumPlaceSx(place)}
    >
      <VisuallyHidden>{rankText}</VisuallyHidden>
      <PodiumCrest
        place={place}
        tone={tone}
        pseudo={entry.pseudo}
        xpText={xpText}
        current={current}
        youLabel={youLabel}
        entrance={crest}
      />
      <PodiumStep place={place} tone={tone} rankText={rankText} entrance={step} />
    </Box>
  );
}
