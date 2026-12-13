import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.avnikexim.com"),
  title: {
    default: "Avnik Exim International — Indian Exports to USA, UAE, Middle East & Europe",
    template: "%s | Avnik Exim International",
  },
  description:
    "Avnik Exim International exports premium Indian agro produce, spices, textiles, handicrafts and industrial goods by air and sea to the USA, Dubai, Middle East and Europe. Service Beyond Standards.",
  keywords: [
    "Indian exporter",
    "export from India",
    "agro export India",
    "spices export",
    "India to USA shipping",
    "Dubai import export",
    "Avnik Exim",
  ],
  openGraph: {
    title: "Avnik Exim International",
    description:
      "Premium Indian exports by air & sea — USA, Dubai, Middle East & Europe.",
    images: ["/images/logo.png"],
    type: "website",
  },
  icons: {
    icon: "/images/logo.png",
    apple: "/images/logo.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#1a1614",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${sora.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
