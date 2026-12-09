import type { CanopThemeMode } from "../../theme/createCanopTheme";

export function paletteVar(name: string): string {
  return `var(--canop-palette-${name})`;
}

export function mix(first: string, share: number, second: string): string {
  return `color-mix(in srgb, ${first} ${share}%, ${second})`;
}

export function blend(name: string, share: number, other: string): string {
  return mix(paletteVar(name), share, other);
}

export function translucent(name: string, share: number): string {
  return blend(name, share, "transparent");
}

export function overNight(name: string, share: number): string {
  return blend(name, share, paletteVar("background-default"));
}

function toneProperty(prefix: string, name: string): string {
  return `--canop-${prefix}-${name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`;
}

export function toneVar(prefix: string, name: string): string {
  return `var(${toneProperty(prefix, name)})`;
}

export function toneVariables<Name extends string>(
  prefix: string,
  names: readonly Name[],
  tonesByMode: Record<CanopThemeMode, Record<Name, string>>,
): (mode: CanopThemeMode) => Record<string, string> {
  return (mode) => {
    const tones = tonesByMode[mode];
    return Object.fromEntries(names.map((name) => [toneProperty(prefix, name), tones[name]]));
  };
}
