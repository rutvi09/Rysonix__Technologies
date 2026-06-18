import React, { useState, useEffect } from "react";

import logoLight from "./r2.png";
import logoDark from "./r1.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("darkMode");
      return saved !== null ? JSON.parse(saved) : false;
    }
    return false;
  });

  const [active, setActive] = useState("Home");
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { name: "Home", id: "home" },
    { name: "About Us", id: "about" },
    { name: "Services", id: "services" },
    { name: "Our Work", id: "portfolio" },
    { name: "Contact", id: "contact" },
  ];

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);

  useEffect(() => {
    const handleNavbarScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleNavbarScroll);

    return () => {
      window.removeEventListener("scroll", handleNavbarScroll);
    };
  }, []);

  // Scroll Spy
  useEffect(() => {
    const handleScrollSpy = () => {
      const scrollPosition = window.scrollY + 150;

      for (const item of navItems) {
        const section = document.getElementById(item.id);

        if (section) {
          const sectionTop = section.offsetTop;
          const sectionHeight = section.offsetHeight;

          if (
            scrollPosition >= sectionTop &&
            scrollPosition < sectionTop + sectionHeight
          ) {
            setActive(item.name);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScrollSpy);

    handleScrollSpy();

    return () => {
      window.removeEventListener("scroll", handleScrollSpy);
    };
  }, []);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);

    if (section) {
      const navbarHeight = 100;

      window.scrollTo({
        top: section.offsetTop - navbarHeight,
        behavior: "smooth",
      });
    }
  };

  return (
    <nav
      className={`fixed left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl transition-all duration-500 ${
        scrolled ? "top-2 scale-[0.97]" : "top-4"
      }`}
    >
      <div className="relative overflow-hidden rounded-3xl border border-gray-200 dark:border-white/10 backdrop-blur-xl bg-white/70 dark:bg-black/60 shadow-2xl">

        <div className="absolute inset-0 opacity-0 dark:opacity-100 bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-violet-500/20 blur-3xl pointer-events-none" />

        <div className="relative flex items-center justify-between h-20 px-6">

          {/* Logo */}
          <div className="flex items-center">
            <img
              src={darkMode ? logoDark : logoLight}
              alt="Rysonix"
              className="h-10 md:h-12 lg:h-12 w-auto object-contain transition-all duration-300 hover:scale-105 cursor-pointer"
            />
          </div>

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <li key={item.id} className="relative">
                <button
                  onClick={() => {
                    setActive(item.name);
                    scrollToSection(item.id);
                  }}
                  className={`relative py-2 text-sm font-medium transition-all duration-300 ${
                    active === item.name
                      ? "text-pink-500"
                      : "text-gray-700 dark:text-gray-300 hover:text-pink-400"
                  }`}
                >
                  {item.name}

                  <span
                    className={`absolute left-0 bottom-0 h-0.5 rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-violet-500 transition-all duration-500 ${
                      active === item.name ? "w-full" : "w-0"
                    }`}
                  />
                </button>
              </li>
            ))}
          </ul>

          {/* Right Side */}
          <div className="flex items-center gap-4">

            {/* Theme Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`relative w-16 h-8 rounded-full transition-all duration-500 overflow-hidden ${
                darkMode
                  ? "bg-gradient-to-r from-purple-600 to-pink-500"
                  : "bg-gray-200"
              }`}
            >
              <span className="absolute left-2 top-1.5 text-xs">
                ☀️
              </span>

              <span className="absolute right-2 top-1.5 text-xs">
                🌙
              </span>

              <div
                className={`absolute top-1 w-6 h-6 rounded-full bg-white shadow-lg transition-all duration-500 ${
                  darkMode ? "translate-x-9" : "translate-x-1"
                }`}
              />
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden flex flex-col justify-center items-center gap-1 w-10 h-10"
            >
              <span
                className={`w-6 h-0.5 bg-gray-800 dark:bg-white transition-all duration-300 ${
                  isOpen ? "rotate-45 translate-y-1.5" : ""
                }`}
              />

              <span
                className={`w-6 h-0.5 bg-gray-800 dark:bg-white transition-all duration-300 ${
                  isOpen ? "opacity-0" : ""
                }`}
              />

              <span
                className={`w-6 h-0.5 bg-gray-800 dark:bg-white transition-all duration-300 ${
                  isOpen ? "-rotate-45 -translate-y-1.5" : ""
                }`}
              />
            </button>

          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-500 ${
            isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="flex flex-col items-center gap-6 py-6 border-t border-gray-200 dark:border-white/10">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActive(item.name);
                  scrollToSection(item.id);
                  setIsOpen(false);
                }}
                className={`transition-all duration-300 ${
                  active === item.name
                    ? "text-pink-500"
                    : "text-gray-700 dark:text-gray-300"
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;