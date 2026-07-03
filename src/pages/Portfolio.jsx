
import React from "react";
import { motion } from "framer-motion";
import {
  FiGithub,
  FiExternalLink,
  FiInstagram,
} from "react-icons/fi";

const projects = [
  {
    title: "YouTube Clone ",
    category: "Project",
    image:
      "https://images.unsplash.com/photo-1521302200778-33500795e128?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description:
      "Youtube Clone with exact UI and functioning.",
    liveDemo: "https://yt-c-lone-v1.vercel.app/",
    github: "https://github.com/rutvi09/yt_CLone_v1",
  },
  {
    title: "Beauty Website",
    category: "Frontend",
    image:
      "https://images.unsplash.com/photo-1773332598413-a6d5279d1ae8?q=80&w=687&auto=format&fit=crop",
    description: "Modern beauty website with responsive UI.",
    liveDemo: "https://rutanvinibeautycare19.github.io/_website/",
    github: "https://github.com/rutanvinibeautycare19/_website",
  },
  {
    title: "Budget Tracker",
    category: "Project",
    image:
      "https://plus.unsplash.com/premium_photo-1720746439901-83136632ac0d?q=80&w=1378&auto=format&fit=crop",
    description:
      "Budget tracker app with intuitive UI and smooth animations.",
    liveDemo: "https://rutvi09.github.io/Budget_Tracker/",
    github: "https://github.com/rutvi09/Budget-Tracker",
  },
  {
    title: "Internship Finder",
    category: "Project",
    image:
      "https://plus.unsplash.com/premium_photo-1664474801559-4d3b7dfb34d8?q=80&w=1184&auto=format&fit=crop",
    description:
      "Internship finder app with modern design and seamless user experience.",
    liveDemo: "https://rutvi09.github.io/internship/",
    github: "https://github.com/rutvi09/internship/",
  },
 
];

const Portfolio = () => {
  return (
    <section
      id="portfolio"
      className="relative py-32 px-6 lg:px-12 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute left-0 top-20 w-96 h-96 bg-pink-500/20 blur-[140px] rounded-full" />
      <div className="absolute right-0 bottom-0 w-96 h-96 bg-purple-500/20 blur-[140px] rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <h1
            className="
              text-5xl
              md:text-7xl
              lg:text-8xl
              font-black
              leading-none
              uppercase
              tracking-tight
              bg-gradient-to-r
              from-pink-500
              via-purple-500
              to-pink-500
              text-transparent
              bg-clip-text
              drop-shadow-[0_0_30px_rgba(236,72,153,0.25)]
              mb-5
            "
          >
            Our Work
          </h1>

          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white">
            Featured Projects
          </h2>

          <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-400">
            Some of the projects and digital experiences created by
            Rysonix Technologies.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              whileHover={{ y: -12 }}
              className="
                group
                overflow-hidden
                rounded-3xl
                bg-white/80
                dark:bg-white/5
                backdrop-blur-xl
                border
                border-gray-200
                dark:border-white/10
                transition-all
                duration-500
                hover:shadow-[0_20px_50px_rgba(236,72,153,0.2)]
              "
            >
              {/* Image */}
              <div className="overflow-hidden">
                <motion.img
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.7 }}
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <span
                  className="
                    inline-block
                    px-3
                    py-1
                    rounded-full
                    text-sm
                    bg-pink-500/10
                    text-pink-500
                    mb-4
                  "
                >
                  {project.category}
                </span>

                <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white">
                  {project.title}
                </h3>

                <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Buttons */}
                <div className="flex flex-wrap gap-3">
                  <motion.a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="
                      flex items-center gap-2
                      px-5 py-2
                      rounded-xl
                      bg-gradient-to-r
                      from-pink-500
                      to-purple-600
                      text-white
                      font-medium
                    "
                  >
                    <FiExternalLink />
                    Live Demo
                  </motion.a>

                  {project.github && (
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="
                        flex items-center gap-2
                        px-5 py-2
                        rounded-xl
                        border
                        border-gray-300
                        dark:border-zinc-700
                        text-gray-900
                        dark:text-white
                        hover:bg-gray-100
                        dark:hover:bg-zinc-800
                        transition-all
                        duration-300
                      "
                    >
                      <FiGithub />
                      GitHub
                    </motion.a>
                  )}
                </div>

                {/* Accent Line */}
                <motion.div
                  whileHover={{ width: "5rem" }}
                  className="
                    mt-6
                    h-[3px]
                    w-12
                    rounded-full
                    bg-gradient-to-r
                    from-pink-500
                    to-purple-600
                  "
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Instagram CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-24"
        >
          <div
            className="
              relative
              overflow-hidden
              rounded-3xl
              p-10
              md:p-14
              text-center
              bg-white/80
              dark:bg-white/5
              backdrop-blur-xl
              border
              border-gray-200
              dark:border-white/10
              shadow-xl
            "
          >
            <div className="absolute -top-20 -left-20 w-60 h-60 bg-pink-500/20 blur-[100px] rounded-full" />
            <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-purple-500/20 blur-[100px] rounded-full" />

            <div className="relative z-10">
              <h3 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                Want To See More?
              </h3>

              <p className="max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-400 mb-8">
                Follow my Instagram for more projects, website designs,
                frontend experiments, coding reels, and development updates.
              </p>

              <motion.a
                href="https://instagram.com/rysonix_technologies"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{
                  scale: 1.05,
                  boxShadow:
                    "0px 20px 50px rgba(236,72,153,0.35)",
                }}
                whileTap={{ scale: 0.95 }}
                className="
                  inline-flex
                  items-center
                  gap-3
                  px-8
                  py-4
                  rounded-2xl
                  bg-gradient-to-r
                  from-pink-500
                  via-purple-500
                  to-pink-600
                  text-white
                  font-semibold
                  text-lg
                "
              >
                <FiInstagram size={24} />

                Follow on Instagram

                <motion.span
                  animate={{ x: [0, 6, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 1.5,
                  }}
                >
                  →
                </motion.span>
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;

