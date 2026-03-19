import AnimatedSection from "@/components/AnimatedSection";
import { Smile, Brain, MessageCircle, Users, Sparkles } from "lucide-react";

const benefits = [
  { icon: Brain, title: "Desenvolvimento Cognitivo", desc: "Estímulo das funções cognitivas para aprendizado e autonomia." },
  { icon: MessageCircle, title: "Comunicação", desc: "Melhoria na fala, linguagem e interação social." },
  { icon: Smile, title: "Bem-estar Emocional", desc: "Equilíbrio emocional e autoconfiança para a criança." },
  { icon: Users, title: "Socialização", desc: "Habilidades sociais para conviver com confiança." },
  { icon: Sparkles, title: "Independência", desc: "Autonomia nas atividades do dia a dia." },
];

const BenefitsSection = () => (
  <section className="section-padding relative overflow-hidden">
    <div className="absolute inset-0 gradient-blue opacity-[0.03]" />
    <div className="container-narrow mx-auto relative z-10">
      <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-sm font-semibold uppercase tracking-wider text-secondary">Benefícios</span>
        <h2 className="mt-3 text-3xl md:text-4xl font-bold text-foreground">
          O que o acompanhamento proporciona
        </h2>
      </AnimatedSection>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {benefits.map((b, i) => (
          <AnimatedSection key={b.title} delay={i * 0.08} className="text-center">
            <div className="w-16 h-16 rounded-2xl bg-accent flex items-center justify-center mx-auto mb-4">
              <b.icon className="w-7 h-7 text-primary" />
            </div>
            <h3 className="font-display text-sm font-semibold text-foreground mb-1">{b.title}</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">{b.desc}</p>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default BenefitsSection;
