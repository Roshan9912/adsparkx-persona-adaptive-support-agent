const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

async function generateTrip(data) {
  const prompt = `
You are a professional travel planner. Generate a complete travel itinerary.

Destination: ${data.destination}
Days: ${data.durationDays}
Budget Tier: ${data.budgetTier}
Interests: ${data.interests.join(", ")}

Return ONLY valid JSON (no markdown, no explanation):

{
  "itinerary": [
    {
      "dayNumber": 1,
      "activities": [
        {
          "title": "Activity name",
          "description": "Brief description",
          "estimatedCostUSD": 25,
          "timeOfDay": "Morning"
        }
      ]
    }
  ],
  "hotels": [
    {
      "name": "Hotel name",
      "tier": "Budget|Mid-Range|Luxury",
      "estimatedCostNightUSD": 80,
      "rating": "4.5/5"
    }
  ],
  "estimatedBudget": {
    "transport": 400,
    "accommodation": 500,
    "food": 300,
    "activities": 250,
    "total": 1450
  }
}

Requirements:
- Generate ${data.durationDays} days of activities
- Adjust prices based on ${data.budgetTier} budget tier
- Include 3-4 hotels across different tiers
- Ensure total budget aligns with tier (Low: $500-800, Medium: $1000-2000, High: $2000+)
- Activities must relate to interests: ${data.interests.join(", ")}
`;

  const completion =
    await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 2048,
    });

  return completion.choices[0].message.content;
}

async function regenerateTripDay({
  destination,
  dayNumber,
  instruction,
  interests,
}) {
  const prompt = `
You are a professional travel planner. Regenerate a specific day of a travel itinerary.

Destination: ${destination}
Day to Regenerate: Day ${dayNumber}
User Request: "${instruction}"
Interests: ${interests.join(", ")}

Return ONLY valid JSON (no markdown, no explanation):

{
  "dayNumber": ${dayNumber},
  "activities": [
    {
      "title": "Activity name",
      "description": "Brief description",
      "estimatedCostUSD": 30,
      "timeOfDay": "Morning"
    }
  ]
}

Requirements:
- Generate 3-5 activities for the day
- Incorporate the user's request: "${instruction}"
- Align activities with interests: ${interests.join(", ")}
- Keep costs realistic
`;

  const completion =
    await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 1024,
    });

  return completion.choices[0].message.content;
}

async function generateWeatherAwarePacking({
  destination,
  durationDays,
  interests,
  itinerary,
}) {
  const activitiesString = itinerary
    .map(
      (day) =>
        `Day ${day.dayNumber}: ${day.activities
          .map((a) => a.title)
          .join(", ")}`
    )
    .join("\n");

  const prompt = `
You are an expert travel packing consultant. Generate a smart, weather-aware packing checklist.

Destination: ${destination}
Trip Duration: ${durationDays} days
Interests: ${interests.join(", ")}

Planned Activities:
${activitiesString}

Return ONLY valid JSON (no markdown, no explanation):

{
  "climate": "Tropical/Temperate/Arid/Cold/Mixed",
  "season": "Season name",
  "packingCategories": [
    {
      "category": "Travel Documents",
      "items": [
        {
          "item": "Passport",
          "isPacked": false,
          "reason": "Required for international travel"
        }
      ]
    },
    {
      "category": "Activity-Specific Equipment",
      "items": [
        {
          "item": "Hiking boots",
          "isPacked": false,
          "reason": "For mountain/hiking activities"
        }
      ]
    },
    {
      "category": "Climate Wear",
      "items": [
        {
          "item": "Lightweight clothing",
          "isPacked": false,
          "reason": "For tropical climate"
        }
      ]
    }
  ]
}

Requirements:
- Analyze the destination's typical climate and seasonal weather
- Include 5-8 items per category
- Consider the planned activities when suggesting equipment
- Provide practical reasons for each item
- Categorize clearly: Travel Documents, Activity-Specific Equipment, Climate Wear
`;

  const completion =
    await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 2048,
    });

  return completion.choices[0].message.content;
}

module.exports = {
  generateTrip,
  regenerateTripDay,
  generateWeatherAwarePacking,
};
