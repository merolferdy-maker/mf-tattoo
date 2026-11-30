// Single-user mode: no authentication required
// Returns a fixed user ID. Ensure this user exists in the DB (see scripts/ensure-default-user.mjs)
export const DEFAULT_USER_ID = "cmwhphcmd0000hejcw04u6vcg";

export async function requireUser() {
  return DEFAULT_USER_ID;
}

export async function currentUser() {
  return DEFAULT_USER_ID;
}
