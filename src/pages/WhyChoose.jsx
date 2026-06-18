import React from "react";

const features = [
  {
    icon: "⚡",
    title: "Fast Delivery",
    desc: "Quick turnaround without compromising quality."
  },
  {
    icon: "🎨",
    title: "Modern Design",
    desc: "Beautiful and engaging user experiences."
  },
  {
    icon: "📱",
    title: "Fully Responsive",
    desc: "Looks perfect on every device."
  },
  {
    icon: "🚀",
    title: "Performance Focused",
    desc: "Optimized for speed and conversions."
  }
];

const WhyChoose = () => {
  return (
    <section
      id="why-us"
      className="py-32 px-6 lg:px-12"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-20">
          <p className="text-pink-500 font-semibold uppercase tracking-widest">
            Why Choose Us
          </p>

          <h2 className="mt-4 text-5xl md:text-6xl font-bold text-gray-900 dark:text-white">
            Why Rysonix Technologies?
          </h2>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">

          {[
            ["50+", "Projects"],
            ["20+", "Clients"],
            ["99%", "Satisfaction"],
            ["24/7", "Support"],
          ].map(([value, label]) => (
            <div
              key={label}
              className="rounded-3xl p-8 text-center bg-white/50 dark:bg-white/5 backdrop-blur-xl border border-white/10"
            >
              <h3 className="text-4xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                {value}
              </h3>

              <p className="mt-2 text-gray-600 dark:text-gray-400">
                {label}
              </p>
            </div>
          ))}

        </div>

        {/* Features */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          {features.map((feature) => (
            <div
              key={feature.title}
              className="
                group
                rounded-3xl
                p-8
                bg-white/50
                dark:bg-white/5
                backdrop-blur-xl
                border
                border-white/10
                hover:-translate-y-2
                transition-all
                duration-300
              "
            >
              <div className="text-4xl mb-5">
                {feature.icon}
              </div>

              <h3 className="text-xl font-bold mb-3 dark:text-white">
                {feature.title}
              </h3>

              <p className="text-gray-600 dark:text-gray-400">
                {feature.desc}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default WhyChoose;