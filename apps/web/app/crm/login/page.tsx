import { redirect } from 'next/navigation'
import { Suspense } from 'react'
import { Container } from '@/app/components/Container'
import { signInToCrm } from '../actions'
import { createCrmServerClient } from '@/lib/supabase/server'

type LoginPageProps = {
  searchParams: Promise<{ error?: string }>
}

export const metadata = {
  title: 'Staff sign in | Farm Lift International',
  robots: { index: false, follow: false },
}

export default function CrmLoginPage({ searchParams }: LoginPageProps) {
  return <Suspense fallback={<LoginFallback />}><CrmLoginContent searchParams={searchParams} /></Suspense>
}

function LoginFallback() {
  return <Container><section className="mx-auto my-16 max-w-md rounded-2xl border border-border bg-white p-6 shadow-sm"><p className="text-sm text-textmuted">Loading staff sign in…</p></section></Container>
}

async function CrmLoginContent({ searchParams }: LoginPageProps) {
  const { error } = await searchParams
  const supabase = await createCrmServerClient()

  if (supabase) {
    const { data } = await supabase.auth.getClaims()
    if (data?.claims?.sub) redirect('/crm')
  }

  return (
    <Container>
      <section className="mx-auto my-16 max-w-md rounded-2xl border border-border bg-white p-6 shadow-sm sm:my-24 sm:p-8">
        <p className="eyebrow text-golddark">Farm Lift International</p>
        <h1 className="mt-3 text-3xl font-semibold text-forest">Staff sign in</h1>
        <p className="mt-3 leading-relaxed text-textmuted">The CRM is for invited staff. Public account registration is disabled.</p>
        {error === 'setup' || !supabase ? (
          <div className="mt-6 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm leading-relaxed text-amber-950" role="status">
            CRM sign-in is not configured. Add the Supabase project URL and publishable key, then apply the reviewed CRM migration.
          </div>
        ) : error ? (
          <div className="mt-6 rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-900" role="alert">
            Sign-in failed. Check your credentials or ask a CRM administrator to confirm your staff access.
          </div>
        ) : null}
        <form action={signInToCrm} className="mt-7 space-y-5">
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-forest">Work email</label>
            <input id="email" name="email" type="email" autoComplete="username" required maxLength={254} className="min-h-11 w-full rounded-md border border-border px-3 text-base text-textdark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest" />
          </div>
          <div>
            <label htmlFor="password" className="mb-2 block text-sm font-medium text-forest">Password</label>
            <input id="password" name="password" type="password" autoComplete="current-password" required maxLength={1024} className="min-h-11 w-full rounded-md border border-border px-3 text-base text-textdark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest" />
          </div>
          <button type="submit" disabled={!supabase} className="inline-flex min-h-11 w-full items-center justify-center rounded-md bg-forest px-5 font-semibold text-white transition-colors hover:bg-[#10552a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60">Sign in</button>
        </form>
      </section>
    </Container>
  )
}
