import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";

// Helper to reset scroll position on page change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // If route doesn't have a hash, scroll to top
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return null;
}

import { LanguageProvider } from "./context/LanguageContext";

function AppContent() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Scroll tracker */}
      <ScrollToTop />

      {/* Global Sticky Header */}
      <Navbar />

      {/* Page Body Viewport */}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          
          {/* Fallback route redirection */}
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      {/* Global Brand Footer */}
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </Router>
  );
}
