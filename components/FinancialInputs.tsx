"use client";

import { FinancialData } from "@/lib/types";
import { formatCurrency } from "@/lib/storage";
import { Lock, DollarSign } from "lucide-react";

interface FinancialInputsProps {
  financials: FinancialData;
  currencySymbol: string;
  onChange: (data: FinancialData) => void;
}

export default function FinancialInputs({
  financials,
  currencySymbol,
  onChange,
}: FinancialInputsProps) {
  const total = financials.costPrice + financials.markup;

  return (
    <div className="card p-5">
      <div className="mb-4 flex items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
          <Lock className="h-4 w-4" />
        </div>
        <div>
          <h2 className="section-title">Internal Pricing</h2>
          <p className="mt-1 text-sm text-slate-500">
            Admin only — cost and markup are never shown on the client PDF
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label-text">Cost Price (Paid)</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-400">
              {currencySymbol}
            </span>
            <input
              type="number"
              min="0"
              step="0.01"
              className="input-field pl-8"
              value={financials.costPrice || ""}
              onChange={(e) =>
                onChange({
                  ...financials,
                  costPrice: parseFloat(e.target.value) || 0,
                })
              }
              placeholder="0.00"
            />
          </div>
        </div>

        <div>
          <label className="label-text">Markup / Agency Fee</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-400">
              {currencySymbol}
            </span>
            <input
              type="number"
              min="0"
              step="0.01"
              className="input-field pl-8"
              value={financials.markup || ""}
              onChange={(e) =>
                onChange({
                  ...financials,
                  markup: parseFloat(e.target.value) || 0,
                })
              }
              placeholder="0.00"
            />
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between rounded-lg border border-brand-100 bg-brand-50 px-4 py-3">
        <div className="flex items-center gap-2 text-sm font-medium text-brand-900">
          <DollarSign className="h-4 w-4" />
          Total Charged to Client (PDF)
        </div>
        <span className="text-lg font-bold text-brand-700">
          {formatCurrency(total, currencySymbol)}
        </span>
      </div>
    </div>
  );
}
