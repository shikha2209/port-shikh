import { motion } from "framer-motion";

const EXPERIENCES = [
  {
    year: "Nov 2026 – Present",
    role: "Full Stack Developer Intern",
    company: "Indux Technology",
    desc: "Working on a Travel CRM platform using Next.js, React, TypeScript, Node.js, Express.js and MongoDB. Contributing to responsive UI development, REST API integration, JWT authentication and role-based access control (RBAC). Coordinating development tasks, reviewing pull requests and collaborating with a cross-functional development team."
  },
  {
    year: "Sep 2026 – Nov 2026",
    role: "Full Stack Development Training",
    company: "SevenMentor, Pune",
    desc: "Completed hands-on training in full stack web development, covering React.js, JavaScript, Node.js, Express.js, MongoDB, REST APIs and Git. Developed practical skills in building responsive and database-driven web applications."
  },
  {
    year: "Oct 2023 – Jan 2025",
    role: "Software Trainee Engineer",
    company: "Coditude Ltd, Pune",
    desc: "Developed responsive and reusable user interface components using React.js and JavaScript. Worked on REST API integration, frontend debugging, responsive layouts and application performance. Collaborated with designers, backend developers and team members to deliver user-focused web applications."
  },
  {
    year: "Sep 2021 – Sep 2022",
    role: "Computer Science Subject Matter Specialist",
    company: "Chegg",
    desc: "Provided technical solutions and explanations for computer science subjects, including programming, data structures, algorithms and software engineering. Strengthened analytical thinking, technical communication and problem-solving skills."
  },
  {
    year: "Dec 2020 - Sep 2021",
    role: "US HR",
    company: "eTeam",
    desc: "Gained professional experience in recruitment, candidate communication, coordination and stakeholder management."
  },
  {
    year: "2018 - 2020",
    role: "MBA – Information Technology",
    company: "IPS Academy, DAVV University, Indore",
    desc: "Completed a Master of Business Administration in Information Technology, combining business management knowledge with information technology, project management and organizational processes."
  },
  {
    year: "2014 - 2018",
    role: "B.E. – Computer Science Engineering",
    company: "Sri Parshuram Institute of Technology & Research, Khandwa",
    desc: "Graduated with a CGPA of 7.59. Developed a strong foundation in programming, data structures, algorithms, database management, web development and software engineering."
  }
];

export function Journey() {
  return (
    <section
      id="journey"
      className="py-10 md:py-14 px-5 sm:px-6 w-full max-w-5xl mx-auto relative z-10"
    >
      {/* Section Heading */}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-10 md:mb-14 text-center"
      >
        <h2 className="text-4xl md:text-6xl font-bold">
          The <span className="text-gradient">Journey</span>
        </h2>
      </motion.div>

      {/* Timeline Container */}

      <div className="relative">

        {/* Vertical Timeline Line */}

        <div
          aria-hidden="true"
          className="absolute left-3 md:left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-linear-to-b from-primary via-secondary to-transparent opacity-40"
        />

        {/* Timeline Items */}

        <div className="space-y-8 md:space-y-10">

          {EXPERIENCES.map((item, i) => {
            const isEven = i % 2 === 0;

            return (
              <div
                key={`${item.company}-${item.year}`}
                className="relative grid grid-cols-1 md:grid-cols-2 md:gap-x-16 lg:gap-x-20 items-center w-full group pl-9 md:pl-0"
              >

                {/* Timeline Dot Wrapper */}

                <div
                  aria-hidden="true"
                  className="absolute left-3 top-3 md:left-1/2 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 z-20"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3 }}
                    className="w-4 h-4 rounded-full bg-background border-2 border-primary group-hover:bg-primary group-hover:shadow-[0_0_15px_rgba(37,99,235,0.8)] transition-colors duration-300"
                  />
                </div>

                {/* Role, Date and Company */}

                <motion.div
                  initial={{
                    opacity: 0,
                    x: isEven ? -20 : 20
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0
                  }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.5 }}
                  className={`min-w-0 w-full text-left mb-4 md:mb-0 ${
                    isEven
                      ? "md:col-start-1 md:row-start-1 md:text-right"
                      : "md:col-start-2 md:row-start-1 md:text-left"
                  }`}
                >

                  {/* Date */}

                  <span className="inline-block px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold tracking-wide mb-3">
                    {item.year}
                  </span>

                  {/* Job Role */}

                  <h3 className="text-xl lg:text-2xl font-bold text-white leading-snug mb-2">
                    {item.role}
                  </h3>

                  {/* Company Name */}

                  <h4 className="text-sm md:text-base text-white/60 leading-relaxed">
                    {item.company}
                  </h4>

                </motion.div>

                {/* Experience Description Card */}

                <motion.div
                  initial={{
                    opacity: 0,
                    x: isEven ? 20 : -20
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0
                  }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.1
                  }}
                  className={`w-full min-w-0 ${
                    isEven
                      ? "md:col-start-2 md:row-start-1"
                      : "md:col-start-1 md:row-start-1"
                  }`}
                >
                  <div className="glass-panel w-full p-5 md:p-6 rounded-2xl text-muted-foreground font-light leading-relaxed text-sm md:text-base text-left hover:border-primary/30 hover:bg-white/8 transition-colors duration-300">

                    {item.desc}

                  </div>
                </motion.div>

              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}