import type { NextApiRequest, NextApiResponse } from 'next';
import { fetchAllCourses } from '@/services/courses';
import type { Course } from '@/types/course';

export default async function handler(
  _request: NextApiRequest,
  response: NextApiResponse<Course[] | { message: string }>
) {
  try {
    const courses = await fetchAllCourses();

    response.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
    return response.status(200).json(courses);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Erro ao buscar cursos.';
    return response.status(502).json({ message });
  }
}
