const baselightTheme = {
    direction: 'ltr',
    palette: {
      primary: {
        main: '#2C1538',
        light: '#4B304C',
        dark: '#1D0E26',
      },
      secondary: {
        main: '#49BEFF',
        light: '#E8F7FF',
        dark: '#23afdb',
      },
      success: {
  main: '#079455',       // Base color (medium green)
  light: '#E6FFFA',      // Very light mint tint for backgrounds or subtle highlights
  dark: '#05663C',       // Deep forest green for hover/pressed states
  contrastText: '#ffffff' // White text for readability on main/dark
},
      info: {
        main: '#539BFF',
        light: '#EBF3FE',
        dark: '#1682d4',
        contrastText: '#ffffff',
      },
      error: {
        main: '#ec2d30',
        light: '#FDEDE8',
        dark: '#b21e1f',
        contrastText: '#ffffff',
      },
      warning: {
        main: '#FFAE1F',
        light: '#FEF5E5',
        dark: '#ae8e59',
        contrastText: '#ffffff',
      },
      purple: {
        A50: '#EBF3FE',
        A100: '#6610f2',
        A200: '#557fb9',
      },
      grey: {
        100: '#F2F6FA',
        200: '#EAEFF4',
        300: '#DFE5EF',
        400: '#919eab33',
        500: '#5A6A85',
        600: '#2A3547',
      },
      text: {
        primary: '#2A3547',
        secondary: '#637381',
      },
      action: {
        disabledBackground: 'rgba(73,82,88,0.12)',
        hoverOpacity: 0.02,
        hover: '#f6f9fc',
      },
      divider: '#e5eaef',
      background: {
        default: '#fafafa',
        dark: '#F2F6FA',
        paper: '#ffffff',
      },
    },
  };
  
  const baseDarkTheme = {
    direction: 'ltr',
    palette: {
      primary: {
        main: '#2C1538',
        light: '#4B304C',
        dark: '#1D0E26',
      },
      secondary: {
        main: '#777e89',
        light: '#1C455D',
        dark: '#173f98',
      },
      success: {
  main: '#079455',       // Base color (medium green)
  light: '#E6FFFA',      // Very light mint tint for backgrounds or subtle highlights
  dark: '#05663C',       // Deep forest green for hover/pressed states
  contrastText: '#ffffff' // White text for readability on main/dark
},
      info: {
        main: '#539BFF',
        light: '#223662',
        dark: '#1682d4',
        contrastText: '#ffffff',
      },
      error: {
        main: '#ec2d30',
        light: '#f37674',
        dark: '#b21e1f',
        contrastText: '#ffffff',
      },
      warning: {
        main: '#FFAE1F',
        light: '#4D3A2A',
        dark: '#ae8e59',
        contrastText: '#ffffff',
      },
      purple: {
        A50: '#EBF3FE',
        A100: '#6610f2',
        A200: '#557fb9',
      },
      grey: {
        100: '#333F55',
        200: '#465670',
        300: '#919eab33',
        400: '#DFE5EF',
        500: '#EAEFF4',
        600: '#F2F6FA',
      },
      text: {
        primary: '#EAEFF4',
        secondary: '#919EAB',
      },
      action: {
        disabledBackground: 'rgba(73,82,88,0.12)',
        hoverOpacity: 0.02,
        hover: '#333F55',
      },
      divider: '#333F55',
      background: {
        default: '#141a21',
        dark: '#171c23',
        paper: '#1C252E',
      },
    },
  };
  
  export { baseDarkTheme, baselightTheme };
  