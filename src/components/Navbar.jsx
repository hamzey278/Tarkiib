import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ArrowRight, Building2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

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
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Projects", path: "/projects" },
    { name: "Contact", path: "/contact" }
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
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center shadow-md transform group-hover:scale-105 transition-transform">
                <Building2 className="text-primary w-6 h-6 stroke-[2.5]" />
              </div>
              <div className="flex flex-col">
                <span className="font-sans font-extrabold text-xl text-white tracking-wider leading-none">
                  TARKIIB
                </span>
                <span className="font-sans text-[10px] text-accent font-semibold tracking-widest mt-0.5">
                  CONSTRUCTION
                </span>
              </div>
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

            {/* Request Quote Button */}
            <div className="hidden md:block">
              <Link to="/contact?quote=true">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-5 py-2.5 bg-accent hover:bg-accent-dark text-primary font-bold text-sm tracking-wide rounded-md shadow-md hover:shadow-accent/20 transition-colors flex items-center gap-2 group"
                >
                  Request Quote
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
            <nav className="flex flex-col gap-6 mb-8">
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
            <Link to="/contact?quote=true" className="w-full mt-auto">
              <button className="w-full py-4 bg-accent hover:bg-accent-dark text-primary font-bold tracking-widest rounded-md shadow-lg flex items-center justify-center gap-2 text-base">
                Request Quote
                <ArrowRight className="w-5 h-5" />
              </button>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
