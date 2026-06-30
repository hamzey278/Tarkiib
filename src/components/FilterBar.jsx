import { motion } from "framer-motion";

export default function FilterBar({ categories, activeCategory, onSelect }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3 py-6">
      {categories.map((category) => {
        const isActive = activeCategory === category;

        return (
          <button
            key={category}
            onClick={() => onSelect(category)}
            className={`relative px-5 py-2.5 rounded text-sm font-semibold tracking-wider uppercase transition-colors select-none focus:outline-none cursor-pointer ${
              isActive ? "text-primary" : "text-slate-600 hover:text-primary hover:bg-slate-100"
            }`}
          >
            <span className="relative z-10">{category}</span>
            {isActive && (
              <motion.div
                layoutId="activeFilterBg"
                className="absolute inset-0 bg-accent rounded"
                transition={{ type: "spring", stiffness: 350, damping: 25 }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
