export interface AgencySettings {
  agencyName: string;
  logoUrl: string;
  phone: string;
  email: string;
  address: string;
  currency: string;
  currencySymbol: string;
  termsFooter: string;
}

export interface ParsedPassenger {
  fullName: string;
  ticketNumber: string;
  passengerType: string;
}

export interface FlightLocation {
  airport: string;
  code: string;
  city: string;
  dateTime: string;
  terminal: string;
}

export interface ParsedFlight {
  leg: number;
  airline: string;
  flightNumber: string;
  aircraft: string;
  cabinClass: string;
  departure: FlightLocation;
  arrival: FlightLocation;
  duration: string;
  seat: string;
  meal: string;
}

export interface ParsedLayover {
  airportCode: string;
  airportName: string;
  duration: string;
}

export interface ParsedBaggage {
  checkedBaggage: string;
  cabinBaggage: string;
}

export interface ParsedItinerary {
  passenger: ParsedPassenger;
  bookingRef: string;
  issueDate: string;
  bookingStatus: string;
  flights: ParsedFlight[];
  layovers: ParsedLayover[];
  baggage: ParsedBaggage;
}

export interface FinancialData {
  costPrice: number;
  markup: number;
}

export const DEFAULT_AGENCY_SETTINGS: AgencySettings = {
  agencyName: "Argalengz Travel Agency",
  logoUrl: "",
  phone: "",
  email: "",
  address: "",
  currency: "USD",
  currencySymbol: "$",
  termsFooter:
    "This itinerary is subject to airline terms and conditions. Please arrive at the airport at least 3 hours before international departures. Changes and cancellations may incur fees.",
};

export const CURRENCY_OPTIONS = [
  { code: "USD", symbol: "$", label: "USD ($)" },
  { code: "NGN", symbol: "₦", label: "NGN (₦)" },
  { code: "EUR", symbol: "€", label: "EUR (€)" },
  { code: "GBP", symbol: "£", label: "GBP (£)" },
  { code: "CAD", symbol: "C$", label: "CAD (C$)" },
  { code: "AED", symbol: "AED", label: "AED" },
];
