import { z } from "zod";
import bcrypt from "bcryptjs";
import { db } from "@/lib/db";
import { allowed } from "@/lib/limit";

const schema = z.object({ name: z.string().trim().min(2), businessName: z.string().trim().min(2), email: z.string().trim().toLowerCase().email(), mobile: z.string().regex(/^[6-9]\d{9}$/), city: z.string().trim().min(2), password: z.string().min(8).max(72), confirmPassword: z.string() }).refine((v) => v.password === v.confirmPassword, { message: "Passwords do not match" });

export async function POST(req: Request) {
  if (!allowed(`reg:${req.headers.get("x-forwarded-for")}`, 5)) return Response.json({ error: "Too many requests" }, { status: 429 });
  const input = schema.safeParse(await req.json().catch(() => null));
  if (!input.success) return Response.json({ error: input.error.issues[0].message }, { status: 400 });
  const { password, confirmPassword, ...data } = input.data;
  if (await db.user.findUnique({ where: { email: data.email } })) return Response.json({ error: "Email already registered" }, { status: 409 });
  await db.user.create({ data: { ...data, passwordHash: await bcrypt.hash(password, 12) } });
  return Response.json({ status: "PENDING_APPROVAL" }, { status: 201 });
}
