"use client";

import { forwardRef } from "react";
import {
  AgencySettings,
  FinancialData,
  ParsedItinerary,
} from "@/lib/types";
import { formatCurrency } from "@/lib/storage";
import {
  Plane,
  Clock,
  Luggage,
  User,
  MapPin,
  Download,
  Loader2,
} from "lucide-react";

interface ItineraryPreviewProps {
  itinerary: ParsedItinerary | null;
  settings: AgencySettings;
  financials: FinancialData;
  onGeneratePDF: () => void;
  pdfLoading: boolean;
}

const ItineraryPreview = forwardRef<HTMLDivElement, ItineraryPreviewProps>(
  function ItineraryPreview(
    { itinerary, settings, financials, onGeneratePDF, pdfLoading },
    ref
  ) {
    const totalPrice = financials.costPrice + financials.markup;

    if (!itinerary) {
      return (
        <div className="card flex min-h-[400px] flex-col items-center justify-center p-8 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
            <Plane className="h-8 w-8 text-slate-400" />
          </div>
          <h3 className="text-lg font-semibold text-slate-700">
            No Itinerary Yet
          </h3>
          <p className="mt-2 max-w-sm text-sm text-slate-500">
            Paste a booking confirmation and click &quot;Parse Itinerary&quot;
            to see a live preview here
          </p>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="section-title">Document Preview</h2>
          <button
            type="button"
            onClick={onGeneratePDF}
            disabled={pdfLoading}
            className="btn-primary no-print"
          >
            {pdfLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Download className="h-4 w-4" />
                Generate Branded PDF
              </>
            )}
          </button>
        </div>

        <div
          ref={ref}
          id="itinerary-preview"
          className="pdf-document overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
          style={{ width: "100%", maxWidth: "794px", margin: "0 auto" }}
        >
          {/* Header */}
          <div
            style={{
              background: "linear-gradient(135deg, #1e3a5f 0%, #2563eb 100%)",
              padding: "28px 32px",
              color: "#ffffff",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                {settings.logoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={settings.logoUrl}
                    alt={settings.agencyName}
                    style={{
                      height: "48px",
                      maxWidth: "140px",
                      objectFit: "contain",
                      filter: "brightness(0) invert(1)",
                    }}
                  />
                ) : (
                  <div
                    style={{
                      width: "48px",
                      height: "48px",
                      borderRadius: "8px",
                      background: "rgba(255,255,255,0.15)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "20px",
                      fontWeight: 700,
                    }}
                  >
                    {settings.agencyName.charAt(0) || "A"}
                  </div>
                )}
                <div>
                  <div style={{ fontSize: "20px", fontWeight: 700 }}>
                    {settings.agencyName}
                  </div>
                  <div
                    style={{
                      fontSize: "12px",
                      opacity: 0.85,
                      marginTop: "4px",
                    }}
                  >
                    {settings.phone && <span>{settings.phone}</span>}
                    {settings.phone && settings.email && (
                      <span> · </span>
                    )}
                    {settings.email && <span>{settings.email}</span>}
                  </div>
                </div>
              </div>

              <div
                style={{
                  background: "#16a34a",
                  color: "#ffffff",
                  padding: "6px 16px",
                  borderRadius: "6px",
                  fontSize: "11px",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                {itinerary.bookingStatus || "Confirmed"}
              </div>
            </div>
          </div>

          {/* Booking Info Bar */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "16px",
              padding: "20px 32px",
              background: "#f8fafc",
              borderBottom: "1px solid #e2e8f0",
            }}
          >
            <InfoBlock
              label="Passenger"
              value={itinerary.passenger.fullName || "—"}
            />
            <InfoBlock
              label="Booking Reference"
              value={itinerary.bookingRef || "—"}
              mono
            />
            <InfoBlock
              label="Issue Date"
              value={itinerary.issueDate || "—"}
            />
          </div>

          {/* Passenger Details */}
          {(itinerary.passenger.ticketNumber ||
            itinerary.passenger.passengerType) && (
            <div style={{ padding: "16px 32px", borderBottom: "1px solid #e2e8f0" }}>
              <SectionLabel icon={<User size={14} />} text="Passenger Details" />
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, 1fr)",
                  gap: "12px",
                  marginTop: "8px",
                }}
              >
                {itinerary.passenger.ticketNumber && (
                  <DetailItem
                    label="Ticket Number"
                    value={itinerary.passenger.ticketNumber}
                  />
                )}
                {itinerary.passenger.passengerType && (
                  <DetailItem
                    label="Passenger Type"
                    value={itinerary.passenger.passengerType}
                  />
                )}
              </div>
            </div>
          )}

          {/* Flight Timeline */}
          <div style={{ padding: "20px 32px" }}>
            <SectionLabel icon={<Plane size={14} />} text="Flight Itinerary" />

            {itinerary.flights.map((flight, index) => (
              <div key={flight.leg}>
                {/* Layover card before this leg (except first) */}
                {index > 0 &&
                  itinerary.layovers[index - 1] && (
                    <LayoverCard layover={itinerary.layovers[index - 1]} />
                  )}

                <FlightLegCard flight={flight} />
              </div>
            ))}
          </div>

          {/* Baggage */}
          {(itinerary.baggage?.checkedBaggage ||
            itinerary.baggage?.cabinBaggage) && (
            <div
              style={{
                padding: "16px 32px",
                borderTop: "1px solid #e2e8f0",
                background: "#fafafa",
              }}
            >
              <SectionLabel icon={<Luggage size={14} />} text="Baggage Allowance" />
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, 1fr)",
                  gap: "12px",
                  marginTop: "8px",
                }}
              >
                {itinerary.baggage.checkedBaggage && (
                  <DetailItem
                    label="Checked Baggage"
                    value={itinerary.baggage.checkedBaggage}
                  />
                )}
                {itinerary.baggage.cabinBaggage && (
                  <DetailItem
                    label="Cabin Baggage"
                    value={itinerary.baggage.cabinBaggage}
                  />
                )}
              </div>
            </div>
          )}

          {/* Total Price — ONLY total, never cost/markup */}
          <div
            style={{
              padding: "24px 32px",
              background: "#1e3a5f",
              color: "#ffffff",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <div style={{ fontSize: "12px", opacity: 0.75, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                Total Amount Paid
              </div>
              <div style={{ fontSize: "11px", opacity: 0.6, marginTop: "4px" }}>
                All taxes and fees included
              </div>
            </div>
            <div style={{ fontSize: "28px", fontWeight: 700 }}>
              {formatCurrency(totalPrice, settings.currencySymbol)}
            </div>
          </div>

          {/* Footer */}
          <div
            style={{
              padding: "20px 32px",
              borderTop: "1px solid #e2e8f0",
              fontSize: "11px",
              color: "#64748b",
              lineHeight: 1.6,
            }}
          >
            {settings.address && (
              <div style={{ marginBottom: "8px" }}>
                <MapPin
                  size={12}
                  style={{ display: "inline", marginRight: "4px", verticalAlign: "middle" }}
                />
                {settings.address}
              </div>
            )}
            <p>{settings.termsFooter}</p>
            <p style={{ marginTop: "12px", fontSize: "10px", opacity: 0.7 }}>
              Generated by {settings.agencyName} · {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
            </p>
          </div>
        </div>
      </div>
    );
  }
);

export default ItineraryPreview;

function InfoBlock({
  label,
  value,
  mono,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div>
      <div
        style={{
          fontSize: "10px",
          textTransform: "uppercase",
          letterSpacing: "0.08em",
          color: "#64748b",
          marginBottom: "4px",
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontSize: "14px",
          fontWeight: 600,
          color: "#1e293b",
          fontFamily: mono ? "JetBrains Mono, monospace" : "inherit",
        }}
      >
        {value}
      </div>
    </div>
  );
}

function SectionLabel({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "6px",
        fontSize: "11px",
        fontWeight: 600,
        textTransform: "uppercase",
        letterSpacing: "0.08em",
        color: "#64748b",
        marginBottom: "12px",
      }}
    >
      {icon}
      {text}
    </div>
  );
}

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div style={{ fontSize: "10px", color: "#94a3b8", marginBottom: "2px" }}>
        {label}
      </div>
      <div style={{ fontSize: "13px", fontWeight: 500, color: "#334155" }}>
        {value}
      </div>
    </div>
  );
}

