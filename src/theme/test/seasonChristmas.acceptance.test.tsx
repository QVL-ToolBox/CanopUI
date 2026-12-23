import type { ComponentProps, ReactNode } from "react";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { act, render, screen, waitFor } from "@testing-library/react";
import { useTheme, type Theme } from "@mui/material/styles";
import {
  CanopI18nProvider,
  CanopThemeProvider,
  HalloweenDecor,
  PageScaffold,
  palette,
  paletteChristmas,
  paletteChristmasDark,
  paletteDark,
  paletteHalloween,
  tokens,
  useCanopTheme,
  type CanopNavbarItem,
} from "../../index";
import { valeurPosee } from "../../test/navbarToneKit";
import { reglesEmises, type CanopRegleEmise } from "../../test/cssRules";
import {
  mockMatchMedia,
  preparerDecorDeterministe,
  quitterDecor,
  runningAnimations,
  simulerMachine,
} from "../../test/seasonDecorTestKit";

const CHRISTMAS_DAY = new Date(2026, 11, 20, 12);
const NEW_YEAR_DAY = new Date(2027, 0, 10, 12);
const HALLOWEEN_DAY = new Date(2026, 9, 20, 12);
const OFF_SEASON_DAY = new Date(2026, 5, 10, 12);
const LAZY_LOAD_TIMEOUT = { timeout: 15000 };
const DECOR_TEST_TIMEOUT = 30000;
const MODEST_MACHINE = { coeurs: 2, memoireGo: 2 };
const smBreakpointRem = tokens.breakpoints.values.sm;
const items: CanopNavbarItem[] = [{ label: "Dashboard", href: "/dashboard", icon: "apps" }];
type SeasonProps = Partial<Omit<ComponentProps<typeof CanopThemeProvider>, "children">>;

const christmasSceneSelector = 'svg:has([data-part="snow"])';
const sleighSelector = 'svg[viewBox="0 0 120 40"]';
const litFirSelector = ':has(> svg [data-part="unlit"])';
const snowmanSelector = 'svg:has([data-part="carrot"])';
const starSelector = "svg:not([viewBox]) > circle";
const reindeerPartSelector = '[data-part="antler"], [data-part^="flyer"]';
const halloweenSceneSelector = 'svg:has([data-part="engraving"])';
const halloweenUpperSelector = 'svg:has([data-part="legs"]), svg:has([data-part="cape"])';
const lightLayerSelector = ':scope > :is(:has(circle[fill*="glow-"]), :has([data-halo]))';
const ANIMATABLE_PROPERTIES = new Set([
  "transform",
  "translate",
  "opacity",
  "animation-timing-function",
]);
const FORBIDDEN_PROPERTIES = new Set(["filter", "box-shadow", "fill", "stroke", "stop-color"]);
const CHASE_STEP_SECONDS = 0.3;
const CHASE_CYCLE_STEPS = 4;

interface ChaseTiming {
  duration: number;
  delay: number;
}

interface Bulb {
  color: string;
  x: number;
  y: number;
}

function decorLayers(): HTMLElement[] {
  return Array.from(
    document.body.querySelectorAll<HTMLElement>('[aria-hidden="true"][data-paused]'),
  );
}

function christmasScenes(): HTMLElement[] {
  return decorLayers().filter((layer) => layer.querySelector(christmasSceneSelector));
}

function christmasScene(): HTMLElement {
  const [scene] = christmasScenes();
  if (!scene) throw new Error("scene de Noel introuvable");
  return scene;
}

function christmasUpperLayers(): HTMLElement[] {
  return decorLayers().filter(
    (layer) =>
      layer.parentElement === document.body &&
      !layer.querySelector(christmasSceneSelector) &&
      !layer.querySelector(halloweenUpperSelector),
  );
}

function christmasUpperLayer(): HTMLElement {
  const [upper] = christmasUpperLayers();
  if (!upper) throw new Error("calque superieur de Noel introuvable");
  return upper;
}

function garlandOf(upper: HTMLElement): HTMLElement {
  const garland = Array.from(upper.children).find((child) =>
    child.querySelector('[data-part="wire"]'),
  );
  if (!(garland instanceof HTMLElement)) throw new Error("guirlande introuvable");
  return garland;
}

function halloweenLayers(): HTMLElement[] {
  return decorLayers().filter(
    (layer) =>
      layer.querySelector(halloweenSceneSelector) || layer.querySelector(halloweenUpperSelector),
  );
}

function litFirs(): HTMLElement[] {
  return Array.from(christmasScene().querySelectorAll<HTMLElement>(litFirSelector));
}

