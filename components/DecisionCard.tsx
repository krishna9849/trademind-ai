interface Props {
  action: string;
  confidence: number;
}

export default function DecisionCard({
  action,
  confidence,
}: Props) {
  return (
    <div className="rounded-xl bg-zinc-900 p-6">

      <h2 className="text-xl font-semibold text-white">
        Decision
      </h2>

      <div className="mt-6 text-4xl font-bold text-blue-400">
        {action}
      </div>

      <div className="mt-4 text-white">
        Confidence : {confidence}%
      </div>

    </div>
  );
}