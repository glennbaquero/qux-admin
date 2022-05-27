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
      main: 'rgba(255, 255, 255, 0.56)',
      blackShaft: '#231F1F',
      tondura: '#404040',
      whiteCottonCandy: '#ffffff',
      gray: '#7F7F7F',
    },
    secondary: {
      main: '#FFFFFF',
      blackShaft80: 'rgba(35, 31, 31, 0.8)',
      blackShaft56: 'rgba(35, 31, 31, 0.56)',
      blackShaft32: 'rgba(35, 31, 31, 0.32)',
      gray80: 'rgba(127, 127, 127, 0.80)',
      gray56: 'rgba(127, 127, 127, 0.56)',
      gray32: 'rgba(127, 127, 127, 0.32)',
      tondura80: 'rgba(64, 64, 64, 0.8)',
      tondura56: 'rgba(64, 64, 64, 0.56)',
      tondura32: 'rgba(64, 64, 64, 0.32)',
      cottonCandy80: 'rgba(255, 255, 255, 0.8)',
      cottonCandy56: 'rgba(255, 255, 255, 0.56)',
      cottonCandy32: 'rgba(255, 255, 255, 0.32)',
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
      main: 'rgba(127, 127, 127, 0.32)',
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
        borderColor: 'rgba(255, 255, 255, 0.56)',
      },
      hover: {
        borderColor: 'rgba(255, 255, 255, 0.56)',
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
