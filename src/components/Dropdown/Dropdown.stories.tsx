import MenuItem from "@mui/material/MenuItem";
import { Dropdown } from "./Dropdown";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta: Meta<typeof Dropdown> = {
  component: Dropdown,
  title: "Components/Dropdown",
  tags: ["autodocs"],
  args: {
    label: "Country",
    defaultValue: "",
  },
  render: args => (
    <Dropdown {...args}>
      <MenuItem value="england">England</MenuItem>
      <MenuItem value="northern-ireland">Northern Ireland</MenuItem>
      <MenuItem value="scotland">Scotland</MenuItem>
      <MenuItem value="wales">Wales</MenuItem>
    </Dropdown>
  ),
};

export default meta;

type Story = StoryObj<typeof Dropdown>;

export const Default: Story = {};

export const WithValue: Story = {
  args: { defaultValue: "wales" },
};

export const Horizontal: Story = {
  args: { labelPlacement: "start" },
};

export const Disabled: Story = {
  args: { disabled: true },
};

export const WithHelperText: Story = {
  args: { helperText: "Where the data is held" },
};

export const WithError: Story = {
  args: { error: true, helperText: "Select a country" },
};
