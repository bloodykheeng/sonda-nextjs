import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sonda | Turn Your Social Media Into Funding Success",
  description:
    "Sonda helps creators, influencers, and changemakers raise funds seamlessly through social media. Create campaigns, share with your audience, and collect payments instantly.",
  keywords: [
    "Sonda",
    "fundraising",
    "social media campaigns",
    "creator economy",
    "crowdfunding",
    "influencer fundraising",
    "mobile money payments",
  ],
  authors: [{ name: "Sonda Team" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
