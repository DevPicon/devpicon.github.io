import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../styles/globals.css";
import GoogleAnalytics from "@/components/GoogleAnalytics";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/devpicon-icon-light.png', sizes: '64x64', type: 'image/png', media: '(prefers-color-scheme: light)' },
      { url: '/devpicon-icon-dark.png', sizes: '64x64', type: 'image/png', media: '(prefers-color-scheme: dark)' },
    ],
  },
  title: "Armando Picón | Mobile Developer & Content Creator",
  description: "Android Engineer, Technical Leader, Speaker, Designer, and Content Creator",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <body className={inter.className}>
        <GoogleAnalytics />
        {children}
      </body>
    </html>
  );
}
