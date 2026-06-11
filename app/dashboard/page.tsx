"use client";

import useSWR from "swr";

import { fetcher } from "@/lib/fetcher";

import AnalyzeButton from "@/components/AnalyzeButton";
import LiveChart from "@/components/LiveChart";
import TradeHistory from "@/components/TradeHistory";

export default function DashboardPage() {
  const { data, isLoading, error } = useSWR(
    "/api/dashboard",
    fetcher,
    {
      refreshInterval: 60000,
      revalidateOnFocus: false,
    }
  );

  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-black text-white">
        Loading...
      </main>
    );
  }

  if (error) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-black text-white">
        Failed to load dashboard
      </main>
    );
  }

  const analysis = data?.analysis;
  const activeTrade = data?.activeTrade;

  return (
    <main className="min-h-screen bg-black p-8 text-white">

      <div className="mb-8 flex items-center justify-between">

        <div>
          <h1 className="text-4xl font-bold">
            TradeMind AI
          </h1>

          <p className="mt-2 text-zinc-400">
            Professional Option Buying Assistant
          </p>
        </div>

        <AnalyzeButton />

      </div>

      {!analysis ? (
        <div className="rounded-xl bg-zinc-900 p-10 text-center">

          <h2 className="text-3xl font-bold">
            No Analysis Available
          </h2>

          <p className="mt-4 text-zinc-400">
            Click "Analyze Now" to generate your first trade decision.
          </p>

        </div>
      ) : (
        <>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">

            <div className="rounded-xl bg-zinc-900 p-6">
              <div className="text-zinc-400">
                Decision
              </div>

              <div className="mt-4 text-3xl font-bold">
                {analysis.action}
              </div>
            </div>

            <div className="rounded-xl bg-zinc-900 p-6">
              <div className="text-zinc-400">
                Confidence
              </div>

              <div className="mt-4 text-3xl font-bold">
                {analysis.confidence}%
              </div>
            </div>

            <div className="rounded-xl bg-zinc-900 p-6">
              <div className="text-zinc-400">
                Entry
              </div>

              <div className="mt-4 text-3xl font-bold">
                {analysis.entry}
              </div>
            </div>

            <div className="rounded-xl bg-zinc-900 p-6">
              <div className="text-zinc-400">
                Stop Loss
              </div>

              <div className="mt-4 text-3xl font-bold">
                {analysis.stopLoss}
              </div>
            </div>

          </div>

          <div className="mt-8">
            <LiveChart />
          </div>

          <div className="mt-8 rounded-xl bg-zinc-900 p-6">

            <h2 className="mb-6 text-2xl font-bold">
              Analysis Reasons
            </h2>

            <div className="space-y-3">

              {(analysis.reasons ?? []).map(
                (reason: string, index: number) => (
                  <div
                    key={index}
                    className="rounded-lg bg-zinc-800 p-3"
                  >
                    {reason}
                  </div>
                )
              )}

            </div>

          </div>

          <div className="mt-8 rounded-xl bg-zinc-900 p-6">

            <h2 className="mb-6 text-2xl font-bold">
              Active Trade
            </h2>

            {activeTrade ? (
              <div className="grid gap-4 md:grid-cols-3">

                <div>
                  <div className="text-zinc-400">
                    Action
                  </div>

                  <div className="mt-2 text-xl">
                    {activeTrade.action}
                  </div>
                </div>

                <div>
                  <div className="text-zinc-400">
                    Entry
                  </div>

                  <div className="mt-2 text-xl">
                    {activeTrade.entry}
                  </div>
                </div>

                <div>
                  <div className="text-zinc-400">
                    Current Price
                  </div>

                  <div className="mt-2 text-xl">
                    {activeTrade.currentPrice}
                  </div>
                </div>

              </div>
            ) : (
              <div className="text-zinc-400">
                No Active Trade
              </div>
            )}

          </div>

          <div className="mt-8">
            <TradeHistory />
          </div>

        </>
      )}

    </main>
  );
}