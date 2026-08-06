"use client";

import { useState } from "react";
import {
  AgencySettings,
  CURRENCY_OPTIONS,
  DEFAULT_AGENCY_SETTINGS,
} from "@/lib/types";
import { saveAgencySettings } from "@/lib/storage";
import { Settings, Save, ChevronDown, ChevronUp } from "lucide-react";

interface AgencySettingsPanelProps {
  settings: AgencySettings;
  onSave: (settings: AgencySettings) => void;
}

export default function AgencySettingsPanel({
  settings,
  onSave,
}: AgencySettingsPanelProps) {
  const [form, setForm] = useState<AgencySettings>(settings);
  const [expanded, setExpanded] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleChange = (field: keyof AgencySettings, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setSaved(false);
  };

  const handleCurrencyChange = (code: string) => {
    const option = CURRENCY_OPTIONS.find((c) => c.code === code);
    if (option) {
      setForm((prev) => ({
        ...prev,
        currency: option.code,
        currencySymbol: option.symbol,
      }));
      setSaved(false);
    }
  };

  const handleSave = () => {
    saveAgencySettings(form);
    onSave(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleReset = () => {
    setForm(DEFAULT_AGENCY_SETTINGS);
    saveAgencySettings(DEFAULT_AGENCY_SETTINGS);
    onSave(DEFAULT_AGENCY_SETTINGS);
  };

  return (
    <div className="card">
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="flex w-full items-center justify-between px-5 py-4 text-left"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
            <Settings className="h-4 w-4" />
          </div>
          <div>
            <h2 className="section-title">Agency Settings & Branding</h2>
            <p className="text-sm text-slate-500">
              {form.agencyName || "Configure your agency details"}
            </p>
          </div>
        </div>
        {expanded ? (
          <ChevronUp className="h-5 w-5 text-slate-400" />
        ) : (
          <ChevronDown className="h-5 w-5 text-slate-400" />
        )}
      </button>

      {expanded && (
        <div className="border-t border-slate-100 px-5 pb-5 pt-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="label-text">Agency Name</label>
              <input
                type="text"
                className="input-field"
                value={form.agencyName}
                onChange={(e) => handleChange("agencyName", e.target.value)}
                placeholder="Apex Travel & Tours"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="label-text">Logo URL</label>
              <input
                type="url"
                className="input-field"
                value={form.logoUrl}
                onChange={(e) => handleChange("logoUrl", e.target.value)}
                placeholder="https://example.com/logo.png"
              />
              {form.logoUrl && (
                <div className="mt-2 flex items-center gap-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={form.logoUrl}
                    alt="Logo preview"
                    className="h-10 max-w-[160px] object-contain"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                </div>
              )}
            </div>

            <div>
              <label className="label-text">Phone</label>
              <input
                type="tel"
                className="input-field"
                value={form.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                placeholder="+234 800 000 0000"
              />
            </div>

            <div>
              <label className="label-text">Email</label>
              <input
                type="email"
                className="input-field"
                value={form.email}
                onChange={(e) => handleChange("email", e.target.value)}
                placeholder="info@agency.com"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="label-text">Physical Address</label>
              <input
                type="text"
                className="input-field"
                value={form.address}
                onChange={(e) => handleChange("address", e.target.value)}
                placeholder="123 Main Street, Lagos, Nigeria"
              />
            </div>

            <div>
              <label className="label-text">Default Currency</label>
              <select
                className="input-field"
                value={form.currency}
                onChange={(e) => handleCurrencyChange(e.target.value)}
              >
                {CURRENCY_OPTIONS.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="label-text">Terms & Footer Text (PDF)</label>
              <textarea
                className="input-field min-h-[80px] resize-y"
                value={form.termsFooter}
                onChange={(e) => handleChange("termsFooter", e.target.value)}
                rows={3}
              />
            </div>
          </div>

          <div className="mt-5 flex items-center gap-3">
            <button type="button" onClick={handleSave} className="btn-primary">
              <Save className="h-4 w-4" />
              {saved ? "Saved!" : "Save Settings"}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="btn-secondary"
            >
              Reset Defaults
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