function lightLayersOf(element: Element): HTMLElement[] {
  return Array.from(element.querySelectorAll<HTMLElement>(lightLayerSelector));
}

function topLevelTokens(value: string): string[] {
  const tokens: string[] = [];
  let depth = 0;
  let current = "";
  for (const char of value) {
    if (char === "(") depth += 1;
    if (char === ")") depth -= 1;
    if (char === " " && depth === 0) {
      if (current) tokens.push(current);
      current = "";
    } else {
      current += char;
    }
  }
  if (current) tokens.push(current);
  return tokens;
}

function toSeconds(amount: number, unit: string): number {
  return unit === "ms" ? amount / 1000 : amount;
}

function seconds(value: string): number {
  const scaled = value.match(/^calc\(var\(--[\w-]+,\s*(-?[\d.]+)(m?s)\)\s*\*\s*(-?[\d.]+)\)$/);
  if (scaled) return toSeconds(Number(scaled[1]), scaled[2]) * Number(scaled[3]);
  const plain = value.match(/^(-?[\d.]+)(m?s)$/);
  if (plain) return toSeconds(Number(plain[1]), plain[2]);
  throw new Error(`duree illisible : ${value}`);
}

function isTime(token: string): boolean {
  return token.startsWith("calc(") || /^-?[\d.]+m?s$/.test(token);
}

function chaseTiming(layer: Element): ChaseTiming {
  const rule = reglesEmises(layer).find(
    (candidate) =>
      candidate.conditions.length === 0 &&
      (candidate.style.getPropertyValue("animation") !== "" ||
        candidate.style.getPropertyValue("animation-duration") !== ""),
  );
  if (!rule) throw new Error("calque de lumieres sans animation");
  const longhand = rule.style.getPropertyValue("animation-duration");
  const [duration, delay = "0s"] = longhand
    ? [longhand, rule.style.getPropertyValue("animation-delay") || "0s"]
    : topLevelTokens(rule.style.getPropertyValue("animation")).filter(isTime);
  return { duration: seconds(duration), delay: seconds(delay) };
}

function stepsOf(delay: number): number {
  return delay / CHASE_STEP_SECONDS;
}

function turnOf(layer: Element): number {
  const steps = Math.round(stepsOf(chaseTiming(layer).delay));
  return ((steps % CHASE_CYCLE_STEPS) + CHASE_CYCLE_STEPS) % CHASE_CYCLE_STEPS;
}

function expectChaseRhythm(layers: Element[]) {
  expect(layers).toHaveLength(CHASE_CYCLE_STEPS);
  for (const layer of layers) {
    const { duration, delay } = chaseTiming(layer);
    expect(duration).toBeCloseTo(CHASE_STEP_SECONDS * CHASE_CYCLE_STEPS, 6);
    expect(stepsOf(delay)).toBeCloseTo(Math.round(stepsOf(delay)), 6);
  }
  expect(layers.map(turnOf).sort()).toEqual(
    Array.from({ length: CHASE_CYCLE_STEPS }, (_unused, index) => index),
  );
}

function bulbsOf(layer: Element): Bulb[] {
  const circles = Array.from(layer.querySelectorAll('circle[fill*="glow-"]')).map((circle) => ({
    color: circle.getAttribute("fill")?.match(/glow-(\w+)/)?.[1] ?? "",
    x: Number(circle.getAttribute("cx")),
    y: Number(circle.getAttribute("cy")),
  }));
  const halos = Array.from(layer.querySelectorAll("[data-halo]")).flatMap((path) =>
    Array.from(
      (path.getAttribute("d") ?? "").matchAll(/M(-?[\d.]+)[ ,](-?[\d.]+)a(-?[\d.]+)/g),
      (match) => ({
        color: path.getAttribute("data-halo") ?? "",
        x: Number(match[1]) + Number(match[3]),
        y: Number(match[2]),
      }),
    ),
  );
  return [...circles, ...halos];
}

function isMirrored(element: Element, boundary: Element): boolean {
  for (let node: Element | null = element; node && node !== boundary; node = node.parentElement) {
    const mirrored = reglesEmises(node).some(
      (rule) =>
        rule.conditions.length === 0 &&
        /scaleX\(\s*-1\s*\)/.test(rule.style.getPropertyValue("transform")),
    );
    if (mirrored) return true;
  }
  return false;
}

