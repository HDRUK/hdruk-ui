import { Box, Stack, Typography } from "@mui/material";
import { ENTITY_ICONS, ICON_NAMES } from "../../icons";
import { Icon } from "./Icon";
import type { Entity } from "../../icons";
import type { Meta, StoryObj } from "@storybook/react-vite";

/**
 * Thin wrapper around MUI `Icon` pinned to the **Material Symbols Rounded**
 * font. `name` is limited to the design system's icon reference below;
 * `ICON_NAMES`, `IconName` and `ENTITY_ICONS` are exported from the
 * server-safe `@hdruk/ui/icons` entry. The face is not loaded by default —
 * pass `loadIconFont` to `HdrukUiProvider`, or load it in the app with the
 * `FILL` axis as `0..1` so `filled` renders. If you see the literal name as
 * text instead of a glyph, neither has happened.
 */
const meta: Meta<typeof Icon> = {
  component: Icon,
  title: "Components/Icon",
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Icon>;

export const Default: Story = {
  args: {
    name: "search",
  },
};

export const Sizes: Story = {
  render: () => (
    <Stack direction="row" gap={2} alignItems="center">
      <Icon name="search" fontSize="small" />
      <Icon name="search" fontSize="medium" />
      <Icon name="search" fontSize="large" />
    </Stack>
  ),
};

export const Colours: Story = {
  render: () => (
    <Stack direction="row" gap={2} alignItems="center">
      <Icon name="favorite" color="primary" />
      <Icon name="favorite" color="secondary" />
      <Icon name="favorite" color="error" />
      <Icon name="favorite" color="action" />
      <Icon name="favorite" color="disabled" />
    </Stack>
  ),
};

export const Filled: Story = {
  render: () => (
    <Stack direction="row" gap={2} alignItems="center">
      <Icon name="bookmark" />
      <Icon name="bookmark" filled />
      <Icon name="star" />
      <Icon name="star" filled />
    </Stack>
  ),
};

export const IconReference: Story = {
  render: () => (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
        gap: 2,
      }}>
      {ICON_NAMES.map(name => (
        <Stack key={name} direction="row" alignItems="center" gap={1}>
          <Icon name={name} />
          <Typography variant="caption">{name}</Typography>
        </Stack>
      ))}
    </Box>
  ),
};

const ENTITY_LABELS: Record<Entity, string> = {
  dataset: "Datasets",
  dataUse: "Data Use",
  collection: "Collections/Network",
  publication: "Publications",
  dataCustodian: "Data Custodians",
  library: "Library",
  integration: "Integrations",
  metadataOnboarding: "Metadata onboarding",
  alliance: "The Alliance",
  cohortDiscovery: "Cohort Discovery",
  safePeopleRegistry: "Safe People Registry",
  dataAccessRequest: "Data Access Requests",
};

export const Entities: Story = {
  render: () => (
    <Stack gap={2}>
      {(Object.keys(ENTITY_ICONS) as Entity[]).map(entity => (
        <Stack key={entity} direction="row" alignItems="center" gap={1.5}>
          <Icon name={ENTITY_ICONS[entity]} />
          <Typography>{ENTITY_LABELS[entity]}</Typography>
          <Typography variant="caption" color="text.secondary">
            {ENTITY_ICONS[entity]}
          </Typography>
        </Stack>
      ))}
    </Stack>
  ),
};
