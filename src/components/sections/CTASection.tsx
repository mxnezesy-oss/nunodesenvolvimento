import AnimatedSection from "@/components/AnimatedSection";

const CTASection = () => (
  <section className="section-padding gradient-blue text-center">
    <div className="container-narrow mx-auto">
      <AnimatedSection className="max-w-2xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
          Dê o primeiro passo para o desenvolvimento do seu filho
        </h2>
        <p className="text-lg text-primary-foreground/80 leading-relaxed mb-8">
          Agende uma avaliação e descubra como a Nuno Desenvolvimento pode transformar a jornada do seu filho com cuidado, inclusão e acolhimento.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://wa.me/5581982260838?text=Olá! Gostaria de agendar uma avaliação na Nuno Desenvolvimento."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary-nuno"
          >
            Agendar Avaliação
          </a>
          <a href="tel:+5581982260838" className="btn-secondary-nuno">
            Ligar Agora: (81) 98226-0838
          </a>
        </div>
      </AnimatedSection>
    </div>
  </section>
);

export default CTASection;