function screenShifts(lights: Element, boundary: Element): number[] {
  const direction = isMirrored(lights, boundary) ? -1 : 1;
  const inTurnOrder = [...lightLayersOf(lights)].sort(
    (first, second) => turnOf(first) - turnOf(second),
  );
  return inTurnOrder.flatMap((layer, index) => {
    const next = bulbsOf(inTurnOrder[(index + 1) % inTurnOrder.length]);
    return bulbsOf(layer).map((bulb) => {
      const [nearest] = next
        .filter((candidate) => candidate.color === bulb.color)
        .sort(
          (first, second) =>
            Math.hypot(first.x - bulb.x, first.y - bulb.y) -
            Math.hypot(second.x - bulb.x, second.y - bulb.y),
        );
      return direction * ((nearest?.x ?? bulb.x) - bulb.x);
    });
  });
}

function expectLeftToRightOnScreen(lights: Element, boundary: Element) {
  const shifts = screenShifts(lights, boundary);
  const rightward = shifts.filter((shift) => shift > 0).length;
  const leftward = shifts.filter((shift) => shift < 0).length;
  expect(rightward).toBeGreaterThan(0);
  expect(rightward).toBeGreaterThan(leftward * 3);
}

function animationNamesOf(rule: CanopRegleEmise): string[] {
  const longhand = rule.style.getPropertyValue("animation-name");
  const shorthand = rule.style.getPropertyValue("animation");
  const declared = longhand
    ? longhand.split(",")
    : shorthand
      ? splitTopLevel(shorthand, ",").map((animation) => topLevelTokens(animation.trim())[0] ?? "")
      : [];
  return declared.map((name) => name.trim()).filter((name) => name !== "" && name !== "none");
}

function splitTopLevel(value: string, separator: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let current = "";
  for (const char of value) {
    if (char === "(") depth += 1;
    if (char === ")") depth -= 1;
    if (char === separator && depth === 0) {
      parts.push(current);
      current = "";
    } else {
      current += char;
    }
  }
  parts.push(current);
  return parts;
}

function animationNamesWithin(layer: Element): Set<string> {
  return new Set(
    [layer, ...Array.from(layer.querySelectorAll("*"))].flatMap((element) =>
      reglesEmises(element).flatMap(animationNamesOf),
    ),
  );
}

function keyframesNamed(names: Set<string>): CSSKeyframesRule[] {
  return Array.from(document.styleSheets)
    .flatMap((sheet) => Array.from(sheet.cssRules))
    .filter(
      (rule): rule is CSSKeyframesRule => rule instanceof CSSKeyframesRule && names.has(rule.name),
    );
}

function animatedProperties(keyframes: CSSKeyframesRule): string[] {
  return Array.from(keyframes.cssRules).flatMap((frame) =>
    Array.from((frame as CSSKeyframeRule).style).map((property) =>
      property.replace(/^-(webkit|moz|ms|o)-/, ""),
    ),
  );
}

function rootStackingZIndex(element: HTMLElement): number {
  let outermost = 0;
  for (let node: HTMLElement | null = element; node; node = node.parentElement) {
    const zIndex = getComputedStyle(node).zIndex;
    if (zIndex !== "" && zIndex !== "auto") outermost = Number(zIndex);
  }
  return outermost;
}

function precedes(first: Node, second: Node): boolean {
  return Boolean(first.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING);
}

function setDocumentVisibility(state: DocumentVisibilityState) {
  Object.defineProperty(document, "visibilityState", { configurable: true, get: () => state });
  Object.defineProperty(document, "hidden", { configurable: true, get: () => state === "hidden" });
  act(() => {
    document.dispatchEvent(new Event("visibilitychange"));
  });
}

function pausesDescendants(rule: CanopRegleEmise): boolean {
  return (
    rule.conditions.length === 0 &&
    rule.style.getPropertyValue("animation-play-state") === "paused" &&
    rule.style.getPropertyPriority("animation-play-state") === "important"
  );
}

function descendantsArePaused(layer: HTMLElement): boolean {
  return reglesEmises(layer)
    .filter(pausesDescendants)
    .some((rule) =>
      Array.from(layer.querySelectorAll("*")).some((descendant) =>
        descendant.matches(rule.selecteur),
      ),
    );
}

function isBelowSm(rule: CSSRule): rule is CSSMediaRule {
  if (!(rule instanceof CSSMediaRule)) return false;
  const match = rule.conditionText.match(/max-width\s*:\s*([\d.]+)rem/);
  return match !== null && Number(match[1]) < smBreakpointRem;
}

function hidesElement(rule: CSSRule): rule is CSSStyleRule {
  return rule instanceof CSSStyleRule && rule.style.getPropertyValue("display") === "none";
}

