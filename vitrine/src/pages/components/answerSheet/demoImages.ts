function svgDataUri(svg: string): string {
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export const YIELD_SIGN = svgDataUri(
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 180'><path d='M12 14 H188 L100 168 Z' fill='#ffffff' stroke='#c8102e' stroke-width='20' stroke-linejoin='round'/></svg>",
);

export const CROSSROAD_SCENE = svgDataUri(
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'><rect width='400' height='170' fill='#9cc9e8'/><rect y='150' width='400' height='150' fill='#7aa35a'/><path d='M150 300 L190 150 H210 L250 300 Z' fill='#5c5f66'/><path d='M0 215 H400 V245 H0 Z' fill='#5c5f66'/><path d='M197 160 H203 V175 H197 Z M196 190 H204 V208 H196 Z M195 255 H205 V280 H195 Z' fill='#f4f4f4'/><rect x='252' y='175' width='6' height='40' fill='#8c8c8c'/><path d='M236 150 H274 L255 182 Z' fill='#ffffff' stroke='#c8102e' stroke-width='5' stroke-linejoin='round'/></svg>",
);

export const MISSING_IMAGE = "/roadeo-demo/introuvable.jpg";
