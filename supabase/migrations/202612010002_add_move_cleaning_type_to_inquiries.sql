alter table public.inquiries
add column move_cleaning_type text
constraint inquiries_move_cleaning_type_check
check (move_cleaning_type is null or move_cleaning_type in ('move_in', 'move_out', 'both'));
