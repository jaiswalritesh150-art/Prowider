import { redirect } from "next/navigation";
import { requireRole } from "@/lib/auth";
import { db } from "@/lib/db";
import { Portal, Section, Stats } from "@/components/portal";
export const dynamic = "force-dynamic";

export default async function ProviderPage() {
  const user = await requireRole("PROVIDER");
  if (!user) redirect("/login");
  const p = user.provider;
  const rows = p ? await db.leadAssignment.findMany({ where: { providerId: p.id }, include: { lead: true }, orderBy: { createdAt: "desc" }, take: 50 }) : [];
  const used = p && p.quotaPeriod === new Date().toISOString().slice(0, 7) ? p.leadsReceived : 0;
  return <Portal title="Provider overview" who={`${user.name}${p ? `, linked to ${p.name}` : ""}`} nav={[["overview", "Overview"], ["leads", "Assigned leads"], ["account", "Account"]]}>
    <div id="overview">
      {p && <><Stats items={[["Used this month", used], ["Monthly quota", p.monthlyQuota], ["Remaining", Math.max(0, p.monthlyQuota - used)], ["Receiving leads", p.active ? "Yes" : "No"]]} />
        <progress className="mt-3 h-2 w-full accent-violet-500" value={used} max={p.monthlyQuota} aria-label="Monthly quota used" /></>}
    </div>
    <Section id="leads" title="Latest assigned leads" empty={rows.length ? undefined : "No leads assigned yet. New assignments appear here when you reload."}>
      {rows.map(({ lead }) => <article key={lead.id} className="grid gap-1 p-4 sm:grid-cols-[1fr_auto]">
        <div><h3 className="font-medium">{lead.customerName}, {lead.city}</h3><p className="text-sm text-slate-400">{lead.description}</p></div>
        <div className="text-sm sm:text-right"><a className="text-cyan-300 underline" href={`tel:${lead.mobile}`}>{lead.mobile}</a><p className="text-slate-500">Service {lead.serviceId}, {lead.createdAt.toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata" })}</p></div>
      </article>)}
    </Section>
    <Section id="account" title="Account">
      <p className="p-4">{user.email}</p>
      <p className="p-4"><span className="badge bg-emerald-500/15 text-emerald-300">Approved</span></p>
    </Section>
  </Portal>;
}
