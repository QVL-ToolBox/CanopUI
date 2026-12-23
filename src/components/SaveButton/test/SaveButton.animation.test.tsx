import { beforeEach, describe, expect, it } from "vitest";
import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { elapse, mockReducedMotion } from "../../../motion/test/presenceTestKit";
import { CanopThemeProvider } from "../../../theme";
import { SaveButton } from "../SaveButton";

const SAVE_DONE = "Modifications enregistrées";
const SAVE_FAILED = "L’enregistrement a échoué";

function renderSave() {
  let resolve: () => void = () => undefined;
  let reject: () => void = () => undefined;
  const onSave = () =>
    new Promise<void>((ok, ko) => {
      resolve = ok;
      reject = () => ko(new Error("500"));
    });
  const view = render(
    <CanopThemeProvider>
      <SaveButton onSave={onSave} />
    </CanopThemeProvider>,
  );
  return {
    view,
    succeed: () => act(async () => resolve()),
    fail: () => act(async () => reject()),
  };
}

const button = () => screen.getByRole("button", { name: "Enregistrer" });
const widget = () => button().parentElement!.parentElement!;
const drawing = () => widget().innerHTML.replace(/css-[\w-]+/g, "");
const strokes = () =>
  Array.from(widget().querySelectorAll("path, polyline"))
    .filter((stroke) => !stroke.closest('[role="progressbar"]'))
    .map((stroke) => stroke.getAttribute("d") ?? stroke.getAttribute("points"));
const footprint = () => [getComputedStyle(button()).width, getComputedStyle(button()).height];
const announced = () =>
  screen
    .queryAllByRole("status")
    .concat(screen.queryAllByRole("alert"))
    .map((region) => region.textContent)
    .join(" ");

describe.each([false, true])("SaveButton - déroulement animé (#478), réduit %s", (reduced) => {
  beforeEach(() => mockReducedMotion(reduced));

  it("montre une coche après la réussite, annonce le résultat, puis revient au repos", async () => {
    const user = userEvent.setup();
    const save = renderSave();
    const idle = strokes();

    await user.click(button());
    await waitFor(() => expect(button()).toHaveAttribute("aria-busy", "true"));
    await save.succeed();

    await waitFor(() => expect(strokes()).not.toEqual(idle));
    await waitFor(() => expect(announced()).toContain(SAVE_DONE));
    await waitFor(() => expect(strokes()).toEqual(idle), { timeout: 5000 });
  }, 10000);

  it("n'affiche jamais la coche quand l'enregistrement échoue", async () => {
    const user = userEvent.setup();
    const successful = renderSave();
    const idle = strokes();
    await user.click(button());
    await successful.succeed();
    await waitFor(() => expect(strokes()).not.toEqual(idle));
    const check = strokes().filter((stroke) => !idle.includes(stroke));
    successful.view.unmount();

    const failing = renderSave();
    const seen: (string | null)[] = [];
    const observer = new MutationObserver(() => seen.push(...strokes()));
    observer.observe(widget(), { childList: true, subtree: true });
    await user.click(button());
    await failing.fail();
    await waitFor(() => expect(announced()).toContain(SAVE_FAILED));
    await elapse(600);
    observer.disconnect();

    expect(check.length).toBeGreaterThan(0);
    expect([...seen, ...strokes()].filter((stroke) => check.includes(stroke))).toEqual([]);
  });

  it("garde la même place dans la mise en page à chaque étape", async () => {
    const user = userEvent.setup();
    const save = renderSave();
    const idle = footprint();

    await user.click(button());
    expect(footprint()).toEqual(idle);
    await save.succeed();

    expect(footprint()).toEqual(idle);
  });

  it("ne lève rien quand il est retiré avant ou après le résultat", async () => {
    const user = userEvent.setup();
    const pending = renderSave();
    await user.click(button());
    pending.view.unmount();
    await pending.succeed();

    const done = renderSave();
    await user.click(button());
    await done.succeed();
    expect(drawing()).not.toBe("");
    done.view.unmount();

    await elapse(300);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
});
