import type { Metadata, Viewport } from "next";
import { Inter_Tight, Onest } from "next/font/google";
import "./globals.css";

const display = Inter_Tight({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-display" });
const text = Onest({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-text" });

export const metadata: Metadata = {
  title: "Luca Anequini, desenvolvedor full-stack",
  description: "Luca Anequini, desenvolvedor full-stack. Produtos web inteiros, da interface à API ao banco de dados.",
  icons: {
    icon: '/logo.svg'
  }
};

export const viewport: Viewport = {
  themeColor: "#f5f2ed",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${text.variable}`}>
      <body>
        {children}
      </body>
    </html>
  );
}
