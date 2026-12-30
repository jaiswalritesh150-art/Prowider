"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export function Retry({ leadId, name }: { leadId: string; name: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false), [msg, setMsg] = useState("");
  return <div className="flex flex-wrap items-center gap-3">
    <button className="btn" disabled={busy} aria-label={`Retry allocation for ${name}`} onClick={async () => {
      setBusy(true); setMsg("");
      try {
        const r = await fetch(`/api/admin/leads/${leadId}/retry`, { method: "POST", signal: AbortSignal.timeout(20000) });
        const d = await r.json().catch(() => ({}));
        setMsg(d.error ?? (d.status === "ASSIGNED" ? "Assigned." : `Still pending: ${d.reason}`));
        router.refresh();
      } catch {
        setMsg("No response. Reload to check before trying again.");
      }
      setBusy(false);
    }}>{busy ? "Retrying…" : "Retry allocation"}</button>
    <span role="status" className="text-sm text-slate-400">{msg}</span>
  </div>;
}
