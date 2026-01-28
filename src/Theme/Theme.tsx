import { merge } from 'lodash';
import { createTheme } from '@mui/material/styles';
import { useAppSelector } from '@/store/store';
import { type RootState } from '@/store/store';
import components from './Components';
import typography from './Typography';
import { shadows, darkshadows } from './Shadows';
// import { DarkThemeColors } from './DarkThemeColors';
// import { LightThemeColors } from './LightThemeColors';
import { baseDarkTheme, baselightTheme } from './DefaultColors';
import ThemeColors from './ThemeColors';
import * as locales from '@mui/material/locale';

export const BuildTheme = (config: any = {}) => {
  // const themeOptions = LightThemeColors.find((theme) => theme.name === config.theme);
  // const darkthemeOptions = DarkThemeColors.find((theme) => theme.name === config.theme);
  const customizer = useAppSelector((state: RootState) => state.customizer);
  const defaultTheme = customizer.activeMode === 'dark' ? baseDarkTheme : baselightTheme;
  const defaultShadow = customizer.activeMode === 'dark' ? darkshadows : shadows;
  const themeOptions = ThemeColors.find((theme) => theme.name === customizer.activeTheme);
  
  const baseMode = {
    palette: {
      mode: customizer.activeMode,
    },
    shape: {
      borderRadius: customizer.borderRadius,
    },
    shadows: defaultShadow,
    typography: {
        ...typography,
        fontFamily: customizer.fontFamily,
    },
  };


  const theme = createTheme(
    merge({}, baseMode, defaultTheme, themeOptions, config, {
      direction: config.direction,
    }),
    locales.enUS // Providing a default locale instead of merging all of them
  )
  theme.components = components(theme);

  return theme;
};

const ThemeSettings = () => {

  const activeTheme = useAppSelector((state: RootState) => state.customizer.activeTheme);
  const theme = BuildTheme({
    theme: activeTheme,
  });


  return theme;
};

export { ThemeSettings };
