"use client";
import Link from "next/link";
import { Brand } from "./brand";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export function AuthLayout({ active, title, intro, children }: { active: "/login" | "/register"; title: string; intro: string; children: React.ReactNode }) {
  return <main className="light grid min-h-screen lg:grid-cols-2">
    <aside className="hidden flex-col justify-between border-r border-slate-800 bg-gray-900 p-12 text-white lg:flex">
      <div><Brand /></div>
      <div>
        <p className="max-w-md text-4xl font-semibold leading-tight tracking-tight">One enquiry in. Three providers, chosen by fair rotation.</p>
        <div aria-hidden className="mt-10 max-w-sm">
          <div className="rounded-lg border border-cyan-400/40 bg-raised px-4 py-3 text-cyan-300">New enquiry</div>
          <div className="mx-auto h-8 w-px bg-slate-600" />
          <div className="grid grid-cols-3 gap-3 border-t border-slate-600 pt-4 text-center text-sm">
            {[1, 2, 3].map((n) => <div key={n} className="rounded-lg border border-violet-400/30 bg-raised py-3">Provider</div>)}
          </div>
        </div>
      </div>
      <ul className="space-y-2 text-sm text-slate-300"><li>Monthly quotas limit how many leads each provider gets.</li><li>Providers see only the leads assigned to them.</li></ul>
      <p className="text-sm text-slate-400">Customers can <Link className="text-violet-300 underline" href="/request-service">request a service</Link> without an account.</p>
    </aside>
    <section className="mx-auto w-full max-w-md self-center px-5 py-10">
      <div className="mb-8 lg:hidden"><Brand /></div>
      <nav className="mb-8 grid grid-cols-2 rounded-xl border border-slate-200 bg-slate-100 p-1 text-center text-sm font-semibold">
        {([["/login", "Sign in"], ["/register", "Create account"]] as const).map(([href, label]) =>
          <Link key={href} href={href} aria-current={active === href ? "page" : undefined} className={`rounded-lg py-2 ${active === href ? "bg-white text-gray-900 shadow-sm" : "text-slate-600 hover:text-gray-900"}`}>{label}</Link>)}
      </nav>
      <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
      <p className="mb-6 mt-2 text-slate-600">{intro}</p>
      {children}
    </section>
  </main>;
}

export function PasswordInput({ label, name, autoComplete, error }: { label: string; name: string; autoComplete: string; error?: string }) {
  const [show, setShow] = useState(false);
  return <div className="grid gap-1.5 text-sm font-medium">
    <label htmlFor={name}>{label}</label>
    <span className="relative">
      <input id={name} name={name} className="field pr-11" type={show ? "text" : "password"} autoComplete={autoComplete} aria-invalid={!!error} required />
      <button type="button" className="absolute inset-y-0 right-0 px-3 text-slate-600" aria-label={`${show ? "Hide" : "Show"} ${label.toLowerCase()}`} onClick={() => setShow(!show)}>{show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button>
    </span>
    {error && <span role="alert" className="text-rose-600">{error}</span>}
  </div>;
}
