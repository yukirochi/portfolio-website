import { useState } from "react"
import {
  START_DATE,
  LAST_UPDATED,
  burnoutRules,
  checkpoints,
  dailyLearningLoop,
  days,
  flagshipProject,
  gateInstructions,
  gates,
  interestRules,
  phases,
  roadmapOverview,
  risks,
} from "@/data/roadmap"

const STORAGE_KEY = "portfolio-roadmap-progress"

type Progress = {
  completedDays: number[]
  completedGates: string[]
}

const habitCards: { title: string; items: string[] }[] = [
  { title: "Anti-burnout rules", items: burnoutRules },
  { title: "Staying interested", items: interestRules },
]

const emptyProgress: Progress = { completedDays: [], completedGates: [] }

function isProgress(value: unknown): value is Progress {
  if (!value || typeof value !== "object") return false
  const candidate = value as Record<string, unknown>
  return (
    Array.isArray(candidate.completedDays) &&
    candidate.completedDays.every(
      (day) => Number.isInteger(day) && day >= 1 && day <= 40,
    ) &&
    Array.isArray(candidate.completedGates) &&
    candidate.completedGates.every((gate) => typeof gate === "string")
  )
}

function loadProgress(): { progress: Progress; error: boolean } {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) return { progress: emptyProgress, error: false }
    const parsed: unknown = JSON.parse(stored)
    if (!isProgress(parsed)) throw new Error("Saved roadmap progress is invalid.")
    return { progress: parsed, error: false }
  } catch (error) {
    console.error("Could not load roadmap progress from this browser.", error)
    return { progress: emptyProgress, error: true }
  }
}

function dateForDay(day: number) {
  if (!START_DATE) return null
  const date = new Date(`${START_DATE}T00:00:00`)
  date.setDate(date.getDate() + day - 1)
  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
  }).format(date)
}

