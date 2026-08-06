export const PARSED_ITINERARY_SCHEMA = {
  type: "object",
  properties: {
    passenger: {
      type: "object",
      properties: {
        fullName: { type: "string" },
        ticketNumber: { type: "string" },
        passengerType: { type: "string" },
      },
      required: ["fullName", "ticketNumber", "passengerType"],
    },
    bookingRef: { type: "string" },
    issueDate: { type: "string" },
    bookingStatus: { type: "string" },
    flights: {
      type: "array",
      items: {
        type: "object",
        properties: {
          leg: { type: "number" },
          airline: { type: "string" },
          flightNumber: { type: "string" },
          aircraft: { type: "string" },
          cabinClass: { type: "string" },
          departure: {
            type: "object",
            properties: {
              airport: { type: "string" },
              code: { type: "string" },
              city: { type: "string" },
              dateTime: { type: "string" },
              terminal: { type: "string" },
            },
            required: ["airport", "code", "city", "dateTime", "terminal"],
          },
          arrival: {
            type: "object",
            properties: {
              airport: { type: "string" },
              code: { type: "string" },
              city: { type: "string" },
              dateTime: { type: "string" },
              terminal: { type: "string" },
            },
            required: ["airport", "code", "city", "dateTime", "terminal"],
          },
          duration: { type: "string" },
          seat: { type: "string" },
          meal: { type: "string" },
        },
        required: [
          "leg",
          "airline",
          "flightNumber",
          "aircraft",
          "cabinClass",
          "departure",
          "arrival",
          "duration",
          "seat",
          "meal",
        ],
      },
    },
    layovers: {
      type: "array",
      items: {
        type: "object",
        properties: {
          airportCode: { type: "string" },
          airportName: { type: "string" },
          duration: { type: "string" },
        },
        required: ["airportCode", "airportName", "duration"],
      },
    },
    baggage: {
      type: "object",
      properties: {
        checkedBaggage: { type: "string" },
        cabinBaggage: { type: "string" },
      },
      required: ["checkedBaggage", "cabinBaggage"],
    },
  },
  required: [
    "passenger",
    "bookingRef",
    "issueDate",
    "bookingStatus",
    "flights",
    "layovers",
    "baggage",
  ],
};

export function parseModelJson(responseText: string): unknown {
  try {
    return JSON.parse(responseText);
  } catch {
    const start = responseText.indexOf("{");
    const end = responseText.lastIndexOf("}");
    if (start === -1 || end === -1) {
      throw new Error("AI returned invalid JSON");
    }
    return JSON.parse(responseText.slice(start, end + 1));
  }
}
