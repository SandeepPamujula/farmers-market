import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Farmers Marketplace",
  description: "A marketplace for farmers and their products",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

