import { DarkModeRounded as DarkModeRoundedIcon, LightModeRounded as LightModeRoundedIcon } from '@mui/icons-material';
import { Box, FormControl, IconButton, InputLabel, MenuItem, Select, Tooltip } from '@mui/material';
import { useAtom } from 'jotai';
import { themeSelectionAtom } from '../../store/boardAtoms';
import { isThemePresetId, themePresets } from '../../theme/themes';

export function ThemeSwitcher() {
  const [selection, setSelection] = useAtom(themeSelectionAtom);
  const nextMode = selection.mode === 'light' ? 'dark' : 'light';

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, flexShrink: 0 }}>
      <FormControl size="small" sx={{ minWidth: { xs: 168, sm: 220 } }}>
        <InputLabel id="app-theme-label">Material UI theme</InputLabel>
        <Select
          labelId="app-theme-label"
          id="app-theme"
          label="Material UI theme"
          value={selection.preset}
          onChange={(event) => {
            const nextPreset = event.target.value;
            if (isThemePresetId(nextPreset)) {
              setSelection((current) => ({ ...current, preset: nextPreset }));
            }
          }}
        >
          {themePresets.map((preset) => (
            <MenuItem key={preset.id} value={preset.id}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box
                  aria-hidden
                  sx={{
                    width: 14,
                    height: 14,
                    borderRadius: '50%',
                    bgcolor: preset.swatch,
                    border: '1px solid',
                    borderColor: 'divider',
                    flexShrink: 0,
                  }}
                />
                {preset.label}
              </Box>
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <Tooltip title={`Switch to ${nextMode} mode`}>
        <IconButton
          color="primary"
          aria-label={`Switch to ${nextMode} mode`}
          onClick={() => setSelection((current) => ({ ...current, mode: nextMode }))}
        >
          {selection.mode === 'light' ? <DarkModeRoundedIcon /> : <LightModeRoundedIcon />}
        </IconButton>
      </Tooltip>
    </Box>
  );
}
