import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// 해당 페이지가 글로벌 레이아웃임.
export const metadata: Metadata = {
  title: "Triangle",
  description: "다양한 작가 다양한 사진",

  openGraph: {
    title: "Triangle",
    description: "다양한 작가 다양한 사진",
    url: "https://sikchang.com",
    type: "website",
    siteName: "Triangle",
    images: [
      {
        url: "https://img.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Triangle 사이트 이미지",
      },
    ],
    locale: "ko_KR",
  },
  twitter: {
    title: "Triangle",
    description: "다양한 작가 다양한 사진",
    images: ["https://img.com/og-image.png"],
    creator: "@creator_handle",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko-KR">
      <body className="antialiased">
        <div className="flex flex-col h-screen">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
