import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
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
  Scale
} from "lucide-react";
import { servicesData } from "../data/servicesData";
import { projectsData } from "../data/projectsData";
import ServiceCard from "../components/ServiceCard";
import ProjectCard from "../components/ProjectCard";
import Timeline from "../components/Timeline";
import CTASection from "../components/CTASection";
import Modal from "../components/Modal";
import AnimatedSection from "../components/AnimatedSection";

export default function Home() {
  const [selectedProject, setSelectedProject] = useState(null);

  // Take the first 3 services and 3 projects for the home overview
  const featuredServices = servicesData.slice(0, 3);
  const featuredProjects = projectsData.slice(0, 3);

  const whyChooseUsData = [
    {
      title: "Experienced Professionals",
      desc: "Our engineering and architectural design leads hold international credentials and decades of regional building experience.",
      icon: Users
    },
    {
      title: "Quality Construction",
      desc: "We strictly apply international standards in concrete casting, reinforcement, and masonry work, guaranteeing long-lasting properties.",
      icon: Award
    },
    {
      title: "Reliable Delivery",
      desc: "Using critical path project schedules, we track daily progress to complete constructions within pre-agreed timelines.",
      icon: Clock
    },
    {
      title: "Transparent Communication",
      desc: "Clients receive weekly photo summaries, cash-flow ledger listings, and milestone validation sheets.",
      icon: Compass
    },
    {
      title: "Innovative Solutions",
      desc: "From virtual 3D drafting to solar-grid utility engineering, we build using cutting-edge methodologies.",
      icon: Zap
    },
    {
      title: "Client-Focused Approach",
      desc: "We adapt layouts, design finishes, and schedules to match the unique functional requests of each developer.",
      icon: TrendingUp
    }
  ];

  const commitmentData = [
    { title: "Safety First", desc: "Strict site fencing, high-visibility vest requirements, and safety training modules for all laborers.", icon: ShieldAlert },
    { title: "Quality Assurance", desc: "Routine concrete slump tests, cube crushing tests, and independent supervisor validations.", icon: ShieldCheck },
    { title: "Skilled Workforce", desc: "All masons, carpenters, surveyors, and MEP engineers undergo strict training audits.", icon: Wrench },
    { title: "Modern Equipment", desc: "Deploying high-efficiency concrete mixers, precise topographic levels, and transport vehicles.", icon: Scale },
    { title: "Sustainable Practices", desc: "Energy conservation design layouts, solar integration capabilities, and low-waste plumbing routing.", icon: Zap },
    { title: "Project Transparency", desc: "Open ledger policies where procurement invoices can be audited by our partners.", icon: Briefcase }
  ];

  return (
    <div className="w-full">
      {/* 1. HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center bg-primary text-white overflow-hidden">
        {/* Visual Mesh & Gradients */}
        <div className="absolute inset-0 bg-gradient-to-tr from-primary-dark via-primary/95 to-slate-900 z-0" />
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px] z-0" />
        <div className="absolute top-1/4 right-1/4 w-[40rem] h-[40rem] rounded-full bg-accent/20 blur-3xl z-0" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          {/* Animated badge header */}
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="px-3.5 py-1.5 bg-accent/20 border border-accent text-accent text-xs font-bold uppercase tracking-widest rounded mb-6 select-none"
          >
            Mogadishu's Premier Builders
          </motion.span>

          {/* Headline Reveal */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight uppercase max-w-4xl"
          >
            Your Ultimate <span className="text-accent">Construction</span> Partner
          </motion.h1>

          {/* Subheadline Reveal */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 text-white/80 text-base sm:text-lg md:text-xl max-w-2xl leading-relaxed"
          >
            Delivering professional building construction, civil engineering, infrastructure, and project management solutions across Somalia.
          </motion.p>

          {/* Call to Actions */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <Link to="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto px-8 py-4 bg-accent hover:bg-accent-dark text-primary font-extrabold uppercase tracking-wider rounded shadow-lg transition-colors cursor-pointer"
              >
                Request Quote
              </motion.button>
            </Link>
            <Link to="/projects">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto px-8 py-4 bg-transparent hover:bg-white/10 border border-white/30 text-white font-bold uppercase tracking-wider rounded transition-colors cursor-pointer"
              >
                Explore Projects
              </motion.button>
            </Link>
          </motion.div>
        </div>

        {/* Floating Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-1 opacity-70">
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
              <span className="text-accent font-bold text-xs uppercase tracking-widest block mb-2">Our Capabilities</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-primary uppercase">
                Why Choose Tarkiib
              </h2>
              <div className="w-12 h-1 bg-accent mx-auto mt-4 mb-5" />
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Tarkiib stands for transparency, engineering precision, and reliability. We ensure that your construction project is executed cleanly and safely.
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
                <span className="text-accent font-bold text-xs uppercase tracking-widest block mb-2">Our Solutions</span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-primary uppercase">
                  Construction Offerings
                </h2>
                <div className="w-12 h-1 bg-accent mt-4 mb-5" />
                <p className="text-slate-600 text-sm leading-relaxed">
                  From initial earthworks surveying to structural block framework and premium interior fitouts, we offer unified end-to-end design and building services.
                </p>
              </AnimatedSection>
            </div>
            <AnimatedSection variant="fade-left" className="mt-6 md:mt-0">
              <Link to="/services">
                <button className="px-6 py-3 bg-[#0B3B5A] hover:bg-primary-dark text-white font-bold text-sm uppercase tracking-wider rounded transition-colors flex items-center gap-2 group cursor-pointer">
                  All Services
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
              <span className="text-accent font-bold text-xs uppercase tracking-widest block mb-2">Step-by-Step</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-primary uppercase">
                Our Construction Process
              </h2>
              <div className="w-12 h-1 bg-accent mx-auto mt-4 mb-5" />
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Tarkiib removes construction stress by structuring work into clear milestones. Here is how we ensure project success:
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
                <span className="text-accent font-bold text-xs uppercase tracking-widest block mb-2">Featured Work</span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-primary uppercase">
                  Projects Showcase
                </h2>
                <div className="w-12 h-1 bg-accent mt-4 mb-5" />
                <p className="text-slate-600 text-sm leading-relaxed">
                  Explore how we apply concrete engineering and aesthetic styling to infrastructure, residential, and corporate projects in Somalia.
                </p>
              </AnimatedSection>
            </div>
            <AnimatedSection variant="fade-left" className="mt-6 md:mt-0">
              <Link to="/projects">
                <button className="px-6 py-3 bg-[#0B3B5A] hover:bg-primary-dark text-white font-bold text-sm uppercase tracking-wider rounded transition-colors flex items-center gap-2 group cursor-pointer">
                  Browse Portfolio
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
              <span className="text-accent font-bold text-xs uppercase tracking-widest block mb-2">Standards of Excellence</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-primary uppercase">
                Safety & Quality Commitment
              </h2>
              <div className="w-12 h-1 bg-accent mx-auto mt-4 mb-5" />
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Tarkiib does not take safety or material compromises. We strictly follow security layouts and verify raw material metrics at every milestone.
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
