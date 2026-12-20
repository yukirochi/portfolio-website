import { ArrowUpRight, GitBranch } from "lucide-react"

const projects = [
  {
    name: "PH Weather Pulse",
    repository: "PH_Weather_pipeline",
    description:
      "An hourly Philippine weather pipeline and live dashboard built with Python, Apache Airflow, PostgreSQL, dbt, Docker, Metabase, and Snowflake.",
    technologies: ["Python", "Apache Airflow", "PostgreSQL", "dbt", "Docker", "Metabase", "Snowflake"],
  },
  {
    name: "E-commerce Behavior Data Pipeline",
    repository: "ecommerce_behavior_multi_category_data_pipeline",
    description:
      "An e-commerce behavior data pipeline and text-to-SQL dashboard using Python, Apache Airflow, DuckDB, PostgreSQL, dbt, Docker, Streamlit, Plotly, and an LLM API.",
    technologies: ["Python", "Apache Airflow", "DuckDB", "PostgreSQL", "dbt", "Docker", "Streamlit", "Plotly", "LLM API"],
  },
  {
    name: "Automated Retail Profit & Discount Leak Analysis",
    repository: "Automated-Retail-Profit-Discount-Leak-Analysis",
    description:
      "An automated Superstore BI dashboard that tracks the 20% discount cliff, regional losses, and exports dated executive PDF reports with a single click.",
    technologies: ["Excel", "Power Query", "VBA", "BI Dashboard"],
  },
  {
    name: "Soil Accommodation Intelligence System",
    repository: "Soil_Accommodation_Intelligence_System",
    description:
      "A continuous soil-monitoring machine learning pipeline for moisture forecasting and fertility classification using Python, DuckDB, SQLite, Docker, pandas, and pytest.",
    technologies: ["Python", "Machine Learning", "DuckDB", "SQLite", "Docker", "pandas", "pytest"],
  },
]

function ProjectsSection() {
  return (
    <section
      aria-labelledby="projects-heading"
      className="mx-auto w-full max-w-6xl scroll-mt-24"
      id="projects"
    >
      <div className="mb-8 space-y-2">
        <h2
          className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl"
          id="projects-heading"
        >
          Projects
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Selected pinned projects, with a focus on data pipelines.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((project) => (
          <article
            className="flex h-full flex-col rounded-2xl border border-zinc-200 bg-white/70 p-5 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900/50 dark:hover:border-zinc-600 sm:p-6"
            key={project.repository}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex min-w-0 items-center gap-2">
                <GitBranch
                  aria-hidden="true"
                  className="size-4 shrink-0 text-zinc-500 dark:text-zinc-400"
                />
                <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">
                  {project.name}
                </h3>
              </div>
              <a
                aria-label={`View ${project.name} on GitHub`}
                className="shrink-0 rounded-md p-1 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
                href={`https://github.com/yukirochi/${project.repository}`}
                rel="noopener noreferrer"
                target="_blank"
                title="View repository"
              >
                <ArrowUpRight aria-hidden="true" className="size-5" />
              </a>
            </div>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {project.description}
            </p>
            <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <li
                  className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                  key={technology}
                >
                  {technology}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <div className="mt-6 text-center">
        <a
          className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:border-zinc-500 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-zinc-500 dark:hover:bg-zinc-800"
          href="https://github.com/yukirochi?tab=repositories"
          rel="noopener noreferrer"
          target="_blank"
        >
          View more projects
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </a>
      </div>
    </section>
  )
}

export default ProjectsSection
