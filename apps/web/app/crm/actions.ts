'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createCrmServerClient } from '@/lib/supabase/server'
import { isWithinCustomerServiceWindow } from '@/lib/whatsapp/webhook-security'

export async function signInToCrm(formData: FormData) {
  const email = String(formData.get('email') ?? '').trim().toLowerCase()
  const password = String(formData.get('password') ?? '')

  if (!email || !password || email.length > 254 || password.length > 1024) {
    redirect('/crm/login?error=invalid')
  }

  const supabase = await createCrmServerClient()
  if (!supabase) redirect('/crm/login?error=setup')

  const { error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) redirect('/crm/login?error=invalid')

  redirect('/crm')
}

export async function signOutFromCrm() {
  const supabase = await createCrmServerClient()
  if (supabase) await supabase.auth.signOut()
  redirect('/crm/login')
}

export async function createCrmLead(formData: FormData) {
  const fullName = String(formData.get('full_name') ?? '').trim()
  const email = String(formData.get('email') ?? '').trim().toLowerCase()
  const phone = String(formData.get('phone') ?? '').trim()
  const whatsappNumber = String(formData.get('whatsapp_number') ?? '').trim()
  const country = String(formData.get('country') ?? '').trim()
  const organization = String(formData.get('organization') ?? '').trim()
  const category = String(formData.get('category') ?? 'general')
  const programId = String(formData.get('program_id') ?? '').trim()
  const message = String(formData.get('message') ?? '').trim()

  const validCategories = new Set([
    'farmer', 'agricultural_worker', 'employer', 'organization',
    'government', 'funding_partner', 'investor_donor', 'general',
  ])
  const validUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
  if (
    fullName.length < 1 || fullName.length > 180 ||
    email.length > 254 || (email !== '' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) ||
    phone.length > 40 || whatsappNumber.length > 40 || country.length > 100 ||
    organization.length > 180 || message.length > 5000 ||
    (!email && !phone && !whatsappNumber) || !validCategories.has(category) ||
    (programId !== '' && !validUuid.test(programId))
  ) {
    redirect('/crm/leads?error=invalid')
  }

  const supabase = await createCrmServerClient()
  if (!supabase) redirect('/crm/leads?error=setup')
  const { data: claims } = await supabase.auth.getClaims()
  const userId = claims?.claims?.sub
  if (!userId) redirect('/crm/login')

  const { data: profile } = await supabase
    .from('crm_profiles')
    .select('active')
    .eq('user_id', userId)
    .maybeSingle()
  if (!profile?.active) redirect('/crm/login?error=invalid')

  const { data: possibleDuplicates, error: duplicateCheckError } = await supabase.rpc('crm_find_possible_duplicates', {
    p_email: email || null,
    p_phone: phone || null,
    p_whatsapp_number: whatsappNumber || null,
  })
  if (duplicateCheckError) redirect('/crm/leads?error=duplicate-check')
  if (possibleDuplicates?.length) redirect('/crm/leads?error=possible-duplicate')

  const { error } = await supabase.rpc('crm_create_lead', {
    p_full_name: fullName,
    p_email: email || null,
    p_phone: phone || null,
    p_whatsapp_number: whatsappNumber || null,
    p_country: country || null,
    p_organization: organization || null,
    p_category: category,
    p_program_id: programId || null,
    p_message: message || null,
    p_source: 'manual',
  })

  if (error) redirect('/crm/leads?error=save')
  redirect('/crm/leads?created=1')
}

export async function reviewCrmApplication(formData: FormData) {
  const applicationId = String(formData.get('application_id') ?? '')
  const status = String(formData.get('status') ?? '')
  const reviewNotes = String(formData.get('review_notes') ?? '').trim()
  const missingDocuments = String(formData.get('missing_documents') ?? '')
    .split(/\r?\n/).map((value) => value.trim()).filter(Boolean)
  const validUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
  const validStatuses = new Set(['under_review', 'pending_documentation', 'approved', 'rejected', 'closed'])

  if (!validUuid.test(applicationId) || !validStatuses.has(status) || reviewNotes.length > 4000 || missingDocuments.length > 30 || missingDocuments.some((item) => item.length > 160)) {
    redirect('/crm/applications?error=invalid')
  }

  const supabase = await createCrmServerClient()
  if (!supabase) redirect('/crm/applications?error=setup')
  const { data: claims } = await supabase.auth.getClaims()
  if (!claims?.claims?.sub) redirect('/crm/login')

  const { error } = await supabase.rpc('crm_review_application', {
    p_application_id: applicationId,
    p_status: status,
    p_review_notes: reviewNotes,
    p_missing_documents: missingDocuments,
  })
  if (error) redirect('/crm/applications?error=review')
  redirect('/crm/applications?updated=1')
}

