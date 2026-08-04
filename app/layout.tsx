import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lei Li | Machine Learning Researcher",
  description:
    "Lei Li is a PhD candidate in Computer Science researching federated learning, efficient deep learning, and mathematical optimization.",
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
