import Link from 'next/link'
import { redirect } from 'next/navigation'
import { Suspense } from 'react'
import { Container } from '@/app/components/Container'
import { signOutFromCrm } from './actions'
import { createCrmServerClient } from '@/lib/supabase/server'

export const metadata = {
  title: 'CRM overview | Farm Lift International',
  robots: { index: false, follow: false },
}

export default function CrmOverviewPage() {
  return <Suspense fallback={<CrmFallback />}><CrmOverviewContent /></Suspense>
}

function CrmFallback() {
  return <Container><section className="py-10"><p className="text-sm text-textmuted">Loading CRM…</p></section></Container>
}

async function CrmOverviewContent() {
  const supabase = await createCrmServerClient()
  if (!supabase) {
    return <Container><section className="mx-auto my-16 max-w-3xl rounded-2xl border border-border bg-white p-8"><p className="eyebrow text-golddark">CRM setup</p><h1 className="mt-3 text-3xl font-semibold text-forest">Connect the approved Supabase project</h1><p className="mt-4 leading-relaxed text-textmuted">No database connection is configured, so this page does not display sample records or invented metrics. The CRM remains inaccessible until its approved Supabase project is connected and the CRM migration has been reviewed and applied.</p><Link className="mt-6 inline-flex min-h-11 items-center rounded-md bg-forest px-5 font-semibold text-white" href="/crm/login">Staff sign in</Link></section></Container>
  }

  const { data: claims } = await supabase.auth.getClaims()
  const userId = claims?.claims?.sub
  if (!userId) redirect('/crm/login')

  const { data: profile, error: profileError } = await supabase
    .from('crm_profiles')
    .select('display_name, role, active')
    .eq('user_id', userId)
    .maybeSingle()

  if (profileError || !profile?.active) redirect('/crm/login?error=invalid')

  const metricQueries = [
    ['Total leads', supabase.from('crm_leads').select('*', { count: 'exact', head: true }).is('archived_at', null)],
    ['New enquiries', supabase.from('crm_leads').select('*', { count: 'exact', head: true }).in('status', ['new', 'unreviewed']).is('archived_at', null)],
    ['Qualified leads', supabase.from('crm_leads').select('*', { count: 'exact', head: true }).eq('status', 'qualified').is('archived_at', null)],
    ['Converted leads', supabase.from('crm_leads').select('*', { count: 'exact', head: true }).eq('status', 'converted').is('archived_at', null)],
    ['Pending applications', supabase.from('crm_applications').select('*', { count: 'exact', head: true }).in('status', ['submitted', 'under_review', 'pending_documentation']).is('archived_at', null)],
    ['Approved applications', supabase.from('crm_applications').select('*', { count: 'exact', head: true }).eq('status', 'approved').is('archived_at', null)],
    ['Active partnerships', supabase.from('crm_partnerships').select('*', { count: 'exact', head: true }).eq('status', 'active').is('archived_at', null)],
    ['Outstanding follow-ups', supabase.from('crm_followups').select('*', { count: 'exact', head: true }).in('status', ['open', 'overdue'])],
    ['WhatsApp received', supabase.from('crm_messages').select('*', { count: 'exact', head: true }).eq('direction', 'inbound')],
    ['WhatsApp sent', supabase.from('crm_messages').select('*', { count: 'exact', head: true }).eq('direction', 'outbound')],
  ] as const
  const counts = await Promise.all(metricQueries.map(async ([label, query]) => {
    const { count, error } = await query
    return { label, count, error: Boolean(error) }
  }))

  const failed = counts.some((item) => item.error)

  return (
    <Container>
      <section className="py-10 sm:py-14">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="eyebrow text-golddark">Staff workspace</p>
            <h1 className="mt-2 text-3xl font-semibold text-forest sm:text-4xl">CRM overview</h1>
            <p className="mt-3 text-textmuted">Signed in as {profile.display_name} · {profile.role.replaceAll('_', ' ')}</p>
          </div>
          <form action={signOutFromCrm}><button className="min-h-11 rounded-md border border-border px-4 font-medium text-forest hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest">Sign out</button></form>
        </div>
        {failed ? <p role="alert" className="mt-7 rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-900">Some CRM counts could not be loaded. No substitute or sample values are shown.</p> : null}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {counts.map((item) => <article key={item.label} className="rounded-xl border border-border bg-white p-5 shadow-sm"><h2 className="text-sm font-medium text-textmuted">{item.label}</h2><p className="mt-2 text-3xl font-semibold text-forest">{item.error ? '—' : item.count ?? 0}</p><p className="mt-2 text-xs text-textmuted">{item.error ? 'Count unavailable' : 'Current database records'}</p></article>)}
        </div>
        <div className="mt-8 rounded-xl border border-border bg-cream/40 p-5 sm:p-6">
          <h2 className="text-lg font-semibold text-forest">Modules</h2>
          <p className="mt-2 leading-relaxed text-textmuted">The overview uses Supabase staff authentication and row-level security. Available staff modules: <a className="font-semibold text-forest underline underline-offset-2" href="/crm/leads">Leads</a>, <a className="font-semibold text-forest underline underline-offset-2" href="/crm/contacts">Contacts</a>, <a className="font-semibold text-forest underline underline-offset-2" href="/crm/applications">Applications</a>, <a className="font-semibold text-forest underline underline-offset-2" href="/crm/programs">Programs</a>, <a className="font-semibold text-forest underline underline-offset-2" href="/crm/partnerships">Partnerships</a>, <a className="font-semibold text-forest underline underline-offset-2" href="/crm/inbox">WhatsApp Inbox</a>, <a className="font-semibold text-forest underline underline-offset-2" href="/crm/followups">Follow-ups</a>, and <a className="font-semibold text-forest underline underline-offset-2" href="/crm/tasks">Tasks</a>. WhatsApp sending requires configured Meta credentials; applicant intake, automation and reports are not represented as operational.</p>
        </div>
      </section>
    </Container>
  )
}
