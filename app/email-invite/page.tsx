import { EmailInvite } from "@/components/email-invite/email-invite"

export default function Page() {
  return (
    <main className="flex min-h-svh items-center justify-center bg-invite-stage p-4">
      <EmailInvite />
    </main>
  )
}
