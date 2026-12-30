import { z } from "zod";
import { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { tryAllocate } from "@/lib/retry";
import { allowed } from "@/lib/limit";
import { requireRole } from "@/lib/auth";

const schema = z.object({ customerName: z.string().trim().min(2).max(80), mobile: z.string().regex(/^[6-9]\d{9}$/, "Enter a 10-digit mobile number"), city: z.string().trim().min(2).max(60), serviceId: z.coerce.number().int().min(1).max(3), description: z.string().trim().min(10).max(1000) });

export async function POST(req: Request) {
  if (!allowed(`lead:${req.headers.get("x-forwarded-for")}`, 30)) return Response.json({ error: "Too many requests" }, { status: 429 });
  const input = schema.safeParse(await req.json().catch(() => null));
  if (!input.success) return Response.json({ error: input.error.issues[0].message }, { status: 400 });
  let id: string;
  try {
    id = (await db.lead.create({ data: input.data })).id;
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002") return Response.json({ error: "You already sent an enquiry for this service" }, { status: 409 });
    console.error("Lead save failed", e);
    return Response.json({ error: "Could not save your enquiry. Please try again." }, { status: 500 });
  }
  const { failed, status } = await tryAllocate(id);
  return Response.json({ id, status }, { status: failed ? 202 : 201 });
}
/** Admins see all leads; providers see only their own. */
export async function GET() {
  const admin = await requireRole("ADMIN");
  const me = admin ?? (await requireRole("PROVIDER"));
  if (!me) return Response.json({ error: "Unauthorized" }, { status: 401 });
  if (!admin && !me.provider) return Response.json([]);
  return Response.json(await db.lead.findMany({ where: admin ? {} : { assignments: { some: { providerId: me.provider!.id } } }, orderBy: { createdAt: "desc" }, take: 100 }));
}
