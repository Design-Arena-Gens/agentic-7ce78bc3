export const metadata = {
  title: "Nova ? Minimal Startup",
  description:
    "A minimalistic, creative landing page for modern startups. Built with Next.js.",
  openGraph: {
    title: "Nova ? Minimal Startup",
    description:
      "A minimalistic, creative landing page for modern startups. Built with Next.js.",
    url: "https://agentic-7ce78bc3.vercel.app",
    siteName: "Nova",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Nova ? Minimal Startup"
      }
    ],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Nova ? Minimal Startup",
    description:
      "A minimalistic, creative landing page for modern startups. Built with Next.js.",
    images: ["/og.png"]
  },
  icons: {
    icon: "/favicon.svg"
  }
};

import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}

