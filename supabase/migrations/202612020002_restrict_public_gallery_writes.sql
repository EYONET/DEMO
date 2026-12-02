revoke all on
  public.homepage_gallery_images,
  public.homepage_before_after_pairs
from public, anon;

grant select on
  public.homepage_gallery_images,
  public.homepage_before_after_pairs
to anon;
