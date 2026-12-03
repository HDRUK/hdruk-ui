import FormControlLabel from "@mui/material/FormControlLabel";
import { Checkbox } from "./Checkbox";
import { CheckboxField } from "./CheckboxField";
import type { CheckboxFieldProps } from "./CheckboxField";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta: Meta<typeof CheckboxField> = {
  component: CheckboxField,
  title: "Components/CheckboxField",
  tags: ["autodocs"],
  args: { label: "Data types" },
};

export default meta;

type Story = StoryObj<typeof CheckboxField>;

const OPTIONS = ["Genomics", "Imaging", "Electronic health records"];

const Options = (args: CheckboxFieldProps) => (
  <CheckboxField {...args}>
    {OPTIONS.map(option => (
      <FormControlLabel key={option} control={<Checkbox />} label={option} />
    ))}
  </CheckboxField>
);

export const Default: Story = {
  render: args => <Options {...args} />,
};

export const Row: Story = {
  args: { row: true },
  render: args => <Options {...args} />,
};

export const WithError: Story = {
  args: { error: true, helperText: "Choose at least one data type" },
  render: args => <Options {...args} />,
};

export const Disabled: Story = {
  args: { disabled: true },
  render: args => <Options {...args} />,
};

export const Required: Story = {
  args: { required: true },
  render: args => <Options {...args} />,
};
