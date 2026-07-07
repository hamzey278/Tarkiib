import { motion } from "framer-motion";
import { MessageSquare, ClipboardList, HardHat, ShieldCheck } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function Timeline() {
  const { t } = useLanguage();

  const steps = [
    {
      stepNum: "01",
      title: t("home.process.consultTitle", "Consultation"),
      desc: t("home.process.consultDesc", "Understand project goals, spatial requirements, budget limitations, and site parameters. We lay out the ground rules and coordinate initial design requirements."),
      icon: MessageSquare,
      color: "bg-[#0B3B5A]"
    },
    {
      stepNum: "02",
      title: t("home.process.planTitle", "Planning & Design"),
      desc: t("home.process.planDesc", "Develop detailed 3D designs, engineering blueprints, materials lists, exact costs, schedules, and secure municipality permits to ensure zero design friction."),
      icon: ClipboardList,
      color: "bg-[#F4B544]"
    },
    {
      stepNum: "03",
      title: t("home.process.constructTitle", "Construction"),
      desc: t("home.process.constructDesc", "Execute concrete pouring, structural blockwork, utility piping routing, and finishes according to strict international engineering norms under strict safety audits."),
      icon: HardHat,
      color: "bg-[#0B3B5A]"
    },
    {
      stepNum: "04",
      title: t("home.process.inspectTitle", "Inspection & Handover"),
      desc: t("home.process.inspectDesc", "Execute full inspections, test utilities, clean facades, compile structural documentation, and deliver completed keys to our client under guaranteed warranties."),
      icon: ShieldCheck,
      color: "bg-[#F4B544]"
    }
  ];

  return (
    <div className="relative max-w-5xl mx-auto px-4 py-12">
      {/* Central line for desktop */}
      <div className="absolute left-1/2 transform -translate-x-1/2 top-4 bottom-4 w-1 bg-slate-200 hidden md:block" />

      <div className="space-y-12 md:space-y-20">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          const isEven = idx % 2 === 0;

          return (
            <div key={step.stepNum} className="relative flex flex-col md:flex-row items-center justify-between">
              {/* Left Side Content (Desktop) */}
              <div className={`w-full md:w-[45%] ${isEven ? "md:order-1 text-left md:text-right" : "md:order-3 text-left"} mb-6 md:mb-0`}>
                <motion.div
                  initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-white p-6 md:p-8 rounded-xl shadow-md border border-slate-100 hover:shadow-lg transition-shadow relative"
                >
                  <span className="text-4xl font-extrabold text-slate-200 block mb-2 font-mono">
                    {step.stepNum}
                  </span>
                  <h3 className="text-xl font-bold text-primary mb-3">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {step.desc}
                  </p>
                </motion.div>
              </div>

              {/* Central Badge Pin */}
              <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 z-10 flex items-center justify-center md:order-2">
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 200, delay: idx * 0.1 }}
                  className={`w-10 h-10 md:w-12 md:h-12 rounded-full border-4 border-white shadow-md flex items-center justify-center text-white ${
                    idx % 2 === 0 ? "bg-primary" : "bg-accent"
                  }`}
                >
                  <Icon className={`w-4 h-4 md:w-5 md:h-5 ${idx % 2 === 0 ? "text-white" : "text-primary"}`} />
                </motion.div>
              </div>

              {/* Right Side Spacer/Empty Column (Desktop) */}
              <div className="w-full md:w-[45%] md:order-3 hidden md:block" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
