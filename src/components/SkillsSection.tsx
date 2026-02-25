import { motion } from "framer-motion";
import { Server, Monitor, Cpu } from "lucide-react";

const skillCategories = [
  {
    title: "Backend",
    icon: Server,
    skills: ["Python", "C# (.NET Core)", "SQL", "Redis","Docker"],
  },
  {
    title: "Frontend",
    icon: Monitor,
    skills: ["React", "TypeScript"],
  },
  {
    title: "Engenharia",
    icon: Cpu,
    skills: ["C","C++","AVR Assembler", "Eletrônica","Microcontroladores", "Arduino", "KiCAD", "Fusion 360","Unity"],
  },
];

const SkillsSection = () => {
  return (
    <section id="habilidades" className="py-24 px-6">
      <div className="container max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-mono text-2xl md:text-3xl font-bold mb-2">
            <span className="text-primary mr-2">04.</span>Habilidades
          </h2>
          <div className="h-px bg-border mb-12" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {skillCategories.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="card-gradient border border-border rounded-lg p-6 hover:glow-border transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-2 rounded-md bg-primary/10 text-primary">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-mono font-semibold text-foreground">
                    {cat.title}
                  </h3>
                </div>
                <ul className="space-y-2.5">
                  {cat.skills.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-center gap-2 text-sm text-secondary-foreground"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
