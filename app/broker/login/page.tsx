export default function BrokerLoginPage() {
  return (
    <div className="flex h-screen items-center justify-center bg-zinc-950">
      <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-8">
        <h1 className="mb-3 text-2xl font-bold text-white">
          TradeMind AI
        </h1>

        <p className="mb-6 text-zinc-400">
          Connect your Zerodha account to continue.
        </p>

        <a
          href="/api/broker/login"
          className="rounded-lg bg-blue-600 px-6 py-3 text-white transition hover:bg-blue-700"
        >
          Login with Zerodha
        </a>
      </div>
    </div>
  );
}