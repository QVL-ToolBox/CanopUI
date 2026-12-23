import Box from "@mui/material/Box";
import MenuItem from "@mui/material/MenuItem";
import MuiSelect from "@mui/material/Select";
import Typography from "@mui/material/Typography";
import { Icon } from "../Icon";
import { FieldLabel } from "../_shared/FieldLabel";
import { useFieldLabelling } from "../_shared/useFieldLabelling";
import type { CanopSelectOption } from "../Select";
import { MultiSelectChips } from "./MultiSelectChips";

export type CanopMultiSelectOption = CanopSelectOption;

export interface CanopMultiSelectProps {
  options: CanopMultiSelectOption[];
  value: string[];
  onChange: (value: string[]) => void;
  label?: string;
  ariaLabel?: string;
  placeholder?: string;
}

export function MultiSelect({
  options,
  value,
  onChange,
  label,
  ariaLabel,
  placeholder,
}: CanopMultiSelectProps) {
  const { labelId, labelledBy, accessibleName } = useFieldLabelling({ label, ariaLabel });
  const available = options.filter((option) => !value.includes(option.value));

  const add = (next: string) => {
    if (next && !value.includes(next)) onChange([...value, next]);
  };
  const remove = (target: string) => onChange(value.filter((item) => item !== target));

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: "0.5rem",
      }}
    >
      <FieldLabel id={labelId} label={label} />

      <MultiSelectChips options={options} value={value} onRemove={remove} />

      <MuiSelect
        size="small"
        value=""
        displayEmpty
        labelId={labelledBy}
        inputProps={{ "aria-label": accessibleName }}
        onChange={(event) => add(event.target.value as string)}
        renderValue={() => (
          <Typography
            component="span"
            sx={{
              color: "text.secondary",
            }}
          >
            {placeholder ?? ""}
          </Typography>
        )}
      >
        {available.length === 0 ? (
          <MenuItem value="" disabled>
            {placeholder ?? ""}
          </MenuItem>
        ) : (
          available.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  width: "100%",
                  gap: "0.5rem",
                }}
              >
                <Box
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    minWidth: 0,
                  }}
                >
                  {option.icon}
                  <span>{option.label ?? option.value}</span>
                </Box>
                <Icon name="plus" size="xs" />
              </Box>
            </MenuItem>
          ))
        )}
      </MuiSelect>
    </Box>
  );
}
