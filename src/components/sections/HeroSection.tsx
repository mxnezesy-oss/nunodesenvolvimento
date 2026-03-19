import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";
import bannerNuno from "@/assets/banner-nuno.png";

const HeroSection = () => (
  <section className="relative min-h-[90vh] flex items-center overflow-hidden">
    {/* Background */}
    <div className="absolute inset-0">
      <img src={heroBg} alt="" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-foreground/85 via-foreground/60 to-foreground/30" />
    </div>

    <div className="relative z-10 container-wide mx-auto px-4 md:px-8 py-20">
      <div className="max-w-2xl space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/20 border border-secondary/30"
        >
          <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
          <span className="text-xs font-semibold tracking-wider uppercase text-secondary">
            Unidade Recife — Derby
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight text-primary-foreground"
        >
          Atendimento Multidisciplinar para o{" "}
          <span className="text-secondary">Desenvolvimento Infantil</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-lg md:text-xl leading-relaxed text-primary-foreground/80"
        >
          Na Nuno, cada criança é única. Oferecemos acolhimento, cuidado especializado e uma equipe dedicada à evolução e inclusão do seu filho.
        </motion.p>

        <motion.blockquote
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="border-l-4 border-secondary pl-4 py-2"
        >
          <p className="text-base md:text-lg italic font-medium text-primary-foreground/90">
            "Na Nuno, fazemos todos acreditarem que inclusão é vida!"
          </p>
        </motion.blockquote>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 pt-2"
        >
          <a
            href="https://wa.me/5581982260838?text=Olá! Gostaria de agendar uma avaliação na Nuno Desenvolvimento."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary-nuno"
          >
            Agendar Avaliação
          </a>
          <a
            href="https://wa.me/5581982260838?text=Olá! Gostaria de mais informações sobre a Nuno Desenvolvimento."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary-nuno"
          >
            Falar no WhatsApp
          </a>
        </motion.div>
      </div>
    </div>
  </section>
);

export default HeroSection;
