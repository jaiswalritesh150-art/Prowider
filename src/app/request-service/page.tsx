"use client";
import { useState } from "react";
export default function RequestService() {
  const [msg, setMsg] = useState(""), [busy, setBusy] = useState(false);
  return <main><h1>Request a service</h1>
    <form onSubmit={async (e) => {
      e.preventDefault(); setBusy(true);
      const r = await fetch("/api/leads", { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))) });
      const d = await r.json().catch(() => ({})); setBusy(false);
      setMsg(r.ok ? "Enquiry received." : d.error ?? "Could not send. Try again.");
    }}>
      <label>Name<input name="customerName" required /></label>
      <label>Mobile number<input name="mobile" inputMode="numeric" required /></label>
      <label>City<input name="city" required /></label>
      <label>Service<select name="serviceId"><option value="1">Service 1</option><option value="2">Service 2</option><option value="3">Service 3</option></select></label>
      <label>Requirement<textarea name="description" minLength={10} required /></label>
      <button disabled={busy}>{busy ? "Sending…" : "Send enquiry"}</button>
      <p role="status">{msg}</p>
    </form></main>;
}
