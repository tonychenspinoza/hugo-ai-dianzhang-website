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
  const socialImage = `${protocol}://${host}/og-v3.png`;

  return {
    title: "雨果AI 店长｜卖家版 Codex，让运营自动运行",
    description:
      "面向 Amazon 卖家的 AI 操作系统：统一店铺、广告、ERP、物流、知识与任务，提供 Seller Skills、MCP 生态与生产级 Seller Harness。",
    keywords: ["雨果AI", "AI 店长", "卖家版 Codex", "Amazon 运营自动化", "跨境电商 AI", "AI COO", "Seller Harness"],
    alternates: {
      languages: {
        "zh-CN": "/",
        "en-US": "/en",
      },
    },
    openGraph: {
      title: "雨果AI 店长｜卖家版 Codex，让运营自动运行",
      description:
        "一个平台连接店铺、广告、ERP、知识、任务与卖家生态。AI 规划、执行并回读验证。",
      type: "website",
      locale: "zh_CN",
      images: [{ url: socialImage, width: 1672, height: 941, alt: "雨果AI 店长：卖家版 Codex，让运营自动运行" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "雨果AI 店长｜卖家版 Codex，让运营自动运行",
      description: "面向 Amazon 卖家的生产级 AI 操作系统。",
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
