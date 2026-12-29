import { describe, it, expect, vi } from "vitest";
import bcrypt from "bcryptjs";
const m = vi.hoisted(() => ({ user: { findUnique: vi.fn(), findFirst: vi.fn(), create: vi.fn() }, session: vi.fn() }));
vi.mock("@/lib/db", () => ({ db: { user: m.user } }));
vi.mock("next-auth", () => ({ getServerSession: m.session }));
import { POST } from "../src/app/api/register/route";
import { PATCH } from "../src/app/api/admin/users/[id]/route";
import { authOptions } from "../src/lib/auth";
import { registerSchema } from "../src/lib/register-schema";

const body = { name: "Asha", email: "a@example.com", mobile: "9876543210", serviceIds: [1], password: "password123", confirmPassword: "password123" };

describe("onboarding", () => {
  it("rejects invalid input", () => {
    for (const bad of [{ mobile: "123" }, { serviceIds: [] }, { serviceIds: [4] }, { confirmPassword: "different1" }])
      expect(registerSchema.safeParse({ ...body, ...bad }).success).toBe(false);
  });
  it("ignores a requested admin role", async () => {
    m.user.findFirst.mockResolvedValueOnce(null);
    const res = await POST(new Request("http://t", { method: "POST", body: JSON.stringify({ ...body, role: "ADMIN", status: "ACTIVE" }) }));
    expect(res.status).toBe(201);
    expect(m.user.create.mock.calls[0][0].data).toMatchObject({ role: "PROVIDER", status: "PENDING_APPROVAL" });
  });
  it("blocks login until approved", async () => {
    const login = (authOptions.providers[0] as any).options.authorize;
    const base = { id: "1", email: body.email, name: "Asha", passwordHash: await bcrypt.hash(body.password, 4) };
    m.user.findUnique.mockResolvedValueOnce({ ...base, status: "PENDING_APPROVAL" });
    expect(await login(body)).toBeNull();
    m.user.findUnique.mockResolvedValueOnce({ ...base, status: "ACTIVE" });
    expect(await login(body)).toMatchObject({ id: "1" });
  });
  it("forbids approval without an admin session", async () => {
    m.session.mockResolvedValueOnce(null);
    const res = await PATCH(new Request("http://t", { method: "PATCH" }), { params: { id: "1" } });
    expect(res.status).toBe(403);
  });
});
