import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";

const teamMembers = [
  { name: "Equipe de Psicologia", role: "Psicólogas Infantis", desc: "Profissionais especializadas em psicologia infantil com abordagens lúdicas e acolhedoras para o desenvolvimento emocional e comportamental.", gradient: "gradient-blue" },
  { name: "Equipe de Fonoaudiologia", role: "Fonoaudiólogas", desc: "Especialistas em linguagem, fala e comunicação, trabalhando para que cada criança desenvolva todo o seu potencial comunicativo.", gradient: "gradient-orange" },
  { name: "Equipe de Terapia Ocupacional", role: "Terapeutas Ocupacionais", desc: "Profissionais focadas em autonomia e independência, com expertise em integração sensorial e atividades de vida diária.", gradient: "gradient-blue" },
  { name: "Equipe de Psicopedagogia", role: "Psicopedagogas", desc: "Especialistas em aprendizagem que desenvolvem estratégias personalizadas para superar dificuldades escolares.", gradient: "gradient-orange" },
  { name: "Equipe de Neuropsicologia", role: "Neuropsicólogas", desc: "Profissionais especializadas em avaliação e intervenção das funções cognitivas e comportamentais.", gradient: "gradient-blue" },
  { name: "Equipe ABA", role: "Analistas do Comportamento", desc: "Especialistas em Análise do Comportamento Aplicada para intervenção comportamental baseada em evidências.", gradient: "gradient-orange" },
];

const EquipePage = () => (
  <Layout>
    <section className="section-padding gradient-blue text-center">
      <div className="container-narrow mx-auto">
        <AnimatedSection>
          <span className="text-sm font-semibold uppercase tracking-wider text-secondary">Conheça</span>
          <h1 className="mt-3 text-4xl md:text-5xl font-bold text-primary-foreground">Nossa Equipe</h1>
          <p className="mt-4 text-lg text-primary-foreground/80 max-w-2xl mx-auto leading-relaxed">
            Profissionais apaixonados pelo desenvolvimento infantil, comprometidos com excelência e acolhimento.
          </p>
        </AnimatedSection>
      </div>
    </section>

    <section className="section-padding bg-card">
      <div className="container-narrow mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((m, i) => (
            <AnimatedSection key={m.name} delay={i * 0.08} className="card-premium p-8 text-center">
              <div className={`w-20 h-20 rounded-full ${m.gradient} flex items-center justify-center mx-auto mb-5`}>
                <span className="text-2xl font-bold text-primary-foreground font-display">
                  {m.name.split(" ").slice(-1)[0].charAt(0)}
                </span>
              </div>
              <h2 className="font-display text-lg font-semibold text-foreground">{m.name}</h2>
              <p className="text-sm text-secondary font-medium mt-1">{m.role}</p>
              <p className="text-sm text-muted-foreground leading-relaxed mt-3">{m.desc}</p>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default EquipePage;
