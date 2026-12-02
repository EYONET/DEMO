revoke delete on public.inquiries from anon, authenticated;

grant delete on public.inquiries to authenticated;

drop policy if exists "Admins can delete inquiries" on public.inquiries;

create policy "Admins can delete inquiries"
  on public.inquiries for delete to authenticated
  using (
    (select private.has_staff_role(array['admin']::public.staff_role[]))
  );
