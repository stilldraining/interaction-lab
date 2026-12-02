import { DeployDemo } from "./_components/deploy-demo"
import { WheelDemo } from "./_components/wheel-demo"

export const metadata = { title: "Skecher UI · Lab · Interaction Lab" }

// Libraries thread experiment: two Skecher UI components (CoDesign-Spa27),
// lab only because the repo states no licence. Findings in docs/libraries/skecher-ui.md.
export default function Page() {
  return (
    <main className="flex min-h-dvh flex-col items-center gap-16 bg-background px-6 py-16">
      <section className="flex w-full flex-col items-center gap-8">
        <header className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-sm font-medium">Deployment process</h1>
          <p className="text-xs text-muted-foreground">Skecher UI by CoDesign-Spa27 · Atlas study 4 (stoicdesignn)</p>
        </header>
        <DeployDemo />
      </section>

      <section className="flex w-full flex-col items-center gap-4">
        <header className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-sm font-medium">3D wheel carousel</h1>
          <p className="text-xs text-muted-foreground">Skecher UI by CoDesign-Spa27 · drag with inertia, depth blur</p>
        </header>
        <WheelDemo />
      </section>
    </main>
  )
}
