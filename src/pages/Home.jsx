import React from "react";
import { motion } from "framer-motion";

const Home = () => {
  const scrollToSection = (id) => {
    const section = document.getElementById(id);

    if (section) {
      const navbarHeight = 100;

      const y =
        section.getBoundingClientRect().top +
        window.pageYOffset -
        navbarHeight;

      window.scrollTo({
        top: y,
        behavior: "smooth",
      });
    }
  };
  return (
    <section
      id="home"
      className="relative pt-[110px] pb-24 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-20 left-0 w-96 h-96 bg-pink-500/20 blur-[140px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 blur-[140px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-24 items-center">

          {/* LEFT CONTENT */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-pink-500/20 bg-pink-500/10 text-pink-500 mb-8"
            >
              🚀 Let's Grow Together
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[0.95] text-gray-900 dark:text-white"
            >
              Build Your

              <span className="block mt-2 bg-gradient-to-r from-pink-500 via-purple-500 to-violet-500 bg-clip-text text-transparent">
                Digital Future
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.2,
                duration: 0.8,
              }}
              className="mt-8 text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-xl leading-relaxed"
            >
              We design and develop modern websites,
              web applications, portfolios, business
              solutions and digital experiences that
              help brands grow.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.4,
                duration: 0.8,
              }}
              className="flex flex-wrap gap-4 mt-10"
            >
              <motion.button
                whileHover={{
                  scale: 1.05,
                }}
                whileTap={{
                  scale: 0.95,
                }}
                onClick={() => scrollToSection("contact")}
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold shadow-lg"
              >
                Get Started
              </motion.button>

              <motion.button
                whileHover={{
                  scale: 1.05,
                }}
                whileTap={{
                  scale: 0.95,
                }}
                onClick={() => scrollToSection("portfolio")}
                className="px-8 py-4 rounded-2xl border border-gray-300 dark:border-zinc-700 text-gray-900 dark:text-white hover:bg-white/10 transition-all duration-300"
              >
                View Projects
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                delay: 0.8,
                duration: 1,
              }}
              className="flex gap-12 mt-14"
            >
                        </motion.div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative flex justify-center">
            <div className="absolute w-[450px] h-[450px] bg-gradient-to-r from-pink-500/20 to-purple-500/20 blur-[120px] rounded-full" />

          
            <motion.img
              initial={{
                opacity: 0,
                x: 80,
                scale: 0.9,
              }}
              animate={{
                opacity: 1,
                x: 0,
                scale: 1,
                y: [0, -15, 0],
              }}
              transition={{
                opacity: { duration: 1 },
                x: { duration: 1 },
                scale: { duration: 1 },
                y: {
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }}
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop"
              alt="Rysonix Technologies"
              className="
                relative
                z-10
                w-full
                max-w-2xl
                rounded-[32px]
                shadow-2xl
                rotate-3
                hover:rotate-0
                hover:scale-105
                transition-all
                duration-500
              "
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default Home;