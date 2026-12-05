import type { Metadata, Viewport } from "next";
import "@fontsource/dm-serif-display/400.css";
import "@fontsource/dm-serif-display/400-italic.css";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/sacramento/400.css";
import "./globals.css";
import { SITE_URL } from "@/lib/data";

const title = "Bakes with Benefits | Filled Cupcakes in Colombo";
const description =
  "Filled cupcakes that flirt back. Nutella, Biscoff, Oreo, Red Velvet, Blueberry, Passion Fruit and Tiramisu, baked in Colombo. Order singles or build your own box of 4, 6 or 12.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  keywords: ["cupcakes Colombo", "filled cupcakes", "cupcake delivery Sri Lanka", "cupcake box Colombo", "Bakes with Benefits"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Bakes with Benefits",
    title,
    description,
    locale: "en_LK",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Cherry-topped filled cupcake from Bakes with Benefits" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#FEF1E0",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
