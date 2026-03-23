"use client"; // 需要 Framer Motion 动画、滚动锚点等交互

import Link from "next/link";
import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

// === 动画变体 ===
// 显式标注 Variants 类型，防止 ease 被推断为宽泛的 string 类型
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

// 技能标签数据
const skills = [
  "机器学习", "自然语言处理", "数据分析",
  "Python", "Flask", "Next.js",
  "推荐系统", "情感分析", "数据可视化",
  "SQLite", "Google Gemini", "TypeScript",
];

// 技能分类矩阵
const skillCategories = [
  {
    title: "编程语言",
    skills: ["Python", "TypeScript", "JavaScript", "SQL"],
    color: "text-sky-600 dark:text-sky-400 border-sky-200 dark:border-sky-800/50 bg-sky-50 dark:bg-sky-950/20",
  },
  {
    title: "机器学习 & AI",
    skills: ["Scikit-learn", "NLP", "情感分析", "随机森林", "SVM", "Google Gemini"],
    color: "text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800/50 bg-blue-50 dark:bg-blue-950/20",
  },
  {
    title: "Web 开发",
    skills: ["Flask", "Next.js", "React", "Tailwind CSS", "RESTful API"],
    color: "text-violet-600 dark:text-violet-400 border-violet-200 dark:border-violet-800/50 bg-violet-50 dark:bg-violet-950/20",
  },
  {
    title: "数据工具",
    skills: ["Pandas", "NumPy", "Matplotlib", "Jieba", "SQLite FTS5", "WordCloud"],
    color: "text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/50 bg-emerald-50 dark:bg-emerald-950/20",
  },
];

// 研究方向
const researchInterests = [
  { icon: "🎵", title: "情感计算", desc: "基于用户情感状态的个性化推荐，融合 NLP 与机器学习" },
  { icon: "📊", title: "推荐系统", desc: "多维度匹配机制，兼顾精准性与多样性" },
  { icon: "🤖", title: "AI Agent", desc: "具备工具调用和记忆能力的智能研究助手系统" },
];

