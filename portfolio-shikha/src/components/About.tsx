import { motion } from "framer-motion";
import {
  ArrowRight,
  MapPin,
  Briefcase,
  GraduationCap,
  Code2,
  Layers,
  Database,
} from "lucide-react";

const INFO_ROWS = [
  {
    icon: <Briefcase className="w-5 h-5" />,
    label: "Currently At",
    value: "Indux Technology",
    sub: "Full Stack Developer Intern · Nov 2026 – Present",
    color: "text-primary",
    dot: true,
  },
  {
    icon: <GraduationCap className="w-5 h-5" />,
    label: "Education",
    value: "MBA – Information Technology",
    sub: "IPS Academy, DAVV University, Indore",
    color: "text-secondary",
    dot: false,
  },
  {
    icon: <GraduationCap className="w-5 h-5" />,
    label: "Graduation",
    value: "B.E. – Computer Science Engineering",
    sub: "CGPA 7.59 · Sri Parshuram Institute, Khandwa",
    color: "text-secondary",
    dot: false,
  },
  {
    icon: <MapPin className="w-5 h-5" />,
    label: "Based In",
    value: "Khandwa, Madhya Pradesh",
    sub: "Open to remote & relocation",
    color: "text-accent",
    dot: false,
  },
];

const EXPERTISE = [
  {
    icon: Code2,
    title: "Frontend",
    sub: "Responsive UI",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: Layers,
    title: "Backend",
    sub: "REST APIs",
    color: "text-secondary",
    bg: "bg-secondary/10",
  },
  {
    icon: Database,
    title: "Database",
    sub: "MongoDB",
    color: "text-accent",
    bg: "bg-accent/10",
  },
];

const SKILLS = [
  "React.js",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Tailwind CSS",
  "REST APIs",
  "Git & GitHub",
  "JWT",
  "RBAC",
];

