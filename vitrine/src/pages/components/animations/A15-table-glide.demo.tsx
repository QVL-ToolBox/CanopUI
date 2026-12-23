import Box from "@mui/material/Box";
import { useState } from "react";
import { DataTable, IconActionButton, type CanopColumn } from "@canop/ui";
import { useDocLocale } from "../../../i18n/useDocLocale";
import type { AnimationDemo } from "./animationDemo";

interface Expense {
  id: string;
  shop: string;
  amount: number;
  day: number;
}

const expenses: Expense[] = [
  { id: "bakery", shop: "Boulangerie", amount: 8, day: 14 },
  { id: "garage", shop: "Garage", amount: 240, day: 3 },
  { id: "cinema", shop: "Cinéma", amount: 22, day: 21 },
  { id: "market", shop: "Marché", amount: 57, day: 9 },
  { id: "pharmacy", shop: "Pharmacie", amount: 13, day: 27 },
  { id: "bookshop", shop: "Librairie", amount: 35, day: 18 },
];

const labels = {
  fr: {
    table: "Dépenses du mois",
    shop: "Commerce",
    amount: "Montant",
    day: "Jour",
    remove: (shop: string) => `Supprimer ${shop}`,
  },
  en: {
    table: "Expenses of the month",
    shop: "Shop",
    amount: "Amount",
    day: "Day",
    remove: (shop: string) => `Delete ${shop}`,
  },
};

function TableGlideDemo() {
  const t = labels[useDocLocale()];
  const [rows, setRows] = useState(expenses);
  const columns: CanopColumn<Expense>[] = [
    { key: "shop", header: t.shop, sortable: true },
    { key: "amount", header: t.amount, sortable: true, align: "right" },
    { key: "day", header: t.day, sortable: true, align: "right" },
  ];

  return (
    <Box sx={{ width: "100%" }}>
      <DataTable
        animated
        ariaLabel={t.table}
        columns={columns}
        rows={rows}
        getRowKey={(row) => row.id}
        actions={(row) => (
          <IconActionButton
            icon="trash"
            variant="danger"
            size="2rem"
            iconSize="sm"
            ariaLabel={t.remove(row.shop)}
            onClick={() => setRows((current) => current.filter(({ id }) => id !== row.id))}
          />
        )}
      />
    </Box>
  );
}

export const demo: AnimationDemo = {
  number: 15,
  title: { fr: "Lignes qui changent de place", en: "Rows changing places" },
  ticket: 486,
  gesture: {
    fr: "Triez une colonne plusieurs fois de suite, puis supprimez une ligne du milieu.",
    en: "Sort a column several times in a row, then delete a row in the middle.",
  },
  Component: TableGlideDemo,
};
