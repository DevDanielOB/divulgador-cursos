import { Search } from 'lucide-react';
import { useState } from 'react';
import { useCourses } from '@/hooks/useCourses';
import { CourseCard } from '@/components/CourseCard';
import { SectionHeading } from '@/components/SectionHeading';
import { SkeletonCard } from '@/components/SkeletonCard';

export function CoursesSection() {
  const [searchTerm, setSearchTerm] = useState('');
  const { courses, isLoading, error } = useCourses(searchTerm);

  return (
    <section id="cursos" className="bg-white/70 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Cursos gratuitos"
            title="Qualificacao em Goias"
            description="Cursos buscados automaticamente no Portal EaD do SESI SENAI Goias e no portal da Escola do Futuro de Goias."
          />

          <label className="relative block w-full md:max-w-sm">
            <span className="sr-only">Buscar curso por nome</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Buscar curso"
              className="h-12 w-full rounded-full border border-slate-200 bg-white pl-11 pr-4 text-sm outline-none transition focus:border-community-green focus:ring-4 focus:ring-community-green/10"
            />
          </label>
        </div>

        {error ? (
          <div className="rounded-lg border border-red-200 bg-red-50 p-5 text-sm text-red-700">{error}</div>
        ) : null}

        {isLoading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <SkeletonCard key={index} />
            ))}
          </div>
        ) : courses.length > 0 ? (
          <>
            <p className="mb-4 text-sm font-semibold text-slate-600">
              {courses.length} {courses.length === 1 ? 'curso encontrado' : 'cursos encontrados'}
            </p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {courses.map((course) => (
                <CourseCard key={`${course.title}-${course.link}`} course={course} />
              ))}
            </div>
          </>
        ) : (
          <div className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center">
            <h3 className="text-lg font-bold text-ink">Nenhum curso encontrado</h3>
            <p className="mt-2 text-sm text-slate-600">
              Tente outro termo de busca ou volte em breve para conferir novas oportunidades.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
