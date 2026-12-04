import Typography from "@mui/material/Typography";

export interface StatCardVariationLabelProps {
  label: string;
}

export function StatCardVariationLabel({ label }: StatCardVariationLabelProps) {
  return (
    <Typography
      component="span"
      variant="caption"
      sx={{
        color: "text.secondary",
      }}
    >
      {label}
    </Typography>
  );
}
