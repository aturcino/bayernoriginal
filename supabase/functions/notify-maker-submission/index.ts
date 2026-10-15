import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors'
import { createClient } from 'npm:@supabase/supabase-js@2'
import { z } from 'npm:zod@3'
import { sendTemplateEmail } from '../_shared/transactional-email-templates/send-email.ts'

const Body = z.object({ kind: z.enum(['application', 'recommendation', 'gift', 'business']), id: z.string().uuid() })
const json = (b: unknown, status = 200) =>
  new Response(JSON.stringify(b), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } })

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })
  const parsed = Body.safeParse(await req.json().catch(() => null))
  if (!parsed.success) return json({ error: 'invalid input' }, 400)
  const { kind, id } = parsed.data

  const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)
  // Only notify for rows that really exist and were created in the last 15 minutes.
  const since = new Date(Date.now() - 15 * 60 * 1000).toISOString()
  const fields: { label: string; value: string }[] = []
  const add = (label: string, v: unknown) => {
    const s = Array.isArray(v) ? v.join(', ') : v == null ? '' : String(v).trim()
    if (s) fields.push({ label, value: s.slice(0, 2000) })
  }
  let name = ''

  if (kind === 'application') {
    const { data } = await db.from('maker_applications').select('*').eq('id', id).gte('created_at', since).maybeSingle()
    if (!data) return json({ error: 'not found' }, 404)
    name = data.company
    add('Contact', `${data.contact_name} · ${data.email}${data.phone ? ' · ' + data.phone : ''}`)
    add('Website', data.website); add('Shop', data.shop_url)
    add('Location', data.location); add('Region', data.region)
    add('Categories', data.product_categories)
    add('What they make', data.what_you_make); add('Best products', data.main_products)
    add('Price range', data.price_range); add('Made where', data.made_where)
    add('Bavarian connection', data.bavaria_connection); add('Why they fit', data.why_fit)
    add('Handmade', data.handmade); add('Independent', data.independent)
    add('Opportunities', data.opportunities); add('Language', data.language)
  } else if (kind === 'gift') {
    const { data } = await db.from('business_gift_enquiries').select('*').eq('id', id).gte('created_at', since).maybeSingle()
    if (!data) return json({ error: 'not found' }, 404)
    name = data.company || data.contact_name
    add('Contact', `${data.contact_name} · ${data.email}${data.phone ? ' · ' + data.phone : ''}`)
    add('Company', data.company); add('Occasion', data.occasion); add('Gift concept', data.gift_concept)
    add('Recipients', data.recipients); add('Budget per recipient (indicative)', data.budget_per_person)
    add('Personalisation', data.personalisation); add('Delivery', data.delivery_preference)
    add('Preferred date', data.delivery_date); add('Delivery location', data.delivery_location)
    add('Requirements', data.message); add('Language', data.language)
  } else if (kind === 'business') {
    const { data } = await db.from('business_enquiries').select('*').eq('id', id).gte('created_at', since).maybeSingle()
    if (!data) return json({ error: 'not found' }, 404)
    name = data.company || data.contact_name
    add('Contact', `${data.contact_name} · ${data.email}${data.phone ? ' · ' + data.phone : ''}`)
    add('Company', data.company); add('Website', data.website); add('Interest', data.interest)
    add('Maker interest', data.maker_interest)
    add('Quantity', data.quantity); add('Budget', data.budget); add('Desired date', data.desired_date)
    add('Message', data.message); add('Language', data.language)
  } else {
    const { data } = await db.from('maker_candidates').select('*').eq('id', id).eq('source', 'recommendation').gte('created_at', since).maybeSingle()
    if (!data) return json({ error: 'not found' }, 404)
    name = data.name
    add('Website', data.website); add('Reason', data.recommender_reason); add('Suggested by', data.contact_email)
  }

  try {
    await sendTemplateEmail('admin-submission-alert', 'contact@bayernoriginal.de', {
      templateData: { kind, name, fields },
      idempotencyKey: `admin-submission-alert-${id}`,
    })
  } catch (e) {
    const code = (e as { code?: string }).code
    // Domain not yet verified / emails disabled: the submission is already saved,
    // so report it as skipped instead of failing the visitor's request.
    if (code === 'domain_not_verified' || code === 'emails_disabled') {
      console.warn('email skipped:', code)
      return json({ ok: true, emailed: false, reason: code })
    }
    console.error('send failed', (e as Error).message)
    return json({ error: 'send failed' }, 500)
  }
  return json({ ok: true })
})
