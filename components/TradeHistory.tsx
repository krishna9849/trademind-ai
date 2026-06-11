"use client";

import useSWR from "swr";

const fetcher = (url: string) =>
  fetch(url).then((res) => res.json());

export default function TradeHistory() {
  const { data } = useSWR(
    "/api/history",
    fetcher,
    {
      refreshInterval: 60000,
    }
  );

  if (!data?.data) {
    return null;
  }

  return (
    <div className="rounded-xl bg-zinc-900 p-6">

      <h2 className="mb-6 text-2xl font-bold text-white">
        Trade History
      </h2>

      <table className="w-full text-left text-white">

        <thead>

          <tr>

            <th>Action</th>

            <th>Entry</th>

            <th>Exit</th>

            <th>PnL</th>

            <th>Status</th>

          </tr>

        </thead>

        <tbody>

          {data.data.map((trade: any) => (

            <tr key={trade.id}>

              <td>{trade.action}</td>

              <td>{trade.entry}</td>

              <td>{trade.exit}</td>

              <td>{trade.pnl}</td>

              <td>{trade.status}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}