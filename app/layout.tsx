import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
// NOTE: We import from @/context because your tsconfig likely maps @ to root
import { AuthProvider } from "@/context/AuthContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "GET Miles | B2B Rewards",
  description: "The Rove Miles for Indonesia",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}