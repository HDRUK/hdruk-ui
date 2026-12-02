import { styled } from "@mui/material/styles";
import MuiTab from "@mui/material/Tab";
import MuiTabs from "@mui/material/Tabs";
import type { TabProps } from "./Tab";
import type { TabsProps } from "./Tabs";
import type { TabsContextValue } from "./TabsContext";

export const TabsRoot = styled(MuiTabs, {
  name: "HdrukTabs",
  slot: "Root",
})<{ ownerState: TabsProps }>({});

export const TabRoot = styled(MuiTab, {
  name: "HdrukTab",
  slot: "Root",
})<{ ownerState: TabProps & TabsContextValue }>({});
