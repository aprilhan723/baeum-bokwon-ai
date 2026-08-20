import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://baeum-bokwon-ai.vercel.app"),
  title: {
    default: "배움복원 AI",
    template: "%s | 배움복원 AI",
  },
  description:
    "나라가 바뀌어도 아이의 배움을 0으로 만들지 않는 중도입국 학생 학습이력 복원 서비스 PoC",
  openGraph: {
    title: "배움복원 AI",
    description: "처음 온 아이는 처음부터 배운 아이가 아닙니다.",
    type: "website",
    locale: "ko_KR",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f5f2ea",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
