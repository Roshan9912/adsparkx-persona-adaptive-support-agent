export interface Activity {
  _id?: string;
  title: string;
  description: string;
  estimatedCostUSD: number;
  timeOfDay: string;
}

export interface ItineraryDay {
  dayNumber: number;
  activities: Activity[];
}

export interface Hotel {
  _id?: string;
  name: string;
  tier: string;
  estimatedCostNightUSD: number;
  rating: string;
}

export interface PackingItem {
  _id?: string;
  item: string;
  category: string;
  isPacked: boolean;
}

export interface Trip {
  _id: string;
  destination: string;
  durationDays: number;
  budgetTier: string;

  itinerary: ItineraryDay[];

  hotels: Hotel[];

  packingList: PackingItem[];

  estimatedBudget: {
    transport: number;
    accommodation: number;
    food: number;
    activities: number;
    total: number;
  };
}