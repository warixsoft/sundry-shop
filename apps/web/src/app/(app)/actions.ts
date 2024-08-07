"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function placeOrder(formData: FormData) {
  const supabase = createClient();
  const product = String(formData.get("product") || "");
  const qty = Number(formData.get("qty") || 1);
  if (!product || !Number.isFinite(qty)) return;
  await supabase.rpc("place_order", { product, qty });
  revalidatePath("/home");
  revalidatePath("/basket");
}

export async function signOut() {
  const supabase = createClient();
  await supabase.auth.signOut();
}
