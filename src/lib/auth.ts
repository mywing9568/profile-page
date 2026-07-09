export const ADMIN_SESSION_COOKIE = "admin_session";

function getSecret() {
  return process.env.ADMIN_PASSWORD ?? "change-me-1234";
}

export function getAdminPassword() {
  return process.env.ADMIN_PASSWORD ?? "change-me-1234";
}

async function sha256Hex(input: string) {
  const data = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function makeSessionToken() {
  return sha256Hex(`admin-authenticated:${getSecret()}`);
}

export async function isValidSessionToken(token: string | undefined | null) {
  if (!token) return false;
  const expected = await makeSessionToken();
  if (token.length !== expected.length) return false;
  let mismatch = 0;
  for (let i = 0; i < token.length; i++) {
    mismatch |= token.charCodeAt(i) ^ expected.charCodeAt(i);
  }
  return mismatch === 0;
}
