"use client";

import { useState } from "react";

export default function AnalyzeButton() {
  const [loading, setLoading] = useState(false);

  async function analyze() {
    try {
      setLoading(true);

      await fetch("/api/scheduler");

      window.location.reload();
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={analyze}
      disabled={loading}
      className="rounded-lg bg-green-600 px-5 py-3 font-semibold text-white hover:bg-green-700 disabled:opacity-50"
    >
      {loading ? "Analyzing..." : "Analyze Now"}
    </button>
  );
}