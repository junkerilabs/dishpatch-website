import "./globals.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/footer";
import { baseMetadata } from "@/content/pages";
import { redHatDisplay, redHatText } from "./fonts";

export const metadata: Metadata = baseMetadata();

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${redHatText.variable} ${redHatDisplay.variable}`}
    >
      <body>
        <a href="#main" className="skip btn btn-k">
          Skip to the content
        </a>
        {children}
        <Footer />
      </body>
    </html>
  );
}
