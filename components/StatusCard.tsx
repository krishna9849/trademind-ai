interface Props {
  title: string;
  value: string | number;
}

export default function StatusCard({
  title,
  value,
}: Props) {
  return (
    <div className="rounded-xl bg-zinc-900 p-6">

      <div className="text-zinc-400">
        {title}
      </div>

      <div className="mt-4 text-3xl font-bold text-white">
        {value}
      </div>

    </div>
  );
}