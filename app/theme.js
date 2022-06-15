import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  spacing: 4,
  typography: {
    fontFamily: ['Roboto', 'sans-serif'].join(','),
    fontSize: 13,
    sizes: {
      // custom property
      // base from default 0.875rem = 14px
      xxxs: '0.625rem', // 10px
      xxs: '0.625rem', // 10px
      xxs1: '0.75rem', // 12px
      xs: '0.875rem',
      xs1: '1.13rem', // 18px
      xs2: '1.rem', // 20px

      md: '1.375rem', // 22px
      sm: '1.5rem', // 24px
      sm1: '1.75rem', // 28px
      md1: '1.8rem', // 36px
      md2: '2.5rem', // 40px
      md3: '2rem',
      lg: '3rem', // 48px
      xl: '4.5rem', // 72px
    },
  },
  palette: {
    type: 'dark',
    primary: {
      main: '#ffffff8f',
      blackShaft: '#231F1F',
      tondura: '#404040',
      whiteCottonCandy: '#ffffff',
      gray: '#7F7F7F',
    },
    secondary: {
      main: '#FFFFFF',
      blackShaft80: '#231f1fcc',
      blackShaft56: '#231f1f8f',
      blackShaft32: '#231f1f52',
      gray80: '#7f7f7fcc',
      gray56: '#7f7f7f8f',
      gray32: '#7f7f7f52',
      tondura80: '#404040cc',
      tondura56: '#4040408f',
      tondura32: '#40404052',
      cottonCandy80: '#ffffffcc',
      cottonCandy56: '#ffffff8f',
      cottonCandy32: '#ffffff52',
    },
    success: {
      main: '#20B878',
    },
    warning: {
      main: '#FFB010',
    },
    hover: {
      main: '#404040',
    },
    error: {
      main: '#FF4838',
    },
    disabled: {
      main: '#7f7f7f52',
    },
    active: {
      main: '#ffffff',
    },
  },
  overrides: {
    MuiButton: {
      root: {
        background: '#ffffff',
        color: '#404040',
        borderRadius: '40px',
        fontWeight: 500,
        textTransform: 'none',
        fontSize: 16,
        width: 'auto',
      },
      text: {
        padding: '6px 20px',
      },
    },
    MuiInput: {
      focus: {
        borderColor: '#ffffff8f',
      },
      hover: {
        borderColor: '#ffffff8f',
      },
    },
    MuiPaper: {
      root: {
        backgroundColor: '#231F1F',
      },

      rounded: {
        borderRadius: 14,
      },
    },
  },
});
