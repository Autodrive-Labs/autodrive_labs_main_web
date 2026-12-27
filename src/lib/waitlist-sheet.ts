const TIMEOUT_MS = 15_000;

/**
 * Adds an email to the waitlist Google Sheet through the Apps Script web app in
 * scripts/waitlist-sheet.gs. Throws unless the script confirms the save.
 * Retrying is safe: the script skips emails that are already listed.
 */
export async function saveSignup(email: string): Promise<void> {
  const url = process.env.WAITLIST_SHEET_URL;
  const secret = process.env.WAITLIST_SHEET_SECRET;
  if (!url || !secret) {
    throw new Error("WAITLIST_SHEET_URL or WAITLIST_SHEET_SECRET is not set");
  }

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, secret }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });

  // Apps Script answers 200 even for failures, and a wrongly deployed script
  // returns an HTML sign-in page, so only an explicit { ok: true } counts.
  const text = await response.text();
  let result: { ok?: boolean; error?: string } | null = null;
  try {
    result = JSON.parse(text);
  } catch {
    // Not JSON; reported below.
  }

  if (!response.ok || result?.ok !== true) {
    throw new Error(
      `Waitlist sheet replied ${response.status}: ${result?.error ?? "unexpected response"}`
    );
  }
}
