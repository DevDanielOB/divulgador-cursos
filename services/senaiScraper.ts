import type { Course } from '@/types/course';

const SENAI_API_BASE_URL = 'https://senaigoias.com.br/eadcursos/api';
const SENAI_SITE_BASE_URL = 'https://senaigoias.com.br';

type SenaiCourse = {
  idCurso: number;
  entidade?: string;
  nome?: string;
  nomeFormatadoUrl?: string;
  modalidade?: number;
  investimento?: string | null;
};

type SearchPayload = {
  'palavra-chave': string;
  area: string;
  modalidade: string;
  unidade: string;
  mes: string;
  investimento: 'GRATUITO';
};

const baseSearchPayload: SearchPayload = {
  'palavra-chave': '',
  area: '',
  modalidade: '',
  unidade: '',
  mes: '',
  investimento: 'GRATUITO',
};

const normalize = (value?: string | null) => value?.replace(/\s+/g, ' ').trim() ?? '';

const createEnrollmentUrl = (course: SenaiCourse) => {
  const entity = normalize(course.entidade) || 'senai';
  const slug = normalize(course.nomeFormatadoUrl) || String(course.idCurso);
  const modality = typeof course.modalidade === 'number' ? `/${course.modalidade}` : '';

  return `${SENAI_SITE_BASE_URL}/eadcursos/${entity}/matricula-em-curso-gratuito/${course.idCurso}/${slug}${modality}`;
};

const courseKey = (course: SenaiCourse) => `${course.entidade ?? 'senai'}-${course.idCurso}`;

async function fetchJson<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${SENAI_API_BASE_URL}${path}`, {
    ...init,
    headers: {
      accept: 'application/json',
      'accept-language': 'pt-BR,pt;q=0.9,en;q=0.7',
      'content-type': 'application/json',
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36',
      ...init?.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`SENAI Goias respondeu com status ${response.status} em ${path}`);
  }

  return response.json() as Promise<T>;
}

async function searchCourses(payload: Partial<SearchPayload>) {
  return fetchJson<SenaiCourse[]>('/course/search', {
    method: 'POST',
    body: JSON.stringify({ ...baseSearchPayload, ...payload }),
  });
}

async function asyncPool<T, R>(items: T[], limit: number, worker: (item: T) => Promise<R>) {
  const results: R[] = [];
  const executing = new Set<Promise<void>>();

  for (const item of items) {
    const promise = worker(item)
      .then((result) => {
        results.push(result);
      })
      .finally(() => {
        executing.delete(promise);
      });

    executing.add(promise);

    if (executing.size >= limit) {
      await Promise.race(executing);
    }
  }

  await Promise.all(executing);
  return results;
}

async function buildAttributeMap(attribute: 'area' | 'modalidade', values: string[]) {
  const map = new Map<string, Set<string>>();

  await asyncPool(values, 8, async (value) => {
    const courses = await searchCourses({ [attribute]: value });

    courses.forEach((course) => {
      const key = courseKey(course);
      const labels = map.get(key) ?? new Set<string>();
      labels.add(value);
      map.set(key, labels);
    });
  });

  return map;
}

const mapToPublicCourse = (
  course: SenaiCourse,
  areaMap: Map<string, Set<string>>,
  modalityMap: Map<string, Set<string>>
): Course | null => {
  const title = normalize(course.nome);
  if (!title || !course.idCurso) return null;

  const key = courseKey(course);
  const area = Array.from(areaMap.get(key) ?? []).join(', ');
  const modalidade = Array.from(modalityMap.get(key) ?? []).join(', ');

  return {
    title,
    area: area || 'Nao informado',
    modalidade: modalidade || 'Nao informado',
    link: createEnrollmentUrl(course),
    source: 'SESI SENAI Goias',
  };
};

export async function fetchFreeSenaiCourses(): Promise<Course[]> {
  const [courses, areas, modalities] = await Promise.all([
    searchCourses({}),
    fetchJson<string[]>('/area'),
    fetchJson<string[]>('/modality/category'),
  ]);

  const [areaMap, modalityMap] = await Promise.all([
    buildAttributeMap('area', areas),
    buildAttributeMap('modalidade', modalities),
  ]);

  return courses
    .map((course) => mapToPublicCourse(course, areaMap, modalityMap))
    .filter((course): course is Course => Boolean(course));
}