export async function createCrmProgram(formData: FormData) {
  const name = String(formData.get('name') ?? '').trim()
  const summary = String(formData.get('summary') ?? '').trim()
  const country = String(formData.get('country') ?? '').trim()
  const startsOn = String(formData.get('starts_on') ?? '').trim()
  const endsOn = String(formData.get('ends_on') ?? '').trim()
  const validDate = (value: string) => !value || /^\d{4}-\d{2}-\d{2}$/.test(value)
  if (name.length < 1 || name.length > 180 || summary.length > 3000 || country.length > 100 || !validDate(startsOn) || !validDate(endsOn) || (startsOn && endsOn && endsOn < startsOn)) {
    redirect('/crm/programs?error=invalid')
  }

  const supabase = await createCrmServerClient()
  if (!supabase) redirect('/crm/programs?error=setup')
  const { data: claims } = await supabase.auth.getClaims()
  const userId = claims?.claims?.sub
  if (!userId) redirect('/crm/login')
  const { data: profile } = await supabase.from('crm_profiles').select('active, role').eq('user_id', userId).maybeSingle()
  if (!profile?.active) redirect('/crm/login?error=invalid')
  if (!['super_admin', 'administrator', 'crm_manager', 'program_manager'].includes(profile.role)) redirect('/crm/programs?error=forbidden')

  const { error } = await supabase.from('crm_programs').insert({
    name, summary: summary || null, country: country || null,
    starts_on: startsOn || null, ends_on: endsOn || null, created_by: userId,
  })
  if (error) redirect('/crm/programs?error=save')
  redirect('/crm/programs?created=1')
}

export async function sendCrmWhatsAppReply(formData: FormData) {
  const conversationId = String(formData.get('conversation_id') ?? '')
  const text = String(formData.get('text') ?? '').trim()
  const validUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
  if (!validUuid.test(conversationId) || text.length < 1 || text.length > 4096) redirect('/crm/inbox?error=invalid')
  const supabase = await createCrmServerClient()
  if (!supabase) redirect('/crm/inbox?error=setup')
  const { data: claims } = await supabase.auth.getClaims()
  const userId = claims?.claims?.sub
  if (!userId) redirect('/crm/login')
  const { data: profile } = await supabase.from('crm_profiles').select('active, role').eq('user_id', userId).maybeSingle()
  if (!profile?.active || !['super_admin', 'administrator', 'crm_manager', 'communications_officer'].includes(profile.role)) redirect('/crm/inbox?error=forbidden')

  const { data: conversation } = await supabase.from('crm_conversations').select('id, contact_id, channel, provider_phone_number_id').eq('id', conversationId).eq('status', 'open').maybeSingle()
  if (!conversation || conversation.channel !== 'whatsapp') redirect('/crm/inbox?error=conversation')
  const { data: contact } = await supabase.from('crm_contacts').select('whatsapp_number').eq('id', conversation.contact_id).maybeSingle()
  const { data: lastInbound } = await supabase.from('crm_messages').select('created_at').eq('conversation_id', conversationId).eq('direction', 'inbound').order('created_at', { ascending: false }).limit(1).maybeSingle()
  if (!contact?.whatsapp_number || !lastInbound || !isWithinCustomerServiceWindow(lastInbound.created_at)) {
    redirect('/crm/inbox?conversation=' + encodeURIComponent(conversationId) + '&error=window')
  }

  const accessToken = process.env.WHATSAPP_ACCESS_TOKEN
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID
  const graphVersion = process.env.META_GRAPH_API_VERSION ?? 'v27.0'
  if (!accessToken || !phoneNumberId || !/^v\d+\.\d+$/.test(graphVersion) || conversation.provider_phone_number_id !== phoneNumberId) {
    redirect('/crm/inbox?conversation=' + encodeURIComponent(conversationId) + '&error=setup')
  }

  let providerResponse: Response
  try {
    providerResponse = await fetch(`https://graph.facebook.com/${graphVersion}/${phoneNumberId}/messages`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ messaging_product: 'whatsapp', recipient_type: 'individual', to: contact.whatsapp_number, type: 'text', text: { preview_url: false, body: text } }),
      signal: AbortSignal.timeout(15_000),
      cache: 'no-store',
    })
  } catch {
    redirect('/crm/inbox?conversation=' + encodeURIComponent(conversationId) + '&error=provider')
  }
  if (!providerResponse.ok) redirect('/crm/inbox?conversation=' + encodeURIComponent(conversationId) + '&error=provider')
  const providerResult: unknown = await providerResponse.json().catch(() => null)
  const providerMessageId = isRecord(providerResult) && Array.isArray(providerResult.messages) && isRecord(providerResult.messages[0]) && typeof providerResult.messages[0].id === 'string' ? providerResult.messages[0].id : null
  if (!providerMessageId) redirect('/crm/inbox?conversation=' + encodeURIComponent(conversationId) + '&error=provider')
  const { error } = await supabase.from('crm_messages').insert({
    conversation_id: conversationId, provider_message_id: providerMessageId, direction: 'outbound',
    message_type: 'text', text_body: text, sent_by: userId, delivery_status: 'submitted',
  })
  if (error) redirect('/crm/inbox?conversation=' + encodeURIComponent(conversationId) + '&error=accepted-unrecorded')
  await supabase.from('crm_conversations').update({ last_message_at: new Date().toISOString(), updated_at: new Date().toISOString() }).eq('id', conversationId)
  revalidatePath('/crm/inbox')
  redirect('/crm/inbox?conversation=' + encodeURIComponent(conversationId) + '&sent=1')
}

