import { Toaster } from "sonner";

import ChatBubble from "@/components/common/ChatBubble";
import Footer from "@/components/common/Footer";
import Navbar from "@/components/common/Navbar";
import OnekoCat from "@/components/common/OnekoCat";
import { ThemeProvider } from "@/components/common/ThemeProviders";
import { generateMetadata as getMetadata } from "@/config/Meta";

import "./globals.css";

export const metadata = getMetadata("/");

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-hanken-grotesk antialiased">
        <div className="mx-auto flex min-h-dvh max-w-200 flex-col">
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <Toaster />

            <Navbar />
            {/* Grows to fill short pages so the footer stays at the bottom */}
            <div className="flex-1">{children}</div>
            <OnekoCat />
            <Footer />
            <ChatBubble />
          </ThemeProvider>
        </div>
      </body>
    </html>
  );
}
