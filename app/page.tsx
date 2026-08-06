"use client";

import { useEffect, useState } from "react";
import AgencySettingsPanel from "@/components/AgencySettingsPanel";
import ParserInput from "@/components/ParserInput";
import FinancialInputs from "@/components/FinancialInputs";
import ItineraryPreview from "@/components/ItineraryPreview";
import { loadAgencySettings } from "@/lib/storage";
import {
  AgencySettings,
  DEFAULT_AGENCY_SETTINGS,
  FinancialData,
  ParsedItinerary,
} from "@/lib/types";
import { Plane, Shield } from "lucide-react";

export default function Dashboard() {
  const [settings, setSettings] = useState<AgencySettings>(
    DEFAULT_AGENCY_SETTINGS
  );
  const [itinerary, setItinerary] = useState<ParsedItinerary | null>(null);
  const [financials, setFinancials] = useState<FinancialData>({
    costPrice: 0,
    markup: 0,
  });
  const [pdfLoading, setPdfLoading] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setSettings(loadAgencySettings());
    setMounted(true);
  }, []);

  const handleGeneratePDF = async () => {
    if (!itinerary) return;
    setPdfLoading(true);
    try {
      const pnr = itinerary.bookingRef || "itinerary";
      const name = itinerary.passenger.fullName
        ?.replace(/\s+/g, "-")
        .toLowerCase() || "passenger";
      const { generatePDF } = await import("@/lib/pdf");
      await generatePDF(
        "itinerary-preview",
        `${pnr}-${name}-receipt.pdf`
      );
    } catch (err) {
      console.error("PDF generation failed:", err);
      alert("Failed to generate PDF. Please try again.");
    } finally {
      setPdfLoading(false);
    }
  };

  if (!mounted) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-500 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Top Nav */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-white">
              <Plane className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900">Agency Core</h1>
              <p className="text-xs text-slate-500">
                Travel Management & Itinerary Generator
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
            <Shield className="h-3.5 w-3.5" />
            Admin Panel
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
        <div className="space-y-6">
          {/* Settings */}
          <AgencySettingsPanel settings={settings} onSave={setSettings} />

          {/* Two-column layout */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Left: Input column */}
            <div className="space-y-6">
              <ParserInput onParsed={setItinerary} />
              <FinancialInputs
                financials={financials}
                currencySymbol={settings.currencySymbol}
                onChange={setFinancials}
              />
            </div>

            {/* Right: Preview column */}
            <div>
              <ItineraryPreview
                itinerary={itinerary}
                settings={settings}
                financials={financials}
                onGeneratePDF={handleGeneratePDF}
                pdfLoading={pdfLoading}
              />
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white py-4 text-center text-xs text-slate-400">
        Agency Core · Internal Use Only · Powered by Gemini AI
      </footer>
    </div>
  );
}