export async function createCrmTask(formData: FormData) {
  const title = String(formData.get('title') ?? '').trim()
  const description = String(formData.get('description') ?? '').trim()
  const dueDate = String(formData.get('due_date') ?? '').trim()
  const leadId = String(formData.get('lead_id') ?? '').trim()
  const applicationId = String(formData.get('application_id') ?? '').trim()
  const validUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
  if (title.length < 1 || title.length > 240 || description.length > 3000 || (dueDate && !/^\d{4}-\d{2}-\d{2}$/.test(dueDate)) || (leadId && !validUuid.test(leadId)) || (applicationId && !validUuid.test(applicationId))) redirect('/crm/tasks?error=invalid')
  const supabase = await createCrmServerClient()
  if (!supabase) redirect('/crm/tasks?error=setup')
  const { data: claims } = await supabase.auth.getClaims()
  const userId = claims?.claims?.sub
  if (!userId) redirect('/crm/login')
  const { data: profile } = await supabase.from('crm_profiles').select('active').eq('user_id', userId).maybeSingle()
  if (!profile?.active) redirect('/crm/login?error=invalid')
  const { error } = await supabase.from('crm_tasks').insert({
    title, description: description || null, created_by: userId, assigned_to: userId,
    due_at: dueDate ? `${dueDate}T12:00:00.000Z` : null,
    lead_id: leadId || null, application_id: applicationId || null,
  })
  if (error) redirect('/crm/tasks?error=save')
  redirect('/crm/tasks?created=1')
}

export async function updateCrmTaskStatus(formData: FormData) {
  const taskId = String(formData.get('task_id') ?? '')
  const status = String(formData.get('status') ?? '')
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(taskId) || !['open', 'in_progress', 'completed', 'cancelled'].includes(status)) redirect('/crm/tasks?error=invalid')
  const supabase = await createCrmServerClient()
  if (!supabase) redirect('/crm/tasks?error=setup')
  const { data: claims } = await supabase.auth.getClaims()
  const userId = claims?.claims?.sub
  if (!userId) redirect('/crm/login')
  const { data: profile } = await supabase.from('crm_profiles').select('active').eq('user_id', userId).maybeSingle()
  if (!profile?.active) redirect('/crm/login?error=invalid')
  const { error } = await supabase.from('crm_tasks').update({ status, updated_at: new Date().toISOString() }).eq('id', taskId)
  if (error) redirect('/crm/tasks?error=save')
  redirect('/crm/tasks?updated=1')
}

