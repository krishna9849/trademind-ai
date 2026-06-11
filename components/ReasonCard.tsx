interface Props {
  reasons: string[];
}

export default function ReasonCard({
  reasons,
}: Props) {
  return (
    <div className="rounded-xl bg-zinc-900 p-6">

      <h2 className="mb-4 text-2xl font-bold text-white">
        Reasons
      </h2>

      <div className="space-y-2">

        {reasons.map((reason, index) => (
          <div
            key={index}
            className="rounded bg-zinc-800 p-3"
          >
            {reason}
          </div>
        ))}

      </div>

    </div>
  );
}