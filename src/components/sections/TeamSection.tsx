import AnimatedSection from "@/components/AnimatedSection";

const team = [
  { name: "Equipe de Psicologia", role: "Psicólogas Infantis", color: "gradient-blue" },
  { name: "Equipe de Fono", role: "Fonoaudiólogas", color: "gradient-orange" },
  { name: "Equipe de TO", role: "Terapeutas Ocupacionais", color: "gradient-blue" },
  { name: "Equipe de Psicopedagogia", role: "Psicopedagogas", color: "gradient-orange" },
  { name: "Equipe de Neuro", role: "Neuropsicólogas", color: "gradient-blue" },
  { name: "Equipe ABA", role: "Analistas do Comportamento", color: "gradient-orange" },
];

const TeamSection = () => (
  <section className="section-padding gradient-warm">
    <div className="container-narrow mx-auto">
      <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-sm font-semibold uppercase tracking-wider text-secondary">Nossa Equipe</span>
        <h2 className="mt-3 text-3xl md:text-4xl font-bold text-foreground">
          Profissionais dedicados ao seu filho
        </h2>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          Uma equipe multidisciplinar comprometida com excelência, acolhimento e resultados.
        </p>
      </AnimatedSection>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {team.map((t, i) => (
          <AnimatedSection key={t.name} delay={i * 0.08} className="card-premium p-8 text-center">
            <div className={`w-16 h-16 rounded-full ${t.color} flex items-center justify-center mx-auto mb-4`}>
              <span className="text-xl font-bold text-primary-foreground font-display">
                {t.name.charAt(0)}
              </span>
            </div>
            <h3 className="font-display text-lg font-semibold text-foreground">{t.name}</h3>
            <p className="text-sm text-muted-foreground mt-1">{t.role}</p>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default TeamSection;
