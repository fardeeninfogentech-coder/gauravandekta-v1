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

export const metadata = {
  metadataBase: new URL("https://gauravandekta-v1.vercel.app/"),
// gody pxwx qten ftor
  openGraph: {
    title: "Gaurav & Ekta",
    description: "Join as they begin their forever. 7 & 8 February, 2027",
    url: "https://gauravandekta-v1.vercel.app/",
    siteName: "InviteArc",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Gaurav & Ekta",
      },
    ],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Gaurav & Ekta",
    description: "Join as they begin their forever. 7 & 8 February, 2027",
    images: ["/og.jpg"],
  },

  other: {
    "og:image:secure_url": "https://gauravandekta-v1.vercel.app/og.jpg",
    "og:image:type": "image/jpg",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