function isHiddenBelowSm(element: Element): boolean {
  const selectors = Array.from(document.styleSheets)
    .flatMap((sheet) => Array.from(sheet.cssRules))
    .filter(isBelowSm)
    .flatMap((media) => Array.from(media.cssRules))
    .filter(hidesElement)
    .map((rule) => rule.selectorText);
  const chain: Element[] = [];
  for (let node: Element | null = element; node; node = node.parentElement) chain.push(node);
  return chain.some((node) => selectors.some((selector) => node.matches(selector)));
}

function SeasonProbe() {
  const { season } = useCanopTheme();
  return <span data-testid="season">{String(season)}</span>;
}

function TooltipProbe({ onTheme }: { onTheme: (theme: Theme) => void }) {
  onTheme(useTheme());
  return null;
}

function Scaffold() {
  return (
    <PageScaffold items={items}>
      <p>Contenu</p>
    </PageScaffold>
  );
}

function providerTree(ui: ReactNode, props: SeasonProps = {}) {
  return (
    <CanopI18nProvider locale="fr">
      <CanopThemeProvider defaultMode="light" {...props}>
        {ui}
      </CanopThemeProvider>
    </CanopI18nProvider>
  );
}

function renderProvider(ui: ReactNode, props: SeasonProps = {}) {
  return render(providerTree(ui, props));
}

async function christmasDecorMounted() {
  await waitFor(() => {
    expect(christmasScenes()).toHaveLength(1);
    expect(christmasUpperLayers()).toHaveLength(1);
  }, LAZY_LOAD_TIMEOUT);
}

async function halloweenDecorMounted() {
  await waitFor(() => expect(halloweenLayers()).toHaveLength(2), LAZY_LOAD_TIMEOUT);
}

async function preloadDecors() {
  preparerDecorDeterministe();
  mockMatchMedia(false);
  vi.setSystemTime(OFF_SEASON_DAY);
  renderProvider(<Scaffold />, { season: "christmas" });
  await christmasDecorMounted();
  quitterDecor();
  preparerDecorDeterministe();
  mockMatchMedia(false);
  renderProvider(<Scaffold />, { season: "halloween" });
  await halloweenDecorMounted();
  quitterDecor();
}

beforeAll(preloadDecors, 60000);

vi.setConfig({ testTimeout: DECOR_TEST_TIMEOUT });

beforeEach(() => {
  window.localStorage.clear();
  preparerDecorDeterministe();
  mockMatchMedia(false);
});

afterEach(() => {
  quitterDecor();
  Reflect.deleteProperty(document, "visibilityState");
  Reflect.deleteProperty(document, "hidden");
});

describe("AC1 — theme de Noel actif sans prop season pendant la periode", () => {
  it.each([
    ["en decembre", CHRISTMAS_DAY],
    ["apres le passage d'annee", NEW_YEAR_DAY],
  ])("applique la saison christmas et sa palette %s", (_label, day) => {
    vi.setSystemTime(day);

    renderProvider(<SeasonProbe />);

    expect(screen.getByTestId("season")).toHaveTextContent("christmas");
    expect(valeurPosee("--canop-palette-primary-main")).toBe(paletteChristmas.primary.main);
  });

  it("pose le decor de Noel sans code cote portail pendant la periode", async () => {
    vi.setSystemTime(CHRISTMAS_DAY);

    renderProvider(<Scaffold />);

    await christmasDecorMounted();
  });
});

describe("AC2 — hors periode, rendu inchange et Halloween intact", () => {
  it.each([
    ["le 14/12", new Date(2026, 11, 14, 12)],
    ["le 16/01", new Date(2027, 0, 16, 12)],
  ])("garde la palette CanopUI sans aucun decor %s", (_label, day) => {
    vi.setSystemTime(day);

    renderProvider(
      <>
        <SeasonProbe />
        <Scaffold />
      </>,
    );

    expect(screen.getByTestId("season")).toHaveTextContent("null");
    expect(valeurPosee("--canop-palette-primary-main")).toBe(palette.primary.main);
    expect(decorLayers()).toHaveLength(0);
  });

  it("garde Halloween, sa palette, sa scene et son calque superieur pendant sa periode", async () => {
    vi.setSystemTime(HALLOWEEN_DAY);

    renderProvider(
      <>
        <SeasonProbe />
        <Scaffold />
      </>,
    );

    expect(screen.getByTestId("season")).toHaveTextContent("halloween");
    expect(valeurPosee("--canop-palette-primary-main")).toBe(paletteHalloween.primary.main);
    await halloweenDecorMounted();
    const upper = decorLayers().find((layer) => layer.querySelector(halloweenUpperSelector));
    expect(upper?.parentElement).toBe(document.body);
    expect(christmasScenes()).toHaveLength(0);
    expect(document.body.querySelector(sleighSelector)).toBeNull();
    expect(document.body.querySelector('[data-part="wire"]')).toBeNull();
  });
});

