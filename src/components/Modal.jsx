import { useEffect, useState } from "react";
import { X, Calendar, MapPin, Briefcase, Award, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Modal({ isOpen, onClose, project }) {
  const [currentImgIdx, setCurrentImgIdx] = useState(0);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Reset image index when project changes
  useEffect(() => {
    setCurrentImgIdx(0);
  }, [project]);

  if (!isOpen || !project) return null;

  const images = project.gallery || [];

  const handlePrevImage = (e) => {
    e.stopPropagation();
    setCurrentImgIdx((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = (e) => {
    e.stopPropagation();
    setCurrentImgIdx((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-primary/80 backdrop-blur-sm cursor-pointer"
        />

        {/* Modal Content Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", damping: 30, stiffness: 300 }}
          className="relative bg-white rounded-xl shadow-2xl overflow-hidden max-w-4xl w-full max-h-[90vh] flex flex-col z-10"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-primary/10 hover:bg-primary/20 text-primary flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5 stroke-[2.5]" />
          </button>

          <div className="overflow-y-auto flex-grow">
            {/* Image Slider Gallery */}
            {images.length > 0 && (
              <div className="relative aspect-video w-full bg-slate-900 overflow-hidden">
                <img
                  src={images[currentImgIdx]}
                  alt={`${project.title} - ${currentImgIdx + 1}`}
                  className="w-full h-full object-cover object-center transition-all duration-300"
                />

                {/* Navigation Arrows */}
                {images.length > 1 && (
                  <>
                    <button
                      onClick={handlePrevImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 text-white backdrop-blur-md flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-6 h-6 stroke-[2.5]" />
                    </button>
                    <button
                      onClick={handleNextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 text-white backdrop-blur-md flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-6 h-6 stroke-[2.5]" />
                    </button>
                  </>
                )}

                {/* Progress Indicators */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
                  {images.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentImgIdx(idx)}
                      className={`w-2.5 h-2.5 rounded-full transition-all ${
                        currentImgIdx === idx ? "bg-accent scale-110" : "bg-white/40"
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Description & Technical Specification */}
            <div className="p-8 sm:p-10">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="px-2.5 py-0.5 bg-accent/25 text-primary text-xs font-bold uppercase tracking-wider rounded">
                  {project.category}
                </span>
                <span className="px-2.5 py-0.5 bg-slate-100 text-slate-600 text-xs font-semibold uppercase tracking-wider rounded">
                  {project.status}
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-primary mb-4 leading-tight">
                {project.title}
              </h2>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-8">
                {project.desc}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Left Columns - Technical specifications list */}
                <div className="md:col-span-2 space-y-6">
                  <div>
                    <h3 className="text-base font-bold text-primary border-b border-slate-150 pb-2 mb-3 uppercase tracking-wider">
                      Technical Scope of Work
                    </h3>
                    <ul className="space-y-2.5">
                      {project.scope.map((item, idx) => (
                        <li key={idx} className="text-slate-600 text-sm flex items-start gap-2 leading-relaxed">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right Columns - Details sidebar */}
                <div className="bg-slate-50 p-6 rounded-lg border border-slate-100 h-fit space-y-4">
                  <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-widest border-b border-slate-200 pb-2 mb-3">
                    Project Details
                  </h4>
                  
                  {/* Client */}
                  <div className="flex gap-3 text-sm">
                    <Briefcase className="w-5 h-5 text-accent shrink-0" />
                    <div>
                      <p className="text-xs text-slate-400 font-semibold">Client Name</p>
                      <p className="font-semibold text-primary">{project.client}</p>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex gap-3 text-sm">
                    <MapPin className="w-5 h-5 text-accent shrink-0" />
                    <div>
                      <p className="text-xs text-slate-400 font-semibold">Location</p>
                      <p className="font-semibold text-primary">{project.location}</p>
                    </div>
                  </div>

                  {/* Year */}
                  <div className="flex gap-3 text-sm">
                    <Calendar className="w-5 h-5 text-accent shrink-0" />
                    <div>
                      <p className="text-xs text-slate-400 font-semibold">Completed Year</p>
                      <p className="font-semibold text-primary">{project.year}</p>
                    </div>
                  </div>

                  {/* Verification */}
                  <div className="flex gap-3 text-sm">
                    <Award className="w-5 h-5 text-accent shrink-0" />
                    <div>
                      <p className="text-xs text-slate-400 font-semibold">Quality Verified</p>
                      <p className="font-semibold text-primary">Tarkiib Standard</p>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
