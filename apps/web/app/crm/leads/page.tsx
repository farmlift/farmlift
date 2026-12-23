import { Suspense } from 'react'
import { redirect } from 'next/navigation'
import { Container } from '@/app/components/Container'
import { createCrmLead } from '../actions'
import { createCrmServerClient } from '@/lib/supabase/server'

type LeadsPageProps = { searchParams: Promise<{ created?: string; error?: string }> }

export const metadata = { title: 'Leads | Farm Lift International', robots: { index: false, follow: false } }

export default function CrmLeadsPage(props: LeadsPageProps) {
  return <Suspense fallback={<Container><section className="py-10"><p className="text-sm text-textmuted">Loading leads…</p></section></Container>}><CrmLeadsContent searchParams={props.searchParams} /></Suspense>
}

async function CrmLeadsContent({ searchParams }: LeadsPageProps) {
  const { created, error: notice } = await searchParams
  const supabase = await createCrmServerClient()
  if (!supabase) return <Container><section className="py-10"><h1 className="text-3xl font-semibold text-forest">CRM setup required</h1><p className="mt-3 text-textmuted">Connect the approved Supabase project before accessing lead records.</p></section></Container>

  const { data: claims } = await supabase.auth.getClaims()
  const userId = claims?.claims?.sub
  if (!userId) redirect('/crm/login')
  const { data: profile } = await supabase.from('crm_profiles').select('active').eq('user_id', userId).maybeSingle()
  if (!profile?.active) redirect('/crm/login?error=invalid')

  const { data: leads, error: leadsError } = await supabase
    .from('crm_leads')
    .select('id, contact_id, category, status, source, message, created_at')
    .is('archived_at', null)
    .order('created_at', { ascending: false })
    .limit(100)

  const contactIds = [...new Set((leads ?? []).map((lead) => lead.contact_id))]
  const { data: contacts, error: contactsError } = contactIds.length
    ? await supabase.from('crm_contacts').select('id, full_name, email, phone, country, organization').in('id', contactIds)
    : { data: [], error: null }
  const contactById = new Map((contacts ?? []).map((contact) => [contact.id, contact]))

  return (
    <Container>
      <section className="py-10 sm:py-14">
        <p className="eyebrow text-golddark">Staff workspace</p>
        <h1 className="mt-2 text-3xl font-semibold text-forest sm:text-4xl">Leads</h1>
        <p className="mt-3 text-textmuted">Private staff records. Contact consent is recorded separately and is never assumed.</p>

        {created ? <p role="status" className="mt-6 rounded-lg border border-green-300 bg-green-50 p-4 text-sm text-green-950">Lead saved to the CRM database.</p> : null}
        {notice === 'invalid' ? <p role="alert" className="mt-6 rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-900">Check the required name, contact method and field lengths.</p> : null}
        {notice === 'possible-duplicate' ? <p role="alert" className="mt-6 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">A contact with matching details already exists. Review the lead list before adding another record.</p> : null}
        {notice === 'duplicate-check' ? <p role="alert" className="mt-6 rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-900">Duplicate checking is unavailable, so the lead was not saved. Try again later or ask an administrator.</p> : null}
        {notice === 'save' ? <p role="alert" className="mt-6 rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-900">The lead could not be saved. Check for an existing contact or ask an administrator to review database access.</p> : null}
        {leadsError || contactsError ? <p role="alert" className="mt-6 rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-900">Lead records could not be loaded. No sample records are shown.</p> : null}

        <details className="mt-8 rounded-xl border border-border bg-white p-5 shadow-sm">
          <summary className="cursor-pointer font-semibold text-forest">Add a lead</summary>
          <form action={createCrmLead} className="mt-5 grid gap-4 sm:grid-cols-2">
            <Field id="full_name" label="Full name" required maxLength={180} />
            <Field id="email" label="Email" type="email" maxLength={254} />
            <Field id="phone" label="Phone" type="tel" maxLength={40} />
            <Field id="whatsapp_number" label="WhatsApp number" type="tel" maxLength={40} />
            <Field id="country" label="Country" maxLength={100} />
            <Field id="organization" label="Organization" maxLength={180} />
            <div>
              <label htmlFor="category" className="mb-2 block text-sm font-medium text-forest">Category</label>
              <select id="category" name="category" className="min-h-11 w-full rounded-md border border-border bg-white px-3 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest">
                <option value="general">General enquiry</option><option value="farmer">Farmer</option><option value="agricultural_worker">Agricultural worker</option><option value="employer">Employer</option><option value="organization">Organization</option><option value="government">Government or institution</option><option value="funding_partner">Funding partner</option><option value="investor_donor">Investor or donor</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="message" className="mb-2 block text-sm font-medium text-forest">Enquiry notes</label>
              <textarea id="message" name="message" maxLength={5000} rows={4} className="w-full rounded-md border border-border px-3 py-2 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest" />
            </div>
            <p className="sm:col-span-2 text-sm leading-relaxed text-textmuted">Enter at least an email, phone number or WhatsApp number. This internal form records the source as staff entry. It does not send any message.</p>
            <button className="inline-flex min-h-11 items-center justify-center rounded-md bg-forest px-5 font-semibold text-white hover:bg-[#10552a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 sm:col-span-2 sm:justify-self-start">Save lead</button>
          </form>
        </details>

        <div className="mt-8 overflow-x-auto rounded-xl border border-border bg-white shadow-sm">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <caption className="px-4 py-3 text-left font-medium text-textmuted">Latest 100 lead records</caption>
            <thead className="bg-cream/50 text-forest"><tr><th scope="col" className="px-4 py-3">Contact</th><th scope="col" className="px-4 py-3">Category</th><th scope="col" className="px-4 py-3">Status</th><th scope="col" className="px-4 py-3">Source</th><th scope="col" className="px-4 py-3">Created</th></tr></thead>
            <tbody className="divide-y divide-border">
              {(leads ?? []).map((lead) => {
                const contact = contactById.get(lead.contact_id)
                return <tr key={lead.id}><td className="px-4 py-3"><p className="font-medium text-textdark">{contact?.full_name ?? 'Contact unavailable'}</p><p className="mt-1 text-xs text-textmuted">{[contact?.email, contact?.phone, contact?.country].filter(Boolean).join(' · ')}</p></td><td className="px-4 py-3">{lead.category.replaceAll('_', ' ')}</td><td className="px-4 py-3">{lead.status.replaceAll('_', ' ')}</td><td className="px-4 py-3">{lead.source}</td><td className="px-4 py-3">{new Date(lead.created_at).toLocaleDateString('en-US', { dateStyle: 'medium', timeZone: 'UTC' })}</td></tr>
              })}
              {!leadsError && (leads ?? []).length === 0 ? <tr><td colSpan={5} className="px-4 py-8 text-center text-textmuted">No lead records yet.</td></tr> : null}
            </tbody>
          </table>
        </div>
      </section>
    </Container>
  )
}

function Field({ id, label, type = 'text', required = false, maxLength }: { id: string; label: string; type?: string; required?: boolean; maxLength: number }) {
  return <div><label htmlFor={id} className="mb-2 block text-sm font-medium text-forest">{label}</label><input id={id} name={id} type={type} required={required} maxLength={maxLength} autoComplete={id === 'full_name' ? 'name' : id === 'email' ? 'email' : 'off'} className="min-h-11 w-full rounded-md border border-border px-3 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest" /></div>
}
