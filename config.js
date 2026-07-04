// SmartClass 3/10 — configuration
// NOTE: The publishable/anon key is SAFE to expose publicly.
// Real security is enforced by Supabase Row Level Security (see database).
window.SMARTCLASS_CONFIG = {
  SUPABASE_URL: "https://qhpuclassinuslchioju.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_HXoHnNa15cQuuYrAI4XqhA_-sXP_fIB",

  // Fake-email domain: username "somchai" -> "somchai@wsk310.com"
  // NOTE: must be a domain Supabase Auth accepts (.local is rejected).
  FAKE_EMAIL_DOMAIN: "wsk310.com",

  // Base URL where the site is deployed. QR codes point here so a scan on any
  // phone opens the production scoring page. Update if the deploy path changes.
  BASE_URL: "https://mrkritsanajiatha-art.github.io/3-10",
};
