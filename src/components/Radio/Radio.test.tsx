import MuiRadio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import userEvent from "@testing-library/user-event";
import { render, screen } from "../../../test/renderWithTheme";
import { Radio } from "./Radio";
import type { RadioProps } from "./Radio";
import type { RenderWithThemeOptions } from "../../../test/renderWithTheme";

const renderRadio = (
  props: Partial<RadioProps> = {},
  options?: RenderWithThemeOptions
) =>
  render(
    <Radio slotProps={{ input: { "aria-label": "Open access" } }} {...props} />,
    options
  );

const input = () => screen.getByRole("radio", { name: "Open access" });
const root = () => input().parentElement!;
const icon = () => input().nextElementSibling!;

const ruleFor = (el: Element, selector: string) => {
  const cls = [...el.classList].find(c => c.startsWith("css-"));
  return Array.from(document.styleSheets)
    .flatMap(sheet => Array.from(sheet.cssRules))
    .map(rule => rule.cssText)
    .filter(text => text.includes(`.${cls}`) && text.includes(selector));
};

describe("Radio", () => {
  it("forwards a ref to the root element", () => {
    const ref = { current: null as HTMLButtonElement | null };

    renderRadio({ ref });

    expect(ref.current).toBe(root());
  });

  it("does not leak the icon's fontSize onto the DOM", () => {
    renderRadio({ defaultChecked: true });

    expect(icon()).not.toHaveAttribute("font-size");
  });

  it("moves the selection with the arrow keys inside a group", async () => {
    const user = userEvent.setup();
    render(
      <RadioGroup name="access" defaultValue="open">
        <Radio value="open" slotProps={{ input: { "aria-label": "Open" } }} />
        <Radio value="safe" slotProps={{ input: { "aria-label": "Safe" } }} />
      </RadioGroup>
    );

    await user.tab();
    await user.keyboard("{ArrowDown}");

    expect(screen.getByRole("radio", { name: "Safe" })).toBeChecked();
  });
});

describe("Radio theme integration", () => {
  it("applies defaultProps registered under HdrukRadio", () => {
    renderRadio(
      {},
      {
        themeOptions: {
          components: { HdrukRadio: { defaultProps: { disabled: true } } },
        },
      }
    );

    expect(input()).toBeDisabled();
  });

  it("marks a checked radio in the site's status.selected", () => {
    renderRadio(
      { defaultChecked: true },
      { themeOptions: { palette: { status: { selected: "#A4177F" } } } }
    );

    expect(getComputedStyle(icon()).color).toBe("rgb(164, 23, 127)");
  });

  it("lets an app restyle the circle and keeps the base's size", () => {
    renderRadio(
      {},
      {
        themeOptions: {
          components: {
            HdrukRadio: { styleOverrides: { icon: { borderWidth: 1 } } },
          },
        },
      }
    );

    const style = getComputedStyle(icon());
    expect(style.borderTopWidth).toBe("1px");
    expect(style.width).toBe("24px");
  });
});

describe("Radio styles", () => {
  it.each([
    ["our", Radio],
    ["MUI's", MuiRadio],
  ] as const)("drops the padding round %s radio", (_, Component) => {
    render(
      <Component slotProps={{ input: { "aria-label": "Open access" } }} />
    );

    expect(getComputedStyle(root()).padding).toBe("0px");
  });

  it("draws a 24px circle with a 2px faded border on white", () => {
    renderRadio();

    const style = getComputedStyle(icon());
    expect(style.width).toBe("24px");
    expect(style.height).toBe("24px");
    expect(style.borderTopWidth).toBe("2px");
    expect(style.borderTopColor).toBe("rgb(134, 142, 150)");
    expect(style.borderRadius).toBe("50%");
    expect(style.backgroundColor).toBe("rgb(255, 255, 255)");
  });

  it("draws a checked radio as a 12px green dot", () => {
    renderRadio({ defaultChecked: true });

    expect(getComputedStyle(icon()).color).toBe("rgb(44, 130, 103)");
    expect(ruleFor(icon(), "::after")).toEqual([
      expect.stringMatching(
        /width: 12px;.*height: 12px;.*border-radius: 50%;.*background-color: currentColor;/
      ),
    ]);
  });

  it("leaves an unchecked radio empty", () => {
    renderRadio();

    expect(ruleFor(icon(), "::after")).toEqual([]);
  });

  it("greys a disabled circle and its dot", () => {
    renderRadio({ disabled: true, defaultChecked: true });

    const style = getComputedStyle(icon());
    expect(style.backgroundColor).toBe("rgb(238, 238, 238)");
    expect(style.color).toBe("rgb(134, 142, 150)");
  });

  it("draws the focus ring round the circle", () => {
    renderRadio();

    expect(ruleFor(icon(), ".Mui-focusVisible")).toContainEqual(
      expect.stringContaining("outline: 3px solid #4682B4;")
    );
  });

  it("greys the circle when it or its row is hovered, or it has keyboard focus", () => {
    renderRadio();

    expect(ruleFor(icon(), ":hover")).toEqual([
      expect.stringMatching(
        /^\*:hover>\.css-\S+, *\*:where\(\.MuiFormControlLabel-root\):hover \.css-\S+, *\.Mui-focusVisible>\.css-\S+ *\{ *background-color: #EEEEEE;/
      ),
    ]);
  });

  it("lets the disabled fill win over hover", () => {
    renderRadio({ disabled: true });

    const rules = ruleFor(icon(), "");
    const hover = rules.findIndex(text => text.includes(":hover"));
    expect(hover).toBeGreaterThan(-1);
    expect(
      rules.findIndex(text => text.includes(".Mui-disabled"))
    ).toBeGreaterThan(hover);
  });
});
