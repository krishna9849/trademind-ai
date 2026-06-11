"use client";

import useSWR from "swr";

import TradingChart from "./TradingChart";

const fetcher = (url: string) =>
  fetch(url).then((res) => res.json());

export default function LiveChart() {
  const { data } = useSWR(
    "/api/candles",
    fetcher,
    {
      refreshInterval: 60000,
    }
  );

  if (!data) {
    return null;
  }

  return (
    <TradingChart
      candles={data.data}
    />
  );
}