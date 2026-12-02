import { AgentPanel } from "./_components/agent-panel"
import { CradleRadix } from "./_components/cradle-radix"
import { CradleUiSdk } from "./_components/cradle-ui-sdk"

export const metadata = { title: "UI SDK · Lab · Interaction Lab" }

// Libraries thread experiment: UI SDK (Vercel Labs) against Radix on the same
// physics switch. Idea from Chris Tate's Newton's cradle on ui-feed.dev; our own
// design and physics. Findings in docs/libraries/ui-sdk.md.
// Exception to the shadcn-first rule, approved for this route only.
export default function Page() {
  return (
    <main className="flex min-h-dvh flex-col items-center gap-12 bg-background px-6 py-16">
      <header className="flex max-w-160 flex-col items-center gap-1 text-center">
        <h1 className="text-sm font-medium">Cradle switch, twice</h1>
        <p className="text-xs text-muted-foreground">
          Drag an outer ball out and let go, or press the switch (Space works too). Same art and physics; left is UI SDK,
          right is Radix. Idea from Chris Tate&apos;s cradle on ui-feed.dev.
        </p>
      </header>
      <div className="flex flex-wrap justify-center gap-10">
        <section className="flex flex-col gap-2">
          <h2 className="font-mono text-xs text-muted-foreground">@ui-sdk/react/switch + controller</h2>
          <CradleUiSdk />
        </section>
        <section className="flex flex-col gap-2">
          <h2 className="font-mono text-xs text-muted-foreground">radix-ui Switch</h2>
          <CradleRadix />
        </section>
      </div>
      <AgentPanel />
    </main>
  )
}
