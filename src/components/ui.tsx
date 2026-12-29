import { Loader2 } from "lucide-react";
export function Shell({ title, intro, children }: { title: string; intro: string; children: React.ReactNode }) {
  return <main className="mx-auto w-full max-w-md px-4 py-10">
    <p className="mb-6 text-lg font-bold text-violet-300">Prowider</p>
    <section className="rounded-2xl border border-slate-800 bg-panel p-6 sm:p-8">
      <h1 className="text-2xl font-semibold">{title}</h1>
      <p className="mb-6 mt-1 text-slate-400">{intro}</p>
      {children}
    </section>
  </main>;
}
export function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="grid gap-1.5 text-sm font-medium">{label}{children}</label>;
}
export function Submit({ busy, label, busyLabel }: { busy: boolean; label: string; busyLabel: string }) {
  return <button className="btn" disabled={busy}>{busy && <Loader2 aria-hidden className="h-4 w-4 animate-spin" />}{busy ? busyLabel : label}</button>;
}
