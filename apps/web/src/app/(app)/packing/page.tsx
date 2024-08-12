import { redirect } from "next/navigation";
import { format, parseISO } from "date-fns";
import { createClient } from "@/lib/supabase/server";
import { formatCents } from "@/lib/money";

export default async function PackingPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: me } = await supabase.from("profiles").select("role").eq("id", user!.id).single();
  if (me?.role !== "staff") redirect("/home");
  const { data: rows } = await supabase.from("orders").select("*").eq("status", "placed").order("created_at");
  const { data: people } = await supabase.from("profiles").select("id, full_name");
  const { data: items } = await supabase.from("order_items").select("*");
  const names = new Map((people || []).map((p) => [p.id, p.full_name]));

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="font-serif text-4xl">Packing</h1>
      <table className="mt-8 w-full bg-white text-left text-sm">
        <thead className="text-xs uppercase tracking-wider text-sun-ink/50">
          <tr>
            <th className="px-4 py-3">When</th>
            <th className="px-4 py-3">Who</th>
            <th className="px-4 py-3">Lines</th>
          </tr>
        </thead>
        <tbody>
          {(rows || []).map((r) => {
            const lines = (items || []).filter((i) => i.order_id === r.id);
            const total = lines.reduce((n, i) => n + i.price_cents * i.qty, 0);
            return (
              <tr key={r.id} className="border-t border-sun-ink/10">
                <td className="px-4 py-3">{format(parseISO(r.created_at), "EEE d MMM HH:mm")}</td>
                <td className="px-4 py-3">{names.get(r.user_id) || r.user_id}</td>
                <td className="px-4 py-3 text-sun-ink/60">{lines.length} · {formatCents(total)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
