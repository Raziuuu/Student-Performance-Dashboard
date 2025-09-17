// app/layout.js
import React from "react";
import "@fontsource/inter/400.css";
import "@fontsource/inter/700.css";
import { Providers } from "./theme-provider";


export const metadata = {
  title: "Performance Dashboard",
  description: "Cognitive Skills & Student Performance Dashboard",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          background:
            "radial-gradient(1200px 600px at 10% 10%, rgba(18,30,48,0.5), transparent), linear-gradient(180deg,#071018 0%, #0b0f14 100%)",
          minHeight: "100vh",
        }}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
