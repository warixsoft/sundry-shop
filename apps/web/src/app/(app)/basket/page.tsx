import { placeOrder } from "../actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/server";
import { formatCents } from "@/lib/money";

export default async function BasketPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: products } = await supabase.from("products").select("*").eq("in_stock", true).order("name");
  const { data: orders } = await supabase.from("orders").select("*").eq("user_id", user!.id).order("created_at", { ascending: false });

  return (
    <div className="mx-auto max-w-md">
      <h1 className="font-serif text-4xl">Basket</h1>
      <p className="mt-2 text-sm text-sun-ink/60">One product at a time. We bag it at the counter.</p>
      <form action={placeOrder} className="mt-8 space-y-4">
        <label className="block text-sm">
          From the shelf
          <select name="product" className="mt-1 h-10 w-full rounded-md border border-sun-ink/15 bg-white px-3 text-sm" required>
            {(products || []).map((d) => (
              <option key={d.id} value={d.id}>{d.name} · {formatCents(d.price_cents)}</option>
            ))}
          </select>
        </label>
        <label className="block text-sm">
          Qty
          <Input name="qty" type="number" min={1} defaultValue={1} required className="mt-1" />
        </label>
        <Button type="submit">Place the order</Button>
      </form>
      <ul className="mt-10 space-y-2 text-sm text-sun-ink/60">
        {(orders || []).map((o) => (
          <li key={o.id}>{o.status} · {new Date(o.created_at).toLocaleDateString("en-GB")}</li>
        ))}
      </ul>
    </div>
  );
}
