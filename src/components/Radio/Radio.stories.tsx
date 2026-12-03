import { Stack } from "@mui/material";
import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import { Radio } from "./Radio";
import type { RadioProps } from "./Radio";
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
    <Stack alignItems="flex-start">
      <FormControlLabel control={<Radio {...args} />} label="Open access" />
      <FormControlLabel
        control={<Radio {...args} checked />}
        label="Safe setting"
      />
      <FormControlLabel
        control={<Radio {...args} />}
        label="Restricted"
        disabled
      />
      <FormControl error>
        <FormControlLabel control={<Radio {...args} />} label="Not known" />
      </FormControl>
    </Stack>
  ),
};
