"use client";

import * as React from "react";
import { useThemeProps } from "@mui/material/styles";
import { TabsProps as MuiTabsProps } from "@mui/material/Tabs";
import { TabsRoot } from "./Tabs.styles";
import { TabsContext } from "./TabsContext";

export interface TabsProps extends MuiTabsProps {
  /** `wide` keeps every tab at a minimum width; `narrow` tabs hug their label. */
  length?: "wide" | "narrow";
  /** Which side of a vertical tab the selected bar sits on. */
  indicatorPlacement?: "left" | "right";
}

export const Tabs = React.forwardRef<HTMLDivElement, TabsProps>(
  function Tabs(inProps, ref) {
    const props = useThemeProps({ props: inProps, name: "HdrukTabs" });
    const {
      length = "wide",
      orientation = "horizontal",
      indicatorPlacement = "right",
      ...rest
    } = props;

    const context = React.useMemo(
      () => ({ length, orientation, indicatorPlacement }),
      [length, orientation, indicatorPlacement]
    );

    return (
      <TabsContext.Provider value={context}>
        <TabsRoot
          ref={ref}
          {...rest}
          orientation={orientation}
          ownerState={{ ...rest, length, orientation, indicatorPlacement }}
        />
      </TabsContext.Provider>
    );
  }
);

Tabs.displayName = "Tabs";
