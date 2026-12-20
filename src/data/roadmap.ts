export const START_DATE: string | null = null
export const LAST_UPDATED: string | null = null
export const PROJECT_STATUS = "proposed"

export const roadmapOverview = {
  title: "40-Day Azure + Spark + CI/CD Roadmap",
  subtitle:
    "A project-first plan to build a scalable, production-style data pipeline without burning out.",
  premise:
    "I have 40 days to learn Azure and cloud concepts, the data engineering tools in Azure, Apache Spark and other scalable data engineering tech, and GitHub Actions with CI/CD—and finish able to build scalable pipelines with CI/CD deployment without burning out.",
  startingPoint:
    "I am not starting from scratch: I solved SQL 50 without AI, solve hard LeetCode problems, passed the DataCamp data engineering certification, work with NumPy and pandas, use Docker and Airflow (googling the complicated setups), and know Snowflake and dbt.",
  target:
    "By day 40, I want an Azure-hosted pipeline (ADLS + Spark/Delta + orchestration) that deploys itself through GitHub Actions, with tests, environments, and a README I can show in interviews.",
  strategy:
    "Project-first learning: one flagship project grows with each phase. I learn concepts mechanistically—what actually happens underneath—before touching the API.",
  tags: ["Azure", "Spark", "Delta Lake", "GitHub Actions", "CI/CD"],
  stats: ["40 days", "6 gates", "1 flagship project", "Burnout-safe pacing"],
}

export const gateInstructions = [
  "Test out first. Answer the gate questions cold before taking the pre-work. Take a course only for the parts I miss.",
  "Write answers from memory, in my own words, with no AI and no notes. Explaining out loud or recording a voice note also counts.",
  "Grade each answer 0, 1, or 2 (wrong, partial, solid).",
  "Pass bar: at least 80% of the points, no zero on questions marked Required, and the practical proof work.",
  "If I fail: one targeted review session, then retest only the failed items. Retries come out of wildcard time, never rest days.",
  "Gates add no extra days. They sit on the last working day of each phase, and pre-work replaces part of that phase's learning time.",
]

export const phases = [
  {
    id: "phase-setup",
    start: 1,
    end: 1,
    name: "Setup and spec",
    focus:
      "Azure free account, budget alert first, repo structure (src/, tests/, infra/, .github/workflows/), one-paragraph project spec, and a lint-only GitHub Action.",
    build: "An empty repo that passes CI.",
  },
  {
    id: "phase-azure",
    start: 2,
    end: 7,
    name: "Azure foundations and raw ingestion",
    focus:
      "Resource groups, subscriptions, Entra ID and RBAC; Storage vs ADLS Gen2, hierarchical namespace, containers and access tiers; Key Vault and managed identities; then a USGS ingester landing date-partitioned raw files.",
    build: "The raw layer in ADLS.",
  },
  {
    id: "phase-spark",
    start: 8,
    end: 15,
    name: "Spark and Delta",
    focus:
      "Spark architecture and UI, lazy evaluation, narrow vs wide transformations, shuffles, Delta Lake, and a deliberately skewed weather backfill followed by tuning.",
    build: "Bronze, Silver, and Gold in Delta.",
  },
  {
    id: "phase-orchestration",
    start: 16,
    end: 21,
    name: "Orchestration and serving",
    focus:
      "Data Factory or Databricks Workflows, compare with Airflow, build gold tables and dbt models, and add dbt tests.",
    build: "A scheduled end-to-end run.",
  },
  {
    id: "phase-streaming",
    start: 22,
    end: 25,
    name: "Streaming (light, optional)",
    focus:
      "Micro-batches, checkpoints, watermarks, and exactly-once processing. If energy is low, write up the design instead of building it.",
    build: "An optional live-traffic branch.",
  },
  {
    id: "phase-cicd",
    start: 26,
    end: 32,
    name: "CI/CD deep dive",
    focus:
      "GitHub Actions, pytest and data-quality gates, OIDC, dev/prod environments, Docker, infrastructure as code, and Databricks Asset Bundles.",
    build: "A merge to main deploys automatically.",
  },
  {
    id: "phase-hardening",
    start: 33,
    end: 37,
    name: "Production hardening",
    focus:
      "Idempotent reruns, alerting, structured logging, data freshness, cost review, and a failure drill.",
    build: "Failure handling and monitoring.",
  },
  {
    id: "phase-polish",
    start: 38,
    end: 40,
    name: "Polish and wrap",
    focus:
      "Create an architecture diagram and README covering the problem, design decisions, tradeoffs, and how to run it; write up the skew fix.",
    build: "A portfolio-ready repo.",
  },
]

