import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Everything is Structured Output",
  description:
    "How do you let customers customize AI outputs without breaking quality? Controlled customization through layered schemas.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="relative z-[1]">{children}</body>
    </html>
  );
}
