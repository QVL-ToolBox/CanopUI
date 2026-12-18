import Stack from "@mui/material/Stack";
import { PageHeaderInfoPill } from "./PageHeaderInfoPill";
import { pageHeaderInfoKey, type CanopPageHeaderInfo } from "./pageHeaderInfo";

export interface PageHeaderInfoListProps {
  info: CanopPageHeaderInfo[];
}

export function PageHeaderInfoList({ info }: PageHeaderInfoListProps) {
  return (
    <Stack
      component="ul"
      direction="row"
      spacing={1}
      useFlexGap
      sx={{ alignItems: "center", margin: 0, padding: 0, listStyle: "none", minWidth: 0 }}
    >
      {info.map((entry) => (
        <PageHeaderInfoPill key={pageHeaderInfoKey(entry)} info={entry} />
      ))}
    </Stack>
  );
}