// 精选项目（首页预览版，链接到 /projects 完整详情）
const featuredProjects = [
  {
    title: "音乐情感推荐系统",
    desc: "基于情感分析的网易云音乐个性化推荐，融合 NLP 与机器学习，随机森林准确率达 83.52%。",
    tags: ["Python", "机器学习", "NLP", "Flask"],
    icon: "🎵",
    color: "from-sky-500/8 to-blue-500/8",
    border: "border-sky-200/60 dark:border-sky-800/30",
  },
  {
    title: "MyLibPro 智能学术图书馆",
    desc: "融合 AI 深度研究与高性能全文检索的个人文献管理系统，内置 Gemini AI 研究助手。",
    tags: ["Next.js", "Google Gemini", "SQLite", "TypeScript"],
    icon: "📚",
    color: "from-amber-500/8 to-orange-500/8",
    border: "border-amber-200/60 dark:border-amber-800/30",
  },
  {
    title: "Markdown 文档转换系统",
    desc: "专为学术文档设计的多格式转换工具，支持 PDF/Word/HTML/LaTeX，具备多级容错机制。",
    tags: ["Python", "Flask", "Pandoc", "LaTeX"],
    icon: "📄",
    color: "from-violet-500/8 to-purple-500/8",
    border: "border-violet-200/60 dark:border-violet-800/30",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">

      {/* ========== HERO 区域 ========== */}
      <section className="relative overflow-hidden py-20 md:py-28 px-4 sm:px-6">
        {/* 背景光斑 */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sky-300/20 dark:bg-sky-700/10 rounded-full blur-3xl" />
          <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-blue-300/20 dark:bg-blue-700/10 rounded-full blur-3xl" />
        </div>

        <div className="max-w-6xl mx-auto">
          <motion.div
            className="flex flex-col-reverse md:flex-row items-center gap-12 md:gap-16"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {/* 左侧：文字信息 */}
            <div className="flex-1 text-center md:text-left space-y-6">
              <motion.div variants={fadeInUp}>
                <Badge
                  variant="outline"
                  className="border-sky-300 dark:border-sky-700 text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/30 text-sm px-3 py-1"
                >
                  🎓 数据科学 · 齐鲁工业大学
                </Badge>
              </motion.div>

              <motion.h1 variants={fadeInUp} className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
                <span className="gradient-text">任宇然</span>
              </motion.h1>

              <motion.p variants={fadeInUp} className="text-xl md:text-2xl text-zinc-600 dark:text-zinc-400 font-light">
                数据科学 · 机器学习 · 全栈开发
              </motion.p>

              <motion.p variants={fadeInUp} className="text-base md:text-lg text-zinc-500 dark:text-zinc-500 leading-relaxed max-w-xl mx-auto md:mx-0">
                热衷于用数据挖掘真实世界的规律，专注于情感计算与推荐系统方向的研究与实践，同时也在探索 AI Agent 与全栈开发的各种可能。
              </motion.p>

              <motion.div variants={fadeInUp} className="flex flex-wrap gap-3 justify-center md:justify-start">
                <a href="/downloads/resume.pdf" target="_blank" rel="noopener noreferrer">
                  <Button
                    className="gradient-bg text-white rounded-full px-6 py-2.5 font-medium shadow-md hover:shadow-sky-300/30 transition-all hover:scale-105"
                    id="hero-download-resume"
                  >
                    📄 下载简历
                  </Button>
                </a>
                {/* 锚点跳转到页内项目区域 */}
                <a href="#projects">
                  <Button
                    variant="outline"
                    className="rounded-full px-6 py-2.5 border-sky-300 dark:border-sky-700 text-sky-600 dark:text-sky-400 hover:bg-sky-50 dark:hover:bg-sky-950/30 transition-all hover:scale-105"
                    id="hero-view-projects"
                  >
                    ✦ 我的项目
                  </Button>
                </a>
              </motion.div>
            </div>

            {/* 右侧：个人照片 */}
            <motion.div variants={fadeInUp} className="flex-shrink-0">
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-sky-400 to-blue-500 p-1 blur-sm opacity-60" />
                <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden ring-4 ring-sky-300/50 dark:ring-sky-600/30 shadow-2xl shadow-sky-300/30 dark:shadow-sky-900/30">
                  <Image
                    src="/images/avatar.jpg"
                    alt="任宇然个人照"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ========== 教育经历 ========== */}
      <section className="py-12 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass rounded-3xl p-7 flex flex-col sm:flex-row sm:items-center gap-6"
          >
            <span className="text-4xl">🎓</span>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-zinc-800 dark:text-zinc-100">齐鲁工业大学</h3>
              <p className="text-sky-600 dark:text-sky-400 font-medium text-sm">工学学士 · 数据科学与大数据技术</p>
              <p className="text-zinc-500 dark:text-zinc-500 text-sm mt-1 leading-relaxed">
                专注于机器学习、自然语言处理与推荐系统方向，毕业设计获良好评价。
              </p>
            </div>
            <Badge
              variant="outline"
              className="border-sky-200 dark:border-sky-800 text-sky-600 dark:text-sky-400 self-start sm:self-center whitespace-nowrap"
            >
              2021 — 2025
            </Badge>
          </motion.div>
        </div>
      </section>

      {/* ========== 技能标签云 ========== */}
      <section className="py-10 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap gap-2 justify-center"
          >
            {skills.map((skill, i) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                className="px-4 py-1.5 rounded-full text-sm font-medium border border-sky-200/70 dark:border-sky-800/50 bg-sky-50/80 dark:bg-sky-950/20 text-sky-700 dark:text-sky-300 hover:border-sky-400 dark:hover:border-sky-600 hover:bg-sky-100 dark:hover:bg-sky-950/40 transition-all cursor-default"
              >
                {skill}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ========== 研究方向 ========== */}
      <section className="py-12 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-2xl font-bold text-zinc-800 dark:text-zinc-100 mb-6 flex items-center gap-2"
          >
            <span className="w-1 h-7 bg-gradient-to-b from-sky-500 to-blue-500 rounded-full inline-block" />
            研究方向
          </motion.h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {researchInterests.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass rounded-2xl p-5 card-hover text-center"
              >
                <div className="text-4xl mb-3">{item.icon}</div>
                <h3 className="font-bold text-zinc-800 dark:text-zinc-100 mb-2">{item.title}</h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-500 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== 技能矩阵 ========== */}
      <section className="py-12 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-2xl font-bold text-zinc-800 dark:text-zinc-100 mb-6 flex items-center gap-2"
          >
            <span className="w-1 h-7 bg-gradient-to-b from-sky-500 to-blue-500 rounded-full inline-block" />
            技能矩阵
          </motion.h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {skillCategories.map((cat, i) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="glass rounded-2xl p-5 card-hover"
              >
                <h3 className="font-semibold text-zinc-600 dark:text-zinc-400 mb-3 text-sm uppercase tracking-wide">
                  {cat.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`px-3 py-1 rounded-full text-xs font-medium border ${cat.color}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== 精选项目预览 ========== */}
      <section id="projects" className="py-16 px-4 sm:px-6 scroll-mt-20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <h2 className="text-3xl font-bold gradient-text inline-block mb-2">精选项目</h2>
            <p className="text-zinc-500 dark:text-zinc-500">探索我的代表性作品</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-5">
            {featuredProjects.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
              >
                <Link href="/projects">
                  <div
                    className={`group h-full p-6 rounded-2xl border ${project.border} bg-gradient-to-br ${project.color} card-hover cursor-pointer`}
                    id={`home-project-card-${i}`}
                  >
                    <div className="text-3xl mb-3">{project.icon}</div>
                    <h3 className="text-lg font-bold text-zinc-800 dark:text-zinc-100 mb-2 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed mb-4">
                      {project.desc}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 text-xs rounded-full bg-white/60 dark:bg-zinc-800/60 text-zinc-600 dark:text-zinc-400 border border-zinc-200/50 dark:border-zinc-700/50"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="mt-4 text-sm text-sky-600 dark:text-sky-400 font-medium flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      查看详情 →
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-center mt-8"
          >
            <Link href="/projects">
              <Button
                variant="outline"
                className="rounded-full px-8 border-sky-300 dark:border-sky-700 text-sky-600 dark:text-sky-400 hover:bg-sky-50 dark:hover:bg-sky-950/30"
                id="home-all-projects-btn"
              >
                查看全部项目详情
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ========== 联系 CTA ========== */}
      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-3xl p-10 md:p-14 text-center shadow-xl shadow-sky-200/20 dark:shadow-sky-900/10"
          >
            <h2 className="text-3xl md:text-4xl font-bold gradient-text inline-block mb-4">欢迎交流与合作</h2>
            <p className="text-zinc-500 dark:text-zinc-500 mb-8 max-w-lg mx-auto">
              如果您对我的研究方向感兴趣，或有合作项目，欢迎通过邮件联系。
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a href="mailto:renyrnn@163.com">
                <Button
                  className="gradient-bg text-white rounded-full px-8 shadow-md hover:shadow-sky-300/30 hover:scale-105 transition-all"
                  id="cta-email-btn"
                >
                  📬 发送邮件
                </Button>
              </a>
              <Link href="/resources">
                <Button
                  variant="outline"
                  className="rounded-full px-8 border-sky-300 dark:border-sky-700 text-sky-600 dark:text-sky-400 hover:bg-sky-50 dark:hover:bg-sky-950/30 hover:scale-105 transition-all"
                  id="cta-resources-btn"
                >
                  📚 获取资源
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
