import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ??
    requestHeaders.get("host") ??
    "localhost:3000";
  const protocol =
    requestHeaders.get("x-forwarded-proto") ??
    (host.startsWith("localhost") ? "http" : "https");
  const socialImage = `${protocol}://${host}/og.png`;

  return {
    title: "雨果AI 店长｜把经营目标变成被验证的结果",
    description:
      "面向 Amazon 美国站卖家的本地优先 AI 经营工作台。理解店铺上下文，生成可审阅方案，授权后执行，并回读验证结果。",
    keywords: ["雨果AI", "AI 店长", "Amazon 运营", "跨境电商 AI", "AI COO"],
    openGraph: {
      title: "雨果AI 店长｜让 AI 开始经营，而不只是回答",
      description:
        "从经营目标到可审阅方案、受控执行与回读核验，一个真正能交付的 AI 经营工作台。",
      type: "website",
      locale: "zh_CN",
      images: [{ url: socialImage, width: 1536, height: 1024, alt: "雨果AI 店长" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "雨果AI 店长｜让 AI 开始经营，而不只是回答",
      description: "面向 Amazon 美国站卖家的本地优先 AI 经营工作台。",
      images: [socialImage],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
