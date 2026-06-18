import React from "react";
import { motion } from "framer-motion";

const CTA = () => {
  return (
    <section className="px-6 lg:px-12 pb-32 relative">
      <div className="max-w-7xl mx-auto relative">
        <motion.div
          initial={{
            opacity: 0,
            y: 80,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 1,
          }}
          className="
            relative
            overflow-hidden
            rounded-[40px]
            p-12
            md:p-20
            text-center
            bg-white/80
            dark:bg-zinc-900/80
            backdrop-blur-2xl
            border
            border-gray-200
            dark:border-white/10
          "
        >
          {/* Background Glow */}
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -top-24 -left-24 w-80 h-80 bg-pink-500/20 blur-[130px] rounded-full"
          />

          <motion.div
            animate={{
              scale: [1.1, 1, 1.1],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -bottom-24 -right-24 w-80 h-80 bg-purple-500/20 blur-[130px] rounded-full"
          />

          {/* Content */}
          <div className="relative z-10">
            <motion.h2
              initial={{
                opacity: 0,
                y: 40,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
                delay: 0.2,
              }}
              className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white"
            >
              Have a Project in Mind?
            </motion.h2>

            <motion.p
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
                delay: 0.4,
              }}
              className="mt-6 text-lg md:text-xl text-gray-600 dark:text-gray-400"
            >
              Let's create something extraordinary together.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
                delay: 0.6,
              }}
              className="flex flex-wrap justify-center gap-4 mt-10"
            >
              <motion.button
                whileHover={{
                  scale: 1.05,
                }}
                whileTap={{
                  scale: 0.95,
                }}
                className="
                  px-8
                  py-4
                  rounded-2xl
                  bg-gradient-to-r
                  from-pink-500
                  to-purple-600
                  text-white
                  font-semibold
                  transition-all
                  duration-300
                "
              >
                Start Your Project
              </motion.button>

              <motion.button
                whileHover={{
                  scale: 1.05,
                }}
                whileTap={{
                  scale: 0.95,
                }}
                className="
                  px-8
                  py-4
                  rounded-2xl
                  border
                  border-gray-300
                  dark:border-white/10
                  text-gray-900
                  dark:text-white
                  hover:bg-white/50
                  dark:hover:bg-white/5
                  transition-all
                  duration-300
                "
              >
                View Us
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;