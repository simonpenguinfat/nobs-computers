import { createClient } from "@/lib/supabase/server";

export type Donation = {
  id: string;
  name: string;
  parts: string | null;
  note: string | null;
  created_at: string;
};

function tidy(v: unknown, max: number): string {
  return String(v ?? "")
    // strip control characters; real text is stored, React escapes it on render
    .replace(/[\u0000-\u001f\u007f]/g, "")
    .trim()
    .slice(0, max);
}

/**
 * Add a donor to the credit log. Fails quietly (returns ok:false) if the
 * donations table/policies aren't set up yet, so the public page never errors.
 */
export async function recordDonation(input: {
  name: string;
  parts?: string;
  note?: string;
}): Promise<{ ok: boolean }> {
  const name = tidy(input.name, 40);
  if (!name) return { ok: false };
  const parts = tidy(input.parts, 200) || null;
  const note = tidy(input.note, 300) || null;
  try {
    const supabase = await createClient();
    const { error } = await supabase.from("donations").insert({ name, parts, note });
    return { ok: !error };
  } catch {
    return { ok: false };
  }
}

/**
 * Admin-only donor log. Row-level security returns rows only to a builder session;
 * the admin page also guards the route by role. Returns [] on any error.
 */
export async function listDonations(): Promise<Donation[]> {
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("donations")
      .select("id,name,parts,note,created_at")
      .order("created_at", { ascending: false })
      .limit(2000);
    return (data as Donation[]) ?? [];
  } catch {
    return [];
  }
}
