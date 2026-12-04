import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CanopThemeProvider, SegmentedControl } from "../../../index";
import type { CanopSegmentedControlOption } from "../SegmentedControl";

const libellesLongs: CanopSegmentedControlOption[] = [
  { value: "day", label: "Aujourd'hui depuis minuit" },
  { value: "week", label: "Les sept derniers jours glissants" },
  { value: "month", label: "Les trente derniers jours glissants" },
];

function poser(onChange: (value: string) => void = () => undefined, value = "day") {
  return render(
    <CanopThemeProvider>
      <div style={{ width: "15rem" }}>
        <SegmentedControl
          options={libellesLongs}
          value={value}
          onChange={onChange}
          ariaLabel="Période"
        />
      </div>
    </CanopThemeProvider>,
  );
}

describe("SegmentedControl, libellés longs dans un conteneur étroit", () => {
  it("garde le libellé complet comme nom accessible de chaque option", () => {
    poser();

    libellesLongs.forEach(({ label }) =>
      expect(screen.getByRole("radio", { name: label as string })).toBeInTheDocument(),
    );
  });

  it("sélectionne l'option suivante avec la flèche droite", () => {
    const onChange = vi.fn();
    poser(onChange);

    fireEvent.keyDown(screen.getByRole("radiogroup", { name: "Période" }), { key: "ArrowRight" });

    expect(onChange).toHaveBeenCalledWith("week");
  });

  it("sélectionne l'option précédente avec la flèche gauche", () => {
    const onChange = vi.fn();
    poser(onChange, "month");

    fireEvent.keyDown(screen.getByRole("radiogroup", { name: "Période" }), { key: "ArrowLeft" });

    expect(onChange).toHaveBeenCalledWith("week");
  });

  it("sélectionne une option au clic", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    poser(onChange);

    await user.click(screen.getByRole("radio", { name: "Les trente derniers jours glissants" }));

    expect(onChange).toHaveBeenCalledWith("month");
  });

  it("coche l'option active", () => {
    poser(() => undefined, "week");

    expect(
      screen.getByRole("radio", { name: "Les sept derniers jours glissants" }),
    ).toHaveAttribute("aria-checked", "true");
  });

  it("porte le libellé complet en title sur chaque option", () => {
    poser();

    libellesLongs.forEach(({ label }) =>
      expect(screen.getByTitle(label as string)).toBeInTheDocument(),
    );
  });

  it("coupe chaque libellé par une ellipse sur une seule ligne", () => {
    poser();

    libellesLongs.forEach(({ label }) => {
      const style = getComputedStyle(screen.getByText(label as string));
      expect({
        textOverflow: style.textOverflow,
        whiteSpace: style.whiteSpace,
        overflow: style.overflow,
      }).toEqual({ textOverflow: "ellipsis", whiteSpace: "nowrap", overflow: "hidden" });
    });
  });
});
