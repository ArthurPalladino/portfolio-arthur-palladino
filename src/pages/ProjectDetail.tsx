import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Github, Play, ImageIcon } from "lucide-react";
import { projects } from "@/data/projects";

const ProjectDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-mono text-2xl text-foreground mb-4">Projeto não encontrado</h1>
          <button
            onClick={() => navigate("/")}
            className="inline-flex items-center gap-2 text-primary font-mono text-sm hover:underline"
          >
            <ArrowLeft size={16} /> Voltar ao início
          </button>
        </div>
      </div>
    );
  }

  const Icon = project.icon;

  return (
    <div className="min-h-screen bg-background">
      <div className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="container flex items-center h-16 px-6">
          <button
            onClick={() => navigate("/")}
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary font-mono text-sm transition-colors"
          >
            <ArrowLeft size={16} /> Voltar
          </button>
        </div>
      </div>

      <main className="pt-24 pb-16 px-6">
        <div className="container max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 rounded-lg bg-primary/10 text-primary">
                <Icon size={28} />
              </div>
              <div>
                <h1 className="font-mono text-3xl md:text-4xl font-bold text-foreground">
                  {project.title}
                </h1>
                <span className="text-sm font-mono text-primary uppercase tracking-wider">
                  {project.category}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-8">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-mono px-3 py-1.5 rounded-full bg-secondary text-primary"
                >
                  {tag}
                </span>
              ))}
            </div>
              {project.image && (
                <div className="w-full aspect-video rounded-xl overflow-hidden border border-border bg-secondary/30 mb-10 group">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}

            <div className="mb-10">
              <h2 className="font-mono text-xl font-semibold text-foreground mb-4">
                Sobre o Projeto
              </h2>
              <p className="text-secondary-foreground/80 leading-relaxed text-base">
                {project.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-mono text-sm font-semibold hover:bg-primary/90 transition-colors"
                >
                  <Github size={18} />
                  Repositório GitHub
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-primary/30 text-primary font-mono text-sm font-semibold hover:bg-primary/10 transition-colors"
                >
                  <Play size={18} />
                  Ver Vídeo/Demo
                </a>
              )}
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default ProjectDetail;
