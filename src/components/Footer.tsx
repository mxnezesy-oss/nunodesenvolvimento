import { MapPin, Phone } from 'lucide-react';
import logoNuno from '@/assets/logo-nuno.png';
import { nunoContent } from '@/content/nunoContent';

const Footer = () => (
  <footer className="bg-[#24507f] text-white">
    <div className="container-wide mx-auto px-4 md:px-8 py-14">
      <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr_1fr]">
        <div>
          <img src={logoNuno} alt="Nuno Desenvolvimento" className="h-16 w-16 rounded-full bg-white p-1 object-cover" />
          <p className="mt-4 max-w-md text-sm leading-7 text-white/75">
            Atendimento multidisciplinar com acolhimento, desenvolvimento, inclusão e cuidado em cada etapa da jornada.
          </p>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-white/70">Contato</p>
          <div className="mt-4 space-y-3">
            {nunoContent.contacts.map((contact) => (
              <a key={contact.label} href={contact.href} className="flex items-center gap-3 text-sm text-white/80 transition hover:text-white">
                <Phone className="h-4 w-4" />
                <span>{contact.label}: {contact.value}</span>
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-white/70">Endereço</p>
          <div className="mt-4 flex items-start gap-3 text-sm text-white/80">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
            <div>
              <p>{nunoContent.addressLine1}</p>
              <p>{nunoContent.addressLine2}</p>
            </div>
          </div>
          <a
            href={`https://wa.me/${nunoContent.whatsapp}?text=Olá! Quero falar com a Nuno Desenvolvimento.`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex rounded-full bg-white px-6 py-3 text-sm font-bold text-[#24507f]"
          >
            Falar com a Nuno
          </a>
        </div>
      </div>

      <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-white/50">
        © {new Date().getFullYear()} Nuno Desenvolvimento. Todos os direitos reservados.
      </div>
    </div>
  </footer>
);

export default Footer;
