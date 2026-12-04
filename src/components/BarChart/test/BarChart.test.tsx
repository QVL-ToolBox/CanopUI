import { afterEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BarChart, CanopThemeProvider } from "../../../index";
import type { ComponentProps } from "react";

type BarChartProps = ComponentProps<typeof BarChart>;

const heures = [
  { label: "0 h", value: 2 },
  { label: "1 h", value: 7 },
  { label: "2 h", value: 0 },
  { label: "3 h", value: 4 },
];

function poser(props: Partial<BarChartProps> = {}) {
  return render(
    <CanopThemeProvider>
      <BarChart ariaLabel="Bières par heure" bars={heures} {...props} />
    </CanopThemeProvider>,
  );
}

function barres() {
  return within(screen.getByRole("group", { name: "Bières par heure" })).getAllByRole("listitem");
}

function valeurAfficheeDe(barre: HTMLElement) {
  return barre.querySelector<HTMLElement>("[data-part=value]") as HTMLElement;
}

function remplissageDe(barre: HTMLElement) {
  return barre.querySelector<HTMLElement>("[aria-hidden=true] > div") as HTMLElement;
}

function simulerMouvementReduit() {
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
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("BarChart, une barre par donnée", () => {
  it("rend autant de barres que de données dans le groupe nommé par ariaLabel", () => {
    poser();

    expect(barres()).toHaveLength(heures.length);
  });

  it("affiche le libellé d'axe de chaque barre quand tickEvery vaut 1", () => {
    poser({ tickEvery: 1 });

    heures.forEach(({ label }) => expect(screen.getByText(label)).toBeInTheDocument());
  });

  it("n'affiche qu'un libellé d'axe sur deux quand tickEvery vaut 2", () => {
    poser({ tickEvery: 2 });

    expect({
      affiches: ["0 h", "2 h"].filter((label) => screen.queryByText(label) !== null),
      masques: ["1 h", "3 h"].filter((label) => screen.queryByText(label) === null),
    }).toEqual({ affiches: ["0 h", "2 h"], masques: ["1 h", "3 h"] });
  });
});

describe("BarChart, barre maximale", () => {
  it("rend visible la valeur de la barre maximale seulement", () => {
    poser();

    const opacites = barres().map((barre) => getComputedStyle(valeurAfficheeDe(barre)).opacity);

    expect(opacites).toEqual(["0", "1", "0", "0"]);
  });

  it("donne à la barre maximale un remplissage distinct des autres", () => {
    poser();

    const [premiere, maximale, troisieme, quatrieme] = barres().map(
      (barre) => getComputedStyle(remplissageDe(barre)).background,
    );

    expect(maximale).not.toBe(premiere);
    expect([troisieme, quatrieme]).toEqual([premiere, premiere]);
  });
});

describe("BarChart, formatValue", () => {
  it("applique formatValue à la valeur affichée de la barre maximale", () => {
    poser({ formatValue: (value: number) => `${value} bières` });

    expect(valeurAfficheeDe(barres()[1])).toHaveTextContent("7 bières");
  });

  it("applique formatValue à l'alternative textuelle de chaque barre", () => {
    poser({ formatValue: (value: number) => `${value} bières` });

    expect(barres().map((barre) => barre.textContent)).toEqual(
      heures.map(({ label, value }) => expect.stringContaining(`${label} : ${value} bières`)),
    );
  });
});

describe("BarChart, accessibilité", () => {
  it("expose un groupe nommé par ariaLabel", () => {
    poser();

    expect(screen.getByRole("group", { name: "Bières par heure" })).toBeInTheDocument();
  });

  it("donne à chaque barre une alternative textuelle avec son libellé et sa valeur", () => {
    poser({ tickEvery: 4 });

    const alternatives = barres().map((barre) =>
      [...barre.querySelectorAll("span")]
        .filter((span) => span.closest("[aria-hidden=true]") === null)
        .map((span) => span.textContent)
        .join(" "),
    );

    expect(alternatives).toEqual(["0 h : 2", "1 h : 7", "2 h : 0", "3 h : 4"]);
  });

  it("utilise ariaLabel propre à une barre quand il est fourni", () => {
    poser({
      bars: [
        { label: "0 h", value: 2, ariaLabel: "Minuit : 2 bières" },
        { label: "1 h", value: 7 },
      ],
    });

    expect(barres()[0]).toHaveTextContent("Minuit : 2 bières");
  });
});

describe("BarChart, valeurs limites", () => {
  it("rend une série vide sans erreur ni barre", () => {
    const { container } = poser({ bars: [] });

    expect(screen.getByRole("group", { name: "Bières par heure" })).toBeInTheDocument();
    expect(screen.queryAllByRole("listitem")).toHaveLength(0);
    expect(container.innerHTML).not.toMatch(/NaN|Infinity/);
  });

  it("rend une série entièrement à zéro sans NaN ni Infinity", () => {
    const { container } = poser({
      bars: [
        { label: "a", value: 0 },
        { label: "b", value: 0 },
      ],
      animated: false,
    });

    expect(barres()).toHaveLength(2);
    expect(container.innerHTML).not.toMatch(/NaN|Infinity/);
  });

  it("rend une série avec des zéros sans NaN ni Infinity", () => {
    const { container } = poser({ animated: false });

    expect(container.innerHTML).not.toMatch(/NaN|Infinity/);
  });
});

describe("BarChart, animation", () => {
  it("fait pousser les barres depuis zéro par défaut", () => {
    poser();

    expect(barres().map((barre) => remplissageDe(barre).style.transform)).toEqual(
      heures.map(() => "scaleY(0)"),
    );
  });

  it("pose les barres à leur hauteur finale dès le premier rendu avec animated à false", () => {
    poser({ animated: false });

    expect(
      barres().filter((barre) => remplissageDe(barre).style.transform === "scaleY(0)"),
    ).toHaveLength(0);
  });

  it("pose les barres à leur hauteur finale dès le premier rendu en mouvement réduit", () => {
    simulerMouvementReduit();
    poser();

    expect(
      barres().filter((barre) => remplissageDe(barre).style.transform === "scaleY(0)"),
    ).toHaveLength(0);
  });
});

function barresTabulables() {
  return barres().filter((barre) => barre.getAttribute("tabindex") === "0");
}

describe("BarChart, navigation clavier", () => {
  it("ne laisse qu'une barre dans l'ordre de tabulation", () => {
    poser();

    expect(barresTabulables()).toHaveLength(1);
  });

  it("donne le focus à la première barre à la tabulation", async () => {
    const user = userEvent.setup();
    poser();

    await user.tab();

    expect(barres()[0]).toHaveFocus();
  });

  it("passe à la barre suivante avec la flèche droite", async () => {
    const user = userEvent.setup();
    poser();
    await user.tab();

    await user.keyboard("{ArrowRight}");

    expect(barres()[1]).toHaveFocus();
  });

  it("revient à la barre précédente avec la flèche gauche", async () => {
    const user = userEvent.setup();
    poser();
    await user.tab();
    await user.keyboard("{ArrowRight}{ArrowRight}");

    await user.keyboard("{ArrowLeft}");

    expect(barres()[1]).toHaveFocus();
  });

  it("va à la dernière barre avec Fin puis à la première avec Début", async () => {
    const user = userEvent.setup();
    poser();
    await user.tab();

    await user.keyboard("{End}");
    const apresFin = document.activeElement;
    await user.keyboard("{Home}");

    expect(apresFin).toBe(barres()[3]);
    expect(barres()[0]).toHaveFocus();
  });

  it("garde une seule barre tabulable, celle qui a le focus, après déplacement", async () => {
    const user = userEvent.setup();
    poser();
    await user.tab();

    await user.keyboard("{ArrowRight}{ArrowRight}");

    expect(barresTabulables()).toEqual([barres()[2]]);
  });
});

describe("BarChart, toucher", () => {
  it("révèle la valeur d'une barre touchée qui n'est pas la maximale", () => {
    poser();
    const touchee = barres()[3];

    fireEvent.pointerDown(touchee, { pointerType: "touch" });

    expect(getComputedStyle(valeurAfficheeDe(touchee)).opacity).toBe("1");
  });
});
