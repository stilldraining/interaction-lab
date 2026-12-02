import { ConfettiButton } from "./_components/confetti-button"
import { NetworkCard } from "./_components/network-card"
import { ParticlesShell } from "./_components/particles-shell"

export const metadata = { title: "tsParticles · Lab · Interaction Lab" }

// Libraries thread experiment: tsParticles (Matteo Bruni and contributors),
// a canvas 2D particle engine with presets. Findings in docs/libraries/tsparticles.md.
export default function Page() {
  return (
    <ParticlesShell>
      <main className="flex min-h-dvh flex-col items-center gap-12 bg-background px-6 py-16">
        <section className="flex w-full flex-col items-center gap-4">
          <header className="flex flex-col items-center gap-1 text-center">
            <h1 className="text-sm font-medium">
              Network background (@tsparticles/slim)
            </h1>
            <p className="text-xs text-muted-foreground">
              Links, repulse on hover, push on click
            </p>
          </header>
          <NetworkCard />
        </section>
        <section className="flex flex-col items-center gap-4">
          <header className="flex flex-col items-center gap-1 text-center">
            <h1 className="text-sm font-medium">
              Confetti (@tsparticles/confetti)
            </h1>
            <p className="text-xs text-muted-foreground">
              A burst from the button, in our palette
            </p>
          </header>
          <ConfettiButton />
        </section>
      </main>
    </ParticlesShell>
  )
}
