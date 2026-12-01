import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { getUserRole } from "@/lib/auth";
import { listDonations } from "@/lib/donations";

export const metadata: Metadata = { title: "Donor log — Admin" };

// Admin-only. Guarded by role here, and the donations table's row-level security
// means the query returns nothing to anyone who isn't a builder, even if this guard changed.
export default async function AdminDonationsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");
  const role = await getUserRole(supabase, user);
  if (role !== "builder") redirect("/buyer");

  const donations = await listDonations();

  return (
    <div className="min-h-screen bg-neutral-50">
      <header className="border-b border-border bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <h1 className="font-bold text-neutral-950">Donor log</h1>
          <Link href="/admin" className="text-sm text-neutral-600 hover:text-neutral-950">
            &larr; Admin
          </Link>
        </div>
      </header>
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <p className="text-sm text-neutral-500 mb-4">
          {donations.length} donation{donations.length === 1 ? "" : "s"} logged. Visible to admins only.
        </p>
        {donations.length === 0 ? (
          <div className="rounded-xl border border-border bg-white p-6 text-neutral-600">
            <p>No donations logged yet.</p>
            <p className="mt-2 text-sm text-neutral-500">
              If you just set this up, make sure <code className="px-1 bg-neutral-100 rounded">supabase/donations.sql</code> has been run in the Supabase SQL editor.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-border bg-white">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-neutral-500 border-b border-border">
                  <th className="p-3 font-medium">Name</th>
                  <th className="p-3 font-medium">Donated</th>
                  <th className="p-3 font-medium whitespace-nowrap">When</th>
                </tr>
              </thead>
              <tbody>
                {donations.map((d) => (
                  <tr key={d.id} className="border-b border-border last:border-0 align-top">
                    <td className="p-3 font-medium text-neutral-950">{d.name}</td>
                    <td className="p-3 text-neutral-600">{d.parts ?? "—"}</td>
                    <td className="p-3 text-neutral-500 whitespace-nowrap">
                      {new Date(d.created_at).toISOString().slice(0, 16).replace("T", " ")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}
