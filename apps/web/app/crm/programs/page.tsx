import { Suspense } from 'react'
import { redirect } from 'next/navigation'
import { Container } from '@/app/components/Container'
import { createCrmProgram } from '../actions'
import { createCrmServerClient } from '@/lib/supabase/server'

type ProgramsPageProps = { searchParams: Promise<{ created?: string; error?: string }> }
export const metadata = { title: 'Programs | Farm Lift International', robots: { index: false, follow: false } }

export default function CrmProgramsPage(props: ProgramsPageProps) {
  return <Suspense fallback={<Container><section className="py-10"><p className="text-sm text-textmuted">Loading programs…</p></section></Container>}><ProgramsContent searchParams={props.searchParams} /></Suspense>
}

async function ProgramsContent({ searchParams }: ProgramsPageProps) {
  const { created, error: notice } = await searchParams
  const supabase = await createCrmServerClient()
  if (!supabase) return <Container><section className="py-10"><h1 className="text-3xl font-semibold text-forest">CRM setup required</h1><p className="mt-3 text-textmuted">Connect the approved Supabase project before accessing program records.</p></section></Container>
  const { data: claims } = await supabase.auth.getClaims()
  const userId = claims?.claims?.sub
  if (!userId) redirect('/crm/login')
  const { data: profile } = await supabase.from('crm_profiles').select('active, role').eq('user_id', userId).maybeSingle()
  if (!profile?.active) redirect('/crm/login?error=invalid')
  const canManage = ['super_admin', 'administrator', 'crm_manager', 'program_manager'].includes(profile.role)
  const { data: programs, error } = await supabase.from('crm_programs').select('id, name, summary, country, status, starts_on, ends_on, created_at').order('created_at', { ascending: false }).limit(100)
  return <Container><section className="py-10 sm:py-14">
    <p className="eyebrow text-golddark">Staff workspace</p><h1 className="mt-2 text-3xl font-semibold text-forest sm:text-4xl">Agricultural programs</h1><p className="mt-3 max-w-3xl text-textmuted">Internal program records and their current planning status. A record does not imply that activities are operating in every listed location.</p>
    {created ? <p role="status" className="mt-6 rounded-lg border border-green-300 bg-green-50 p-4 text-sm text-green-950">Program record created.</p> : null}
    {notice ? <p role="alert" className="mt-6 rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-900">{notice === 'forbidden' ? 'Your staff role cannot create program records.' : notice === 'invalid' ? 'Check the dates and field lengths.' : 'The program could not be saved. Check database access and try again.'}</p> : null}
    {error ? <p role="alert" className="mt-6 rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-900">Program records could not be loaded. No sample records are shown.</p> : null}
    {canManage ? <details className="mt-7 rounded-xl border border-border bg-white p-5 shadow-sm"><summary className="cursor-pointer font-semibold text-forest">Add a program record</summary><form action={createCrmProgram} className="mt-5 grid gap-4 sm:grid-cols-2"><Field id="name" label="Program name" maxLength={180} required /><Field id="country" label="Country" maxLength={100} /><div className="sm:col-span-2"><label htmlFor="summary" className="mb-2 block text-sm font-medium text-forest">Summary</label><textarea id="summary" name="summary" rows={4} maxLength={3000} className="w-full rounded-md border border-border px-3 py-2 text-base" /></div><Field id="starts_on" label="Start date" type="date" /><Field id="ends_on" label="End date" type="date" /><button className="min-h-11 rounded-md bg-forest px-5 font-semibold text-white sm:col-span-2 sm:justify-self-start">Save program</button></form></details> : null}
    <div className="mt-7 grid gap-3">{(programs ?? []).map((program) => <article key={program.id} className="rounded-xl border border-border bg-white p-5 shadow-sm"><div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-lg font-semibold text-forest">{program.name}</h2><p className="mt-1 text-sm text-textmuted">{program.country || 'Country not recorded'}{program.starts_on || program.ends_on ? ` · ${program.starts_on ?? 'Date TBD'} to ${program.ends_on ?? 'Ongoing'}` : ''}</p></div><span className="rounded-full bg-cream px-3 py-1 text-xs font-semibold capitalize text-forest">{program.status}</span></div>{program.summary ? <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-textmuted">{program.summary}</p> : null}</article>)}{!error && (programs ?? []).length === 0 ? <p className="rounded-xl border border-dashed border-border bg-white p-8 text-center text-textmuted">No program records yet.</p> : null}</div>
  </section></Container>
}

function Field({ id, label, type = 'text', maxLength, required = false }: { id: string; label: string; type?: string; maxLength?: number; required?: boolean }) { return <div><label htmlFor={id} className="mb-2 block text-sm font-medium text-forest">{label}</label><input id={id} name={id} type={type} maxLength={maxLength} required={required} className="min-h-11 w-full rounded-md border border-border px-3 text-base" /></div> }