export async function createCrmFollowup(formData: FormData) {
  const contactId = String(formData.get('contact_id') ?? '')
  const leadId = String(formData.get('lead_id') ?? '').trim()
  const summary = String(formData.get('summary') ?? '').trim()
  const dueDate = String(formData.get('due_date') ?? '').trim()
  const validUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
  if (!validUuid.test(contactId) || (leadId && !validUuid.test(leadId)) || summary.length < 1 || summary.length > 500 || !/^\d{4}-\d{2}-\d{2}$/.test(dueDate)) redirect('/crm/followups?error=invalid')
  const supabase = await createCrmServerClient()
  if (!supabase) redirect('/crm/followups?error=setup')
  const { data: claims } = await supabase.auth.getClaims()
  const userId = claims?.claims?.sub
  if (!userId) redirect('/crm/login')
  const { data: profile } = await supabase.from('crm_profiles').select('active').eq('user_id', userId).maybeSingle()
  if (!profile?.active) redirect('/crm/login?error=invalid')
  const { error } = await supabase.from('crm_followups').insert({
    contact_id: contactId, lead_id: leadId || null, assigned_to: userId,
    summary, due_at: `${dueDate}T12:00:00.000Z`,
  })
  if (error) redirect('/crm/followups?error=save')
  redirect('/crm/followups?created=1')
}

export async function completeCrmFollowup(formData: FormData) {
  const followupId = String(formData.get('followup_id') ?? '')
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(followupId)) redirect('/crm/followups?error=invalid')
  const supabase = await createCrmServerClient()
  if (!supabase) redirect('/crm/followups?error=setup')
  const { data: claims } = await supabase.auth.getClaims()
  const userId = claims?.claims?.sub
  if (!userId) redirect('/crm/login')
  const { data: profile } = await supabase.from('crm_profiles').select('active').eq('user_id', userId).maybeSingle()
  if (!profile?.active) redirect('/crm/login?error=invalid')
  const { error } = await supabase.from('crm_followups').update({ status: 'completed', completed_at: new Date().toISOString(), updated_at: new Date().toISOString() }).eq('id', followupId)
  if (error) redirect('/crm/followups?error=save')
  redirect('/crm/followups?updated=1')
}

export async function createCrmPartnership(formData: FormData) {
  const contactId = String(formData.get('contact_id') ?? '')
  const organization = String(formData.get('organization') ?? '').trim()
  const category = String(formData.get('category') ?? '')
  const notes = String(formData.get('notes') ?? '').trim()
  const validUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
  const categories = ['employer', 'institution', 'government', 'funder', 'supplier', 'other']
  if (!validUuid.test(contactId) || organization.length < 1 || organization.length > 180 || !categories.includes(category) || notes.length > 4000) redirect('/crm/partnerships?error=invalid')
  const supabase = await createCrmServerClient()
  if (!supabase) redirect('/crm/partnerships?error=setup')
  const { data: claims } = await supabase.auth.getClaims()
  const userId = claims?.claims?.sub
  if (!userId) redirect('/crm/login')
  const { data: profile } = await supabase.from('crm_profiles').select('active, role').eq('user_id', userId).maybeSingle()
  if (!profile?.active) redirect('/crm/login?error=invalid')
  if (!['super_admin', 'administrator', 'crm_manager'].includes(profile.role)) redirect('/crm/partnerships?error=forbidden')
  const { error } = await supabase.from('crm_partnerships').insert({ contact_id: contactId, organization, category, notes: notes || null, assigned_to: userId })
  if (error) redirect('/crm/partnerships?error=save')
  redirect('/crm/partnerships?created=1')
}

export async function updateCrmPartnershipStatus(formData: FormData) {
  const partnershipId = String(formData.get('partnership_id') ?? '')
  const status = String(formData.get('status') ?? '')
  const statuses = ['inquiry', 'due_diligence', 'proposal', 'active', 'paused', 'completed', 'declined']
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(partnershipId) || !statuses.includes(status)) redirect('/crm/partnerships?error=invalid')
  const supabase = await createCrmServerClient()
  if (!supabase) redirect('/crm/partnerships?error=setup')
  const { data: claims } = await supabase.auth.getClaims()
  const userId = claims?.claims?.sub
  if (!userId) redirect('/crm/login')
  const { data: profile } = await supabase.from('crm_profiles').select('active, role').eq('user_id', userId).maybeSingle()
  if (!profile?.active) redirect('/crm/login?error=invalid')
  if (!['super_admin', 'administrator', 'crm_manager'].includes(profile.role)) redirect('/crm/partnerships?error=forbidden')
  const { error } = await supabase.from('crm_partnerships').update({ status, updated_at: new Date().toISOString() }).eq('id', partnershipId)
  if (error) redirect('/crm/partnerships?error=save')
  redirect('/crm/partnerships?updated=1')
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}
