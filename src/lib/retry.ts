import { allocate } from "./allocate";
import { db } from "./db";

const FAILED = "Allocation failed because of a system error. Retry from the admin dashboard.";

/** Runs the existing allocation. If it throws, records why the lead is still pending. */
export async function tryAllocate(leadId: string) {
  try {
    const lead = await allocate(leadId);
    return { failed: false, status: lead.status, reason: lead.pendingReason };
  } catch (e) {
    console.error("Allocation failed", leadId, e);
    try {
      await db.lead.updateMany({ where: { id: leadId, status: "PENDING" }, data: { pendingReason: FAILED } });
    } catch (again) {
      console.error("Could not record the failure reason", leadId, again);
    }
    return { failed: true, status: "PENDING" as const, reason: FAILED };
  }
}
