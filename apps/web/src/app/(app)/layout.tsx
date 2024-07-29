import { redirect } from "next/navigation";
import { Header } from "@/components/header";
import { MobileNav } from "@/components/mobile-nav";
import { Sidebar } from "@/components/sidebar";
import { createClient } from "@/lib/supabase/server";

type Profile = { id: string; full_name: string; email: string | null; role: "shopper" | "staff" };

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { data: profile } = await supabase.from("profiles").select("id, full_name, email, role").eq("id", user.id).single();
  if (!profile) redirect("/login");
  const typed = profile as Profile;
  return (
    <div className="flex min-h-screen bg-sun-cream">
      <Sidebar staff={typed.role === "staff"} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Header name={typed.full_name} />
        <div className="flex-1 px-4 py-6 pb-20 md:px-8 md:pb-6">{children}</div>
        <MobileNav />
      </div>
    </div>
  );
}
