import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    company: "MCB Solution",
    role: "Desenvolvedor Jr",
    description:
      "Automação de processos para Bolsa de Valores com Python/Selenium. Desenvolvimento de APIs robustas com .NET e interfaces modernas em React/TypeScript.",
    tags: ["Python", "Selenium","FastAPI",".NET", "React", "TypeScript","Docker","Redis","SQL","GIT"],
  },
  {
    company: "Pró-Saúde",
    role: "Auxiliar de Informática",
    description:
      "Suporte técnico a usuários e infraestrutura. Automação de processos internos para otimização de fluxos de trabalho.",
    tags: ["Hardware","Software","Suporte Técnico", "Automação", "Infraestrutura","Redes","Impressoras"],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experiencia" className="py-24 px-6">
      <div className="container max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-mono text-2xl md:text-3xl font-bold mb-2">
            <span className="text-primary mr-2">02.</span>Experiência
          </h2>
          <div className="h-px bg-border mb-12" />
        </motion.div>

        <div className="space-y-8">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="card-gradient border border-border rounded-lg p-6 hover:glow-border transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-md bg-primary/10 text-primary mt-1">
                  <Briefcase size={20} />
                </div>
                <div className="flex-1">
                  <h3 className="font-mono font-semibold text-lg text-foreground">
                    {exp.company}
                  </h3>
                  <p className="text-primary text-sm font-mono mb-3">{exp.role}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {exp.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-mono px-2.5 py-1 rounded-full bg-secondary text-primary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
