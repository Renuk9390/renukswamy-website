import { ArrowUpRightIcon } from "../components/Icons"

// HuggingFace Spaces gives every Space two URLs: a page on
// huggingface.co for browsing, and a direct *.hf.space subdomain
// (owner + space name, lowercased, hyphen-joined) used for embedding.
// ?__theme=light forces Gradio's light theme so its background is white
// rather than dark -- without this, dark grey Gradio chrome shows as
// black side-bars on mobile where the iframe doesn't fill 100% width.
const SPACE_EMBED_URL =
  "https://renukswamy-explainable-patent-prior-art-search.hf.space?__theme=light"
// The direct app URL opens the tool full screen (no Hugging Face page around it).
const SPACE_FULLSCREEN_URL =
  "https://renukswamy-explainable-patent-prior-art-search.hf.space"

// Links shown under "How it was tested". Leave a URL empty to hide its
// button (paper and dataset are added on the release day).
const PAPER_URL = ""
const DATASET_URL = ""
const CODE_URL = "https://github.com/Renuk9390/patent-prior-art-explorer"

const features = [
  {
    tag: "CLAIM SEARCH",
    title: "Paste a claim, get prior art",
    description:
      "Searches 17,622 granted US patents in AI and machine learning (CPC G06N). Semantic search over every claim and abstract is combined with keyword search, so both meaning and exact terms count.",
  },
  {
    tag: "EVIDENCE",
    title: "See where it matched",
    description:
      "Each result shows which part of the patent matched — an independent claim, dependent claims or the abstract — with the closest clauses highlighted.",
  },
  {
    tag: "REAL CASES",
    title: "Check it against real citations",
    description:
      "Run real applications from 2022 onwards and see which of the patents their examiners and applicants cited the search finds, and whether each belongs to the applicant or to a competitor.",
  },
  {
    tag: "AI ANALYSIS",
    title: "On request, for one result",
    description:
      "An open LLM compares your claim with a chosen result and draws a Novelty Gap Graph: which claim elements the passage supports and which it does not.",
  },
]

const links = [
  { label: "Paper", href: PAPER_URL },
  { label: "Dataset", href: DATASET_URL },
  { label: "Code and method", href: CODE_URL },
].filter((l) => l.href)

export default function Demo() {
  return (
    <>
      <section className="border-b border-line">
        <div className="mx-auto max-w-4xl px-6 py-16 text-center md:py-20">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent sm:text-sm">
            Demo
          </p>
          <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            Patent Prior-Art Explorer
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate">
            Prior-art search over 17,622 granted US patents in AI and machine
            learning, built on my PhD research. Paste a claim, see which
            patents match and where, and check the search on real cases
            against what examiners actually cited.
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-light">
            A free research demo: it supports a searcher, but it is not a
            complete prior-art search and not legal advice.
          </p>
        </div>
      </section>

      <section id="try" className="mx-auto max-w-6xl px-6 py-10 md:py-14">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-ink sm:text-2xl">
              Use it right here
            </h2>
            <p className="mt-1 text-sm text-slate">
              The tool runs in the window below. Prefer more space, or on a
              phone? Open it full screen instead.
            </p>
          </div>
          <a
            href={SPACE_FULLSCREEN_URL}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-line px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink sm:self-auto"
          >
            Open full screen in a new tab
            <ArrowUpRightIcon className="h-4 w-4" />
          </a>
        </div>

        <div className="overflow-hidden rounded-2xl border border-line bg-paper shadow-sm">
          <iframe
            src={SPACE_EMBED_URL}
            title="Patent Prior-Art Explorer"
            className="h-[900px] w-full bg-white md:h-[860px]"
            loading="lazy"
            allow="clipboard-write"
          />
        </div>
        <p className="mt-4 text-center text-xs text-slate-light">
          Hosted on a free Hugging Face Space. If it has been idle, it needs
          a minute or two to start, and a search then takes a few seconds.
          If the window stays empty, use &quot;Open full screen&quot; above.
        </p>
      </section>

      <section className="border-y border-line bg-mist/40">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent sm:text-sm">
              What It Does
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Search, evidence, and a way to check it
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-line bg-paper p-7"
              >
                <p className="font-mono text-[11px] tracking-widest text-accent">
                  {feature.tag}
                </p>
                <h3 className="mt-3 font-display text-lg font-semibold text-ink">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-20">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent sm:text-sm">
          How It Was Tested
        </p>
        <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          Built on an open benchmark
        </h2>
        <p className="mt-5 text-base leading-7 text-slate">
          The search set-up was chosen on a benchmark of 3,643 real US
          applications, each with the patents its examiner and applicant
          cited. Every citation is labelled by who cited it and whether it
          belongs to the same applicant or a competitor. Keyword search and
          several embedding models, including two trained for patents, were
          compared with the standard measures of patent retrieval.
        </p>
        {links.length > 0 && (
          <div className="mt-7 flex flex-wrap gap-3">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink"
              >
                {link.label}
                <ArrowUpRightIcon className="h-4 w-4" />
              </a>
            ))}
          </div>
        )}
      </section>
    </>
  )
}
