import { describe, it, expect, vi, beforeEach } from "vitest";
const m = vi.hoisted(() => ({ allocate: vi.fn(), role: vi.fn(), lead: { findUnique: vi.fn(), updateMany: vi.fn(), create: vi.fn() } }));
vi.mock("@/lib/db", () => ({ db: { lead: m.lead } }));
vi.mock("../src/lib/db", () => ({ db: { lead: m.lead } }));
vi.mock("../src/lib/allocate", () => ({ allocate: m.allocate }));
vi.mock("@/lib/auth", () => ({ requireRole: m.role }));
import { POST } from "../src/app/api/admin/leads/[id]/retry/route";
import { tryAllocate } from "../src/lib/retry";

const retry = () => POST(new Request("http://t", { method: "POST" }), { params: { id: "L1" } });
beforeEach(() => {
  vi.resetAllMocks();
  m.role.mockResolvedValue({ role: "ADMIN" });
  m.lead.findUnique.mockResolvedValue({ id: "L1", status: "PENDING" });
});

describe("pending lead retry", () => {
  it("is admin only", async () => {
    m.role.mockResolvedValue(null);
    expect((await retry()).status).toBe(403);
    expect(m.allocate).not.toHaveBeenCalled();
  });
  it("rejects unknown and already assigned leads", async () => {
    m.lead.findUnique.mockResolvedValueOnce(null).mockResolvedValueOnce({ status: "ASSIGNED" });
    expect((await retry()).status).toBe(404);
    expect((await retry()).status).toBe(409);
    expect(m.allocate).not.toHaveBeenCalled();
  });
  it("assigns a pending lead", async () => {
    m.allocate.mockResolvedValue({ status: "ASSIGNED", pendingReason: null });
    expect(await (await retry()).json()).toMatchObject({ status: "ASSIGNED" });
  });
  it("returns the business reason when still pending", async () => {
    m.allocate.mockResolvedValue({ status: "PENDING", pendingReason: "Fewer than 3 eligible providers" });
    expect(await (await retry()).json()).toMatchObject({ status: "PENDING", reason: "Fewer than 3 eligible providers" });
  });
  it("records a safe reason when allocation throws", async () => {
    m.allocate.mockRejectedValue(new Error("secret database detail"));
    const out = await tryAllocate("L1");
    expect(out.failed).toBe(true);
    expect(out.reason).not.toContain("secret");
    expect(m.lead.updateMany).toHaveBeenCalledWith({ where: { id: "L1", status: "PENDING" }, data: { pendingReason: out.reason } });
  });
});
