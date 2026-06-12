import Head from 'next/head';
import { CoursesSection } from '@/components/CoursesSection';
import { Hero } from '@/components/Hero';
import { JobsSection } from '@/components/JobsSection';
import { Layout } from '@/components/Layout';
import { ServicesSection } from '@/components/ServicesSection';

export default function Home() {
  return (
    <>
      <Head>
        <title>Conecta Aparecida | Cursos gratuitos e oportunidades</title>
        <meta
          name="description"
          content="Cursos gratuitos, vagas de emprego e servicos locais para moradores de Aparecida de Goiania."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="Conecta Aparecida" />
        <meta
          property="og:description"
          content="Inclusao digital, qualificacao profissional e oportunidades para a comunidade."
        />
      </Head>

      <Layout>
        <Hero />
        <CoursesSection />
        <JobsSection />
        <ServicesSection />
      </Layout>
    </>
  );
}