describe("AC3 — palettes de Noel en clair et en sombre", () => {
  it.each([
    ["claire", "light", paletteChristmas.primary.main],
    ["sombre", "dark", paletteChristmasDark.primary.main],
  ] as const)("applique la palette de Noel %s", (_label, mode, expected) => {
    vi.setSystemTime(OFF_SEASON_DAY);

    renderProvider(<SeasonProbe />, { season: "christmas", mode });

    expect(document.documentElement).toHaveAttribute("data-canop-mode", mode);
    expect(valeurPosee("--canop-palette-primary-main")).toBe(expected);
  });

  it("distingue les palettes de Noel des palettes CanopUI", () => {
    expect(paletteChristmas.primary.main).not.toBe(palette.primary.main);
    expect(paletteChristmasDark.primary.main).not.toBe(paletteDark.primary.main);
  });
});

describe("AC4 — decor sous le contenu", () => {
  beforeEach(() => {
    vi.setSystemTime(CHRISTMAS_DAY);
  });

  it("place la scene du PageScaffold apres son fond et avant son contenu", async () => {
    const { container } = renderProvider(<Scaffold />);
    await christmasDecorMounted();
    const scene = christmasScene();
    const backdrop = container.querySelector("video");

    expect(container).toContainElement(scene);
    expect(backdrop).not.toBeNull();
    expect(precedes(backdrop as Node, scene)).toBe(true);
    expect(precedes(scene, screen.getByText("Contenu"))).toBe(true);
  });

  it("pose la scene de repli derriere le contenu sans PageScaffold", async () => {
    renderProvider(<p>Connexion</p>);

    await christmasDecorMounted();
    expect(rootStackingZIndex(christmasScene())).toBeLessThan(0);
  });

  it("fait tomber la neige et pose congeres, sapins eclaires et bonhomme de neige", async () => {
    renderProvider(<Scaffold />);
    await christmasDecorMounted();
    const scene = christmasScene();

    expect(runningAnimations(scene).length).toBeGreaterThan(0);
    expect(scene.querySelector('[data-part="heap"]')).not.toBeNull();
    expect(scene.querySelector('[data-part="trunk"]')).not.toBeNull();
    expect(litFirs().length).toBeGreaterThan(0);
    expect(scene.querySelector(snowmanSelector)).not.toBeNull();
  });

  it("allume les etoiles en sombre seulement", async () => {
    renderProvider(<Scaffold />, { mode: "dark" });
    await christmasDecorMounted();
    expect(christmasScene().querySelectorAll(starSelector).length).toBeGreaterThan(0);
    quitterDecor();
    preparerDecorDeterministe();
    mockMatchMedia(false);

    renderProvider(<Scaffold />, { mode: "light" });
    await christmasDecorMounted();

    expect(christmasScene().querySelectorAll(starSelector)).toHaveLength(0);
  });

  it("garde le bonhomme de neige visible sous le point de rupture mobile", async () => {
    renderProvider(<Scaffold />);
    await christmasDecorMounted();

    const snowman = christmasScene().querySelector(snowmanSelector);

    expect(snowman).not.toBeNull();
    expect(isHiddenBelowSm(snowman as Element)).toBe(false);
  });

  it("ne pose aucun renne au sol dans la scene", async () => {
    renderProvider(<Scaffold />);
    await christmasDecorMounted();

    expect(christmasScene().querySelector(reindeerPartSelector)).toBeNull();
    expect(christmasScene().querySelector(sleighSelector)).toBeNull();
  });

  it("masque la scene aux technologies d'assistance", async () => {
    renderProvider(<Scaffold />);

    await christmasDecorMounted();
    expect(christmasScene()).toHaveAttribute("aria-hidden", "true");
  });
});

