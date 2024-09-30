# Sundry

Neighbourhood grocer in Peckham. Dry goods, tins, oil. You order from the shelf. Someone bags it.

![Landing](docs/landing.png)

What is in:

![Shelf](docs/shelf.png)

Web is `apps/web`. Phone is `apps/mobile`. SQL is in `supabase/`. Stripe is not live. The till is still the till.

## Run

```
cp .env.example apps/web/.env.local
cd apps/web && npm install && npm run dev
```

```
cd apps/mobile
flutter pub get
flutter run --dart-define=SUPABASE_URL=... --dart-define=SUPABASE_ANON_KEY=...
```

After `seed.sql`:

- `noah@sundry.test` / `sundry-noah` — shopper
- `packing@sundry.test` / `sundry-pack` — staff
