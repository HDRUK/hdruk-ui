import MuiTab from "@mui/material/Tab";
import userEvent from "@testing-library/user-event";
import { render, screen } from "../../../test/renderWithTheme";
import { Tab } from "./Tab";
import { Tabs } from "./Tabs";
import type { TabsProps } from "./Tabs";
import type { RenderWithThemeOptions } from "../../../test/renderWithTheme";

const renderTabs = (
  props: Partial<TabsProps> = {},
  options?: RenderWithThemeOptions
) =>
  render(
    <Tabs value="overview" aria-label="Dataset sections" {...props}>
      <Tab value="overview" label="Overview" />
      <Tab value="metadata" label="Metadata" />
    </Tabs>,
    options
  );

const tab = (name: string) => screen.getByRole("tab", { name });
const root = () => screen.getByRole("tablist").closest(".MuiTabs-root")!;
const indicator = () => root().querySelector(".MuiTabs-indicator")!;
const scroller = () => root().querySelector(".MuiTabs-scroller")!;

const emittedRules = (el: Element, selector: string) => {
  const cls = [...el.classList].find(c => c.startsWith("css-"));
  return Array.from(document.styleSheets)
    .flatMap(sheet => Array.from(sheet.cssRules))
    .map(rule => rule.cssText)
    .filter(text => text.startsWith(`.${cls}${selector}`));
};

describe("Tabs", () => {
  it("forwards a ref to the root element", () => {
    const ref = { current: null as HTMLDivElement | null };

    renderTabs({ ref });

    expect(ref.current).toBe(root());
  });

  it("does not leak length onto the DOM", () => {
    renderTabs({
      length: "narrow",
      orientation: "vertical",
      indicatorPlacement: "left",
    });

    expect(root()).not.toHaveAttribute("length");
    expect(root()).not.toHaveAttribute("indicatorPlacement");
    expect(tab("Overview")).not.toHaveAttribute("length");
    expect(tab("Overview")).not.toHaveAttribute("orientation");
    expect(tab("Overview")).not.toHaveAttribute("indicatorPlacement");
  });

  it("moves focus between tabs with the arrow keys", async () => {
    const user = userEvent.setup();
    renderTabs();

    await user.tab();
    await user.keyboard("{ArrowRight}");

    expect(tab("Metadata")).toHaveFocus();
  });

  it("renders a link tab when given an href", () => {
    render(
      <Tabs value="overview" aria-label="Dataset sections">
        <Tab value="overview" label="Overview" component="a" href="#overview" />
      </Tabs>
    );

    expect(tab("Overview")).toHaveAttribute("href", "#overview");
  });
});

describe("Tabs theme integration", () => {
  it("applies defaultProps registered under HdrukTabs", () => {
    renderTabs(
      {},
      {
        themeOptions: {
          components: { HdrukTabs: { defaultProps: { length: "narrow" } } },
        },
      }
    );

    expect(getComputedStyle(tab("Overview")).minWidth).toBe("0");
  });

  it("applies an app's HdrukTab variant matched on length", () => {
    renderTabs(
      { length: "narrow" },
      {
        themeOptions: {
          components: {
            HdrukTab: {
              variants: [{ props: { length: "narrow" }, style: { zIndex: 9 } }],
            },
          },
        },
      }
    );

    expect(getComputedStyle(tab("Overview")).zIndex).toBe("9");
  });

  it("draws the selected bar in the site's status.selected colour", () => {
    renderTabs(
      {},
      { themeOptions: { palette: { status: { selected: "#475DA7" } } } }
    );

    expect(getComputedStyle(tab("Overview")).borderTopColor).toBe(
      "rgb(71, 93, 167)"
    );
  });
});

