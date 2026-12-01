import {
  Checkbox,
  FormControlLabel,
  Link,
  Table,
  TableBody,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { Button } from "../Button";
import { Chip } from "../Chip";
import { Icon } from "../Icon";
import { IconButton } from "../IconButton";
import { TableCell } from "./TableCell";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta: Meta<typeof TableCell> = {
  component: TableCell,
  title: "Components/Table",
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof TableCell>;

const ROWS = [
  {
    date: "8 Mar 2026",
    dataset: "UK Rare Disease Genomic Dataset",
    name: "Dr Jane Doe",
    count: 1345,
  },
  {
    date: "22 Feb 2026",
    dataset: "Early Detection Imaging Dataset",
    name: "Prof. John Smith",
    count: 7,
  },
  {
    date: "10 Oct 2024",
    dataset: "Post-COVID Outcomes Dataset",
    name: "Dr Alex Example",
    count: 632,
  },
];

export const Default: Story = {
  render: args => (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell {...args}>Last Activity</TableCell>
          <TableCell {...args}>Dataset</TableCell>
          <TableCell {...args}>Name</TableCell>
          <TableCell {...args} align="right">
            Number
          </TableCell>
          <TableCell {...args}>Actions</TableCell>
          <TableCell {...args}>Save</TableCell>
          <TableCell {...args} padding="checkbox">
            Select
          </TableCell>
          <TableCell {...args}>Share</TableCell>
          <TableCell {...args}>Status</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {ROWS.map((row, index) => (
          <TableRow key={row.dataset}>
            <TableCell {...args}>{row.date}</TableCell>
            <TableCell {...args}>
              <Link href={`/dataset/${index + 1}`}>{row.dataset}</Link>
            </TableCell>
            <TableCell {...args}>{row.name}</TableCell>
            <TableCell {...args} align="right">
              {row.count.toLocaleString("en-GB")}
            </TableCell>
            <TableCell {...args}>
              <Button endIcon={<Icon name="expand_more" />}>Label</Button>
            </TableCell>
            <TableCell {...args}>
              <IconButton aria-label={`Save ${row.dataset}`}>
                <Icon name="bookmark" />
              </IconButton>
            </TableCell>
            <TableCell {...args} padding="checkbox">
              <Checkbox slotProps={{ input: { "aria-label": row.dataset } }} />
            </TableCell>
            <TableCell {...args}>
              <FormControlLabel control={<Checkbox />} label="Share" />
            </TableCell>
            <TableCell {...args}>
              <Chip label="Active" color="primary" />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
};

export const HeaderWithTooltip: Story = {
  render: args => (
    <Table>
      <TableHead>
        <TableRow>
          {(["default", "error", "disabled"] as const).map(state => (
            <TableCell
              {...args}
              key={state}
              error={state === "error"}
              disabled={state === "disabled"}
              description="When the dataset was last updated">
              Last Activity
            </TableCell>
          ))}
        </TableRow>
      </TableHead>
      <TableBody>
        <TableRow>
          <TableCell {...args}>8 Mar 2026</TableCell>
          <TableCell {...args} error>
            8 Mar 2026
          </TableCell>
          <TableCell {...args} disabled>
            8 Mar 2026
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
};

export const DoubleText: Story = {
  render: args => (
    <Table>
      <TableBody>
        {ROWS.map(row => (
          <TableRow key={row.dataset}>
            <TableCell {...args}>
              <Typography variant="subtitle2" component="div">
                {row.name}
              </Typography>
              <Typography variant="body2" component="div">
                {row.dataset}
              </Typography>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
};

export const MultiLine: Story = {
  render: args => (
    <Table>
      <TableBody>
        <TableRow>
          <TableCell {...args}>Environmental Factors</TableCell>
          <TableCell {...args}>
            Environmental Factors and Respiratory Disease across urban and rural
            populations
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
};

export const States: Story = {
  render: args => (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell {...args}>Default</TableCell>
          <TableCell {...args} error>
            Error
          </TableCell>
          <TableCell {...args} disabled>
            Disabled
          </TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        <TableRow>
          <TableCell {...args}>Text</TableCell>
          <TableCell {...args} error>
            Text
          </TableCell>
          <TableCell {...args} disabled>
            Text
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
};
