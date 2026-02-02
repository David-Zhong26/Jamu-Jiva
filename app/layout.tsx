import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jamu Jiva - Drink the Life You Deserve",
  description: "A modern ready-to-drink wellness beverage inspired by traditional Indonesian Jamu, reimagined for everyday life.",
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
