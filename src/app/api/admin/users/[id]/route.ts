import { z } from "zod";
import { db } from "@/lib/db";
import { requireRole } from "@/lib/auth";

/** Approves a provider account and links it to one of the seeded providers. */
export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  if (!(await requireRole("ADMIN"))) return Response.json({ error: "Forbidden" }, { status: 403 });
  const input = z.object({ providerId: z.number().int().min(1).max(8) }).safeParse(await req.json().catch(() => null));
  if (!input.success) return Response.json({ error: "providerId 1-8 required" }, { status: 400 });
  try {
    await db.$transaction(async (tx) => {
      const free = await tx.provider.updateMany({ where: { id: input.data.providerId, userId: null }, data: { userId: params.id } });
      if (!free.count) throw new Error("taken");
      await tx.user.update({ where: { id: params.id, role: "PROVIDER" }, data: { status: "ACTIVE" } });
    });
  } catch {
    return Response.json({ error: "Provider already linked or user not found" }, { status: 409 });
  }
  return Response.json({ ok: true });
}
export async function GET() {
  return Response.json({ error: "Method not allowed" }, { status: 405 });
}
