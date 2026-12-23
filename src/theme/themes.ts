import type { Color, PaletteMode } from '@mui/material';
import {
  amber,
  blue,
  blueGrey,
  brown,
  cyan,
  deepOrange,
  deepPurple,
  green,
  grey,
  indigo,
  lightBlue,
  lightGreen,
  lime,
  orange,
  pink,
  purple,
  red,
  teal,
  yellow,
} from '@mui/material/colors';
import { createTheme, type Theme } from '@mui/material/styles';
import { appThemeBase, createDynamicIssueFormTheme } from './theme';

export const themePresetIds = [
  'dynamicIssueForm',
  'mui',
  'red',
  'pink',
  'purple',
  'deepPurple',
  'indigo',
  'blue',
  'lightBlue',
  'cyan',
  'teal',
  'green',
  'lightGreen',
  'lime',
  'yellow',
  'amber',
  'orange',
  'deepOrange',
  'brown',
  'grey',
  'blueGrey',
] as const;

export type ThemePresetId = (typeof themePresetIds)[number];

export interface ThemeSelection {
  preset: ThemePresetId;
  mode: PaletteMode;
}

export interface ThemePreset {
  id: ThemePresetId;
  label: string;
  swatch: string;
}

const materialColorPalettes: Record<Exclude<ThemePresetId, 'dynamicIssueForm' | 'mui'>, Color> = {
  red,
  pink,
  purple,
  deepPurple,
  indigo,
  blue,
  lightBlue,
  cyan,
  teal,
  green,
  lightGreen,
  lime,
  yellow,
  amber,
  orange,
  deepOrange,
  brown,
  grey,
  blueGrey,
};

export const themePresets: ThemePreset[] = [
  { id: 'dynamicIssueForm', label: 'Dynamic Issue Form', swatch: '#5b4dff' },
  { id: 'mui', label: 'Material UI', swatch: '#1976d2' },
  { id: 'red', label: 'Red', swatch: red[500] },
  { id: 'pink', label: 'Pink', swatch: pink[500] },
  { id: 'purple', label: 'Purple', swatch: purple[500] },
  { id: 'deepPurple', label: 'Deep Purple', swatch: deepPurple[500] },
  { id: 'indigo', label: 'Indigo', swatch: indigo[500] },
  { id: 'blue', label: 'Blue', swatch: blue[500] },
  { id: 'lightBlue', label: 'Light Blue', swatch: lightBlue[500] },
  { id: 'cyan', label: 'Cyan', swatch: cyan[700] },
  { id: 'teal', label: 'Teal', swatch: teal[500] },
  { id: 'green', label: 'Green', swatch: green[500] },
  { id: 'lightGreen', label: 'Light Green', swatch: lightGreen[700] },
  { id: 'lime', label: 'Lime', swatch: lime[800] },
  { id: 'yellow', label: 'Yellow', swatch: yellow[800] },
  { id: 'amber', label: 'Amber', swatch: amber[800] },
  { id: 'orange', label: 'Orange', swatch: orange[700] },
  { id: 'deepOrange', label: 'Deep Orange', swatch: deepOrange[500] },
  { id: 'brown', label: 'Brown', swatch: brown[500] },
  { id: 'grey', label: 'Grey', swatch: grey[700] },
  { id: 'blueGrey', label: 'Blue Grey', swatch: blueGrey[500] },
];

export const defaultThemeSelection: ThemeSelection = {
  preset: 'dynamicIssueForm',
  mode: 'light',
};

export function isThemePresetId(value: unknown): value is ThemePresetId {
  return typeof value === 'string' && (themePresetIds as readonly string[]).includes(value);
}

function createMaterialColorTheme(color: Color, mode: PaletteMode): Theme {
  const isDark = mode === 'dark';

  return createTheme({
    ...appThemeBase,
    palette: {
      mode,
      primary: {
        main: isDark ? color[300] : color[700],
        light: color[300],
        dark: color[900],
        contrastText: isDark ? '#111111' : '#ffffff',
      },
      secondary: {
        main: isDark ? color[200] : color[500],
      },
      background: {
        default: isDark ? '#121212' : color[50],
        paper: isDark ? '#1e1e1e' : '#ffffff',
      },
    },
  });
}

export function getAppTheme(selection: ThemeSelection): Theme {
  if (selection.preset === 'dynamicIssueForm') {
    return createDynamicIssueFormTheme(selection.mode);
  }

  if (selection.preset === 'mui') {
    return createTheme({
      ...appThemeBase,
      palette: {
        mode: selection.mode,
      },
    });
  }

  return createMaterialColorTheme(materialColorPalettes[selection.preset], selection.mode);
}
