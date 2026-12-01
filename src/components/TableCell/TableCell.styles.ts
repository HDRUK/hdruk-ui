import { styled } from "@mui/material/styles";
import MuiTableCell from "@mui/material/TableCell";
import { focusRing } from "../../theme";
import type { TableCellProps } from "./TableCell";

export const TableCellRoot = styled(MuiTableCell, {
  name: "HdrukTableCell",
  slot: "Root",
})<{ ownerState: TableCellProps }>({});

export const TableCellDescription = styled("span", {
  name: "HdrukTableCell",
  slot: "Description",
})(({ theme }) => ({
  textDecorationLine: "underline",
  textDecorationStyle: "dotted",
  textUnderlineOffset: theme.spacing(0.5),
  "&:focus-visible": focusRing(theme),
}));
