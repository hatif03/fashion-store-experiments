import * as React from "react";
import type { Place } from "./WorldMap";

export interface Summary {
  generated_at: string;
  first_event_at: string | null;
  totals: { visitors: number; sessions: number; page_views: number; product_views: number; adds: number; orders: number; demo_revenue: number; associate_messages: number; countries: number; cities: number };
  funnel: { step: string; event: string; visitors: number }[];
  countries: { code: string; visitors: number }[];
  places: (Place & { last_seen: string })[];
  recent: { event: string; city: string | null; country: string | null; lat: number | null; lon: number | null; product_id: string | null; created_at: string }[];
  sources: { source: string; visitors: number }[];
  devices: { device: string; visitors: number }[];
  variants: { variant: string; visitors: number; viewers: number; adders: number }[];
  experiments: { flag: string; variant: string; visitors: number; viewers: number; views: number; adders: number; repliers: number }[];
  products: { product_id: string; viewers: number; adders: number }[];
  hourly: { hour: string; visitors: number }[];
}

const POLL_MS = 15_000;

export function useSummary(hours: number | null) {
  const [summary, setSummary] = React.useState<Summary | null>(null);
  const [failed, setFailed] = React.useState(false);
  React.useEffect(() => {
    let cancelled = false;
    const load = async () => {
      if (document.visibilityState !== "visible") return;
      try {
        const response = await fetch(`/api/stats${hours ? `?hours=${hours}` : ""}`);
        if (!response.ok) throw new Error(String(response.status));
        const next = (await response.json()) as Summary;
        if (!cancelled) {
          setSummary(next);
          setFailed(false);
        }
      } catch {
        if (!cancelled) setFailed(true);
      }
    };
    void load();
    const timer = window.setInterval(load, POLL_MS);
    document.addEventListener("visibilitychange", load);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", load);
    };
  }, [hours]);
  return { summary, failed };
}
