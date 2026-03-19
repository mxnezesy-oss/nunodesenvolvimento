import AnimatedSection from "@/components/AnimatedSection";
import { PhoneCall, ClipboardCheck, Puzzle, TrendingUp } from "lucide-react";

const steps = [
  { icon: PhoneCall, step: "01", title: "Primeiro Contato", desc: "Entre em contato pelo WhatsApp ou telefone. Nossa equipe acolhe sua demanda com atenção." },
  { icon: ClipboardCheck, step: "02", title: "Avaliação Inicial", desc: "Realizamos uma avaliação multidisciplinar para entender as necessidades da criança." },
  { icon: Puzzle, step: "03", title: "Plano Terapêutico", desc: "Elaboramos um plano individualizado com metas claras e abordagem integrada." },
  { icon: TrendingUp, step: "04", title: "Acompanhamento", desc: "Sessões regulares com feedback à família e ajustes contínuos no tratamento." },
];

const JourneySection = () => (
  <section className="section-padding bg-card">
    <div className="container-narrow mx-auto">
      <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-sm font-semibold uppercase tracking-wider text-secondary">Como Funciona</span>
        <h2 className="mt-3 text-3xl md:text-4xl font-bold text-foreground">Jornada de Atendimento</h2>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          Do primeiro contato ao acompanhamento contínuo, cada etapa é pensada com cuidado.
        </p>
      </AnimatedSection>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {steps.map((s, i) => (
          <AnimatedSection key={s.step} delay={i * 0.1} className="relative text-center">
            <div className="text-5xl font-bold text-accent font-display mb-4">{s.step}</div>
            <div className="w-14 h-14 rounded-2xl gradient-blue flex items-center justify-center mx-auto mb-4">
              <s.icon className="w-6 h-6 text-primary-foreground" />
            </div>
            <h3 className="font-display text-lg font-semibold text-foreground mb-2">{s.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default JourneySection;
