import { Prisma } from "@prisma/client";
import { db } from "./db";
import { RULES, pick } from "./rules";

export function allocate(leadId: string) {
  return db.$transaction(async (tx) => {
    await tx.$queryRaw`SELECT id FROM "Lead" WHERE id = ${leadId} FOR UPDATE`;
    const lead = await tx.lead.findUniqueOrThrow({ where: { id: leadId } });
    if (lead.status === "ASSIGNED") return lead;
    const { must, pool } = RULES[lead.serviceId];
    const ids = [...must, ...pool];
    // Every transaction locks providers in id order, which prevents deadlocks.
    await tx.$queryRaw`SELECT id FROM "Provider" WHERE id IN (${Prisma.join(ids)}) ORDER BY id FOR UPDATE`;
    const period = new Date().toISOString().slice(0, 7); // UTC month
    const providers = await tx.provider.findMany({ where: { id: { in: ids }, services: { some: { serviceId: lead.serviceId } } } });
    const used = (p: (typeof providers)[number]) => (p.quotaPeriod === period ? p.leadsReceived : 0);
    const eligible = new Set(providers.filter((p) => p.active && used(p) < p.monthlyQuota).map((p) => p.id));
    const cursor = await tx.allocationCursor.findUniqueOrThrow({ where: { serviceId: lead.serviceId } });
    const result = pick(lead.serviceId, eligible, cursor.lastId);
    if (!result)
      return tx.lead.update({ where: { id: leadId }, data: { pendingReason: must.some((id) => !eligible.has(id)) ? "A mandatory provider is inactive or out of quota" : "Fewer than 3 eligible providers" } });
    for (const p of providers.filter((p) => result.ids.includes(p.id)))
      await tx.provider.update({ where: { id: p.id }, data: { leadsReceived: used(p) + 1, quotaPeriod: period } });
    await tx.leadAssignment.createMany({ data: result.ids.map((providerId) => ({ leadId, providerId })) });
    await tx.allocationCursor.update({ where: { serviceId: lead.serviceId }, data: { lastId: result.lastId } });
    return tx.lead.update({ where: { id: leadId }, data: { status: "ASSIGNED", pendingReason: null } });
  }, { maxWait: 15000, timeout: 15000 });
}
