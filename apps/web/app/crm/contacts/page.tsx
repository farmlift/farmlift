import { Suspense } from 'react'
import { redirect } from 'next/navigation'
import { Container } from '@/app/components/Container'
import { createCrmServerClient } from '@/lib/supabase/server'

type ContactsPageProps = { searchParams: Promise<{ q?: string }> }
export const metadata = { title: 'Contacts | Farm Lift International', robots: { index: false, follow: false } }

export default function CrmContactsPage(props: ContactsPageProps) {
  return <Suspense fallback={<Container><section className="py-10"><p className="text-sm text-textmuted">Loading contacts…</p></section></Container>}><ContactsContent searchParams={props.searchParams} /></Suspense>
}

async function ContactsContent({ searchParams }: ContactsPageProps) {
  const params = await searchParams
  const q = (params.q ?? '').trim().slice(0, 120)
  const supabase = await createCrmServerClient()
  if (!supabase) return <SetupState />
  const { data: claims } = await supabase.auth.getClaims()
  const userId = claims?.claims?.sub
  if (!userId) redirect('/crm/login')
  const { data: profile } = await supabase.from('crm_profiles').select('active').eq('user_id', userId).maybeSingle()
  if (!profile?.active) redirect('/crm/login?error=invalid')

  let query = supabase.from('crm_contacts').select('id, full_name, email, phone, whatsapp_number, country, organization, communication_consent, source, created_at').is('archived_at', null).order('created_at', { ascending: false }).limit(100)
  if (q) query = query.or(`full_name.ilike.%${q.replace(/[,%()]/g, ' ')}%,email.ilike.%${q.replace(/[,%()]/g, ' ')}%,organization.ilike.%${q.replace(/[,%()]/g, ' ')}%`)
  const { data: contacts, error } = await query
  return <Container><section className="py-10 sm:py-14">
    <p className="eyebrow text-golddark">Staff workspace</p><h1 className="mt-2 text-3xl font-semibold text-forest sm:text-4xl">Contacts</h1>
    <p className="mt-3 max-w-3xl leading-relaxed text-textmuted">Contacts are people and organizations recorded in the CRM. A record does not imply consent, a partnership or eligibility.</p>
    <form action="/crm/contacts" className="mt-7 flex flex-wrap gap-3"><label className="sr-only" htmlFor="contact-search">Search contacts</label><input id="contact-search" name="q" defaultValue={q} placeholder="Name, email or organization" className="min-h-11 min-w-0 flex-1 rounded-md border border-border bg-white px-3 text-base" /><button className="min-h-11 rounded-md bg-forest px-5 font-semibold text-white">Search</button></form>
    {error ? <p role="alert" className="mt-6 rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-900">Contacts could not be loaded. No sample records are shown.</p> : null}
    <div className="mt-7 grid gap-3">{(contacts ?? []).map((contact) => <article key={contact.id} className="rounded-xl border border-border bg-white p-5 shadow-sm"><div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-lg font-semibold text-forest">{contact.full_name}</h2><p className="mt-1 text-sm text-textmuted">{[contact.organization, contact.country].filter(Boolean).join(' · ') || 'No organization or country recorded'}</p></div><span className="rounded-full bg-cream px-3 py-1 text-xs font-semibold capitalize text-forest">Consent: {contact.communication_consent.replaceAll('_', ' ')}</span></div><p className="mt-3 text-sm text-textdark">{[contact.email, contact.phone, contact.whatsapp_number].filter(Boolean).join(' · ') || 'No contact method recorded'}</p><p className="mt-2 text-xs text-textmuted">Source: {contact.source} · Added {new Date(contact.created_at).toLocaleDateString('en-US', { dateStyle: 'medium', timeZone: 'UTC' })}</p></article>)}{!error && (contacts ?? []).length === 0 ? <p className="rounded-xl border border-dashed border-border bg-white p-8 text-center text-textmuted">{q ? 'No matching contacts.' : 'No contact records yet.'}</p> : null}</div>
  </section></Container>
}

function SetupState() { return <Container><section className="py-10"><h1 className="text-3xl font-semibold text-forest">CRM setup required</h1><p className="mt-3 text-textmuted">Connect the approved Supabase project before accessing contacts.</p></section></Container> }
