import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CanopThemeProvider } from "../../../theme";
import { CanopI18nProvider } from "../../../i18n";
import { LessonPath } from "../LessonPath";

type LessonPathProps = React.ComponentProps<typeof LessonPath>;

const lecons: LessonPathProps["lessons"] = [
  { id: "a", title: "Finistère", status: "done" },
  { id: "b", title: "Morbihan", status: "current" },
  { id: "c", title: "Côtes-d'Armor", status: "locked" },
];

function poser(props: Partial<LessonPathProps> = {}, locale: "fr" | "en" = "fr") {
  return render(
    <CanopThemeProvider>
      <CanopI18nProvider locale={locale}>
        <LessonPath lessons={lecons} {...props} />
      </CanopI18nProvider>
    </CanopThemeProvider>,
  );
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("LessonPath, structure", () => {
  it("rend une liste ordonnée nommée avec un jalon par leçon", () => {
    poser();

    const liste = screen.getByRole("list", { name: "Parcours des leçons" });
    expect(within(liste).getAllByRole("listitem")).toHaveLength(3);
  });

  it("accepte un nom de liste imposé", () => {
    poser({ ariaLabel: "Thème Bretagne" });
    expect(screen.getByRole("list", { name: "Thème Bretagne" })).toBeInTheDocument();
  });

  it("conserve l'ordre des leçons", () => {
    poser();

    const noms = screen.getAllByRole("listitem").map((item) => item.textContent ?? "");
    expect(noms[0]).toContain("Finistère");
    expect(noms[1]).toContain("Morbihan");
    expect(noms[2]).toContain("Côtes-d'Armor");
  });

  it("rend une liste vide sans jalon et sans erreur", () => {
    poser({ lessons: [] });
    expect(screen.queryAllByRole("listitem")).toHaveLength(0);
  });

  it("se rend sans ResizeObserver", () => {
    vi.stubGlobal("ResizeObserver", undefined);
    poser();
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
  });
});

describe("LessonPath, états", () => {
  it("nomme chaque jalon par son titre et son état", () => {
    poser();

    expect(screen.getByRole("button", { name: "Finistère, terminée" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Morbihan, en cours" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Côtes-d'Armor, verrouillée" })).toBeInTheDocument();
  });

  it("nomme les jalons en anglais", () => {
    poser({}, "en");

    expect(screen.getByRole("button", { name: "Finistère, completed" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Morbihan, in progress" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Côtes-d'Armor, locked" })).toBeInTheDocument();
  });

  it("marque seulement la leçon en cours avec aria-current step", () => {
    poser();

    expect(screen.getByRole("button", { name: "Morbihan, en cours" })).toHaveAttribute(
      "aria-current",
      "step",
    );
    expect(screen.getByRole("button", { name: "Finistère, terminée" })).not.toHaveAttribute(
      "aria-current",
    );
    expect(screen.getByRole("button", { name: "Côtes-d'Armor, verrouillée" })).not.toHaveAttribute(
      "aria-current",
    );
  });

  it("invite à démarrer la leçon en cours avec le libellé par défaut", () => {
    poser();
    expect(screen.getByText("C'est parti !")).toBeInTheDocument();
  });

  it("accepte un libellé de démarrage imposé", () => {
    poser({ startLabel: "Go" });
    expect(screen.getByText("Go")).toBeInTheDocument();
  });

  it("gère plusieurs leçons de chaque état", () => {
    poser({
      lessons: [
        { id: "1", title: "Un", status: "done" },
        { id: "2", title: "Deux", status: "done" },
        { id: "3", title: "Trois", status: "locked" },
        { id: "4", title: "Quatre", status: "locked" },
      ],
    });

    expect(screen.getAllByRole("button", { name: /terminée/ })).toHaveLength(2);
    expect(screen.getAllByRole("button", { name: /verrouillée/ })).toHaveLength(2);
    expect(document.querySelector("[aria-current]")).toBeNull();
  });
});

describe("LessonPath, interactions", () => {
  it("appelle onSelect avec la leçon cliquée", async () => {
    const onSelect = vi.fn();
    poser({ onSelect });

    await userEvent.click(screen.getByRole("button", { name: "Morbihan, en cours" }));

    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect.mock.calls[0]?.[0]).toMatchObject({ id: "b" });
  });

  it("permet de sélectionner une leçon terminée", async () => {
    const onSelect = vi.fn();
    poser({ onSelect });

    await userEvent.click(screen.getByRole("button", { name: "Finistère, terminée" }));

    expect(onSelect.mock.calls[0]?.[0]).toMatchObject({ id: "a" });
  });

  it("répond à la touche Entrée au clavier", async () => {
    const onSelect = vi.fn();
    poser({ onSelect });

    screen.getByRole("button", { name: "Morbihan, en cours" }).focus();
    await userEvent.keyboard("{Enter}");

    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  it("laisse un jalon verrouillé focalisable mais désactivé", () => {
    poser({ onSelect: vi.fn() });

    const verrouille = screen.getByRole("button", { name: "Côtes-d'Armor, verrouillée" });
    verrouille.focus();

    expect(verrouille).toHaveAttribute("aria-disabled", "true");
    expect(verrouille).toHaveFocus();
  });

  it("ignore le clic et Entrée sur un jalon verrouillé", async () => {
    const onSelect = vi.fn();
    poser({ onSelect });

    const verrouille = screen.getByRole("button", { name: "Côtes-d'Armor, verrouillée" });
    await userEvent.click(verrouille);
    verrouille.focus();
    await userEvent.keyboard("{Enter}");

    expect(onSelect).not.toHaveBeenCalled();
  });

  it("rend un lien quand la leçon fournit un href", () => {
    poser({
      lessons: [{ id: "a", title: "Finistère", status: "done", href: "/lecons/a" }],
    });

    expect(screen.getByRole("link", { name: "Finistère, terminée" })).toHaveAttribute(
      "href",
      "/lecons/a",
    );
  });

  it("garde un jalon verrouillé inerte même avec un href", async () => {
    const onSelect = vi.fn();
    poser({
      onSelect,
      lessons: [{ id: "c", title: "Côtes-d'Armor", status: "locked", href: "/lecons/c" }],
    });

    const jalon = screen.getByRole("button", { name: "Côtes-d'Armor, verrouillée" });
    await userEvent.click(jalon);

    expect(jalon).toHaveAttribute("aria-disabled", "true");
    expect(jalon).not.toHaveAttribute("href", "/lecons/c");
    expect(onSelect).not.toHaveBeenCalled();
  });
});
