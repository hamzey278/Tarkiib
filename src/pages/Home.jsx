import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ShieldAlert,
  ShieldCheck,
  Award,
  Users,
  Wrench,
  Clock,
  Briefcase,
  Compass,
  Zap,
  TrendingUp,
  Scale,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { servicesData } from "../data/servicesData";
import { projectsData } from "../data/projectsData";
import ServiceCard from "../components/ServiceCard";
import ProjectCard from "../components/ProjectCard";
import Timeline from "../components/Timeline";
import CTASection from "../components/CTASection";
import Modal from "../components/Modal";
import AnimatedSection from "../components/AnimatedSection";
import { useLanguage } from "../context/LanguageContext";

export default function Home() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const { currentLanguage, t } = useLanguage();

  // Take the first 3 services and 3 projects for the home overview
  const featuredServices = servicesData.slice(0, 3);
  const featuredProjects = projectsData.slice(0, 3);

  const slides = [
    {
      bgImage: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=80",
      badge: t("home.hero.badge1", "Mogadishu's Premier Builders"),
      title: t("home.hero.title1", "Your Ultimate Construction Partner"),
      desc: t("home.hero.desc1", "Delivering professional building construction, civil engineering, infrastructure, and project management solutions across Somalia.")
    },
    {
      bgImage: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=1600&q=80",
      badge: t("home.hero.badge2", "Engineering Excellence"),
      title: t("home.hero.title2", "Precision Engineered Infrastructure"),
      desc: t("home.hero.desc2", "Designing and executing structural, civil, and hydraulic engineering works to international specifications.")
    },
    {
      bgImage: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=80",
      badge: t("home.hero.badge3", "Precision & Integrity"),
      title: t("home.hero.title3", "Modern Architectural Masterpieces"),
      desc: t("home.hero.desc3", "Crafting bespoke commercial structures and premium residential spaces from concept to turnkey delivery.")
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const renderTitle = (titleText, highlightWord) => {
    if (!highlightWord) return titleText;
    const parts = titleText.split(highlightWord);
    if (parts.length > 1) {
      return (
        <>
          {parts[0]}
          <span className="text-accent">{highlightWord}</span>
          {parts[1]}
        </>
      );
    }
    return titleText;
  };

  const whyChooseUsData = [
    {
      title: t("home.capabilities.expTitle", "Experienced Professionals"),
      desc: t("home.capabilities.expDesc", "Our engineering and architectural design leads hold international credentials and decades of regional building experience."),
      icon: Users
    },
    {
      title: t("home.capabilities.qualTitle", "Quality Construction"),
      desc: t("home.capabilities.qualDesc", "We strictly apply international standards in concrete casting, reinforcement, and masonry work, guaranteeing long-lasting properties."),
      icon: Award
    },
    {
      title: t("home.capabilities.relTitle", "Reliable Delivery"),
      desc: t("home.capabilities.relDesc", "Using critical path project schedules, we track daily progress to complete constructions within pre-agreed timelines."),
      icon: Clock
    },
    {
      title: t("home.capabilities.commTitle", "Transparent Communication"),
      desc: t("home.capabilities.commDesc", "Clients receive weekly photo summaries, cash-flow ledger listings, and milestone validation sheets."),
      icon: Compass
    },
    {
      title: t("home.capabilities.innTitle", "Innovative Solutions"),
      desc: t("home.capabilities.innDesc", "From virtual 3D drafting to solar-grid utility engineering, we build using cutting-edge methodologies."),
      icon: Zap
    },
    {
      title: t("home.capabilities.cliTitle", "Client-Focused Approach"),
      desc: t("home.capabilities.cliDesc", "We adapt layouts, design finishes, and schedules to match the unique functional requests of each developer."),
      icon: TrendingUp
    }
  ];

  const commitmentData = [
    { title: t("home.safety.firstTitle", "Safety First"), desc: t("home.safety.firstDesc", "Strict site fencing, high-visibility vest requirements, and safety training modules for all laborers."), icon: ShieldAlert },
    { title: t("home.safety.qaTitle", "Quality Assurance"), desc: t("home.safety.qaDesc", "Routine concrete slump tests, cube crushing tests, and independent supervisor validations."), icon: ShieldCheck },
    { title: t("home.safety.workTitle", "Skilled Workforce"), desc: t("home.safety.workDesc", "All masons, carpenters, surveyors, and MEP engineers undergo strict training audits."), icon: Wrench },
    { title: t("home.safety.equipTitle", "Modern Equipment"), desc: t("home.safety.equipDesc", "Deploying high-efficiency concrete mixers, precise topographic levels, and transport vehicles."), icon: Scale },
    { title: t("home.safety.sustTitle", "Sustainable Practices"), desc: t("home.safety.sustDesc", "Energy conservation design layouts, solar integration capabilities, and low-waste plumbing routing."), icon: Zap },
    { title: t("home.safety.transTitle", "Project Transparency"), desc: t("home.safety.transDesc", "Open ledger policies where procurement invoices can be audited by our partners."), icon: Briefcase }
  ];

  return (
    <div className="w-full">
      {/* 1. HERO CAROUSEL SECTION */}
      <section className="relative h-screen flex items-center justify-center bg-primary text-white overflow-hidden">
        {/* Background slide images */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.0, ease: "easeInOut" }}
            className="absolute inset-0 z-0"
          >
            {/* Visual Mesh & Gradients */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary-dark/95 via-primary/85 to-slate-900/90 z-10" />
            <img
              src={slides[currentSlide].bgImage}
              alt="Tarkiib Construction Background"
              className="w-full h-full object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px] z-10" />
        <div className="absolute top-1/4 right-1/4 w-[40rem] h-[40rem] rounded-full bg-accent/15 blur-3xl z-10 pointer-events-none" />

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center"
            >
              {/* Animated badge header */}
              <span className="px-3.5 py-1.5 bg-accent/20 border border-accent text-accent text-xs font-bold uppercase tracking-widest rounded mb-6 select-none">
                {slides[currentSlide].badge}
              </span>

              {/* Headline Reveal */}
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight uppercase max-w-4xl font-heading">
                {renderTitle(
                  slides[currentSlide].title,
                  currentLanguage === "so"
                    ? currentSlide === 0
                      ? "Dhismaha"
                      : currentSlide === 1
                      ? "Naqshadeeyay"
                      : "Casri ah"
                    : currentSlide === 0
                    ? "Construction"
                    : currentSlide === 1
                    ? "Infrastructure"
                    : "Masterpieces"
                )}
              </h1>

              {/* Subheadline Reveal */}
              <p className="mt-6 text-white/85 text-base sm:text-lg md:text-xl max-w-2xl leading-relaxed font-sans">
                {slides[currentSlide].desc}
              </p>

              {/* Call to Actions */}
              <div className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                <Link to="/contact">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full sm:w-auto px-8 py-4 bg-accent hover:bg-accent-dark text-primary font-extrabold uppercase tracking-wider rounded shadow-lg transition-colors cursor-pointer"
                  >
                    {t("common.requestQuote", "Request Quote")}
                  </motion.button>
                </Link>
                <Link to="/projects">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full sm:w-auto px-8 py-4 bg-transparent hover:bg-white/10 border border-white/30 text-white font-bold uppercase tracking-wider rounded transition-colors cursor-pointer"
                  >
                    {t("common.exploreProjects", "Explore Projects")}
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Slide Selector Indicators */}
        <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 flex gap-3 z-30">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-3.5 h-3.5 rounded-full transition-all duration-300 ${
                currentSlide === idx ? "bg-accent scale-110" : "bg-white/30 hover:bg-white/50"
              } cursor-pointer`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={() => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1))}
          className="absolute left-6 top-1/2 -translate-y-1/2 hidden md:flex w-12 h-12 rounded-full border border-white/20 hover:border-white/50 bg-white/5 hover:bg-white/10 text-white items-center justify-center transition-all z-30 cursor-pointer"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
          className="absolute right-6 top-1/2 -translate-y-1/2 hidden md:flex w-12 h-12 rounded-full border border-white/20 hover:border-white/50 bg-white/5 hover:bg-white/10 text-white items-center justify-center transition-all z-30 cursor-pointer"
          aria-label="Next slide"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Floating Scroll Indicator */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-1 opacity-70 z-20">
          <span className="text-[10px] uppercase font-bold tracking-widest text-white/60">Scroll Down</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1.5 h-6 bg-accent rounded"
          />
        </div>
      </section>

      {/* 2. WHY CHOOSE TARKIIB */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <AnimatedSection variant="fade-up">
              <span className="text-accent font-bold text-xs uppercase tracking-widest block mb-2">
                {t("home.capabilities.tag", "Our Capabilities")}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-primary uppercase">
                {t("home.capabilities.title", "Why Choose Tarkiib")}
              </h2>
              <div className="w-12 h-1 bg-accent mx-auto mt-4 mb-5" />
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {t("home.capabilities.desc", "Tarkiib stands for transparency, engineering precision, and reliability. We ensure that your construction project is executed cleanly and safely.")}
              </p>
            </AnimatedSection>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUsData.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-all flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-lg bg-[#0B3B5A]/5 text-primary flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 stroke-[2]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-primary mb-2">{item.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. SERVICES OVERVIEW */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div className="max-w-2xl">
              <AnimatedSection variant="fade-right">
                <span className="text-accent font-bold text-xs uppercase tracking-widest block mb-2">
                  {t("home.offerings.tag", "What We Do")}
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-primary uppercase">
                  {t("home.offerings.title", "Construction Offerings")}
                </h2>
                <div className="w-12 h-1 bg-accent mt-4 mb-5" />
                <p className="text-slate-600 text-sm leading-relaxed">
                  {t("home.offerings.desc", "From initial earthworks surveying to structural block framework and premium interior fitouts, we offer unified end-to-end design and building services.")}
                </p>
              </AnimatedSection>
            </div>
            <AnimatedSection variant="fade-left" className="mt-6 md:mt-0">
              <Link to="/services">
                <button className="px-6 py-3 bg-[#0B3B5A] hover:bg-primary-dark text-white font-bold text-sm uppercase tracking-wider rounded transition-colors flex items-center gap-2 group cursor-pointer">
                  {t("common.allServices", "All Services")}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
            </AnimatedSection>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredServices.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. CONSTRUCTION PROCESS (TIMELINE) */}
      <section className="py-24 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <AnimatedSection variant="fade-up">
              <span className="text-accent font-bold text-xs uppercase tracking-widest block mb-2">
                {t("home.process.tag", "Step-by-Step")}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-primary uppercase">
                {t("home.process.title", "Our Construction Process")}
              </h2>
              <div className="w-12 h-1 bg-accent mx-auto mt-4 mb-5" />
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {t("home.process.desc", "Tarkiib removes construction stress by structuring work into clear milestones. Here is how we ensure project success:")}
              </p>
            </AnimatedSection>
          </div>

          <Timeline />
        </div>
      </section>

      {/* 5. FEATURED PROJECTS */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div className="max-w-2xl">
              <AnimatedSection variant="fade-right">
                <span className="text-accent font-bold text-xs uppercase tracking-widest block mb-2">
                  {t("home.projects.tag", "Featured Work")}
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-primary uppercase">
                  {t("home.projects.title", "Projects Showcase")}
                </h2>
                <div className="w-12 h-1 bg-accent mt-4 mb-5" />
                <p className="text-slate-600 text-sm leading-relaxed">
                  {t("home.projects.desc", "Explore how we apply concrete engineering and aesthetic styling to infrastructure, residential, and corporate projects in Somalia.")}
                </p>
              </AnimatedSection>
            </div>
            <AnimatedSection variant="fade-left" className="mt-6 md:mt-0">
              <Link to="/projects">
                <button className="px-6 py-3 bg-[#0B3B5A] hover:bg-primary-dark text-white font-bold text-sm uppercase tracking-wider rounded transition-colors flex items-center gap-2 group cursor-pointer">
                  {t("common.browsePortfolio", "Browse Portfolio")}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
            </AnimatedSection>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onClick={() => setSelectedProject(project)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. SAFETY & QUALITY COMMITMENT */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <AnimatedSection variant="fade-up">
              <span className="text-accent font-bold text-xs uppercase tracking-widest block mb-2">
                {t("home.safety.tag", "Standards of Excellence")}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-primary uppercase">
                {t("home.safety.title", "Safety & Quality Commitment")}
              </h2>
              <div className="w-12 h-1 bg-accent mx-auto mt-4 mb-5" />
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {t("home.safety.desc", "Tarkiib does not take safety or material compromises. We strictly follow security layouts and verify raw material metrics at every milestone.")}
              </p>
            </AnimatedSection>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {commitmentData.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-full bg-accent/10 text-primary flex items-center justify-center mb-6">
                      <Icon className="w-5 h-5 stroke-[2] text-[#0B3B5A]" />
                    </div>
                    <h3 className="font-bold text-lg text-primary mb-2">{item.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. CALL TO ACTION BANNER */}
      <CTASection />

      {/* Project details modal */}
      <Modal
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        project={selectedProject}
      />
    </div>
  );
}
