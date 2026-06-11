export default function DashboardHeader() {
  return (
    <div className="flex items-center justify-between mb-8">
      <div>
        <h1 className="text-4xl font-bold text-white">
          TradeMind AI
        </h1>

        <p className="text-zinc-400">
          Professional Option Buying Assistant
        </p>
      </div>

      <div className="rounded-lg bg-zinc-900 px-4 py-2 text-white">
        Live
      </div>
    </div>
  );
}