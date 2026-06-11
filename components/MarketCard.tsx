interface Props {
  price: number;
  structure: string;
}

export default function MarketCard({
  price,
  structure,
}: Props) {
  return (
    <div className="rounded-xl bg-zinc-900 p-6">

      <h2 className="text-xl font-semibold text-white">
        Market
      </h2>

      <div className="mt-6 text-4xl font-bold text-white">
        {price}
      </div>

      <div className="mt-4 text-green-400">
        {structure}
      </div>

    </div>
  );
}