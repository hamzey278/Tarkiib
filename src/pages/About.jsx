import { motion } from "framer-motion";
import { ShieldCheck, Users, Target, Eye, Star, Heart, Lightbulb, Compass, Award } from "lucide-react";
import PageHeader from "../components/PageHeader";
import TeamCard from "../components/TeamCard";
import AnimatedSection from "../components/AnimatedSection";

export default function About() {
  const coreValues = [
    {
      title: "Integrity",
      desc: "We stand by our words. We run transparent procurement ledgers and charge no hidden fees, securing trust first.",
      icon: ShieldCheck
    },
    {
      title: "Excellence",
      desc: "We follow strict engineering calculations and use premium materials to build structures that withstand climate factors.",
      icon: Award
    },
    {
      title: "Innovation",
      desc: "We adopt modern 3D drafting layouts, computer-calculated load modeling, and eco-friendly utility integrations.",
      icon: Lightbulb
    },
    {
      title: "Safety",
      desc: "Our job sites follow rigorous fencing, harness, and hard hat rules. We aim for zero accidents on every project.",
      icon: Compass
    },
    {
      title: "Collaboration",
      desc: "We treat developers and landowners as design partners, incorporating layout feedback dynamically.",
      icon: Users
    }
  ];

  const departments = [
    {
      name: "Architectural & CAD Drafting",
      description: "Creates 3D visualization, detailed floor layouts, spatial plans, and drafts for municipality permit submission.",
      iconType: "surveying",
      specialties: ["3D Visual Renderings", "Building Space Layouts", "Autodesk CAD Planning"],
      staffCount: "5 Designers"
    },
    {
      name: "Structural & Civil Engineering",
      description: "Performs geotechnical soil analysis, calculates load distributions, determines concrete mixing formulas, and audits rebar gauges.",
      iconType: "engineering",
      specialties: ["Foundation Engineering", "Concrete Crushing Testing", "Rebar Load Auditing"],
      staffCount: "6 Specialists"
    },
    {
      name: "Site Operations & Safety Management",
      description: "Directs physical daily site construction, coordinates heavy machinery logistics, supervises labor, and enforces safety protocols.",
      iconType: "operations",
      specialties: ["Milestone Delivery Monitoring", "Site Layout Inspections", "First-Aid Safety Compliance"],
      staffCount: "12 Supervisors"
    },
    {
      name: "Interior & Exterior Finishing Team",
      description: "Executes final plastering, custom floor tiling, gypsum ceiling suspended grids, facade ACP cladding, and weather-proof painting.",
      iconType: "finishing",
      specialties: ["Gypsum Ceilings & Lighting", "High-End Tiling & Stone Work", "Facade panel cladding"],
      staffCount: "15 Artisans"
    }
  ];

  return (
    <div className="w-full">
      {/* Page Header */}
      <PageHeader
        title="About Our Company"
        subtitle="Establishing a legacy of reliable engineering and premium building delivery across Somalia."
      />

      {/* 1. COMPANY OVERVIEW */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Content Column */}
            <div>
              <AnimatedSection variant="fade-right">
                <span className="text-accent font-bold text-xs uppercase tracking-widest block mb-2">Who We Are</span>
                <h2 className="text-3xl font-extrabold text-primary mb-6 uppercase">
                  Tarkiib Construction
                </h2>
                <div className="w-12 h-1 bg-accent mb-6" />
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  Tarkiib Construction is a modern, full-service building and civil engineering firm headquartered in Mogadishu, Somalia. We were founded to bridge the gap between architectural vision and structural execution by adhering strictly to international quality baselines.
                </p>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  Our portfolio ranges from high-end family villas and multi-story corporate towers to urban municipal drainage infrastructure. We control every stage of the design-build lifecycle, which allows us to optimize materials cost and shorten project schedules.
                </p>
                <p className="text-slate-600 text-sm leading-relaxed">
                  We serve private developers, public municipal entities, and commercial businesses. Our teams bring rigorous supervision, structured scheduling, and open ledger communication to ensure your property investments deliver lasting value.
                </p>
              </AnimatedSection>
            </div>

            {/* Right Graphics/Highlight Column */}
            <div className="bg-slate-50 p-8 sm:p-10 rounded-xl border border-slate-100 relative">
              {/* Graphic accents */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-bl-full" />
              
              <AnimatedSection variant="fade-left">
                <h3 className="text-lg font-bold text-primary mb-6 uppercase tracking-wider">
                  Commitment to Quality
                </h3>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center shrink-0 text-primary">
                      <span className="text-xs font-extrabold">01</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-primary mb-1">No Material Compromise</h4>
                      <p className="text-slate-500 text-xs leading-relaxed">We source certified high-grade cement, tested steel rebars, and weather-proof external compounds.</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center shrink-0 text-primary">
                      <span className="text-xs font-extrabold">02</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-primary mb-1">Engineering Oversight</h4>
                      <p className="text-slate-500 text-xs leading-relaxed">Our qualified civil engineers oversee key concrete castings and foundation works, signing off on structural sheets.</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center shrink-0 text-primary">
                      <span className="text-xs font-extrabold">03</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-primary mb-1">Zero-Injury Safety Goal</h4>
                      <p className="text-slate-500 text-xs leading-relaxed">We secure job site perimeters, enforce protective gear, and hold weekly safety checklists with site workers.</p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            </div>

          </div>
        </div>
      </section>

      {/* 2. MISSION & VISION */}
      <section className="py-20 bg-primary text-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Mission */}
            <AnimatedSection variant="fade-right" className="bg-white/5 border border-white/10 p-8 sm:p-10 rounded-xl">
              <div className="w-12 h-12 rounded-lg bg-accent/20 text-accent flex items-center justify-center mb-6">
                <Target className="w-6 h-6 stroke-[2]" />
              </div>
              <h3 className="text-2xl font-extrabold uppercase tracking-wide mb-4">Our Mission</h3>
              <p className="text-white/80 text-sm sm:text-base leading-relaxed">
                "Deliver high-quality, structurally-sound construction solutions that exceed client expectations, applying safety standards and transparent cost structures across Somalia."
              </p>
            </AnimatedSection>

            {/* Vision */}
            <AnimatedSection variant="fade-left" className="bg-white/5 border border-white/10 p-8 sm:p-10 rounded-xl">
              <div className="w-12 h-12 rounded-lg bg-accent/20 text-accent flex items-center justify-center mb-6">
                <Eye className="w-6 h-6 stroke-[2]" />
              </div>
              <h3 className="text-2xl font-extrabold uppercase tracking-wide mb-4">Our Vision</h3>
              <p className="text-white/80 text-sm sm:text-base leading-relaxed">
                "To become Somalia’s most trusted and innovative construction company, recognized for engineering excellence, timely milestone handovers, and sustainable practices."
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* 3. CORE VALUES */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <AnimatedSection variant="fade-up">
              <span className="text-accent font-bold text-xs uppercase tracking-widest block mb-2">Our Foundation</span>
              <h2 className="text-3xl font-extrabold text-primary uppercase">Our Core Values</h2>
              <div className="w-12 h-1 bg-accent mx-auto mt-4 mb-5" />
              <p className="text-slate-600 text-sm">
                These five values guide Tarkiib's design choices, site operations, client relationships, and team management.
              </p>
            </AnimatedSection>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {coreValues.map((value, idx) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  whileHover={{ y: -5 }}
                  className="bg-white p-6 rounded-lg border border-slate-100 shadow-sm text-center flex flex-col items-center hover:shadow-md transition-all"
                >
                  <div className="w-10 h-10 rounded-full bg-primary/5 text-primary flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 stroke-[2]" />
                  </div>
                  <h3 className="font-bold text-primary mb-2">{value.title}</h3>
                  <p className="text-slate-500 text-xs leading-relaxed">{value.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. TEAM SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <AnimatedSection variant="fade-up">
              <span className="text-accent font-bold text-xs uppercase tracking-widest block mb-2">Our Structure</span>
              <h2 className="text-3xl font-extrabold text-primary uppercase">Technical Departments</h2>
              <div className="w-12 h-1 bg-accent mx-auto mt-4 mb-5" />
              <p className="text-slate-600 text-sm">
                Instead of simple labor, we execute projects using distinct specialized departments, each run by certified engineering leads.
              </p>
            </AnimatedSection>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {departments.map((dept, index) => (
              <TeamCard key={dept.name} department={dept} index={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
