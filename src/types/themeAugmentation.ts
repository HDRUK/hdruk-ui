import type { BannerProps } from "@/components/Banner";
import type { ButtonProps } from "@/components/Button";
import type { CheckboxFieldProps, CheckboxProps } from "@/components/Checkbox";
import type { ChipProps } from "@/components/Chip";
import type { DateRangeCalendarProps } from "@/components/DateRangeCalendar";
import type { DateRangePickerProps } from "@/components/DateRangePicker";
import type { DropdownProps } from "@/components/Dropdown";
import type { IconButtonProps } from "@/components/IconButton";
import type { LeftNavProps } from "@/components/LeftNav";
import type { LoadingProps } from "@/components/Loading";
import type { MenuDropdownProps } from "@/components/MenuDropdown";
import type { MenuItemProps } from "@/components/MenuItem";
import type { RadioFieldProps, RadioProps } from "@/components/Radio";
import type { TableCellProps } from "@/components/TableCell";
import type { TabProps, TabsProps } from "@/components/Tabs";
import type {
  PaletteColorOptions,
  ComponentsOverrides,
  ComponentsVariants,
  TypographyStyle,
} from "@mui/material/styles";
import type { PickerComponents } from "@mui/x-date-pickers/themeAugmentation";

interface BrandPalette {
  primary: string;
  primaryHovered: string;
  accentPrimary: string;
  secondary: string;
  secondaryHovered: string;
  accentSecondary: string;
}

interface StatusPalette {
  default: string;
  grey: string;
  hovered: string;
  selected: string;
  faded: string;
  disabled: string;
  keyboardFocus: string;
  needsAction: string;
  needsActionHover: string;
  archived: string;
  archivedHovered: string;
  announcement: string;
}

declare module "@mui/material/styles" {
  interface Palette {
    brand: BrandPalette;
    status: StatusPalette;
    link: Palette["primary"];
  }
  interface PaletteOptions {
    brand?: Partial<BrandPalette>;
    status?: Partial<StatusPalette>;
    link?: PaletteColorOptions;
  }
  interface TypeBackground {
    secondary: string;
  }
  interface TypeText {
    secondaryDefault: string;
    error: string;
  }
}

declare module "@mui/material/styles" {
  interface TypographyVariants {
    bodySmall: TypographyStyle;
    bodyXxSmall: TypographyStyle;
    articleLead: TypographyStyle;
  }
  interface TypographyVariantsOptions {
    bodySmall?: TypographyStyle;
    bodyXxSmall?: TypographyStyle;
    articleLead?: TypographyStyle;
  }
}

// Custom variants have no entry in MUI's variantMapping, so Typography renders
// them as <span>; pass `component` where a block element is wanted.
declare module "@mui/material/Typography" {
  interface TypographyPropsVariantOverrides {
    bodySmall: true;
    bodyXxSmall: true;
    articleLead: true;
  }
}

