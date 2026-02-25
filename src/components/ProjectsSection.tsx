import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { projects, type Category } from "@/data/projects";

const filters: { label: string; value: Category }[] = [
  { label: "Todos", value: "all" },
  { label: "Software", value: "software" },
  { label: "Hardware", value: "hardware" },
];

const ProjectsSection = () => {
  const [active, setActive] = useState<Category>("all");
  const navigate = useNavigate();

  const filtered = projects.filter(
    (p) => active === "all" || p.category === active
  );

  return (
    <section id="projetos" className="py-24 px-6">
      <div className="container max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-mono text-2xl md:text-3xl font-bold mb-2">
            <span className="text-primary mr-2">03.</span>Projetos em Destaque
          </h2>
          <div className="h-px bg-border mb-8" />
        </motion.div>

        <div className="flex gap-2 mb-10">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setActive(f.value)}
              className={`px-4 py-2 rounded-lg font-mono text-sm transition-all duration-200 ${
                active === f.value
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => {
              const Icon = project.icon;
              return (
                <motion.div
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="card-gradient border border-border rounded-lg p-6 hover:glow-border transition-all duration-300 group flex flex-col"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2.5 rounded-md bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
                      <Icon size={22} />
                    </div>
                    <div>
                      <h3 className="font-mono font-semibold text-foreground">
                        {project.title}
                      </h3>
                      <span className="text-xs font-mono text-primary uppercase tracking-wider">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {project.shortDescription}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-mono px-2.5 py-1 rounded-full bg-secondary text-primary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto">
                    <button
                      onClick={() => navigate(`/projeto/${project.slug}`)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-primary/30 text-primary font-mono text-sm hover:bg-primary/10 transition-colors"
                    >
                      Ver Detalhes →
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
