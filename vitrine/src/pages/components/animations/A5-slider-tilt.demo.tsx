import Box from "@mui/material/Box";
import { useState } from "react";
import { Slider, Stack, type CanopSliderProps } from "@canop/ui";
import { useDocLocale } from "../../../i18n/useDocLocale";
import type { AnimationDemo } from "./animationDemo";

const labels = {
  fr: { volume: "Volume", rating: "Note par paliers", zoom: "Zoom, petite taille" },
  en: { volume: "Volume", rating: "Stepped rating", zoom: "Zoom, small size" },
};

type DemoSliderProps = Omit<CanopSliderProps, "value" | "onChange" | "showValue"> & {
  start: number;
};

function DemoSlider({ start, ...sliderProps }: DemoSliderProps) {
  const [value, setValue] = useState(start);
  return <Slider {...sliderProps} value={value} onChange={setValue} showValue />;
}

function SliderTiltDemo() {
  const t = labels[useDocLocale()];
  return (
    <Box sx={{ width: "24rem" }}>
      <Stack gap="lg">
        <DemoSlider label={t.volume} start={40} />
        <DemoSlider label={t.rating} start={4} max={10} marks color="accent" />
        <DemoSlider label={t.zoom} start={60} size="small" color="secondary" />
      </Stack>
    </Box>
  );
}

export const demo: AnimationDemo = {
  number: 5,
  title: { fr: "Curseur qui penche", en: "Leaning slider thumb" },
  ticket: 429,
  gesture: {
    fr: "Glissez un curseur d'un côté à l'autre, vite puis lentement, et arrêtez-vous net.",
    en: "Drag a thumb from side to side, fast then slowly, and stop dead.",
  },
  Component: SliderTiltDemo,
};
