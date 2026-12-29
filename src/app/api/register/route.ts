import bcrypt from "bcryptjs";
import { db } from "@/lib/db";
import { allowed } from "@/lib/limit";

import { registerSchema } from "@/lib/register-schema";

export async function POST(req: Request) {
  if (!allowed(`reg:${req.headers.get("x-forwarded-for")}`, 5)) return Response.json({ error: "Too many requests" }, { status: 429 });
  const input = registerSchema.safeParse(await req.json().catch(() => null));
  if (!input.success) return Response.json({ error: input.error.issues[0].message, field: input.error.issues[0].path[0] }, { status: 400 });
  const { password, confirmPassword, ...data } = input.data;
  const taken = () => Response.json({ error: "An account with this email or mobile number already exists. Try signing in." }, { status: 409 });
  try {
    if (await db.user.findFirst({ where: { OR: [{ email: data.email }, { mobile: data.mobile }] } })) return taken();
    await db.user.create({ data: { ...data, role: "PROVIDER", status: "PENDING_APPROVAL", passwordHash: await bcrypt.hash(password, 12) } });
  } catch (e) {
    if ((e as { code?: string }).code === "P2002") return taken(); // simultaneous sign-ups
    console.error("Registration failed", e);
    return Response.json({ error: "Could not register right now. Please try again." }, { status: 500 });
  }
  return Response.json({ status: "PENDING_APPROVAL" }, { status: 201 });
}
