import React from "react";
import { motion } from "framer-motion";

const services = [
  {
    icon: "💻",
    title: "Website Development",
    description:
      "Modern, responsive and high-performance websites built for your business.",
  },
  {
    icon: "⚛️",
    title: "Web Applications",
    description:
      "Powerful React-based web apps with modern UI and smooth user experience.",
  },
  {
    icon: "🎨",
    title: "UI/UX Design",
    description:
      "Beautiful and intuitive designs that improve engagement and conversions.",
  },
  {
    icon: "📱",
    title: "Responsive Design",
    description:
      "Fully optimized experiences across desktop, tablet and mobile devices.",
  },
  {
    icon: "🚀",
    title: "Landing Pages",
    description:
      "High-converting landing pages designed for marketing campaigns and lead generation.",
  },
  {
    icon: "🛠️",
    title: "Maintenance & Support",
    description:
      "Continuous updates, bug fixes and technical support whenever needed.",
  },
];

const Services = () => {
  return (
    <section
      id="services"
      className="relative py-32 px-6 lg:px-12 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-20 left-0 w-96 h-96 bg-pink-500/20 blur-[140px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 blur-[140px] rounded-full" />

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
            Services
          </h1>

          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white">
            What We Offer
          </h2>

          <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            We create modern digital experiences that help businesses
            stand out, attract customers and grow online.
          </p>
        </motion.div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                y: 60,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              whileHover={{
                y: -12,
              }}
              className="
                group
                relative
                overflow-hidden
                rounded-3xl
                border
                border-gray-200
                dark:border-white/10
                bg-white/80
                dark:bg-white/5
                backdrop-blur-xl
                p-8
                transition-all
                duration-500
                hover:shadow-[0_20px_50px_rgba(236,72,153,0.2)]
              "
            >
              {/* Hover Gradient */}
              <div
                className="
                  absolute
                  inset-0
                  opacity-0
                  group-hover:opacity-100
                  transition-all
                  duration-500
                  bg-gradient-to-br
                  from-pink-500/5
                  via-purple-500/5
                  to-violet-500/5
                "
              />

              <div className="relative z-10">
                {/* Icon */}
                <motion.div
                  whileHover={{
                    rotate: 10,
                    scale: 1.1,
                  }}
                  className="
                    w-16
                    h-16
                    rounded-2xl
                    flex
                    items-center
                    justify-center
                    text-3xl
                    mb-6
                    bg-gradient-to-r
                    from-pink-500
                    to-purple-600
                    text-white
                    shadow-lg
                  "
                >
                  {service.icon}
                </motion.div>

                {/* Title */}
                <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {service.description}
                </p>

                {/* Accent Line */}
                <motion.div
                  whileHover={{
                    width: "5rem",
                  }}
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
      </div>
    </section>
  );
};

export default Services;