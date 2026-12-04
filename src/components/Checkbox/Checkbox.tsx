"use client";

import * as React from "react";
import CheckIcon from "@mui/icons-material/Check";
import { CheckboxProps as MuiCheckboxProps } from "@mui/material/Checkbox";
import { useFormControl } from "@mui/material/FormControl";
import { useThemeProps } from "@mui/material/styles";
import { mergeSlotProps, useForkRef } from "@mui/material/utils";
import { CheckboxIcon, CheckboxRoot } from "./Checkbox.styles";

export type CheckboxVariant = "tick" | "fill";

export interface CheckboxProps extends Omit<
  MuiCheckboxProps,
  "size" | "color" | "edge"
> {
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
      onChange,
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

    const handleChange = (
      event: React.ChangeEvent<HTMLInputElement>,
      checked: boolean
    ) => {
      event.target.indeterminate = indeterminate;
      if (onChange) {
        onChange(event, checked);
      }
    };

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
        disableRipple
        {...rest}
        onChange={handleChange}
        inputRef={handleInputRef}
        slotProps={{
          ...slotProps,
          input: mergeSlotProps(slotProps?.input ?? inputProps, {
            "aria-invalid": formControl?.error || undefined,
          }),
        }}
        ownerState={{ ...rest, variant }}
      />
    );
  }
);

Checkbox.displayName = "Checkbox";
