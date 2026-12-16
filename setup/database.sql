-- =====================================================================
-- ADA CANDLES: database setup for Supabase (free plan)
-- Paste ALL of this into Supabase > SQL Editor > New query, then click Run.
-- Safe to run more than once.
-- =====================================================================

-- 1. Tables ------------------------------------------------------------
create table if not exists public.offers (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  text text,
  img text,
  button boolean not null default false,
  sort int not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id text primary key,
  cat text not null check (cat in ('wax','wick','frag','ess','dye','add','tool','kit')),
  name text not null,
  unit text,
  price int not null default 0,
  descr text,
  tag text,
  img text,
  sort int not null default 0,
  active boolean not null default true
);

-- 2. Who can do what ----------------------------------------------------
-- Everyone can READ. Only signed-in shop staff can ADD, CHANGE or DELETE.
alter table public.offers enable row level security;
alter table public.products enable row level security;

drop policy if exists "Anyone can read offers" on public.offers;
create policy "Anyone can read offers" on public.offers for select using (true);
drop policy if exists "Staff manage offers" on public.offers;
create policy "Staff manage offers" on public.offers for all to authenticated using (true) with check (true);

drop policy if exists "Anyone can read products" on public.products;
create policy "Anyone can read products" on public.products for select using (true);
drop policy if exists "Staff manage products" on public.products;
create policy "Staff manage products" on public.products for all to authenticated using (true) with check (true);

-- 3. Picture storage ----------------------------------------------------
insert into storage.buckets (id, name, public) values ('images', 'images', true)
on conflict (id) do nothing;

drop policy if exists "Staff upload images" on storage.objects;
create policy "Staff upload images" on storage.objects for insert to authenticated with check (bucket_id = 'images');
drop policy if exists "Staff change images" on storage.objects;
create policy "Staff change images" on storage.objects for update to authenticated using (bucket_id = 'images');
drop policy if exists "Staff delete images" on storage.objects;
create policy "Staff delete images" on storage.objects for delete to authenticated using (bucket_id = 'images');

-- 4. Starting content (the same as the website today) -------------------
insert into public.offers (title, text, img, button, sort) select * from (values
  ('Christmas offer: 15% off', 'All fragrance oils and starter kits, 1 to 31 December.', 'https://kaniwe-timothy.github.io/ada-candles/images/offers/christmas-offer.svg', true, 0),
  ('Merry Christmas', 'Thank you for making candles with us this year.', 'https://kaniwe-timothy.github.io/ada-candles/images/offers/merry-christmas.svg', false, 1),
  ('Candle-making class', 'Saturdays at 10 am in Room B18. All materials included.', 'https://kaniwe-timothy.github.io/ada-candles/images/offers/candle-class.svg', true, 2),
  ('Eid Mubarak', 'Wishing you and your family peace, joy and light.', 'https://kaniwe-timothy.github.io/ada-candles/images/offers/eid-mubarak.svg', false, 3)
) as v where not exists (select 1 from public.offers);

