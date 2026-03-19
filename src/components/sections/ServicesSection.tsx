import AnimatedSection from "@/components/AnimatedSection";
import { Brain, MessageSquare, Hand, Music, BookOpen, Eye, Dumbbell, Sparkles } from "lucide-react";

const services = [
  { icon: Brain, title: "Neuropsicologia", desc: "Avaliação e intervenção dos processos cognitivos e comportamentais." },
  { icon: MessageSquare, title: "Fonoaudiologia", desc: "Desenvolvimento da linguagem, fala e comunicação da criança." },
  { icon: Hand, title: "Terapia Ocupacional", desc: "Autonomia e habilidades para as atividades do dia a dia." },
  { icon: BookOpen, title: "Psicopedagogia", desc: "Suporte ao aprendizado e superação de dificuldades escolares." },
  { icon: Sparkles, title: "Psicologia Infantil", desc: "Acolhimento emocional e desenvolvimento socioemocional." },
  { icon: Music, title: "Musicoterapia", desc: "Estímulo através da música para desenvolvimento integral." },
  { icon: Eye, title: "ABA", desc: "Análise do Comportamento Aplicada para intervenção comportamental." },
  { icon: Dumbbell, title: "Fisioterapia", desc: "Desenvolvimento motor e fortalecimento da coordenação." },
];

const ServicesSection = () => (
  <section className="section-padding bg-card">
    <div className="container-narrow mx-auto">
      <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-sm font-semibold uppercase tracking-wider text-secondary">
          Especialidades
        </span>
        <h2 className="mt-3 text-3xl md:text-4xl font-bold text-foreground">
          Atendimento completo e integrado
        </h2>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          Oferecemos uma ampla gama de especialidades para atender cada necessidade do desenvolvimento infantil.
        </p>
      </AnimatedSection>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((s, i) => (
          <AnimatedSection key={s.title} delay={i * 0.05} className="card-premium p-6 group">
            <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center mb-4 group-hover:gradient-blue transition-colors duration-300">
              <s.icon className="w-5 h-5 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
            </div>
            <h3 className="font-display text-base font-semibold text-foreground mb-2">{s.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
