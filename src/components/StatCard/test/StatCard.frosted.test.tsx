import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, render, screen } from "@testing-library/react";
import { CanopThemeProvider, StatCard } from "../../../index";
import type { ComponentProps } from "react";

type StatCardProps = ComponentProps<typeof StatCard>;

const enLitres = (value: number) => value.toFixed(1).replace(".", ",");

function poser(props: Partial<StatCardProps> = {}) {
  return render(
    <CanopThemeProvider>
      <StatCard variant="frosted" label="Volume total" value={1234.5} {...props} />
    </CanopThemeProvider>,
  );
}

function texteLuParLecteurDEcran(element: HTMLElement): string {
  const parcourir = (noeud: Node): string => {
    if (noeud.nodeType === Node.TEXT_NODE) return noeud.textContent ?? "";
    if (noeud instanceof Element && noeud.getAttribute("aria-hidden") === "true") return "";
    return [...noeud.childNodes].map(parcourir).join("");
  };
  return parcourir(element);
}

function avancer(ms: number) {
  act(() => {
    vi.advanceTimersByTime(ms);
  });
}

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("StatCard frosted, valeur", () => {
  it("affiche la valeur numérique finale formatée par formatValue une fois le compteur terminé", () => {
    const { container } = poser({ formatValue: enLitres });

    avancer(5000);

    expect(texteLuParLecteurDEcran(container)).toContain("1234,5");
    expect(container.textContent).toMatch(/1234,51234,5/);
  });

  it("pose unit à côté de la valeur", () => {
    poser({ formatValue: enLitres, unit: "L" });

    avancer(5000);

    expect(screen.getByText("L")).toBeInTheDocument();
  });

  it("accepte une valeur texte et l'affiche telle quelle", () => {
    poser({ value: "12 L" });

    expect(screen.getByText("12 L")).toBeInTheDocument();
  });

  it("garde une valeur à zéro sans NaN", () => {
    const { container } = poser({ value: 0, formatValue: enLitres });

    avancer(5000);

    expect(texteLuParLecteurDEcran(container)).toContain("0,0");
    expect(container.textContent).not.toMatch(/NaN/);
  });
});

describe("StatCard frosted, lecteur d'écran pendant le compteur", () => {
  it("fait lire la valeur finale formatée dès le premier rendu", () => {
    const { container } = poser({ formatValue: enLitres, unit: "L" });

    expect(texteLuParLecteurDEcran(container)).toContain("1234,5");
  });

  it("fait lire la valeur finale formatée au milieu du compteur, jamais une valeur intermédiaire", () => {
    const { container } = poser({ formatValue: enLitres });

    avancer(300);

    const lu = texteLuParLecteurDEcran(container);
    expect(lu).toContain("1234,5");
    expect(lu.replace("Volume total", "").replace("1234,5", "")).not.toMatch(/\d/);
  });
});

describe("StatCard frosted, variation et pied", () => {
  it("formate la variation avec formatVariation", () => {
    poser({ variation: -3, formatVariation: (variation: number) => `${variation} L` });

    expect(screen.getByText("-3 L")).toBeInTheDocument();
  });

  it("rend le footer sous la carte", () => {
    poser({ footer: <span>depuis le 9 novembre</span> });

    expect(screen.getByText("depuis le 9 novembre")).toBeInTheDocument();
  });
});

describe("StatCard frosted, sans animation", () => {
  it("affiche directement la valeur finale avec animated à false", () => {
    const { container } = poser({ value: 42, animated: false });

    expect(container.textContent).toContain("4242");
  });

  it("affiche directement la valeur finale en mouvement réduit", () => {
    vi.stubGlobal("matchMedia", (query: string) => ({
      matches: query.includes("prefers-reduced-motion"),
      media: query,
      onchange: null,
      addListener: () => undefined,
      removeListener: () => undefined,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
      dispatchEvent: () => false,
    }));

    const { container } = poser({ value: 42 });

    expect(container.textContent).toContain("4242");
  });
});
