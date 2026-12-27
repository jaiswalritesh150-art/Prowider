"use client";
import { signIn } from "next-auth/react";
import { useState } from "react";
export default function Login() {
  const [msg, setMsg] = useState(""), [busy, setBusy] = useState(false), [show, setShow] = useState(false);
  return <main><h1>Sign in to Prowider</h1>
    <form onSubmit={async (e) => {
      e.preventDefault(); setBusy(true);
      const f = new FormData(e.currentTarget);
      const r = await signIn("credentials", { email: f.get("email"), password: f.get("password"), redirect: false });
      setBusy(false); setMsg(r?.ok ? "Signed in." : "Wrong email or password, or the account is not approved yet.");
    }}>
      <label>Email<input name="email" type="email" required /></label>
      <label>Password<input name="password" type={show ? "text" : "password"} required /></label>
      <span><input type="checkbox" onChange={(e) => setShow(e.target.checked)} /> Show password</span>
      <button disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
      <p role="status">{msg}</p>
    </form></main>;
}
