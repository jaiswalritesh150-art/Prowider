"use client";
import { signIn } from "next-auth/react";
import { useState } from "react";
import { Field, Submit } from "@/components/ui";
import { AuthLayout, PasswordInput } from "@/components/auth";
import { attemptLogin } from "@/lib/login";

export default function Login() {
  const [msg, setMsg] = useState(""), [busy, setBusy] = useState(false);
  return <AuthLayout active="/login" title="Welcome back" intro="For administrators and approved providers.">
    <form className="grid gap-4" onSubmit={async (e) => {
      e.preventDefault(); setBusy(true); setMsg("");
      const f = new FormData(e.currentTarget);
      const error = await attemptLogin(() => fetch("/api/auth/providers"), () => signIn("credentials", { email: f.get("email"), password: f.get("password"), redirect: false }));
      if (error) { setMsg(error); setBusy(false); } else window.location.assign("/after-login");
    }}>
      <Field label="Email"><input className="field" name="email" type="email" autoComplete="email" required /></Field>
      <PasswordInput label="Password" name="password" autoComplete="current-password" />
      {msg && <p role="alert" className="text-sm text-rose-600">{msg}</p>}
      <Submit busy={busy} label="Sign in" busyLabel="Signing in…" />
    </form>
  </AuthLayout>;
}
