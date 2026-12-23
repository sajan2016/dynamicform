import {
  BoltRounded as BoltRoundedIcon,
  CodeRounded as CodeRoundedIcon,
  LayersRounded as LayersRoundedIcon,
  TuneRounded as TuneRoundedIcon,
} from '@mui/icons-material';
import { Box, Chip, Stack, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { tintedIconSx } from '../../theme/pageStyles';

const features = [
  {
    title: 'Schema-Driven UI',
    description: 'Form fields from JSON configuration',
    icon: CodeRoundedIcon,
  },
  {
    title: 'Dynamic Behavior',
    description: 'Conditional fields, validation and defaults',
    icon: TuneRoundedIcon,
  },
  {
    title: 'Multiple Issue Types',
    description: 'Bug, Task, Story with different forms',
    icon: LayersRoundedIcon,
  },
  {
    title: 'Frontend Only Demo',
    description: 'No API, no database — built for portfolio',
    icon: BoltRoundedIcon,
  },
];

export function LandingIntro() {
  return (
    <Box sx={{ position: 'relative', height: '100%', py: { xs: 1, md: 2 } }}>
      <Chip
        icon={<BoltRoundedIcon />}
        label="Dynamic Issue Form (DDF)"
        sx={{
          mb: 2.5,
          ...tintedIconSx,
          fontWeight: 700,
          '& .MuiChip-icon': { color: 'primary.main' },
        }}
      />
      <Typography variant="h1" sx={{ fontSize: { xs: '2.4rem', md: '3.25rem' }, mb: 2 }}>
        Create an Issue
        <Box component="span" sx={{ display: 'block' }}>
          Dynamically
        </Box>
      </Typography>
      <Typography sx={{ color: 'text.secondary', maxWidth: 420, mb: 4, lineHeight: 1.7 }}>
        A schema-driven, configurable issue form built with Data Driven Forms, Material UI and React.
        Select an issue type and see the form change instantly.
      </Typography>
      <Stack spacing={2.25}>
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <Stack key={feature.title} direction="row" spacing={1.5} alignItems="flex-start">
              <Box
                sx={{
                  width: 36,
                  height: 36,
                  borderRadius: 1.5,
                  display: 'grid',
                  placeItems: 'center',
                  ...tintedIconSx,
                  flexShrink: 0,
                }}
              >
                <Icon fontSize="small" />
              </Box>
              <Box>
                <Typography sx={{ fontWeight: 800 }}>{feature.title}</Typography>
                <Typography sx={{ color: 'text.secondary', fontSize: 14 }}>{feature.description}</Typography>
              </Box>
            </Stack>
          );
        })}
      </Stack>
      <Box
        aria-hidden
        sx={{
          display: { xs: 'none', md: 'block' },
          position: 'absolute',
          left: -40,
          right: -20,
          bottom: -48,
          height: 120,
          background: (theme) =>
            `radial-gradient(120% 80% at 20% 100%, ${alpha(theme.palette.primary.main, 0.16)}, transparent 60%), radial-gradient(90% 70% at 70% 120%, ${alpha(theme.palette.secondary.main, 0.18)}, transparent 55%)`,
          pointerEvents: 'none',
        }}
      />
    </Box>
  );
}
