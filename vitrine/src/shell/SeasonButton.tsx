import { IconActionButton } from "@canop/ui";
import { useSeasonToggle } from "./useSeasonToggle";

export function SeasonButton() {
  const { active, icon, label, toggle } = useSeasonToggle();

  return (
    <IconActionButton
      icon={icon}
      variant={active ? "accent" : "secondary"}
      ariaLabel={label}
      tooltip
      onClick={toggle}
    />
  );
}