declare module "@mui/material/styles" {
  interface ComponentsPropsList {
    HdrukButton: Partial<ButtonProps>;
    HdrukChip: Partial<ChipProps>;
    HdrukIconButton: Partial<IconButtonProps>;
    HdrukBanner: Partial<BannerProps>;
    HdrukLoading: Partial<LoadingProps>;
    HdrukMenuItem: Partial<MenuItemProps>;
    HdrukMenuDropdown: Partial<MenuDropdownProps>;
    HdrukLeftNav: Partial<LeftNavProps>;
    HdrukDateRangeCalendar: Partial<DateRangeCalendarProps>;
    HdrukDateRangePicker: Partial<DateRangePickerProps>;
    HdrukDropdown: Partial<DropdownProps>;
    HdrukTableCell: Partial<TableCellProps>;
    HdrukTabs: Partial<TabsProps>;
    HdrukTab: Partial<
      TabProps &
        Pick<TabsProps, "length" | "orientation" | "indicatorPlacement">
    >;
    HdrukCheckbox: Partial<CheckboxProps>;
    HdrukCheckboxField: Partial<CheckboxFieldProps>;
    HdrukRadio: Partial<RadioProps>;
    HdrukRadioField: Partial<RadioFieldProps>;
  }
  interface ComponentNameToClassKey {
    HdrukButton: "root";
    HdrukChip: "root";
    HdrukIconButton: "root";
    HdrukBanner:
      | "root"
      | "content"
      | "tag"
      | "title"
      | "message"
      | "actions"
      | "action"
      | "suppress"
      | "checkbox"
      | "checkboxIcon"
      | "closeButton";
    HdrukLoading: "root" | "progress" | "label";
    HdrukMenuItem: "root" | "icon" | "label" | "endIcon";
    HdrukMenuDropdown: "root" | "trigger" | "list";
    HdrukLeftNav:
      "root" | "header" | "heading" | "toggle" | "mobileToggle" | "list";
    HdrukDateRangeCalendar:
      | "root"
      | "months"
      | "month"
      | "dayCell"
      | "day"
      | "summary"
      | "summaryRange"
      | "summaryCount"
      | "announcement";
    HdrukDateRangePicker:
      | "root"
      | "field"
      | "fieldItem"
      | "label"
      | "hiddenLabel"
      | "input"
      | "dateField"
      | "popover"
      | "dialog"
      | "content"
      | "toolbar"
      | "toolbarTitle"
      | "toolbarHeading"
      | "shortcuts"
      | "shortcut"
      | "footer";
    HdrukDropdown: "root" | "placeholder" | "list";
    HdrukTableCell: "root" | "description";
    HdrukTabs: "root";
    HdrukTab: "root";
    HdrukCheckbox: "root" | "icon";
    HdrukCheckboxField: "root" | "label" | "group" | "helperText";
    HdrukRadio: "root" | "icon";
    HdrukRadioField: "root" | "label" | "group" | "helperText";
  }
  interface Components<Theme = unknown> extends PickerComponents<Theme> {
    HdrukButton?: {
      defaultProps?: ComponentsPropsList["HdrukButton"];
      styleOverrides?: ComponentsOverrides<Theme>["HdrukButton"];
      variants?: ComponentsVariants<Theme>["HdrukButton"];
    };
    HdrukChip?: {
      defaultProps?: ComponentsPropsList["HdrukChip"];
      styleOverrides?: ComponentsOverrides<Theme>["HdrukChip"];
      variants?: ComponentsVariants<Theme>["HdrukChip"];
    };
    HdrukIconButton?: {
      defaultProps?: ComponentsPropsList["HdrukIconButton"];
      styleOverrides?: ComponentsOverrides<Theme>["HdrukIconButton"];
      variants?: ComponentsVariants<Theme>["HdrukIconButton"];
    };
    HdrukBanner?: {
      defaultProps?: ComponentsPropsList["HdrukBanner"];
      styleOverrides?: ComponentsOverrides<Theme>["HdrukBanner"];
      variants?: ComponentsVariants<Theme>["HdrukBanner"];
    };
    HdrukLoading?: {
      defaultProps?: ComponentsPropsList["HdrukLoading"];
      styleOverrides?: ComponentsOverrides<Theme>["HdrukLoading"];
      variants?: ComponentsVariants<Theme>["HdrukLoading"];
    };
    HdrukMenuItem?: {
      defaultProps?: ComponentsPropsList["HdrukMenuItem"];
      styleOverrides?: ComponentsOverrides<Theme>["HdrukMenuItem"];
      variants?: ComponentsVariants<Theme>["HdrukMenuItem"];
    };
    HdrukMenuDropdown?: {
      defaultProps?: ComponentsPropsList["HdrukMenuDropdown"];
      styleOverrides?: ComponentsOverrides<Theme>["HdrukMenuDropdown"];
      variants?: ComponentsVariants<Theme>["HdrukMenuDropdown"];
    };
    HdrukLeftNav?: {
      defaultProps?: ComponentsPropsList["HdrukLeftNav"];
      styleOverrides?: ComponentsOverrides<Theme>["HdrukLeftNav"];
      variants?: ComponentsVariants<Theme>["HdrukLeftNav"];
    };
    HdrukDateRangeCalendar?: {
      defaultProps?: ComponentsPropsList["HdrukDateRangeCalendar"];
      styleOverrides?: ComponentsOverrides<Theme>["HdrukDateRangeCalendar"];
      variants?: ComponentsVariants<Theme>["HdrukDateRangeCalendar"];
    };
    HdrukDateRangePicker?: {
      defaultProps?: ComponentsPropsList["HdrukDateRangePicker"];
      styleOverrides?: ComponentsOverrides<Theme>["HdrukDateRangePicker"];
      variants?: ComponentsVariants<Theme>["HdrukDateRangePicker"];
    };
    HdrukDropdown?: {
      defaultProps?: ComponentsPropsList["HdrukDropdown"];
      styleOverrides?: ComponentsOverrides<Theme>["HdrukDropdown"];
      variants?: ComponentsVariants<Theme>["HdrukDropdown"];
    };
    HdrukTableCell?: {
      defaultProps?: ComponentsPropsList["HdrukTableCell"];
      styleOverrides?: ComponentsOverrides<Theme>["HdrukTableCell"];
      variants?: ComponentsVariants<Theme>["HdrukTableCell"];
    };
    HdrukTabs?: {
      defaultProps?: ComponentsPropsList["HdrukTabs"];
      styleOverrides?: ComponentsOverrides<Theme>["HdrukTabs"];
      variants?: ComponentsVariants<Theme>["HdrukTabs"];
    };
    HdrukTab?: {
      defaultProps?: ComponentsPropsList["HdrukTab"];
      styleOverrides?: ComponentsOverrides<Theme>["HdrukTab"];
      variants?: ComponentsVariants<Theme>["HdrukTab"];
    };
    HdrukCheckbox?: {
      defaultProps?: ComponentsPropsList["HdrukCheckbox"];
      styleOverrides?: ComponentsOverrides<Theme>["HdrukCheckbox"];
      variants?: ComponentsVariants<Theme>["HdrukCheckbox"];
    };
    HdrukCheckboxField?: {
      defaultProps?: ComponentsPropsList["HdrukCheckboxField"];
      styleOverrides?: ComponentsOverrides<Theme>["HdrukCheckboxField"];
      variants?: ComponentsVariants<Theme>["HdrukCheckboxField"];
    };
    HdrukRadio?: {
      defaultProps?: ComponentsPropsList["HdrukRadio"];
      styleOverrides?: ComponentsOverrides<Theme>["HdrukRadio"];
      variants?: ComponentsVariants<Theme>["HdrukRadio"];
    };
    HdrukRadioField?: {
      defaultProps?: ComponentsPropsList["HdrukRadioField"];
      styleOverrides?: ComponentsOverrides<Theme>["HdrukRadioField"];
      variants?: ComponentsVariants<Theme>["HdrukRadioField"];
    };
  }
}

declare module "@mui/material/Button" {
  interface ButtonPropsColorOverrides {
    link: true;
  }
}
declare module "@mui/material/Chip" {
  interface ChipPropsColorOverrides {
    link: true;
    needsAction: true;
    archived: true;
  }
}
declare module "@mui/material/IconButton" {
  interface IconButtonPropsColorOverrides {
    link: true;
  }
}
declare module "@mui/material/Checkbox" {
  interface CheckboxPropsColorOverrides {
    link: true;
  }
}
declare module "@mui/material/Switch" {
  interface SwitchPropsColorOverrides {
    link: true;
  }
}

export {};
