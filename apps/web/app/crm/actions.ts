'use server'

import { redirect } from 'next/navigation'
import { createCrmServerClient } from '@/lib/supabase/server'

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
