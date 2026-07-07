import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import logoLight from "../assets/logo-light.svg";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { currentLanguage, toggleLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: t("nav.home", "Home"), path: "/" },
    { name: t("nav.about", "About Us"), path: "/about" },
    { name: t("nav.whatWeDo", "What We Do"), path: "/services" },
    { name: t("nav.projects", "Projects"), path: "/projects" },
    { name: t("nav.contact", "Contact"), path: "/contact" }
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-primary/90 backdrop-blur-md shadow-lg border-b border-white/10 py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center group">
              <img 
                src={logoLight} 
                alt="Tarkiib Construction Logo" 
                className="h-10 w-auto transform group-hover:scale-105 transition-transform duration-300"
              />
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `relative text-sm font-medium tracking-wide uppercase transition-colors py-1 ${
                      isActive ? "text-accent" : "text-white/80 hover:text-white"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.name}
                      {isActive && (
                        <motion.div
                          layoutId="activeNavLine"
                          className="absolute -bottom-1 left-0 right-0 h-0.5 bg-accent"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* Language Switcher and Request Quote */}
            <div className="hidden md:flex items-center gap-5">
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-1 text-xs font-bold tracking-wider uppercase text-white/80 hover:text-white px-3 py-1.5 rounded-full border border-white/10 hover:border-white/30 bg-white/5 transition-all cursor-pointer"
                aria-label="Toggle language"
              >
                <span className={currentLanguage === "en" ? "text-accent" : "text-white/60"}>EN</span>
                <span className="text-white/20">|</span>
                <span className={currentLanguage === "so" ? "text-accent" : "text-white/60"}>SO</span>
              </button>

              <Link to="/contact?quote=true">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-5 py-2.5 bg-accent hover:bg-accent-dark text-primary font-bold text-sm tracking-wide rounded-md shadow-md hover:shadow-accent/20 transition-colors flex items-center gap-2 group cursor-pointer"
                >
                  {t("nav.requestQuote", "Request Quote")}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </Link>
            </div>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-md text-white/90 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-[60px] z-40 bg-primary/95 backdrop-blur-lg md:hidden flex flex-col justify-start px-6 pt-10 pb-6 border-t border-white/5"
          >
            <nav className="flex flex-col gap-6 mb-6">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `text-xl font-semibold tracking-wider uppercase transition-colors border-b border-white/5 pb-2 ${
                      isActive ? "text-accent" : "text-white/80"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/5">
              <span className="text-sm font-semibold tracking-wider uppercase text-white/60">Language / Luqadda</span>
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-1.5 text-sm font-bold tracking-widest uppercase text-white px-4 py-2 rounded-full border border-white/10 bg-white/5"
              >
                <span className={currentLanguage === "en" ? "text-accent" : "text-white/60"}>EN</span>
                <span className="text-white/20">|</span>
                <span className={currentLanguage === "so" ? "text-accent" : "text-white/60"}>SO</span>
              </button>
            </div>

            <Link to="/contact?quote=true" className="w-full mt-auto">
              <button className="w-full py-4 bg-accent hover:bg-accent-dark text-primary font-bold tracking-widest rounded-md shadow-lg flex items-center justify-center gap-2 text-base cursor-pointer">
                {t("nav.requestQuote", "Request Quote")}
                <ArrowRight className="w-5 h-5" />
              </button>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
