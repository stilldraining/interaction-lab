import { HalogenTimer } from "@/components/halogen-timer/halogen-timer"

export default function Page() {
  return (
    <main className="flex min-h-svh items-center justify-center bg-linear-to-tr from-halogen-stage-a via-halogen-stage-b to-halogen-stage-c p-4">
      <HalogenTimer />
    </main>
  )
}