insert into public.products (id, cat, name, unit, price, descr, tag, sort) values
  ('w1', 'wax', 'Soy wax flakes, container blend', '1 kg bag', 28000, 'Natural soy wax for poured candles. Creamy finish, good scent throw. Melt point about 50°C.', 'Best seller', 0),
  ('w2', 'wax', 'Soy wax flakes, container blend', '5 kg bag', 125000, 'The same container soy wax in a bulk bag for regular makers.', null, 1),
  ('w3', 'wax', 'Paraffin wax slab, fully refined', '1 kg slab', 15000, 'Fully refined paraffin for bright colour and strong scent throw. Melt point 58 to 60°C.', null, 2),
  ('w4', 'wax', 'Pure beeswax pellets', '500 g bag', 32000, 'Yellow beeswax pellets for pillars, tapers or blending with soy.', null, 3),
  ('w5', 'wax', 'Coconut-soy wax blend', '1 kg bag', 36000, 'Smooth, slow-burning blend with excellent fragrance throw.', 'New', 4),
  ('w6', 'wax', 'Pillar blend wax', '1 kg bag', 22000, 'Harder blend that releases cleanly from moulds for free-standing candles.', null, 5),
  ('w7', 'wax', 'Clear gel wax', '500 g tub', 26000, 'Transparent gel for decorative candles with embeds.', null, 6),
  ('k1', 'wick', 'Pre-tabbed cotton wicks, 15 cm', 'Pack of 100', 18000, 'Waxed cotton wicks with metal tabs for candles 6 to 8 cm wide.', 'Best seller', 7),
  ('k2', 'wick', 'Pre-tabbed cotton wicks, 20 cm', 'Pack of 100', 22000, 'Longer pre-tabbed wicks for tall pours, 7 to 9 cm wide.', null, 8),
  ('k3', 'wick', 'Wooden crackling wicks, 13 mm', 'Pack of 50', 30000, 'Wooden wicks with clips, for a soft crackle as they burn.', null, 9),
  ('k4', 'wick', 'Braided cotton wick spool', '30 m spool', 25000, 'Square-braid wick for pillars and tapers. Cut to length.', null, 10),
  ('k5', 'wick', 'Wick stickers', 'Sheet of 100', 8000, 'Heat-resistant glue dots that hold wick tabs in place.', null, 11),
  ('f1', 'frag', 'Vanilla bean fragrance oil', '100 ml', 24000, 'Warm vanilla. Candle-safe, use at 6 to 10% of wax weight.', 'Best seller', 12),
  ('f2', 'frag', 'Lavender fragrance oil', '100 ml', 24000, 'Clean lavender. Candle-safe, use at 6 to 10%.', null, 13),
  ('f3', 'frag', 'Sandalwood and amber fragrance oil', '100 ml', 27000, 'Woody, resinous blend. Candle-safe, use at 6 to 10%.', null, 14),
  ('f4', 'ess', 'Lemongrass essential oil', '50 ml', 20000, 'Pure lemongrass oil. Fresh and citrusy.', null, 15),
  ('f5', 'ess', 'Eucalyptus essential oil', '50 ml', 19000, 'Pure eucalyptus oil. Sharp and clean.', null, 16),
  ('d1', 'dye', 'Candle dye chips, 12 colours', 'Box of 12', 20000, 'Concentrated dye chips. One chip colours about 1 kg of wax.', null, 17),
  ('d2', 'dye', 'Liquid candle dye, red', '30 ml', 9000, 'Few drops per kilo. Mixes evenly in soy and paraffin.', null, 18),
  ('d3', 'dye', 'Liquid candle dye, blue', '30 ml', 9000, 'Few drops per kilo. Mixes evenly in soy and paraffin.', null, 19),
  ('a1', 'add', 'Stearic acid', '500 g bag', 14000, 'Hardens paraffin and makes colours more opaque. Add 5 to 10%.', null, 20),
  ('a2', 'add', 'Vybar 103', '250 g bag', 18000, 'Improves scent retention and reduces mottling in pillars.', null, 21),
  ('a3', 'add', 'UV inhibitor', '50 g', 15000, 'Helps stop coloured candles fading in light.', null, 22),
  ('t1', 'tool', 'Wax melting pitcher, 1.5 litre', 'Each', 45000, 'Aluminium pouring pitcher for double-boiler melting.', null, 23),
  ('t2', 'tool', 'Digital thermometer', 'Each', 30000, 'Probe thermometer for checking melt and pour temperatures.', null, 24),
  ('t3', 'tool', 'Wick centring bars', 'Pack of 10', 10000, 'Metal bars that keep wicks straight while wax sets.', null, 25),
  ('t4', 'tool', 'Heat gun', 'Each', 85000, 'Smooths tops and removes sink holes after cooling.', null, 26),
  ('s1', 'kit', 'Beginner soy candle kit', 'Kit', 120000, '2 kg soy wax, 20 wicks, two fragrance oils, dye chips, thermometer and pitcher. Bring your own containers.', 'Gift idea', 27)
on conflict (id) do nothing;

-- Done. You should see "Success. No rows returned".
