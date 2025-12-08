import { extendTheme } from '@chakra-ui/react';
import tokens from '@contentful/f36-tokens';

import { heading, text, container, button, input } from '@src/theme/components';
import { globalStyle } from '@src/theme/global-style';

const colors = {
  bg: {
    primary: '#FAF8F5',
    secondary: '#EDE8E0',
    tertiary: '#F5F0E8',
    footer: '#2C2C2C',
  },
  text: {
    primary: '#2C2C2C',
    secondary: '#4A4A4A',
    tertiary: '#6B6B6B',
    accent: '#8B7355',
    footer: '#8B8B8B',
    white: '#FAF8F5',
  },
  brand: {
    dark: '#2C2C2C',
    light: '#FAF8F5',
    accent: '#8B7355',
  }
};

export const theme = extendTheme({
  styles: { global: globalStyle },
  f36: tokens,
  colors,
  fonts: {
    body: "'Noto Serif TC', 'Noto Serif SC', serif",
    heading: "'Noto Serif TC', 'Noto Serif SC', serif",
  },
  components: {
    Container: container,
    Button: button,
    Heading: heading,
    Text: text,
    Input: input,
  },
});

export type CustomTheme = typeof theme;