function RoadmapPage() {
  const [loaded] = useState(loadProgress)
  const [progress, setProgress] = useState(loaded.progress)
  const [storageMessage, setStorageMessage] = useState(
    loaded.error
      ? "Saved progress could not be read. Your changes will remain only for this visit."
      : "",
  )
  const [openGate, setOpenGate] = useState<string | null>("gate-1")

  function saveProgress(next: Progress) {
    setProgress(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      setStorageMessage("")
    } catch (error) {
      console.error("Could not save roadmap progress to this browser.", error)
      setStorageMessage(
        "Progress is updated for this visit, but this browser could not save it.",
      )
    }
  }

  function toggleDay(day: number) {
    const completedDays = progress.completedDays.includes(day)
      ? progress.completedDays.filter((item) => item !== day)
      : [...progress.completedDays, day].sort((a, b) => a - b)
    saveProgress({ ...progress, completedDays })
  }

  function toggleGate(gateId: string) {
    const gateIndex = gates.findIndex((gate) => gate.id === gateId)
    const isComplete = progress.completedGates.includes(gateId)
    const completedGates = isComplete
      ? progress.completedGates.filter(
          (item) => !gates.slice(gateIndex).some((gate) => gate.id === item),
        )
      : [...progress.completedGates, gateId]
    saveProgress({ ...progress, completedGates })
  }

  function resetProgress() {
    if (!window.confirm("Reset all roadmap day and gate progress?")) return
    const next = emptyProgress
    setProgress(next)
    try {
      window.localStorage.removeItem(STORAGE_KEY)
      setStorageMessage("")
    } catch (error) {
      console.error("Could not reset saved roadmap progress.", error)
      setStorageMessage(
        "Progress is reset for this visit, but this browser could not clear its saved copy.",
      )
    }
  }

  return (
    <article className="mx-auto w-full max-w-6xl space-y-12">
      <header className="space-y-6">
        <div className="space-y-3">
          <p className="text-sm font-semibold tracking-wide text-zinc-500 dark:text-zinc-400">
            Learning in public
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl md:text-5xl">
            {roadmapOverview.title}
          </h1>
          <p className="max-w-3xl text-lg leading-8 text-zinc-600 dark:text-zinc-300">
            {roadmapOverview.subtitle}
          </p>
        </div>
        <ul aria-label="Roadmap topics" className="flex flex-wrap gap-2">
          {roadmapOverview.tags.map((tag) => (
            <li
              className="rounded-full border border-zinc-200 bg-white/70 px-3 py-1 text-sm font-medium text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900/70 dark:text-zinc-300"
              key={tag}
            >
              {tag}
            </li>
          ))}
        </ul>

        <section
          aria-label="Roadmap progress"
          className="rounded-2xl border border-zinc-200 bg-white/75 p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950/75"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-semibold text-zinc-900 dark:text-zinc-100">
                {progress.completedDays.length} / 40 days complete
              </p>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                {progress.completedGates.length} / {gates.length} gates manually marked complete
              </p>
            </div>
            <button
              className="rounded-lg border border-zinc-300 px-3 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
              onClick={resetProgress}
              type="button"
            >
              Reset progress
            </button>
          </div>
          <progress
            aria-label={`${progress.completedDays.length} of 40 days complete`}
            className="mt-4 h-3 w-full accent-zinc-800 dark:accent-zinc-200"
            max={40}
            value={progress.completedDays.length}
          />
          {storageMessage && (
            <p className="mt-3 text-sm text-amber-800 dark:text-amber-300" role="status">
              {storageMessage}
            </p>
          )}
        </section>
      </header>

      <section aria-labelledby="overview-heading" className="space-y-5">
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100" id="overview-heading">
          The plan
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {roadmapOverview.stats.map((stat) => (
            <div
              className="rounded-xl border border-zinc-200 bg-white/75 p-4 text-center text-base font-semibold text-zinc-800 shadow-sm dark:border-zinc-800 dark:bg-zinc-950/75 dark:text-zinc-200"
              key={stat}
            >
              {stat}
            </div>
          ))}
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {[
            ["Why this plan", roadmapOverview.premise],
            ["Starting point", roadmapOverview.startingPoint],
            ["Day 40 target", roadmapOverview.target],
            ["Strategy", roadmapOverview.strategy],
          ].map(([title, text]) => (
            <section
              className="rounded-xl border border-zinc-200 bg-white/75 p-5 dark:border-zinc-800 dark:bg-zinc-950/75"
              key={title}
            >
              <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">{title}</h3>
              <p className="mt-2 leading-7 text-zinc-600 dark:text-zinc-400">{text}</p>
            </section>
          ))}
        </div>
      </section>

      <section aria-labelledby="gate-method-heading" className="space-y-5">
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100" id="gate-method-heading">
          How the gates work
        </h2>
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {gateInstructions.map((instruction, index) => (
            <li
              className="flex gap-3 rounded-xl border border-zinc-200 bg-white/75 p-4 leading-7 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950/75 dark:text-zinc-300"
              key={instruction}
            >
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-sm font-semibold text-zinc-800 dark:bg-zinc-800 dark:text-zinc-100">
                {index + 1}
              </span>
              <span>{instruction}</span>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="timeline-heading" className="space-y-6">
        <div>
          <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100" id="timeline-heading">
            40-day timeline
          </h2>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">
            Rest and consolidation days are labeled as well as visually distinct.
          </p>
        </div>
        {phases.map((phase) => {
          const phaseDays = days.filter((day) => day.phaseId === phase.id)
          return (
            <section
              aria-labelledby={`${phase.id}-heading`}
              className="scroll-mt-24 space-y-4"
              id={phase.id}
              key={phase.id}
            >
              <div className="rounded-xl border border-zinc-200 bg-white/75 p-5 dark:border-zinc-800 dark:bg-zinc-950/75">
                <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                  Days {phase.start}–{phase.end}
                </p>
                <h3 className="mt-1 text-xl font-semibold text-zinc-900 dark:text-zinc-100" id={`${phase.id}-heading`}>
                  {phase.name}
                </h3>
                <p className="mt-2 leading-7 text-zinc-600 dark:text-zinc-400">{phase.focus}</p>
                <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-300">
                  <span className="font-semibold">Build:</span> {phase.build}
                </p>
              </div>
              <ol className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {phaseDays.map((day) => {
                  const typeLabel =
                    day.type === "rest"
                      ? "Rest day"
                      : day.type === "consolidation"
                        ? "Consolidation"
                        : "Work day"
                  return (
                    <li
                      className={`min-w-0 rounded-xl border p-4 ${
                        day.type === "rest"
                          ? "border-sky-200 bg-sky-50/90 dark:border-sky-900 dark:bg-sky-950/40"
                          : day.type === "consolidation"
                            ? "border-amber-200 bg-amber-50/90 dark:border-amber-900 dark:bg-amber-950/40"
                            : "border-zinc-200 bg-white/75 dark:border-zinc-800 dark:bg-zinc-950/75"
                      }`}
                      key={day.day}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-semibold text-zinc-900 dark:text-zinc-100">
                            Day {day.day}
                            {dateForDay(day.day) && (
                              <span className="ml-2 text-sm font-normal text-zinc-500 dark:text-zinc-400">
                                {dateForDay(day.day)}
                              </span>
                            )}
                          </p>
                          <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-zinc-600 dark:text-zinc-400">
                            {typeLabel}
                          </p>
                        </div>
                        <input
                          aria-label={`Mark day ${day.day} complete`}
                          checked={progress.completedDays.includes(day.day)}
                          className="mt-1 size-4 shrink-0 accent-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500 dark:accent-zinc-200"
                          onChange={() => toggleDay(day.day)}
                          type="checkbox"
                        />
                      </div>
                      <p className="mt-3 text-sm leading-6 text-zinc-700 dark:text-zinc-300">{day.summary}</p>
                    </li>
                  )
                })}
              </ol>
            </section>
          )
        })}
        <p className="rounded-xl border border-zinc-200 bg-zinc-50/80 p-4 text-sm leading-6 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300">
          <span className="font-semibold">Scope rule:</span> if I am behind schedule on day 25, I cut streaming, never CI/CD. CI/CD starts as a skeleton on day 1 and gets its deep dive in days 26–32, so every phase deploys through the pipeline. Spark comes before orchestration because it is the hardest concept and needs the freshest days.
        </p>
      </section>

      <section aria-labelledby="project-heading" className="space-y-5">
        <div>
          <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100" id="project-heading">
            Flagship project
          </h2>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">
            <span className="font-semibold text-zinc-900 dark:text-zinc-100">{flagshipProject.name}</span>
            <span className="ml-2 rounded-full border border-amber-300 px-2.5 py-1 text-xs font-semibold text-amber-800 dark:border-amber-800 dark:text-amber-300">
              {flagshipProject.statusLabel}
            </span>
          </p>
        </div>
        <div className="space-y-5 rounded-2xl border border-zinc-200 bg-white/75 p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950/75 sm:p-6">
          <div>
            <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">Gold-layer question</h3>
            <p className="mt-2 leading-7 text-zinc-600 dark:text-zinc-400">{flagshipProject.goldQuestion}</p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">Data sources</h3>
              <ul className="mt-2 list-inside list-disc space-y-2 leading-6 text-zinc-600 dark:text-zinc-400">
                {flagshipProject.sources.map((source) => <li key={source}>{source}</li>)}
              </ul>
            </div>
            <div className="space-y-4">
              <p className="leading-7 text-zinc-600 dark:text-zinc-400">{flagshipProject.volume}</p>
              <p className="leading-7 text-zinc-600 dark:text-zinc-400">
                <span className="font-semibold text-zinc-900 dark:text-zinc-100">Why this project:</span>{" "}
                {flagshipProject.criteria}
              </p>
            </div>
          </div>
          <div className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[42rem] border-collapse text-left text-sm">
                <caption className="sr-only">Philippine hazard lakehouse architecture</caption>
                <thead className="bg-zinc-100 text-zinc-800 dark:bg-zinc-900 dark:text-zinc-200">
                  <tr>
                    <th className="p-3 font-semibold" scope="col">Layer</th>
                    <th className="p-3 font-semibold" scope="col">What happens</th>
                    <th className="p-3 font-semibold" scope="col">Azure / tool</th>
                  </tr>
                </thead>
                <tbody>
                  {flagshipProject.architecture.map((row) => (
                    <tr className="border-t border-zinc-200 align-top dark:border-zinc-800" key={row.layer}>
                      <th className="p-3 font-medium text-zinc-900 dark:text-zinc-100" scope="row">{row.layer}</th>
                      <td className="p-3 leading-6 text-zinc-600 dark:text-zinc-400">{row.what}</td>
                      <td className="p-3 leading-6 text-zinc-600 dark:text-zinc-400">{row.tool}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <p className="leading-7 text-zinc-600 dark:text-zinc-400">
              <span className="font-semibold text-zinc-900 dark:text-zinc-100">Alternatives considered:</span>{" "}
              {flagshipProject.alternatives}
            </p>
            <p className="leading-7 text-zinc-600 dark:text-zinc-400">{flagshipProject.optionalMl}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="gates-heading" className="space-y-5">
        <div>
          <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100" id="gates-heading">
            Gates
          </h2>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">
            Required questions are labeled in text. Gates unlock in order; gate progress is only marked Passed when I check its proof.
          </p>
        </div>
        <div className="space-y-3">
          {gates.map((gate, index) => {
            const isPassed = progress.completedGates.includes(gate.id)
            const isUnlocked =
              index === 0 || progress.completedGates.includes(gates[index - 1].id)
            const status = isPassed ? "Passed" : isUnlocked ? "In progress" : "Locked"
            const expanded = openGate === gate.id
            return (
              <section
                className="scroll-mt-24 overflow-hidden rounded-xl border border-zinc-200 bg-white/75 dark:border-zinc-800 dark:bg-zinc-950/75"
                id={gate.id}
                key={gate.id}
              >
                <h3>
                  <button
                    aria-controls={`${gate.id}-content`}
                    aria-expanded={expanded}
                    className="flex w-full flex-wrap items-center justify-between gap-3 p-4 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-zinc-500 sm:p-5"
                    onClick={() => setOpenGate(expanded ? null : gate.id)}
                    type="button"
                  >
                    <span>
                      <span className="block font-semibold text-zinc-900 dark:text-zinc-100">{gate.title}</span>
                      <span className="mt-1 block text-sm text-zinc-500 dark:text-zinc-400">
                        Ends day {gate.endsOnDay}{gate.optional ? " · Optional" : ""}
                      </span>
                    </span>
                    <span className="flex items-center gap-2">
                      <span className="rounded-full border border-zinc-300 px-2.5 py-1 text-xs font-semibold text-zinc-700 dark:border-zinc-700 dark:text-zinc-300">
                        {status}
                      </span>
                      <span aria-hidden="true" className="text-lg text-zinc-500">{expanded ? "−" : "+"}</span>
                    </span>
                  </button>
                </h3>
                {expanded && (
                  <div className="space-y-5 border-t border-zinc-200 p-4 dark:border-zinc-800 sm:p-5" id={`${gate.id}-content`}>
                    <div>
                      <h4 className="font-semibold text-zinc-900 dark:text-zinc-100">{gate.preworkTitle}</h4>
                      <ul className="mt-2 list-inside list-disc space-y-2 leading-6 text-zinc-600 dark:text-zinc-400">
                        {gate.prework.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    </div>
                    {gate.questions.length > 0 && (
                      <div>
                        <h4 className="font-semibold text-zinc-900 dark:text-zinc-100">Questions</h4>
                        <ol className="mt-2 space-y-3">
                          {gate.questions.map((question, questionIndex) => (
                            <li className="rounded-lg bg-zinc-50 p-3 leading-6 text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300" key={question.text}>
                              <span className="mr-2 font-medium">{questionIndex + 1}.</span>
                              {question.text}
                              {question.required && (
                                <span className="ml-2 inline-flex rounded-full border border-zinc-300 px-2 py-0.5 align-middle text-xs font-semibold text-zinc-700 dark:border-zinc-700 dark:text-zinc-300">
                                  Required
                                </span>
                              )}
                            </li>
                          ))}
                        </ol>
                      </div>
                    )}
                    <div className="flex flex-wrap items-start gap-3 rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
                      <input
                        aria-label={`Mark ${gate.title} gate passed`}
                        checked={isPassed}
                        className="mt-1 size-4 accent-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500 dark:accent-zinc-200"
                        disabled={!isUnlocked}
                        onChange={() => toggleGate(gate.id)}
                        type="checkbox"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold text-zinc-900 dark:text-zinc-100">
                          {gate.optional ? "Mark this optional gate complete or skipped" : "Practical proof"}
                        </span>
                        <span className="mt-1 block leading-6 text-zinc-600 dark:text-zinc-400">{gate.proof}</span>
                        {!isUnlocked && (
                          <span className="mt-2 block text-sm text-zinc-500 dark:text-zinc-400">
                            Complete the previous gate to unlock this one.
                          </span>
                        )}
                      </span>
                    </div>
                  </div>
                )}
              </section>
            )
          })}
        </div>
      </section>

      <section aria-labelledby="habits-heading" className="space-y-5">
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100" id="habits-heading">
          Staying consistent and interested
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {habitCards.map(({ title, items }) => (
            <section className="rounded-xl border border-zinc-200 bg-white/75 p-5 dark:border-zinc-800 dark:bg-zinc-950/75" key={title}>
              <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">{title}</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-6 text-zinc-600 dark:text-zinc-400">
                {items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>
          ))}
        </div>
        <p className="rounded-xl border border-zinc-200 bg-white/75 p-4 leading-7 text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950/75 dark:text-zinc-400">
          <span className="font-semibold text-zinc-900 dark:text-zinc-100">Daily learning loop:</span>{" "}
          {dailyLearningLoop}
        </p>
      </section>

      <section aria-labelledby="risks-heading" className="space-y-5">
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100" id="risks-heading">
          Risks to plan around
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {risks.map((risk) => (
            <section className="rounded-xl border border-zinc-200 bg-white/75 p-5 dark:border-zinc-800 dark:bg-zinc-950/75" key={risk.title}>
              <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">{risk.title}</h3>
              <p className="mt-2 leading-7 text-zinc-600 dark:text-zinc-400">{risk.text}</p>
            </section>
          ))}
        </div>
      </section>

      <section aria-labelledby="checkpoints-heading" className="space-y-4">
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100" id="checkpoints-heading">
          Checkpoints
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {checkpoints.map((checkpoint) => (
            <li className="rounded-xl border border-zinc-200 bg-white/75 p-4 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950/75 dark:text-zinc-300" key={checkpoint.day}>
              <span className="font-semibold text-zinc-900 dark:text-zinc-100">Day {checkpoint.day}:</span>{" "}
              {checkpoint.text}
            </li>
          ))}
        </ul>
      </section>

      <footer className="border-t border-zinc-200 pt-5 text-sm text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
        Learning in public. Last updated: {LAST_UPDATED ?? "TODO: set last-updated date"}.
        {!START_DATE && <span className="ml-2">Start date: TODO: set START_DATE to show calendar dates.</span>}
      </footer>
    </article>
  )
}

export default RoadmapPage
