import { createTheme } from '@mui/material/styles';

export const DarkTheme = createTheme({
  palette: {
    primary: {
      main: '#1E90FF',
      dark: '#1565C0',
      light: '#64B5F6',
      contrastText: '#ffffff'
    },
    secondary: {
      main: '#9B59B6',     
      dark: '#6A1B9A',      
      light: '#BA68C8',     
      contrastText: '#ffffff'
    },
    background: {
      default: '#202124',
      paper: '#303134'
    },
    text: {
      primary: '#ffffff',
      secondary: '#B0B0B0'
    },
    error: {
      main: '#E74C3C',
    },
    success: {
      main: '#2ECC71',
    },
    warning: {
      main: '#E67E22',
    }
  }
})
