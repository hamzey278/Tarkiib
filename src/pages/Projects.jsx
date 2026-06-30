import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, Info, SlidersHorizontal } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { projectsData } from "../data/projectsData";
import PageHeader from "../components/PageHeader";
import FilterBar from "../components/FilterBar";
import ProjectCard from "../components/ProjectCard";
import Modal from "../components/Modal";
import AnimatedSection from "../components/AnimatedSection";

export default function Projects() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ["All", "Residential", "Commercial", "Infrastructure", "Renovation"];

  // Read initial category filter from URL if present
  useEffect(() => {
    const cat = searchParams.get("category");
    if (cat && categories.includes(cat)) {
      setActiveCategory(cat);
    }
  }, [searchParams]);

  // Sync category changes to URL
  const handleCategorySelect = (category) => {
    setActiveCategory(category);
    if (category === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  // Filter & Search logic
  const filteredProjects = projectsData.filter((project) => {
    const matchesCategory = activeCategory === "All" || project.category === activeCategory;
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.location.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="w-full">
      {/* Page Header */}
      <PageHeader
        title="Our Portfolio"
        subtitle="A proven record of quality building delivery, road pavement networks, and high-end residential solutions in Mogadishu."
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Search and Filter Controls Layout */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-10 border-b border-slate-100 pb-8">
            {/* Search Input */}
            <div className="relative w-full md:max-w-md">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Search className="w-4 h-4" />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by title, location, or keyword..."
                className="w-full pl-10 pr-4 py-3 rounded border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/10 text-sm focus:outline-none bg-slate-50/50"
              />
            </div>

            {/* Filter Pill List */}
            <div className="w-full md:w-auto overflow-x-auto no-scrollbar">
              <FilterBar
                categories={categories}
                activeCategory={activeCategory}
                onSelect={handleCategorySelect}
              />
            </div>
          </div>

          {/* Grid Area with animations */}
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="h-full"
                >
                  <ProjectCard
                    project={project}
                    onClick={() => setSelectedProject(project)}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Empty State */}
          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20 flex flex-col items-center justify-center border border-dashed border-slate-200 rounded-xl bg-slate-50/50"
            >
              <Info className="w-10 h-10 text-slate-300 mb-4 stroke-[1.5]" />
              <h3 className="text-lg font-bold text-primary mb-1">No Projects Found</h3>
              <p className="text-slate-500 text-sm max-w-xs leading-relaxed">
                No matching projects could be found for your query. Try clearing your search parameters or selecting "All" categories.
              </p>
            </motion.div>
          )}

        </div>
      </section>

      {/* Project Details Modal */}
      <Modal
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        project={selectedProject}
      />
    </div>
  );
}
