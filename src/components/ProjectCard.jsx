import { motion } from "framer-motion";
import { Maximize2, Calendar, MapPin } from "lucide-react";

export default function ProjectCard({ project, onClick }) {
  // Use first image in the gallery or fallback placeholder
  const thumbnail = project.gallery?.[0] || "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -4 }}
      onClick={onClick}
      className="bg-white rounded-xl shadow-md overflow-hidden border border-slate-100 cursor-pointer group flex flex-col h-full"
    >
      {/* Project Image & Overlay */}
      <div className="relative overflow-hidden aspect-[4/3] bg-slate-900">
        <motion.img
          src={thumbnail}
          alt={project.title}
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-110 group-hover:opacity-85"
          loading="lazy"
        />
        
        {/* Category Badge */}
        <span className="absolute top-4 left-4 z-10 px-3 py-1 bg-primary text-accent text-xs font-bold uppercase tracking-wider rounded">
          {project.category}
        </span>

        {/* Hover Icon Action */}
        <div className="absolute inset-0 bg-primary/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileInView={{ scale: 1, opacity: 1 }}
            className="w-12 h-12 rounded-full bg-accent text-primary flex items-center justify-center shadow-lg"
          >
            <Maximize2 className="w-5 h-5 stroke-[2.5]" />
          </motion.div>
        </div>
      </div>

      {/* Project Metadata */}
      <div className="p-6 flex-grow flex flex-col justify-between">
        <div>
          <h3 className="font-sans font-bold text-lg text-primary mb-2 group-hover:text-accent transition-colors duration-200">
            {project.title}
          </h3>
          <p className="text-slate-600 text-xs line-clamp-2 leading-relaxed mb-4">
            {project.desc}
          </p>
        </div>

        <div className="border-t border-slate-100 pt-4 flex items-center justify-between text-slate-500 text-xs">
          <span className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-accent" />
            {project.location}
          </span>
          <span className="flex items-center gap-1 font-semibold">
            <Calendar className="w-3.5 h-3.5 text-accent" />
            {project.year}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
