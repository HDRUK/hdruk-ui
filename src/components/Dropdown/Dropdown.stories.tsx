import Divider from "@mui/material/Divider";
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
    options: [
      { label: "England", value: "england" },
      { label: "Northern Ireland", value: "northern-ireland" },
      { label: "Scotland", value: "scotland" },
      { label: "Wales", value: "wales" },
    ],
  },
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

export const WithItems: Story = {
  args: { options: undefined },
  render: args => (
    <Dropdown {...args}>
      <MenuItem value="england">England</MenuItem>
      <MenuItem value="wales">Wales</MenuItem>
      <Divider />
      <MenuItem value="elsewhere">Outside the UK</MenuItem>
    </Dropdown>
  ),
};
