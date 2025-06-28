import { createTheme } from "@mui/material";

export const customTheme = createTheme({
  typography: {
    fontFamily: [
      "Poppins", // your custom font
      "sans-serif",
    ].join(","),
  },
});