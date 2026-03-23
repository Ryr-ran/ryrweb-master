"use client"; // 需要 Framer Motion 动画

import { motion, type Variants } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

// 所有项目数据（3个）
const projects = [
  {
    id: "thesis",
    icon: "🎵",
    title: "基于情感分析的网易云音乐个性化推荐系统",
    subtitle: "本科毕业设计",
    type: "毕业设计",
    year: "2025",
    typeColor: "border-sky-300 dark:border-sky-700 text-sky-600 dark:text-sky-400",
    tags: ["Python", "机器学习", "NLP", "Flask", "情感分析", "推荐系统"],
    gradient: "from-sky-500/8 to-blue-500/8 dark:from-sky-900/20 dark:to-blue-900/20",
    border: "border-sky-200/60 dark:border-sky-800/30",
    highlights: [
      "基于 Python 爬虫采集网易云音乐热门歌曲及用户评论（20,000+ 条数据）",
      "融合 SnowNLP、情感词典、情感短语识别的混合策略进行情感标注",
      "对比评估朴素贝叶斯、SVM、随机森林三种算法，随机森林达到 83.52% 准确率",
      "设计三层匹配机制（情感类别 + 情感强度 + 多样性因子）实现个性化推荐",
      "基于 Flask 构建 Web 应用，集成词云图、混淆矩阵等数据可视化功能",
    ],
    techDetails: [
      { label: "后端框架", value: "Python / Flask" },
      { label: "机器学习", value: "Scikit-learn" },
      { label: "NLP 工具", value: "Jieba / SnowNLP" },
      { label: "数据处理", value: "Pandas / NumPy" },
      { label: "可视化", value: "Matplotlib / WordCloud" },
    ],
    downloadHref: "/downloads/thesis.pdf",
    downloadLabel: "📄 下载毕设论文",
  },
  {
    id: "mylibpro",
    icon: "📚",
    title: "MyLibPro — 智能个人学术图书馆",
    subtitle: "个人项目",
    type: "个人项目",
    year: "2025",
    typeColor: "border-amber-300 dark:border-amber-700 text-amber-600 dark:text-amber-400",
    tags: ["Next.js", "React", "TypeScript", "Google Gemini", "SQLite", "Tailwind CSS"],
    gradient: "from-amber-500/8 to-orange-500/8 dark:from-amber-900/20 dark:to-orange-900/20",
    border: "border-amber-200/60 dark:border-amber-800/30",
    highlights: [
      "融合 AI 深度研究与高性能全文检索的私有数字图书馆系统",
      "接入 Google Gemini 大语言模型，实现具备工具调用能力的 AI 研究助手",
      "AI Agent 可自主搜索文献、阅读全文、记录笔记、管理 Token 预算",
      "SQLite FTS5 全文索引，支持书名/作者/关键词/摘要联合检索，毫秒级响应",
      "NDJSON 流式传输，前端实时渲染 AI 思考过程（工具调用可视化）",
      "会话工作区设计：维护活跃引用、阅读历史与研究笔记的完整状态",
    ],
    techDetails: [
      { label: "全栈框架", value: "Next.js 16 (App Router)" },
      { label: "AI 模型", value: "Google Gemini API" },
      { label: "数据库", value: "SQLite + FTS5" },
      { label: "前端", value: "React / Tailwind / shadcn" },
      { label: "类型系统", value: "TypeScript" },
    ],
    downloadHref: null,
    downloadLabel: null,
  },
  {
    id: "markdown-converter",
    icon: "📄",
    title: "Markdown 文档格式转换系统",
    subtitle: "实习项目 · 知译PDF",
    type: "实习项目",
    year: "2024",
    typeColor: "border-violet-300 dark:border-violet-700 text-violet-600 dark:text-violet-400",
    tags: ["Python", "Flask", "Pandoc", "LaTeX", "BeautifulSoup", "Docker"],
    gradient: "from-violet-500/8 to-purple-500/8 dark:from-violet-900/20 dark:to-purple-900/20",
    border: "border-violet-200/60 dark:border-violet-800/30",
    highlights: [
      "支持 Markdown → PDF / Word / HTML / LaTeX 四格式高保真转换",
      "内置多级容错降级机制（Pandoc → html→docx → python-docx），确保转换永不失败",
      "智能中文排版增强：自动检测语言并启用 XeLaTeX + CJK 字体引擎",
      "实现垂直参数表格自动重构为标准 Markdown 表格，处理复杂学术文档排版",
      "提供 Web 界面（支持最大 32MB 文件上传）与 CLI 命令行两种使用形态",
      "一键乱码修复：自动检测 GBK/GB2312/Big5 → UTF-8 转码",
    ],
    techDetails: [
      { label: "后端框架", value: "Python / Flask" },
      { label: "转换引擎", value: "Pandoc / XeLaTeX" },
      { label: "HTML 解析", value: "BeautifulSoup4 / lxml" },
      { label: "Word 处理", value: "python-docx" },
      { label: "图像处理", value: "pdf2image / Pillow" },
    ],
    downloadHref: null,
    downloadLabel: null,
    externalHref: "https://www.zhiyipdf.com",
    externalLabel: "🔗 查看公司主页",
  },
];

