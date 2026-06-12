import { BriefcaseBusiness, ArrowUpRight } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { jobs } from '@/services/jobs';

export function JobsSection() {
  return (
    <section id="vagas" className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Vagas de emprego"
          title="Oportunidades locais"
          description="Uma lista inicial de vagas mockadas, pronta para receber integracao com uma API futura."
        />

        <div className="grid gap-4 md:grid-cols-3">
          {jobs.map((job) => (
            <article key={`${job.title}-${job.company}`} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                <BriefcaseBusiness size={21} />
              </div>
              <h3 className="text-lg font-bold text-ink">{job.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{job.company}</p>
              <p className="mt-1 text-sm font-semibold text-slate-800">{job.location}</p>
              <a
                href={job.link}
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-bold text-community-green transition hover:border-community-green"
              >
                Saiba mais
                <ArrowUpRight size={16} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
