"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
export function Approve({ userId, name, free }: { userId: string; name: string; free: number[] }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false), [error, setError] = useState("");
  if (!free.length) return <p className="text-sm text-amber-300">All 8 provider slots are linked.</p>;
  return <form className="flex flex-wrap items-center gap-2" onSubmit={async (e) => {
    e.preventDefault(); setBusy(true); setError("");
    const providerId = Number(new FormData(e.currentTarget).get("providerId"));
    try {
      const r = await fetch(`/api/admin/users/${userId}`, { method: "PATCH", body: JSON.stringify({ providerId }), signal: AbortSignal.timeout(20000) });
      if (r.ok) router.refresh(); else setError((await r.json().catch(() => ({}))).error ?? "Approval failed.");
    } catch { setError("No response. Reload to check before trying again."); }
    setBusy(false);
  }}>
    <select name="providerId" className="field w-auto" aria-label={`Provider slot for ${name}`}>{free.map((id) => <option key={id} value={id}>Provider {id}</option>)}</select>
    <button className="btn" disabled={busy}>{busy ? "Approving…" : "Approve"}</button>
    {error && <span role="alert" className="text-sm text-rose-400">{error}</span>}
  </form>;
}
