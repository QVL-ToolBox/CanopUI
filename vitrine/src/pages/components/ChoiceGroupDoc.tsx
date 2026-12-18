import { DemoCard } from "../../kit/DemoCard";
import { DocPage } from "../../kit/DocPage";
import { DocSection } from "../../kit/DocSection";
import { PropsTable, type PropRow } from "../../kit/PropsTable";
import { useDocLocale } from "../../i18n/useDocLocale";
import { MultipleGroupDemo, SingleGroupDemo, TrueFalseDemo } from "./choiceGroup/ChoiceGroupDemos";

const importCode = `import { Choice, ChoiceGroup } from "@canop/ui";`;

const singleCode = `<ChoiceGroup ariaLabel={question.prompt}>
  {question.options.map((option) => (
    <Choice key={option.id} state={etatDe(option)} disabled={answered} onClick={() => answer(option.id)}>
      {option.label}
    </Choice>
  ))}
</ChoiceGroup>`;

const multipleCode = `<ChoiceGroup multiple ariaLabel={question.prompt}>
  {question.options.map((option) => (
    <Choice key={option.id} state={etatDe(option)} disabled={graded} onClick={() => toggle(option.id)}>
      {option.label}
    </Choice>
  ))}
</ChoiceGroup>
<Button disabled={checked.size === 0} onClick={grade}>Valider</Button>`;

const trueFalseCode = `<ChoiceGroup ariaLabel={question.prompt} orientation={{ xs: "vertical", sm: "horizontal" }}>
  <Choice onClick={() => answer(true)}>Vrai</Choice>
  <Choice onClick={() => answer(false)}>Faux</Choice>
</ChoiceGroup>`;

const fr = {
  intro:
    "Le conteneur d'un ensemble de réponses Choice. Il nomme le groupe pour les lecteurs d'écran et ajoute un raccourci clavier : chaque réponse reste atteignable par Tab, comme hors groupe, et les flèches, Début et Fin passent en plus d'une réponse à l'autre, en sautant celles qui sont désactivées. Espace et Entrée répondent, comme sur une réponse seule.",
  sections: {
    single: "Une seule réponse",
    multiple: "Plusieurs réponses",
    layout: "Disposition",
    api: "API",
  },
  single: {
    title: "Au clavier, d'une réponse à l'autre",
    description:
      "Le groupe est un role group et non un radiogroup : une réponse seule reste un bouton, qui répond dès qu'on l'active, et non un bouton radio qu'on coche avant de confirmer. Les pratiques ARIA ne prévoient un arrêt de tabulation unique que pour les widgets composites (radiogroup, toolbar, listbox) : ici, Tab passe donc par chaque réponse. Quand le focus est sur une réponse, les flèches dans les deux axes le déplacent sans répondre, Début et Fin vont aux extrémités, et la boucle reprend au début après la dernière ; ailleurs dans le groupe, les touches restent à l'élément qui a le focus. Le groupe ne lit jamais la balise des réponses : chacune s'enregistre auprès de lui, et l'ordre de passage est celui du document.",
    prompt: "Quel département porte le numéro 29 ?",
    again: "Recommencer",
  },
  multiple: {
    title: "Cocher, puis valider",
    description:
      "Avec multiple, le groupe passe toutes ses réponses en cases à cocher, sans répéter multiple sur chacune. Le clavier est le même : les flèches déplacent le focus, Espace coche ou décoche. La validation reste un bouton à part, sous le groupe, qui ne s'active qu'une fois une case cochée.",
    prompt: "Lesquels de ces départements sont bretons ?",
    validate: "Valider",
    again: "Recommencer",
  },
  layout: {
    title: "Vrai ou faux, côte à côte",
    description:
      "orientation accepte une valeur par point de rupture : les deux réponses s'empilent sur mobile et se placent côte à côte dès sm. Toutes les flèches fonctionnent dans les deux dispositions, pour qu'un changement de largeur ne change pas les touches.",
    prompt: "Un feu orange fixe impose l'arrêt, sauf si l'arrêt est dangereux.",
    yes: "Vrai",
    no: "Faux",
    again: "Recommencer",
  },
  props: {
    children: "Les réponses Choice du groupe, à n'importe quelle profondeur.",
    ariaLabel: "Nom accessible du groupe, en général l'énoncé de la question.",
    ariaLabelledBy: "Identifiant de l'élément qui nomme le groupe, à la place de ariaLabel.",
    multiple:
      "Passe toutes les réponses en cases à cocher. Une réponse peut encore fixer multiple elle-même.",
    orientation: "Disposition des réponses, fixe ou par point de rupture.",
    gap: "Espacement entre les réponses, pris dans l'échelle d'espacement.",
  },
};

