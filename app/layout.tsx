import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bharath K | Computer Science Student",
  description:
    "Portfolio of Bharath K, Computer Science Engineering student focused on Java, Spring Boot, backend development and Data Structures & Algorithms.",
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