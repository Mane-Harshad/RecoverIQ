/**
 * Landing page configuration.
 *
 * BOOKING_EMAIL is the single place to change where walkthrough requests go.
 * The form builds a `mailto:` link; there is no hidden backend.
 */
export const BOOKING_EMAIL = "walkthrough@recoveriq.in";

export const APP_LINKS = {
  signIn: "/login",
  dashboard: "/dashboard",
  borrower: "/borrower",
} as const;

export const SITE_URL = "https://recoveriq.in";
