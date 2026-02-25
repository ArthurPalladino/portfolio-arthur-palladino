import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contato" className="py-24 px-6">
      <div className="container max-w-2xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-mono text-2xl md:text-3xl font-bold mb-2">
            <span className="text-primary mr-2">05.</span>Contato
          </h2>
          <div className="h-px bg-border mb-8" />

          <p className="text-muted-foreground mb-10 leading-relaxed">
          Entre em contato através das minhas redes.
          </p>

          <div className="flex justify-center gap-4">
            <a
              href="https://www.linkedin.com/in/arthur-sp/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-3 rounded-lg border border-border text-foreground font-mono text-sm hover:border-primary/50 hover:text-primary transition-all duration-200"
            >
              <Linkedin size={18} />
              LinkedIn
            </a>
            <a
              href="https://github.com/ArthurPalladino"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-3 rounded-lg border border-border text-foreground font-mono text-sm hover:border-primary/50 hover:text-primary transition-all duration-200"
            >
              <Github size={18} />
              GitHub
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
