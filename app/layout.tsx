import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jeff Lu · Real Estate, Finance & AI",
  description: "Jeff Lu — Houston-based commercial real estate and financial analyst. Valuation, financial modeling, quantitative investing and applied AI research.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`antialiased ${inter.className}`}>
        <script dangerouslySetInnerHTML={{__html: "try{var t=localStorage.getItem('jeff-theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t;}catch(e){}"}} />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
