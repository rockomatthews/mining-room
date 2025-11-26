import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#39FF88",
    },
    secondary: {
      main: "#5BC0F8",
    },
    background: {
      default: "#050608",
      paper: "#0F1115",
    },
    text: {
      primary: "#F5F7FA",
      secondary: "#9BA9BE",
    },
  },
  shape: {
    borderRadius: 18,
  },
  typography: {
    fontFamily: "var(--font-geist-sans), 'Inter', sans-serif",
    h1: { fontWeight: 600 },
    h2: { fontWeight: 600 },
    h3: { fontWeight: 600 },
    button: { textTransform: "none", fontWeight: 600 },
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "linear-gradient(135deg, rgba(57,255,136,0.08), rgba(91,192,248,0.04))",
          border: "1px solid rgba(91,192,248,0.2)",
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          border: "1px solid rgba(91,192,248,0.2)",
        },
      },
    },
  },
});

