import { createClient } from "@/lib/supabase/server";
import { formatCents } from "@/lib/money";

export default async function HomePage() {
  const supabase = createClient();
  const { data: rows } = await supabase.from("products").select("*").order("name");

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="font-serif text-4xl">On the shelf</h1>
      <ul className="mt-8 space-y-3">
        {(rows || []).map((r) => (
          <li key={r.id} className="rounded-xl bg-white p-5">
            <p className="font-serif text-xl">{r.name}</p>
            <p className="text-sm text-sun-ink/60">
              {r.category} · {formatCents(r.price_cents)}
              {r.in_stock ? "" : " · gone"}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
