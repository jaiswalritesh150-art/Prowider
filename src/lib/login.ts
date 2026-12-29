type Result = { ok?: boolean; error?: string | null } | undefined;
const offline = "Could not reach the server. Check your connection and try again.";

/** Returns null on success, otherwise a message. Never rejects or hangs. */
export async function attemptLogin(check: () => Promise<{ ok: boolean }>, signIn: () => Promise<Result>, ms = 15000): Promise<string | null> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const run = async () => {
    // next-auth leaves the page if its API is down, so check it first.
    if (!(await check()).ok) return offline;
    const r = await signIn();
    if (r?.ok && !r.error) return null;
    if (r?.error === "RATE_LIMITED") return "Too many attempts. Wait a minute and try again.";
    if (r?.error === "CredentialsSignin") return "Wrong email or password, or the account is not approved yet.";
    return "Sign-in failed on our side. Please try again.";
  };
  try {
    return await Promise.race([run(), new Promise<string>((done) => { timer = setTimeout(() => done(offline), ms); })]);
  } catch {
    return offline;
  } finally {
    clearTimeout(timer);
  }
}
