import { notFound } from "next/navigation";
import ProjectPageShell from "../../components/ProjectPageShell";
import { projects, getProjectBySlug } from "../../../data/projects";
import { projectPageComponents } from "../../../data/project-pages";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found - Josh Steckel",
    };
  }

  return {
    title: `${project.title} - Josh Steckel`,
    description: project.shortDescription,
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const ProjectContent = projectPageComponents[slug];

  return (
    <ProjectPageShell project={project}>
      {ProjectContent ? <ProjectContent /> : project.content ?? null}
    </ProjectPageShell>
  );
}
