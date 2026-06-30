import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Building2, HardHat, Hammer, Briefcase, Palette, PenTool, ArrowRight } from "lucide-react";

const iconMap = {
  Building2: Building2,
  HardHat: HardHat,
  Hammer: Hammer,
  Briefcase: Briefcase,
  Palette: Palette,
  PenTool: PenTool
};

export default function ServiceCard({ service, index }) {
  const IconComponent = iconMap[service.iconName] || Building2;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6 }}
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col justify-between overflow-hidden group"
    >
      {/* Visual Accent Top Bar */}
      <div className="h-1.5 w-full bg-slate-100 group-hover:bg-accent transition-colors duration-300" />
      
      <div className="p-8 flex-grow flex flex-col items-start">
        {/* Icon container */}
        <div className="w-14 h-14 rounded-lg bg-primary/5 group-hover:bg-primary text-primary group-hover:text-accent flex items-center justify-center mb-6 transition-all duration-300">
          <IconComponent className="w-7 h-7 stroke-[1.8] group-hover:scale-110 transition-transform duration-300" />
        </div>
        
        {/* Service Title */}
        <h3 className="font-sans font-bold text-xl text-primary group-hover:text-primary-dark transition-colors duration-200 mb-3">
          {service.title}
        </h3>
        
        {/* Service Description */}
        <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-grow">
          {service.shortDesc}
        </p>

        {/* CTA Link */}
        <Link
          to={`/services#${service.id}`}
          className="inline-flex items-center gap-2 text-primary group-hover:text-accent font-bold text-sm uppercase tracking-wider transition-colors mt-auto"
        >
          Explore Details
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
}
