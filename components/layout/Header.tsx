export default function Header() {
  return (
    <header className="flex h-16 items-center justify-between border-b border-zinc-800 bg-zinc-950 px-6">
      <div>
        <h2 className="text-xl font-semibold text-white">
          Dashboard
        </h2>

        <p className="text-sm text-zinc-400">
          Professional Option Trading Assistant
        </p>
      </div>

      <div className="flex items-center gap-4">
        <div className="rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2">
          <span className="text-sm text-zinc-300">
            Market Status
          </span>

          <div className="font-semibold text-green-400">
            LIVE
          </div>
        </div>
      </div>
    </header>
  );
}