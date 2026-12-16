import { motion } from "framer-motion";
import {
  Monitor,
  Server,
  Database,
  Palette,
  GitBranch,
  Layers,
  Sparkles,
} from "lucide-react";

const SKILL_GROUPS = [
  {
    title: "Frontend Development",
    description: "Modern and responsive interfaces",
    icon: Monitor,
    color: "#60a5fa",
    skills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
    ],
  },
  {
    title: "Backend Development",
    description: "Secure and scalable APIs",
    icon: Server,
    color: "#a78bfa",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT Authentication",
      "RBAC",
    ],
  },
  {
    title: "Database",
    description: "Data storage and management",
    icon: Database,
    color: "#34d399",
    skills: [
      "MongoDB",
      "Mongoose",
      "MongoDB Atlas",
    ],
  },
  {
    title: "UI & Styling",
    description: "Accessible and interactive designs",
    icon: Palette,
    color: "#fbbf24",
    skills: [
      "Tailwind CSS",
      "Material UI",
      "Bootstrap",
      "Framer Motion",
      "Responsive Design",
    ],
  },
  {
    title: "Developer Tools",
    description: "Development and collaboration",
    icon: GitBranch,
    color: "#f472b6",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Postman",
      "Vite",
      "npm",
    ],
  },
  {
    title: "Core Competencies",
    description: "Engineering and problem-solving",
    icon: Layers,
    color: "#22d3ee",
    skills: [
      "API Integration",
      "Debugging",
      "Reusable Components",
      "Problem Solving",
      "Code Review",
      "Team Collaboration",
    ],
  },
];

export function Skills() {
  return (
    <section
      id="skills"
      className="relative z-10 w-full max-w-5xl mx-auto px-5 sm:px-6 py-10 md:py-14"
    >
      {/* Section Heading */}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-10 md:mb-14"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-5">

          <Sparkles className="w-4 h-4 text-primary" />

          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            My Tech Stack
          </span>

        </div>

        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-5">
          Technical{" "}
          <span className="text-gradient">
            Expertise
          </span>
        </h2>

        <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed font-light">
          A versatile technology stack focused on
          building responsive, secure and scalable
          web applications with clean code and
          thoughtful design.
        </p>
      </motion.div>

      {/* Skills Grid */}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 items-stretch">

        {SKILL_GROUPS.map((group, index) => {
          const Icon = group.icon;

          return (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.5,
                delay: (index % 3) * 0.1,
              }}
              whileHover={{ y: -5 }}
              className="group relative min-w-0 h-full overflow-hidden rounded-2xl glass-panel p-5 sm:p-6 flex flex-col transition-colors duration-300"
            >

              {/* Top Accent Line */}

              <div
                aria-hidden="true"
                className="absolute top-0 left-0 right-0 h-px opacity-60 group-hover:opacity-100 transition-opacity"
                style={{
                  background: `linear-gradient(
                    90deg,
                    transparent,
                    ${group.color},
                    transparent
                  )`,
                }}
              />

              {/* Background Glow */}

              <div
                aria-hidden="true"
                className="absolute -top-12 -right-12 w-36 h-36 rounded-full blur-[65px] opacity-10 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none"
                style={{
                  backgroundColor: group.color,
                }}
              />

              {/* Category Icon */}

              <div
                className="relative w-12 h-12 rounded-xl flex items-center justify-center mb-5 border"
                style={{
                  color: group.color,
                  backgroundColor: `${group.color}12`,
                  borderColor: `${group.color}25`,
                }}
              >
                <Icon
                  className="w-6 h-6"
                  strokeWidth={1.8}
                />
              </div>

              {/* Category Title */}

              <h3 className="relative text-xl font-display font-bold text-white leading-snug mb-2">
                {group.title}
              </h3>

              {/* Category Description */}

              <p className="relative text-xs sm:text-sm text-muted-foreground leading-relaxed mb-5">
                {group.description}
              </p>

              {/* Divider */}

              <div className="w-full h-px bg-white/8 mb-5" />

              {/* Technology Tags */}

              <div className="relative flex flex-wrap content-start gap-2 flex-1">

                {group.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.04 }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-medium text-white/80 hover:text-white hover:bg-white/10 transition-colors duration-200 cursor-default"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full shrink-0"
                      style={{
                        backgroundColor: group.color,
                      }}
                    />

                    {skill}
                  </motion.span>
                ))}

              </div>

            </motion.div>
          );
        })}

      </div>

      {/* Continuous Learning Footer */}

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mt-8 md:mt-10 rounded-2xl border border-white/10 bg-white/3 px-5 py-5 flex flex-col sm:flex-row items-center justify-center gap-3 text-center"
      >
        <Sparkles className="w-5 h-5 text-accent shrink-0" />

        <p className="text-sm text-muted-foreground leading-relaxed">
          Always learning, experimenting and exploring{" "}
          <span className="text-white font-medium">
            new technologies to build better digital experiences.
          </span>
        </p>
      </motion.div>

    </section>
  );
}