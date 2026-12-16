import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  Code2,
  Globe,
  BarChart3,
  CalendarDays,
} from "lucide-react";

const MEDIUM_URL = "https://medium.com/@shikhasonikhw";

const ARTICLES = [
  {
    id: "01",
    title:
      "Revolutionizing the Digital Landscape: A Web Developer’s Guide to New Technologies",
    category: "Web Development",
    date: "Oct 11, 2023",
    description:
      "Exploring PWAs, WebAssembly, serverless computing and emerging web technologies.",
    url: "https://shikhasonikhw.medium.com/revolutionizing-the-digital-landscape-a-web-developers-guide-to-new-technologies-8dd3d9eb1c4f",
    icon: Globe,
    color: "text-blue-400",
    gradient: "from-blue-500/20 to-indigo-500/5",
  },
  {
    id: "02",
    title: "Variables in JavaScript",
    category: "JavaScript",
    date: "Jul 7, 2023",
    description:
      "Understanding JavaScript variables and the fundamentals of storing and managing values.",
    url: "https://shikhasonikhw.medium.com/variables-in-javascript-e959cf4464e0",
    icon: Code2,
    color: "text-yellow-400",
    gradient: "from-yellow-500/20 to-orange-500/5",
  },
  {
    id: "03",
    title:
      "5 Important Libraries I’ve Learned Working as a Data Analyst Intern",
    category: "Python & Data Analytics",
    date: "Mar 7, 2023",
    description:
      "Exploring five useful Python libraries for data analysis, exploration and visualization.",
    url: "https://shikhasonikhw.medium.com/5-important-libraries-ive-learned-working-as-a-data-analyst-intern-51b9f28d6001",
    icon: BarChart3,
    color: "text-purple-400",
    gradient: "from-purple-500/20 to-pink-500/5",
  },
];

export function Blogs() {
  return (
    <section
      id="blogs"
      className="relative z-10 w-full max-w-7xl mx-auto px-6 py-10 md:py-14 scroll-mt-24"
    >
      {/* Section Heading */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12 md:mb-16"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 mb-6">
          <BookOpen className="w-4 h-4 text-primary" />

          <span className="text-xs uppercase tracking-widest text-primary font-medium">
            Thoughts & Insights
          </span>
        </div>

        <h2 className="text-4xl md:text-6xl font-bold mb-5">
          Beyond the{" "}
          <span className="bg-linear-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Code.
          </span>
        </h2>

        <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
          Exploring technology, sharing knowledge and
          documenting my learning journey through
          technical articles and practical insights.
        </p>
      </motion.div>

      {/* Article Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ARTICLES.map((article, index) => {
          const Icon = article.icon;

          return (
            <motion.a
              key={article.id}
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.12,
              }}
              whileHover={{ y: -6 }}
              className="group flex flex-col rounded-3xl overflow-hidden border border-white/10 bg-white/3 backdrop-blur-xl hover:border-primary/40 transition-colors duration-300"
            >
              {/* Article Cover */}
              <div
                className={`relative h-44 bg-linear-to-br ${article.gradient} overflow-hidden`}
              >
                <div className="absolute inset-0 opacity-15 bg-[radial-gradient(circle_at_center,white_1px,transparent_1px)] bg-size-[20px_20px]" />

                <span className="absolute top-5 left-5 text-xs tracking-widest text-white/50">
                  {article.id} / ARTICLE
                </span>

                <ArrowUpRight className="absolute top-5 right-5 w-5 h-5 text-white/50 group-hover:text-white transition-colors" />

                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="p-6 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm group-hover:scale-110 transition-transform duration-500">
                    <Icon
                      className={`w-12 h-12 ${article.color}`}
                    />
                  </div>
                </div>
              </div>

              {/* Article Content */}
              <div className="p-6 flex flex-col flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span
                    className={`text-xs font-semibold ${article.color} bg-white/5 px-3 py-1.5 rounded-full`}
                  >
                    {article.category}
                  </span>

                  <span className="text-xs text-muted-foreground">
                    Medium
                  </span>
                </div>

                <h3 className="text-xl font-bold leading-snug mb-3 group-hover:text-primary transition-colors">
                  {article.title}
                </h3>

                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  {article.description}
                </p>

                <div className="mt-auto">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-5">
                    <CalendarDays className="w-4 h-4" />
                    {article.date}
                  </div>

                  <div className="border-t border-white/10 pt-5 flex items-center justify-between">
                    <span className="text-sm font-medium">
                      Read Article
                    </span>

                    <div className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all duration-300">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.a>
          );
        })}
      </div>

      {/* Medium Profile Button */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="flex justify-center mt-12"
      >
        <a
          href={MEDIUM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-full border border-white/20 bg-white/5 font-medium text-sm sm:text-base hover:border-primary hover:bg-primary/10 transition-all duration-300"
        >
          <BookOpen className="w-5 h-5 shrink-0" />
          View All Articles on Medium
          <ArrowUpRight className="w-4 h-4 shrink-0" />
        </a>
      </motion.div>
    </section>
  );
}