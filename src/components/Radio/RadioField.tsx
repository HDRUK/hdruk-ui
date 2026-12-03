"use client";

import * as React from "react";
import { FormControlProps } from "@mui/material/FormControl";
import { RadioGroupProps } from "@mui/material/RadioGroup";
import { useThemeProps } from "@mui/material/styles";
import {
  RadioFieldGroup,
  RadioFieldHelperText,
  RadioFieldLabel,
  RadioFieldRoot,
} from "./Radio.styles";

export interface RadioFieldProps
  extends
    Omit<
      FormControlProps<"fieldset">,
      "children" | "onChange" | "defaultValue"
    >,
    Pick<
      RadioGroupProps,
      "name" | "value" | "defaultValue" | "onChange" | "row" | "children"
    > {
  label?: React.ReactNode;
  helperText?: React.ReactNode;
}

export const RadioField = React.forwardRef<
  HTMLFieldSetElement,
  RadioFieldProps
>(function RadioField(inProps, ref) {
  const props = useThemeProps({ props: inProps, name: "HdrukRadioField" });
  const {
    label,
    helperText,
    name,
    value,
    defaultValue,
    onChange,
    row,
    children,
    id: idProp,
    error,
    required,
    ...rest
  } = props;
  const generatedId = React.useId();
  const id = idProp ?? generatedId;
  const helperTextId = helperText ? `${id}-helper-text` : undefined;

  return (
    <RadioFieldRoot
      ref={ref}
      component="fieldset"
      id={idProp}
      aria-describedby={helperTextId}
      aria-disabled={rest.disabled || undefined}
      error={error}
      required={required}
      {...rest}>
      {label ? (
        <RadioFieldLabel component="legend">{label}</RadioFieldLabel>
      ) : null}
      <RadioFieldGroup
        name={name}
        value={value}
        defaultValue={defaultValue}
        onChange={onChange}
        row={row}
        aria-invalid={error || undefined}
        aria-required={required || undefined}>
        {children}
      </RadioFieldGroup>
      {helperText ? (
        <RadioFieldHelperText id={helperTextId}>
          {helperText}
        </RadioFieldHelperText>
      ) : null}
    </RadioFieldRoot>
  );
});

RadioField.displayName = "RadioField";
