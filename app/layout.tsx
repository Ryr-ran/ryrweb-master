// 全局布局文件 — 所有页面共享这个布局
// 包含字体加载、主题提供者、导航栏和页脚

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

// 使用 Inter 字体（现代感强、支持中英文混排）
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

// SEO 元数据配置
export const metadata: Metadata = {
  title: "任宇然 | 个人学术主页",
  description: "任宇然的个人学术主页，展示研究项目、个人简历和相关资源。齐鲁工业大学数据科学专业。",
  keywords: ["任宇然", "个人主页", "数据科学", "机器学习", "NLP"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning 防止主题切换时的水合警告
    <html lang="zh-CN" suppressHydrationWarning className={inter.variable}>
      <body>
        {/* ThemeProvider 提供深色/浅色主题切换功能 */}
        <ThemeProvider>
          {/* 固定顶部导航栏 */}
          <Header />
          {/* 主内容区，pt-16 为导航栏留出空间 */}
          <main className="min-h-screen pt-16">
            {children}
          </main>
          {/* 页脚 */}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
