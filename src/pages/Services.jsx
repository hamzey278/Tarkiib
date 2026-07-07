import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp, Check, ArrowRight, Building2, HardHat, Hammer, Briefcase, Palette, PenTool } from "lucide-react";
import { servicesData } from "../data/servicesData";
import PageHeader from "../components/PageHeader";
import AnimatedSection from "../components/AnimatedSection";
import { useLanguage } from "../context/LanguageContext";
import projectSunset from "../assets/project-sunset.jpg";
import projectSunsetDetailed from "../assets/project-sunset-detailed.jpg";
import projectResidential from "../assets/project-residential.jpg";
import projectNight from "../assets/project-night.jpg";

const iconMap = {
  Building2: Building2,
  HardHat: HardHat,
  Hammer: Hammer,
  Briefcase: Briefcase,
  Palette: Palette,
  PenTool: PenTool
};

const imageMap = {
  "building-construction": projectSunset,
  "civil-engineering": "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=800&q=80",
  "renovation-remodeling": projectNight,
  "project-management": "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80",
  "interior-exterior-finishing": projectResidential,
  "design-build": projectSunsetDetailed
};

export default function Services() {
  const { t } = useLanguage();
  const [activeId, setActiveId] = useState("building-construction");
  const location = useLocation();

  // Scroll to hash-linked service if present
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      const exists = servicesData.some((s) => s.id === id);
      if (exists) {
        setActiveId(id);
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    }
  }, [location]);

  const toggleAccordion = (id) => {
    setActiveId((prev) => (prev === id ? "" : id));
  };

  return (
    <div className="w-full">
      {/* Page Header */}
      <PageHeader
        title={t("services.header.title", "What We Do")}
        subtitle={t("services.header.subtitle", "Professional structural execution, architectural drafting, civil utilities, and high-end fitouts tailored for developers in Somalia.")}
      />

      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-12">
            <AnimatedSection variant="fade-up">
              <span className="text-accent font-bold text-xs uppercase tracking-widest block mb-2">Technical Capabilities</span>
              <h2 className="text-3xl font-extrabold text-primary uppercase">Detailed Service Briefs</h2>
              <div className="w-12 h-1 bg-accent mx-auto mt-4 mb-5" />
              <p className="text-slate-600 text-sm">
                Click on any construction category below to expand details regarding technical scope, structural benefits, and milestone processes.
              </p>
            </AnimatedSection>
          </div>

          {/* Accordion List */}
          <div className="space-y-4">
            {servicesData.map((service, index) => {
              const Icon = iconMap[service.iconName] || Building2;
              const isOpen = activeId === service.id;
              const imgUrl = imageMap[service.id];

              return (
                <div
                  key={service.id}
                  id={service.id}
                  className={`border rounded-xl overflow-hidden transition-all duration-300 ${
                    isOpen ? "border-[#0B3B5A] shadow-md" : "border-slate-200 hover:border-[#0B3B5A]/50 bg-slate-50/50"
                  }`}
                >
                  {/* Accordion Toggle Header */}
                  <button
                    onClick={() => toggleAccordion(service.id)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none cursor-pointer hover:bg-slate-50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                        isOpen ? "bg-primary text-accent" : "bg-primary/5 text-primary"
                      }`}>
                        <Icon className="w-5 h-5 stroke-[2]" />
                      </div>
                      <span className="font-sans font-bold text-lg text-primary">{service.title}</span>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-primary stroke-[2.5]" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-400 stroke-[2.5]" />
                    )}
                  </button>

                  {/* Accordion Collapsible Content */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: "easeInOut" }}
                      >
                        <div className="border-t border-slate-100 p-6 sm:p-8 bg-white grid grid-cols-1 lg:grid-cols-2 gap-8">
                          
                          {/* Left Column: Description & Image */}
                          <div className="space-y-6">
                            <div className="relative aspect-video w-full rounded-lg overflow-hidden bg-slate-900 border border-slate-100">
                              <img
                                src={imgUrl}
                                alt={service.title}
                                className="w-full h-full object-cover object-center"
                                loading="lazy"
                              />
                            </div>
                            <div>
                              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">Service Overview</h4>
                              <p className="text-slate-600 text-sm leading-relaxed">{service.fullDesc}</p>
                            </div>
                          </div>

                          {/* Right Column: Benefits & Milestones */}
                          <div className="space-y-6">
                            {/* Benefits checklist */}
                            <div>
                              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">Key Structural Benefits</h4>
                              <ul className="space-y-2">
                                {service.benefits.map((benefit, bIdx) => (
                                  <li key={bIdx} className="text-xs text-slate-600 flex items-start gap-2 leading-relaxed">
                                    <Check className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                                    <span>{benefit}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Numbered Milestone steps */}
                            <div>
                              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">Implementation Sequence</h4>
                              <div className="space-y-3">
                                {service.process.map((pStep) => (
                                  <div key={pStep.step} className="flex gap-3 items-start">
                                    <span className="w-5 h-5 rounded-full bg-accent/20 text-[#0B3B5A] text-[10px] font-extrabold flex items-center justify-center shrink-0 mt-0.5 font-mono">
                                      {pStep.step}
                                    </span>
                                    <div>
                                      <h5 className="font-bold text-xs text-primary">{pStep.title}</h5>
                                      <p className="text-[11px] text-slate-500 leading-relaxed mt-0.5">{pStep.desc}</p>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Projects & Contact Links */}
                            <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-4 items-center">
                              <Link
                                to={`/projects?category=${service.relatedCategory}`}
                                className="inline-flex items-center gap-1.5 text-primary hover:text-accent font-bold text-xs uppercase tracking-wider transition-colors"
                              >
                                View Related Projects
                                <ArrowRight className="w-3.5 h-3.5" />
                              </Link>
                              <span className="text-slate-300 hidden sm:inline">|</span>
                              <Link
                                to={`/contact?service=${service.id}`}
                                className="inline-flex items-center gap-1.5 text-accent hover:text-primary font-bold text-xs uppercase tracking-wider transition-colors"
                              >
                                Request Quote for this
                                <ArrowRight className="w-3.5 h-3.5" />
                              </Link>
                            </div>

                          </div>

                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </section>
    </div>
  );
}
