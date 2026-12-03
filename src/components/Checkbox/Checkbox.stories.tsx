import * as React from "react";
import { Stack } from "@mui/material";
import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import { TableCell } from "../TableCell";
import { Checkbox } from "./Checkbox";
import type { CheckboxProps } from "./Checkbox";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta: Meta<typeof Checkbox> = {
  component: Checkbox,
  title: "Components/Checkbox",
  tags: ["autodocs"],
  args: {
    slotProps: { input: { "aria-label": "Select row" } },
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["tick", "fill"] },
  },
};

export default meta;

type Story = StoryObj<typeof Checkbox>;

const STATES: { name: string; props: Partial<CheckboxProps> }[] = [
  { name: "Unchecked", props: {} },
  { name: "Checked", props: { defaultChecked: true } },
  { name: "Indeterminate", props: { indeterminate: true } },
  { name: "Disabled", props: { disabled: true } },
  { name: "Disabled checked", props: { disabled: true, defaultChecked: true } },
  {
    name: "Disabled indeterminate",
    props: { disabled: true, indeterminate: true },
  },
];

export const Default: Story = {};

export const States: Story = {
  render: args => (
    <Stack spacing={2}>
      {(["tick", "fill"] as const).map(variant => (
        <Stack key={variant} direction="row" spacing={3}>
          {STATES.map(({ name, props }) => (
            <Checkbox
              key={name}
              {...args}
              {...props}
              variant={variant}
              slotProps={{ input: { "aria-label": `${variant} ${name}` } }}
            />
          ))}
        </Stack>
      ))}
    </Stack>
  ),
};

export const Labelled: Story = {
  render: ({ slotProps: _slotProps, ...args }) => (
    <Stack alignItems="flex-start">
      <FormControlLabel
        control={<Checkbox {...args} />}
        label="Send me updates"
      />
      <FormControlLabel
        control={<Checkbox {...args} defaultChecked />}
        label="Include archived datasets"
      />
      <FormControlLabel
        control={<Checkbox {...args} />}
        label="Only show open access"
        disabled
      />
      <FormControl error>
        <FormControlLabel
          control={<Checkbox {...args} />}
          label="I agree to the terms of use"
        />
      </FormControl>
    </Stack>
  ),
};

const ROWS = ["UK Biobank", "Genomics England", "CPRD Aurum"];

export const TableSelection: Story = {
  render: function TableSelection({ slotProps: _slotProps, ...args }) {
    const [selected, setSelected] = React.useState<string[]>([ROWS[0]]);
    const all = selected.length === ROWS.length;

    return (
      <Table>
        <TableHead>
          <TableRow>
            <TableCell padding="checkbox">
              <Checkbox
                {...args}
                checked={all}
                indeterminate={selected.length > 0 && !all}
                onChange={() => setSelected(all ? [] : ROWS)}
                slotProps={{ input: { "aria-label": "Select all rows" } }}
              />
            </TableCell>
            <TableCell>Dataset</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {ROWS.map(row => (
            <TableRow key={row}>
              <TableCell padding="checkbox">
                <Checkbox
                  {...args}
                  checked={selected.includes(row)}
                  onChange={(_, checked) =>
                    setSelected(current =>
                      checked
                        ? [...current, row]
                        : current.filter(item => item !== row)
                    )
                  }
                  slotProps={{ input: { "aria-label": `Select ${row}` } }}
                />
              </TableCell>
              <TableCell>{row}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    );
  },
};
