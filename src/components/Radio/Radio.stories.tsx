import * as React from "react";
import { Stack } from "@mui/material";
import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormGroup from "@mui/material/FormGroup";
import FormHelperText from "@mui/material/FormHelperText";
import FormLabel from "@mui/material/FormLabel";
import RadioGroup from "@mui/material/RadioGroup";
import TextField from "@mui/material/TextField";
import { Checkbox } from "../Checkbox";
import { Dropdown } from "../Dropdown";
import { Radio } from "./Radio";
import type { RadioProps } from "./Radio";
import type { FormControlProps } from "@mui/material/FormControl";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta: Meta<typeof Radio> = {
  component: Radio,
  title: "Components/Radio",
  tags: ["autodocs"],
  args: { slotProps: { input: { "aria-label": "Open access" } } },
};

export default meta;

type Story = StoryObj<typeof Radio>;

const STATES: { name: string; props: Partial<RadioProps> }[] = [
  { name: "Unchecked", props: {} },
  { name: "Checked", props: { checked: true } },
  { name: "Disabled", props: { disabled: true } },
  { name: "Disabled checked", props: { disabled: true, checked: true } },
];

export const Default: Story = {};

export const States: Story = {
  render: args => (
    <Stack direction="row" spacing={3}>
      {STATES.map(({ name, props }) => (
        <Radio
          key={name}
          {...args}
          {...props}
          slotProps={{ input: { "aria-label": name } }}
        />
      ))}
    </Stack>
  ),
};

export const Labelled: Story = {
  render: ({ slotProps: _slotProps, ...args }) => (
    <RadioGroup name="labelled" defaultValue="safe">
      <FormControlLabel
        value="open"
        control={<Radio {...args} />}
        label="Open access"
      />
      <FormControlLabel
        value="safe"
        control={<Radio {...args} />}
        label="Safe setting"
      />
      <FormControlLabel
        value="restricted"
        control={<Radio {...args} />}
        label="Restricted"
        disabled
      />
      <FormControl error>
        <FormControlLabel
          value="unknown"
          control={<Radio {...args} />}
          label="Not known"
        />
      </FormControl>
    </RadioGroup>
  ),
};

const ACCESS = [
  { value: "open", label: "Open access" },
  { value: "safe", label: "Safe setting" },
  { value: "restricted", label: "Restricted" },
];

const AccessGroup = ({
  helperText,
  ...props
}: Pick<FormControlProps, "error" | "required" | "disabled"> & {
  row?: boolean;
  helperText?: string;
}) => {
  const helperTextId = React.useId();
  const { row, ...controlProps } = props;

  return (
    <FormControl
      component="fieldset"
      aria-describedby={helperText ? helperTextId : undefined}
      aria-disabled={controlProps.disabled || undefined}
      {...controlProps}>
      <FormLabel component="legend" sx={{ mb: 1 }}>
        Access
      </FormLabel>
      <RadioGroup
        name="access"
        defaultValue="open"
        row={row}
        aria-required={controlProps.required || undefined}>
        {ACCESS.map(option => (
          <FormControlLabel
            key={option.value}
            value={option.value}
            control={<Radio />}
            label={option.label}
          />
        ))}
      </RadioGroup>
      {helperText ? (
        <FormHelperText id={helperTextId} sx={{ mt: 1 }}>
          {helperText}
        </FormHelperText>
      ) : null}
    </FormControl>
  );
};

export const Group: Story = {
  render: () => <AccessGroup helperText="Choose one" />,
};

export const GroupStates: Story = {
  render: () => (
    <Stack spacing={4}>
      <AccessGroup row />
      <AccessGroup
        error
        required
        helperText="Choose how the data can be accessed"
      />
      <AccessGroup disabled />
    </Stack>
  ),
};

export const InAForm: Story = {
  render: () => (
    <Stack spacing={3} sx={{ maxWidth: 480 }}>
      <TextField label="Project title" />
      <Dropdown
        defaultValue=""
        label="Organisation type"
        options={[
          { label: "Academic", value: "academic" },
          { label: "NHS", value: "nhs" },
        ]}
      />
      <AccessGroup helperText="Choose one" />
      <FormControl component="fieldset">
        <FormLabel component="legend" sx={{ mb: 1 }}>
          Data types
        </FormLabel>
        <FormGroup>
          <FormControlLabel control={<Checkbox />} label="Genomics" />
          <FormControlLabel control={<Checkbox />} label="Imaging" />
        </FormGroup>
      </FormControl>
      <FormControlLabel
        control={<Checkbox />}
        label="I agree to the terms of use"
      />
    </Stack>
  ),
};
