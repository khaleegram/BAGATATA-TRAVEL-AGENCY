"use client";

import { useState } from "react";
import { ParsedItinerary } from "@/lib/types";
import { Sparkles, Loader2 } from "lucide-react";

interface ParserInputProps {
  onParsed: (data: ParsedItinerary) => void;
}

export default function ParserInput({ onParsed }: ParserInputProps) {
  const [rawText, setRawText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleParse = async () => {
    if (!rawText.trim()) {
      setError("Please paste booking confirmation text first");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/parse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rawText }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Parse failed");

      onParsed(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to parse");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card p-5">
      <div className="mb-4">
        <h2 className="section-title">Smart AI Parser</h2>
        <p className="mt-1 text-sm text-slate-500">
          Paste raw text from Google Flights, airline emails, or booking
          confirmations
        </p>
      </div>

      <textarea
        className="input-field min-h-[220px] resize-y font-mono text-xs leading-relaxed"
        value={rawText}
        onChange={(e) => {
          setRawText(e.target.value);
          setError(null);
        }}
        placeholder={`Paste the full confirmation email or booking text here — no need to clean it up.

Works with Eurowings, Qatar Airways, Google Flights, airline emails, etc.
Marketing text, payment breakdowns, and page numbers are ignored automatically.`}
      />

      {error && (
        <div className="mt-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="mt-4">
        <button
          type="button"
          onClick={handleParse}
          disabled={loading || !rawText.trim()}
          className="btn-primary w-full sm:w-auto"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Parsing Itinerary...
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              Parse Itinerary
            </>
          )}
        </button>
      </div>
    </div>
  );
}
