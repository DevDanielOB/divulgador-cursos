import { ArrowUpRight, BookOpen } from 'lucide-react';
import type { Course } from '@/types/course';

type CourseCardProps = {
  course: Course;
};

export function CourseCard({ course }: CourseCardProps) {
  return (
    <article className="flex h-full flex-col rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-community-mint text-community-green">
        <BookOpen size={21} />
      </div>

      {course.source ? (
        <span className="mb-3 w-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
          {course.source}
        </span>
      ) : null}

      <h3 className="text-lg font-bold leading-snug text-ink">{course.title}</h3>

      <div className="mt-4 grid gap-2 text-sm text-slate-600">
        <p>
          <span className="font-semibold text-slate-800">Modalidade:</span> {course.modalidade}
        </p>
        <p>
          <span className="font-semibold text-slate-800">Area:</span> {course.area}
        </p>
      </div>

      <a
        href={course.link}
        target="_blank"
        rel="noreferrer"
        className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-community-green transition hover:text-emerald-700"
      >
        Inscrever-se
        <ArrowUpRight size={17} />
      </a>
    </article>
  );
}