describe("AC5 — calque superieur : traineau et guirlande, une seule fois", () => {
  beforeEach(() => {
    vi.setSystemTime(CHRISTMAS_DAY);
  });

  it("contient exactement la guirlande du haut et le traineau a trois rennes", async () => {
    renderProvider(<Scaffold />);
    await christmasDecorMounted();
    const upper = christmasUpperLayer();
    const children = Array.from(upper.children);
    const sleigh = upper.querySelector(sleighSelector);

    expect(children).toHaveLength(2);
    expect(children.filter((child) => child.querySelector('[data-part="wire"]'))).toHaveLength(1);
    expect(children.filter((child) => child.querySelector(sleighSelector))).toHaveLength(1);
    expect(sleigh?.querySelectorAll('[data-part="antler"]')).toHaveLength(3);
  });

  it("passe au-dessus du contenu, des dialogues et des info-bulles", async () => {
    let tooltip = Number.NaN;
    renderProvider(
      <>
        <TooltipProbe onTheme={(theme) => (tooltip = theme.zIndex.tooltip)} />
        <Scaffold />
      </>,
    );
    await christmasDecorMounted();

    expect(christmasUpperLayer().parentElement).toBe(document.body);
    expect(rootStackingZIndex(christmasUpperLayer())).toBeGreaterThan(tooltip);
  });

  it("est transparent aux clics et masque aux technologies d'assistance", async () => {
    renderProvider(<Scaffold />);
    await christmasDecorMounted();

    expect(christmasUpperLayer()).toHaveAttribute("aria-hidden", "true");
    expect(getComputedStyle(christmasUpperLayer()).pointerEvents).toBe("none");
  });

  it.each([
    [
      "avec deux providers imbriques",
      <CanopThemeProvider key="nested" season="christmas">
        <Scaffold />
      </CanopThemeProvider>,
    ],
    [
      "avec deux PageScaffold montes",
      <div key="double">
        <Scaffold />
        <Scaffold />
      </div>,
    ],
    ["sans PageScaffold", <p key="login">Connexion</p>],
  ])("n'est rendu qu'une fois %s", async (_label, ui) => {
    renderProvider(ui);

    await christmasDecorMounted();
    await new Promise((resolve) => setTimeout(resolve, 200));

    expect(christmasUpperLayers()).toHaveLength(1);
    expect(christmasScenes()).toHaveLength(1);
    expect(document.body.querySelectorAll(sleighSelector)).toHaveLength(1);
    expect(document.body.querySelectorAll('[data-part="wire"]').length).toBe(
      christmasUpperLayer().querySelectorAll('[data-part="wire"]').length,
    );
  });
});

describe("AC6 — chenillard des lumieres", () => {
  beforeEach(() => {
    vi.setSystemTime(CHRISTMAS_DAY);
  });

  it.each([
    ["en budget complet", null],
    ["en budget lite", MODEST_MACHINE],
  ])("anime la guirlande du haut et chaque sapin eclaire %s", async (_label, machine) => {
    if (machine) simulerMachine(machine);

    renderProvider(<Scaffold />);
    await christmasDecorMounted();

    expect(runningAnimations(garlandOf(christmasUpperLayer())).length).toBeGreaterThan(0);
    expect(litFirs().length).toBeGreaterThan(0);
    for (const fir of litFirs()) expect(runningAnimations(fir).length).toBeGreaterThan(0);
  });

  describe.each([
    ["en budget complet", null],
    ["en budget lite", MODEST_MACHINE],
  ])("rythme et sens du chenillard %s", (_label, machine) => {
    beforeEach(() => {
      if (machine) simulerMachine(machine);
    });

    it("fait tourner chaque calque de lumieres sur un cycle de quatre pas, decales d'un pas", async () => {
      renderProvider(<Scaffold />);
      await christmasDecorMounted();

      expectChaseRhythm(lightLayersOf(garlandOf(christmasUpperLayer())));
      expect(litFirs().length).toBeGreaterThan(0);
      for (const fir of litFirs()) expectChaseRhythm(lightLayersOf(fir));
    });

    it("fait defiler les couleurs de la guirlande de gauche a droite", async () => {
      renderProvider(<Scaffold />);
      await christmasDecorMounted();

      expectLeftToRightOnScreen(garlandOf(christmasUpperLayer()), christmasUpperLayer());
    });

    it("fait defiler les couleurs de gauche a droite a l'ecran sur chaque sapin eclaire", async () => {
      renderProvider(<Scaffold />);
      await christmasDecorMounted();

      expect(litFirs().length).toBeGreaterThan(0);
      for (const fir of litFirs()) expectLeftToRightOnScreen(fir, christmasScene());
    });

    it("garde le sens gauche a droite a l'ecran sur un sapin eclaire dessine en miroir", async () => {
      renderProvider(<Scaffold />);
      await christmasDecorMounted();

      const mirroredFirs = litFirs().filter((fir) => isMirrored(fir, christmasScene()));

      expect(mirroredFirs.length).toBeGreaterThan(0);
      for (const fir of mirroredFirs) expectLeftToRightOnScreen(fir, christmasScene());
    });
  });
});

