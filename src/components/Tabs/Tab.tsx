"use client";

import * as React from "react";
import { useThemeProps } from "@mui/material/styles";
import MuiTab, { TabProps as MuiTabProps } from "@mui/material/Tab";
import { TabRoot } from "./Tabs.styles";
import { TabsContext } from "./TabsContext";

export type TabProps = MuiTabProps;

export const Tab = React.forwardRef<HTMLDivElement, TabProps>(
  function Tab(inProps, ref) {
    const props = useThemeProps({ props: inProps, name: "HdrukTab" });
    const context = React.useContext(TabsContext);

    return (
      <TabRoot
        ref={ref}
        {...props}
        ownerState={{
          ...props,
          orientation: context?.orientation ?? "horizontal",
          length: context?.length ?? "wide",
          indicatorPlacement: context?.indicatorPlacement ?? "right",
        }}
      />
    );
  }
) as typeof MuiTab;

(Tab as { displayName?: string }).displayName = "Tab";
