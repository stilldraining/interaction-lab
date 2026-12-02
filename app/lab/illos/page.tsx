import { IllosMonitoring } from "@/components/illos/monitoring"
import { IllosVectorSearch } from "@/components/illos/vector-search"

export const metadata = { title: "illos · Lab · Interaction Lab" }

// Libraries thread experiment: two free illos.dev illustrations by Naved Alam,
// each shown stock (its own palette, following the OS colour scheme) and in our
// palette (the --lab-illos-* tokens in globals.css, which follow the site's
// .dark class; press "d" to toggle). Findings in docs/libraries/illos.md.

// Map illos' public variables onto our tokens.
const ours =
  "[--illos-ground:var(--lab-illos-ground)] [--illos-ink:var(--lab-illos-ink)] [--illos-line:var(--lab-illos-line)] " +
  "[--illos-accent:var(--lab-illos-accent)] [--illos-accent-dim:var(--lab-illos-accent-dim)] [--illos-alert:var(--lab-illos-alert)] " +
  "[--illos-mark:var(--lab-illos-accent)] [--illos-spark:var(--lab-illos-spark)] " +
  "[--illos-ramp-1:var(--lab-illos-ramp-1)] [--illos-ramp-2:var(--lab-illos-ramp-2)] [--illos-ramp-3:var(--lab-illos-ramp-3)] [--illos-ramp-4:var(--lab-illos-ramp-4)]"

const frame = "w-full overflow-clip rounded-2xl border border-border [&_svg]:h-auto [&_svg]:w-full"

function Pair({ title, note, children }: { title: string; note: string; children: (themed: boolean) => React.ReactNode }) {
  return (
    <section className="flex w-full max-w-5xl flex-col gap-3">
      <header className="flex flex-col gap-0.5">
        <h2 className="text-sm font-medium">{title}</h2>
        <p className="text-xs text-muted-foreground">{note}</p>
      </header>
      <div className="grid gap-4 md:grid-cols-2">
        <figure className="flex flex-col gap-2">
          {children(false)}
          <figcaption className="font-mono text-xs text-muted-foreground">stock · follows the OS colour scheme</figcaption>
        </figure>
        <figure className="flex flex-col gap-2">
          {children(true)}
          <figcaption className="font-mono text-xs text-muted-foreground">our palette · follows the site theme (press d)</figcaption>
        </figure>
      </div>
    </section>
  )
}

export default function Page() {
  return (
    <main className="flex min-h-dvh flex-col items-center gap-12 bg-background px-6 py-16">
      <header className="flex max-w-160 flex-col items-center gap-1 text-center">
        <h1 className="text-sm font-medium">illos.dev, free tier</h1>
        <p className="text-xs text-muted-foreground">
          Illustrations by Naved Alam · each plays once when half in view, loops while hovered
        </p>
      </header>
      <Pair title="Monitoring (HUD)" note="A sweep checks every service, and the one in trouble raises an alert.">
        {(themed) => <IllosMonitoring className={`${frame} ${themed ? ours : ""}`} />}
      </Pair>
      <Pair title="Vector search (Shader)" note="A query lands among your vectors, and the nearest cluster lights up. WebGL.">
        {(themed) => <IllosVectorSearch className={`${frame} ${themed ? ours : ""}`} />}
      </Pair>
    </main>
  )
}
