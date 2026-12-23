import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { CanopI18nProvider, CanopThemeProvider } from "@canop/ui";
import { navCategories } from "../../../registry/nav";
import AnimationsDoc from "../AnimationsDoc";

const TICKETS = [
  425, 426, 427, 428, 429, 478, 479, 480, 481, 482, 483, 484, 485, 486, 487, 488, 489, 490, 491,
  492, 493,
];

const SLOW = 90_000;

function renderPage() {
  return render(
    <CanopI18nProvider locale="fr">
      <CanopThemeProvider>
        <AnimationsDoc />
      </CanopThemeProvider>
    </CanopI18nProvider>,
  );
}

const sections = () => Array.from(document.querySelectorAll<HTMLElement>('[id^="animation-"]'));
const settings = () => within(screen.getByRole("group", { name: "Réglages de la page" }));

describe("Vitrine - page Animations (#477)", () => {
  const scrolled = vi.fn();

  beforeEach(() => {
    scrolled.mockReset();
    Element.prototype.scrollIntoView = scrolled;
    window.matchMedia = vi.fn((query: string) => ({
      matches: query === "(min-width: 0rem)",
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));
  });
  afterEach(() => {
    delete (Element.prototype as Partial<Element>).scrollIntoView;
  });

  it("est rangée dans le menu de la vitrine", () => {
    const paths = navCategories.flatMap((category) => category.entries.map((entry) => entry.path));

    expect(paths).toContain("/components/animations");
  });

  it(
    "réunit chaque animation du sprint avec son geste et son bouton Rejouer",
    () => {
      renderPage();

      expect(sections()).toHaveLength(TICKETS.length);
      TICKETS.forEach((ticket) =>
        expect(screen.getByText(`#${ticket}`, { exact: true })).toBeInTheDocument(),
      );
      sections().forEach((section) => {
        expect(within(section).getByRole("heading").textContent).toMatch(/^A\d+ · /);
        expect(section.querySelector("p")?.textContent?.length).toBeGreaterThan(10);
        expect(within(section).getByText("Rejouer")).toBeInTheDocument();
      });
    },
    SLOW,
  );

  it(
    "rejoue une démo en repartant de son état de départ",
    () => {
      renderPage();
      const toggles = () => within(document.getElementById("animation-1")!).getAllByRole("switch");
      fireEvent.click(toggles()[0]);
      expect(toggles()[0]).toHaveAttribute("aria-checked", "true");

      fireEvent.click(within(document.getElementById("animation-1")!).getByText("Rejouer"));

      expect(toggles()[0]).toHaveAttribute("aria-checked", "false");
    },
    SLOW,
  );

  it(
    "propose le sombre, le clair et le mouvement réduit",
    async () => {
      const view = renderPage();
      const reducedQuery = "(prefers-reduced-motion: reduce)";
      expect(window.matchMedia(reducedQuery).matches).toBe(false);

      fireEvent.click(settings().getByRole("button", { name: "Passer en sombre" }));
      await waitFor(() =>
        expect(settings().getByRole("button", { name: "Passer en clair" })).toBeInTheDocument(),
      );
      fireEvent.click(settings().getByRole("button", { name: "Passer en clair" }));
      fireEvent.click(settings().getByRole("button", { name: "Mouvement réduit : désactivé" }));

      expect(
        settings().getByRole("button", { name: "Mouvement réduit : activé" }),
      ).toBeInTheDocument();
      expect(window.matchMedia(reducedQuery).matches).toBe(true);
      view.unmount();
      expect(window.matchMedia(reducedQuery).matches).toBe(false);
    },
    SLOW,
  );

  it(
    "mène à la démo choisie dans le sommaire",
    () => {
      renderPage();

      fireEvent.click(
        within(screen.getByRole("group", { name: "Sommaire" })).getAllByRole("button")[0],
      );

      expect(scrolled).toHaveBeenCalledOnce();
    },
    SLOW,
  );
});
