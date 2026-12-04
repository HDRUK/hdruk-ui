import MuiCheckbox from "@mui/material/Checkbox";
import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormGroup from "@mui/material/FormGroup";
import userEvent from "@testing-library/user-event";
import { fireEvent, render, screen } from "../../../test/renderWithTheme";
import { Checkbox } from "./Checkbox";
import type { CheckboxProps } from "./Checkbox";
import type { RenderWithThemeOptions } from "../../../test/renderWithTheme";

const renderCheckbox = (
  props: Partial<CheckboxProps> = {},
  options?: RenderWithThemeOptions
) =>
  render(
    <Checkbox
      slotProps={{ input: { "aria-label": "Select row" } }}
      {...props}
    />,
    options
  );

const input = () => screen.getByRole("checkbox", { name: "Select row" });
const root = () => input().parentElement!;
const icon = () => input().nextElementSibling!;

const emittedRules = (el: Element) => {
  const cls = [...el.classList].find(c => c.startsWith("css-"));
  return Array.from(document.styleSheets)
    .flatMap(sheet => Array.from(sheet.cssRules))
    .map(rule => rule.cssText)
    .filter(text => text.includes(`.${cls}`));
};

const ruleFor = (el: Element, selector: string) =>
  emittedRules(el).filter(text => text.includes(selector));

describe("Checkbox", () => {
  it("forwards a ref to the root element", () => {
    const ref = { current: null as HTMLButtonElement | null };

    renderCheckbox({ ref });

    expect(ref.current).toBe(root());
  });

  it("does not leak variant or the icon's fontSize onto the DOM", () => {
    renderCheckbox({ variant: "fill", defaultChecked: true });

    expect(root()).not.toHaveAttribute("variant");
    expect(icon()).not.toHaveAttribute("font-size");
  });

  it("sets the native input indeterminate to match aria-checked", () => {
    const { rerender } = renderCheckbox({ indeterminate: true });

    expect((input() as HTMLInputElement).indeterminate).toBe(true);

    rerender(
      <Checkbox slotProps={{ input: { "aria-label": "Select row" } }} />
    );

    expect((input() as HTMLInputElement).indeterminate).toBe(false);
  });

  it("still hands a caller's inputRef the input", () => {
    const inputRef = { current: null as HTMLInputElement | null };

    renderCheckbox({ inputRef, indeterminate: true });

    expect(inputRef.current).toBe(input());
  });

  it("flags the input invalid inside a form control in error", () => {
    render(
      <FormControl error>
        <Checkbox slotProps={{ input: { "aria-label": "Select row" } }} />
      </FormControl>
    );

    expect(input()).toHaveAttribute("aria-invalid", "true");
  });

  it("leaves aria-invalid off outside an error", () => {
    renderCheckbox();

    expect(input()).not.toHaveAttribute("aria-invalid");
  });

  it("keeps a caller's own input props alongside aria-invalid", () => {
    render(
      <FormControl error>
        <Checkbox
          slotProps={{
            input: { "aria-label": "Select row", "aria-describedby": "hint" },
          }}
        />
      </FormControl>
    );

    expect(input()).toHaveAttribute("aria-describedby", "hint");
    expect(input()).toHaveAttribute("aria-invalid", "true");
  });

  it("keeps a caller's deprecated inputProps", () => {
    render(<Checkbox inputProps={{ "aria-label": "Select row" }} />);

    expect(input()).toBeInTheDocument();
  });

  it("merges inputProps with aria-invalid in an error", () => {
    render(
      <FormControl error>
        <Checkbox inputProps={{ "aria-label": "Select row" }} />
      </FormControl>
    );

    expect(input()).toHaveAttribute("aria-invalid", "true");
  });

  it("keeps the native input indeterminate when a click leaves it indeterminate", async () => {
    const user = userEvent.setup();
    renderCheckbox({ indeterminate: true });

    await user.click(input());

    expect((input() as HTMLInputElement).indeterminate).toBe(true);
  });

  it.each([
    ["drops the ripple from our checkbox", Checkbox, false],
    ["leaves MUI's own checkbox its ripple", MuiCheckbox, true],
  ] as const)("%s", (_, Control, hasRipple) => {
    render(<Control slotProps={{ input: { "aria-label": "Select row" } }} />);

    fireEvent.mouseDown(root());

    expect(root().querySelector(".MuiTouchRipple-root") !== null).toBe(
      hasRipple
    );
  });

  it("flags a function slotProps.input invalid in an error", () => {
    render(
      <FormControl error>
        <Checkbox
          slotProps={{ input: () => ({ "aria-label": "Select row" }) }}
        />
      </FormControl>
    );

    expect(input()).toHaveAttribute("aria-invalid", "true");
  });

  it("offers none of MUI's size, colour or edge props", () => {
    render(
      <>
        <Checkbox
          // @ts-expect-error size has no effect on the 24px box
          size="small"
          slotProps={{ input: { "aria-label": "Select row" } }}
        />
        <Checkbox
          // @ts-expect-error colour comes from the site palette
          color="error"
        />
        <Checkbox
          // @ts-expect-error edge would pull the box off the column
          edge="start"
        />
      </>
    );

    expect(getComputedStyle(icon()).width).toBe("24px");
  });
});

