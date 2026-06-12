import { fetchEfgCourses } from '@/services/efgScraper';
import { fetchFreeSenaiCourses } from '@/services/senaiScraper';
import type { Course } from '@/types/course';

const byTitleAndLink = (course: Course) => `${course.title.toLowerCase()}-${course.link}`;

export async function fetchAllCourses(): Promise<Course[]> {
  const results = await Promise.allSettled([fetchFreeSenaiCourses(), fetchEfgCourses()]);
  const courses = results.flatMap((result) => (result.status === 'fulfilled' ? result.value : []));
  const seen = new Set<string>();

  return courses.filter((course) => {
    const key = byTitleAndLink(course);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
