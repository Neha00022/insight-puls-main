import { supabase } from "@/integrations/supabase/client";

export interface TrackingEvent {
  id: string;
  user_id: string;
  page: string;
  product_id: string | null;
  duration: number;
  created_at: string;
}

const USER_KEY = "ecom_user_id";

function generateUserId(): string {
  return "user_" + Math.random().toString(36).substring(2, 10);
}

export function getUserId(): string {
  let id = localStorage.getItem(USER_KEY);
  if (!id) {
    id = generateUserId();
    localStorage.setItem(USER_KEY, id);
  }
  return id;
}

export async function saveTrackingEvent(event: { page: string; productId?: string; duration: number }) {
  const { error } = await supabase.from("tracking_events").insert({
    user_id: getUserId(),
    page: event.page,
    product_id: event.productId || null,
    duration: event.duration,
  });
  if (error) console.error("Failed to save tracking event:", error);
}

export async function getTrackingLogs(): Promise<TrackingEvent[]> {
  const { data, error } = await supabase
    .from("tracking_events")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) {
    console.error("Failed to fetch tracking logs:", error);
    return [];
  }
  return data || [];
}

export async function getAnalytics() {
  const logs = await getTrackingLogs();
  const productViews: Record<string, number> = {};
  const pageTimes: Record<string, number[]> = {};

  logs.forEach((log) => {
    if (log.product_id) {
      productViews[log.product_id] = (productViews[log.product_id] || 0) + 1;
    }
    if (!pageTimes[log.page]) pageTimes[log.page] = [];
    pageTimes[log.page].push(log.duration);
  });

  const mostViewed = Object.entries(productViews).sort((a, b) => b[1] - a[1])[0];
  const avgTimes = Object.entries(pageTimes).map(([page, times]) => ({
    page,
    avgTime: Math.round(times.reduce((a, b) => a + b, 0) / times.length),
  }));
  const highestTimePage = [...avgTimes].sort((a, b) => b.avgTime - a.avgTime)[0];
  const lastLog = logs[0]; // already sorted desc

  return {
    totalVisits: logs.length,
    mostViewedProduct: mostViewed ? { id: mostViewed[0], views: mostViewed[1] } : null,
    highestTimePage: highestTimePage || null,
    dropOffPage: lastLog?.page || null,
    productViews,
    logs,
  };
}
