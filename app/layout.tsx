import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

import { MonthProvider } from "@/context/MonthContext";
import { FinanceProvider } from "@/context/FinanceContext";
import { CategoryProvider } from "@/context/CategoryContext";
import { PaymentProvider } from "@/context/PaymentContext";
import { AccountProvider } from "@/context/AccountContext";

import BottomNavigation from "@/components/navigation/BottomNavigation";

const geist = Geist({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Orbe",
  description: "Seu universo financeiro.",

  applicationName: "Orbe",

  manifest: "/manifest.json",

  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Orbe",
  },

  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#234E70",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={geist.className}>
        <MonthProvider>
          <FinanceProvider>
            <CategoryProvider>
              <PaymentProvider>
                <AccountProvider>
                  <div className="min-h-screen bg-[#F4F6F8] pb-28 text-slate-900">
                    {children}
                  </div>

                  <BottomNavigation />
                </AccountProvider>
              </PaymentProvider>
            </CategoryProvider>
          </FinanceProvider>
        </MonthProvider>
      </body>
    </html>
  );
}