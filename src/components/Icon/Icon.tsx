import * as React from "react";
import { Icon as MuiIcon, IconProps as MuiIconProps } from "@mui/material";
import type { IconName } from "../../icons";

export type { IconName };

export interface IconProps extends Omit<MuiIconProps, "baseClassName"> {
  name: IconName;
  filled?: boolean;
}

export function Icon({ name, filled = false, className, ...props }: IconProps) {
  return (
    <MuiIcon
      baseClassName="material-symbols-rounded"
      className={
        filled ? `MuiIcon-filled ${className ?? ""}`.trim() : className
      }
      {...props}>
      {name}
    </MuiIcon>
  );
}

export default Icon;
