import { beforeEach, describe, expect, it, vi } from "vitest";
import { render } from "@testing-library/react";
import type { ComponentProps } from "react";
import type { Theme } from "@mui/material/styles";

const handedThemes = vi.hoisted(() => [] as unknown[]);

vi.mock("@mui/material/styles", async (importOriginal) => {
  const original = await importOriginal<typeof import("@mui/material/styles")>();
  const SpyThemeProvider = (props: ComponentProps<typeof original.ThemeProvider>) => {
    handedThemes.push(props.theme);
    return <original.ThemeProvider {...props} />;
  };
  return { ...original, ThemeProvider: SpyThemeProvider };
});

const { CanopThemeProvider, canopTheme } = await import("../../index");

type ProviderProps = Omit<ComponentProps<typeof CanopThemeProvider>, "children">;

describe("instance de theme fournie par CanopThemeProvider", () => {
  beforeEach(() => {
    handedThemes.length = 0;
    window.localStorage.clear();
    vi.setSystemTime(new Date(2026, 5, 10, 12));
  });

  const handedTheme = (props: ProviderProps) => {
    const view = render(
      <CanopThemeProvider {...props}>
        <p>contenu</p>
      </CanopThemeProvider>,
    );
    const theme = handedThemes.at(-1) as Theme;
    view.unmount();
    return theme;
  };

  it("transmet le même thème en clair et en sombre, aux couleurs de canopTheme en clair", () => {
    const light = handedTheme({ mode: "light" });

    expect(handedTheme({ mode: "dark" })).toBe(light);
    expect(light.palette.primary.main).toBe(canopTheme.palette.primary.main);
    expect(light.palette.background.default).toBe(canopTheme.palette.background.default);
    expect(light.palette.text.primary).toBe(canopTheme.palette.text.primary);
  });

  it.each(["light", "dark"] as const)("transmet un autre thème en %s halloween", (mode) => {
    expect(handedTheme({ mode, season: "halloween" })).not.toBe(handedTheme({ mode }));
  });

  it("transmet un autre thème sans season en pleine saison", () => {
    const offSeason = handedTheme({ mode: "light" });
    vi.setSystemTime(new Date(2026, 9, 20, 12));

    expect(handedTheme({ mode: "light" })).not.toBe(offSeason);
  });

  it("transmet le thème hors saison avec season nulle en pleine saison", () => {
    const offSeason = handedTheme({ mode: "light" });
    vi.setSystemTime(new Date(2026, 9, 20, 12));

    expect(handedTheme({ mode: "light", season: null })).toBe(offSeason);
  });

  it("garde son propre mode à un fournisseur imbriqué", () => {
    render(
      <CanopThemeProvider mode="light">
        <CanopThemeProvider mode="dark">
          <p>contenu</p>
        </CanopThemeProvider>
      </CanopThemeProvider>,
    );

    expect((handedThemes.at(-1) as Theme).palette.mode).toBe("dark");
    expect(document.documentElement).toHaveAttribute("data-canop-mode", "light");
  });
});
