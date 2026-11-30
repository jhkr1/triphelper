"use client";

import { useEffect, useState } from "react";
import { fetchExchange, formatRate } from "@/lib/exchange";
import { addDays } from "@/lib/trip-model";
import { fetchDailyForecast, type DailyForecast } from "@/lib/weather";
import type { Trip } from "@/types/trip";

/** 플래너 옆 칸과 일정표에 쓰는 실시간 정보: 환율(현지 통화 → 원), 날짜별 날씨 예보(최대 16일 후까지) */
export function usePlannerInfo(trip: Trip, currencyCode: string) {
  const [rate, setRate] = useState<{ code: string; text: string } | null>(null);
  useEffect(() => {
    let alive = true;
    const code = currencyCode;
    if (code === "KRW") return;
    fetchExchange(code)
      .then((ex) => { if (alive) setRate({ code, text: `1 ${code} = ${formatRate(ex.rate)}원` }); })
      .catch(() => { if (alive) setRate({ code, text: "불러오지 못함" }); });
    return () => { alive = false; };
  }, [currencyCode]);
  const rateText = currencyCode === "KRW" ? "원화 사용" : rate?.code === currencyCode ? rate.text : "불러오는 중…";

  const forecastKey = `${trip.center.lat.toFixed(2)},${trip.center.lng.toFixed(2)}`;
  const [forecast, setForecast] = useState<{ key: string; byDate: Record<string, DailyForecast> } | null>(null);
  useEffect(() => {
    let alive = true;
    fetchDailyForecast(trip.center.lat, trip.center.lng)
      .then((list) => { if (alive) setForecast({ key: forecastKey, byDate: Object.fromEntries(list.map((d) => [d.date, d])) }); })
      .catch(() => { /* 예보 없이 표시 */ });
    return () => { alive = false; };
  }, [forecastKey, trip.center.lat, trip.center.lng]);
  // 날짜 미정이면 날짜별 예보를 붙일 수 없다
  const byDate = !trip.datesUnset && forecast?.key === forecastKey ? forecast.byDate : {};
  const rainyIndex = trip.days.findIndex((_, i) => (byDate[addDays(trip.start, i)]?.rainChance ?? 0) >= 50);
  const rainyDay = rainyIndex >= 0
    ? (() => { const f = byDate[addDays(trip.start, rainyIndex)]; return { index: rainyIndex, start: trip.start, text: `강수 ${Math.round(f.rainChance)}% · 최저 ${Math.round(f.tempMin)}°` }; })()
    : null;

  return { rateText, byDate, rainyDay };
}
