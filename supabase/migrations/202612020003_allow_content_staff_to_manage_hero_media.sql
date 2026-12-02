create policy "Content staff can delete homepage hero media"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'site-media'
    and name like 'homepage/hero/%'
    and (select private.has_staff_role(array['admin', 'content_editor']::public.staff_role[]))
  );