describe("Garde de performance — keyframes du decor de Noel", () => {
  beforeEach(() => {
    vi.setSystemTime(CHRISTMAS_DAY);
  });

  it.each([
    ["en budget complet", null],
    ["en budget lite", MODEST_MACHINE],
  ])(
    "n'anime que transform, translate et opacity dans la scene et le calque superieur %s",
    async (_label, machine) => {
      if (machine) simulerMachine(machine);
      renderProvider(<Scaffold />, { mode: "dark" });
      await christmasDecorMounted();

      for (const layer of [christmasScene(), christmasUpperLayer()]) {
        const names = animationNamesWithin(layer);
        const keyframes = keyframesNamed(names);

        expect(names.size).toBeGreaterThan(0);
        expect(new Set(keyframes.map((rule) => rule.name))).toEqual(names);
        const animated = new Set(keyframes.flatMap(animatedProperties));
        expect([...animated].filter((property) => !ANIMATABLE_PROPERTIES.has(property))).toEqual(
          [],
        );
        expect([...animated].filter((property) => FORBIDDEN_PROPERTIES.has(property))).toEqual([]);
      }
    },
  );

  it("donne a chaque descendant des calques son propre box-sizing, sans heritage explicite", async () => {
    renderProvider(<Scaffold />);
    await christmasDecorMounted();

    for (const layer of [christmasScene(), christmasUpperLayer()]) {
      const descendantRules = reglesEmises(layer).filter(
        (regle) => regle.conditions.length === 0 && regle.selecteur.endsWith(" *"),
      );

      expect(descendantRules.map((regle) => regle.style.getPropertyValue("box-sizing"))).toContain(
        "border-box",
      );
    }
  });
});

describe("AC7 — mouvement reduit", () => {
  beforeEach(() => {
    vi.setSystemTime(CHRISTMAS_DAY);
    mockMatchMedia(true);
  });

  it("n'anime rien dans la scene et garde les lumieres des sapins fixes", async () => {
    renderProvider(<Scaffold />, { mode: "dark" });
    await christmasDecorMounted();

    expect(runningAnimations(christmasScene())).toEqual([]);
    expect(litFirs().length).toBeGreaterThan(0);
  });

  it("ne rend pas le traineau et garde la guirlande du haut visible et fixe", async () => {
    renderProvider(<Scaffold />, { mode: "dark" });
    await christmasDecorMounted();
    const upper = christmasUpperLayer();

    expect(upper.querySelector(sleighSelector)).toBeNull();
    expect(upper.querySelector(reindeerPartSelector)).toBeNull();
    expect(garlandOf(upper).querySelector('[data-part="wire"]')).not.toBeNull();
    expect(runningAnimations(upper)).toEqual([]);
  });

  it("garde un calque d'ampoules de la guirlande allume, a opacite pleine", async () => {
    renderProvider(<Scaffold />, { mode: "dark" });
    await christmasDecorMounted();

    const lit = lightLayersOf(garlandOf(christmasUpperLayer())).filter(
      (layer) =>
        bulbsOf(layer).length > 0 &&
        reglesEmises(layer).some(
          (rule) => rule.conditions.length === 0 && rule.style.getPropertyValue("opacity") === "1",
        ) &&
        getComputedStyle(layer).opacity === "1",
    );

    expect(lit.length).toBeGreaterThan(0);
    expect(runningAnimations(lit[0])).toEqual([]);
  });
});

describe("AC8 — pause quand l'onglet est masque", () => {
  beforeEach(() => {
    vi.setSystemTime(CHRISTMAS_DAY);
  });

  it("met en pause la scene et le calque superieur quand l'onglet est masque", async () => {
    renderProvider(<Scaffold />);
    await christmasDecorMounted();

    setDocumentVisibility("hidden");

    for (const layer of [christmasScene(), christmasUpperLayer()]) {
      expect(layer).toHaveAttribute("data-paused", "true");
      expect(descendantsArePaused(layer)).toBe(true);
    }
  });

  it("reprend les deux calques quand l'onglet redevient visible", async () => {
    renderProvider(<Scaffold />);
    await christmasDecorMounted();
    setDocumentVisibility("hidden");

    setDocumentVisibility("visible");

    for (const layer of [christmasScene(), christmasUpperLayer()]) {
      expect(layer).toHaveAttribute("data-paused", "false");
      expect(descendantsArePaused(layer)).toBe(false);
    }
  });
});

