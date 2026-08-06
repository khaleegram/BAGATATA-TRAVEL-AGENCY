import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Agency Core — Travel Itinerary Generator",
  description:
    "Internal travel management and branded itinerary PDF generator",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
