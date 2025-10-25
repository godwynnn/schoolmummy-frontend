import { createTheme } from "@mui/material";

export const customTheme = createTheme({
  typography: {
    fontFamily: [
      "Poppins", // your custom font
      "sans-serif",
    ].join(","),
  },
   palette: {
    primary: {
      main: "#008080", // Teal
      light: "#33a0a0",
      dark: "#005f5f",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#000000", // optional orange secondary
    },
  }
});