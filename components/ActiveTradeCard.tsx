interface Props {
  trade: any;
}

export default function ActiveTradeCard({
  trade,
}: Props) {
  if (!trade) {
    return (
      <div className="rounded-xl bg-zinc-900 p-6 text-white">
        No Active Trade
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-zinc-900 p-6">

      <h2 className="text-xl font-semibold text-white">
        Active Trade
      </h2>

      <div className="mt-4 text-white">

        Entry : {trade.entry}

      </div>

      <div className="mt-2 text-white">

        SL : {trade.stopLoss}

      </div>

      <div className="mt-2 text-white">

        T1 : {trade.target1}

      </div>

      <div className="mt-2 text-white">

        T2 : {trade.target2}

      </div>

      <div className="mt-2 text-white">

        T3 : {trade.target3}

      </div>

    </div>
  );
}