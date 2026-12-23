import Box from "@mui/material/Box";
import { useCallback, useRef, useState } from "react";
import { Lightbox, Pressable, type CanopLightboxItem } from "@canop/ui";
import { useDocLocale } from "../../../i18n/useDocLocale";
import type { AnimationDemo } from "./animationDemo";

interface Photo {
  name: string;
  width: number;
  height: number;
  sky: string;
  ground: string;
}

const photos: Photo[] = [
  { name: "Atlas", width: 1200, height: 800, sky: "#334155", ground: "#94a3b8" },
  { name: "Nimbus", width: 700, height: 1050, sky: "#3f3f5e", ground: "#a78bba" },
  { name: "Prisme", width: 1600, height: 700, sky: "#1f4d46", ground: "#8fbfa8" },
  { name: "Zenith", width: 900, height: 900, sky: "#5b3a29", ground: "#d9a77a" },
];

const labels = {
  fr: { open: (name: string) => `Agrandir ${name}` },
  en: { open: (name: string) => `Enlarge ${name}` },
};

function landscape({ name, width, height, sky, ground }: Photo): string {
  const radius = Math.min(width, height) * 0.18;
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${width}' height='${height}'><rect width='100%' height='100%' fill='${sky}'/><circle cx='50%' cy='42%' r='${radius}' fill='#ffffff' fill-opacity='0.85'/><path d='M0 ${height} L0 ${height * 0.75} L${width * 0.35} ${height * 0.5} L${width * 0.6} ${height * 0.72} L${width * 0.8} ${height * 0.58} L${width} ${height * 0.78} L${width} ${height} Z' fill='${ground}'/><text x='50%' y='92%' font-family='sans-serif' font-size='${radius * 0.5}' fill='#ffffff' text-anchor='middle'>${name}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

const items: CanopLightboxItem[] = photos.map((photo) => ({
  src: landscape(photo),
  alt: photo.name,
  title: photo.name,
}));

function LightboxFlightDemo() {
  const t = labels[useDocLocale()];
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const thumbnails = useRef(new Map<number, HTMLImageElement>());
  const getThumbnail = useCallback((at: number) => thumbnails.current.get(at) ?? null, []);

  const registerThumbnail = (at: number) => (node: HTMLImageElement | null) => {
    if (node) thumbnails.current.set(at, node);
    else thumbnails.current.delete(at);
  };

  return (
    <>
      {photos.map(({ name }, at) => (
        <Pressable
          key={name}
          ariaLabel={t.open(name)}
          onClick={() => {
            setIndex(at);
            setOpen(true);
          }}
        >
          <Box
            ref={registerThumbnail(at)}
            component="img"
            src={items[at].src}
            alt=""
            sx={{ display: "block", width: "7rem", height: "7rem", objectFit: "cover" }}
          />
        </Pressable>
      ))}
      <Lightbox
        open={open}
        onClose={() => setOpen(false)}
        items={items}
        index={index}
        onIndexChange={setIndex}
        getThumbnail={getThumbnail}
      />
    </>
  );
}

export const demo: AnimationDemo = {
  number: 12,
  title: { fr: "Photo qui s'envole de sa miniature", en: "Photo taking off from its thumbnail" },
  ticket: 483,
  gesture: {
    fr: "Ouvrez une photo, passez à une autre avec les flèches, puis fermez.",
    en: "Open a photo, move to another one with the arrows, then close.",
  },
  Component: LightboxFlightDemo,
};
