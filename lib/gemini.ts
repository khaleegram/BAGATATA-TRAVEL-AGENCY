import { ParsedItinerary } from "./types";

export const SYSTEM_PROMPT = `You are a flight booking parser for a travel agency. The admin pastes RAW, messy confirmation text copied from airline emails (Eurowings, Qatar Airways, Google Flights, etc.). Your job is to extract structured flight data and ignore marketing, legal, payment breakdowns, and footer noise.

Return ONLY valid JSON matching this exact structure — no markdown, no explanation:

{
  "passenger": {
    "fullName": "STRING",
    "ticketNumber": "STRING",
    "passengerType": "Adult|Child|Infant"
  },
  "bookingRef": "STRING (PNR/booking reference)",
  "issueDate": "STRING",
  "bookingStatus": "STRING (e.g. Confirmed, Ticketed)",
  "flights": [
    {
      "leg": 1,
      "airline": "STRING",
      "flightNumber": "STRING (e.g. EW9245, QR1408)",
      "aircraft": "STRING",
      "cabinClass": "STRING",
      "departure": {
        "airport": "STRING (full airport name)",
        "code": "STRING (IATA 3-letter code)",
        "city": "STRING",
        "dateTime": "STRING (include date and time)",
        "terminal": "STRING"
      },
      "arrival": {
        "airport": "STRING",
        "code": "STRING",
        "city": "STRING",
        "dateTime": "STRING",
        "terminal": "STRING"
      },
      "duration": "STRING (e.g. 1 hr 20 mins)",
      "seat": "STRING",
      "meal": "STRING"
    }
  ],
  "layovers": [
    {
      "airportCode": "STRING (IATA code of connecting airport)",
      "airportName": "STRING",
      "duration": "STRING (e.g. 2 hrs 15 mins)"
    }
  ],
  "baggage": {
    "checkedBaggage": "STRING",
    "cabinBaggage": "STRING"
  }
}

Parsing rules:
- Extract every flight leg in chronological order.
- "booking code", "booking reference", "PNR", "record locator" → bookingRef (e.g. DGWS2C).
- "Date of booking" → issueDate.
- Passenger lines like "Passenger 1 : MR John Doe" → fullName "John Doe" (drop titles MR/MRS/MS/MISS/DR).
- Flight lines like "Flight Number EW 9245" on "24.07.2026" → airline "Eurowings", flightNumber "EW9245", flightDate from that line.
- Route lines like "Copenhagen ( CPH ) - Dusseldorf ( DUS )" → departure CPH / arrival DUS with city names.
- Separate "Departure 20:55 Copenhagen" and "Arrival 22:15 Dusseldorf" → combine with flight date into dateTime fields.
- "* Operated by Avion Express Malta" → put in aircraft or airline notes if no aircraft type; prefer aircraft field.
- Fare types like BASIC, SMART, BIZclass → cabinClass.
- Checked baggage from "Additionally booked extras" or baggage sections (e.g. "1 x 1st piece of checked baggage (12kg)").
- Hand baggage rules from confirmation → cabinBaggage summary.
- Calculate flight duration from departure/arrival times when not stated.
- For layovers: compare arrival of leg N with departure of leg N+1; calculate duration. Single-leg trips → empty layovers array.
- Use empty string "" for fields not found. Default passengerType to "Adult" if unclear.
- Use IATA codes (CPH, DUS, LOS, DOH, LHR).
- IGNORE: payment totals, taxes, marketing, check-in tips, app downloads, page numbers ("Seite 1 von 5").`;

const EMPTY_LOCATION = {
  airport: "",
  code: "",
  city: "",
  dateTime: "",
  terminal: "",
};

export function normalizeParsedItinerary(data: ParsedItinerary): ParsedItinerary {
  return {
    bookingRef: data.bookingRef || "",
    issueDate: data.issueDate || "",
    bookingStatus: data.bookingStatus || "Confirmed",
    passenger: {
      fullName: cleanPassengerName(data.passenger?.fullName || ""),
      ticketNumber: data.passenger?.ticketNumber || "",
      passengerType: data.passenger?.passengerType || "Adult",
    },
    flights: (data.flights || []).map((flight, index) => ({
      leg: flight.leg || index + 1,
      airline: flight.airline || "",
      flightNumber: flight.flightNumber || "",
      aircraft: flight.aircraft || "",
      cabinClass: flight.cabinClass || "",
      departure: { ...EMPTY_LOCATION, ...flight.departure },
      arrival: { ...EMPTY_LOCATION, ...flight.arrival },
      duration: flight.duration || "",
      seat: flight.seat || "",
      meal: flight.meal || "",
    })),
    layovers: data.layovers || [],
    baggage: {
      checkedBaggage: data.baggage?.checkedBaggage || "",
      cabinBaggage: data.baggage?.cabinBaggage || "",
    },
  };
}

function cleanPassengerName(name: string): string {
  return name.replace(/^(MR|MRS|MS|MISS|DR)\.?\s+/i, "").trim();
}

export function validateParsedItinerary(data: unknown): ParsedItinerary {
  if (!data || typeof data !== "object") {
    throw new Error("Invalid response structure");
  }

  const obj = data as Record<string, unknown>;

  if (!obj.flights || !Array.isArray(obj.flights) || obj.flights.length === 0) {
    throw new Error("No flight legs found in the confirmation text");
  }

  return normalizeParsedItinerary(obj as unknown as ParsedItinerary);
}
