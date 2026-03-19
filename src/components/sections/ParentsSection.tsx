import AnimatedSection from "@/components/AnimatedSection";
import { ShieldCheck, Handshake, BookOpen, HeartHandshake } from "lucide-react";

const ParentsSection = () => (
  <section className="section-padding bg-card">
    <div className="container-narrow mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <AnimatedSection>
          <span className="text-sm font-semibold uppercase tracking-wider text-secondary">Para Pais e Responsáveis</span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-foreground">
            Estamos com você em cada etapa
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Sabemos que buscar ajuda especializada é um ato de amor. Na Nuno, você encontra uma equipe que acolhe suas dúvidas, orienta com transparência e caminha ao seu lado na jornada do desenvolvimento do seu filho.
          </p>
          <a
            href="https://wa.me/5581982260838?text=Olá! Sou pai/mãe e gostaria de saber mais sobre a Nuno Desenvolvimento."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary-nuno mt-6 inline-flex"
          >
            Falar com a Equipe
          </a>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {[
            { icon: ShieldCheck, title: "Segurança", desc: "Ambiente protegido e profissionais qualificados." },
            { icon: Handshake, title: "Parceria", desc: "Família como parte ativa do processo terapêutico." },
            { icon: BookOpen, title: "Orientação", desc: "Devolutivas claras e orientações práticas para o dia a dia." },
            { icon: HeartHandshake, title: "Confiança", desc: "Relação transparente e respeitosa com cada família." },
          ].map((item, i) => (
            <AnimatedSection key={item.title} delay={i * 0.1} className="card-premium p-6">
              <item.icon className="w-8 h-8 text-primary mb-3" />
              <h3 className="font-display text-base font-semibold text-foreground mb-1">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default ParentsSection;
