/**
 * Preview deployments (the separate link used for the 2027 rework) share the
 * production database, so they can see real leads, mentors and students.
 * Nothing that reaches a real person may be sent from there: WhatsApp,
 * email and calendar invitations are all skipped when this is true.
 *
 * VERCEL_ENV is set by Vercel: "production" | "preview" | "development".
 */
export const OUTBOUND_DISABLED = process.env.VERCEL_ENV === "preview";

export const OUTBOUND_DISABLED_ERROR = "Pengiriman dimatikan di link preview";
