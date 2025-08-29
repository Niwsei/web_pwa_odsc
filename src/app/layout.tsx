// src/app/layout.tsx
import type { Metadata, Viewport  } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Divine Service App',
  description: 'The best service app in the universe',
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  themeColor: '#00d4ff',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <head>
        {/* Standard PWA Tags */}
        <meta name="application-name" content="MyPWA" />
        <meta 
          name="viewport" 
          content="width=device-width, initial-scale=1, viewport-fit=cover" 
        />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="MyPWA" />
        <meta name="description" content="An awesome PWA application built with Next.js" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="theme-color" content="#2dd4bf" />

        <link rel="manifest" href="/manifest.json" />
        
        {/* You can add more icons for Apple devices here */}
        {/* <link rel="apple-touch-icon" href="/icons/touch-icon-iphone.png" /> */}
      </head>
      <body className={inter.className}  >{children}</body>
    </html>
  );
}