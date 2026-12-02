import * as React from "react";
import Box from "@mui/material/Box";
import { Icon } from "../Icon";
import { Tab } from "./Tab";
import { Tabs } from "./Tabs";
import type { TabsProps } from "./Tabs";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta: Meta<typeof Tabs> = {
  component: Tabs,
  title: "Components/Tabs",
  tags: ["autodocs"],
  args: { length: "wide", "aria-label": "Dataset sections" },
  argTypes: {
    length: { control: "inline-radio", options: ["wide", "narrow"] },
  },
};

export default meta;

type Story = StoryObj<typeof Tabs>;

const SECTIONS = ["Overview", "Metadata", "Data uses", "Publications"];

const StatefulTabs = ({
  labels = SECTIONS,
  ...args
}: TabsProps & { labels?: string[] }) => {
  const [value, setValue] = React.useState(0);

  return (
    <Tabs {...args} value={value} onChange={(_, next) => setValue(next)}>
      {labels.map(label => (
        <Tab key={label} label={label} />
      ))}
    </Tabs>
  );
};

export const Default: Story = {
  render: args => <StatefulTabs {...args} />,
};

export const Narrow: Story = {
  args: { length: "narrow" },
  render: args => <StatefulTabs {...args} />,
};

export const FullWidth: Story = {
  args: { variant: "fullWidth" },
  render: args => <StatefulTabs {...args} />,
};

export const Scrollable: Story = {
  args: { variant: "scrollable", scrollButtons: true },
  render: args => (
    <Box sx={{ maxWidth: 480 }}>
      <StatefulTabs
        {...args}
        labels={[...SECTIONS, "Tools", "Collections", "Structural metadata"]}
      />
    </Box>
  ),
};

export const Vertical: Story = {
  args: { orientation: "vertical" },
  render: args => (
    <Box sx={{ maxWidth: 240 }}>
      <StatefulTabs {...args} />
    </Box>
  ),
};

export const VerticalSubNav: Story = {
  args: { orientation: "vertical", indicatorPlacement: "left" },
  render: args => (
    <Box sx={{ maxWidth: 240 }}>
      <StatefulTabs {...args} />
    </Box>
  ),
};

export const WithIcons: Story = {
  render: function WithIcons(args) {
    const [value, setValue] = React.useState(0);

    return (
      <Tabs {...args} value={value} onChange={(_, next) => setValue(next)}>
        <Tab
          icon={<Icon name="info" />}
          iconPosition="start"
          label="Overview"
        />
        <Tab
          icon={<Icon name="description" />}
          iconPosition="start"
          label="Metadata"
        />
      </Tabs>
    );
  },
};

export const LinkTabs: Story = {
  render: args => (
    <Tabs {...args} value="overview">
      <Tab value="overview" label="Overview" component="a" href="#overview" />
      <Tab value="metadata" label="Metadata" component="a" href="#metadata" />
    </Tabs>
  ),
};
