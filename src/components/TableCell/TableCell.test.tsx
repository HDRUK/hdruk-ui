import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import MuiTableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import userEvent from "@testing-library/user-event";
import { render, screen } from "../../../test/renderWithTheme";
import { tokens } from "../../theme";
import { Button } from "../Button";
import { TableCell } from "./TableCell";
import type { TableCellProps } from "./TableCell";
import type { RenderWithThemeOptions } from "../../../test/renderWithTheme";

const renderCell = (
  props: Omit<TableCellProps, "ref"> = {},
  options?: RenderWithThemeOptions
) =>
  render(
    <Table>
      <TableBody>
        <TableRow>
          <TableCell {...props}>Cell</TableCell>
        </TableRow>
      </TableBody>
    </Table>,
    options
  );

const cell = () => screen.getByRole("cell");

const emittedRules = (selector: string) => {
  const cls = [...cell().classList].find(c => c.startsWith("css-"));
  return Array.from(document.styleSheets)
    .flatMap(sheet => Array.from(sheet.cssRules))
    .map(rule => rule.cssText)
    .filter(
      text =>
        text.startsWith(`.${cls}${selector}`) ||
        text.startsWith(`.${cls} ${selector}`)
    );
};

describe("TableCell", () => {
  it("forwards a ref to the cell element", () => {
    const ref = { current: null as HTMLTableCellElement | null };

    render(
      <Table>
        <TableBody>
          <TableRow>
            <TableCell ref={ref}>Cell</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );

    expect(ref.current).toBe(cell());
  });

  it("does not leak error or disabled onto the DOM", () => {
    renderCell({ error: true, disabled: true });

    expect(cell()).not.toHaveAttribute("error");
    expect(cell()).not.toHaveAttribute("disabled");
  });

  it("marks an error cell with MUI's error state class", () => {
    renderCell({ error: true });

    expect(cell()).toHaveClass("Mui-error");
  });

  it("marks a disabled cell with MUI's disabled state class", () => {
    renderCell({ disabled: true });

    expect(cell()).toHaveClass("Mui-disabled");
  });

  it("keeps a caller's className alongside the state classes", () => {
    renderCell({ error: true, className: "site-cell" });

    expect(cell()).toHaveClass("site-cell", "Mui-error");
  });
});

describe("TableCell theme integration", () => {
  const withDefault = {
    themeOptions: {
      components: { HdrukTableCell: { defaultProps: { align: "right" } } },
    },
  } satisfies RenderWithThemeOptions;

  it("applies defaultProps registered under HdrukTableCell", () => {
    renderCell({}, withDefault);

    expect(getComputedStyle(cell()).textAlign).toBe("right");
  });

  it("lets an explicit prop win over the theme default", () => {
    renderCell({ align: "center" }, withDefault);

    expect(getComputedStyle(cell()).textAlign).toBe("center");
  });
});

describe("TableCell description", () => {
  const renderHeader = () =>
    render(
      <Table>
        <TableHead>
          <TableRow>
            <TableCell description="When the dataset was last updated">
              Last Activity
            </TableCell>
          </TableRow>
        </TableHead>
      </Table>
    );

  it("keeps the header's label as its accessible name", () => {
    renderHeader();

    expect(
      screen.getByRole("columnheader", { name: "Last Activity" })
    ).toBeInTheDocument();
  });

  it("shows the description in a tooltip when the label gets keyboard focus", async () => {
    const user = userEvent.setup();
    renderHeader();

    await user.tab();

    expect(await screen.findByRole("tooltip")).toHaveTextContent(
      "When the dataset was last updated"
    );
    expect(screen.getByText("Last Activity")).toHaveAccessibleDescription(
      "When the dataset was last updated"
    );
  });

  it("renders no tooltip trigger without a description", () => {
    renderCell();

    expect(cell()).toHaveTextContent("Cell");
    expect(cell().querySelector("[tabindex]")).toBeNull();
  });
});

