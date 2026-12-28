export interface SoilRow {
  nitrogen?: number; phosphorus?: number; potassium?: number; temperature?: number;
  humidity?: number; ph?: number; conductivity?: number; timestamp?: number | string;
}

const KEYS = ["nitrogen", "phosphorus", "potassium", "temperature", "humidity", "ph", "conductivity"] as const;
// largest spread that still counts as stable (conductivity in dS/m)
const SPREAD = { nitrogen: 5, phosphorus: 5, potassium: 5, temperature: 0.5, humidity: 2, ph: 0.3, conductivity: 0.03 };

const time = (r: SoilRow) => new Date(r.timestamp ?? 0).getTime();

/** `raw` is oldest first, straight from Firebase (conductivity in µS/cm). */
export function summarise(raw: SoilRow[]) {
  if (!raw.length) return null;
  const rows = raw.map((r) => ({
    ...r,
    conductivity: r.conductivity == null ? undefined : r.conductivity / 1000,
    timestamp: time(r),
  })).reverse();
  const recent = rows.filter((r) => rows[0].timestamp - r.timestamp <= 60_000);
  const median: SoilRow = { timestamp: rows[0].timestamp };
  let stable = recent.length >= 5;
  for (const k of KEYS) {
    const v = recent.map((r) => r[k]).filter((x): x is number => x != null).sort((a, b) => a - b);
    if (!v.length) continue;
    median[k] = (v[Math.floor((v.length - 1) / 2)] + v[Math.floor(v.length / 2)]) / 2;
    if (v[v.length - 1] - v[0] > SPREAD[k]) stable = false;
  }
  return { median, rows, stable };
}
