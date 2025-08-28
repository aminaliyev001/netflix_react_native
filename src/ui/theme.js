export const colors = {
  black: '#000000',
  nearBlack: '#0b0b0b',
  white: '#FFFFFF',
  gray100: '#F5F5F5',
  gray300: '#D1D1D1',
  gray500: '#9E9E9E',
  gray700: '#616161',
  gray900: '#212121',
  red: '#E50914',
};

export const spacing = (n = 1) => 4 * n;

export const typography = {
  h1: { fontSize: 22, fontWeight: '800', color: colors.white },
  h2: { fontSize: 18, fontWeight: '700', color: colors.white },
  body: { fontSize: 14, color: colors.gray300, lineHeight: 20 },
  small: { fontSize: 12, color: colors.gray500 },
};
