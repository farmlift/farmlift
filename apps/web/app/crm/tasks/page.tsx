import { Suspense } from 'react'
import { redirect } from 'next/navigation'
import { Container } from '@/app/components/Container'
import { createCrmTask, updateCrmTaskStatus } from '../actions'
import { createCrmServerClient } from '@/lib/supabase/server'

type Props = { searchParams: Promise<{ created?: string; updated?: string; error?: string }> }
export const metadata = { title: 'Tasks | Farm Lift International', robots: { index: false, follow: false } }
export default function CrmTasksPage(props: Props) { return <Suspense fallback={<Container><section className="py-10">Loading tasks…</section></Container>}><TasksContent searchParams={props.searchParams} /></Suspense> }

async function TasksContent({ searchParams }: Props) {
  const { created, updated, error: notice } = await searchParams
  const supabase = await createCrmServerClient()
  if (!supabase) return <Setup />
  const { data: claims } = await supabase.auth.getClaims()
  const userId = claims?.claims?.sub
  if (!userId) redirect('/crm/login')
  const { data: profile } = await supabase.from('crm_profiles').select('active').eq('user_id', userId).maybeSingle()
  if (!profile?.active) redirect('/crm/login?error=invalid')
  const [{ data: tasks, error }, { data: leads }, { data: applications }] = await Promise.all([
    supabase.from('crm_tasks').select('id, title, description, status, due_at, lead_id, application_id, created_at').order('created_at', { ascending: false }).limit(100),
    supabase.from('crm_leads').select('id, category, status').is('archived_at', null).order('created_at', { ascending: false }).limit(100),
    supabase.from('crm_applications').select('id, reference_code, status').is('archived_at', null).order('submitted_at', { ascending: false }).limit(100),
  ])
  const leadMap = new Map((leads ?? []).map((item) => [item.id, item]))
  const applicationMap = new Map((applications ?? []).map((item) => [item.id, item]))
  return <Container><section className="py-10 sm:py-14">
    <p className="eyebrow text-golddark">Staff workspace</p><h1 className="mt-2 text-3xl font-semibold text-forest sm:text-4xl">Tasks</h1><p className="mt-3 text-textmuted">Create and update internal work records. New tasks are assigned to the authenticated staff member.</p>
    {created || updated ? <p role="status" className="mt-5 rounded-lg border border-green-300 bg-green-50 p-4 text-sm text-green-950">Task saved.</p> : null}
    {notice ? <p role="alert" className="mt-5 rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-900">{notice === 'invalid' ? 'Check the title, due date and selected record.' : notice === 'forbidden' ? 'Your role cannot manage tasks.' : 'Task could not be saved.'}</p> : null}
    {error ? <p role="alert" className="mt-5 rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-900">Tasks could not be loaded. No sample rows are shown.</p> : null}
    <details className="mt-7 rounded-xl border border-border bg-white p-5 shadow-sm"><summary className="cursor-pointer font-semibold text-forest">Create task</summary><form action={createCrmTask} className="mt-5 grid gap-4 sm:grid-cols-2"><Field id="title" label="Task title" required maxLength={240} /><Field id="due_date" label="Due date" type="date" /><div className="sm:col-span-2"><label htmlFor="description" className="mb-2 block text-sm font-medium text-forest">Description</label><textarea id="description" name="description" maxLength={3000} rows={3} className="w-full rounded-md border border-border px-3 py-2 text-base" /></div><div><label htmlFor="lead_id" className="mb-2 block text-sm font-medium text-forest">Related lead (optional)</label><select id="lead_id" name="lead_id" className="min-h-11 w-full rounded-md border border-border bg-white px-3"><option value="">No lead</option>{(leads ?? []).map((lead) => <option key={lead.id} value={lead.id}>{lead.category.replaceAll('_', ' ')} — {lead.status}</option>)}</select></div><div><label htmlFor="application_id" className="mb-2 block text-sm font-medium text-forest">Related application (optional)</label><select id="application_id" name="application_id" className="min-h-11 w-full rounded-md border border-border bg-white px-3"><option value="">No application</option>{(applications ?? []).map((application) => <option key={application.id} value={application.id}>{application.reference_code} — {application.status}</option>)}</select></div><button className="min-h-11 rounded-md bg-forest px-5 font-semibold text-white sm:col-span-2 sm:justify-self-start">Create task</button></form></details>
    <div className="mt-7 grid gap-3">{(tasks ?? []).map((task) => <article key={task.id} className="rounded-xl border border-border bg-white p-5 shadow-sm"><div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="font-semibold text-forest">{task.title}</h2>{task.description ? <p className="mt-2 whitespace-pre-wrap text-sm text-textmuted">{task.description}</p> : null}<p className="mt-2 text-xs text-textmuted">{task.due_at ? `Due ${new Date(task.due_at).toLocaleDateString('en-US', { dateStyle: 'medium', timeZone: 'UTC' })}` : 'No due date'}{task.lead_id && leadMap.has(task.lead_id) ? ` · Lead ${leadMap.get(task.lead_id)?.status}` : ''}{task.application_id && applicationMap.has(task.application_id) ? ` · Application ${applicationMap.get(task.application_id)?.reference_code}` : ''}</p></div><span className="rounded-full bg-cream px-3 py-1 text-xs font-semibold capitalize text-forest">{task.status.replaceAll('_', ' ')}</span></div>{task.status !== 'completed' && task.status !== 'cancelled' ? <form action={updateCrmTaskStatus} className="mt-4 flex flex-wrap items-end gap-3 border-t border-border pt-4"><input type="hidden" name="task_id" value={task.id} /><label className="text-sm font-medium text-forest">Update status<select name="status" defaultValue={task.status} className="mt-1 block min-h-10 rounded-md border border-border bg-white px-3"><option value="open">Open</option><option value="in_progress">In progress</option><option value="completed">Completed</option><option value="cancelled">Cancelled</option></select></label><button className="min-h-10 rounded-md border border-border px-4 font-semibold text-forest">Save</button></form> : null}</article>)}{!error && (tasks ?? []).length === 0 ? <p className="rounded-xl border border-dashed border-border bg-white p-8 text-center text-textmuted">No tasks recorded yet.</p> : null}</div>
  </section></Container>
}
function Field({ id, label, type = 'text', maxLength, required = false }: { id: string; label: string; type?: string; maxLength?: number; required?: boolean }) { return <div><label htmlFor={id} className="mb-2 block text-sm font-medium text-forest">{label}</label><input id={id} name={id} type={type} maxLength={maxLength} required={required} className="min-h-11 w-full rounded-md border border-border px-3 text-base" /></div> }
function Setup() { return <Container><section className="py-10"><h1 className="text-3xl font-semibold text-forest">CRM setup required</h1><p className="mt-3 text-textmuted">Connect the approved Supabase project before managing tasks.</p></section></Container> }
