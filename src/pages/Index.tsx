import Layout from '@/components/Layout';
import AnimatedSection from '@/components/AnimatedSection';
import bannerNuno from '@/assets/banner-nuno.png';
import idadePacientes from '@/assets/idade-pacientes.png';
import projetosSociais from '@/assets/projetos-sociais.png';
import midiaNuno from '@/assets/midia-nuno.png';
import heroNunoNova from '@/assets/hero-nuno-nova.png';
import { nunoContent } from '@/content/nunoContent';
import {
  Brain,
  MapPin,
  MessageCircle,
  Phone,
  Puzzle,
  Sparkles,
  Stethoscope,
} from 'lucide-react';

const chipColors = [
  'bg-white text-[#2f6fb2]',
  'bg-[#bfe8ff] text-[#2f6fb2]',
  'bg-[#ffd7bf] text-[#d97706]',
  'bg-[#e8f7ff] text-[#2f6fb2]',
];

const Index = () => (
  <Layout>
    <section id="inicio" className="relative flex min-h-[92vh] items-center overflow-hidden pt-24 md:pt-28">
      <div className="absolute inset-0">
        <img src={heroNunoNova} alt="Profissional da Nuno em atendimento acolhedor com paciente" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1d3557]/88 via-[#1d3557]/62 to-[#1d3557]/28" />
        <div className="absolute -left-10 top-24 h-44 w-44 rounded-full bg-[#59b7ff]/25 blur-3xl" />
        <div className="absolute right-10 top-16 h-32 w-32 rounded-full border border-[#8bd3ff]/40 bg-[#2f6fb2]/20 backdrop-blur-sm" />
        <div className="absolute bottom-10 right-[12%] h-24 w-24 rounded-full bg-[#bfe8ff]/25 blur-2xl" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#2f6fb2]/30 to-transparent" />
      </div>

      <div className="container-wide relative z-10 mx-auto px-4 md:px-8 py-16 md:py-24">
        <AnimatedSection className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#8bd3ff]/45 bg-white/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-sm backdrop-blur-sm">
            <Sparkles className="h-4 w-4 text-[#8bd3ff]" />
            Nuno Desenvolvimento
          </div>

          <h1 className="mt-6 max-w-4xl font-body text-4xl font-extrabold leading-[1.05] text-white md:text-6xl lg:text-7xl">
            Atendimento Multidisciplinar para Todas as Fases da Vida
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-white/90 md:text-xl">
            Na Nuno, cada paciente é único. Oferecemos acolhimento, cuidado especializado e uma equipe dedicada à evolução e inclusão de todos.
          </p>

          <div className="mt-8 inline-flex max-w-2xl rounded-[1.5rem] border border-[#8bd3ff]/35 bg-white/12 px-5 py-4 backdrop-blur-sm shadow-[0_0_0_1px_rgba(139,211,255,0.12)]">
            <p className="text-sm font-bold leading-6 text-white md:text-base">
              “Na Nuno, ajudamos a dar passos para o futuro!”
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={`https://wa.me/${nunoContent.whatsapp}?text=Olá! Quero agendar uma avaliação na Nuno Desenvolvimento.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2f6fb2] px-7 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-[#245a93]"
            >
              <Phone className="h-4 w-4" />
              Agendar avaliação
            </a>
            <a
              href={`https://wa.me/${nunoContent.whatsapp}?text=Olá! Quero falar com a Nuno Desenvolvimento.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#8bd3ff]/40 bg-white/12 px-7 py-3 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/18"
            >
              <MessageCircle className="h-4 w-4 text-[#8bd3ff]" />
              Falar no WhatsApp
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>

    <section className="relative overflow-hidden bg-[#ffd8c8] pt-16 md:pt-20">
      <div className="absolute inset-x-0 top-0 h-40 bg-[#bfe8ff] rounded-b-[45%] opacity-90" />
      <div className="absolute -right-16 top-24 h-64 w-64 rounded-full bg-[#bfe8ff]/60 blur-3xl" />
      <div className="absolute -left-10 bottom-0 h-56 w-56 rounded-full bg-white/40 blur-3xl" />

      <div className="container-wide relative mx-auto px-4 md:px-8 pb-20 md:pb-28">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <AnimatedSection>
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#2f6fb2] shadow-sm">
              <Sparkles className="h-4 w-4" />
              Nuno Desenvolvimento
            </div>

            <h2 className="mt-6 max-w-3xl font-body text-4xl font-extrabold leading-[1.05] text-white md:text-6xl lg:text-7xl">
              Você sabe o que fazemos?
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-7 text-[#24507f] md:text-lg">
              Conheça os atendimentos, as dificuldades trabalhadas, os projetos especiais,
              a presença na mídia, o acolhimento e os contatos da Nuno Desenvolvimento.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {nunoContent.openingQuestions.map((item, index) => (
                <span
                  key={item}
                  className={`rounded-full px-4 py-2 text-sm font-semibold shadow-sm ${chipColors[index % chipColors.length]}`}
                >
                  {item}
                </span>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1} className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-[#bfe8ff]/40 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/60 bg-white/70 p-3 shadow-2xl">
              <img
                src={bannerNuno}
                alt="Banner institucional da Nuno Desenvolvimento"
                className="w-full rounded-[1.4rem] object-cover"
              />
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>

    <section id="idade" className="bg-[#fff7f2] section-padding">
      <div className="container-wide mx-auto">
        <AnimatedSection className="mx-auto max-w-5xl">
          <div className="overflow-hidden rounded-[2rem] border border-[#bfe8ff] bg-white shadow-xl">
            <img
              src={idadePacientes}
              alt="Faixa etária atendida pela Nuno Desenvolvimento"
              className="w-full object-cover"
            />
          </div>
        </AnimatedSection>
      </div>
    </section>

    <section id="servicos" className="section-padding bg-[#ffd8c8] relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-20 bg-[#bfe8ff] rounded-b-[45%] opacity-80" />
      <div className="container-wide relative mx-auto">
        <AnimatedSection className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#2f6fb2]">Você sabe o que fazemos?</p>
          <h2 className="mt-3 font-body text-3xl font-extrabold text-white md:text-5xl">Atendimentos da Nuno Desenvolvimento</h2>
        </AnimatedSection>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {nunoContent.services.map((service, index) => (
            <AnimatedSection key={service} delay={index * 0.03} className="rounded-[1.75rem] border border-white/70 bg-white/80 p-6 shadow-lg backdrop-blur-sm">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#bfe8ff] text-[#2f6fb2]">
                  {index % 3 === 0 ? <Stethoscope className="h-5 w-5" /> : index % 3 === 1 ? <Brain className="h-5 w-5" /> : <Puzzle className="h-5 w-5" />}
                </div>
                <p className="text-base font-bold leading-6 text-[#24507f]">{service}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    <section id="dificuldades" className="section-padding bg-[#f7fcff]">
      <div className="container-wide mx-auto grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <AnimatedSection>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#2f6fb2]">Sabe que dificuldades trabalhamos?</p>
          <h2 className="mt-3 font-body text-3xl font-extrabold text-[#24507f] md:text-5xl">Demandas acolhidas pela Nuno</h2>
          <div className="mt-8 flex flex-wrap gap-3">
            {nunoContent.demands.map((item, index) => (
              <span key={item} className={`rounded-full px-4 py-2 text-sm font-semibold shadow-sm ${chipColors[index % chipColors.length]}`}>
                {item}
              </span>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.1} className="rounded-[2rem] bg-[#2f6fb2] p-8 text-white shadow-xl">
          <h3 className="font-body text-2xl font-extrabold">Acolhimento em diferentes fases da vida</h3>
          <p className="mt-4 text-white/85 leading-7">
            A Nuno acolhe crianças, adolescentes, adultos, famílias e primeira infância com atendimento multidisciplinar, foco em inclusão, desenvolvimento e socialização.
          </p>
          <div className="mt-6 space-y-3">
            {nunoContent.audiences.map((item) => (
              <div key={item} className="rounded-2xl bg-white/10 px-4 py-3 text-sm font-semibold">
                {item}
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>

    <section id="projetos" className="section-padding bg-[#fff7f2]">
      <div className="container-wide mx-auto">
        <AnimatedSection className="mx-auto max-w-5xl">
          <div className="overflow-hidden rounded-[2rem] border border-[#bfe8ff] bg-white shadow-xl">
            <img
              src={projetosSociais}
              alt="Projetos sociais e ações de inclusão da Nuno Desenvolvimento"
              className="w-full object-cover"
            />
          </div>
        </AnimatedSection>
      </div>
    </section>

    <section id="midia" className="section-padding bg-[#ffd8c8] relative overflow-hidden">
      <div className="absolute inset-x-0 bottom-0 h-24 bg-[#bfe8ff] rounded-t-[45%] opacity-80" />
      <div className="container-wide relative mx-auto">
        <AnimatedSection className="mx-auto max-w-6xl">
          <div className="overflow-hidden rounded-[2rem] border border-white/70 bg-white shadow-2xl">
            <img
              src={midiaNuno}
              alt="Participações da Nuno Desenvolvimento na mídia"
              className="w-full object-cover"
            />
          </div>
        </AnimatedSection>
      </div>
    </section>

    <section id="xodos" className="section-padding bg-[#fff7f2]">
      <div className="container-wide mx-auto grid gap-8 lg:grid-cols-[0.95fr_1.05fr] items-center">
        <AnimatedSection className="rounded-[2rem] overflow-hidden shadow-xl border border-[#bfe8ff] bg-white">
          <img src={bannerNuno} alt="Identidade visual da Nuno Desenvolvimento" className="h-full w-full object-cover" />
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#2f6fb2]">Sabe que agora são os nossos xodós?</p>
          <h2 className="mt-3 font-body text-3xl font-extrabold text-[#24507f] md:text-5xl">Bebês e primeira infância</h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-[#4b6785] md:text-lg">
            Um espaço com linguagem delicada e acolhedora para valorizar bebês e primeira infância, mantendo a identidade leve, afetiva e inclusiva da Nuno Desenvolvimento.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-[1.5rem] bg-[#ffd8c8] p-5 shadow-sm">
              <Sparkles className="h-6 w-6 text-[#d97706]" />
              <p className="mt-3 text-sm font-bold leading-6 text-[#7a4b20]">Espaço visual pensado para acolhimento dos bebês e da primeira infância.</p>
            </div>
            <div className="rounded-[1.5rem] bg-[#bfe8ff] p-5 shadow-sm">
              <HeartText />
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>

    <section id="contato" className="section-padding bg-[#2f6fb2] text-white">
      <div className="container-wide mx-auto grid gap-8 xl:grid-cols-[1fr_1fr]">
        <AnimatedSection>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-white/70">Quer falar com a gente?</p>
          <h2 className="mt-3 font-body text-3xl font-extrabold md:text-5xl">Contatos e localização</h2>
          <div className="mt-8 space-y-4">
            {nunoContent.contacts.map((contact) => (
              <a key={contact.label} href={contact.href} className="flex items-center gap-4 rounded-[1.5rem] bg-white/10 px-5 py-4 transition hover:bg-white/15">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#2f6fb2]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">{contact.label}</p>
                  <p className="mt-1 text-base font-bold">{contact.value}</p>
                </div>
              </a>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.1} className="rounded-[2rem] bg-white p-8 text-[#24507f] shadow-xl">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#bfe8ff] text-[#2f6fb2]">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#2f6fb2]">Sabe onde estamos?</p>
              <h3 className="mt-2 font-body text-2xl font-extrabold">{nunoContent.addressLine1}</h3>
              <p className="mt-2 text-lg font-semibold">{nunoContent.addressLine2}</p>
            </div>
          </div>

          <div className="mt-8 rounded-[1.5rem] bg-[#f3fbff] p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#2f6fb2]">Atendimento principal</p>
            <a
              href={`https://wa.me/${nunoContent.whatsapp}?text=Olá! Quero falar com a Nuno Desenvolvimento.`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#2f6fb2] px-6 py-3 text-sm font-bold text-white"
            >
              <MessageCircle className="h-4 w-4" />
              Falar no WhatsApp
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  </Layout>
);

const HeartText = () => (
  <div>
    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#2f6fb2]">Acolhimento</p>
    <p className="mt-3 text-sm font-bold leading-6 text-[#24507f]">
      Visual leve, infantil, inclusivo e emocional, com a identidade da Nuno Desenvolvimento.
    </p>
  </div>
);

export default Index;
