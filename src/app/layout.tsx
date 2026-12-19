import type { Metadata } from "next";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import { CookieBanner } from "@/components/CookieBanner";
import "./globals.css";

const sans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.assilaghi.it"),
  title: {
    default: "Assilaghi | Agenzia assicurativa a Gavirate e Luino",
    template: "%s | Assilaghi",
  },
  description:
    "Agenzia assicurativa a Gavirate e Luino, sul Lago Maggiore, dal 2007. Consulenza per privati e imprese, sedi e orari, trasparenza IVASS.",
  icons: { icon: "/logo-monogram.png", apple: "/apple-touch-icon.png" },
  openGraph: {
    locale: "it_IT",
    siteName: "Assilaghi",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it">
      <body className={`${sans.variable} ${serif.variable}`}>
        <a className="skip-link" href="#contenuto">
          Vai al contenuto
        </a>
        {children}
        <CookieBanner />
      </body>
    </html>
  );
}
