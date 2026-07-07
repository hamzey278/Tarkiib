import { motion } from "framer-motion";
import { Users, HardHat, Compass, Layers } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const iconMap = {
  engineering: HardHat,
  operations: Users,
  surveying: Compass,
  finishing: Layers
};

export default function TeamCard({ department, index }) {
  const Icon = iconMap[department.iconType] || HardHat;
  const { currentLanguage } = useLanguage();

  const displayName = currentLanguage === "so" ? (department.nameSo || department.name) : department.name;
  const displayDesc = currentLanguage === "so" ? (department.descriptionSo || department.description) : department.description;
  const displaySpecialties = currentLanguage === "so" ? (department.specialtiesSo || department.specialties) : department.specialties;
  
  const displayStaffCount = currentLanguage === "so"
    ? department.staffCount
        .replace("Designers", "Naqshadeeyayaal")
        .replace("Specialists", "Khabiirro")
        .replace("Supervisors", "Kormeerayaal")
        .replace("Artisans", "Farsamoyaqaanno")
    : department.staffCount;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6 }}
      className="bg-white rounded-xl shadow-md border border-slate-100 p-8 flex flex-col justify-between hover:shadow-xl transition-all duration-300"
    >
      <div>
        {/* Header Icon */}
        <div className="w-12 h-12 rounded-lg bg-[#0B3B5A]/5 text-primary flex items-center justify-center mb-6">
          <Icon className="w-6 h-6 stroke-[2]" />
        </div>

        {/* Title */}
        <h3 className="font-sans font-bold text-xl text-primary mb-3">
          {displayName}
        </h3>

        {/* Description */}
        <p className="text-slate-600 text-sm leading-relaxed mb-6">
          {displayDesc}
        </p>
      </div>

      <div>
        {/* Core Competencies */}
        <div className="border-t border-slate-100 pt-5 mt-2">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest block mb-3">
            {currentLanguage === "so" ? "Xirfadaha Muhiimka Ah" : "Core Specialties"}
          </span>
          <div className="flex flex-wrap gap-2">
            {displaySpecialties.map((spec) => (
              <span
                key={spec}
                className="text-xs bg-slate-50 text-primary border border-slate-200 px-2.5 py-1 rounded"
              >
                {spec}
              </span>
            ))}
          </div>
        </div>

        {/* Size Badge (End-aligned, no "Tarkiib Internal Team" label) */}
        <div className="mt-5 flex items-center justify-end text-xs text-slate-500">
          <span className="font-bold text-accent bg-accent/10 px-2.5 py-1 rounded">
            {displayStaffCount}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
