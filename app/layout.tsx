import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Agricoli — Kein Tool. Ein Mentor.",
  description:
    "Die beste Lern-App ist und bleibt nur ein Werkzeug. Agricoli ist der Mentor, der dich kennt, dranbleibt und mit dir denkt.",
  metadataBase: new URL("https://agricoli.de"),
  openGraph: {
    title: "Agricoli — Kein Tool. Ein Mentor.",
    description:
      "Die beste Lern-App ist und bleibt nur ein Werkzeug. Agricoli ist der Mentor, der dich kennt, dranbleibt und mit dir denkt.",
    url: "https://agricoli.de",
    siteName: "Agricoli",
    locale: "de_DE",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          rel="preconnect"
          href="https://cdn.fontshare.com"
          crossOrigin=""
        />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@500,700,800&f[]=satoshi@400,500&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
