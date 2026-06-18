import React from "react";
import { motion } from "framer-motion";

const About = () => {
  const features = [
    "⚡ Fast Development",
    "🎨 Modern UI/UX",
    "📱 Responsive Design",
    "💡 Creative Innovation",
  ];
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
      id="about"
      className="relative py-32 px-6 lg:px-12 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-20 left-0 w-96 h-96 bg-pink-500/20 blur-[140px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 blur-[140px] rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Heading */}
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
            About Us
          </h1>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
            Building Digital Experiences
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-lg text-gray-600 dark:text-gray-400">
            We transform ideas into modern digital products with
            exceptional design, seamless performance and memorable
            user experiences.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left Image */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500/20 to-purple-500/20 blur-3xl rounded-[40px]" />

            <motion.img
              whileHover={{
                scale: 1.03,
              }}
              src="https://images.unsplash.com/photo-1629904853716-f0bc54eea481?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="About Rysonix"
              className="
                relative
                rounded-[40px]
                shadow-2xl
                group-hover:scale-[1.03]
                transition-all
                duration-700
              "
            />

            {/* Floating Card */}
            <motion.div
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="
                absolute
                -bottom-8
                -right-8
                bg-white/80
                dark:bg-black/40
                backdrop-blur-xl
                border
                border-white/10
                rounded-3xl
                p-6
                shadow-xl
              "
            >
               </motion.div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-pink-500/10 text-pink-500 font-semibold mb-6">
              ✨ Who We Are
            </div>

            <h3 className="text-4xl md:text-5xl font-bold mb-8 text-gray-900 dark:text-white leading-tight">
              Crafting Premium Digital Solutions For Modern Businesses
            </h3>

            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-10">
              At Rysonix Technologies, we specialize in building modern
              websites, web applications and digital experiences that
              help brands stand out in today's competitive market.
              Our focus is on combining stunning design with powerful
              technology to create products users love.
            </p>

            {/* Features */}
            <div className="grid sm:grid-cols-2 gap-5">
              {features.map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.1,
                    duration: 0.6,
                  }}
                  className="
                    group
                    relative
                    overflow-hidden
                    p-5
                    rounded-3xl
                    bg-white/70
                    dark:bg-white/5
                    backdrop-blur-xl
                    border
                    border-white/10
                    hover:-translate-y-2
                    hover:shadow-[0_15px_40px_rgba(236,72,153,0.2)]
                    transition-all
                    duration-500
                  "
                >
                  <div
                    className="
                      absolute
                      inset-0
                      opacity-0
                      group-hover:opacity-100
                      bg-gradient-to-r
                      from-pink-500/10
                      to-purple-500/10
                      transition-all
                      duration-500
                    "
                  />

                  <div className="relative z-10 text-gray-900 dark:text-white font-medium">
                    {item}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <button   onClick={() => scrollToSection("contact")}
                className="
                  px-8
                  py-4
                  rounded-2xl
                  bg-gradient-to-r
                  from-pink-500
                  to-purple-600
                  text-white
                  font-semibold
                  hover:scale-105
                  transition-all
                  duration-300
                "
              >
                Let's Work Together
              </button>

              <button   onClick={() => scrollToSection("services")}
                className="
                  px-8
                  py-4
                  rounded-2xl
                  border
                  border-gray-300
                  dark:border-zinc-700
                  text-gray-900
                  dark:text-white
                  hover:bg-white/50
                  dark:hover:bg-white/5
                  transition-all
                  duration-300
                "
              >
                Learn More
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
