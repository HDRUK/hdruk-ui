import * as React from "react";
import MenuItem from "@mui/material/MenuItem";
import userEvent from "@testing-library/user-event";
import { safePeopleRegistryThemeOptions } from "../../../.storybook/siteThemes/safePeopleRegistry";
import { render, screen } from "../../../test/renderWithTheme";
import theme from "../../theme";
import { Dropdown } from "./Dropdown";

const SPR_SELECTED = "#BE37A3";
const SPR_HOVERED = "#F1F1F1";

const renderDropdown = (
  props: Partial<React.ComponentProps<typeof Dropdown>> = {},
  options?: Parameters<typeof render>[1]
) =>
  render(
    <Dropdown label="Country" {...props}>
      <MenuItem value="england">England</MenuItem>
      <MenuItem value="wales">Wales</MenuItem>
    </Dropdown>,
    options
  );

const combobox = () => screen.getByRole("combobox", { name: /^Country/ });
const fieldRoot = () => combobox().closest(".MuiOutlinedInput-root")!;
const dropdownRoot = () => combobox().closest(".MuiFormControl-root")!;

const emitted = (el: Element, selectorPart: string, property: string) => {
  const cls = [...el.classList].find(c => c.startsWith("css-"));

  return Array.from(document.styleSheets)
    .flatMap(sheet => Array.from(sheet.cssRules ?? []))
    .map(rule => rule.cssText)
    .filter(text => text.startsWith(`.${cls}`) && text.includes(selectorPart))
    .map(text => text.match(new RegExp(`[{;\\s]${property}: ([^;]*)`))?.[1])
    .filter(Boolean)
    .pop();
};

const rgb = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
  return `rgb(${r}, ${g}, ${b})`;
};

