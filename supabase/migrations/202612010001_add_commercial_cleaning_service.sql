insert into public.services as current_service (
  slug,
  category,
  title,
  summary,
  description,
  sort_order,
  status
)
values (
  'commercial-cleaning',
  'commercial',
  'Commercial Cleaning',
  'Commercial cleaning service details are being confirmed. Contact the team to discuss your needs.',
  'Share the details of your commercial cleaning request with the team. The requested scope and availability will be confirmed with you. An inquiry is not an appointment.',
  1,
  'published'
)
on conflict (slug) do update
set category = excluded.category,
    title = excluded.title,
    summary = case
      when current_service.summary in (
        'A workplace-cleaning service option. Confirm service details with the business.',
        'Service details are being confirmed. Contact the team to discuss your needs.'
      ) then excluded.summary
      else current_service.summary
    end,
    description = case
      when current_service.description in (
        'This demo listing is sample content only. Final cleaning scope, availability, and details must be confirmed with the business.',
        'Contact the team to discuss the service you need. The requested scope and availability will be confirmed with you. An inquiry is not an appointment.'
      ) then excluded.description
      else current_service.description
    end,
    sort_order = excluded.sort_order,
    status = excluded.status,
    updated_at = now();

update public.services
set sort_order = case slug
      when 'commercial-cleaning' then 1
      when 'carpet-cleaning' then 2
      when 'upholstery-cleaning' then 3
      when 'move-in-move-out-cleaning' then 4
      when 'residential-deep-cleaning' then 5
      when 'post-construction-cleaning' then 6
      when 'car-detailing' then 7
    end,
    updated_at = now()
where slug in (
  'commercial-cleaning',
  'carpet-cleaning',
  'upholstery-cleaning',
  'move-in-move-out-cleaning',
  'residential-deep-cleaning',
  'post-construction-cleaning',
  'car-detailing'
);

update public.site_settings
set value = jsonb_set(
      value,
      '{introduction}',
      to_jsonb(
        'Explore Commercial Cleaning, Carpet Cleaning, Upholstery Cleaning, Move-in / Move-out Cleaning, Residential Deep Cleaning, Post-Construction Cleaning, and Car Detailing. Share your request with the team to discuss service details.'::text
      ),
      true
    ),
    updated_at = now()
where key = 'home_copy'
  and value ->> 'introduction' in (
    'Explore Car Detailing, Carpet Cleaning, Upholstery Cleaning, Move-in / Move-out Cleaning, Residential Deep Cleaning, and Post-Construction Cleaning. Share your request with the team to discuss service details.',
    'Explore Car Detailing, Carpet Cleaning, Upholstery Cleaning, Move-in / Move-out Cleaning, Residential Deep Cleaning, Post-Construction Cleaning, Light Cleaning, and Deep Cleaning. Share your request with the team to discuss service details.'
  );
