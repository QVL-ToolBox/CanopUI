export interface FlightRoute {
  x: number;
  y: number;
  scale: number;
  cropX: number;
  cropY: number;
  radius: number;
}

const SHADOW_BLEED = 96;
const SQUIRCLE_LANDING_RADIUS_REM = 1;
const FADE_SCALE = 0.96;
const CLIPPING_OVERFLOW = /auto|scroll|hidden|clip/;
const FOCUSABLE = "a[href], button, [tabindex]";

function mix(from: number, to: number, progress: number): number {
  return from + (to - from) * progress;
}

function hasArea(rect: DOMRect): boolean {
  return rect.width > 0 && rect.height > 0;
}

function centerOf(rect: DOMRect): { x: number; y: number } {
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
}

function showsCenter(bounds: Pick<DOMRect, "left" | "top" | "right" | "bottom">, rect: DOMRect) {
  const { x, y } = centerOf(rect);
  return x >= bounds.left && x <= bounds.right && y >= bounds.top && y <= bounds.bottom;
}

function isInSight(element: HTMLElement, rect: DOMRect): boolean {
  const viewport = { left: 0, top: 0, right: window.innerWidth, bottom: window.innerHeight };
  if (!showsCenter(viewport, rect)) return false;
  let ancestor = element.parentElement;
  while (ancestor && ancestor !== document.body) {
    const clips = CLIPPING_OVERFLOW.test(getComputedStyle(ancestor).overflow);
    if (clips && !showsCenter(ancestor.getBoundingClientRect(), rect)) return false;
    ancestor = ancestor.parentElement;
  }
  return true;
}

function isClipped(element: HTMLElement | null): boolean {
  if (!element) return false;
  const { clipPath } = getComputedStyle(element);
  return Boolean(clipPath) && clipPath !== "none";
}

function landingRadius(thumbnail: HTMLElement): number {
  const declared = Number.parseFloat(getComputedStyle(thumbnail).borderTopLeftRadius);
  if (declared > 0) return declared;
  if (!isClipped(thumbnail) && !isClipped(thumbnail.parentElement)) return 0;
  const rem = Number.parseFloat(getComputedStyle(document.documentElement).fontSize);
  return SQUIRCLE_LANDING_RADIUS_REM * rem;
}

export function planFlight(frame: HTMLElement, thumbnail: HTMLElement): FlightRoute | null {
  const ground = thumbnail.getBoundingClientRect();
  const rest = frame.getBoundingClientRect();
  if (!hasArea(ground) || !hasArea(rest) || !isInSight(thumbnail, ground)) return null;

  const scale = Math.max(ground.width / rest.width, ground.height / rest.height);
  const from = centerOf(ground);
  const to = centerOf(rest);
  return {
    x: from.x - to.x,
    y: from.y - to.y,
    scale,
    cropX: (rest.width - ground.width / scale) / 2,
    cropY: (rest.height - ground.height / scale) / 2,
    radius: landingRadius(thumbnail) / scale,
  };
}

export function drawFlight(frame: HTMLElement, route: FlightRoute, progress: number): void {
  const x = mix(route.x, 0, progress);
  const y = mix(route.y, 0, progress);
  const cropX = mix(route.cropX, -SHADOW_BLEED, progress);
  const cropY = mix(route.cropY, -SHADOW_BLEED, progress);
  const radius = Math.max(mix(route.radius, 0, progress), 0);
  frame.style.opacity = "";
  frame.style.transform = `translate(${x}px, ${y}px) scale(${mix(route.scale, 1, progress)})`;
  frame.style.clipPath = `inset(${cropY}px ${cropX}px round ${radius}px)`;
}

export function drawFade(frame: HTMLElement, progress: number): void {
  frame.style.opacity = String(Math.min(Math.max(progress, 0), 1));
  frame.style.transform = `scale(${mix(FADE_SCALE, 1, progress)})`;
  frame.style.clipPath = "";
}

export function restFrame(frame: HTMLElement): void {
  frame.style.opacity = "";
  frame.style.transform = "";
  frame.style.clipPath = "";
}

export function concealThumbnail(thumbnail: HTMLElement): () => void {
  const opacity = thumbnail.style.opacity;
  thumbnail.style.opacity = "0";
  return () => {
    thumbnail.style.opacity = opacity;
  };
}

export function focusableThumbnail(thumbnail: HTMLElement | null): HTMLElement | null {
  if (!thumbnail) return null;
  return (
    thumbnail.closest<HTMLElement>(FOCUSABLE) ?? thumbnail.querySelector<HTMLElement>(FOCUSABLE)
  );
}
