import FormControl from "@mui/material/FormControl";
import FormGroup from "@mui/material/FormGroup";
import FormHelperText from "@mui/material/FormHelperText";
import FormLabel from "@mui/material/FormLabel";
import { render, screen } from "../../test/renderWithTheme";

describe("fieldset metrics", () => {
  it("lets an app's plain legend and helper-text margins apply inside a fieldset", () => {
    render(
      <FormControl component="fieldset">
        <FormLabel component="legend">Data types</FormLabel>
        <FormGroup />
        <FormHelperText>Choose at least one</FormHelperText>
      </FormControl>,
      {
        themeOptions: {
          components: {
            MuiFormLabel: { styleOverrides: { root: { marginBottom: 4 } } },
            MuiFormHelperText: { styleOverrides: { root: { marginTop: 0 } } },
          },
        },
      }
    );

    expect(getComputedStyle(screen.getByText("Data types")).marginBottom).toBe(
      "4px"
    );
    expect(
      getComputedStyle(screen.getByText("Choose at least one")).marginTop
    ).toBe("0px");
  });
});
