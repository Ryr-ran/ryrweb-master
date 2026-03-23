// 页脚组件 — 显示在所有页面底部

import Link from "next/link";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-sky-200/50 dark:border-white/10 bg-sky-50/50 dark:bg-zinc-900/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* 左侧：版权信息 */}
          <div className="text-sm text-zinc-500 dark:text-zinc-500 text-center md:text-left">
            <p>© {currentYear} 任宇然. 保留所有权利。</p>
            <p className="mt-1 text-xs">齐鲁工业大学 · 数据科学</p>
          </div>

          {/* 中间：快速链接 */}
          <div className="flex items-center gap-6 text-sm text-zinc-500 dark:text-zinc-500">
            <Link href="/projects" className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors">
              项目
            </Link>
            <Link href="/resources" className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors">
              资源
            </Link>
          </div>

          {/* 右侧：邮箱联系 */}
          <div className="flex items-center gap-3">
            <a
              href="mailto:renyrnn@163.com"
              aria-label="发送邮件"
              className="p-2 rounded-lg text-zinc-400 hover:text-sky-600 dark:hover:text-sky-400 hover:bg-sky-100/50 dark:hover:bg-zinc-800/50 transition-all"
            >
              {/* 邮箱图标 */}
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
