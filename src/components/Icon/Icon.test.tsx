import { render } from "../../../test/renderWithTheme";
import { Icon } from "./Icon";

const iconRules = (el: Element) => {
  const cls = [...el.classList].find(c => c.startsWith("css-"));

  return Array.from(document.styleSheets)
    .flatMap(sheet => Array.from(sheet.cssRules ?? []))
    .map(rule => rule.cssText)
    .filter(text => text.startsWith(`.${cls}`));
};

describe("Icon", () => {
  it("does not leak filled onto the DOM", () => {
    const error = jest.spyOn(console, "error").mockImplementation(() => {});

    const { container } = render(<Icon name="bookmark" filled />);

    expect(container.firstElementChild).not.toHaveAttribute("filled");
    expect(error).not.toHaveBeenCalled();
    error.mockRestore();
  });

  it("fills the glyph when filled", () => {
    const { container } = render(<Icon name="bookmark" filled />);
    const el = container.firstElementChild as Element;

    expect(el).toHaveClass("MuiIcon-filled");
    expect(
      iconRules(el).find(rule => rule.includes(".MuiIcon-filled"))
    ).toMatch(/FILL["']? 1/);
  });

  it("renders the outlined glyph by default", () => {
    const { container } = render(<Icon name="bookmark" />);

    expect(container.firstElementChild).not.toHaveClass("MuiIcon-filled");
  });
});
