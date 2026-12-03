"use client";

import * as React from "react";
import { FormControlProps } from "@mui/material/FormControl";
import { FormGroupProps } from "@mui/material/FormGroup";
import { useThemeProps } from "@mui/material/styles";
import {
  CheckboxFieldGroup,
  CheckboxFieldHelperText,
  CheckboxFieldLabel,
  CheckboxFieldRoot,
} from "./Checkbox.styles";

export interface CheckboxFieldProps
  extends
    Omit<FormControlProps<"fieldset">, "children">,
    Pick<FormGroupProps, "row" | "children"> {
  label?: React.ReactNode;
  helperText?: React.ReactNode;
}

export const CheckboxField = React.forwardRef<
  HTMLFieldSetElement,
  CheckboxFieldProps
>(function CheckboxField(inProps, ref) {
  const props = useThemeProps({ props: inProps, name: "HdrukCheckboxField" });
  const { label, helperText, row, children, id: idProp, ...rest } = props;
  const generatedId = React.useId();
  const id = idProp ?? generatedId;
  const helperTextId = helperText ? `${id}-helper-text` : undefined;

  return (
    <CheckboxFieldRoot
      ref={ref}
      component="fieldset"
      id={idProp}
      aria-describedby={helperTextId}
      aria-disabled={rest.disabled || undefined}
      {...rest}>
      {label ? (
        <CheckboxFieldLabel component="legend">{label}</CheckboxFieldLabel>
      ) : null}
      <CheckboxFieldGroup row={row}>{children}</CheckboxFieldGroup>
      {helperText ? (
        <CheckboxFieldHelperText id={helperTextId}>
          {helperText}
        </CheckboxFieldHelperText>
      ) : null}
    </CheckboxFieldRoot>
  );
});

CheckboxField.displayName = "CheckboxField";
