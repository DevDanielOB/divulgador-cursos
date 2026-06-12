import * as cheerio from 'cheerio';
import type { Course } from '@/types/course';

const EFG_COURSES_URL =
  'https://efg.org.br/cursos?escola_municipio=&turno=&modalidade=&categoria=&descricao=';

const EFG_BASE_URL = 'https://efg.org.br';

const normalize = (value?: string | null) =>
  value?.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim() ?? '';

const absoluteUrl = (href?: string) => {
  if (!href) return EFG_COURSES_URL;

  try {
    return new URL(href, EFG_BASE_URL).toString();
  } catch {
    return EFG_COURSES_URL;
  }
};

const getTurmaId = (id?: string) => id?.match(/\d+/)?.[0] ?? '';

export async function fetchEfgCourses(): Promise<Course[]> {
  const response = await fetch(EFG_COURSES_URL, {
    headers: {
      accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      'accept-language': 'pt-BR,pt;q=0.9,en;q=0.7',
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36',
    },
  });

  if (!response.ok) {
    throw new Error(`EFG respondeu com status ${response.status}`);
  }

  const html = await response.text();
  const $ = cheerio.load(html);
  const courses: Course[] = [];

  $('[id^="item-turma-"]').each((_, element) => {
    const card = $(element);
    const titles = card
      .find('.card-curso-conteudo .ccc-titulo')
      .map((__, titleElement) => normalize($(titleElement).text()))
      .get()
      .filter(Boolean);

    const title = titles.at(-1);
    if (!title) return;

    const category = titles.slice(0, -1).join(', ');
    const area = normalize(card.find('.cci-area-conhecimento .disponivel').first().text());
    const modality = normalize(card.find('.cci-modalidade span').first().text());
    const turmaId = getTurmaId(card.attr('id'));
    const inscriptionHref = card.find('a.btn-inscreva[href]').first().attr('href');
    const detailsLink = turmaId ? `${EFG_BASE_URL}/detalhes-turma?codigo=${turmaId}` : EFG_COURSES_URL;

    courses.push({
      title,
      area: area || category || 'Nao informado',
      modalidade: [modality, category].filter(Boolean).join(' - ') || 'Nao informado',
      link: inscriptionHref ? absoluteUrl(inscriptionHref) : detailsLink,
      source: 'EFG',
    });
  });

  return courses;
}
