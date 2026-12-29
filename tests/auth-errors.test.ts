import { describe, it, expect, vi } from "vitest";
const user = vi.hoisted(() => ({ findUnique: vi.fn(), findFirst: vi.fn(), create: vi.fn() }));
vi.mock("@/lib/db", () => ({ db: { user } }));
import { POST } from "../src/app/api/register/route";
import { attemptLogin } from "../src/lib/login";

const body = { name: "Asha", businessName: "Asha Co", email: "a@example.com", mobile: "9876543210", city: "Delhi", password: "password123", confirmPassword: "password123", serviceIds: [1] };
const send = () => POST(new Request("http://test", { method: "POST", body: JSON.stringify(body) }));
const up = async () => ({ ok: true });

describe("duplicate registration", () => {
  it("returns 409 for an existing email", async () => {
    user.findFirst.mockResolvedValueOnce({ id: "1" });
    expect((await send()).status).toBe(409);
  });
  it("returns 409 when the database rejects a simultaneous duplicate", async () => {
    user.findFirst.mockResolvedValueOnce(null);
    user.create.mockRejectedValueOnce({ code: "P2002" });
    expect((await send()).status).toBe(409);
  });
});
describe("login errors", () => {
  it("handles network failure", async () => {
    expect(await attemptLogin(up, () => Promise.reject(new Error("net")))).toMatch(/reach/);
  });
  it("handles a hung request", async () => {
    expect(await attemptLogin(up, () => new Promise(() => {}), 10)).toMatch(/reach/);
  });
  it("handles bad credentials and success", async () => {
    expect(await attemptLogin(up, async () => ({ ok: false, error: "CredentialsSignin" }))).toMatch(/Wrong/);
    expect(await attemptLogin(up, async () => ({ ok: true, error: null }))).toBeNull();
  });
});