describe("Checkbox theme integration", () => {
  it("applies defaultProps registered under HdrukCheckbox", () => {
    renderCheckbox(
      { defaultChecked: true },
      {
        themeOptions: {
          components: { HdrukCheckbox: { defaultProps: { variant: "fill" } } },
        },
      }
    );

    expect(getComputedStyle(icon()).backgroundColor).toBe("rgb(255, 255, 255)");
  });

  it("fills a checked box with the site's status.selected", () => {
    renderCheckbox(
      { defaultChecked: true },
      { themeOptions: { palette: { status: { selected: "#A4177F" } } } }
    );

    expect(getComputedStyle(icon()).backgroundColor).toBe("rgb(164, 23, 127)");
  });

  it("lets an app restyle the box and keeps the base's size", () => {
    renderCheckbox(
      {},
      {
        themeOptions: {
          components: {
            HdrukCheckbox: {
              styleOverrides: { icon: { borderRadius: 8, borderWidth: 1 } },
            },
          },
        },
      }
    );

    const style = getComputedStyle(icon());
    expect(style.borderRadius).toBe("8px");
    expect(style.borderTopWidth).toBe("1px");
    expect(style.width).toBe("24px");
  });
});

describe("Checkbox styles", () => {
  it.each([
    ["our", Checkbox],
    ["MUI's", MuiCheckbox],
  ] as const)("drops the padding round %s checkbox", (_, Component) => {
    render(<Component slotProps={{ input: { "aria-label": "Select row" } }} />);

    expect(getComputedStyle(root()).padding).toBe("0px");
  });

  it("draws a 24px box with a 2px faded border on white", () => {
    renderCheckbox();

    const style = getComputedStyle(icon());
    expect(style.width).toBe("24px");
    expect(style.height).toBe("24px");
    expect(style.borderTopWidth).toBe("2px");
    expect(style.borderTopColor).toBe("rgb(134, 142, 150)");
    expect(style.borderRadius).toBe("0");
    expect(style.backgroundColor).toBe("rgb(255, 255, 255)");
  });

  it("fills a checked tick box green and draws a white tick", () => {
    renderCheckbox({ defaultChecked: true });

    const style = getComputedStyle(icon());
    expect(style.backgroundColor).toBe("rgb(44, 130, 103)");
    expect(style.color).toBe("rgb(255, 255, 255)");
    expect(screen.getByTestId("CheckIcon")).toBeInTheDocument();
  });

  it("draws a checked fill box as a green square on white", () => {
    renderCheckbox({ variant: "fill", defaultChecked: true });

    const style = getComputedStyle(icon());
    expect(style.backgroundColor).toBe("rgb(255, 255, 255)");
    expect(style.color).toBe("rgb(44, 130, 103)");
    expect(screen.queryByTestId("CheckIcon")).not.toBeInTheDocument();
    expect(ruleFor(icon(), "::after")).toEqual([
      expect.stringMatching(
        /width: 12px;.*height: 12px;.*background-color: currentColor;/
      ),
    ]);
  });

  it.each(["tick", "fill"] as const)(
    "draws indeterminate as a green bar for %s",
    variant => {
      renderCheckbox({ variant, indeterminate: true });

      const style = getComputedStyle(icon());
      expect(style.backgroundColor).toBe("rgb(255, 255, 255)");
      expect(style.color).toBe("rgb(44, 130, 103)");
      expect(ruleFor(icon(), "::after")).toEqual([
        expect.stringMatching(
          /width: 12px;.*height: 4px;.*background-color: currentColor;/
        ),
      ]);
    }
  );

  it("greys a disabled box and its mark", () => {
    renderCheckbox({ disabled: true, variant: "fill", defaultChecked: true });

    const style = getComputedStyle(icon());
    expect(style.backgroundColor).toBe("rgb(238, 238, 238)");
    expect(style.color).toBe("rgb(134, 142, 150)");
  });

  it("greys a disabled checked tick box rather than filling it green", () => {
    renderCheckbox({ disabled: true, defaultChecked: true });

    expect(ruleFor(icon(), ".Mui-disabled").at(-1)).toMatch(
      /background-color: #EEEEEE;.*color: #868E96;/
    );
  });

  it("greys the box under the focus ring", () => {
    renderCheckbox();

    expect(ruleFor(icon(), ".Mui-focusVisible")).toEqual([
      expect.stringMatching(
        /outline: 3px solid #4682B4;.*background-color: #EEEEEE;/
      ),
    ]);
  });

  it("greys the box when it or its row is hovered, only where hover exists", () => {
    renderCheckbox();

    expect(ruleFor(icon(), ":hover")).toEqual([
      expect.stringMatching(
        /^@media \(hover: hover\)\s*\{\s*\*:hover>\.css-\S+,\s*\*:where\(\.MuiFormControlLabel-root\):hover \.css-\S+\s*\{\s*background-color: #EEEEEE;/
      ),
    ]);
  });

  it("lets the checked and disabled fills win over hover", () => {
    renderCheckbox({ defaultChecked: true, disabled: true });

    const rules = emittedRules(icon());
    const hover = rules.findIndex(text => text.includes(":hover"));
    expect(hover).toBeGreaterThan(-1);
    expect(
      rules.findIndex(text => text.includes(".Mui-checked"))
    ).toBeGreaterThan(hover);
    expect(
      rules.map(text => text.includes(".Mui-disabled")).lastIndexOf(true)
    ).toBeGreaterThan(hover);
  });
});

describe("Labelled checkbox", () => {
  const renderLabelled = (options?: RenderWithThemeOptions) =>
    render(
      <FormControlLabel control={<Checkbox />} label="Send me updates" />,
      options
    );

  const row = () => screen.getByText("Send me updates").closest("label")!;

  it("lines the box up with the row's edge and sets the label 8px from it", () => {
    renderLabelled();

    const style = getComputedStyle(row());
    expect(style.marginLeft).toBe("0px");
    expect(style.marginRight).toBe("0px");
    expect(style.gap).toBe("8px");
  });

  it("colours the label secondaryDefault", () => {
    renderLabelled();

    expect(getComputedStyle(row()).color).toBe("rgb(60, 60, 59)");
  });

  it("leaves the row itself unfilled on hover", () => {
    renderLabelled();

    expect(ruleFor(row(), ":hover")).toEqual([]);
  });

  it("turns the label red in an error", () => {
    render(
      <FormControl error>
        <FormControlLabel control={<Checkbox />} label="Send me updates" />
      </FormControl>
    );

    expect(getComputedStyle(row()).color).toBe("rgb(192, 37, 49)");
  });

  it("spaces raw MUI rows 8px apart", () => {
    render(
      <FormGroup>
        <FormControlLabel control={<Checkbox />} label="Send me updates" />
        <FormControlLabel control={<Checkbox />} label="Weekly digest" />
      </FormGroup>
    );

    expect(getComputedStyle(row().parentElement!).rowGap).toBe("8px");
  });

  it("spaces a row of options 20px apart", () => {
    render(
      <FormGroup row>
        <FormControlLabel control={<Checkbox />} label="Send me updates" />
        <FormControlLabel control={<Checkbox />} label="Weekly digest" />
      </FormGroup>
    );

    expect(getComputedStyle(row().parentElement!).columnGap).toBe("20px");
  });

  it("lets a site restyle the row", () => {
    renderLabelled({
      themeOptions: {
        components: {
          MuiFormControlLabel: { styleOverrides: { root: { gap: 12 } } },
        },
      },
    });

    const style = getComputedStyle(row());
    expect(style.gap).toBe("12px");
    expect(style.marginLeft).toBe("0px");
  });
});