type DayType = "work" | "rest" | "consolidation"

const daySummaries: Record<number, { type: DayType; summary: string }> = {
  1: { type: "work", summary: "Set up the repo, budget alert, project spec, and lint-only CI." },
  2: { type: "work", summary: "Learn resource groups, subscriptions, Entra ID, and RBAC." },
  3: { type: "work", summary: "Compare Storage and ADLS Gen2; create raw/bronze/silver/gold." },
  4: { type: "work", summary: "Set up Key Vault and managed identities—no secrets in code." },
  5: { type: "work", summary: "Build the USGS ingester and land date-partitioned raw files." },
  6: { type: "work", summary: "Finish and schedule raw ingestion; review Azure core gate." },
  7: { type: "rest", summary: "Rest day. No screens-for-learning." },
  8: { type: "work", summary: "Study Spark architecture: driver, executors, DAG, stages, tasks; read the Spark UI." },
  9: { type: "work", summary: "Learn lazy evaluation, narrow vs wide transformations, and shuffles." },
  10: { type: "consolidation", summary: "Consolidate Spark concepts and notes." },
  11: { type: "work", summary: "Study Delta Lake's transaction log, ACID, schema enforcement, time travel, and MERGE." },
  12: { type: "work", summary: "Build the Bronze-to-Silver earthquake transformation." },
  13: { type: "work", summary: "Run the large weather backfill with deliberately bad partitioning and skewed keys." },
  14: { type: "rest", summary: "Rest day. No screens-for-learning." },
  15: { type: "work", summary: "Fix skew with repartitioning, broadcast joins, AQE, and file sizing; record before/after runtimes." },
  16: { type: "work", summary: "Explore Data Factory or Databricks Workflows: dependencies and retries." },
  17: { type: "work", summary: "Add orchestration parameters and retry behavior." },
  18: { type: "work", summary: "Compare orchestration with Airflow and write when I would choose each." },
  19: { type: "work", summary: "Build Gold tables and dbt models." },
  20: { type: "consolidation", summary: "Consolidate orchestration and serving; add dbt tests." },
  21: { type: "rest", summary: "Rest day. No screens-for-learning." },
  22: { type: "work", summary: "Learn streaming micro-batches and checkpoint behavior (optional)." },
  23: { type: "work", summary: "Explore watermarks and late events (optional)." },
  24: { type: "work", summary: "Prototype Event Hubs to Structured Streaming into Bronze, or document the design (optional)." },
  25: { type: "work", summary: "Review streaming gate and decide whether to keep the optional branch." },
  26: { type: "work", summary: "Learn Actions anatomy: triggers, jobs, matrix, caching, and reusable workflows." },
  27: { type: "work", summary: "Add pytest for transformations, dbt tests, and a data-quality gate." },
  28: { type: "rest", summary: "Rest day. No screens-for-learning." },
  29: { type: "work", summary: "Configure GitHub-to-Azure OIDC and dev/prod environments with approval gates." },
  30: { type: "consolidation", summary: "Consolidate CI/CD; Dockerize the ingester and push to Azure Container Registry." },
  31: { type: "work", summary: "Define infrastructure with Bicep or Terraform." },
  32: { type: "work", summary: "Use Databricks Asset Bundles or equivalent to deploy on a merge to main." },
  33: { type: "work", summary: "Make reruns idempotent and add failed-run alerting." },
  34: { type: "work", summary: "Add structured logging and a data freshness check." },
  35: { type: "rest", summary: "Rest day. No screens-for-learning." },
  36: { type: "work", summary: "Review costs and run a failure drill: break something on purpose, then recover." },
  37: { type: "work", summary: "Take the final gate: architecture walkthrough, failure modes, and monthly cost." },
  38: { type: "work", summary: "Create an architecture diagram and document design decisions and tradeoffs." },
  39: { type: "work", summary: "Finish the README and write up the Spark skew fix." },
  40: { type: "rest", summary: "Rest, start applying, and celebrate the finished portfolio repo." },
}

