'use client';
import Image from "next/image";
import Link from "next/link";
import CodeBlock from "./components/codeblock";
import { useState, useEffect } from "react";
import { projects } from "../data/projects";

export default function Home() {
  const [scrollPosition, setScrollPosition] = useState(0);

  const handleScroll = () => {
    const position = window.scrollY; // For vertical scroll
    // For horizontal scroll, use window.scrollX
    setScrollPosition(position);
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  //  <div className="fixed right-0 text-2xl h-20 z-30">scroll position = {(Math.sin((Math.PI*scrollPosition)/(2*830)))**2} </div>

  const rawGlow = (Math.sin((Math.PI * scrollPosition) / (3.8 * 830))) ** 3;
  const glowOpacity = Math.min(1, Math.max(0.25, rawGlow));

  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-full">
      <div className="relative flex flex-col items-center justify-start w-full max-w-5xl px-6 sm:px-10 py-10 sm:py-16 gap-8 sm:gap-10">
        <div className="flex w-full justify-end">
          <div className="meta-pill">
            Last Updated: 12/8/2026
          </div>
        </div>

        <header className="hero-card flex flex-col items-center text-center gap-5">
          <div className="eyebrow">Portfolio</div>
          <h1 className="relative text-4xl sm:text-5xl font-black text-black tracking-tight">
            Josh Steckel
          </h1>
          <div className="divider" aria-hidden="true" />
          <p className="page-copy relative text-sm sm:text-base max-w-3xl text-center">
            Electrical Engineering student at the University of Delaware with hands-on experience in RF communications, PCB design, embedded
            systems, and firmware development. Demonstrated ability to lead technical subteams and deliver measurable results on real-world
            space systems and embedded hardware projects. Seeking an internship in aerospace or defense engineering.        </p>
          <a
            className="project-link"
            href="https://github.com/jpsteckel/resume-public/blob/main/resume.pdf"
            target="_blank"
            rel="noreferrer"
            aria-label="Open my resume in a new tab"
          > View my resume </a>
          <p className="page-copy relative text-sm sm:text-base max-w-3xl text-center">
            Here are some of my personal projects, feel free to check them out!
            Also, make sure WebGL is enabled in your browser to see the interactive background effect. More info at the bottom of the page.
          </p>
        </header>

        <main className="flex flex-col items-center w-full gap-8 sm:gap-10">
          <section className="site-card flex flex-col w-full gap-4 sm:gap-5" aria-labelledby="projects-heading">
            <div id="projects-heading" className="section-label">
              PROJECTS
            </div>
            <ul className="flex flex-col divide-y divide-black/10 w-full">
              {projects.map((project) => (
                <li key={project.slug} className="py-2 first:pt-0 last:pb-0">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="project-list-item group"
                  >
                    <div className="project-thumb">
                      {project.thumbnail ? (
                        <Image
                          src={project.thumbnail}
                          alt={project.thumbnailAlt}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="project-thumb-placeholder" aria-hidden="true">
                          TBD
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col gap-1">
                      <div className="flex items-center gap-2.5">
                        <span className="project-number" aria-hidden="true">
                          {project.number}
                        </span>
                        <h2 className="text-lg sm:text-xl font-bold text-black tracking-tight">
                          {project.title}
                        </h2>
                      </div>
                      <p className="page-copy text-xs sm:text-sm line-clamp-2">
                        {project.shortDescription}
                      </p>
                    </div>
                    <span
                      className="project-link-arrow hidden sm:inline-flex text-sm font-bold text-black/70 shrink-0"
                      aria-hidden="true"
                    >
                      -&gt;
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="w-full" aria-labelledby="noise-title">
            <h2 id="noise-title" className="relative text-3xl sm:text-4xl pb-6 font-bold text-center text-black tracking-tight">
              Behind the noise background effect:
            </h2>
            <div className="code-panel" style={{ opacity: 1 /* glowOpacity */ }}>
              <div className="px-5 sm:px-8 pt-7 pb-2 text-lg sm:text-2xl text-center text-white">Pseudo Random function for interactive Brownian Noise background:</div>
              <div className="px-3 sm:px-5 pb-3">
                <CodeBlock
                  language="glsl"
                  className={"w-full"}
                  text={['//OpenGL Shading Language (GLSL):\n\nvec2 random(vec2 p) {\n\treturn fract(sin(vec2(dot(p, vec2(223.36, 480.18)), dot(p, vec2(112.87, 327.57)))) * 50567.7254 + (sin(abs(uMouse[0]+184.51)) + sin(abs(uMouse[1]+259.62)))/3.0 + uTime/40.0);\n}\n\n//Takes a point and returns the noise value at that point.\nfloat noise(vec2 p) {\n\tvec2 i = floor(p);\n\tvec2 f = fract(p);\n\tvec2 u = f * f * (3.0 - 2.0 * f);\n\n\tfloat a = dot(random(i), vec2(0.5));\n\tfloat b = dot(random(i + vec2(1.0, 0.0)), vec2(0.5));\n\tfloat c = dot(random(i + vec2(0.0, 1.0)), vec2(0.5));\n\tfloat d = dot(random(i + vec2(1.0, 1.0)), vec2(0.5)); \n\n\treturn mix(mix(a, b, u.x), mix(c, d, u.x), u.y) * 2.0 - 1.0;\n}',]}
                />
              </div>
              <div className="px-5 sm:px-8 pb-7 pt-1 text-sm sm:text-base text-center text-white">
                Where:
                <ul className="list-disc list-inside text-left max-w-xl mx-auto mt-2 space-y-1">
                  <li><strong>uMouse</strong> is the normalized mouse position from (-1, -1) to (1, 1) on the screen.</li>
                  <li><strong>uTime</strong> is the elapsed time in seconds.</li>
                </ul>
                It doesn&apos;t look great, but this was the first thing I programmed in Javascript in high school so I kept it
              </div>
            </div>
          </section>
        </main>
        <div className="pb-10 w-full" />
      </div>
    </div>
  );
}
