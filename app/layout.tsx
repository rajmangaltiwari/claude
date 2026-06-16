import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DEEBUG MISSION LOBBY",
  description: "PUBG-style battle royale game lobby",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full overflow-hidden">
      <body className="h-full overflow-hidden">{children}</body>
    </html>
  );
}
