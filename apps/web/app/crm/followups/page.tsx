import { Suspense } from 'react'
import { redirect } from 'next/navigation'
import { Container } from '@/app/components/Container'
import { completeCrmFollowup, createCrmFollowup } from '../actions'
import { createCrmServerClient } from '@/lib/supabase/server'

type Props = { searchParams: Promise<{ created?: string; updated?: string; error?: string }> }
export const metadata = { title: 'Follow-ups | Farm Lift International', robots: { index: false, follow: false } }
export default function CrmFollowupsPage(props: Props) { return <Suspense fallback={<Container><section className="py-10">Loading follow-ups…</section></Container>}><FollowupsContent searchParams={props.searchParams} /></Suspense> }

async function FollowupsContent({ searchParams }: Props) {
  const { created, updated, error: notice } = await searchParams
  const supabase = await createCrmServerClient()
  if (!supabase) return <Setup />
  const { data: claims } = await supabase.auth.getClaims()
  const userId = claims?.claims?.sub
  if (!userId) redirect('/crm/login')
  const { data: profile } = await supabase.from('crm_profiles').select('active').eq('user_id', userId).maybeSingle()
  if (!profile?.active) redirect('/crm/login?error=invalid')
  const [{ data: followups, error }, { data: contacts }] = await Promise.all([
    supabase.from('crm_followups').select('id, contact_id, lead_id, due_at, status, summary, created_at').order('due_at', { ascending: true }).limit(200),
    supabase.from('crm_contacts').select('id, full_name, country').is('archived_at', null).order('full_name').limit(200),
  ])
  const contactMap = new Map((contacts ?? []).map((contact) => [contact.id, contact]))
  return <Container><section className="py-10 sm:py-14">
    <p className="eyebrow text-golddark">Staff workspace</p><h1 className="mt-2 text-3xl font-semibold text-forest sm:text-4xl">Follow-ups</h1><p className="mt-3 text-textmuted">Schedule and complete staff follow-up records. This module records work; it does not automatically message contacts.</p>
    {created || updated ? <p role="status" className="mt-5 rounded-lg border border-green-300 bg-green-50 p-4 text-sm text-green-950">Follow-up saved.</p> : null}
    {notice ? <p role="alert" className="mt-5 rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-900">{notice === 'invalid' ? 'Choose a contact and due date and check the summary length.' : 'Follow-up could not be saved.'}</p> : null}
    {error ? <p role="alert" className="mt-5 rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-900">Follow-ups could not be loaded. No sample rows are shown.</p> : null}
    <details className="mt-7 rounded-xl border border-border bg-white p-5 shadow-sm"><summary className="cursor-pointer font-semibold text-forest">Schedule follow-up</summary><form action={createCrmFollowup} className="mt-5 grid gap-4 sm:grid-cols-2"><div><label htmlFor="contact_id" className="mb-2 block text-sm font-medium text-forest">Contact</label><select id="contact_id" name="contact_id" required className="min-h-11 w-full rounded-md border border-border bg-white px-3"><option value="">Select a contact</option>{(contacts ?? []).map((contact) => <option key={contact.id} value={contact.id}>{contact.full_name}{contact.country ? ` — ${contact.country}` : ''}</option>)}</select></div><Field id="due_date" label="Due date" type="date" required /><div className="sm:col-span-2"><label htmlFor="summary" className="mb-2 block text-sm font-medium text-forest">Follow-up summary</label><textarea id="summary" name="summary" maxLength={500} required rows={3} className="w-full rounded-md border border-border px-3 py-2 text-base" /></div><button className="min-h-11 rounded-md bg-forest px-5 font-semibold text-white sm:col-span-2 sm:justify-self-start">Schedule follow-up</button></form></details>
    <div className="mt-7 grid gap-3">{(followups ?? []).map((item) => { const contact = contactMap.get(item.contact_id); return <article key={item.id} className="rounded-xl border border-border bg-white p-5 shadow-sm"><div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="font-semibold text-forest">{contact?.full_name ?? 'Contact unavailable'}</h2><p className="mt-1 text-sm text-textmuted">{item.summary}</p><p className="mt-2 text-xs text-textmuted">Due {new Date(item.due_at).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' })}{contact?.country ? ` · ${contact.country}` : ''}</p></div><span className="rounded-full bg-cream px-3 py-1 text-xs font-semibold capitalize text-forest">{item.status}</span></div>{item.status === 'open' || item.status === 'overdue' ? <form action={completeCrmFollowup} className="mt-4 border-t border-border pt-4"><input type="hidden" name="followup_id" value={item.id} /><button className="min-h-10 rounded-md border border-border px-4 font-semibold text-forest">Mark complete</button></form> : null}</article> })}{!error && (followups ?? []).length === 0 ? <p className="rounded-xl border border-dashed border-border bg-white p-8 text-center text-textmuted">No follow-ups scheduled.</p> : null}</div>
  </section></Container>
}
function Field({ id, label, type = 'text', required = false }: { id: string; label: string; type?: string; required?: boolean }) { return <div><label htmlFor={id} className="mb-2 block text-sm font-medium text-forest">{label}</label><input id={id} name={id} type={type} required={required} className="min-h-11 w-full rounded-md border border-border px-3 text-base" /></div> }
function Setup() { return <Container><section className="py-10"><h1 className="text-3xl font-semibold text-forest">CRM setup required</h1><p className="mt-3 text-textmuted">Connect the approved Supabase project before managing follow-ups.</p></section></Container> }
