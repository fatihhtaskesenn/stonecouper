export const LOCAL_ADMIN_COOKIE = "sc_admin_session";
export const LOCAL_ADMIN_TOKEN = "sc_local_admin_authorized_v1";

export function getLocalAdminCredentials() {
  return {
    email: process.env.ADMIN_EMAIL || "admin@stonecouper.com",
    password: process.env.ADMIN_PASSWORD || "stonecouper2026",
  };
}
