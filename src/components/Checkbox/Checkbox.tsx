"use client";

import * as React from "react";
import CheckIcon from "@mui/icons-material/Check";
import { CheckboxProps as MuiCheckboxProps } from "@mui/material/Checkbox";
import { useFormControl } from "@mui/material/FormControl";
import { useThemeProps } from "@mui/material/styles";
import { useForkRef } from "@mui/material/utils";
import { CheckboxIcon, CheckboxRoot } from "./Checkbox.styles";

export type CheckboxVariant = "tick" | "fill";

export interface CheckboxProps extends MuiCheckboxProps {
  /** How a checked box is marked: a tick on a filled box, or a filled square. */
  variant?: CheckboxVariant;
}

export const Checkbox = React.forwardRef<HTMLButtonElement, CheckboxProps>(
  function Checkbox(inProps, ref) {
    const props = useThemeProps({ props: inProps, name: "HdrukCheckbox" });
    const {
      variant = "tick",
      slotProps,
      inputProps,
      inputRef,
      ...rest
    } = props;
    const { indeterminate = false } = rest;
    const formControl = useFormControl();

    const syncIndeterminate = React.useCallback(
      (input: HTMLInputElement | null) => {
        if (input) {
          input.indeterminate = indeterminate;
        }
      },
      [indeterminate]
    );
    const handleInputRef = useForkRef(inputRef, syncIndeterminate);

    const inputSlot = slotProps?.input;

    return (
      <CheckboxRoot
        ref={ref}
        icon={
          <CheckboxIcon
            ownerState={{ variant, checked: false, indeterminate: false }}
          />
        }
        checkedIcon={
          <CheckboxIcon
            ownerState={{ variant, checked: true, indeterminate: false }}>
            {variant === "tick" ? <CheckIcon fontSize="inherit" /> : null}
          </CheckboxIcon>
        }
        indeterminateIcon={
          <CheckboxIcon
            ownerState={{ variant, checked: false, indeterminate: true }}
          />
        }
        {...rest}
        inputRef={handleInputRef}
        slotProps={
          typeof inputSlot === "function"
            ? slotProps
            : {
                ...slotProps,
                input: {
                  "aria-invalid": formControl?.error || undefined,
                  ...inputProps,
                  ...inputSlot,
                },
              }
        }
        ownerState={{ ...rest, variant }}
      />
    );
  }
);

Checkbox.displayName = "Checkbox";
