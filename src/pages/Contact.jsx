import React from "react";
import { motion } from "framer-motion";
import {
  FaInstagram,
  FaYoutube,
  FaWhatsapp,
  FaEnvelope,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section
      id="contact"
      className="px-6 lg:px-12 pb-32 relative"
    >
      <div className="max-w-7xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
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
            animate={{ scale: [1, 1.1, 1] }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -top-24 -left-24 w-80 h-80 bg-pink-500/20 blur-[130px] rounded-full"
          />

          <motion.div
            animate={{ scale: [1.1, 1, 1.1] }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -bottom-24 -right-24 w-80 h-80 bg-purple-500/20 blur-[130px] rounded-full"
          />

          <div className="relative z-10">
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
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
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
                delay: 0.4,
              }}
              className="mt-6 text-lg md:text-xl text-gray-600 dark:text-gray-400"
            >
              Let's create something extraordinary together.
            </motion.p>

            {/* Main Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
                delay: 0.6,
              }}
              className="flex flex-wrap justify-center gap-4 mt-10"
            >
              <motion.a
                  href="tel:+919662526160"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="
                  px-8
                  py-4
                  rounded-2xl
                  bg-gradient-to-r
                  from-pink-500
                  to-purple-600
                  text-white
                  font-semibold
                  shadow-lg
                "
              >
                Contact Us
              </motion.a>

              <motion.a
                href="mailto:rutvisolanki2@gmail.com"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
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
                "
              >
                Send Email
              </motion.a>
            </motion.div>

            {/* Social Icons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
                delay: 0.8,
              }}
              className="flex justify-center gap-5 mt-12"
            >
              <motion.a
                href="https://instagram.com/rysonix_technologies"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.15, y: -5 }}
                className="
                  w-14
                  h-14
                  rounded-2xl
                  flex
                  items-center
                  justify-center
                  bg-white/70
                  dark:bg-white/5
                  backdrop-blur-xl
                  border
                  border-gray-200
                  dark:border-white/10
                  text-pink-500
                  text-2xl
                  shadow-lg
                "
              >
                <FaInstagram />
              </motion.a>

              <motion.a
                href="https://youtube.com/@rysonix_technologies"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.15, y: -5 }}
                className="
                  w-14
                  h-14
                  rounded-2xl
                  flex
                  items-center
                  justify-center
                  bg-white/70
                  dark:bg-white/5
                  backdrop-blur-xl
                  border
                  border-gray-200
                  dark:border-white/10
                  text-red-500
                  text-2xl
                  shadow-lg
                "
              >
                <FaYoutube />
              </motion.a>

              <motion.a
                href="https://wa.me/919662526160"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.15, y: -5 }}
                className="
                  w-14
                  h-14
                  rounded-2xl
                  flex
                  items-center
                  justify-center
                  bg-white/70
                  dark:bg-white/5
                  backdrop-blur-xl
                  border
                  border-gray-200
                  dark:border-white/10
                  text-green-500
                  text-2xl
                  shadow-lg
                "
              >
                <FaWhatsapp />
              </motion.a>

              <motion.a
                href="mailto:rutvisolanki2@gmail.com"
                whileHover={{ scale: 1.15, y: -5 }}
                className="
                  w-14
                  h-14
                  rounded-2xl
                  flex
                  items-center
                  justify-center
                  bg-white/70
                  dark:bg-white/5
                  backdrop-blur-xl
                  border
                  border-gray-200
                  dark:border-white/10
                  text-purple-500
                  text-2xl
                  shadow-lg
                "
              >
                <FaEnvelope />
              </motion.a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;