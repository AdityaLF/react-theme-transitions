import type { Metadata } from "next";
import { Inter, Caveat } from "next/font/google";
import { ThemeScript } from "react-theme-transitions";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });
const caveat = Caveat({ subsets: ["latin"], variable: '--font-caveat' });

export const metadata: Metadata = {
  title: "React Theme Transitions",
  description: "A React library for theme transitions, powered by the View Transition API.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript storageKey="theme" defaultTheme="dark" />
      </head>
      <body className={`${inter.className} ${caveat.variable}`}>
        {children}
      </body>
    </html>
  );
}
