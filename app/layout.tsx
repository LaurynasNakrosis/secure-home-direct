import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/header/Header";
import Providers from "@/components/Providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Secure Home Direct",
  description: "Modern ECommerce Website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          <div className=" min-h-screen flex flex-col">
            <Header />
            {children}
            <SpeedInsights />
            <footer className=" footer footer-center p-4 bg-base-300 text-base-content">
              <p>Copyright @ 2024 - All right reserved by Secure Home Direct</p>
            </footer>
          </div>
        </Providers>
      </body>
    </html>
  );
}
