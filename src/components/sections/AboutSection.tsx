import AnimatedSection from "@/components/AnimatedSection";
import { Heart, Users, Puzzle, Shield } from "lucide-react";

const AboutSection = () => (
  <section className="section-padding gradient-warm">
    <div className="container-narrow mx-auto">
      <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-sm font-semibold uppercase tracking-wider text-secondary">
          Sobre a Clínica
        </span>
        <h2 className="mt-3 text-3xl md:text-4xl font-bold text-foreground">
          Cuidado que transforma vidas
        </h2>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          A Nuno Desenvolvimento é uma clínica multidisciplinar infantil comprometida com o acolhimento, a inclusão e a evolução de cada criança. Reunimos profissionais especializados que atuam de forma integrada para oferecer o melhor cuidado ao seu filho.
        </p>
      </AnimatedSection>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { icon: Heart, title: "Acolhimento", desc: "Ambiente seguro e afetuoso onde cada criança se sente especial." },
          { icon: Users, title: "Inclusão", desc: "Acreditamos que toda criança merece oportunidades iguais de desenvolvimento." },
          { icon: Puzzle, title: "Integração", desc: "Equipe multidisciplinar trabalhando de forma coordenada e personalizada." },
          { icon: Shield, title: "Confiança", desc: "Transparência e parceria com as famílias em cada etapa do processo." },
        ].map((item, i) => (
          <AnimatedSection key={item.title} delay={i * 0.1} className="card-premium p-8 text-center">
            <div className="w-14 h-14 rounded-2xl gradient-blue flex items-center justify-center mx-auto mb-4">
              <item.icon className="w-6 h-6 text-primary-foreground" />
            </div>
            <h3 className="font-display text-lg font-semibold text-foreground mb-2">{item.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default AboutSection;
