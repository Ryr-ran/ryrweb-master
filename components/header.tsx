"use client"; // 这是客户端组件，因为需要处理菜单开关、滚动检测等交互

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

// 导航链接配置 — 方便后续增减页面
const navLinks = [
  { href: "/", label: "首页" },
  { href: "/projects", label: "项目" },
  { href: "/resources", label: "资源" },
];

export const Header = () => {
  // 控制移动端菜单是否展开
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // 控制滚动后导航栏背景是否更改（增加玻璃拟态效果）
  const [isScrolled, setIsScrolled] = useState(false);
  // 获取当前路由路径，用于高亮当前页面的导航链接
  const pathname = usePathname();

  // 监听页面滚动，超过 20px 后给导航栏添加背景模糊效果
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 监听键盘 ESC 键 — 方便用户快速关闭移动端菜单
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    // 打开移动菜单时禁止页面内容滚动
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isMenuOpen]);

  // 路由变化时自动关闭移动端菜单
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-16 transition-all duration-300 ${
        isScrolled
          ? "bg-sky-50/80 dark:bg-zinc-900/80 backdrop-blur-md border-b border-sky-200/50 dark:border-white/10 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-full">
        
        {/* Logo / 品牌名 — 点击回首页 */}
        <Link
          href="/"
          className="text-xl font-bold gradient-text hover:opacity-80 transition-opacity"
        >
          任宇然
        </Link>

        {/* 桌面端导航链接（md 及以上屏幕显示） */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                pathname === link.href
                  ? "text-sky-600 dark:text-sky-400 bg-sky-100/60 dark:bg-sky-900/30"
                  : "text-zinc-600 dark:text-zinc-400 hover:text-sky-600 dark:hover:text-sky-400 hover:bg-sky-100/40 dark:hover:bg-sky-900/20"
              }`}
            >
              {link.label}
            </Link>
          ))}
          {/* 主题切换按钮 */}
          <div className="ml-2">
            <ThemeToggle />
          </div>
        </div>

        {/* 移动端：主题切换 + 汉堡菜单按钮 */}
        <div className="md:hidden flex items-center gap-2">
          <ThemeToggle />
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="切换导航菜单"
            className="p-2 rounded-lg text-zinc-600 dark:text-zinc-400 hover:bg-sky-100/50 dark:hover:bg-zinc-800/50 transition-colors"
          >
            {/* 汉堡图标 — 打开时变成 X */}
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* 移动端菜单遮罩层 — 点击遮罩关闭菜单 */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 top-16 bg-black/20 backdrop-blur-sm md:hidden"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      {/* 移动端菜单内容区 — 从右侧滑入 */}
      <div
        className={`md:hidden fixed top-16 right-0 w-64 h-[calc(100vh-4rem)] bg-sky-50/95 dark:bg-zinc-900/95 backdrop-blur-md shadow-xl border-l border-sky-200/50 dark:border-white/10 transition-transform duration-300 ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                pathname === link.href
                  ? "text-sky-600 dark:text-sky-400 bg-sky-100 dark:bg-sky-900/30"
                  : "text-zinc-600 dark:text-zinc-400 hover:text-sky-600 dark:hover:text-sky-400 hover:bg-sky-100/60 dark:hover:bg-zinc-800/50"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
};
