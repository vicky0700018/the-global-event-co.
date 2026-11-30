// Budget estimator rates, matching the reference site's calculator.
export const DECOR_TIERS = {
  classic: {
    label: "Simple & Elegant",
    hint: "Simple fresh flowers & clean drapes",
    costPerGuest: 800,
    base: 120000,
  },
  royal: {
    label: "Royal Decor",
    hint: "Fresh flowers & grand stage setup",
    costPerGuest: 1600,
    base: 250000,
  },
  imperial: {
    label: "Grand Luxury",
    hint: "Full ceiling drapery, lighting & 3D stage",
    costPerGuest: 2800,
    base: 500000,
  },
} as const;

export const ENTERTAINMENT = {
  dj: { label: "DJ & Lighting Setup", cost: 60000 },
  live: { label: "Live Music Band & DJ", cost: 160000 },
  celebrity: { label: "Celebrity Singers & Big Stage", cost: 380000 },
} as const;

export type DecorTier = keyof typeof DECOR_TIERS;
export type EntertainmentTier = keyof typeof ENTERTAINMENT;
export type EstimateInput = {
  guests: number;
  days: number;
  decor: DecorTier;
  entertainment: EntertainmentTier;
  hospitality: boolean;
  photoCoordination: boolean;
  shadowCrew: boolean;
};

export function estimateBudget(input: EstimateInput) {
  const tier = DECOR_TIERS[input.decor];
  const decor = tier.base + input.guests * tier.costPerGuest * (0.7 * input.days);
  const entertainment = ENTERTAINMENT[input.entertainment].cost * input.days;
  const planning =
    120000 + 45000 * input.days + (input.guests > 300 ? (input.guests - 300) * 150 : 0);
  let addons = 0;
  if (input.hospitality) addons += 40000 * input.days;
  if (input.photoCoordination) addons += 25000;
  if (input.shadowCrew) addons += 35000 * input.days;
  const total = Math.round(decor + entertainment + planning + addons);
  return {
    planning: Math.round(planning),
    decor: Math.round(decor),
    entertainment: Math.round(entertainment),
    addons,
    total,
    minRange: Math.round(0.9 * total),
    maxRange: Math.round(1.15 * total),
  };
}

export const formatInr = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