export function About() {
  return (
    <section
      id="about"
      className="py-10 md:py-14 px-5 sm:px-6 w-full max-w-5xl mx-auto relative z-10"
    >
      {/* Decorative Background Number */}

      <div
        aria-hidden="true"
        className="absolute left-0 top-10 text-[180px] font-display font-black text-white/2 leading-none select-none pointer-events-none hidden lg:block"
      >
        01
      </div>

      {/* Main About Layout */}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-stretch">

        {/* Left Side - About Content */}

        <div className="relative min-w-0 flex flex-col justify-center">

          {/* Section Label */}

          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs font-bold uppercase tracking-[0.3em] text-primary mb-5 flex items-center gap-3"
          >
            <span className="w-8 h-px bg-primary inline-block" />
            About Me
          </motion.p>

          {/* Section Heading */}

          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold leading-[1.1] mb-7"
          >
            The{" "}
            <span className="relative inline-block">
              <span className="text-gradient">
                Story
              </span>

              <motion.span
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="absolute -bottom-1 left-0 right-0 h-0.75 bg-linear-to-r from-primary to-secondary origin-left rounded-full"
              />
            </span>
          </motion.h2>

          {/* Professional Introduction */}

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-base md:text-lg text-muted-foreground leading-relaxed font-light mb-5"
          >
            I'm a{" "}
            <span className="text-white font-semibold">
              Full Stack Developer
            </span>{" "}
            with professional experience in React.js
            and JavaScript. I build responsive,
            scalable and user-focused web applications
            using modern frontend and backend
            technologies.
          </motion.p>

          {/* Current Professional Work */}

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="text-base md:text-lg text-muted-foreground leading-relaxed font-light mb-5"
          >
            Currently, I'm contributing to a{" "}
            <span className="text-white font-semibold">
              Travel CRM platform
            </span>{" "}
            at Indux Technology, working on responsive
            interfaces, REST API integration, JWT
            authentication, role-based access control
            and development team coordination.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.22 }}
            className="text-base md:text-lg text-muted-foreground leading-relaxed font-light mb-8"
          >
            I'm passionate about clean code, intuitive
            user experiences and solving real-world
            business problems through technology.
          </motion.p>

          {/* Technical Expertise */}

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="grid grid-cols-3 gap-2 sm:gap-3 mb-8"
          >
            {EXPERTISE.map((item) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  whileHover={{ y: -4 }}
                  className="glass-panel rounded-2xl p-3 sm:p-4 flex flex-col items-center text-center gap-2 hover:border-primary/30 transition-colors"
                >
                  <div
                    className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center ${item.bg}`}
                  >
                    <Icon
                      className={`w-5 h-5 ${item.color}`}
                    />
                  </div>

                  <h3 className="text-xs sm:text-sm font-sans font-semibold text-white">
                    {item.title}
                  </h3>

                  <p className="text-[10px] sm:text-xs text-muted-foreground">
                    {item.sub}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Technology Stack */}

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <p className="text-xs uppercase tracking-widest font-semibold text-muted-foreground mb-4">
              Technologies I Work With
            </p>

            <div className="flex flex-wrap gap-2">
              {SKILLS.map((skill, i) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: i * 0.035,
                    type: "spring",
                  }}
                  whileHover={{ y: -2, scale: 1.04 }}
                  className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs sm:text-sm font-medium text-white/70 hover:text-white hover:border-primary/40 transition-colors cursor-default"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>

        </div>

        {/* Right Side - Profile Card */}

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative min-w-0 flex flex-col justify-center"
        >

          {/* Background Glow */}

          <div
            aria-hidden="true"
            className="absolute -inset-3 bg-linear-to-tr from-primary/20 via-secondary/10 to-accent/20 rounded-4xl blur-[60px] opacity-50 pointer-events-none"
          />

          {/* Profile Card */}

          <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-white/3 backdrop-blur-sm flex flex-col">

            {/* Gradient Banner */}

            <div className="relative h-24 sm:h-28 bg-linear-to-r from-primary via-secondary to-accent flex items-center px-6 sm:px-7">

              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(45deg,transparent,transparent 10px,rgba(255,255,255,0.03) 10px,rgba(255,255,255,0.03) 20px)",
                }}
              />

              {/* Profile Initials */}

              <div className="relative w-16 h-16 sm:w-18 sm:h-18 rounded-2xl bg-linear-to-br from-white/20 to-white/5 backdrop-blur border-2 border-white/30 flex items-center justify-center shadow-xl shrink-0">
                <span className="text-2xl sm:text-3xl font-display font-black text-white tracking-tighter">
                  SS
                </span>
              </div>

            </div>

            {/* Profile Details */}

            <div className="p-5 sm:p-7 flex flex-col flex-1">

              {/* Name and Role */}

              <div className="mb-5">
                <h3 className="text-2xl sm:text-3xl font-display font-bold text-white">
                  Shikha Soni
                </h3>

                <p className="text-primary text-sm font-semibold mt-1">
                  Full Stack Developer
                </p>

                {/* Availability Status */}

                <div className="inline-flex items-center gap-2 mt-3 px-3 py-1.5 rounded-full bg-green-400/10 border border-green-400/15">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />

                  <span className="text-xs text-green-400 font-medium">
                    Open to Opportunities
                  </span>
                </div>
              </div>

              {/* Information Rows */}

              <div className="divide-y divide-white/5 flex-1">

                {INFO_ROWS.map((row, i) => (
                  <motion.div
                    key={row.label}
                    initial={{ opacity: 0, x: 15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: 0.15 + i * 0.08,
                    }}
                    className="flex items-start gap-3 py-4"
                  >

                    <div
                      className={`mt-0.5 ${row.color} shrink-0`}
                    >
                      {row.icon}
                    </div>

                    <div className="flex-1 min-w-0">

                      <p className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-widest font-semibold mb-1">
                        {row.label}
                      </p>

                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-white font-semibold text-sm leading-relaxed">
                          {row.value}
                        </p>

                        {row.dot && (
                          <span className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-400" />

                            <span className="text-xs text-green-400 font-medium">
                              Active
                            </span>
                          </span>
                        )}
                      </div>

                      <p className="text-muted-foreground text-xs mt-1 leading-relaxed">
                        {row.sub}
                      </p>

                    </div>

                  </motion.div>
                ))}

              </div>

              {/* Contact Button */}

              <motion.a
                href="#contact"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="mt-5 flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-linear-to-r from-primary to-secondary text-white text-sm font-bold shadow-[0_8px_30px_rgba(37,99,235,0.3)] hover:shadow-[0_8px_40px_rgba(37,99,235,0.5)] transition-shadow"
              >
                Let's Connect
                <ArrowRight className="w-4 h-4" />
              </motion.a>

            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}