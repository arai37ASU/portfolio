import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { fullName, nextProject, projects } from "@content/projects";
import { CaseStudy } from "@/components/project/CaseStudy";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((candidate) => candidate.slug === slug);
  if (!project) return {};
  return { title: fullName(project), description: project.summary };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((candidate) => candidate.slug === slug);
  if (!project) notFound();
  return <CaseStudy project={project} next={nextProject(slug)} />;
}
