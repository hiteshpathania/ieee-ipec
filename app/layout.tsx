import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IEEE IPEC Student Branch",
  description:
    "IEEE IPEC Student Branch — a community of students building the future through technology and innovation.",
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
