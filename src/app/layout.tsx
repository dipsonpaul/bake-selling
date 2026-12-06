import type { Metadata } from "next";
import { Fraunces, Sora } from "next/font/google";
import { CartProvider } from "@/lib/cart-context";
import { ToastProvider } from "@/components/toast-context";
import { FloatingCart } from "@/components/floating-cart";
import { NavigationLoader } from "@/components/navigation-loader";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
});

const body = Sora({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Jingle Bakes | KCYM Vaduthala",
  description:
    "Pre-order Christmas cakes from KCYM Sacred Heart Church Vaduthala. Jingle Bakes orders are saved to Excel for unit records.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable} font-body`}>
        <CartProvider>
          <ToastProvider>
            <SiteHeader />
            <NavigationLoader />
            <main className="pb-28">{children}</main>
            <FloatingCart />
          </ToastProvider>
        </CartProvider>
      </body>
    </html>
  );
}
