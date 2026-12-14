import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const sans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });
const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-cormorant" });

export const metadata: Metadata = {
  title: "Amara & William — Wedding Invitation",
    description: "A cinematic, intimate wedding invitation for Amara and William in Malé on 19 June 2027.",
  openGraph: {
    title: "Amara & William — Wedding Invitation",
    description: "Join Amara and William in Malé on 19 June 2027.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="site-background">
      <body className={`${sans.variable} ${serif.variable}`}>{children}</body>
    </html>
  );
}
