import { createMuiTheme } from '@material-ui/core/styles';

const theme = createMuiTheme({
  palette: {
    primary: {
      main: '#1996d3',
    },
    secondary: {
      main: '#f99b11',
    },
    text: {
      primary: '#546e7f',
      secondary: '#9db0bf',
    },
    background: {
      default: '#ffffff',
    },
  },
  typography: {
    fontFamily: '"Segoe UI", "Helvetica Neue", Arial, sans-serif',
    h4: {
      fontSize: '2rem',
      fontWeight: 700,
    },
    h5: {
      fontSize: '1.5rem',
      fontWeight: 700,
    },
    h6: {
      fontSize: '1.125rem',
      fontWeight: 700,
    },
    button: {
      fontWeight: 700,
    },
  },
  overrides: {
    MuiOutlinedInput: {
      root: {
        borderRadius: 4,
      },
    },
    MuiButton: {
      root: {
        borderRadius: 4,
        boxShadow: 'none',
      },
      contained: {
        boxShadow: 'none',
        '&:hover': {
          boxShadow: 'none',
        },
      },
    },
  },
});

export default theme;