describe("TableCell styles", () => {
  it("draws one 1px grid line between cells when borders are separate", () => {
    render(
      <Table stickyHeader>
        <TableBody>
          <TableRow>
            <TableCell>Cell</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );

    const cellStyle = getComputedStyle(cell());
    const tableStyle = getComputedStyle(screen.getByRole("table"));
    expect(cellStyle.borderTopWidth).not.toBe(`${tokens.stroke.thin}px`);
    expect(cellStyle.borderLeftWidth).not.toBe(`${tokens.stroke.thin}px`);
    expect(cellStyle.borderRightWidth).toBe(`${tokens.stroke.thin}px`);
    expect(cellStyle.borderBottomWidth).toBe(`${tokens.stroke.thin}px`);
    expect(tableStyle.borderTopWidth).toBe(`${tokens.stroke.thin}px`);
    expect(tableStyle.borderLeftWidth).toBe(`${tokens.stroke.thin}px`);
  });

  it("pads a body cell 6px by 8px and holds it at the 44px cell height", () => {
    renderCell();

    const style = getComputedStyle(cell());
    expect(style.padding).toBe("6px 8px");
    expect(style.height).toBe("44px");
  });

  it("pads a checkbox cell like every other cell", () => {
    renderCell({ padding: "checkbox" });

    expect(getComputedStyle(cell()).padding).toBe("6px 8px");
  });

  it("pads a small checkbox cell like every other cell", () => {
    renderCell({ padding: "checkbox", size: "small" });

    expect(getComputedStyle(cell()).padding).toBe("6px 8px");
  });

  it("pads a checkbox in any cell 3px", () => {
    renderCell();

    expect(emittedRules(`.MuiCheckbox-root`)).toEqual([
      expect.stringContaining("padding: 3px;"),
    ]);
  });

  it("lines a labelled checkbox up with a bare one", () => {
    renderCell();

    expect(emittedRules(`.MuiFormControlLabel-root`)).toEqual([
      expect.stringContaining("margin-left: 0;"),
    ]);
  });

  it("pads a cell holding a button 1px by 8px", () => {
    render(
      <Table>
        <TableBody>
          <TableRow>
            <TableCell>
              <Button>Label</Button>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );

    expect(emittedRules(`:where(:has(> .MuiButton-root))`)).toEqual([
      expect.stringContaining("padding: 1px 8px;"),
    ]);
  });

  it("styles a raw MUI TableCell identically", () => {
    render(
      <Table>
        <TableBody>
          <TableRow>
            <MuiTableCell>Cell</MuiTableCell>
          </TableRow>
        </TableBody>
      </Table>
    );

    const style = getComputedStyle(cell());
    expect(style.padding).toBe("6px 8px");
    expect(style.height).toBe("44px");
    expect(style.borderBottomWidth).toBe(`${tokens.stroke.thin}px`);
  });

  it("keeps MUI's zero padding for padding none", () => {
    renderCell({ padding: "none" });

    expect(getComputedStyle(cell()).padding).toBe("0px");
  });

  it("fills a header cell with background.default", () => {
    render(
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Header</TableCell>
          </TableRow>
        </TableHead>
      </Table>
    );

    expect(
      getComputedStyle(screen.getByRole("columnheader")).backgroundColor
    ).toBe("rgb(246, 247, 248)");
  });

  it("tints an error cell", () => {
    renderCell({ error: true });

    const style = getComputedStyle(cell());
    expect(style.backgroundColor).toBe("rgb(255, 236, 241)");
    expect(style.color).toBe("rgb(192, 37, 49)");
  });

  it("fades a disabled cell's text", () => {
    renderCell({ disabled: true });

    expect(getComputedStyle(cell()).color).toBe("rgb(134, 142, 150)");
  });

  it("applies an app's HdrukTableCell variant matched on error", () => {
    renderCell(
      { error: true },
      {
        themeOptions: {
          components: {
            HdrukTableCell: {
              variants: [{ props: { error: true }, style: { zIndex: 9 } }],
            },
          },
        },
      }
    );

    expect(getComputedStyle(cell()).zIndex).toBe("9");
  });

  it("lets an app override MuiTableCell while keeping the base border", () => {
    renderCell(
      {},
      {
        themeOptions: {
          components: {
            MuiTableCell: { styleOverrides: { root: { zIndex: 7 } } },
          },
        },
      }
    );

    const style = getComputedStyle(cell());
    expect(style.zIndex).toBe("7");
    expect(style.borderBottomWidth).toBe(`${tokens.stroke.thin}px`);
  });
});
