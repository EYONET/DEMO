-- Adds the 'Assigned' inquiry status between Quoted and Scheduled (label only).
alter type public.inquiry_status add value if not exists 'assigned' after 'quoted';
