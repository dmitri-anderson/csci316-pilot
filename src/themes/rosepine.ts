/**
 * Rosé Pine Theme
 * https://rosepinetheme.com/palette/
 *
 * All natural pine, faux fur and a bit of soho vibes for the classy minimalist.
 */

export type RosePineVariant = 'main' | 'moon' | 'dawn';

export interface RosePineColors {
  // Backgrounds
  base: string;
  surface: string;
  overlay: string;

  // Foregrounds
  muted: string;
  subtle: string;
  text: string;

  // Accent Colors
  love: string;
  gold: string;
  rose: string;
  pine: string;
  foam: string;
  iris: string;

  // Highlights
  highlightLow: string;
  highlightMed: string;
  highlightHigh: string;
}

export interface RosePineTheme extends RosePineColors {
  name: RosePineVariant;
  isDark: boolean;
}

/**
 * Rosé Pine (Main) - Default dark variant
 * Primary background with warm undertones
 */
export const rosePineMain: RosePineTheme = {
  name: 'main',
  isDark: true,

  // Backgrounds
  base: '#191724',
  surface: '#1f1d2e',
  overlay: '#26233a',

  // Foregrounds
  muted: '#6e6a86',
  subtle: '#908caa',
  text: '#e0def4',

  // Accent Colors
  love: '#eb6f92',    // Errors, deleted files, terminal red
  gold: '#f6c177',    // Warnings, terminal yellow, strings
  rose: '#ebbcba',    // Modified files, terminal cyan, booleans, functions
  pine: '#31748f',    // Renamed files, terminal green, conditionals, keywords
  foam: '#9ccfd8',    // Info, Git additions, terminal blue, keys, tags, types
  iris: '#c4a7e7',    // Hints, links, terminal magenta, methods, parameters

  // Highlights
  highlightLow: '#21202e',
  highlightMed: '#403d52',
  highlightHigh: '#524f67',
};

/**
 * Rosé Pine Moon - Darker variant with cooler undertones
 * More contrast than main, better for low-light environments
 */
export const rosePineMoon: RosePineTheme = {
  name: 'moon',
  isDark: true,

  // Backgrounds
  base: '#232136',
  surface: '#2a273f',
  overlay: '#393552',

  // Foregrounds
  muted: '#6e6a86',
  subtle: '#908caa',
  text: '#e0def4',

  // Accent Colors
  love: '#eb6f92',
  gold: '#f6c177',
  rose: '#ea9a97',
  pine: '#3e8fb0',
  foam: '#9ccfd8',
  iris: '#c4a7e7',

  // Highlights
  highlightLow: '#2a283e',
  highlightMed: '#44415a',
  highlightHigh: '#56526e',
};

/**
 * Rosé Pine Dawn - Light variant
 * Warm, paper-like background for daytime use
 */
export const rosePineDawn: RosePineTheme = {
  name: 'dawn',
  isDark: false,

  // Backgrounds
  base: '#faf4ed',
  surface: '#fffaf3',
  overlay: '#f2e9e1',

  // Foregrounds
  muted: '#9893a5',
  subtle: '#797593',
  text: '#575279',

  // Accent Colors
  love: '#b4637a',
  gold: '#ea9d34',
  rose: '#d7827e',
  pine: '#286983',
  foam: '#56949f',
  iris: '#907aa9',

  // Highlights
  highlightLow: '#f4ede8',
  highlightMed: '#dfdad9',
  highlightHigh: '#cecacd',
};

/**
 * All Rosé Pine themes
 */
export const rosePineThemes: Record<RosePineVariant, RosePineTheme> = {
  main: rosePineMain,
  moon: rosePineMoon,
  dawn: rosePineDawn,
};

/**
 * Get a theme by variant name
 */
export function getRosePineTheme(variant: RosePineVariant): RosePineTheme {
  return rosePineThemes[variant];
}

/**
 * Apply a Rosé Pine theme variant to the document
 */
export function applyRosePineTheme(variant: RosePineVariant): void {
  document.documentElement.setAttribute('data-theme', variant);
}

/**
 * Get the current theme variant from the document
 */
export function getCurrentRosePineVariant(): RosePineVariant {
  const theme = document.documentElement.getAttribute('data-theme');
  if (theme === 'moon' || theme === 'dawn') return theme;
  return 'main';
}

/**
 * CSS variable names for easy reference
 */
export const rosePineCSSVars = {
  // Backgrounds
  base: '--rp-base',
  surface: '--rp-surface',
  overlay: '--rp-overlay',

  // Foregrounds
  muted: '--rp-muted',
  subtle: '--rp-subtle',
  text: '--rp-text',

  // Accent Colors
  love: '--rp-love',
  gold: '--rp-gold',
  rose: '--rp-rose',
  pine: '--rp-pine',
  foam: '--rp-foam',
  iris: '--rp-iris',

  // Highlights
  highlightLow: '--rp-highlight-low',
  highlightMed: '--rp-highlight-med',
  highlightHigh: '--rp-highlight-high',

  // Semantic Aliases
  bgPrimary: '--rp-bg-primary',
  bgSecondary: '--rp-bg-secondary',
  bgTertiary: '--rp-bg-tertiary',
  fgPrimary: '--rp-fg-primary',
  fgSecondary: '--rp-fg-secondary',
  fgMuted: '--rp-fg-muted',
  accentPrimary: '--rp-accent-primary',
  accentSecondary: '--rp-accent-secondary',
  error: '--rp-error',
  warning: '--rp-warning',
  success: '--rp-success',
  info: '--rp-info',
  link: '--rp-link',
  border: '--rp-border',
  selection: '--rp-selection',
  cursorLine: '--rp-cursor-line',
} as const;

export default rosePineThemes;

