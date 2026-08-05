import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lei Li | Machine Learning Researcher",
  description:
    "Lei Li is a PhD candidate in Computer Science researching federated learning, efficient deep learning, and mathematical optimization.",
  openGraph: {
    title: "Lei Li | Machine Learning Researcher",
    description:
      "Federated learning, efficient AI, and mathematical optimization.",
    url: "https://leili91.github.io/",
    siteName: "Lei Li",
    type: "website",
    images: [
      {
        url: "https://leili91.github.io/og.png",
        width: 1200,
        height: 630,
        alt: "Lei Li — Federated Learning, Efficient AI, and Mathematical Optimization",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lei Li | Machine Learning Researcher",
    description:
      "Federated learning, efficient AI, and mathematical optimization.",
    images: ["https://leili91.github.io/og.png"],
  },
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
