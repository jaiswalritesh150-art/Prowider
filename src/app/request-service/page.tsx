"use client";
import { Brand } from "@/components/brand";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Field, Submit } from "@/components/ui";

export default function RequestService() {
  const [error, setError] = useState(""), [busy, setBusy] = useState(false), [done, setDone] = useState<"" | "ASSIGNED" | "PENDING">("");
  return <div className="light"><main className="mx-auto grid max-w-5xl gap-10 px-5 py-8 md:grid-cols-[1fr_1.4fr] md:py-14">
    <div>
      <Brand />
      <h1 className="mt-8 text-3xl font-semibold">Tell us what you need</h1>
      <p className="mt-3 text-slate-600">No account required.</p>
      <ol className="mt-8 space-y-4 border-l border-slate-300 pl-5 text-sm text-slate-700">
        <li>1. You send one enquiry.</li><li>2. We match it to three providers when they are available.</li><li>3. Matched providers receive your contact details.</li>
      </ol>
    </div>
    {done ? <div role="status" className="panel self-start p-8"><CheckCircle2 aria-hidden className="h-8 w-8 text-emerald-400" /><h2 className="mt-4 text-xl font-semibold">Enquiry received</h2><p className="mb-6 mt-2 text-slate-600">{done === "ASSIGNED" ? "Your request has been matched with three providers." : "Your request is saved and is waiting to be matched with providers."} You can send another for a different service.</p><button className="btn" onClick={() => setDone("")}>Send another enquiry</button></div>
    : <form className="panel grid gap-5 p-5 sm:p-8" onSubmit={async (e) => {
      e.preventDefault(); setBusy(true); setError("");
      try {
        const r = await fetch("/api/leads", { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))), signal: AbortSignal.timeout(20000) });
        if (r.ok) setDone((await r.json().catch(() => ({}))).status === "ASSIGNED" ? "ASSIGNED" : "PENDING"); else setError((await r.json().catch(() => ({}))).error ?? "Could not send. Please try again.");
      } catch { setError("No response from the server. Check your connection and try again."); }
      setBusy(false);
    }}>
      <fieldset><legend className="mb-2 text-sm font-medium">Service</legend>
        <div className="grid grid-cols-3 gap-2">{[1, 2, 3].map((n) => <label key={n} className="cursor-pointer rounded-md border border-slate-300 p-3 text-center text-sm focus-within:ring-2 focus-within:ring-cyan-400 has-[:checked]:border-brand has-[:checked]:bg-violet-500/10"><input className="sr-only" type="radio" name="serviceId" value={n} defaultChecked={n === 1} />Service {n}</label>)}</div>
      </fieldset>
      <Field label="Full name"><input className="field" name="customerName" autoComplete="name" minLength={2} required /></Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Mobile number"><input className="field" name="mobile" type="tel" inputMode="numeric" autoComplete="tel-national" pattern="[6-9][0-9]{9}" title="10-digit mobile number" required /></Field>
        <Field label="City"><input className="field" name="city" autoComplete="address-level2" minLength={2} required /></Field>
      </div>
      <Field label="What do you need?"><textarea className="field" name="description" rows={4} minLength={10} placeholder="At least 10 characters" required /></Field>
      {error && <p role="alert" className="text-sm text-rose-600">{error}</p>}
      <Submit busy={busy} label="Send enquiry" busyLabel="Sending…" />
    </form>}
  </main></div>;
}
