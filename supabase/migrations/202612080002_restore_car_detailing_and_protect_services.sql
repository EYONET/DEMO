-- 1) Restore the Car Detailing service that was deleted from the CMS.
--    Does nothing if the row already exists.
insert into public.services (
  slug, category, title, summary, description, sort_order, status
)
values (
  'car-detailing',
  'car_detailing',
  'Car Detailing',
  'Service details are being confirmed. Contact the team to discuss your needs.',
  'Contact the team to discuss the service you need. The requested scope and availability will be confirmed with you. An inquiry is not an appointment.',
  7,
  'published'
)
on conflict (slug) do nothing;

-- 2) Stop the seven built-in services from being deleted.
--    They are linked from the nav, footer and homepage; deleting one breaks those links.
--    Archive or unpublish a service instead of deleting it.
create or replace function public.prevent_core_service_delete()
returns trigger
language plpgsql
as $$
begin
  if old.slug in (
    'commercial-cleaning',
    'carpet-cleaning',
    'upholstery-cleaning',
    'move-in-move-out-cleaning',
    'residential-deep-cleaning',
    'post-construction-cleaning',
    'car-detailing'
  ) then
    raise exception 'The built-in service "%" cannot be deleted. Archive it instead.', old.slug
      using errcode = 'P0001';
  end if;
  return old;
end;
$$;

drop trigger if exists protect_core_services on public.services;
create trigger protect_core_services
  before delete on public.services
  for each row execute function public.prevent_core_service_delete();
