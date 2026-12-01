import { useEffect, useState } from "react";

function AboutMe() {
  const [githubStats, setGithubStats] = useState({ status: "loading" });
  const projects = [
    {
      title: "Guillotine Dashboard",
      eyebrow: "Fantasy football",
      description: "A Guillotine fantasy football league.",
      stack: "React frontend · Python FastAPI backend",
      link: "https://github.com/alifarhan7974/guilliotine-dashboard",
    },
    {
      title: "UCSC Autograder Python Client",
      eyebrow: "Open source",
      description:
        "Open-source contributions to the Python client used with UCSC's autograder tooling.",
      stack: "Python",
      link: "https://github.com/edulinq/autograder-py/pull/73",
    },
  ];

  useEffect(() => {
    const controller = new AbortController();

    async function loadGithubStats() {
      try {
        const response = await fetch("/api/github-stats", { signal: controller.signal });
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to fetch GitHub stats.");
        }

        setGithubStats({ status: "ready", ...data });
      } catch (error) {
        if (error.name !== "AbortError") {
          setGithubStats({ status: "error", message: error.message });
        }
      }
    }

    loadGithubStats();
    return () => controller.abort();
  }, []);

  return (
    <main className="mx-auto min-h-screen w-full max-w-3xl px-6 py-12 sm:px-10 sm:py-20">
      <header className="border-b border-slate-200 pb-10 text-left">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">About me</p>
        <h1 className="m-0 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">Hi, I&apos;m Farhan.</h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
          I&apos;m a third-year Computer Science student interested in software development and building useful projects.
        </p>
        <nav className="mt-7 flex flex-wrap gap-3" aria-label="Page navigation">
          <a className="rounded-md border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-slate-500 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2" href="https://github.com/alifarhan7974" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
          <a className="rounded-md border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-slate-500 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2" href="https://www.linkedin.com/in/farhan-ali-b42740332/" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <section className="border-b border-slate-200 py-10 text-left" aria-labelledby="github-heading">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-blue-600">Live data</p>
            <h2 id="github-heading" className="m-0 text-2xl font-bold tracking-tight text-slate-950">GitHub activity</h2>
          </div>
          <a className="text-sm font-medium text-blue-700 underline-offset-4 hover:underline" href="https://github.com/alifarhan7974" target="_blank" rel="noopener noreferrer">View profile ↗</a>
        </div>

        {githubStats.status === "loading" && <p className="mt-5 text-slate-600">Fetching GitHub activity…</p>}

        {githubStats.status === "error" && (
          <p className="mt-5 max-w-2xl rounded-md bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900" role="status">
            {githubStats.message}
          </p>
        )}

        {githubStats.status === "ready" && (
          <dl className="mt-6 grid grid-cols-1 divide-y divide-slate-200 border-y border-slate-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="py-4 sm:px-5 sm:first:pl-0">
              <dt className="text-sm text-slate-500">Contributions this year</dt>
              <dd className="mt-1 text-3xl font-bold tracking-tight text-slate-950">{githubStats.contributions}</dd>
            </div>
            <div className="py-4 sm:px-5">
              <dt className="text-sm text-slate-500">Public repositories</dt>
              <dd className="mt-1 text-3xl font-bold tracking-tight text-slate-950">{githubStats.publicRepos}</dd>
            </div>
            <div className="py-4 sm:px-5 sm:pr-0">
              <dt className="text-sm text-slate-500">Followers</dt>
              <dd className="mt-1 text-3xl font-bold tracking-tight text-slate-950">{githubStats.followers}</dd>
            </div>
          </dl>
        )}
      </section>

      <section id="projects" className="scroll-mt-8 py-10 text-left" aria-labelledby="projects-heading">
        <h2 id="projects-heading" className="mb-6 mt-0 text-2xl font-bold tracking-tight text-slate-950">Projects</h2>
        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {projects.map((project) => (
            <article className="py-7 first:pt-6 last:pb-6" key={project.title}>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-blue-600">{project.eyebrow}</p>
              <h3 className="m-0 text-xl font-semibold text-slate-950">{project.title}</h3>
              <p className="mt-3 max-w-2xl leading-7 text-slate-600">{project.description}</p>
              <p className="mt-2 text-sm font-medium text-slate-500">{project.stack}</p>
              <a className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-slate-950 underline decoration-slate-300 underline-offset-4 transition hover:decoration-blue-600 hover:text-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2" href={project.link} target="_blank" rel="noopener noreferrer">View on GitHub <span aria-hidden="true">→</span></a>
            </article>
          ))}
        </div>
      </section>

    </main>
  );
}

export default AboutMe;
