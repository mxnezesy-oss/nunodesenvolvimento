import AnimatedSection from "@/components/AnimatedSection";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    text: "A Nuno transformou a vida do meu filho. A equipe é acolhedora, competente e sempre nos mantém informados sobre cada progresso.",
    author: "Maria C.",
    role: "Mãe do Pedro, 5 anos",
  },
  {
    text: "Desde que começamos o tratamento na Nuno, vimos uma evolução incrível na comunicação e socialização da nossa filha.",
    author: "Roberto S.",
    role: "Pai da Ana, 4 anos",
  },
  {
    text: "O atendimento multidisciplinar faz toda a diferença. Sentimos que nosso filho está em mãos seguras e amorosas.",
    author: "Juliana M.",
    role: "Mãe do Lucas, 6 anos",
  },
];

const TestimonialsSection = () => (
  <section className="section-padding bg-foreground">
    <div className="container-narrow mx-auto">
      <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-sm font-semibold uppercase tracking-wider text-secondary">
          Depoimentos
        </span>
        <h2 className="mt-3 text-3xl md:text-4xl font-bold text-primary-foreground">
          O que dizem as famílias
        </h2>
      </AnimatedSection>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((t, i) => (
          <AnimatedSection key={i} delay={i * 0.1} className="bg-primary-foreground/5 backdrop-blur-sm border border-primary-foreground/10 rounded-2xl p-8">
            <Quote className="w-8 h-8 text-secondary/60 mb-4" />
            <p className="text-sm text-primary-foreground/80 leading-relaxed mb-6">{t.text}</p>
            <div className="flex items-center gap-1 mb-3">
              {[...Array(5)].map((_, j) => (
                <Star key={j} className="w-3.5 h-3.5 fill-secondary text-secondary" />
              ))}
            </div>
            <p className="text-sm font-semibold text-primary-foreground">{t.author}</p>
            <p className="text-xs text-primary-foreground/50">{t.role}</p>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default TestimonialsSection;
