import type { Metadata } from "next";
import "./globals.css";

import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";
import PageContainer from "../components/layout/PageContainer";

export const metadata: Metadata = {
  title: "TradeMind AI",
  description: "Professional Option Trading Assistant",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-zinc-950 text-white">
        <div className="flex h-screen">
          <Sidebar />

          <div className="flex flex-1 flex-col">
            <Header />

            <PageContainer>{children}</PageContainer>
          </div>
        </div>
      </body>
    </html>
  );
}