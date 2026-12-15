"use client";

import { useState } from "react";

const presets = [1000, 2500, 5000, 10000];

export function SandboxDonationForm({ mode }: { mode: "sandbox" | "live" }) {
  const [amount, setAmount] = useState(2500);
  const [other, setOther] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const customMinor = Math.round(Number(other) * 100);
    const amountMinor = other ? customMinor : amount;
    try {
      const response = await fetch("/api/paypal/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amountMinor }),
      });
      const data = (await response.json()) as { approvalUrl?: string; error?: string };
      if (!response.ok || !data.approvalUrl) throw new Error(data.error ?? "Checkout could not be started");
      window.location.assign(data.approvalUrl);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Checkout could not be started");
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="mt-6 space-y-4">
      <fieldset disabled={busy}>
        <legend className="mb-2 text-sm font-semibold">Choose an amount (USD)</legend>
        <div className="flex flex-wrap gap-2">
          {presets.map((minor) => (
            <label key={minor} className="cursor-pointer rounded border border-border px-3 py-2 text-sm">
              <input className="mr-2" type="radio" name="amount" checked={!other && amount === minor} onChange={() => { setOther(""); setAmount(minor); }} />
              ${(minor / 100).toFixed(0)}
            </label>
          ))}
        </div>
        <label className="mt-3 block text-sm">Other amount (USD)
          <input className="mt-1 block rounded border border-border px-3 py-2" type="number" min="1" max="1000" step="0.01" value={other} onChange={(event) => setOther(event.target.value)} placeholder="Optional" />
        </label>
      </fieldset>
      <button className="rounded-md bg-forest px-6 py-3 text-sm font-semibold text-white disabled:opacity-50" disabled={busy} type="submit">
        {busy ? "Connecting…" : mode === "live" ? "Continue to PayPal" : "Continue to PayPal Sandbox"}
      </button>
      {mode === "sandbox" && <p className="text-sm text-textmuted">Sandbox only. This is a test and no real money will move.</p>}
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
    </form>
  );
}
