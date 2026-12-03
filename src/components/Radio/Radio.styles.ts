import { formControlLabelClasses } from "@mui/material/FormControlLabel";
import MuiRadio from "@mui/material/Radio";
import { styled } from "@mui/material/styles";
import { focusRing, tokens } from "../../theme";
import type { RadioProps } from "./Radio";

export interface RadioIconOwnerState {
  checked: boolean;
}

export const RadioRoot = styled(MuiRadio, {
  name: "HdrukRadio",
  slot: "Root",
})<{ ownerState: RadioProps }>({});

// MUI's Radio clones its icons with a `fontSize` prop.
export const RadioIcon = styled("span", {
  name: "HdrukRadio",
  slot: "Icon",
  shouldForwardProp: prop => prop !== "ownerState" && prop !== "fontSize",
})<{ ownerState: RadioIconOwnerState }>(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  boxSizing: "border-box",
  width: tokens.iconSize.medium,
  height: tokens.iconSize.medium,
  border: `${tokens.stroke.medium}px solid ${theme.palette.status.faded}`,
  borderRadius: "50%",
  backgroundColor: theme.palette.background.paper,
  color: theme.palette.status.selected,
  // `*` stops Emotion attaching the pseudo-class to the circle itself, and
  // :where keeps the row's hover at the circle's own weight, so the
  // disabled fill below still wins.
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
      props: { checked: true },
      style: {
        "&::after": {
          content: '""',
          width: theme.spacing(1.5),
          height: theme.spacing(1.5),
          borderRadius: "50%",
          backgroundColor: "currentColor",
        },
      },
    },
  ],
}));
