import { redirect } from "next/navigation";
import { requireRole } from "@/lib/auth";
import { db } from "@/lib/db";
import { Portal, Section, Stats } from "@/components/portal";
import { Retry } from "@/components/retry";
import { Approve } from "@/components/approve";
export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const user = await requireRole("ADMIN");
  if (!user) redirect("/login");
  const [total, assigned, pending, providers, leads, waiting] = await Promise.all([
    db.lead.count(), db.lead.count({ where: { status: "ASSIGNED" } }),
    db.user.findMany({ where: { role: "PROVIDER", status: "PENDING_APPROVAL" }, orderBy: { createdAt: "asc" } }),
    db.provider.findMany({ orderBy: { id: "asc" }, include: { user: { select: { name: true } } } }),
    db.lead.findMany({ orderBy: { createdAt: "desc" }, take: 20, include: { assignments: { include: { provider: true } } } }),
    db.lead.findMany({ where: { status: "PENDING" }, orderBy: { createdAt: "asc" }, take: 50 }),
  ]);
  const period = new Date().toISOString().slice(0, 7);
  const free = providers.filter((p) => !p.userId).map((p) => p.id);
  return <Portal title="Operations" who={`Signed in as ${user.email}`} nav={[["overview", "Overview"], ["approvals", "Approvals"], ["pending", "Pending leads"], ["providers", "Providers"], ["leads", "Leads"]]}>
    <div id="overview"><Stats items={[["Total leads", total], ["Assigned", assigned], ["Pending", total - assigned], ["Active providers", providers.filter((p) => p.active).length]]} /></div>
    <Section id="approvals" title="Pending approvals" empty={pending.length ? undefined : "No applications are waiting."}>
      {pending.map((u) => <div key={u.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
        <div><p className="font-medium">{u.name}{u.businessName && `, ${u.businessName}`}</p><p className="text-sm text-slate-400">{[u.email, u.mobile, u.city].filter(Boolean).join(", ")}</p>
          <p className="text-sm text-slate-500">Asked for: {u.serviceIds.map((s) => `Service ${s}`).join(", ") || "not recorded"}</p></div>
        <Approve userId={u.id} name={u.name} free={free} />
      </div>)}
    </Section>
    <Section id="pending" title="Pending leads (oldest 50)" empty={waiting.length ? undefined : "No leads are pending."}>
      {waiting.map((l) => <div key={l.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
        <div><p className="font-medium">{l.customerName}, {l.city}</p><p className="text-sm text-slate-400">Service {l.serviceId}, {l.mobile}</p><p className="text-sm text-amber-300">{l.pendingReason ?? "No reason recorded"}</p></div>
        <Retry leadId={l.id} name={l.customerName} />
      </div>)}
    </Section>
    <Section id="providers" title="Providers and quotas">
      {providers.map((p) => <div key={p.id} className="flex items-center justify-between gap-3 p-4">
        <div><p className="font-medium">{p.name}</p><p className="text-sm text-slate-500">{p.user?.name ?? "No account linked"}</p></div>
        <p className="text-sm tabular-nums">{p.quotaPeriod === period ? p.leadsReceived : 0} of {p.monthlyQuota} <span className={`badge ml-2 ${p.active ? "bg-emerald-500/15 text-emerald-300" : "bg-slate-700 text-slate-300"}`}>{p.active ? "Active" : "Inactive"}</span></p>
      </div>)}
    </Section>
    <Section id="leads" title="Latest 20 leads and allocation" empty={leads.length ? undefined : "No enquiries yet."}>
      {leads.map((l) => <div key={l.id} className="p-4">
        <p className="font-medium">{l.customerName}, {l.city} <span className={`badge ml-2 ${l.status === "ASSIGNED" ? "bg-emerald-500/15 text-emerald-300" : "bg-amber-500/15 text-amber-300"}`}>{l.status === "ASSIGNED" ? "Assigned" : "Pending"}</span></p>
        <p className="text-sm text-slate-400">Service {l.serviceId}, {l.mobile}</p>
        <p className="text-sm text-slate-500">{l.assignments.map((a) => a.provider.name).join(", ") || l.pendingReason || "Not allocated yet"}</p>
      </div>)}
    </Section>
  </Portal>;
}
