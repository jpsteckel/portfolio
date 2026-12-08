import Link from "next/link";

export default function ProjectPageShell({ project, children }) {
  return (
    <div className="flex flex-col items-center min-h-screen w-full">
      <div className="relative flex flex-col items-center justify-start w-full max-w-5xl px-6 sm:px-10 py-10 sm:py-16 gap-8 sm:gap-10">
        <div className="flex w-full items-center justify-between gap-4">
          <Link href="/" className="project-link" aria-label="Back to portfolio home">
            <span className="project-link-arrow" aria-hidden="true">&lt;-</span>
            <span>Back to Portfolio</span>
          </Link>
          <div className="meta-pill">
            {project.isTemplate ? `Project #${project.number} · Template` : `Project #${project.number}`}
          </div>
        </div>

        <main className="w-full">
          <article className="site-card flex flex-col items-center justify-center w-full gap-5 sm:gap-6">
            <div className="flex items-center gap-3 max-w-3xl text-center">
              <span className="project-number" aria-hidden="true">
                {project.number}
              </span>
              <h1 className="relative text-2xl sm:text-3xl font-bold text-black tracking-tight">
                {project.title}
              </h1>
            </div>

            {project.externalLink && (
              <a
                className="project-link"
                href={project.externalLink.href}
                target="_blank"
                rel="noreferrer"
                aria-label={project.externalLink.ariaLabel}
              >
                <span>{project.externalLink.label}</span>
                <span className="project-link-arrow" aria-hidden="true">-&gt;</span>
              </a>
            )}

            {children}
          </article>
        </main>
      </div>
    </div>
  );
}