export const days = Array.from({ length: 40 }, (_, index) => {
  const day = index + 1
  const summary = daySummaries[day]
  const phase = phases.find((item) => day >= item.start && day <= item.end)

  if (!phase) {
    throw new Error(`Missing roadmap phase for day ${day}.`)
  }

  return { day, phaseId: phase.id, ...summary }
})

export const flagshipProject = {
  name: "Philippine hazard lakehouse",
  statusLabel: PROJECT_STATUS === "proposed" ? "Proposed" : "Confirmed",
  goldQuestion:
    "Which regions of the Philippines have the most earthquake and extreme-weather activity, how does it trend over time, and are there unusual spikes?",
  sources: [
    "USGS earthquake catalog: historical queries plus live summary feeds, filtered to the Philippine region by bounding box.",
    "Open-Meteo: hourly historical weather plus a forecast API.",
    "Optional: NOAA IBTrACS typhoon tracks.",
  ],
  volume:
    "Earthquakes alone are small. The scale comes from weather: roughly 200 grid points × 30 years × 8,760 hours, about 52 million rows. That backfill justifies Spark and exposes skew in the Spark UI.",
  criteria:
    "Free keyless data, enough volume that partitioning matters, a live feed for streaming, and one clear question the Gold layer answers.",
  alternatives:
    "Steam/game analytics (fun but needs its own live feed and volume story); open e-commerce/events (best for dbt and modeling, weakest on streaming and the most generic as a portfolio piece).",
  architecture: [
    { layer: "Ingestion", what: "Scheduled pulls of USGS and Open-Meteo; raw JSON saved unchanged.", tool: "Azure Functions (timer) or Data Factory into ADLS Gen2 raw/." },
    { layer: "Bronze", what: "Raw data as Delta tables with ingestion timestamp and source.", tool: "Spark on Databricks." },
    { layer: "Silver", what: "Dedupe, type casting, geo-bucketing, and join quakes to weather by cell and time.", tool: "Spark + Delta." },
    { layer: "Gold", what: "Regional activity per month, spike flags, and trend tables.", tool: "Spark SQL, then dbt models for serving." },
    { layer: "Orchestration", what: "Daily incremental run plus one-time backfill.", tool: "Databricks Workflows or ADF." },
    { layer: "Streaming branch (optional)", what: "Live quake feed into Event Hubs; Structured Streaming into Bronze.", tool: "Event Hubs + Structured Streaming." },
    { layer: "Delivery", what: "Tests, build, deploy, and environments.", tool: "GitHub Actions + Bicep/Terraform." },
  ],
  optionalMl:
    "Optional ML hook (last): anomaly flagging on the Gold table (rolling z-score or isolation forest on weekly regional counts).",
}

