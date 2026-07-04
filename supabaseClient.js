// SmartClass 3/10 — shared Supabase client + helpers
// Requires: config.js and @supabase/supabase-js UMD loaded before this file.
(function () {
  const cfg = window.SMARTCLASS_CONFIG;
  // supabase-js UMD exposes a global `supabase` with createClient.
  const sb = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY);

  // username -> fake email
  function usernameToEmail(username) {
    return `${String(username).trim().toLowerCase()}@${cfg.FAKE_EMAIL_DOMAIN}`;
  }

  async function getSession() {
    const { data } = await sb.auth.getSession();
    return data.session;
  }

  async function isAdmin() {
    const session = await getSession();
    if (!session) return false;
    const { data, error } = await sb
      .from("admin_users")
      .select("user_id")
      .eq("user_id", session.user.id)
      .maybeSingle();
    if (error) return false;
    return !!data;
  }

  // Redirect to login if not authenticated. Returns the session.
  async function requireAuth() {
    const session = await getSession();
    if (!session) {
      window.location.href = "login.html";
      return null;
    }
    return session;
  }

  // Require an admin session; otherwise redirect. Returns session or null.
  async function requireAdmin() {
    const session = await requireAuth();
    if (!session) return null;
    if (!(await isAdmin())) {
      alert("เฉพาะครูเท่านั้นที่เข้าหน้านี้ได้");
      window.location.href = "profile.html";
      return null;
    }
    return session;
  }

  async function logout() {
    await sb.auth.signOut();
    window.location.href = "login.html";
  }

  window.SmartClass = {
    sb,
    cfg,
    usernameToEmail,
    getSession,
    isAdmin,
    requireAuth,
    requireAdmin,
    logout,
  };
})();
