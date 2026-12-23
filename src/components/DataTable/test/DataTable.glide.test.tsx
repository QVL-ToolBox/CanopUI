import { useState } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { elapse, mockReducedMotion } from "../../../motion/test/presenceTestKit";
import { CanopThemeProvider } from "../../../theme";
import { DataTable, type CanopColumn } from "../DataTable";

interface Shop {
  id: string;
  name: string;
}

const columns: CanopColumn<Shop>[] = [{ key: "name", header: "Magasin", sortable: true }];

const shops = (count: number): Shop[] =>
  Array.from({ length: count }, (_, at) => ({
    id: `s${at}`,
    name: `Magasin ${String(count - at).padStart(3, "0")}`,
  }));

function Expenses({ count }: { count: number }) {
  const [rows, setRows] = useState(() => shops(count));
  return (
    <CanopThemeProvider>
      <DataTable
        animated
        ariaLabel="Dépenses"
        columns={columns}
        rows={rows}
        getRowKey={(row) => row.id}
        actions={(row) => (
          <button
            type="button"
            onClick={() => setRows((current) => current.filter(({ id }) => id !== row.id))}
          >
            Retirer {row.id}
          </button>
        )}
      />
    </CanopThemeProvider>
  );
}

const bodyRows = () => Array.from(document.querySelectorAll<HTMLTableRowElement>("tbody tr"));
const names = () => bodyRows().map((row) => row.cells[0].textContent);
const header = () => screen.getByRole("columnheader", { name: /Magasin/ });
const moving = () => bodyRows().filter((row) => row.style.transform.includes("translate"));
const remove = (id: string) => screen.getByRole("button", { name: `Retirer ${id}` });

describe("DataTable animé - lignes qui glissent (#486)", () => {
  beforeEach(() => {
    mockReducedMotion(false);
    vi.spyOn(HTMLElement.prototype, "offsetTop", "get").mockImplementation(function (
      this: HTMLElement,
    ) {
      return this instanceof HTMLTableRowElement ? this.sectionRowIndex * 40 : 0;
    });
  });
  afterEach(() => vi.restoreAllMocks());

  it("trie tout de suite puis repose chaque ligne à sa place", async () => {
    const user = userEvent.setup();
    render(<Expenses count={3} />);
    const headerBefore = header().textContent;

    await user.click(screen.getByText("Magasin", { selector: "th *, th" }));

    expect(names()).toEqual(["Magasin 001", "Magasin 002", "Magasin 003"]);
    await waitFor(() => expect(moving()).toEqual([]), { timeout: 4000 });
    expect(header().textContent).toBe(headerBefore);
  });

  it("retire la ligne et recale les suivantes, même en supprimant coup sur coup", async () => {
    const user = userEvent.setup();
    render(<Expenses count={4} />);

    await user.click(remove("s0"));
    await user.click(remove("s1"));

    expect(names()).toEqual(["Magasin 002", "Magasin 001"]);
    await waitFor(() => expect(moving()).toEqual([]), { timeout: 4000 });
    expect(header()).toBeInTheDocument();
  });

  it("garde le bouton atteignable au clavier après une suppression", async () => {
    const user = userEvent.setup();
    render(<Expenses count={3} />);

    remove("s0").focus();
    await user.keyboard("{Enter}");
    await user.tab();

    expect(names()).toEqual(["Magasin 002", "Magasin 001"]);
    expect(screen.getByRole("table")).toContainElement(document.activeElement as HTMLElement);
  });

  it("n'anime rien sur un grand tableau", async () => {
    const user = userEvent.setup();
    render(<Expenses count={300} />);

    await user.click(remove("s0"));

    expect(bodyRows()).toHaveLength(299);
    expect(moving()).toEqual([]);
  }, 30000);

  it("déplace les lignes sans glissement en mouvement réduit", async () => {
    mockReducedMotion(true);
    const user = userEvent.setup();
    render(<Expenses count={3} />);

    await user.click(remove("s0"));

    expect(names()).toEqual(["Magasin 002", "Magasin 001"]);
    expect(moving()).toEqual([]);
  });

  it("ne lève rien quand le tableau disparaît en plein glissement", async () => {
    const user = userEvent.setup();
    const view = render(<Expenses count={3} />);

    await user.click(remove("s0"));
    view.unmount();
    await elapse(200);

    expect(screen.queryByRole("table")).not.toBeInTheDocument();
  });
});