describe("Tabs styles", () => {
  it.each([
    ["our", Tab],
    ["MUI's", MuiTab],
  ] as const)(
    "pads %s tab 7px by 11px inside its 1px border at 40px",
    (_, TabComponent) => {
      render(
        <Tabs value="overview" aria-label="Dataset sections">
          <TabComponent value="overview" label="Overview" />
          <TabComponent value="metadata" label="Metadata" />
        </Tabs>
      );

      const style = getComputedStyle(tab("Metadata"));
      expect(style.padding).toBe("7px 11px");
      expect(style.borderTopWidth).toBe("1px");
      expect(style.minHeight).toBe("40px");
      expect(style.lineHeight).toBe("1.5rem");
    }
  );

  it("lets the page show through an unselected tab", () => {
    renderTabs();

    expect(getComputedStyle(tab("Metadata")).backgroundColor).toBe(
      "rgba(0, 0, 0, 0)"
    );
  });

  it("draws the selected bar as a 4px top border paid out of the padding", () => {
    renderTabs();

    const style = getComputedStyle(tab("Overview"));
    expect(style.borderTopWidth).toBe("4px");
    expect(style.borderTopColor).toBe("rgb(44, 130, 103)");
    expect(style.padding).toBe("4px 11px 7px");
  });

  it("hides MUI's sliding indicator", () => {
    renderTabs();

    expect(getComputedStyle(indicator()).display).toBe("none");
  });

  it("opens the selected tab's bottom edge onto the panel", () => {
    renderTabs();

    expect(emittedRules(tab("Overview"), ".Mui-selected").at(-1)).toContain(
      "border-bottom-color: transparent;"
    );
  });

  it("draws the bar's baseline under the tabs", () => {
    renderTabs();

    expect(getComputedStyle(scroller()).boxShadow).toBe(
      "inset 0 -1px 0 #868E96"
    );
  });

  it("draws the scroll arrows at full strength in #505A60", () => {
    renderTabs({ variant: "scrollable", scrollButtons: true });

    expect(emittedRules(root(), " .MuiTabs-scrollButtons")).toEqual([
      expect.stringMatching(/color: #505A60;.*opacity: 1;/),
      expect.stringContaining("font-size: 1.5rem;"),
      expect.stringContaining("opacity: 0;"),
    ]);
  });

  it("runs the baseline under a 10px gap beside each scroll arrow", () => {
    renderTabs({ variant: "scrollable", scrollButtons: true });

    const style = getComputedStyle(scroller());
    expect(style.paddingLeft).toBe("10px");
    expect(style.paddingRight).toBe("10px");
    expect(style.boxShadow).toBe("inset 0 -1px 0 #868E96");
  });

  it("leaves no gap when there are no scroll arrows", () => {
    renderTabs({ variant: "scrollable", scrollButtons: false });

    const style = getComputedStyle(scroller());
    expect(style.paddingLeft).toBe("");
    expect(style.paddingRight).toBe("");
  });

  it("keeps a wide tab at least 120px", () => {
    renderTabs();

    expect(getComputedStyle(tab("Overview")).minWidth).toBe("120px");
  });

  it("lets a narrow tab hug its label", () => {
    renderTabs({ length: "narrow" });

    expect(getComputedStyle(tab("Overview")).minWidth).toBe("0");
  });

  it("draws the keyboard focus ring inside the tab", () => {
    renderTabs();

    expect(emittedRules(tab("Overview"), ".Mui-focusVisible")).toEqual([
      expect.stringContaining("box-shadow: inset 0 0 0 3px #4682B4;"),
    ]);
  });

  describe("vertical", () => {
    it("drops the tab border and left-aligns the label", () => {
      renderTabs({ orientation: "vertical" });

      const style = getComputedStyle(tab("Metadata"));
      expect(style.borderTopWidth).toBe("0px");
      expect(style.padding).toBe("8px 12px");
      expect(style.textAlign).toBe("left");
    });

    it("draws the selected bar as a 4px right border with no baseline", () => {
      renderTabs({ orientation: "vertical" });

      const style = getComputedStyle(tab("Overview"));
      expect(style.borderTopWidth).toBe("0px");
      expect(style.borderRightWidth).toBe("4px");
      expect(style.borderRightColor).toBe("rgb(44, 130, 103)");
      expect(style.padding).toBe("8px 8px 8px 12px");
      expect(getComputedStyle(scroller()).boxShadow).toBe("");
    });

    it("moves the selected bar to the left with indicatorPlacement", () => {
      renderTabs({ orientation: "vertical", indicatorPlacement: "left" });

      const style = getComputedStyle(tab("Overview"));
      expect(style.borderRightWidth).toBe("0px");
      expect(style.borderLeftWidth).toBe("4px");
      expect(style.borderLeftColor).toBe("rgb(44, 130, 103)");
      expect(style.padding).toBe("8px 12px 8px 8px");
    });
  });
});
