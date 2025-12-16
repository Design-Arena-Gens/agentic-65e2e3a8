import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LUX/FRAME агент — фото и видео под ключ",
  description:
    "Агентство фотографа и видеографа с персональным агентом: концепция, продакшн и монтаж для брендов, событий и частных клиентов.",
  metadataBase: new URL("https://agentic-65e2e3a8.vercel.app"),
  openGraph: {
    title: "LUX/FRAME агент",
    description:
      "Фото и видео продакшн с персональным агентом. Команда для брендов, свадеб и портретных историй.",
    url: "https://agentic-65e2e3a8.vercel.app",
    siteName: "LUX/FRAME агент",
    locale: "ru_RU",
    type: "website",
  },
  alternates: {
    canonical: "https://agentic-65e2e3a8.vercel.app",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className={`${geistSans.variable} ${geistMono.variable} bg-black text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}
