import { requireRole } from "@/lib/auth";
import { db } from "@/lib/db";
import { tryAllocate } from "@/lib/retry";

export async function POST(_req: Request, { params }: { params: { id: string } }) {
  try {
    if (!(await requireRole("ADMIN"))) return Response.json({ error: "Forbidden" }, { status: 403 });
    const lead = await db.lead.findUnique({ where: { id: params.id } });
    if (!lead) return Response.json({ error: "Lead not found" }, { status: 404 });
    if (lead.status === "ASSIGNED") return Response.json({ error: "This lead is already assigned" }, { status: 409 });
    const { failed, status, reason } = await tryAllocate(params.id);
    return Response.json({ status, reason, error: failed ? reason : undefined }, { status: failed ? 500 : 200 });
  } catch (e) {
    console.error("Retry failed", params.id, e);
    return Response.json({ error: "Could not retry right now. Please try again." }, { status: 500 });
  }
}
