import { redirect } from "next/navigation";
import { signOut } from "../actions";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/server";

export default async function SettingsPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user!.id).single();
  return (
    <div className="mx-auto max-w-md space-y-4">
      <h1 className="font-serif text-4xl">You</h1>
      <p>{profile?.full_name}</p>
      <p className="text-sm text-sun-ink/60">{profile?.email}</p>
      <form action={async () => { "use server"; await signOut(); redirect("/login"); }}>
        <Button type="submit" variant="outline">Sign out</Button>
      </form>
    </div>
  );
}
