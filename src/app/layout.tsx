import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kalakopi - Direct from Indonesian Farmers",
  description: "Exceptional coffee sourced sustainably from Indonesian farmers",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}