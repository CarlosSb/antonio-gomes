import type { Metadata } from "next";
import ProjectCard from "@/components/ProjectCard";
import Section from "@/components/Section";
import { locales, type Locale } from "@/content/profile";
import { getAllProjects, getContent } from "@/lib/content";
import { isLocale } from "@/lib/i18n";
import { createMetadata } from "@/lib/seo";

type ProjectsPageProps = {
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: ProjectsPageProps): Promise<Metadata> {
  const { locale } = await params;
  const resolvedLocale: Locale = isLocale(locale) ? locale : "pt";
  const content = getContent(resolvedLocale);

  return createMetadata({
    title: `${content.projectsPage.title} | ${content.seo.siteName}`,
    description: content.projectsPage.description,
    pathname: `/${resolvedLocale}/projects`,
    locale: resolvedLocale,
  });
}

export default async function LocalizedProjectsPage({ params }: ProjectsPageProps) {
  const { locale } = await params;
  const resolvedLocale: Locale = isLocale(locale) ? locale : "pt";
  const content = getContent(resolvedLocale);
  const projects = getAllProjects();

  return (
    <main className="mx-auto w-full max-w-7xl px-4 pb-20 pt-14 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8">
      <Section
        id="todos-os-projetos"
        title={content.projectsPage.title}
        description={content.projectsPage.description}
      >
        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} content={content} locale={resolvedLocale} />
          ))}
        </div>
      </Section>
    </main>
  );
}
