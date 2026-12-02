import { resolveLygia } from "./_lib/resolve-lygia"
import { SignalField } from "./_components/signal-field"
import { signalFieldSource } from "./_components/signal-field-shader"

export const metadata = { title: "lygia · Lab · Interaction Lab" }

// Libraries thread experiment: lygia shader functions (Patricio Gonzalez Vivo,
// Prosperity Public License 3.0.0: lab and non-commercial use only).
// Findings in docs/libraries/lygia.md.
export default async function Page() {
  const { code, files } = await resolveLygia(signalFieldSource)
  return (
    <main className="flex min-h-dvh flex-col items-center gap-8 bg-background px-6 py-16">
      <header className="flex flex-col items-center gap-1 text-center">
        <h1 className="text-sm font-medium">Generative field (lygia on Paper&apos;s ShaderMount)</h1>
        <p className="text-xs text-muted-foreground">
          fbm, voronoi, palette and Bayer dither from{" "}
          <a className="underline" href="https://lygia.xyz">
            lygia
          </a>{" "}
          by Patricio Gonzalez Vivo · Prosperity Public License 3.0.0, lab use only
        </p>
      </header>
      <SignalField fragmentShader={code} files={files} />
    </main>
  )
}
