import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase, ref, query, orderByKey, limitToLast } from "firebase/database";

const firebaseConfig = {
  apiKey:            process.env.NEXT_PUBLIC_FIREBASE_API_KEY!,
  authDomain:        process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN!,
  databaseURL:       process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL!,
  projectId:         process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID!,
  storageBucket:     process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET!,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID!,
  appId:             process.env.NEXT_PUBLIC_FIREBASE_APP_ID!,
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

export const auth     = getAuth(app);
export const db       = getDatabase(app);
export const database = db;

// The probe uploads conductivity in µS/cm; every screen and the model use dS/m.
function toSoilUnits<T>(entry: T): T {
  const { conductivity } = entry as { conductivity?: unknown };
  if (typeof conductivity !== "number") return entry;
  return { ...entry, conductivity: conductivity / 1000 };
}

// Firebase push IDs are lexicographically sortable by creation time,
// so the max key corresponds to the latest history entry.
export function pickLatestHistoryEntry<T>(
  history: Record<string, T> | null | undefined,
): T | null {
  if (!history) return null;
  const keys = Object.keys(history);
  if (keys.length === 0) return null;
  const latestKey = keys.reduce((max, key) => (key > max ? key : max), keys[0]);
  const entry = history[latestKey] ?? null;
  return entry && toSoilUnits(entry);
}

/** The newest `count` readings only, instead of downloading the whole history. */
export const recentSoilQuery = (count = 1) =>
  query(ref(db, "soil_data/history"), orderByKey(), limitToLast(count));

export default app;
