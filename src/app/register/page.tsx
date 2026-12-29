"use client";
import Link from "next/link";
import { useState } from "react";
import { AuthLayout, PasswordInput } from "@/components/auth";
import { Submit } from "@/components/ui";
import { registerSchema } from "@/lib/register-schema";

export default function Register() {
  const [errors, setErrors] = useState<Record<string, string>>({}), [busy, setBusy] = useState(false), [done, setDone] = useState(false);
  if (done) return <AuthLayout active="/register" title="Application received" intro="An administrator needs to approve your account before you can sign in."><Link className="btn" href="/login">Go to sign in</Link></AuthLayout>;
  const field = (name: string, label: string, props: React.InputHTMLAttributes<HTMLInputElement>) =>
    <div className="grid gap-1.5 text-sm font-medium">
      <label htmlFor={name}>{label}</label>
      <input id={name} name={name} className="field" aria-invalid={!!errors[name]} required {...props} />
      {errors[name] && <span role="alert" className="text-rose-600">{errors[name]}</span>}
    </div>;
  return <AuthLayout active="/register" title="Join as a provider" intro="Apply to receive service enquiries. An administrator reviews every application before you can sign in.">
    <form noValidate className="grid gap-4" onSubmit={async (e) => {
      e.preventDefault();
      const f = new FormData(e.currentTarget);
      const body = { ...Object.fromEntries(Array.from(f)), serviceIds: f.getAll("serviceIds").map(Number) };
      const parsed = registerSchema.safeParse(body);
      if (!parsed.success) return setErrors(Object.fromEntries(parsed.error.issues.map((i) => [String(i.path[0]), i.message])));
      setErrors({}); setBusy(true);
      try {
        const r = await fetch("/api/register", { method: "POST", body: JSON.stringify(body), signal: AbortSignal.timeout(20000) });
        if (r.ok) return setDone(true);
        const d = await r.json().catch(() => ({}));
        setErrors({ [d.field ?? "form"]: d.error ?? "Could not register. Please try again." });
      } catch {
        setErrors({ form: "No response from the server. Your application may have arrived, so try signing in later before applying again." });
      } finally {
        setBusy(false);
      }
    }}>
      {field("name", "Full name", { autoComplete: "name" })}
      {field("businessName", "Business name (optional)", { autoComplete: "organization", required: false })}
      {field("email", "Email", { type: "email", autoComplete: "email" })}
      {field("mobile", "Mobile number", { inputMode: "numeric", autoComplete: "tel-national" })}
      {field("city", "City (optional)", { autoComplete: "address-level2", required: false })}
      <fieldset>
        <legend className="mb-1.5 text-sm font-medium">Service categories</legend>
        <div className="grid grid-cols-3 gap-2">
          {[1, 2, 3].map((n) => <label key={n} className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm has-[:checked]:border-brand"><input type="checkbox" name="serviceIds" value={n} className="accent-violet-500" />Service {n}</label>)}
        </div>
        {errors.serviceIds && <p role="alert" className="mt-1.5 text-sm text-rose-600">{errors.serviceIds}</p>}
      </fieldset>
      <PasswordInput label="Password" name="password" autoComplete="new-password" error={errors.password} />
      <PasswordInput label="Confirm password" name="confirmPassword" autoComplete="new-password" error={errors.confirmPassword} />
      {errors.form && <p role="alert" className="text-sm text-rose-600">{errors.form}</p>}
      <Submit busy={busy} label="Create account" busyLabel="Creating account…" />
    </form>
  </AuthLayout>;
}
