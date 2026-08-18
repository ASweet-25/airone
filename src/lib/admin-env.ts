/**
 * Which Stripe environment the internal dashboard reads from.
 * Defaults to live so the portal shows real orders; the toggle lets us drop
 * back to the test environment when verifying checkout changes.
 */
export type AdminStripeEnv = "sandbox" | "live";

const KEY = "airone_admin_stripe_env";

export function getAdminEnv(): AdminStripeEnv {
  if (typeof window === "undefined") return "live";
  return window.sessionStorage.getItem(KEY) === "sandbox" ? "sandbox" : "live";
}

export function setAdminEnv(env: AdminStripeEnv): void {
  if (typeof window === "undefined") return;
  window.sessionStorage.setItem(KEY, env);
}
