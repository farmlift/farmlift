import { Suspense } from 'react'
import { redirect } from 'next/navigation'
import { Container } from '@/app/components/Container'
import { reviewCrmApplication } from '../actions'
import { createCrmServerClient } from '@/lib/supabase/server'

type ApplicationsPageProps = { searchParams: Promise<{ updated?: string; error?: string }> }

export const metadata = { title: 'Applications | Farm Lift International', robots: { index: false, follow: false } }

export default function CrmApplicationsPage(props: ApplicationsPageProps) {
  return <Suspense fallback={<Container><section className="py-10"><p className="text-sm text-textmuted">Loading applications…</p></section></Container>}><CrmApplicationsContent searchParams={props.searchParams} /></Suspense>
}

async function CrmApplicationsContent({ searchParams }: ApplicationsPageProps) {
  const { updated, error: notice } = await searchParams
  const supabase = await createCrmServerClient()
  if (!supabase) return <Container><section className="py-10"><h1 className="text-3xl font-semibold text-forest">CRM setup required</h1><p className="mt-3 text-textmuted">Connect the approved Supabase project before accessing application records.</p></section></Container>

  const { data: claims } = await supabase.auth.getClaims()
  const userId = claims?.claims?.sub
  if (!userId) redirect('/crm/login')
  const { data: profile } = await supabase.from('crm_profiles').select('active, role').eq('user_id', userId).maybeSingle()
  if (!profile?.active) redirect('/crm/login?error=invalid')
  const canReview = ['super_admin', 'administrator', 'crm_manager', 'program_manager'].includes(profile.role)

  const { data: applications, error: queryError } = await supabase
    .from('crm_applications')
    .select('id, reference_code, contact_id, application_type, status, submitted_at, review_notes, missing_documents')
    .is('archived_at', null)
    .order('submitted_at', { ascending: false })
    .limit(100)
  const contactIds = [...new Set((applications ?? []).map((application) => application.contact_id))]
  const { data: contacts, error: contactsError } = contactIds.length
    ? await supabase.from('crm_contacts').select('id, full_name, email, phone, country').in('id', contactIds)
    : { data: [], error: null }
  const contactById = new Map((contacts ?? []).map((contact) => [contact.id, contact]))

  return (
    <Container>
      <section className="py-10 sm:py-14">
        <p className="eyebrow text-golddark">Staff workspace</p>
        <h1 className="mt-2 text-3xl font-semibold text-forest sm:text-4xl">Applications</h1>
        <p className="mt-3 max-w-3xl leading-relaxed text-textmuted">Review actual applicant records and keep decisions in the database. No eligibility decision, applicant record or document is created by this view.</p>
        {updated ? <p role="status" className="mt-6 rounded-lg border border-green-300 bg-green-50 p-4 text-sm text-green-950">Application review saved.</p> : null}
        {notice ? <p role="alert" className="mt-6 rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-900">The application review could not be saved. Check your role and form values.</p> : null}
        {queryError || contactsError ? <p role="alert" className="mt-6 rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-900">Application records could not be loaded. No sample records are shown.</p> : null}

        <div className="mt-8 grid gap-5">
          {(applications ?? []).map((application) => {
            const contact = contactById.get(application.contact_id)
            return <article key={application.id} className="rounded-xl border border-border bg-white p-5 shadow-sm sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div><p className="text-xs font-semibold uppercase tracking-wide text-golddark">{application.reference_code}</p><h2 className="mt-1 text-xl font-semibold text-forest">{contact?.full_name ?? 'Contact unavailable'}</h2><p className="mt-1 text-sm text-textmuted">{application.application_type.replaceAll('_', ' ')} · {contact?.country ?? 'Country not recorded'}</p><p className="mt-1 text-xs text-textmuted">{[contact?.email, contact?.phone].filter(Boolean).join(' · ')}</p></div>
                <span className="rounded-full bg-cream px-3 py-1 text-xs font-semibold capitalize text-forest">{application.status.replaceAll('_', ' ')}</span>
              </div>
              {application.missing_documents?.length ? <p className="mt-4 text-sm"><span className="font-semibold text-forest">Missing documents: </span>{application.missing_documents.join(', ')}</p> : null}
              {application.review_notes ? <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-textmuted">{application.review_notes}</p> : null}
              {canReview ? <details className="mt-5 border-t border-border pt-4"><summary className="cursor-pointer text-sm font-semibold text-forest">Update review</summary><form action={reviewCrmApplication} className="mt-4 grid gap-4 md:grid-cols-2"><input type="hidden" name="application_id" value={application.id} /><div><label htmlFor={`status-${application.id}`} className="mb-2 block text-sm font-medium text-forest">Status</label><select id={`status-${application.id}`} name="status" defaultValue={application.status === 'submitted' ? 'under_review' : application.status} className="min-h-11 w-full rounded-md border border-border bg-white px-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"><option value="under_review">Under review</option><option value="pending_documentation">Pending documentation</option><option value="approved">Approved</option><option value="rejected">Rejected</option><option value="closed">Closed</option></select></div><div><label htmlFor={`documents-${application.id}`} className="mb-2 block text-sm font-medium text-forest">Missing documents (one per line)</label><textarea id={`documents-${application.id}`} name="missing_documents" rows={3} defaultValue={application.missing_documents?.join('\n')} maxLength={4800} className="w-full rounded-md border border-border px-3 py-2 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest" /></div><div className="md:col-span-2"><label htmlFor={`notes-${application.id}`} className="mb-2 block text-sm font-medium text-forest">Internal review notes</label><textarea id={`notes-${application.id}`} name="review_notes" rows={3} defaultValue={application.review_notes ?? ''} maxLength={4000} className="w-full rounded-md border border-border px-3 py-2 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest" /></div><button className="inline-flex min-h-11 items-center justify-center rounded-md bg-forest px-5 font-semibold text-white hover:bg-[#10552a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 md:justify-self-start">Save review</button></form></details> : null}
              <p className="mt-4 text-xs text-textmuted">Submitted {new Date(application.submitted_at).toLocaleDateString('en-US', { dateStyle: 'medium', timeZone: 'UTC' })}</p>
            </article>
          })}
          {!queryError && (applications ?? []).length === 0 ? <p className="rounded-xl border border-dashed border-border bg-white p-8 text-center text-textmuted">No application records yet.</p> : null}
        </div>
      </section>
    </Container>
  )
}