export const gates = [
  {
    id: "gate-1",
    title: "Azure core",
    endsOnDay: 6,
    preworkTitle: "Pre-work Gate 0 (Day 1, before any Azure work)",
    prework: [
      "DataCamp: Understanding Microsoft Azure (basic, about 3 hours; computing, storage, networking).",
      "DataCamp: Introduction to Azure (basic, about 1 hour).",
      "Optional: Microsoft Azure Fundamentals (AZ-900) track (about 9 hours), only if sitting the AZ-900 exam later.",
      "DataCamp's Azure courses provide an Azure account for hands-on exercises, so use that before spending personal credits.",
    ],
    questions: [
      { required: true, text: "Explain a role assignment: what are the principal, the role, and the scope? Why give a Function App a managed identity instead of a connection string?" },
      { required: true, text: "What does ADLS Gen2's hierarchical namespace change compared to plain Blob storage, and why does that matter for a data lake?" },
      { required: false, text: "Where do secrets live in the design, and who can read them?" },
      { required: false, text: "Name three resources that keep costing money when idle, and how to catch them." },
      { required: false, text: "Draw the lake's folder layout and justify the partition key for raw files." },
    ],
    proof: "The raw file lands in ADLS on a schedule, no secrets appear in code, and a budget alert exists.",
  },
  {
    id: "gate-2",
    title: "Spark and Delta",
    endsOnDay: 15,
    preworkTitle: "Pre-work Gate 2 (before Day 8)",
    prework: [
      "DataCamp: Introduction to PySpark (prerequisites: Introduction to SQL, Data Manipulation with pandas). Test out if already known.",
      "DataCamp: Introduction to Databricks SQL (prerequisite for the next course).",
      "DataCamp: Data Transformation with Spark SQL in Databricks (intermediate, about 3 hours; part of the Associate Data Engineer in Databricks track). Take it around Day 12.",
    ],
    questions: [
      { required: true, text: "What creates a stage boundary? Which transformations cause it, and why is a shuffle expensive?" },
      { required: false, text: "What does lazy evaluation let Spark do, and what does it cost when debugging?" },
      { required: true, text: "One join key holds 40% of the rows. What shows up in the Spark UI, and what are two fixes?" },
      { required: true, text: "How does Delta Lake make writes atomic on object storage? What does the transaction log record?" },
      { required: false, text: "When to choose MERGE over partition overwrite? How do small files hurt, and how to fix them?" },
      { required: false, text: "What does each medallion layer guarantee to whoever reads it?" },
    ],
    proof: "Before/after runtimes for the skew fix with Spark UI screenshots, plus an idempotent MERGE (run twice, same row counts).",
  },
  {
    id: "gate-3",
    title: "Orchestration",
    endsOnDay: 20,
    preworkTitle: "Pre-work Gate 3 (before Day 16)",
    prework: [
      "Airflow is already known. No DataCamp Azure Data Factory course was found, so ADF comes from Microsoft's documentation and the project itself.",
      "Optional: DataCamp Introduction to Microsoft Fabric (basic, about 4 hours) for a look at where Microsoft is taking the Data Factory experience.",
    ],
    questions: [
      { required: true, text: "A scheduled run fails halfway and retries. Is the pipeline idempotent? Explain why or why not." },
      { required: true, text: "ADF vs Databricks Workflows vs Airflow: choose one for this project and defend it." },
      { required: false, text: "How do I backfill or rerun only a failed date?" },
      { required: false, text: "Where do parameters and secrets enter a run?" },
      { required: false, text: "What belongs in dbt tests, and what belongs in Spark-side quality checks?" },
    ],
    proof: "A scheduled run succeeds twice with identical output, and a deliberately forced failure retries and recovers.",
  },
  {
    id: "gate-4",
    title: "Streaming",
    endsOnDay: 25,
    optional: true,
    preworkTitle: "Optional phase",
    prework: ["Skip this gate if streaming is cut; the batch lakehouse plus CI/CD is the core."],
    questions: [
      { required: false, text: "What is a micro-batch, and what does a checkpoint store? What happens if it is deleted?" },
      { required: false, text: "What does a watermark do, and what happens to late events?" },
      { required: false, text: "What must the source and the sink support for exactly-once results?" },
    ],
    proof: "A small stream that survives a restart without duplicating rows.",
  },
  {
    id: "gate-5",
    title: "CI/CD",
    endsOnDay: 32,
    preworkTitle: "Pre-work Gate 5 (before Day 26)",
    prework: [
      "No DataCamp course on GitHub Actions or CI/CD for data pipelines was confirmed. Search the DataCamp catalog for GitHub Actions or CI/CD and take one if it exists.",
      "Otherwise use GitHub's Actions documentation and the Databricks Asset Bundles documentation.",
      "Optional outside DataCamp: Databricks' instructor-led DevOps Essentials for Data Engineering (covers unit testing PySpark with pytest and deploying Databricks assets). Check dates and cost first.",
    ],
    questions: [
      { required: true, text: "Describe a workflow: trigger, jobs, steps. When do jobs run in parallel, and how do they pass files to each other?" },
      { required: true, text: "OIDC vs a stored service-principal secret: what is the trust relationship, and what is the security gain?" },
      { required: false, text: "What stands between a merge and production (branch protection, tests, environment approval)?" },
      { required: false, text: "What exactly is tested at the CI stage vs the CD stage?" },
      { required: false, text: "A bad deploy reached dev. How do I roll it back?" },
      { required: false, text: "What is infrastructure drift, and how do I detect it?" },
    ],
    proof: "A PR with a failing test cannot merge, a merge to main deploys to dev automatically, and prod waits for approval.",
  },
  {
    id: "gate-final",
    title: "Final gate",
    endsOnDay: 37,
    preworkTitle: "Day 37 review",
    prework: ["Days 38–40 are for polish and rest; pass this gate and building is done."],
    questions: [
      { required: false, text: "Explain the whole architecture in 5 minutes (record it and listen back)." },
      { required: false, text: "Name three failure modes and how the pipeline handles each." },
      { required: false, text: "Give a rough monthly cost for running it and say where to cut it." },
    ],
    proof: "I can explain the architecture, failure modes, and costs in an interview-ready walkthrough.",
  },
]

