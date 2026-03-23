"use client"; // 需要 Framer Motion 动画

import { motion, type Variants } from "framer-motion";
import { Button } from "@/components/ui/button";

// 下载资源数据配置
const resources = [
  {
    id: "resume",
    icon: "📄",
    title: "个人简历",
    desc: "包含教育背景、技能矩阵、项目经历等个人信息的完整简历文档。",
    fileType: "PDF",
    href: "/downloads/resume.pdf",
    gradient: "from-sky-500/10 to-blue-500/10",
    border: "border-sky-200/60 dark:border-sky-800/30",
    btnClass: "gradient-bg text-white shadow-sm hover:shadow-sky-300/30",
    size: "～350KB",
  },
  {
    id: "thesis",
    icon: "🎓",
    title: "毕业设计论文",
    desc: "《基于情感分析的网易云音乐个性化歌曲推荐系统设计与实现》——本科毕业设计全文，包含研究背景、技术方案、实验评估与结论。",
    fileType: "PDF",
    href: "/downloads/thesis.pdf",
    gradient: "from-violet-500/10 to-purple-500/10",
    border: "border-violet-200/60 dark:border-violet-800/30",
    btnClass: "bg-gradient-to-r from-violet-500 to-purple-500 hover:from-violet-600 hover:to-purple-600 text-white shadow-sm hover:shadow-violet-300/30",
    size: "～1.8MB",
  },
];

// 动画变体
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};
const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

export default function ResourcesPage() {
  return (
    <div className="min-h-screen py-16 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">

        {/* 页面标题 */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl font-bold gradient-text inline-block mb-3">
            资源下载
          </motion.h1>
          <motion.p variants={fadeInUp} className="text-zinc-500 dark:text-zinc-500 text-lg">
            个人简历与学术论文
          </motion.p>
        </motion.div>

        {/* 下载卡片网格 */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="grid sm:grid-cols-2 gap-6"
        >
          {resources.map((resource) => (
            <motion.div
              key={resource.id}
              variants={fadeInUp}
              className={`rounded-3xl border ${resource.border} bg-gradient-to-br ${resource.gradient} p-7 flex flex-col gap-5 card-hover`}
              id={`resource-card-${resource.id}`}
            >
              {/* 图标 + 标题行 */}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-4xl block mb-3">{resource.icon}</span>
                  <h2 className="text-xl font-bold text-zinc-800 dark:text-zinc-100">{resource.title}</h2>
                </div>
                {/* 文件类型徽标 */}
                <div className="flex-shrink-0 px-3 py-1 rounded-full bg-white/60 dark:bg-zinc-800/60 border border-zinc-200/60 dark:border-zinc-700/40 text-xs font-bold text-zinc-500 dark:text-zinc-400 self-start">
                  {resource.fileType}
                </div>
              </div>

              {/* 描述文字 */}
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed flex-1">
                {resource.desc}
              </p>

              {/* 文件信息 + 下载按钮 */}
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs text-zinc-400 dark:text-zinc-500">{resource.size}</span>
                <a href={resource.href} target="_blank" rel="noopener noreferrer">
                  <Button
                    className={`rounded-full px-6 font-medium hover:scale-105 transition-all ${resource.btnClass}`}
                    id={`resource-${resource.id}-download`}
                  >
                    ↓ 下载
                  </Button>
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* 说明提示 */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="text-center text-xs text-zinc-400 dark:text-zinc-600 mt-10"
        >
          文件将在新标签页中打开，如需下载请右键另存为。
        </motion.p>

      </div>
    </div>
  );
}
