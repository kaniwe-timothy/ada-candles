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
  ('Christmas offer: 15% off', 'All fragrance oils and starter kits, 1 to 31 December.', 'https://images.pexels.com/photos/6333008/pexels-photo-6333008.jpeg?auto=compress&cs=tinysrgb&w=800', true, 0),
  ('Merry Christmas', 'Thank you for making candles with us this year.', 'https://images.pexels.com/photos/10637819/pexels-photo-10637819.jpeg?auto=compress&cs=tinysrgb&w=800', false, 1),
  ('Candle-making classes', 'Candle making, scents and anything about candles, any day, any time. Ask on WhatsApp for the price, and we will give you a day and time to come.', 'https://images.pexels.com/photos/34241287/pexels-photo-34241287.jpeg?auto=compress&cs=tinysrgb&w=800', true, 2),
  ('Eid Mubarak', 'Wishing you and your family peace, joy and light.', 'https://images.pexels.com/photos/2233399/pexels-photo-2233399.jpeg?auto=compress&cs=tinysrgb&w=800', false, 3)
) as v where not exists (select 1 from public.offers);

insert into public.products (id, cat, name, unit, price, descr, tag, img, sort) values
  ('w1', 'wax', 'Soy wax flakes, container blend', '1 kg bag', 28000, 'Natural soy wax for poured candles. Creamy finish, good scent throw. Melt point about 50°C.', 'Best seller', 'https://images.pexels.com/photos/8272391/pexels-photo-8272391.jpeg?auto=compress&cs=tinysrgb&w=800', 0),
  ('w2', 'wax', 'Soy wax flakes, container blend', '5 kg bag', 125000, 'The same container soy wax in a bulk bag for regular makers.', null, 'https://images.pexels.com/photos/5760814/pexels-photo-5760814.jpeg?auto=compress&cs=tinysrgb&w=800', 1),
  ('w3', 'wax', 'Paraffin wax slab, fully refined', '1 kg slab', 15000, 'Fully refined paraffin for bright colour and strong scent throw. Melt point 58 to 60°C.', null, 'https://images.pexels.com/photos/754062/pexels-photo-754062.jpeg?auto=compress&cs=tinysrgb&w=800', 2),
  ('w4', 'wax', 'Pure beeswax pellets', '500 g bag', 32000, 'Yellow beeswax pellets for pillars, tapers or blending with soy.', null, 'https://images.pexels.com/photos/11721808/pexels-photo-11721808.jpeg?auto=compress&cs=tinysrgb&w=800', 3),
  ('w5', 'wax', 'Coconut-soy wax blend', '1 kg bag', 36000, 'Smooth, slow-burning blend with excellent fragrance throw.', 'New', 'https://images.pexels.com/photos/5933781/pexels-photo-5933781.jpeg?auto=compress&cs=tinysrgb&w=800', 4),
  ('w6', 'wax', 'Pillar blend wax', '1 kg bag', 22000, 'Harder blend that releases cleanly from moulds for free-standing candles.', null, 'https://images.pexels.com/photos/10012665/pexels-photo-10012665.jpeg?auto=compress&cs=tinysrgb&w=800', 5),
  ('w7', 'wax', 'Clear gel wax', '500 g tub', 26000, 'Transparent gel for decorative candles with embeds.', null, 'https://images.pexels.com/photos/5933686/pexels-photo-5933686.jpeg?auto=compress&cs=tinysrgb&w=800', 6),
  ('k1', 'wick', 'Pre-tabbed cotton wicks, 15 cm', 'Pack of 100', 18000, 'Waxed cotton wicks with metal tabs for candles 6 to 8 cm wide.', 'Best seller', 'https://images.pexels.com/photos/5760780/pexels-photo-5760780.jpeg?auto=compress&cs=tinysrgb&w=800', 7),
  ('k2', 'wick', 'Pre-tabbed cotton wicks, 20 cm', 'Pack of 100', 22000, 'Longer pre-tabbed wicks for tall pours, 7 to 9 cm wide.', null, 'https://images.pexels.com/photos/7234631/pexels-photo-7234631.jpeg?auto=compress&cs=tinysrgb&w=800', 8),
  ('k3', 'wick', 'Wooden crackling wicks, 13 mm', 'Pack of 50', 30000, 'Wooden wicks with clips, for a soft crackle as they burn.', null, 'https://images.pexels.com/photos/6755741/pexels-photo-6755741.jpeg?auto=compress&cs=tinysrgb&w=800', 9),
  ('k4', 'wick', 'Braided cotton wick spool', '30 m spool', 25000, 'Square-braid wick for pillars and tapers. Cut to length.', null, 'https://images.pexels.com/photos/7234485/pexels-photo-7234485.jpeg?auto=compress&cs=tinysrgb&w=800', 10),
  ('k5', 'wick', 'Wick stickers', 'Sheet of 100', 8000, 'Heat-resistant glue dots that hold wick tabs in place.', null, 'https://images.pexels.com/photos/7234520/pexels-photo-7234520.jpeg?auto=compress&cs=tinysrgb&w=800', 11),
  ('f1', 'frag', 'Vanilla bean fragrance oil', '100 ml', 24000, 'Warm vanilla. Candle-safe, use at 6 to 10% of wax weight.', 'Best seller', 'https://images.pexels.com/photos/35909808/pexels-photo-35909808.jpeg?auto=compress&cs=tinysrgb&w=800', 12),
  ('f2', 'frag', 'Lavender fragrance oil', '100 ml', 24000, 'Clean lavender. Candle-safe, use at 6 to 10%.', null, 'https://images.pexels.com/photos/9898737/pexels-photo-9898737.jpeg?auto=compress&cs=tinysrgb&w=800', 13),
  ('f3', 'frag', 'Sandalwood and amber fragrance oil', '100 ml', 27000, 'Woody, resinous blend. Candle-safe, use at 6 to 10%.', null, 'https://images.pexels.com/photos/40557468/pexels-photo-40557468.jpeg?auto=compress&cs=tinysrgb&w=800', 14),
  ('f4', 'ess', 'Lemongrass essential oil', '50 ml', 20000, 'Pure lemongrass oil. Fresh and citrusy.', null, 'https://images.pexels.com/photos/5682715/pexels-photo-5682715.jpeg?auto=compress&cs=tinysrgb&w=800', 15),
  ('f5', 'ess', 'Eucalyptus essential oil', '50 ml', 19000, 'Pure eucalyptus oil. Sharp and clean.', null, 'https://images.pexels.com/photos/4084631/pexels-photo-4084631.jpeg?auto=compress&cs=tinysrgb&w=800', 16),
  ('d1', 'dye', 'Candle dye chips, 12 colours', 'Box of 12', 20000, 'Concentrated dye chips. One chip colours about 1 kg of wax.', null, 'https://images.pexels.com/photos/34416864/pexels-photo-34416864.jpeg?auto=compress&cs=tinysrgb&w=800', 17),
  ('d2', 'dye', 'Liquid candle dye, red', '30 ml', 9000, 'Few drops per kilo. Mixes evenly in soy and paraffin.', null, 'https://images.pexels.com/photos/5933693/pexels-photo-5933693.jpeg?auto=compress&cs=tinysrgb&w=800', 18),
  ('d3', 'dye', 'Liquid candle dye, blue', '30 ml', 9000, 'Few drops per kilo. Mixes evenly in soy and paraffin.', null, 'https://images.pexels.com/photos/7234523/pexels-photo-7234523.jpeg?auto=compress&cs=tinysrgb&w=800', 19),
  ('a1', 'add', 'Stearic acid', '500 g bag', 14000, 'Hardens paraffin and makes colours more opaque. Add 5 to 10%.', null, 'https://images.pexels.com/photos/8272376/pexels-photo-8272376.jpeg?auto=compress&cs=tinysrgb&w=800', 20),
  ('a2', 'add', 'Vybar 103', '250 g bag', 18000, 'Improves scent retention and reduces mottling in pillars.', null, 'https://images.pexels.com/photos/6755744/pexels-photo-6755744.jpeg?auto=compress&cs=tinysrgb&w=800', 21),
  ('a3', 'add', 'UV inhibitor', '50 g', 15000, 'Helps stop coloured candles fading in light.', null, 'https://images.pexels.com/photos/374681/pexels-photo-374681.jpeg?auto=compress&cs=tinysrgb&w=800', 22),
  ('t1', 'tool', 'Wax melting pitcher, 1.5 litre', 'Each', 45000, 'Aluminium pouring pitcher for double-boiler melting.', null, 'https://images.pexels.com/photos/6755804/pexels-photo-6755804.jpeg?auto=compress&cs=tinysrgb&w=800', 23),
  ('t2', 'tool', 'Digital thermometer', 'Each', 30000, 'Probe thermometer for checking melt and pour temperatures.', null, 'https://images.pexels.com/photos/8271829/pexels-photo-8271829.jpeg?auto=compress&cs=tinysrgb&w=800', 24),
  ('t3', 'tool', 'Wick centring bars', 'Pack of 10', 10000, 'Metal bars that keep wicks straight while wax sets.', null, 'https://images.pexels.com/photos/6755809/pexels-photo-6755809.jpeg?auto=compress&cs=tinysrgb&w=800', 25),
  ('t4', 'tool', 'Heat gun', 'Each', 85000, 'Smooths tops and removes sink holes after cooling.', null, 'https://images.pexels.com/photos/7004669/pexels-photo-7004669.jpeg?auto=compress&cs=tinysrgb&w=800', 26),
  ('s1', 'kit', 'Beginner soy candle kit', 'Kit', 120000, '2 kg soy wax, 20 wicks, two fragrance oils, dye chips, thermometer and pitcher. Bring your own containers.', 'Gift idea', 'https://images.pexels.com/photos/6831672/pexels-photo-6831672.jpeg?auto=compress&cs=tinysrgb&w=800', 27)
on conflict (id) do nothing;

-- Done. You should see "Success. No rows returned".
