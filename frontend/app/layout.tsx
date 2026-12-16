import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Myanmar Takraw TV",
  description: "Live sepak takraw, replays, fixtures and results.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
