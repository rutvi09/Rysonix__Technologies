import { motion } from "framer-motion";

const FloatingImage = ({ src, alt }) => {
  return (
    <motion.img
      src={src}
      alt={alt}
      animate={{
        y: [0, -15, 0],
      }}
      transition={{
        duration: 5,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="
      relative
      z-10
      w-full
      rounded-[32px]
      shadow-2xl
      rotate-3
      hover:rotate-0
      hover:scale-105
      transition-all
      duration-500
      "
    />
  );
};

export default FloatingImage;