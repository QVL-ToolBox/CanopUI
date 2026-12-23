import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { elapse, mockReducedMotion } from "../../../motion/test/presenceTestKit";
import { CanopThemeProvider } from "../../../theme";
import { CheckListItem, type CanopCheckListItemProps } from "../CheckListItem";

const LABEL = "Beurre doux";
const ROW_WIDTH = 320;
const FAR = 200;
const SHORT = 40;

function renderRow(props: Partial<CanopCheckListItemProps> = {}) {
  const onCheckedChange = vi.fn();
  const onDelete = vi.fn();
  const view = render(
    <CanopThemeProvider>
      <CheckListItem
        swipeable
        label={LABEL}
        onCheckedChange={onCheckedChange}
        onDelete={onDelete}
        {...props}
      />
    </CanopThemeProvider>,
  );
  return { view, onCheckedChange, onDelete };
}

const pointer = (clientX: number, clientY = 0) => ({
  clientX,
  clientY,
  button: 0,
  buttons: 1,
  pointerId: 1,
  isPrimary: true,
  pointerType: "touch",
});

function drag(...path: [number, number?][]) {
  const row = screen.getByText(LABEL);
  fireEvent.pointerDown(row, pointer(0));
  fireEvent.pointerMove(row, pointer(...path[0]));
  path.forEach((point) => fireEvent.pointerMove(row, pointer(...point)));
  return row;
}

const lift = (row: HTMLElement, x: number) => fireEvent.pointerUp(row, pointer(x));
const start = (direction: number): [number] => [10 * direction];

describe.each([false, true])("CheckListItem - balayage (#492), réduit %s", (reduced) => {
  beforeEach(() => {
    mockReducedMotion(reduced);
    vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(ROW_WIDTH);
    Element.prototype.setPointerCapture = vi.fn();
  });
  afterEach(() => {
    vi.restoreAllMocks();
    delete (Element.prototype as Partial<Element>).setPointerCapture;
  });

  it("termine la ligne une fois au balayage vers la droite", async () => {
    const { onCheckedChange, onDelete } = renderRow();

    const row = drag(start(1), [FAR + 10]);
    expect(onCheckedChange).not.toHaveBeenCalled();
    lift(row, FAR + 10);
    fireEvent.click(row);
    await elapse(100);

    expect(onCheckedChange).toHaveBeenCalledExactlyOnceWith(true);
    expect(onDelete).not.toHaveBeenCalled();
  });

  it("supprime la ligne une fois au balayage vers la gauche", async () => {
    const { onCheckedChange, onDelete } = renderRow();

    lift(drag(start(-1), [-FAR]), -FAR);

    await waitFor(() => expect(onDelete).toHaveBeenCalledOnce(), { timeout: 3000 });
    await elapse(500);
    expect(onDelete).toHaveBeenCalledOnce();
    expect(onCheckedChange).not.toHaveBeenCalled();
  });

  it.each([
    { gesture: "relâché avant le seuil à droite", path: [start(1), [SHORT]] },
    { gesture: "relâché avant le seuil à gauche", path: [start(-1), [-SHORT]] },
    { gesture: "ramené sous le seuil", path: [start(1), [FAR], [SHORT]] },
  ])("n'agit pas quand le geste est $gesture", async ({ path }) => {
    const { onCheckedChange, onDelete } = renderRow();

    const row = drag(...(path as [number][]));
    lift(row, path.at(-1)![0]!);
    fireEvent.click(row);
    await elapse(600);

    expect(onCheckedChange).not.toHaveBeenCalled();
    expect(onDelete).not.toHaveBeenCalled();
  });

  it.each([FAR, -FAR])("n'agit pas quand le navigateur annule le geste à %s px", async (end) => {
    const { onCheckedChange, onDelete } = renderRow();

    const row = drag(start(Math.sign(end)), [end]);
    fireEvent.pointerCancel(row, pointer(end));
    await elapse(600);

    expect(onCheckedChange).not.toHaveBeenCalled();
    expect(onDelete).not.toHaveBeenCalled();
  });

  it("laisse un défilement vertical au navigateur, même s'il dérive ensuite", async () => {
    const { onCheckedChange, onDelete } = renderRow();

    lift(drag([2, 30], [FAR, 60]), FAR);
    await elapse(300);

    expect(Element.prototype.setPointerCapture).not.toHaveBeenCalled();
    expect(onCheckedChange).not.toHaveBeenCalled();
    expect(onDelete).not.toHaveBeenCalled();
  });

  it("offre les mêmes actions à la case et au bouton, au clavier", async () => {
    const user = userEvent.setup();
    const { onCheckedChange, onDelete } = renderRow();

    await user.tab();
    expect(screen.getByRole("checkbox")).toHaveFocus();
    await user.keyboard("[Space]");
    screen.getByRole("button", { name: /Supprimer/ }).focus();
    await user.keyboard("{Enter}");

    expect(onCheckedChange).toHaveBeenCalledExactlyOnceWith(true);
    expect(onDelete).toHaveBeenCalledOnce();
  });

  it("reste cliquable après un geste annulé", async () => {
    const user = userEvent.setup();
    const { onCheckedChange } = renderRow();

    lift(drag(start(1), [SHORT]), SHORT);
    await elapse(100);
    await user.click(screen.getByText(LABEL));

    expect(onCheckedChange).toHaveBeenCalledExactlyOnceWith(true);
  });

  it.each([
    { state: "désactivée", props: { disabled: true } },
    { state: "non balayable", props: { swipeable: false } },
  ])("ignore le balayage d'une ligne $state", async ({ props }) => {
    const { onCheckedChange, onDelete } = renderRow(props);

    lift(drag(start(1), [FAR]), FAR);
    lift(drag(start(-1), [-FAR]), -FAR);
    await elapse(600);

    expect(onCheckedChange).not.toHaveBeenCalled();
    expect(onDelete).not.toHaveBeenCalled();
  });

  it("ne supprime rien quand la ligne disparaît avant d'être relâchée", async () => {
    const { view, onDelete } = renderRow();

    drag(start(-1), [-FAR]);
    view.unmount();
    await elapse(500);

    expect(onDelete).not.toHaveBeenCalled();
  });
});
