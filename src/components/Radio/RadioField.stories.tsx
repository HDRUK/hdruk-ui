import * as React from "react";
import FormControlLabel from "@mui/material/FormControlLabel";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import { Checkbox, CheckboxField } from "../Checkbox";
import { Dropdown } from "../Dropdown";
import { Radio } from "./Radio";
import { RadioField } from "./RadioField";
import type { RadioFieldProps } from "./RadioField";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta: Meta<typeof RadioField> = {
  component: RadioField,
  title: "Components/RadioField",
  tags: ["autodocs"],
  args: { label: "Access", name: "access" },
};

export default meta;

type Story = StoryObj<typeof RadioField>;

const OPTIONS = [
  { value: "open", label: "Open access" },
  { value: "safe", label: "Safe setting" },
  { value: "restricted", label: "Restricted" },
];

const StatefulRadioField = (args: RadioFieldProps) => {
  const [value, setValue] = React.useState("open");

  return (
    <RadioField {...args} value={value} onChange={(_, next) => setValue(next)}>
      {OPTIONS.map(option => (
        <FormControlLabel
          key={option.value}
          value={option.value}
          control={<Radio />}
          label={option.label}
        />
      ))}
    </RadioField>
  );
};

export const Default: Story = {
  render: args => <StatefulRadioField {...args} />,
};

export const Row: Story = {
  args: { row: true },
  render: args => <StatefulRadioField {...args} />,
};

export const WithError: Story = {
  args: { error: true, helperText: "Choose how the data can be accessed" },
  render: args => <StatefulRadioField {...args} />,
};

export const Disabled: Story = {
  args: { disabled: true },
  render: args => <StatefulRadioField {...args} />,
};

export const Required: Story = {
  args: { required: true },
  render: args => <StatefulRadioField {...args} />,
};

export const InAForm: Story = {
  render: args => (
    <Stack spacing={3} sx={{ maxWidth: 480 }}>
      <TextField label="Project title" />
      <Dropdown
        label="Organisation type"
        options={[
          { label: "Academic", value: "academic" },
          { label: "NHS", value: "nhs" },
        ]}
      />
      <StatefulRadioField {...args} helperText="Choose one" />
      <CheckboxField label="Data types">
        <FormControlLabel control={<Checkbox />} label="Genomics" />
        <FormControlLabel control={<Checkbox />} label="Imaging" />
      </CheckboxField>
      <FormControlLabel
        control={<Checkbox />}
        label="I agree to the terms of use"
      />
    </Stack>
  ),
};
