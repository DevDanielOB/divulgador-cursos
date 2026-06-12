import { useEffect, useMemo, useState } from 'react';
import type { Course } from '@/types/course';

type CoursesState = {
  courses: Course[];
  isLoading: boolean;
  error: string | null;
};

export function useCourses(searchTerm = '') {
  const [state, setState] = useState<CoursesState>({
    courses: [],
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    let isMounted = true;

    async function loadCourses() {
      try {
        const response = await fetch('/api/cursos');
        if (!response.ok) {
          throw new Error('Nao foi possivel carregar os cursos.');
        }

        const data = (await response.json()) as Course[];

        if (isMounted) {
          setState({ courses: data, isLoading: false, error: null });
        }
      } catch (error) {
        if (isMounted) {
          setState({
            courses: [],
            isLoading: false,
            error: error instanceof Error ? error.message : 'Erro inesperado.',
          });
        }
      }
    }

    loadCourses();

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredCourses = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) return state.courses;

    return state.courses.filter((course) => course.title.toLowerCase().includes(query));
  }, [searchTerm, state.courses]);

  return {
    courses: filteredCourses,
    isLoading: state.isLoading,
    error: state.error,
  };
}
