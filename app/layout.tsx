import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  // Makes app/opengraph-image.jpg resolve to an absolute URL.
  metadataBase: new URL("https://www.sumimasen.id"),
  title: {
    template: "%s | SUMIMASEN",
    default: "SUMIMASEN: latex condoms with personality, from Jakarta",
  },
  description:
    "Five SUMIMASEN latex condoms, from 0.03 mm Ultra Thin to 0.08 mm Ultra Safe. Registered with the Indonesian Ministry of Health, made in an ISO 13485 factory.",
  keywords: [
    "Sumimasen",
    "Sumimasen Tetrajaya Indonesia",
    "Condoms Indonesia",
    "Kondom",
    "Ultra Thin condom",
    "AKL",
  ],
  openGraph: {
    title: "SUMIMASEN: protection, with personality",
    description:
      "Five latex condoms from Jakarta: Ultra Thin, Cool, Dotted, Delay and Ultra Safe.",
    url: "https://www.sumimasen.id",
    siteName: "SUMIMASEN",
    locale: "en_US",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  other: { "site-kind": "other", "page-type": "product" },
};

export const viewport: Viewport = {
  themeColor: "#050609",
  viewportFit: "cover",
};

// Bare shell: the (site) group loads the showcase kit, the (root) group the legacy Tailwind UI.
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-type="product"
      data-radius="soft"
      data-buttons="block"
      data-motion=""
      // the kit's head scripts add m-enter and mo-js classes before React hydrates
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  );
}
