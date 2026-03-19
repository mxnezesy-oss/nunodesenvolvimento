import AnimatedSection from "@/components/AnimatedSection";
import { Star, Heart, Users, Target, Home, TrendingUp } from "lucide-react";

const differentials = [
  { icon: Star, title: "Equipe Especializada", desc: "Profissionais com formação e experiência em desenvolvimento infantil." },
  { icon: Heart, title: "Cuidado Individualizado", desc: "Plano terapêutico personalizado para cada criança." },
  { icon: Users, title: "Atendimento Humanizado", desc: "Acolhimento genuíno e vínculo com a família." },
  { icon: Target, title: "Abordagem Integrada", desc: "Equipe multidisciplinar atuando em conjunto para melhores resultados." },
  { icon: Home, title: "Ambiente Acolhedor", desc: "Espaço pensado para que a criança se sinta segura e confortável." },
  { icon: TrendingUp, title: "Foco em Evolução", desc: "Acompanhamento contínuo do progresso e desenvolvimento." },
];

const DifferentialsSection = () => (
  <section className="section-padding gradient-warm">
    <div className="container-narrow mx-auto">
      <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-sm font-semibold uppercase tracking-wider text-secondary">Diferenciais</span>
        <h2 className="mt-3 text-3xl md:text-4xl font-bold text-foreground">
          Por que escolher a Nuno?
        </h2>
      </AnimatedSection>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {differentials.map((d, i) => (
          <AnimatedSection key={d.title} delay={i * 0.08} className="flex gap-4">
            <div className="w-12 h-12 shrink-0 rounded-xl gradient-blue flex items-center justify-center">
              <d.icon className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h3 className="font-display text-base font-semibold text-foreground mb-1">{d.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{d.desc}</p>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default DifferentialsSection;
