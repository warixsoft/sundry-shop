insert into public.products (id, name, category, price_cents, in_stock) values
  ('aaaa1111-1111-4111-8111-111111111111', 'Ortiz sardines', 'tins', 480, true),
  ('bbbb2222-2222-4222-8222-222222222222', 'Campanini pasta', 'dry', 320, true),
  ('cccc3333-3333-4333-8333-333333333333', 'Early Harvest oil', 'oil', 1800, true),
  ('dddd4444-4444-4444-8444-444444444444', 'Cultured butter', 'dairy', 650, true),
  ('eeee5555-5555-4555-8555-555555555555', 'Rancho Gordo beans', 'dry', 890, true),
  ('ffff6666-6666-4666-8666-666666666666', 'Smoked paprika', 'spice', 410, false);

insert into auth.users (
  instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, created_at, updated_at, confirmation_token, recovery_token
) values
(
  '00000000-0000-0000-0000-000000000000',
  '77777777-7777-4777-8777-777777777777',
  'authenticated', 'authenticated', 'noah@sundry.test',
  crypt('sundry-noah', gen_salt('bf')),
  '2024-07-08 09:00:00+00',
  '{"provider":"email","providers":["email"]}',
  '{"full_name":"Noah Adeyemi"}',
  '2024-07-08 09:00:00+00', '2024-07-08 09:00:00+00', '', ''
),
(
  '00000000-0000-0000-0000-000000000000',
  '88888888-8888-4888-8888-888888888888',
  'authenticated', 'authenticated', 'packing@sundry.test',
  crypt('sundry-pack', gen_salt('bf')),
  '2024-07-08 09:02:00+00',
  '{"provider":"email","providers":["email"]}',
  '{"full_name":"Packing","role":"staff"}',
  '2024-07-08 09:02:00+00', '2024-07-08 09:02:00+00', '', ''
)
on conflict (id) do nothing;
