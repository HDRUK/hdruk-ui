import FormControlLabel from "@mui/material/FormControlLabel";
import userEvent from "@testing-library/user-event";
import { render, screen } from "../../../test/renderWithTheme";
import { Radio } from "./Radio";
import { RadioField } from "./RadioField";
import type { RadioFieldProps } from "./RadioField";
import type { RenderWithThemeOptions } from "../../../test/renderWithTheme";

const renderField = (
  props: Partial<RadioFieldProps> = {},
  options?: RenderWithThemeOptions
) =>
  render(
    <RadioField label="Access" name="access" {...props}>
      <FormControlLabel value="open" control={<Radio />} label="Open" />
      <FormControlLabel value="safe" control={<Radio />} label="Safe" />
    </RadioField>,
    options
  );

const group = () => screen.getByRole("group", { name: "Access" });
const radioGroup = () => screen.getByRole("radiogroup");
const options = () => screen.getAllByRole("radio");

describe("RadioField", () => {
  it("forwards a ref to the fieldset", () => {
    const ref = { current: null as HTMLFieldSetElement | null };

    renderField({ ref });

    expect(ref.current).toBe(group());
    expect(group().tagName).toBe("FIELDSET");
  });

  it("links the helper text to the group", () => {
    renderField({ id: "access", helperText: "Choose one" });

    expect(group()).toHaveAttribute("aria-describedby", "access-helper-text");
    expect(document.getElementById("access-helper-text")).toHaveClass(
      "MuiFormHelperText-root"
    );
  });

  it("leaves aria-describedby off without helper text", () => {
    renderField();

    expect(group()).not.toHaveAttribute("aria-describedby");
  });

  it("flags the radio group invalid in an error", () => {
    renderField({ error: true });

    expect(radioGroup()).toHaveAttribute("aria-invalid", "true");
  });

  it("leaves aria-invalid off outside an error", () => {
    renderField();

    expect(radioGroup()).not.toHaveAttribute("aria-invalid");
  });

  it("marks the radio group required", () => {
    renderField({ required: true });

    expect(radioGroup()).toHaveAttribute("aria-required", "true");
  });

  it("gives every option the field's name", () => {
    renderField();

    options().forEach(option =>
      expect(option).toHaveAttribute("name", "access")
    );
  });

  it("reports the chosen value", async () => {
    const user = userEvent.setup();
    const onChange = jest.fn();
    renderField({ value: "open", onChange });

    await user.click(screen.getByRole("radio", { name: "Safe" }));

    expect(onChange).toHaveBeenCalledWith(expect.anything(), "safe");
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

describe("RadioField styles", () => {
  it("stacks options 8px apart by default", () => {
    renderField();

    expect(getComputedStyle(radioGroup()).rowGap).toBe("8px");
  });

  it("lays options in a row 20px apart", () => {
    renderField({ row: true });

    const style = getComputedStyle(radioGroup());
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

describe("RadioField theme integration", () => {
  it("applies defaultProps registered under HdrukRadioField", () => {
    renderField(
      {},
      {
        themeOptions: {
          components: { HdrukRadioField: { defaultProps: { row: true } } },
        },
      }
    );

    expect(getComputedStyle(radioGroup()).flexDirection).toBe("row");
  });

  it("lets an app restyle the legend", () => {
    renderField(
      {},
      {
        themeOptions: {
          components: {
            HdrukRadioField: {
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
