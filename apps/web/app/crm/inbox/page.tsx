import Link from 'next/link'
import { Suspense } from 'react'
import { redirect } from 'next/navigation'
import { Container } from '@/app/components/Container'
import { sendCrmWhatsAppReply } from '../actions'
import { createCrmServerClient } from '@/lib/supabase/server'

type InboxProps = { searchParams: Promise<{ conversation?: string; error?: string; sent?: string }> }
export const metadata = { title: 'WhatsApp Inbox | Farm Lift International', robots: { index: false, follow: false } }

export default function CrmInboxPage(props: InboxProps) {
  return <Suspense fallback={<Container><section className="py-10"><p className="text-sm text-textmuted">Loading inbox…</p></section></Container>}><InboxContent searchParams={props.searchParams} /></Suspense>
}

async function InboxContent({ searchParams }: InboxProps) {
  const { conversation: requestedId, error: notice, sent } = await searchParams
  const supabase = await createCrmServerClient()
  if (!supabase) return <SetupState />
  const { data: claims } = await supabase.auth.getClaims()
  const userId = claims?.claims?.sub
  if (!userId) redirect('/crm/login')
  const { data: profile } = await supabase.from('crm_profiles').select('active, role').eq('user_id', userId).maybeSingle()
  if (!profile?.active) redirect('/crm/login?error=invalid')
  const canReply = ['super_admin', 'administrator', 'crm_manager', 'communications_officer'].includes(profile.role)

  const { data: conversations, error } = await supabase.from('crm_conversations').select('id, contact_id, status, last_message_at, provider_phone_number_id').eq('channel', 'whatsapp').eq('status', 'open').order('last_message_at', { ascending: false, nullsFirst: false }).limit(100)
  const contactIds = [...new Set((conversations ?? []).map((item) => item.contact_id))]
  const { data: contacts, error: contactsError } = contactIds.length ? await supabase.from('crm_contacts').select('id, full_name, whatsapp_number, country').in('id', contactIds) : { data: [], error: null }
  const contactMap = new Map((contacts ?? []).map((contact) => [contact.id, contact]))
  const selected = (conversations ?? []).find((item) => item.id === requestedId) ?? (conversations ?? [])[0]
  const { data: recentMessages, error: messagesError } = selected ? await supabase.from('crm_messages').select('id, direction, message_type, text_body, delivery_status, created_at, sent_by').eq('conversation_id', selected.id).order('created_at', { ascending: false }).limit(200) : { data: [], error: null }
  const messages = (recentMessages ?? []).slice().reverse()
  const activeContact = selected ? contactMap.get(selected.contact_id) : null

  return <Container><section className="py-8 sm:py-12">
    <p className="eyebrow text-golddark">Staff workspace</p><h1 className="mt-2 text-3xl font-semibold text-forest sm:text-4xl">WhatsApp Inbox</h1>
    <p className="mt-3 max-w-3xl text-sm leading-relaxed text-textmuted">Customer messages and replies use the configured official Farm Lift Cloud API sender. This inbox does not connect to personal WhatsApp accounts.</p>
    {notice ? <p role="alert" className="mt-5 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">{notice === 'window' ? 'The 24-hour customer-service window is closed. Use an approved template workflow when configured.' : notice === 'setup' ? 'WhatsApp sending is not configured for this project.' : notice === 'accepted-unrecorded' ? 'Meta accepted the message, but CRM history could not be saved. Check message status before retrying to avoid a duplicate.' : notice === 'forbidden' ? 'Your role cannot send WhatsApp messages.' : 'The reply was not confirmed by Meta. Check the conversation and retry only after verifying it was not sent.'}</p> : null}
    {sent ? <p role="status" className="mt-5 rounded-lg border border-green-300 bg-green-50 p-4 text-sm text-green-950">Meta accepted the reply. Delivery is pending a provider status callback.</p> : null}
    {error || contactsError ? <p role="alert" className="mt-5 rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-900">Inbox records could not be loaded. No sample conversations are shown.</p> : null}

    <div className="mt-7 grid overflow-hidden rounded-2xl border border-border bg-white shadow-sm lg:grid-cols-[minmax(16rem,0.8fr)_minmax(0,1.6fr)]">
      <aside aria-label="Open WhatsApp conversations" className="max-h-[70vh] overflow-y-auto border-b border-border lg:border-b-0 lg:border-r">
        <h2 className="px-4 py-4 text-sm font-semibold text-forest">Open conversations ({conversations?.length ?? 0})</h2>
        {(conversations ?? []).map((item) => { const contact = contactMap.get(item.contact_id); return <Link key={item.id} href={`/crm/inbox?conversation=${item.id}`} aria-current={selected?.id === item.id ? 'page' : undefined} className={`block border-t border-border px-4 py-4 hover:bg-cream/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-forest ${selected?.id === item.id ? 'bg-cream/50' : ''}`}><span className="block font-semibold text-forest">{contact?.full_name ?? 'WhatsApp contact'}</span><span className="mt-1 block text-xs text-textmuted">{contact?.whatsapp_number ?? 'Number unavailable'} · {contact?.country ?? 'Country unknown'}</span><span className="mt-2 block text-xs text-textmuted">{item.last_message_at ? new Date(item.last_message_at).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' }) : 'No message timestamp'}</span></Link> })}
        {!error && (conversations ?? []).length === 0 ? <p className="px-4 py-8 text-sm text-textmuted">No WhatsApp conversations have been recorded.</p> : null}
      </aside>
      <section aria-label="Selected conversation" className="flex min-h-[26rem] flex-col">
        {selected ? <>
          <header className="border-b border-border px-4 py-4 sm:px-6"><h2 className="font-semibold text-forest">{activeContact?.full_name ?? 'WhatsApp contact'}</h2><p className="mt-1 text-sm text-textmuted">{activeContact?.whatsapp_number ?? 'Number unavailable'} · {activeContact?.country ?? 'Country unknown'}</p></header>
          {messagesError ? <p role="alert" className="m-4 rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-900">Messages could not be loaded.</p> : null}
          <ol aria-label="Message history" className="flex-1 space-y-3 overflow-y-auto bg-cream/20 p-4 sm:p-6">{(messages ?? []).map((message) => <li key={message.id} className={`flex ${message.direction === 'outbound' ? 'justify-end' : 'justify-start'}`}><article className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm shadow-sm ${message.direction === 'outbound' ? 'bg-forest text-white' : 'border border-border bg-white text-textdark'}`}><p className="whitespace-pre-wrap break-words">{message.text_body || `[${message.message_type} message${message.text_body ? '' : ' — media preview unavailable'}]`}</p><p className={`mt-2 text-[0.7rem] ${message.direction === 'outbound' ? 'text-white/75' : 'text-textmuted'}`}>{new Date(message.created_at).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })} · {message.direction === 'outbound' ? message.delivery_status : 'received'}</p></article></li>)}</ol>
          {canReply ? <form action={sendCrmWhatsAppReply} className="border-t border-border p-4 sm:p-6"><input type="hidden" name="conversation_id" value={selected.id} /><label htmlFor="whatsapp-reply" className="mb-2 block text-sm font-medium text-forest">Reply as Farm Lift International</label><textarea id="whatsapp-reply" name="text" maxLength={4096} required rows={3} className="w-full rounded-md border border-border px-3 py-2 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest" placeholder="Write a customer-service reply" /><p className="mt-2 text-xs text-textmuted">The server checks the 24-hour customer-service window before contacting Meta. Confirm the recipient and content before sending.</p><button className="mt-3 min-h-11 rounded-md bg-forest px-5 font-semibold text-white hover:bg-[#10552a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2">Send reply</button></form> : <p className="border-t border-border p-4 text-sm text-textmuted">Your staff role can view messages but cannot send replies.</p>}
        </> : <p className="m-auto p-8 text-center text-textmuted">Select a conversation to view its messages.</p>}
      </section>
    </div>
  </section></Container>
}

function SetupState() { return <Container><section className="py-10"><h1 className="text-3xl font-semibold text-forest">CRM setup required</h1><p className="mt-3 text-textmuted">Connect the approved Supabase project before opening customer conversations.</p></section></Container> }
