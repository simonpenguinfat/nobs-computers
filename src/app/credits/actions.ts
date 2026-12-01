"use server";

import { recordDonation } from "@/lib/donations";

export type CreditResult = { ok: boolean };

// Called from the Credits page. Records the donor in the admin-only log.
// Never throws to the client; the card still shows even if logging fails.
export async function submitDonation(
  _prev: CreditResult,
  formData: FormData
): Promise<CreditResult> {
  const name = String(formData.get("name") ?? "");
  const parts = String(formData.get("parts") ?? "");
  if (!name.trim()) return { ok: false };
  return recordDonation({ name, parts });
}
