import AnimatedSection from "@/components/AnimatedSection";
import { Phone, MapPin, Instagram, Clock } from "lucide-react";

const ContactSection = () => (
  <section className="section-padding bg-card">
    <div className="container-narrow mx-auto">
      <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-sm font-semibold uppercase tracking-wider text-secondary">Contato</span>
        <h2 className="mt-3 text-3xl md:text-4xl font-bold text-foreground">Fale com a Nuno</h2>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          Estamos prontos para acolher você e sua família. Entre em contato!
        </p>
      </AnimatedSection>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="space-y-6">
          {[
            { icon: Phone, label: "WhatsApp / Telefone", value: "(81) 98226-0838", href: "https://wa.me/5581982260838" },
            { icon: Instagram, label: "Instagram", value: "@nunodesenvolvimento", href: "https://www.instagram.com/nunodesenvolvimento" },
            { icon: MapPin, label: "Endereço", value: "Unidade Recife — Derby", href: undefined },
            { icon: Clock, label: "Horário", value: "Segunda a Sexta, 8h às 18h", href: undefined },
          ].map((c, i) => (
            <AnimatedSection key={c.label} delay={i * 0.1} className="flex items-start gap-4">
              <div className="w-12 h-12 shrink-0 rounded-xl gradient-blue flex items-center justify-center">
                <c.icon className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{c.label}</p>
                {c.href ? (
                  <a href={c.href} target="_blank" rel="noopener noreferrer" className="text-base font-medium text-foreground hover:text-primary transition-colors">
                    {c.value}
                  </a>
                ) : (
                  <p className="text-base font-medium text-foreground">{c.value}</p>
                )}
              </div>
            </AnimatedSection>
          ))}

          <AnimatedSection delay={0.4} className="pt-4">
            <a
              href="https://wa.me/5581982260838?text=Olá! Gostaria de agendar uma avaliação na Nuno Desenvolvimento."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-nuno"
            >
              Agendar pelo WhatsApp
            </a>
          </AnimatedSection>
        </div>

        <AnimatedSection delay={0.2} className="rounded-2xl overflow-hidden h-80 lg:h-auto">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3950.3!2d-34.9!3d-8.06!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOCswMCcwMC4wIlM!5e0!3m2!1spt-BR!2sbr!4v1"
            width="100%"
            height="100%"
            style={{ border: 0, minHeight: "320px" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Localização Nuno Desenvolvimento"
          />
        </AnimatedSection>
      </div>
    </div>
  </section>
);

export default ContactSection;
