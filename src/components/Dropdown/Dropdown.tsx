"use client";

import * as React from "react";
import { useThemeProps } from "@mui/material/styles";
import {
  DropdownList,
  DropdownPlaceholder,
  DropdownRoot,
} from "./Dropdown.styles";
import type { OutlinedTextFieldProps } from "@mui/material/TextField";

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
}

const isEmpty = (value: unknown) =>
  value === undefined ||
  value === null ||
  value === "" ||
  (Array.isArray(value) && value.length === 0);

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
      slotProps,
      children,
      ...rest
    } = useThemeProps({ props: inProps, name: "HdrukDropdown" });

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
        ? value.map(item => labelFor(children, item)).join(", ")
        : labelFor(children, value);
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
        {children}
      </DropdownRoot>
    );
  }
);
