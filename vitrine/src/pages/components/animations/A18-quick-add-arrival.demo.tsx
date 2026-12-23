import Box from "@mui/material/Box";
import { useState } from "react";
import { CheckListItem, QuickAdd, QuickAddList, Stack } from "@canop/ui";
import { useDocLocale } from "../../../i18n/useDocLocale";
import type { AnimationDemo } from "./animationDemo";

interface Task {
  id: number;
  label: string;
  done: boolean;
}

const labels = {
  fr: { field: "Ajouter une tâche", tasks: ["Arroser les plantes", "Appeler le garage"] },
  en: { field: "Add a task", tasks: ["Water the plants", "Call the garage"] },
};

function QuickAddArrivalDemo() {
  const t = labels[useDocLocale()];
  const [tasks, setTasks] = useState<Task[]>(() =>
    t.tasks.map((label, id) => ({ id, label, done: false })),
  );

  const add = (label: string) =>
    setTasks((current) => [
      { id: Math.max(-1, ...current.map((task) => task.id)) + 1, label, done: false },
      ...current,
    ]);
  const toggle = (id: number, done: boolean) =>
    setTasks((current) => current.map((task) => (task.id === id ? { ...task, done } : task)));
  const remove = (id: number) => setTasks((current) => current.filter((task) => task.id !== id));

  return (
    <Box sx={{ width: "24rem" }}>
      <Stack gap="sm">
        <QuickAdd label={t.field} onAdd={add} />
        <QuickAddList>
          {tasks.map(({ id, label, done }) => (
            <CheckListItem
              key={id}
              label={label}
              checked={done}
              onCheckedChange={(checked) => toggle(id, checked)}
              onDelete={() => remove(id)}
            />
          ))}
        </QuickAddList>
      </Stack>
    </Box>
  );
}

export const demo: AnimationDemo = {
  number: 18,
  title: { fr: "Ajout qui glisse à sa place", en: "New item sliding into place" },
  ticket: 489,
  gesture: {
    fr: "Tapez un mot puis Entrée, et enchaînez plusieurs ajouts sans quitter le champ.",
    en: "Type a word then press Enter, and chain several additions without leaving the field.",
  },
  Component: QuickAddArrivalDemo,
};