const en: typeof fr = {
  intro:
    "The container of a set of Choice answers. It names the group for screen readers and adds a keyboard shortcut: every answer stays reachable with Tab, as outside a group, and the arrows, Home and End also move from one answer to the next, skipping disabled ones. Space and Enter answer, as on a lone answer.",
  sections: {
    single: "A single answer",
    multiple: "Several answers",
    layout: "Layout",
    api: "API",
  },
  single: {
    title: "From one answer to the next, on the keyboard",
    description:
      "The group is a role group, not a radiogroup: a lone answer stays a button that answers as soon as it is activated, not a radio button ticked before confirming. ARIA practices reserve a single tab stop for composite widgets (radiogroup, toolbar, listbox): here, Tab therefore goes through every answer. When the focus is on an answer, arrows on both axes move it without answering, Home and End reach the ends, and the loop starts over after the last one; elsewhere in the group, keys are left to the focused element. The group never reads the answers' markup: each one registers with it, and the order is the document's.",
    prompt: "Which department is number 29?",
    again: "Start over",
  },
  multiple: {
    title: "Tick, then check",
    description:
      "With multiple, the group turns all its answers into checkboxes, without repeating multiple on each. The keyboard is the same: arrows move the focus, Space ticks or unticks. Checking stays a separate button under the group, enabled once a box is ticked.",
    prompt: "Which of these departments are in Brittany?",
    validate: "Check",
    again: "Start over",
  },
  layout: {
    title: "True or false, side by side",
    description:
      "orientation takes a value per breakpoint: both answers stack on mobile and sit side by side from sm. Every arrow works in both layouts, so a change of width never changes the keys.",
    prompt: "A steady amber light means stop, unless stopping is dangerous.",
    yes: "True",
    no: "False",
    again: "Start over",
  },
  props: {
    children: "The group's Choice answers, at any depth.",
    ariaLabel: "Accessible name of the group, usually the question prompt.",
    ariaLabelledBy: "Id of the element naming the group, instead of ariaLabel.",
    multiple: "Turns every answer into a checkbox. An answer can still set multiple itself.",
    orientation: "Layout of the answers, fixed or per breakpoint.",
    gap: "Spacing between answers, taken from the spacing scale.",
  },
};

const texts = { fr, en };

export default function ChoiceGroupDoc() {
  const t = texts[useDocLocale()];

  const rows: PropRow[] = [
    { name: "children", type: "ReactNode", required: true, description: t.props.children },
    { name: "ariaLabel", type: "string", description: t.props.ariaLabel },
    { name: "ariaLabelledBy", type: "string", description: t.props.ariaLabelledBy },
    { name: "multiple", type: "boolean", defaultValue: "false", description: t.props.multiple },
    {
      name: "orientation",
      type: 'CanopResponsiveValue<"vertical" | "horizontal">',
      defaultValue: '"vertical"',
      description: t.props.orientation,
    },
    { name: "gap", type: "CanopStackGap", defaultValue: '"sm"', description: t.props.gap },
  ];

  return (
    <DocPage title="ChoiceGroup" intro={t.intro} importCode={importCode}>
      <DocSection title={t.sections.single}>
        <DemoCard
          title={t.single.title}
          description={t.single.description}
          code={singleCode}
          align="stretch"
        >
          <SingleGroupDemo labels={t.single} />
        </DemoCard>
      </DocSection>

      <DocSection title={t.sections.multiple}>
        <DemoCard
          title={t.multiple.title}
          description={t.multiple.description}
          code={multipleCode}
          align="stretch"
        >
          <MultipleGroupDemo labels={t.multiple} />
        </DemoCard>
      </DocSection>

      <DocSection title={t.sections.layout}>
        <DemoCard
          title={t.layout.title}
          description={t.layout.description}
          code={trueFalseCode}
          align="stretch"
        >
          <TrueFalseDemo labels={t.layout} />
        </DemoCard>
      </DocSection>

      <DocSection title={t.sections.api}>
        <PropsTable title="<ChoiceGroup />" rows={rows} />
      </DocSection>
    </DocPage>
  );
}
