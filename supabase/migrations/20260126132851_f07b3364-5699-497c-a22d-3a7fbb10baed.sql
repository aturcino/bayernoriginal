-- Fix security warning 1: Set search_path on update_updated_at_column function
create or replace function public.update_updated_at_column()
returns trigger
language plpgsql
security invoker
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- Fix security warning 2: Make analytics insert policy more restrictive
-- Drop the overly permissive policy
drop policy if exists "Anyone can insert analytics" on public.analytics_events;

-- Create a more controlled policy that still allows anonymous tracking
-- but validates the event_type constraint at the policy level
create policy "Valid analytics events can be inserted"
  on public.analytics_events for insert
  with check (
    event_type in ('view', 'click', 'affiliate_click')
    and (brand_id is not null or product_id is not null)
  );