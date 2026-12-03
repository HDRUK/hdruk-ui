import MuiCheckbox from "@mui/material/Checkbox";
import { formControlLabelClasses } from "@mui/material/FormControlLabel";
import { styled } from "@mui/material/styles";
import { focusRing, tokens } from "../../theme";
import type { CheckboxProps, CheckboxVariant } from "./Checkbox";

export interface CheckboxIconOwnerState {
  variant: CheckboxVariant;
  checked: boolean;
  indeterminate: boolean;
}

export const CheckboxRoot = styled(MuiCheckbox, {
  name: "HdrukCheckbox",
  slot: "Root",
})<{ ownerState: CheckboxProps & { variant: CheckboxVariant } }>({});

// MUI's Checkbox clones its icons with a `fontSize` prop.
export const CheckboxIcon = styled("span", {
  name: "HdrukCheckbox",
  slot: "Icon",
  shouldForwardProp: prop => prop !== "ownerState" && prop !== "fontSize",
})<{ ownerState: CheckboxIconOwnerState }>(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  boxSizing: "border-box",
  width: tokens.iconSize.medium,
  height: tokens.iconSize.medium,
  fontSize: theme.typography.pxToRem(tokens.iconSize.small),
  border: `${tokens.stroke.medium}px solid ${theme.palette.status.faded}`,
  borderRadius: tokens.radius.none,
  backgroundColor: theme.palette.background.paper,
  color: theme.palette.status.selected,
  // `*` stops Emotion attaching the pseudo-class to the box itself, and
  // :where keeps the row's hover at the box's own weight, so the checked
  // and disabled fills below still win.
  "@media (hover: hover)": {
    [`*:hover > &, *:where(.${formControlLabelClasses.root}):hover &`]: {
      backgroundColor: theme.palette.status.hovered,
    },
  },
  ".Mui-disabled > &": {
    backgroundColor: theme.palette.status.disabled,
    color: theme.palette.status.faded,
  },
  ".Mui-focusVisible > &": {
    ...focusRing(theme),
    backgroundColor: theme.palette.status.hovered,
  },
  variants: [
    {
      props: { checked: true, variant: "tick" },
      style: {
        ".Mui-checked > &": {
          backgroundColor: theme.palette.status.selected,
          color: theme.palette.background.paper,
        },
        ".Mui-disabled > &": {
          backgroundColor: theme.palette.status.disabled,
          color: theme.palette.status.faded,
        },
      },
    },
    {
      props: { checked: true, variant: "fill" },
      style: {
        "&::after": {
          content: '""',
          width: theme.spacing(1.5),
          height: theme.spacing(1.5),
          backgroundColor: "currentColor",
        },
      },
    },
    {
      props: { indeterminate: true },
      style: {
        "&::after": {
          content: '""',
          width: theme.spacing(1.5),
          height: tokens.stroke.extraThick,
          backgroundColor: "currentColor",
        },
      },
    },
  ],
}));