describe("Dropdown", () => {
  describe("arrow", () => {
    it("colours the arrow like the label", () => {
      renderDropdown();

      const icon = fieldRoot().querySelector(".MuiSelect-icon")!;

      expect(getComputedStyle(icon).color).toBe(
        rgb(theme.palette.text.secondaryDefault)
      );
    });

    it("fades the arrow when disabled", () => {
      renderDropdown({ disabled: true });

      const icon = fieldRoot().querySelector(".MuiSelect-icon")!;

      expect(emitted(icon, ".Mui-disabled", "color")).toBe(
        theme.palette.text.disabled
      );
    });
  });

  describe("placeholder", () => {
    it("shows the placeholder while nothing is selected", () => {
      renderDropdown({ placeholder: "Choose" });

      expect(combobox()).toHaveTextContent("Choose");
    });

    it("shows the chosen option's label once a value is set", () => {
      renderDropdown({ value: "wales", onChange: jest.fn() });

      expect(combobox()).toHaveTextContent("Wales");
    });

    it("keeps a caller's renderValue for a chosen value", () => {
      renderDropdown({
        defaultValue: "wales",
        slotProps: {
          select: { renderValue: value => `Nation: ${String(value)}` },
        },
      });

      expect(combobox()).toHaveTextContent("Nation: wales");
    });
  });

  it("is named by its label", () => {
    renderDropdown();

    expect(combobox()).toBeInTheDocument();
  });

  it("selects an option and closes the menu", async () => {
    const user = userEvent.setup();
    const onChange = jest.fn();
    renderDropdown({ defaultValue: "", onChange });

    await user.click(combobox());
    await user.click(screen.getByRole("option", { name: "Wales" }));

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange.mock.calls[0][0].target.value).toBe("wales");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    expect(combobox()).toHaveTextContent("Wales");
  });

  it("sizes its options to the Menu Item tokens", async () => {
    const user = userEvent.setup();
    renderDropdown();

    await user.click(combobox());
    const list = screen.getByRole("listbox");
    const option = ".MuiMenuItem-root";

    expect(emitted(list, option, "font-size")).toBe(
      theme.typography.body2.fontSize
    );
    expect(emitted(list, option, "min-height")).toBe(theme.spacing(5));
    expect(emitted(list, option, "padding-left")).toBe(theme.spacing(1.5));
    expect(emitted(list, option, "color")).toBe(
      theme.palette.text.secondaryDefault
    );
  });

  describe("options", () => {
    const countries = [
      { label: "England", value: "england" },
      { label: "Wales", value: "wales" },
      { label: "Scotland", value: "scotland", disabled: true },
    ];

    const renderWithOptions = (
      props: Partial<React.ComponentProps<typeof Dropdown>> = {}
    ) =>
      render(<Dropdown label="Country" options={countries} {...props} />);

    it("selects an option by its value", async () => {
      const user = userEvent.setup();
      const onChange = jest.fn();
      renderWithOptions({ defaultValue: "", onChange });

      await user.click(combobox());
      await user.click(screen.getByRole("option", { name: "Wales" }));

      expect(onChange.mock.calls[0][0].target.value).toBe("wales");
      expect(combobox()).toHaveTextContent("Wales");
    });

    it("shows the chosen option's label, not its value", () => {
      renderWithOptions({ value: "england", onChange: jest.fn() });

      expect(combobox()).toHaveTextContent("England");
      expect(combobox()).not.toHaveTextContent("england");
    });

    it("disables an option marked disabled", async () => {
      const user = userEvent.setup();
      renderWithOptions({ defaultValue: "" });

      await user.click(combobox());

      expect(screen.getByRole("option", { name: "Scotland" })).toHaveAttribute(
        "aria-disabled",
        "true"
      );
    });

    it("renders options in place of children", async () => {
      const user = userEvent.setup();
      render(
        <Dropdown label="Country" options={countries} defaultValue="">
          <MenuItem value="other">Other</MenuItem>
        </Dropdown>
      );

      await user.click(combobox());

      expect(screen.getAllByRole("option")).toHaveLength(countries.length);
    });
  });

  describe("labelPlacement", () => {
    it("stacks the label above the field by default", () => {
      renderDropdown();

      expect(getComputedStyle(dropdownRoot()).flexDirection).toBe("column");
    });

    it("puts the label beside the field at start", () => {
      renderDropdown({ labelPlacement: "start" });

      expect(getComputedStyle(dropdownRoot()).flexDirection).toBe("row");
      expect(
        getComputedStyle(dropdownRoot().querySelector("label")!).flexShrink
      ).toBe("0");
      expect(dropdownRoot()).not.toHaveAttribute("labelplacement");
      expect(dropdownRoot()).not.toHaveAttribute("ownerstate");
    });
  });

  describe("theming", () => {
    it("outlines the open field in the theme's selected colour", async () => {
      const user = userEvent.setup();
      renderDropdown();
      const field = fieldRoot();

      await user.click(combobox());

      expect(field).toHaveClass("Mui-focused");
      expect(emitted(field, ".Mui-focused", "border-color")).toBe(
        theme.palette.status.selected
      );
      expect(emitted(field, ".Mui-focused", "border-width")).toBe("2px");
    });

    it("re-brands from a site palette alone", async () => {
      const user = userEvent.setup();
      renderDropdown({}, { themeOptions: safePeopleRegistryThemeOptions });

      const field = fieldRoot();

      expect(emitted(field, ":hover", "background-color")).toBe(SPR_HOVERED);

      await user.click(combobox());

      expect(emitted(field, ".Mui-focused", "border-color")).toBe(SPR_SELECTED);
    });

    it("applies a site HdrukDropdown override and keeps the base layout", () => {
      renderDropdown(
        { labelPlacement: "start" },
        {
          themeOptions: {
            components: {
              HdrukDropdown: {
                styleOverrides: { root: { alignItems: "flex-start" } },
              },
            },
          },
        }
      );

      expect(getComputedStyle(dropdownRoot()).alignItems).toBe("flex-start");
      expect(getComputedStyle(dropdownRoot()).flexDirection).toBe("row");
    });

    it("lets a site field override beat the base and keeps the rest", () => {
      renderDropdown(
        {},
        {
          themeOptions: {
            components: {
              MuiOutlinedInput: {
                styleOverrides: {
                  root: { backgroundColor: "rgb(250, 250, 250)" },
                },
              },
            },
          },
        }
      );

      expect(getComputedStyle(fieldRoot()).backgroundColor).toBe(
        "rgb(250, 250, 250)"
      );
      expect(getComputedStyle(fieldRoot()).minHeight).toBe(theme.spacing(5));
    });
  });
});
