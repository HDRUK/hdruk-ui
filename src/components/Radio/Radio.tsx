"use client";

import * as React from "react";
import { RadioProps as MuiRadioProps } from "@mui/material/Radio";
import { useThemeProps } from "@mui/material/styles";
import { RadioIcon, RadioRoot } from "./Radio.styles";

export type RadioProps = MuiRadioProps;

export const Radio = React.forwardRef<HTMLButtonElement, RadioProps>(
  function Radio(inProps, ref) {
    const props = useThemeProps({ props: inProps, name: "HdrukRadio" });

    return (
      <RadioRoot
        ref={ref}
        icon={<RadioIcon ownerState={{ checked: false }} />}
        checkedIcon={<RadioIcon ownerState={{ checked: true }} />}
        {...props}
        ownerState={props}
      />
    );
  }
);

Radio.displayName = "Radio";
