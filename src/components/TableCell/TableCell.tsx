"use client";

import * as React from "react";
import { useThemeProps } from "@mui/material/styles";
import { TableCellProps as MuiTableCellProps } from "@mui/material/TableCell";
import Tooltip from "@mui/material/Tooltip";
import { TableCellDescription, TableCellRoot } from "./TableCell.styles";

export interface TableCellProps extends MuiTableCellProps {
  /** Tints the cell. Colour only: the cell's content must say what is wrong. */
  error?: boolean;
  /** Fades the cell's text. Controls inside it are disabled by the consumer. */
  disabled?: boolean;
  /** Shown in a tooltip on the cell's label, which becomes focusable. For text labels, not controls. */
  description?: string;
}

export const TableCell = React.forwardRef<HTMLTableCellElement, TableCellProps>(
  function TableCell(inProps, ref) {
    const props = useThemeProps({ props: inProps, name: "HdrukTableCell" });
    const {
      error = false,
      disabled = false,
      description,
      className,
      children,
      ...rest
    } = props;

    return (
      <TableCellRoot
        ref={ref}
        {...rest}
        ownerState={{ ...rest, error, disabled }}
        className={[className, error && "Mui-error", disabled && "Mui-disabled"]
          .filter(Boolean)
          .join(" ")}>
        {description ? (
          <Tooltip title={description} describeChild>
            <TableCellDescription tabIndex={0}>{children}</TableCellDescription>
          </Tooltip>
        ) : (
          children
        )}
      </TableCellRoot>
    );
  }
);

TableCell.displayName = "TableCell";
