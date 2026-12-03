import FormControlLabel from "@mui/material/FormControlLabel";
import { render, screen } from "../../../test/renderWithTheme";
import { Checkbox } from "./Checkbox";
import { CheckboxField } from "./CheckboxField";
import type { CheckboxFieldProps } from "./CheckboxField";
import type { RenderWithThemeOptions } from "../../../test/renderWithTheme";

const renderField = (
  props: Partial<CheckboxFieldProps> = {},
  options?: RenderWithThemeOptions
) =>
  render(
    <CheckboxField label="Topics" {...props}>
      <FormControlLabel control={<Checkbox />} label="Genomics" />
      <FormControlLabel control={<Checkbox />} label="Imaging" />
    </CheckboxField>,
    options
  );

const group = () => screen.getByRole("group", { name: "Topics" });
const options = () => screen.getAllByRole("checkbox");
const optionGroup = () => options()[0].closest(".MuiFormGroup-root")!;

describe("CheckboxField", () => {
  it("forwards a ref to the fieldset", () => {
    const ref = { current: null as HTMLFieldSetElement | null };

    renderField({ ref });

    expect(ref.current).toBe(group());
    expect(group().tagName).toBe("FIELDSET");
  });

  it("links the helper text to the group", () => {
    renderField({ helperText: "Choose at least one" });

    const describedBy = group().getAttribute("aria-describedby");
    expect(describedBy).toBeTruthy();
    expect(document.getElementById(describedBy!)).toHaveClass(
      "MuiFormHelperText-root"
    );
  });

  it("leaves aria-describedby off without helper text", () => {
    renderField();

    expect(group()).not.toHaveAttribute("aria-describedby");
  });

  it("derives the helper text id from the field's id", () => {
    renderField({ id: "topics", helperText: "Choose at least one" });

    expect(group()).toHaveAttribute("aria-describedby", "topics-helper-text");
  });

  it("flags every option invalid in an error", () => {
    renderField({ error: true });

    options().forEach(option =>
      expect(option).toHaveAttribute("aria-invalid", "true")
    );
  });

  it("disables every option", () => {
    renderField({ disabled: true });

    options().forEach(option => expect(option).toBeDisabled());
  });

  it("marks a disabled group aria-disabled", () => {
    renderField({ disabled: true });

    expect(group()).toHaveAttribute("aria-disabled", "true");
  });

  it("leaves aria-disabled off an enabled group", () => {
    renderField();

    expect(group()).not.toHaveAttribute("aria-disabled");
  });
});

describe("CheckboxField styles", () => {
  it("stacks options 8px apart by default", () => {
    renderField();

    const style = getComputedStyle(optionGroup());
    expect(style.flexDirection).toBe("column");
    expect(style.rowGap).toBe("8px");
  });

  it("lays options in a row 20px apart", () => {
    renderField({ row: true });

    const style = getComputedStyle(optionGroup());
    expect(style.flexDirection).toBe("row");
    expect(style.columnGap).toBe("20px");
  });

  it("keeps the legend and helper text 8px clear of the options", () => {
    renderField({ helperText: "Pick one" });

    expect(
      getComputedStyle(group().querySelector("legend")!).marginBottom
    ).toBe("8px");
    expect(
      getComputedStyle(group().querySelector(".MuiFormHelperText-root")!)
        .marginTop
    ).toBe("8px");
  });
});

describe("CheckboxField theme integration", () => {
  it("applies defaultProps registered under HdrukCheckboxField", () => {
    renderField(
      {},
      {
        themeOptions: {
          components: { HdrukCheckboxField: { defaultProps: { row: true } } },
        },
      }
    );

    expect(getComputedStyle(optionGroup()).flexDirection).toBe("row");
  });

  it("lets an app restyle the legend", () => {
    renderField(
      {},
      {
        themeOptions: {
          components: {
            HdrukCheckboxField: {
              styleOverrides: { label: { marginBottom: 16 } },
            },
          },
        },
      }
    );

    expect(
      getComputedStyle(group().querySelector("legend")!).marginBottom
    ).toBe("16px");
  });
});
