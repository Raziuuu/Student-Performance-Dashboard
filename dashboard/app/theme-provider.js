"use client";

import React from "react";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";

const theme = createTheme({
  palette: {
    mode: "dark",
    background: {
      default: "#0b0f14",
      paper: "#0f1620",
    },
    primary: { main: "#ff9800" },
    info: { main: "#00d1ff" },
    success: { main: "#7be495" },
    warning: { main: "#ffb347" },
    text: {
      primary: "#e6eef6",
      secondary: "#a8b3c5",
    },
  },
  typography: {
    fontFamily: "Inter, Roboto, Arial",
    h4: { fontWeight: 700 },
    h6: { fontWeight: 600 },
  },
  components: {
    MuiCard: {
      defaultProps: { elevation: 3 },
      styleOverrides: {
        root: {
          borderRadius: 14,
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.02) 0%, rgba(255,255,255,0.01) 100%)",
          boxShadow:
            "0 6px 18px rgba(2,6,23,0.6), inset 0 1px 0 rgba(255,255,255,0.02)",
        },
      },
    },
  },
});

export function Providers({ children }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
