import { useRef, useState } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { elapse, mockReducedMotion } from "../../../motion/test/presenceTestKit";
import { CanopThemeProvider } from "../../../theme";
import { Lightbox, type CanopLightboxItem } from "../Lightbox";

const items: CanopLightboxItem[] = [1, 2, 3].map((number) => ({
  src: `https://example.com/${number}.jpg`,
  alt: `Photo ${number}`,
}));

function Gallery({ visible = [0, 1, 2] }: { visible?: number[] }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const thumbnails = useRef(new Map<number, HTMLImageElement>());
  return (
    <CanopThemeProvider>
      {items.map((item, at) => (
        <button
          key={item.src}
          type="button"
          onClick={() => {
            setIndex(at);
            setOpen(true);
          }}
        >
          Ouvrir {at + 1}
          {visible.includes(at) ? (
            <img
              alt=""
              src={item.src}
              ref={(node) => {
                if (node) thumbnails.current.set(at, node);
              }}
            />
          ) : null}
        </button>
      ))}
      <Lightbox
        open={open}
        onClose={() => setOpen(false)}
        items={items}
        index={index}
        onIndexChange={setIndex}
        getThumbnail={(at) => thumbnails.current.get(at) ?? null}
      />
    </CanopThemeProvider>
  );
}

const opener = (number: number) => screen.getByText(`Ouvrir ${number}`, { selector: "button" });
const photo = (number: number) => screen.getByRole("img", { name: `Photo ${number}` });
const thumbnail = (number: number) => opener(number).querySelector("img")!;
const closed = () =>
  waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument(), { timeout: 4000 });
const concealed = () =>
  Array.from(document.querySelectorAll("img")).filter((image) => image.style.opacity === "0");

function layOut(thumbnailAt: DOMRect) {
  vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function (this: Element) {
    return this.closest("button") ? thumbnailAt : new DOMRect(100, 100, 600, 400);
  });
}

describe.each([false, true])("Lightbox - départ de la miniature (#483), réduit %s", (reduced) => {
  beforeEach(() => mockReducedMotion(reduced));
  afterEach(() => vi.restoreAllMocks());

  it("parcourt les photos aux flèches dès l'ouverture", async () => {
    const user = userEvent.setup();
    render(<Gallery />);

    await user.click(opener(1));
    await user.keyboard("{ArrowRight}");
    await waitFor(() => expect(photo(2)).toBeInTheDocument());
    await user.keyboard("{ArrowLeft}{ArrowLeft}");

    await waitFor(() => expect(photo(3)).toBeInTheDocument());
  });

  it("rend le focus à la miniature de la photo affichée à la fermeture", async () => {
    layOut(new DOMRect(10, 10, 80, 80));
    const user = userEvent.setup();
    render(<Gallery />);

    await user.click(opener(1));
    await user.keyboard("{ArrowRight}{Escape}");
    await closed();

    await waitFor(() => expect(opener(2)).toHaveFocus());
    expect(concealed()).toEqual([]);
  });

  it.each([
    { where: "absente", visible: [] as number[], at: new DOMRect(10, 10, 80, 80) },
    { where: "hors écran", visible: [0, 1, 2], at: new DOMRect(10, 9000, 80, 80) },
  ])("se ferme quand même si la miniature est $where", async ({ visible, at }) => {
    layOut(at);
    const user = userEvent.setup();
    render(<Gallery visible={visible} />);

    await user.click(opener(1));
    fireEvent.load(photo(1));
    expect(concealed()).toEqual([]);
    await user.keyboard("{Escape}");
    await closed();

    await waitFor(() => expect(opener(1)).toHaveFocus());
    expect(concealed()).toEqual([]);
  });

  it("se ferme quand la nouvelle photo n'a pas de miniature", async () => {
    layOut(new DOMRect(10, 10, 80, 80));
    const user = userEvent.setup();
    render(<Gallery visible={[0]} />);

    await user.click(opener(1));
    fireEvent.load(photo(1));
    await user.keyboard("{ArrowRight}{Escape}");
    await closed();

    await waitFor(() => expect(document.activeElement).not.toBe(document.body));
    expect(concealed()).toEqual([]);
  });

  it("restitue la miniature après une fermeture puis réouverture immédiates", async () => {
    layOut(new DOMRect(10, 10, 80, 80));
    const user = userEvent.setup();
    render(<Gallery />);

    await user.click(opener(1));
    await user.keyboard("{Escape}");
    fireEvent.click(opener(1));
    fireEvent.load(photo(1));
    await elapse(900);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    await user.keyboard("{Escape}");
    await closed();

    expect(thumbnail(1).style.opacity).toBe("");
  });

  it("restitue la miniature quand la visionneuse est démontée ouverte", async () => {
    layOut(new DOMRect(10, 10, 80, 80));
    const user = userEvent.setup();
    const view = render(<Gallery />);
    await user.click(opener(1));
    fireEvent.load(photo(1));

    view.unmount();
    await elapse(100);

    expect(concealed()).toEqual([]);
  });
});
