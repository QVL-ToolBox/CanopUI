import { IconActionButton, SaveButton, Stack, Text } from "@canop/ui";
import { useDocLocale } from "../../../i18n/useDocLocale";
import type { AnimationDemo } from "./animationDemo";

const SAVING_MS = 1400;

const labels = {
  fr: { success: "Réussite", failure: "Échec", edit: "Modifier", add: "Ajouter" },
  en: { success: "Success", failure: "Failure", edit: "Edit", add: "Add" },
};

function saving(succeeds: boolean): Promise<void> {
  return new Promise((resolve, reject) => {
    window.setTimeout(() => (succeeds ? resolve() : reject(new Error("demo"))), SAVING_MS);
  });
}

function SaveRow({ succeeds }: { succeeds: boolean }) {
  const t = labels[useDocLocale()];
  return (
    <Stack alignItems="center" gap="sm">
      <Stack direction="row" alignItems="center" gap="sm">
        <IconActionButton icon="edit" variant="secondary" ariaLabel={t.edit} />
        <SaveButton onSave={() => saving(succeeds)} />
        <IconActionButton icon="plus" variant="secondary" ariaLabel={t.add} />
      </Stack>
      <Text variant="caption">{succeeds ? t.success : t.failure}</Text>
    </Stack>
  );
}

function SaveButtonDemo() {
  return (
    <>
      <SaveRow succeeds />
      <SaveRow succeeds={false} />
    </>
  );
}

export const demo: AnimationDemo = {
  number: 7,
  title: { fr: "Enregistrement confirmé", en: "Confirmed save" },
  ticket: 478,
  gesture: {
    fr: "Cliquez sur la disquette de chaque groupe et suivez le bouton jusqu'à son retour au repos.",
    en: "Click the save icon in each group and follow the button until it settles back.",
  },
  Component: SaveButtonDemo,
};