describe("AC9 — forcer, couper, palette sans decor", () => {
  it("force la saison, la palette et le decor de Noel hors periode", async () => {
    vi.setSystemTime(OFF_SEASON_DAY);

    renderProvider(
      <>
        <SeasonProbe />
        <Scaffold />
      </>,
      { season: "christmas" },
    );

    expect(screen.getByTestId("season")).toHaveTextContent("christmas");
    expect(valeurPosee("--canop-palette-primary-main")).toBe(paletteChristmas.primary.main);
    await christmasDecorMounted();
  });

  it("force Noel en pleine periode d'Halloween sans aucun calque d'Halloween", async () => {
    vi.setSystemTime(HALLOWEEN_DAY);

    renderProvider(
      <>
        <SeasonProbe />
        <Scaffold />
      </>,
      { season: "christmas" },
    );

    expect(screen.getByTestId("season")).toHaveTextContent("christmas");
    await christmasDecorMounted();
    expect(halloweenLayers()).toHaveLength(0);
  });

  it("coupe palette et decor avec season nulle pendant la periode de Noel", () => {
    vi.setSystemTime(CHRISTMAS_DAY);

    renderProvider(
      <>
        <SeasonProbe />
        <Scaffold />
      </>,
      { season: null },
    );

    expect(screen.getByTestId("season")).toHaveTextContent("null");
    expect(valeurPosee("--canop-palette-primary-main")).toBe(palette.primary.main);
    expect(decorLayers()).toHaveLength(0);
  });

  it.each([
    ["avec un PageScaffold", <Scaffold key="scaffold" />],
    ["sans PageScaffold", <p key="login">Connexion</p>],
  ])(
    "garde la palette de Noel sans scene ni calque superieur avec seasonalDecor false %s",
    async (_label, ui) => {
      vi.setSystemTime(CHRISTMAS_DAY);

      renderProvider(
        <>
          <SeasonProbe />
          {ui}
        </>,
        { seasonalDecor: false },
      );
      await new Promise((resolve) => setTimeout(resolve, 300));

      expect(screen.getByTestId("season")).toHaveTextContent("christmas");
      expect(valeurPosee("--canop-palette-primary-main")).toBe(paletteChristmas.primary.main);
      expect(decorLayers()).toHaveLength(0);
      expect(document.body.querySelector(sleighSelector)).toBeNull();
      expect(document.body.querySelector('[data-part="wire"]')).toBeNull();
    },
  );

  it("bascule d'Halloween a Noel puis revient, scene et calque superieur compris", async () => {
    vi.setSystemTime(OFF_SEASON_DAY);
    const { rerender } = renderProvider(<Scaffold />, { season: "halloween" });
    await halloweenDecorMounted();

    rerender(providerTree(<Scaffold />, { season: "christmas" }));

    await christmasDecorMounted();
    await waitFor(() => expect(halloweenLayers()).toHaveLength(0), LAZY_LOAD_TIMEOUT);
    expect(document.body.querySelectorAll(sleighSelector)).toHaveLength(1);

    rerender(providerTree(<Scaffold />, { season: "halloween" }));

    await halloweenDecorMounted();
    await waitFor(() => {
      expect(christmasScenes()).toHaveLength(0);
      expect(christmasUpperLayers()).toHaveLength(0);
    }, LAZY_LOAD_TIMEOUT);
    expect(document.body.querySelector(sleighSelector)).toBeNull();
    expect(document.body.querySelector('[data-part="wire"]')).toBeNull();
  });

  it("retire scene et calque superieur quand la prop passe a null au rerendu", async () => {
    vi.setSystemTime(OFF_SEASON_DAY);
    const { rerender } = renderProvider(<Scaffold />, { season: "christmas" });
    await christmasDecorMounted();

    rerender(providerTree(<Scaffold />, { season: null }));

    await waitFor(() => expect(decorLayers()).toHaveLength(0));
  });
});

describe("AC10 — HalloweenDecor manuel sous un provider en saison de Noel", () => {
  it.each([
    ["en periode de Noel", CHRISTMAS_DAY, {}],
    ["avec season christmas forcee", OFF_SEASON_DAY, { season: "christmas" } as SeasonProps],
  ])("rend le HalloweenDecor viewport manuel %s", async (_label, day, props) => {
    vi.setSystemTime(day);

    renderProvider(
      <HalloweenDecor scope="viewport">
        <p>Enfant du decor</p>
      </HalloweenDecor>,
      props,
    );

    expect(screen.getByText("Enfant du decor")).toBeInTheDocument();
    await waitFor(() => expect(halloweenLayers().length).toBeGreaterThan(0), LAZY_LOAD_TIMEOUT);
  });

  it("rend le HalloweenDecor container manuel en periode de Noel", async () => {
    vi.setSystemTime(CHRISTMAS_DAY);

    renderProvider(
      <HalloweenDecor scope="container">
        <p>Carte</p>
      </HalloweenDecor>,
    );

    expect(screen.getByText("Carte")).toBeInTheDocument();
    await waitFor(() => expect(halloweenLayers().length).toBeGreaterThan(0), LAZY_LOAD_TIMEOUT);
  });
});
