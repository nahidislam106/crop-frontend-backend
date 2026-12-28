"use client";

import { useState } from "react";
import { Download, Loader2 } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import type { SoilRow } from "@/lib/soil";

const COLUMNS: [string, (r: SoilRow) => string | number | undefined][] = [
  ["time", (r) => r.timestamp],
  ["soil_moisture_percent", (r) => r.humidity],
  ["soil_temperature_C", (r) => r.temperature],
  ["EC_dS_per_m", (r) => r.conductivity == null ? undefined : r.conductivity / 1000],
  ["pH", (r) => r.ph],
  ["N_mg_per_kg_estimate", (r) => r.nitrogen],
  ["P_mg_per_kg_estimate", (r) => r.phosphorus],
  ["K_mg_per_kg_estimate", (r) => r.potassium],
];

const day = (d: Date) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

export default function CsvDownload({ load }: { load: (from: number, to: number) => Promise<SoilRow[]> }) {
  const { isBangla } = useLanguage();
  const [from, setFrom] = useState(() => day(new Date(Date.now() - 7 * 86400000)));
  const [to, setTo] = useState(() => day(new Date()));
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  const download = async () => {
    setBusy(true);
    setMessage("");
    try {
      const rows = await load(new Date(`${from}T00:00:00`).getTime(), new Date(`${to}T23:59:59.999`).getTime());
      if (!rows.length) return setMessage(isBangla ? "এই সময়ে কোনো ডেটা নেই।" : "No data in this period.");
      const csv = [COLUMNS.map(([name]) => name), ...rows.map((r) => COLUMNS.map(([, get]) => get(r) ?? ""))]
        .map((line) => line.join(",")).join("\n");
      const link = document.createElement("a");
      link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
      link.download = `soil_data_${from}_to_${to}.csv`;
      link.click();
      URL.revokeObjectURL(link.href);
    } catch {
      setMessage(isBangla ? "ডাউনলোড করা যায়নি।" : "Download failed.");
    } finally {
      setBusy(false);
    }
  };

  const input = "rounded-xl border border-gray-200 px-3 py-2 text-sm";
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-8 flex flex-wrap items-center gap-3">
      <input type="date" aria-label="From date" value={from} max={to} onChange={(e) => setFrom(e.target.value)} className={input} />
      <input type="date" aria-label="To date" value={to} min={from} onChange={(e) => setTo(e.target.value)} className={input} />
      <button onClick={download} disabled={busy}
        className="flex items-center gap-2 rounded-xl bg-green-600 text-white text-sm font-semibold px-4 py-2 disabled:opacity-60">
        {busy ? <Loader2 size={15} className="animate-spin" /> : <Download size={15} />}
        {isBangla ? "CSV ডাউনলোড" : "Download CSV"}
      </button>
      {message && <span className="text-sm text-gray-500">{message}</span>}
    </div>
  );
}
