import 'styled-components';

const theme = {
  colors: {
    primary: '#2563EB',
    secondary: '#1D4ED8',
    success: '#16A34A',
    text: '#111827',
    background: '#F9FAFB',
  },
  spacing: (value: number) => `${value * 0.5}rem `,
};


type Theme = typeof theme;

declare module 'styled-components' {
  export interface DefaultTheme extends Theme {}
}