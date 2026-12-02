import * as React from "react";
import type { TabsProps } from "./Tabs";

export interface TabsContextValue {
  orientation: NonNullable<TabsProps["orientation"]>;
  length: NonNullable<TabsProps["length"]>;
  indicatorPlacement: NonNullable<TabsProps["indicatorPlacement"]>;
}

export const TabsContext = React.createContext<TabsContextValue | null>(null);
