import Link from "next/link";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-sun-cream">
      <header className="mx-auto flex max-w-4xl items-center justify-between px-6 py-6">
        <span className="font-serif text-2xl text-sun-ink">Sundry</span>
        <Link href="/login" className="text-sm text-sun-ink">
          Sign in
        </Link>
      </header>
      <section className="mx-auto max-w-4xl px-6 pb-24 pt-10">
        <p className="text-xs uppercase tracking-[0.2em] text-sun-paprika">Peckham · Open Tue–Sun</p>
        <h1 className="mt-3 max-w-xl font-serif text-5xl text-sun-ink">
          Dry goods, tins, and the good olive oil.
        </h1>
        <p className="mt-5 max-w-md text-sun-ink/70">
          A shop you can walk. This is the list for when you cannot. Card is still the till by the door.
        </p>
        <div className="mt-8 flex gap-3">
          <Link href="/signup" className="rounded-md bg-sun-paprika px-5 py-2.5 text-sm text-white">
            Shop the shelf
          </Link>
          <Link href="/login" className="rounded-md border border-sun-ink/20 px-5 py-2.5 text-sm">
            I pack orders
          </Link>
        </div>
      </section>
    </main>
  );
}
