-- Run once in the Supabase SQL editor, after the first successful deploy.

-- Public bucket for car photos (uploads happen server-side only).
insert into storage.buckets (id, name, public)
values ('car-images', 'car-images', true)
on conflict (id) do nothing;

-- Block Supabase's public REST API from the app tables. Prisma is unaffected.
alter table "User" enable row level security;
alter table "Car" enable row level security;
alter table "DealershipInfo" enable row level security;
alter table "WorkingHour" enable row level security;
alter table "UserSavedCar" enable row level security;
alter table "TestDriveBooking" enable row level security;
alter table "_prisma_migrations" enable row level security;

-- Default dealership and opening hours so test drives can be booked.
insert into "DealershipInfo" (id, "updatedAt")
select 'default', now() where not exists (select 1 from "DealershipInfo");

insert into "WorkingHour" (id, "dealershipId", "dayOfWeek", "openTime", "closeTime", "isOpen", "updatedAt")
select gen_random_uuid()::text, d.id, day, '09:00', '18:00', day <> 'SUNDAY', now()
from (select id from "DealershipInfo" limit 1) d,
     unnest(enum_range(null::"DayOfWeek")) as day
on conflict ("dealershipId", "dayOfWeek") do nothing;

-- After signing up on the live site, make yourself an admin:
-- update "User" set role = 'ADMIN' where email = 'you@example.com';
