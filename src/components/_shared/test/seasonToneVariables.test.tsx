import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { cwd } from "node:process";
import { afterEach, describe, expect, it } from "vitest";
import { render, waitFor } from "@testing-library/react";
import { CanopThemeProvider, PageScaffold, type CanopThemeMode } from "../../../index";
import { halloweenToneVariables } from "../../HalloweenDecor/halloweenTones";
import { christmasToneVariables } from "../../ChristmasDecor/christmasTones";
import { reglesEmises } from "../../../test/cssRules";
import {
  mockMatchMedia,
  preparerDecorDeterministe,
  quitterDecor,
} from "../../../test/seasonDecorTestKit";

const modes: CanopThemeMode[] = ["light", "dark"];
const LAZY_LOAD_TIMEOUT = { timeout: 15000 };
const CHASE_STEP_PROPERTY = "--canop-christmas-chase-step";

const halloweenReference = JSON.parse(
  readFileSync(
    resolve(cwd(), "src/components/_shared/test/halloweenToneVariables.reference.json"),
    "utf-8",
  ),
) as Record<CanopThemeMode, Record<string, string>>;

function christmasVariablesReferencedBy(element: Element): string[] {
  const sources = [element, ...Array.from(element.querySelectorAll("*"))].flatMap((node) => [
    ...Array.from(node.attributes).map((attribute) => attribute.value),
    ...reglesEmises(node).map((rule) => rule.style.cssText),
  ]);
  const names = sources.flatMap((source) =>
    Array.from(source.matchAll(/var\((--canop-christmas-[\w-]+)/g), (match) => match[1]),
  );
  return Array.from(new Set(names)).filter((name) => name !== CHASE_STEP_PROPERTY);
}

afterEach(() => {
  quitterDecor();
});

describe("tons d'Halloween apres mutualisation", () => {
  it.each(modes)("garde les memes variables CSS et valeurs en mode %s", (mode) => {
    expect(halloweenToneVariables(mode)).toEqual(halloweenReference[mode]);
  });
});

describe("tons de Noel apres mutualisation", () => {
  it("expose les memes noms de variables en clair et en sombre, prefixes par la saison", () => {
    const light = Object.keys(christmasToneVariables("light"));

    expect(light.length).toBeGreaterThan(0);
    expect(Object.keys(christmasToneVariables("dark"))).toEqual(light);
    expect(light.every((name) => name.startsWith("--canop-christmas-"))).toBe(true);
  });

  it.each(modes)(
    "definit chaque variable de ton utilisee par le decor rendu en mode %s",
    async (mode) => {
      preparerDecorDeterministe();
      mockMatchMedia(false);
      render(
        <CanopThemeProvider season="christmas" mode={mode}>
          <PageScaffold items={[{ label: "Dashboard", href: "/dashboard", icon: "apps" }]}>
            <p>Contenu</p>
          </PageScaffold>
        </CanopThemeProvider>,
      );
      await waitFor(
        () =>
          expect(document.body.querySelectorAll('[aria-hidden="true"][data-paused]')).toHaveLength(
            2,
          ),
        LAZY_LOAD_TIMEOUT,
      );

      const referenced = christmasVariablesReferencedBy(document.body);

      expect(referenced.length).toBeGreaterThan(0);
      expect(referenced.filter((name) => !(name in christmasToneVariables(mode)))).toEqual([]);
    },
    30000,
  );
});
