import type {Metadata} from "next";
import {Inter, JetBrains_Mono} from "next/font/google";
import {NextIntlClientProvider} from "next-intl";
import {Analytics} from "@vercel/analytics/next";

import messages from "@/messages/hu.json";

import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"]
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"]
});

export const metadata: Metadata = {
  title: "Sironic - IT és Villamos infrastruktúra",
  description: "Enterprise hálózatépítés, villamos rendszerek és IoT integráció.",
  applicationName: "Sironic",
  metadataBase: new URL("https://sironic.hu"),
  openGraph: {
    title: "Sironic - IT és Villamos infrastruktúra",
    description: "Enterprise hálózatépítés, villamos rendszerek és IoT integráció.",
    type: "website",
    siteName: "Sironic"
  },
  alternates: {
    canonical: "/"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hu" className="dark">
      <body className={`${inter.variable} ${jetbrainsMono.variable} min-h-screen`}>
        <NextIntlClientProvider locale="hu" messages={messages}>
          {children}
        </NextIntlClientProvider>
        <Analytics />
      </body>
    </html>
  );
}
