import AnimatedSection from "@/components/AnimatedSection";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  { q: "Quais idades a clínica atende?", a: "Atendemos crianças de 0 a 12 anos, com foco no desenvolvimento infantil em suas diversas fases." },
  { q: "Como funciona a primeira consulta?", a: "A primeira consulta é uma avaliação acolhedora onde conhecemos a criança, ouvimos a família e entendemos as necessidades para montar um plano terapêutico personalizado." },
  { q: "A clínica aceita planos de saúde?", a: "Trabalhamos com atendimento particular e alguns convênios. Entre em contato para verificar a cobertura do seu plano." },
  { q: "Qual a frequência das sessões?", a: "A frequência é definida no plano terapêutico individualizado, geralmente entre 1 a 3 vezes por semana, dependendo das necessidades da criança." },
  { q: "Os pais participam das sessões?", a: "Sim! A família é parte fundamental do processo. Oferecemos devolutivas regulares e orientações práticas." },
  { q: "Como agendar uma avaliação?", a: "Você pode agendar pelo WhatsApp (81) 98226-0838 ou pelo nosso Instagram @nunodesenvolvimento. Estamos prontos para acolher você!" },
];

const FAQSection = () => (
  <section className="section-padding gradient-warm">
    <div className="container-narrow mx-auto max-w-3xl">
      <AnimatedSection className="text-center mb-16">
        <span className="text-sm font-semibold uppercase tracking-wider text-secondary">FAQ</span>
        <h2 className="mt-3 text-3xl md:text-4xl font-bold text-foreground">Perguntas Frequentes</h2>
      </AnimatedSection>

      <AnimatedSection>
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="card-premium px-6 border-none">
              <AccordionTrigger className="text-sm font-semibold text-foreground hover:no-underline py-5">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-5">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </AnimatedSection>
    </div>
  </section>
);

export default FAQSection;
