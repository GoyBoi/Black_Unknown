import "./globals.css";
import type { Metadata } from "next";
import { AuthProvider } from "@/contexts/auth-context";
import { CartProvider } from "@/contexts/cart-context";
import { Footer } from "@/components/footer";
import { Inter } from "next/font/google";
import { Navbar } from "@/components/navbar";
import { ThemeProvider } from "@/contexts/theme-context";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter"
});

export const metadata: Metadata = {
  title: "Black Unknown - The Pulse of African Commerce",
  description: "Discover unique products from South Africa's finest shops and creators. Premium e-commerce platform with local flair.",
  keywords: ["Black Unknown", "South Africa", "e-commerce", "marketplace", "local shops", "ZAR", "online shopping"],
  authors: [{ name: "Black Unknown Team" }],
  icons: {
    icon: "/logo.svg"
  },
  openGraph: {
    title: "Black Unknown - South African Marketplace",
    description: "The pulse of African commerce. Discover unique products from local shops and creators.",
    url: "https://blackunknown.co.za",
    siteName: "Black Unknown",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Black Unknown - South African Marketplace",
    description: "The pulse of African commerce. Discover unique products from local shops and creators."
  }
};

export default function RootLayout({
  children


}: Readonly<{children: React.ReactNode;}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} font-sans antialiased bg-background text-foreground`}>

        <ThemeProvider>
          <AuthProvider>
            <CartProvider>
              <div className="min-h-screen flex flex-col">
                <Navbar />
                <main className="flex-1">
                  {children}
                </main>
                <Footer />
              </div>
              <Toaster />
            </CartProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>);

}