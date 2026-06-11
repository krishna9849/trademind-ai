"use client";

import { useEffect, useRef } from "react";
import {
  createChart,
  CandlestickSeries,
  ColorType,
  UTCTimestamp,
} from "lightweight-charts";

interface Candle {
  timestamp: string;
  open: number;
  high: number;
  low: number;
  close: number;
}

interface Props {
  candles: Candle[];
}

export default function TradingChart({
  candles,
}: Props) {
  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    const chart = createChart(chartRef.current, {
      width: chartRef.current.clientWidth,
      height: 500,

      layout: {
        background: {
          type: ColorType.Solid,
          color: "#09090b",
        },

        textColor: "#ffffff",
      },

      grid: {
        vertLines: {
          color: "#27272a",
        },

        horzLines: {
          color: "#27272a",
        },
      },
    });

    const series = chart.addSeries(
      CandlestickSeries
    );

   series.setData(
  candles.map((item) => ({
    time: (
      Math.floor(
        new Date(item.timestamp).getTime() / 1000
      ) as UTCTimestamp
    ),
    open: item.open,
    high: item.high,
    low: item.low,
    close: item.close,
  }))
);
    return () => {
      chart.remove();
    };
  }, [candles]);

  return (
    <div
      ref={chartRef}
      className="w-full rounded-xl"
    />
  );
}