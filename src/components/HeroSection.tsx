import { motion } from "framer-motion";
import { ChevronDown, User } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center hero-gradient grid-pattern overflow-hidden">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px] animate-pulse-glow pointer-events-none" />

      <div className="container relative z-10 px-6">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1 text-center md:text-left"
          >
            <p className="font-mono text-primary text-sm tracking-[0.3em] uppercase mb-4">
              {"// portfólio"}
            </p>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-mono font-bold tracking-tight mb-4">
              Arthur Soares
              <br />
              <span className="text-gradient">Palladino</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground font-mono mb-6">
              Desenvolvedor de Software & Estudante de Engenharia da Computação
            </p>

            <p className="max-w-xl text-secondary-foreground/80 leading-relaxed mb-10">
              Engenheiro de Computação em formação atuando como desenvolvedor Full Stack com 
              <span className="text-primary font-medium"> React, C# e Python</span>. 
              Embora atue no mercado corporativo, mantenho foco constante em hardware e software de baixo nível, 
              aplicando <span className="text-primary font-medium">C e C++</span> em projetos de 
              Sistemas Embarcados e Game Development.
            </p>

            <div className="flex justify-center md:justify-start gap-4">
              <a
                href="#projetos"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-mono text-sm font-semibold hover:bg-primary/90 transition-colors"
              >
                Ver Projetos
              </a>
              <a
                href="#contato"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border text-foreground font-mono text-sm font-semibold hover:border-primary/50 hover:text-primary transition-colors"
              >
                Contato
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex-shrink-0"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl border-2 border-border bg-secondary/50 flex items-center justify-center overflow-hidden group hover:border-primary/40 transition-colors duration-300">
              <div className="flex flex-col items-center gap-3 text-muted-foreground">
                <img src="/profile.jpg" alt="Foto de perfil" />
              </div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-full bg-primary/10 blur-[60px] pointer-events-none" />
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <ChevronDown className="text-muted-foreground animate-bounce" size={24} />
      </motion.div>
    </section>
  );
};

export default HeroSection;
