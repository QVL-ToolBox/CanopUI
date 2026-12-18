import { motion } from "framer-motion";
import { Text } from "../Text";
import { MediaFigureCreditPart } from "./MediaFigureCreditPart";
import type { CanopMediaAttribution } from "./mediaFigureTypes";
import { useMediaFigureCredit } from "./useMediaFigureCredit";

export interface MediaFigureCreditProps {
  attribution: CanopMediaAttribution;
  animated: boolean;
}

export function MediaFigureCredit({ attribution, animated }: MediaFigureCreditProps) {
  const { prefix, sourceHref, licenseHref, entry } = useMediaFigureCredit(attribution, animated);

  return (
    <motion.figcaption
      initial={entry.initial}
      animate={entry.animate}
      transition={entry.transition}
    >
      <Text variant="caption" tone="muted">
        {prefix} <MediaFigureCreditPart label={attribution.author} href={sourceHref} />
        {" · "}
        <MediaFigureCreditPart label={attribution.license} href={licenseHref} />
      </Text>
    </motion.figcaption>
  );
}
