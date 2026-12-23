import Box from "@mui/material/Box";
import { useState } from "react";
import { Form, Input } from "@canop/ui";
import { useDocLocale } from "../../../i18n/useDocLocale";
import type { AnimationDemo } from "./animationDemo";

const FIELDS = ["name", "email", "phone", "address", "city"] as const;

type Field = (typeof FIELDS)[number];
type FieldValues = Record<Field, string>;

const EMPTY: FieldValues = { name: "", email: "", phone: "", address: "", city: "" };

const labels = {
  fr: {
    fields: { name: "Nom", email: "E-mail", phone: "Téléphone", address: "Adresse", city: "Ville" },
    missing: "Ce champ est obligatoire.",
    submit: "Valider",
  },
  en: {
    fields: { name: "Name", email: "Email", phone: "Phone", address: "Address", city: "City" },
    missing: "This field is required.",
    submit: "Submit",
  },
};

function useContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [submitted, setSubmitted] = useState(false);

  return {
    values,
    isMissing: (field: Field) => submitted && values[field].trim() === "",
    change: (field: Field, value: string) =>
      setValues((current) => ({ ...current, [field]: value })),
    submit: () => setSubmitted(true),
  };
}

function FormInvalidFieldDemo() {
  const t = labels[useDocLocale()];
  const { values, isMissing, change, submit } = useContactForm();

  return (
    <Box sx={{ width: "24rem", maxHeight: "20rem", overflowY: "auto", padding: "0.75rem" }}>
      <Form onSubmit={submit} submitLabel={t.submit}>
        {FIELDS.map((field) => (
          <Input
            key={field}
            label={t.fields[field]}
            value={values[field]}
            onChange={(value) => change(field, value)}
            error={isMissing(field) ? t.missing : null}
          />
        ))}
      </Form>
    </Box>
  );
}

export const demo: AnimationDemo = {
  number: 9,
  title: { fr: "Premier champ en erreur", en: "First invalid field" },
  ticket: 480,
  gesture: {
    fr: "Descendez jusqu'au bouton, validez à vide, puis remplissez le premier champ et validez encore.",
    en: "Scroll down to the button, submit while empty, then fill the first field and submit again.",
  },
  Component: FormInvalidFieldDemo,
};
