import { LogOut, Route } from "lucide-react";
export function Portal({ title, who, nav, children }: { title: string; who: string; nav: [string, string][]; children: React.ReactNode }) {
  return <div className="dark-scope min-h-screen md:grid md:grid-cols-[220px_1fr]">
    <aside className="border-b border-slate-800 bg-panel p-4 md:sticky md:top-0 md:h-screen md:border-b-0 md:border-r">
      <p className="flex items-center gap-2 font-bold"><Route aria-hidden className="h-5 w-5 text-cyan-400" />Prowider</p>
      <nav className="mt-4 flex gap-1 overflow-x-auto text-sm md:flex-col">
        {nav.map(([id, label]) => <a key={id} href={`#${id}`} className="whitespace-nowrap rounded-md px-3 py-2 text-slate-400 hover:bg-raised hover:text-white">{label}</a>)}
        <a href="/api/auth/signout" className="flex items-center gap-2 whitespace-nowrap rounded-md px-3 py-2 text-slate-400 hover:text-white"><LogOut aria-hidden className="h-4 w-4" />Sign out</a>
      </nav>
    </aside>
    <main className="min-w-0 max-w-5xl space-y-10 p-5 md:p-10">
      <header><h1 className="text-2xl font-semibold">{title}</h1><p className="mt-1 text-slate-400">{who}</p></header>
      {children}
    </main>
  </div>;
}
export function Stats({ items }: { items: [string, string | number][] }) {
  return <dl className="panel grid grid-cols-2 gap-px overflow-hidden bg-slate-800 lg:grid-cols-4">
    {items.map(([k, v]) => <div key={k} className="bg-panel p-5"><dt className="text-sm text-slate-400">{k}</dt><dd className="mt-1 text-2xl font-semibold tabular-nums">{v}</dd></div>)}
  </dl>;
}
export function Section({ id, title, empty, children }: { id: string; title: string; empty?: string; children?: React.ReactNode }) {
  return <section id={id}><h2 className="mb-3 text-lg font-semibold">{title}</h2>
    {empty ? <p className="rounded-lg border border-dashed border-slate-700 p-8 text-center text-slate-400">{empty}</p> : <div className="panel divide-y divide-slate-800">{children}</div>}
  </section>;
}
