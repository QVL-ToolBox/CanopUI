import Box from "@mui/material/Box";
import { Text } from "../Text";
import { leaderboardYouTagSx } from "./leaderboardRowSx";

interface LeaderboardYouTagProps {
  label: string;
}

export function LeaderboardYouTag({ label }: LeaderboardYouTagProps) {
  return (
    <Box component="span" sx={leaderboardYouTagSx}>
      <Text variant="overline" color="var(--canop-palette-primary-contrastText)">
        {label}
      </Text>
    </Box>
  );
}
