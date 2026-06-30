import { motion } from "framer-motion";
import { Users, HardHat, Compass, Layers } from "lucide-react";

const iconMap = {
  engineering: HardHat,
  operations: Users,
  surveying: Compass,
  finishing: Layers
};

export default function TeamCard({ department, index }) {
  const Icon = iconMap[department.iconType] || HardHat;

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
          {department.name}
        </h3>

        {/* Description */}
        <p className="text-slate-600 text-sm leading-relaxed mb-6">
          {department.description}
        </p>
      </div>

      <div>
        {/* Core Competencies */}
        <div className="border-t border-slate-100 pt-5 mt-2">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest block mb-3">
            Core Specialties
          </span>
          <div className="flex flex-wrap gap-2">
            {department.specialties.map((spec) => (
              <span
                key={spec}
                className="text-xs bg-slate-50 text-primary border border-slate-200 px-2.5 py-1 rounded"
              >
                {spec}
              </span>
            ))}
          </div>
        </div>

        {/* Size Badge */}
        <div className="mt-5 flex items-center justify-between text-xs text-slate-500">
          <span>Tarkiib Internal Team</span>
          <span className="font-bold text-[#F4B544] bg-[#F4B544]/10 px-2 py-0.5 rounded">
            {department.staffCount}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
