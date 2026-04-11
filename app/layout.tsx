import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pantry Chef",
  description: "Поиск рецептов по ингредиентам",
};

const RootLayout = ({ children }: { children: React.ReactNode }) => (
  <html lang="ru" suppressHydrationWarning>
    <body className={`${inter.variable} font-sans antialiased`}>
      {children}
    </body>
  </html>
);

export default RootLayout;
