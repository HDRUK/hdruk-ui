"use client";

import * as React from "react";
import { useFormControl } from "@mui/material/FormControl";
import { RadioProps as MuiRadioProps } from "@mui/material/Radio";
import { useThemeProps } from "@mui/material/styles";
import { mergeSlotProps } from "@mui/material/utils";
import { RadioIcon, RadioRoot } from "./Radio.styles";

export type RadioProps = Omit<MuiRadioProps, "size" | "color" | "edge">;

export const Radio = React.forwardRef<HTMLButtonElement, RadioProps>(
  function Radio(inProps, ref) {
    const props = useThemeProps({ props: inProps, name: "HdrukRadio" });
    const { slotProps, inputProps, ...rest } = props;
    const formControl = useFormControl();

    return (
      <RadioRoot
        ref={ref}
        icon={<RadioIcon ownerState={{ checked: false }} />}
        checkedIcon={<RadioIcon ownerState={{ checked: true }} />}
        {...rest}
        slotProps={{
          ...slotProps,
          input: mergeSlotProps(slotProps?.input ?? inputProps, {
            "aria-invalid": formControl?.error || undefined,
          }),
        }}
        ownerState={rest}
      />
    );
  }
);

Radio.displayName = "Radio";