// 显式标注 Variants 类型
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};
const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

export default function ProjectsPage() {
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
            项目展示
          </motion.h1>
          <motion.p variants={fadeInUp} className="text-zinc-500 dark:text-zinc-500 text-lg">
            研究项目、个人作品与实习经历
          </motion.p>
        </motion.div>

        {/* 项目卡片列表 */}
        <div className="space-y-10">
          {projects.map((project, i) => (
            <motion.article
              key={project.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className={`rounded-3xl border ${project.border} bg-gradient-to-br ${project.gradient} p-7 md:p-9 card-hover`}
              id={`project-card-${project.id}`}
            >
              {/* 卡片头部 */}
              <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-5">
                <div className="flex items-start gap-4">
                  <span className="text-4xl">{project.icon}</span>
                  <div>
                    <h2 className="text-xl md:text-2xl font-bold text-zinc-800 dark:text-zinc-100 mb-1">
                      {project.title}
                    </h2>
                    <p className="text-zinc-500 dark:text-zinc-500 text-sm">{project.subtitle}</p>
                  </div>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <Badge variant="outline" className={project.typeColor}>{project.type}</Badge>
                  <Badge variant="outline" className="text-zinc-500 dark:text-zinc-500">{project.year}</Badge>
                </div>
              </motion.div>

              {/* 技术标签 */}
              <motion.div variants={fadeInUp} className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs rounded-full bg-white/70 dark:bg-zinc-800/60 text-zinc-600 dark:text-zinc-400 border border-zinc-200/60 dark:border-zinc-700/40 font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </motion.div>

              {/* 项目亮点列表 */}
              <motion.div variants={fadeInUp} className="mb-6">
                <h3 className="text-sm font-semibold text-zinc-600 dark:text-zinc-400 uppercase tracking-wide mb-3">
                  项目亮点
                </h3>
                <ul className="space-y-2">
                  {project.highlights.map((highlight, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      <span className="text-sky-500 dark:text-sky-400 mt-0.5 flex-shrink-0">✦</span>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* 技术详情网格 */}
              <motion.div variants={fadeInUp} className="mb-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
                {project.techDetails.map((detail) => (
                  <div
                    key={detail.label}
                    className="bg-white/50 dark:bg-zinc-800/40 rounded-xl px-4 py-3 border border-white/60 dark:border-zinc-700/30"
                  >
                    <p className="text-xs text-zinc-400 dark:text-zinc-500 mb-0.5">{detail.label}</p>
                    <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">{detail.value}</p>
                  </div>
                ))}
              </motion.div>

              {/* 操作按钮 */}
              <motion.div variants={fadeInUp} className="flex flex-wrap gap-3">
                {project.downloadHref && (
                  <a href={project.downloadHref} target="_blank" rel="noopener noreferrer">
                    <Button
                      className="gradient-bg text-white rounded-full px-6 shadow-sm hover:shadow-sky-300/30 hover:scale-105 transition-all text-sm"
                      id={`project-${project.id}-download`}
                    >
                      {project.downloadLabel}
                    </Button>
                  </a>
                )}
                {/* @ts-ignore */}
                {project.externalHref && (
                  // @ts-ignore
                  <a href={project.externalHref} target="_blank" rel="noopener noreferrer">
                    <Button
                      variant="outline"
                      className="rounded-full px-6 border-violet-300 dark:border-violet-700 text-violet-600 dark:text-violet-400 hover:bg-violet-50 dark:hover:bg-violet-950/30 hover:scale-105 transition-all text-sm"
                      id={`project-${project.id}-external`}
                    >
                      {/* @ts-ignore */}
                      {project.externalLabel}
                    </Button>
                  </a>
                )}
              </motion.div>
            </motion.article>
          ))}
        </div>

      </div>
    </div>
  );
}
