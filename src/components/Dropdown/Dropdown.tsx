"use client";

import * as React from "react";
import MenuItem from "@mui/material/MenuItem";
import { useThemeProps } from "@mui/material/styles";
import { isEmpty } from "../../utils/value";
import {
  DropdownList,
  DropdownPlaceholder,
  DropdownRoot,
} from "./Dropdown.styles";
import type { OutlinedTextFieldProps } from "@mui/material/TextField";

export interface DropdownOption {
  label: React.ReactNode;
  value: string | number;
  disabled?: boolean;
}

export interface DropdownProps extends Omit<
  OutlinedTextFieldProps,
  | "select"
  | "multiline"
  | "rows"
  | "minRows"
  | "maxRows"
  | "type"
  | "variant"
  | "placeholder"
> {
  placeholder?: string;
  labelPlacement?: "top" | "start";
  options?: DropdownOption[];
}

const labelFor = (children: React.ReactNode, value: unknown) => {
  const option = React.Children.toArray(children).find(
    (
      child
    ): child is React.ReactElement<{
      value?: unknown;
      children?: React.ReactNode;
    }> =>
      React.isValidElement(child) &&
      (child.props as { value?: unknown }).value === value
  );

  return option ? option.props.children : String(value);
};

export const Dropdown = React.forwardRef<HTMLDivElement, DropdownProps>(
  function Dropdown(inProps, ref) {
    const {
      placeholder = "Please select",
      labelPlacement = "top",
      options,
      slotProps,
      children,
      ...rest
    } = useThemeProps({ props: inProps, name: "HdrukDropdown" });

    const items = options
      ? options.map(option => (
          <MenuItem
            key={option.value}
            value={option.value}
            disabled={option.disabled}>
            {option.label}
          </MenuItem>
        ))
      : children;

    const selectSlot =
      slotProps && typeof slotProps.select === "object" ? slotProps.select : {};
    const callerRenderValue = selectSlot.renderValue;
    const menuProps = selectSlot.MenuProps || {};

    const renderValue = (value: unknown) => {
      if (isEmpty(value)) {
        return <DropdownPlaceholder>{placeholder}</DropdownPlaceholder>;
      }

      if (callerRenderValue) {
        return callerRenderValue(value);
      }

      return Array.isArray(value)
        ? value.map(item => labelFor(items, item)).join(", ")
        : labelFor(items, value);
    };

    return (
      <DropdownRoot
        ref={ref}
        {...rest}
        select
        variant="outlined"
        ownerState={{ labelPlacement }}
        slotProps={{
          ...slotProps,
          select: {
            ...selectSlot,
            displayEmpty: true,
            renderValue,
            MenuProps: {
              ...menuProps,
              slots: { list: DropdownList, ...menuProps.slots },
            },
          },
        }}>
        {items}
      </DropdownRoot>
    );
  }
);
