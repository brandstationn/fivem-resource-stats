import { useEffect, useState } from "react"
import { ArrowUpRightIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { fmt, getJson, shardKey, type Shard } from "@/lib/data"

const SITE = "https://www.shattered.se/?utm_source=resourcestats&utm_medium=homepage"
const DISCORD = "https://discord.gg/5sy72ZBrsy"

const scripts = [
  {
    name: "shattered_casino",
    title: "Casino",
    text: "Slots, roulette, blackjack, baccarat, the lucky wheel and horse racing.",
    image: "shattered/casino.webp",
    repo: "https://github.com/shatteredroleplay/casino",
  },
  {
    name: "shattered_flight",
    title: "Flight",
    text: "More realistic controls for planes and helicopters.",
    image: "shattered/flight.webp",
    repo: "https://github.com/shatteredroleplay/shattered_flight",
  },
  {
    name: "shattered_pause",
    title: "Pause Menu",
    text: "A cleaner pause menu with map, character and settings tabs.",
    image: "shattered/pause.webp",
    repo: "https://github.com/shatteredroleplay/shattered_pause",
  },
]

const frameworks = [
  { file: "esx", name: "ESX" },
  { file: "qbcore", name: "QBCore" },
  { file: "qbox", name: "Qbox" },
  { file: "ox", name: "Ox" },
  { file: "nd", name: "ND Core" },
]

/** Live server counts for each script, from the same shard the resource pages read. */
function useServerCounts() {
  const [counts, setCounts] = useState<Record<string, number>>({})
  useEffect(() => {
    let live = true
    getJson<Shard>(`api/r/${shardKey("shattered")}.json`)
      .then((s) => live && s && setCounts(Object.fromEntries(scripts.map(({ name }) => [name, s.r[name]?.[0] ?? 0]))))
      .catch(() => {})
    return () => {
      live = false
    }
  }, [])
  return counts
}

export function ShatteredSpotlight() {
  const counts = useServerCounts()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const next = () => setIndex((i) => (i + 1) % scripts.length)

  return (
    <section
      aria-label="Shattered"
      className="flex flex-col gap-8 border-y py-8 md:flex-row md:items-stretch md:gap-12"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Left: brand, the three scripts (synced with the slider), frameworks */}
      <div className="flex min-w-0 flex-1 flex-col gap-6">
        <div className="flex items-center justify-between gap-4">
          <a href={SITE} target="_blank" rel="noopener" className="group flex items-center gap-3">
            <img src="shattered/logo.png" alt="" width={40} height={40} className="size-10 shrink-0" />
            <div>
              <p className="font-semibold tracking-tight">
                Shattered
                <ArrowUpRightIcon className="ml-1 inline size-3.5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
              </p>
              <p className="text-sm text-muted-foreground">FiveM scripts for every framework. These three are free.</p>
            </div>
          </a>
          <a href={DISCORD} target="_blank" rel="noopener" className="hidden shrink-0 text-sm text-muted-foreground transition-colors hover:text-foreground sm:block">
            Discord
          </a>
        </div>

        <ol className="flex flex-col">
          {scripts.map(({ name, title, text }, i) => {
            const active = i === index
            return (
              <li key={name} className="relative border-t">
                <button type="button" onClick={() => setIndex(i)} aria-current={active} className="group flex w-full items-baseline gap-4 py-3 text-left">
                  <span className={cn("w-5 shrink-0 text-xs tabular-nums transition-colors", active ? "text-foreground" : "text-muted-foreground/60")}>0{i + 1}</span>
                  <span className="min-w-0 flex-1">
                    <span className={cn("block font-medium transition-colors", active ? "text-foreground" : "text-muted-foreground group-hover:text-foreground")}>{title}</span>
                    <span
                      className={cn(
                        "grid text-sm text-muted-foreground transition-[grid-template-rows,opacity] duration-500",
                        active ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                      )}
                    >
                      <span className="overflow-hidden">
                        <span className="block pt-1">{text}</span>
                      </span>
                    </span>
                  </span>
                  <span className="shrink-0 text-sm text-muted-foreground tabular-nums">{name in counts ? `${fmt(counts[name])} servers` : ""}</span>
                </button>
                {active && (
                  <span
                    key={index}
                    aria-hidden
                    onAnimationEnd={next}
                    className="absolute inset-x-0 -top-px h-px origin-left bg-foreground motion-reduce:hidden"
                    style={{ animation: "slide-progress 5s linear forwards", animationPlayState: paused ? "paused" : "running" }}
                  />
                )}
              </li>
            )
          })}
        </ol>

        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="text-xs text-muted-foreground">Works with</span>
          <div className="flex flex-wrap items-center gap-3">
            {frameworks.map(({ file, name }) => (
              <span key={file} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <img src={`shattered/fw/${file}.png`} alt="" width={16} height={16} className="size-4 rounded-sm" />
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Right: cover slider */}
      <div className="w-full md:w-96 md:self-center">
        <div className="relative aspect-video overflow-hidden rounded-xl border bg-muted">
          <div className="flex h-full transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)]" style={{ transform: `translateX(-${index * 100}%)` }}>
            {scripts.map(({ name, title, image, repo }, i) => (
              <a
                key={name}
                href={repo}
                target="_blank"
                rel="noopener"
                tabIndex={i === index ? 0 : -1}
                aria-hidden={i !== index}
                className="relative block h-full w-full shrink-0"
              >
                <img src={image} alt={`Shattered ${title}`} loading="lazy" className="size-full object-cover" />
                <span className="absolute top-3 right-3 rounded-md bg-white px-2 py-0.5 text-xs font-bold tracking-wide text-black shadow-sm">FREE</span>
                <span className="absolute right-3 bottom-3 rounded-md bg-black/60 px-2 py-0.5 text-xs text-white backdrop-blur-sm">Download on GitHub</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
