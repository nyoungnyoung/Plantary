import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Plantary",
  description: "식물 관리 앱",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-green-50 min-h-screen`}
      >
        <div className="min-h-screen flex flex-col">
          <nav className="bg-white border-b border-green-200 shadow-sm">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center h-16">
                <Link href="/" className="text-2xl font-bold text-green-700 hover:text-green-800 transition-colors">
                  Plantary
                </Link>
                <div className="flex space-x-6">
                  <Link
                    href="/"
                    className="text-gray-700 hover:text-green-700 transition-colors font-medium"
                  >
                    대시보드
                  </Link>
                  <Link
                    href="/logs"
                    className="text-gray-700 hover:text-green-700 transition-colors font-medium"
                  >
                    로그 목록
                  </Link>
                  <Link
                    href="/logs/new"
                    className="text-gray-700 hover:text-green-700 transition-colors font-medium"
                  >
                    로그 작성
                  </Link>
                </div>
              </div>
            </div>
          </nav>
          <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
