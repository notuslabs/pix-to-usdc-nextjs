import type { Metadata } from "next";
import { Providers } from "./providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pix to USDC starter",
  description:
    "Deposit reais with Pix and receive USDC in a self-custodial wallet, then withdraw back to a Pix key. Built on the Notus API.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