function LayoverCard({
  layover,
}: {
  layover: { airportCode: string; airportName: string; duration: string };
}) {
  return (
    <div
      style={{
        margin: "12px 0",
        padding: "12px 16px",
        background: "#fef3c7",
        border: "1px dashed #f59e0b",
        borderRadius: "8px",
        display: "flex",
        alignItems: "center",
        gap: "10px",
      }}
    >
      <Clock size={16} color="#d97706" />
      <div style={{ fontSize: "13px", color: "#92400e", fontWeight: 500 }}>
        {layover.duration} layover in{" "}
        <strong>
          {layover.airportCode}
          {layover.airportName ? ` (${layover.airportName})` : ""}
        </strong>
      </div>
    </div>
  );
}

function FlightLegCard({
  flight,
}: {
  flight: ParsedItinerary["flights"][0];
}) {
  return (
    <div
      style={{
        border: "1px solid #e2e8f0",
        borderRadius: "10px",
        overflow: "hidden",
        marginBottom: "12px",
      }}
    >
      {/* Leg header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "12px 16px",
          background: "#f1f5f9",
          borderBottom: "1px solid #e2e8f0",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div
            style={{
              width: "28px",
              height: "28px",
              borderRadius: "50%",
              background: "#2563eb",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "12px",
              fontWeight: 700,
            }}
          >
            {flight.leg}
          </div>
          <div>
            <div style={{ fontSize: "14px", fontWeight: 600, color: "#1e293b" }}>
              {flight.airline}{" "}
              <span style={{ fontFamily: "JetBrains Mono, monospace" }}>
                {flight.flightNumber}
              </span>
            </div>
            <div style={{ fontSize: "11px", color: "#64748b", marginTop: "2px" }}>
              {[flight.cabinClass, flight.aircraft].filter(Boolean).join(" · ")}
            </div>
          </div>
        </div>
        {flight.duration && (
          <div
            style={{
              fontSize: "12px",
              color: "#64748b",
              display: "flex",
              alignItems: "center",
              gap: "4px",
            }}
          >
            <Clock size={12} />
            {flight.duration}
          </div>
        )}
      </div>

      {/* Route */}
      <div style={{ padding: "16px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr auto 1fr",
            gap: "12px",
            alignItems: "center",
          }}
        >
          {/* Departure */}
          <div>
            <div
              style={{
                fontSize: "22px",
                fontWeight: 700,
                fontFamily: "JetBrains Mono, monospace",
                color: "#1e293b",
              }}
            >
              {flight.departure.code || "—"}
            </div>
            <div style={{ fontSize: "12px", color: "#64748b", marginTop: "2px" }}>
              {flight.departure.city || flight.departure.airport}
            </div>
            <div
              style={{
                fontSize: "13px",
                fontWeight: 500,
                color: "#334155",
                marginTop: "6px",
              }}
            >
              {flight.departure.dateTime || "—"}
            </div>
            {flight.departure.terminal && (
              <div style={{ fontSize: "11px", color: "#94a3b8", marginTop: "2px" }}>
                Terminal {flight.departure.terminal}
              </div>
            )}
          </div>

          {/* Arrow */}
          <div style={{ textAlign: "center", color: "#94a3b8" }}>
            <Plane size={20} style={{ transform: "rotate(90deg)" }} />
          </div>

          {/* Arrival */}
          <div style={{ textAlign: "right" }}>
            <div
              style={{
                fontSize: "22px",
                fontWeight: 700,
                fontFamily: "JetBrains Mono, monospace",
                color: "#1e293b",
              }}
            >
              {flight.arrival.code || "—"}
            </div>
            <div style={{ fontSize: "12px", color: "#64748b", marginTop: "2px" }}>
              {flight.arrival.city || flight.arrival.airport}
            </div>
            <div
              style={{
                fontSize: "13px",
                fontWeight: 500,
                color: "#334155",
                marginTop: "6px",
              }}
            >
              {flight.arrival.dateTime || "—"}
            </div>
            {flight.arrival.terminal && (
              <div style={{ fontSize: "11px", color: "#94a3b8", marginTop: "2px" }}>
                Terminal {flight.arrival.terminal}
              </div>
            )}
          </div>
        </div>

        {/* Seat & Meal */}
        {(flight.seat || flight.meal) && (
          <div
            style={{
              display: "flex",
              gap: "16px",
              marginTop: "12px",
              paddingTop: "12px",
              borderTop: "1px solid #f1f5f9",
              fontSize: "12px",
              color: "#64748b",
            }}
          >
            {flight.seat && <span>Seat: <strong>{flight.seat}</strong></span>}
            {flight.meal && <span>Meal: <strong>{flight.meal}</strong></span>}
          </div>
        )}
      </div>
    </div>
  );
}
