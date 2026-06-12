import { BookMarked, Handshake, Laptop, Wifi } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';

const services = [
  { title: 'Cursos', icon: BookMarked, color: 'bg-community-mint text-community-green' },
  { title: 'Internet gratuita', icon: Wifi, color: 'bg-blue-100 text-community-blue' },
  { title: 'Apoio profissional', icon: Laptop, color: 'bg-amber-100 text-amber-700' },
  { title: 'Servicos comunitarios', icon: Handshake, color: 'bg-rose-100 text-community-coral' },
];

export function ServicesSection() {
  return (
    <section id="servicos" className="bg-ink py-14 text-white sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Servicos locais"
          title="Apoio para o dia a dia"
          description="Canais e frentes comunitarias para aproximar informacao, conectividade e orientacao profissional."
          inverted
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article key={service.title} className="rounded-lg border border-white/10 bg-white/10 p-5">
                <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-full ${service.color}`}>
                  <Icon size={22} />
                </div>
                <h3 className="text-lg font-bold">{service.title}</h3>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
