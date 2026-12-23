import { beforeEach, describe, expect, it } from "vitest";
import { render, waitFor } from "@testing-library/react";
import { elapse, mockReducedMotion } from "../../../motion/test/presenceTestKit";
import { CanopThemeProvider } from "../../../theme";
import { Badge, type CanopBadgeProps } from "../Badge";

function badge(props: CanopBadgeProps) {
  return (
    <CanopThemeProvider>
      <Badge {...props} />
    </CanopThemeProvider>
  );
}

function spoken(container: HTMLElement) {
  const copy = container.cloneNode(true) as HTMLElement;
  copy.querySelectorAll('[aria-hidden="true"]').forEach((hidden) => hidden.remove());
  return copy.textContent;
}

const onlyShows = (container: HTMLElement, value: string) =>
  waitFor(() => expect(container.textContent).toBe(value), { timeout: 3000 });

describe.each([false, true])("Badge - chiffre qui roule (#484), réduit %s", (reduced) => {
  beforeEach(() => mockReducedMotion(reduced));

  it("s'affiche sans animation la première fois", () => {
    const view = render(badge({ count: 4 }));

    expect(view.container.textContent).toBe("4");
    expect(view.container.querySelector('[style*="translate"]')).toBeNull();
  });

  it.each([
    { from: 4, to: 5 },
    { from: 5, to: 4 },
    { from: 9, to: 10 },
  ])("annonce tout de suite $to après $from et ne garde que lui", async ({ from, to }) => {
    const view = render(badge({ count: from }));

    view.rerender(badge({ count: to }));

    expect(spoken(view.container)).toBe(String(to));
    await onlyShows(view.container, String(to));
  });

  it("garde la bonne valeur après des changements rapides dans les deux sens", async () => {
    const view = render(badge({ count: 1 }));

    for (const count of [2, 3, 4, 3, 8, 7, 8, 2]) view.rerender(badge({ count }));

    expect(spoken(view.container)).toBe("2");
    await onlyShows(view.container, "2");
  });

  it("respecte le plafond en le franchissant dans les deux sens", async () => {
    const view = render(badge({ count: 99 }));

    view.rerender(badge({ count: 100 }));
    await onlyShows(view.container, "99+");
    view.rerender(badge({ count: 250 }));
    await onlyShows(view.container, "99+");
    view.rerender(badge({ count: 98 }));

    await onlyShows(view.container, "98");
  });

  it("disparaît à zéro et revient avec la bonne valeur", async () => {
    const view = render(badge({ count: 3, children: <span /> }));

    view.rerender(badge({ count: 0, children: <span /> }));
    view.rerender(badge({ count: 6, children: <span /> }));

    await onlyShows(view.container, "6");
  });

  it("ne lève rien quand il est retiré en plein changement", async () => {
    const view = render(badge({ count: 1 }));
    view.rerender(badge({ count: 2 }));

    view.unmount();
    await elapse(100);

    expect(view.container).toBeEmptyDOMElement();
  });
});