export const burnoutRules = [
  "Floor and ceiling: minimum 90 minutes on any day (keeps the streak alive on bad days); hard cap of about 5 hours (prevents the crash after a great day).",
  "One evening deep-work block plus a fixed wake time. A consistent wake time matters more than total hours.",
  "Rest days on 7, 14, 21, 28, 35, with no screens-for-learning. Days 10, 20, 30 are lighter consolidation days.",
  "45-minute rule: if stuck for 45 minutes, write down exactly what is failing, then google it or move on.",
  "Shutdown ritual: end each day by writing tomorrow's first step in one line.",
  "Azure cost safety: budget alerts, and stop or delete clusters at the end of every session.",
]

export const interestRules = [
  "Choice inside each phase: each phase has 2 required outcomes; the order and route are my choice.",
  "Wildcard slot: about 20% of time for anything I am curious about, as long as it does not replace required outcomes.",
  "Visible win every 3–4 days: a screenshot of a green pipeline, a faster Spark job, a working deploy. Keep a wins list.",
  "Swap rule: once per phase, I may swap a draining topic with a later one.",
]

export const dailyLearningLoop =
  "Explain it, picture a concrete scenario, write one keyword note, apply it in the project."

export const risks = [
  {
    title: "Azure credits may expire before day 40.",
    text: "Free-account credits have historically been time-limited, so check current terms. Do heavy Spark practice on Databricks free or community tiers or locally; reserve Azure for storage, identity, orchestration, and deployment.",
  },
  {
    title: "Scope creep.",
    text: "Typhoons, ML, and streaming are optional. The core is the batch lakehouse plus CI/CD.",
  },
  {
    title: "Idle clusters cost money.",
    text: "Stop or delete compute at the end of every session.",
  },
  {
    title: "Setup pain.",
    text: "Googling complicated setups is expected, not failure. Use the 45-minute rule.",
  },
]

export const checkpoints = [
  { day: 15, text: "Can I explain a shuffle and fix a skewed join in my own pipeline?" },
  { day: 25, text: "Does the pipeline run on a schedule in Azure without me touching it?" },
  { day: 32, text: "Does a merge to main deploy everything, with tests gating it?" },
  { day: 40, text: "Can I walk an interviewer through the architecture, failure modes, and cost?" },
]
