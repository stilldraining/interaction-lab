import { NoticeDemo } from "./_components/notice-demo"

export const metadata = { title: "affectUI · Lab · Interaction Lab" }

// Libraries thread experiment: affectUI's Notification Stack (the Atlas
// "dismiss or accept stack"). Findings in docs/libraries/affect-ui.md.
export default function Page() {
  return (
    <main className="flex min-h-dvh flex-col items-center gap-8 bg-background px-6 py-16">
      <header className="flex flex-col items-center gap-1 text-center">
        <h1 className="text-sm font-medium">Dismiss stack (affectUI Notification Stack)</h1>
        <p className="text-xs text-muted-foreground">
          Close the front card; the next moves up. From{" "}
          <a className="underline" href="https://www.affectui.com">affectUI</a> (MIT), installed with the shadcn CLI.
        </p>
      </header>
      <NoticeDemo />
    </main>
  )
}
