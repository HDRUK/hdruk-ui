import MenuList from "@mui/material/MenuList";
import { styled } from "@mui/material/styles";
import TextField from "@mui/material/TextField";

export interface DropdownOwnerState {
  labelPlacement: "top" | "start";
}

export const DropdownRoot = styled(TextField, {
  name: "HdrukDropdown",
  slot: "Root",
})<{ ownerState: DropdownOwnerState }>(({ theme }) => ({
  variants: [
    {
      props: { labelPlacement: "start" },
      style: {
        flexDirection: "row",
        alignItems: "center",
        gap: theme.spacing(1),
        "& .MuiInputLabel-root": { marginBottom: 0, flexShrink: 0 },
        "& .MuiInputBase-root": { flexGrow: 1 },
      },
    },
  ],
}));

export const DropdownPlaceholder = styled("span", {
  name: "HdrukDropdown",
  slot: "Placeholder",
})(({ theme }) => ({
  color: theme.palette.text.secondary,
}));

export const DropdownList = styled(MenuList, {
  name: "HdrukDropdown",
  slot: "List",
})(({ theme }) => ({
  outline: 0,
  "& .MuiMenuItem-root": {
    ...theme.typography.body2,
    color: theme.palette.text.secondaryDefault,
    minHeight: theme.spacing(5),
    paddingTop: theme.spacing(1),
    paddingBottom: theme.spacing(1),
    paddingLeft: theme.spacing(1.5),
    paddingRight: theme.spacing(1.5),
  },
}));
