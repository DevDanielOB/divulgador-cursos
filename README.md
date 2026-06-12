# Conecta Aparecida

Site comunitario para moradores de Aparecida de Goiania, com cursos gratuitos do SENAI Goias, vagas mockadas e servicos locais.

## Tecnologias

- Next.js + React + TypeScript
- TailwindCSS
- API Routes do Next.js
- Cheerio para scraping server-side

## Como rodar

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

## Rotas

- `/` - pagina inicial
- `/api/cursos` - JSON padronizado dos cursos gratuitos

## Integracoes de cursos

A rota `/api/cursos` combina dados de duas fontes:

- `POST https://senaigoias.com.br/eadcursos/api/course/search`
- `GET https://senaigoias.com.br/eadcursos/api/area`
- `GET https://senaigoias.com.br/eadcursos/api/modality/category`
- `GET https://efg.org.br/cursos?escola_municipio=&turno=&modalidade=&categoria=&descricao=`

Os dados sao normalizados para `{ title, area, modalidade, link, source }`.

## Deploy

O projeto esta pronto para deploy na Vercel usando o preset padrao de Next.js.
