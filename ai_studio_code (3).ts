import type {
  CatalogProduct,
  PolishingFinishOption,
  PolishingSurfaceOption,
} from '../types/stone.ts';

export const FREE_DELIVERY_THRESHOLD = 25000;
export const STANDARD_FREIGHT_FEE = 1800;

export const CATALOG_PRODUCTS: CatalogProduct[] = [
  {
    id: 'calacatta-gold-slab',
    sku: 'HMM-FL-01',
    name: 'Calacatta & Statuario Bookmatched Slab',
    category: 'flooring',
    origin: 'Kishangarh Import Yard',
    availability: 'In Stock',
    finishOrGrade: 'Mirror Polished / Matte Honed',
    summary:
      'High-clarity white calcite marble crossed by bold grey and warm amber veining, precision-calibrated at our Kishangarh gangsaw yard for seamless foyers and halls.',
    technicalNote:
      'Water absorption 0.14% · Flexural strength 13.8 MPa · Rectified micro-bevel edges.',
    densityOrThickness: '20 mm Calibrated Slab',
    imageUrl: '/src/assets/images/marble_calacatta_slab_1795884134044.jpg',
    variants: [
      {
        id: 'calacatta-600-honed',
        label: '2×2 ft (20mm) · Matte Honed',
        unitLabel: 'sq.ft',
        pricePerUnit: 320,
        minQty: 50,
        stepQty: 10,
        dimensionsOrGrade: '600×600×20mm Matte Honed',
      },
      {
        id: 'calacatta-600-polished',
        label: '2×2 ft (20mm) · Mirror Polished',
        unitLabel: 'sq.ft',
        pricePerUnit: 365,
        minQty: 50,
        stepQty: 10,
        dimensionsOrGrade: '600×600×20mm Mirror Polished',
      },
      {
        id: 'calacatta-1200-bookmatch',
        label: '4×8 ft (20mm) · Bookmatched Lot Slab',
        unitLabel: 'sq.ft',
        pricePerUnit: 450,
        minQty: 60,
        stepQty: 10,
        dimensionsOrGrade: '1200×2400×20mm Bookmatched',
      },
    ],
  },
  {
    id: 'nero-marquina-slab',
    sku: 'HMM-FL-02',
    name: 'Nero Marquina & Black Gold Flooring',
    category: 'flooring',
    origin: 'Kishangarh · Kartik Marbles Lot',
    availability: 'In Stock',
    finishOrGrade: 'Satin / High-Gloss',
    summary:
      'Deep obsidian black marble shot through with crisp white fossilized calcite veins. Ideal for high-contrast architectural foyers, borders, and hotel lobbies.',
    technicalNote:
      'Compressive strength 118 MPa · Epoxy mesh-reinforced back on full slabs.',
    densityOrThickness: '20 mm Calibrated',
    imageUrl: '/src/assets/images/marble_nero_marquina_1795884134251.jpg',
    variants: [
      {
        id: 'nero-600-satin',
        label: '2×2 ft (20mm) · Satin Silk',
        unitLabel: 'sq.ft',
        pricePerUnit: 285,
        minQty: 50,
        stepQty: 10,
        dimensionsOrGrade: '600×600×20mm Satin Silk',
      },
      {
        id: 'nero-800-gloss',
        label: '32×32 in (20mm) · High-Gloss',
        unitLabel: 'sq.ft',
        pricePerUnit: 340,
        minQty: 50,
        stepQty: 10,
        dimensionsOrGrade: '800×800×20mm High-Gloss',
      },
    ],
  },
  {
    id: 'bianco-carrara-herringbone',
    sku: 'HMM-FL-03',
    name: 'Makrana & Carrara Herringbone Parquet',
    category: 'flooring',
    origin: 'Rajasthan & Tuscany Lots',
    availability: 'In Stock',
    finishOrGrade: 'Matte Honed',
    summary:
      'Precision waterjet-cut 75 × 300mm marble parquet tiles arranged for tight herringbone and chevron floor installations with 1.5mm rectified joints.',
    technicalNote:
      'Slip rating R10 (Honed) · High calcite density · Low porosity.',
    densityOrThickness: '15 mm Parquet Cut',
    imageUrl: '/src/assets/images/marble_carrara_herringbone_1795884135020.jpg',
    variants: [
      {
        id: 'carrara-herringbone-honed',
        label: '3×12 in (15mm) · Matte Honed',
        unitLabel: 'sq.ft',
        pricePerUnit: 210,
        minQty: 40,
        stepQty: 10,
        dimensionsOrGrade: '75×300×15mm Honed Parquet',
      },
      {
        id: 'carrara-chevron-polished',
        label: '4×16 in (15mm) · Polished Chevron',
        unitLabel: 'sq.ft',
        pricePerUnit: 245,
        minQty: 40,
        stepQty: 10,
        dimensionsOrGrade: '100×400×15mm Polished Chevron',
      },
    ],
  },
  {
    id: 'crema-verde-inlay-set',
    sku: 'HMM-FL-04',
    name: 'Crema Ivory & Udaipur Green Inlay Set',
    category: 'flooring',
    origin: 'Kishangarh & Udaipur Quarries',
    availability: 'Cut to Order · 48h',
    finishOrGrade: 'Honed / Brushed',
    summary:
      'Warm cream marble field tiles paired with deep emerald Udaipur green marble border strips for classic architectural room framing.',
    technicalNote:
      'Factory pre-sealed underside · Matched batch shade grading across crates.',
    densityOrThickness: '20 mm Architectural Tile',
    swatchType: 'crema-verde',
    variants: [
      {
        id: 'crema-field-600',
        label: '2×2 ft (20mm) · Crema Field Tile',
        unitLabel: 'sq.ft',
        pricePerUnit: 195,
        minQty: 50,
        stepQty: 10,
        dimensionsOrGrade: '600×600×20mm Honed Field',
      },
      {
        id: 'verde-border-pack',
        label: '6×24 in (20mm) · Udaipur Green Border',
        unitLabel: 'sq.ft',
        pricePerUnit: 260,
        minQty: 25,
        stepQty: 5,
        dimensionsOrGrade: '150×600×20mm Polished Strip',
      },
    ],
  },
  {
    id: 'snow-white-crushed-chips',
    sku: 'HMM-CR-01',
    name: 'Snow White Crushed Marble Chips (5–12mm)',
    category: 'crushed',
    origin: 'Harsh Minerals Crushing Plant',
    availability: 'In Stock · Bulk & Bagged',
    finishOrGrade: '5–12 mm Washed Angular',
    summary:
      'Double-washed crystalline white crushed marble aggregate screened to 5–12mm. Zero dust residue, high solar reflectance for cool roofs, driveways, and terrazzo.',
    technicalNote:
      '98.4% CaCO3 purity · Bulk density 1,520 kg/m³ · Triple-rinsed rotary screen.',
    densityOrThickness: '5–12 mm Sieve Fraction',
    imageUrl: '/src/assets/images/crushed_marble_aggregate_1795884135921.jpg',
    variants: [
      {
        id: 'snow-5-12-ton',
        label: 'Bulk Tipping / Jumbo Tote (1,000 kg)',
        unitLabel: 'metric ton',
        pricePerUnit: 3400,
        minQty: 1,
        stepQty: 1,
        dimensionsOrGrade: '5–12mm · 1 Metric Ton Tote',
      },
      {
        id: 'snow-5-12-bag',
        label: '25 kg Heavy-Duty Woven Sack',
        unitLabel: '25kg bag',
        pricePerUnit: 140,
        minQty: 10,
        stepQty: 5,
        dimensionsOrGrade: '5–12mm · 25kg Sack',
      },
    ],
  },
  {
    id: 'marble-terrazzo-grit',
    sku: 'HMM-CR-02',
    name: 'Fine Marble Terrazzo & Mineral Grit (1–4mm)',
    category: 'crushed',
    origin: 'Kishangarh Mineral Mill',
    availability: 'In Stock',
    finishOrGrade: '1–4 mm Kiln-Dried',
    summary:
      'Kiln-dried angular white marble grit calibrated between 1mm and 4mm for poured-in-place terrazzo floors, precast concrete, and mineral wall texture.',
    technicalNote:
      'Moisture < 0.2% · Uniform particle distribution per ASTM C33 aggregate curve.',
    densityOrThickness: '1–4 mm Sieve Fraction',
    swatchType: 'terrazzo-grit',
    variants: [
      {
        id: 'terrazzo-1-4-ton',
        label: 'Bulk Palletized Tote (1,000 kg)',
        unitLabel: 'metric ton',
        pricePerUnit: 3900,
        minQty: 1,
        stepQty: 1,
        dimensionsOrGrade: '1–4mm · 1 Metric Ton Tote',
      },
      {
        id: 'terrazzo-1-4-bag',
        label: '25 kg Moisture-Sealed Bag',
        unitLabel: '25kg bag',
        pricePerUnit: 160,
        minQty: 10,
        stepQty: 5,
        dimensionsOrGrade: '1–4mm · 25kg Bag',
      },
    ],
  },
  {
    id: 'landscape-marble-pebble',
    sku: 'HMM-CR-03',
    name: 'Architectural Crushed Marble Gravel (12–20mm)',
    category: 'crushed',
    origin: 'Makrana & Rajnagar Line',
    availability: 'In Stock',
    finishOrGrade: '12–20 mm Screened',
    summary:
      'Medium-coarse crushed marble stone engineered for permeable courtyard pathways, tree surrounds, dry-scape gardens, and architectural cool-roof ballast.',
    technicalNote:
      'High permeability coefficient · Zero clay staining · Low heat retention.',
    densityOrThickness: '12–20 mm Sieve Fraction',
    swatchType: 'landscape-pebble',
    variants: [
      {
        id: 'gravel-12-20-ton',
        label: 'Bulk Delivery / Jumbo Bag (1,000 kg)',
        unitLabel: 'metric ton',
        pricePerUnit: 3200,
        minQty: 1,
        stepQty: 1,
        dimensionsOrGrade: '12–20mm · 1 Metric Ton',
      },
      {
        id: 'gravel-12-20-bag',
        label: '25 kg Yard Sack',
        unitLabel: '25kg bag',
        pricePerUnit: 135,
        minQty: 10,
        stepQty: 5,
        dimensionsOrGrade: '12–20mm · 25kg Bag',
      },
    ],
  },
  {
    id: 'gabion-drainage-marble',
    sku: 'HMM-CR-04',
    name: 'Heavy Gabion & Drainage Marble Stone (20–40mm)',
    category: 'crushed',
    origin: 'Kishangarh Block Crushing',
    availability: 'In Stock · Bulk Dispatch',
    finishOrGrade: '20–40 mm Structural',
    summary:
      'Dense, clean-fractured 20–40mm crushed marble stone ideal for architectural gabion walls, perimeter French drainage trenches, and driveway sub-base.',
    technicalNote:
      'Los Angeles Abrasion < 24% · Zero clay fines · High structural load bearing.',
    densityOrThickness: '20–40 mm Sieve Fraction',
    swatchType: 'gabion-stone',
    variants: [
      {
        id: 'gabion-20-40-ton',
        label: 'Bulk Tipping / Crane Tote (1,000 kg)',
        unitLabel: 'metric ton',
        pricePerUnit: 2650,
        minQty: 2,
        stepQty: 1,
        dimensionsOrGrade: '20–40mm · 1 Metric Ton',
      },
      {
        id: 'gabion-20-40-bag',
        label: '25 kg Heavy Sack',
        unitLabel: '25kg bag',
        pricePerUnit: 115,
        minQty: 15,
        stepQty: 5,
        dimensionsOrGrade: '20–40mm · 25kg Bag',
      },
    ],
  },
];

export const POLISHING_SURFACES: PolishingSurfaceOption[] = [
  {
    id: 'residential',
    label: 'Residential Marble Floor',
    baseRateSqFt: 55,
    description: 'Living rooms, foyers, hallways, and bedrooms with low-dust wet planetary honing.',
  },
  {
    id: 'commercial',
    label: 'Commercial Lobby & Hotel',
    baseRateSqFt: 68,
    description: 'High-traffic marble corridors requiring heavy lippage leveling and hardener seal.',
  },
  {
    id: 'countertop',
    label: 'Vanities, Islands & Stair Treads',
    baseRateSqFt: 95,
    description: 'Precision hand-held wet diamond polishing for vertical edges, bullnoses, and tops.',
  },
  {
    id: 'terrazzo',
    label: 'Poured Marble Terrazzo',
    baseRateSqFt: 62,
    description: 'Aggregate exposure grinding, pinhole grouting, and silicate densification.',
  },
];

export const POLISHING_FINISHES: PolishingFinishOption[] = [
  {
    id: 'honed',
    label: 'Matte Honed (Velvet)',
    multiplier: 0.9,
    stages: '50 → 400 Grit Resin Diamonds',
    glossUnits: '15–25 GU',
  },
  {
    id: 'satin',
    label: 'Architectural Satin Silk',
    multiplier: 1.0,
    stages: '50 → 800 Grit + Micro-Seal',
    glossUnits: '45–60 GU',
  },
  {
    id: 'mirror',
    label: 'Mirror High-Gloss Crystallized',
    multiplier: 1.25,
    stages: '50 → 3000 Grit + Crystallizer',
    glossUnits: '85–95 GU',
  },
];

export function computePolishingPricePerSqFt(
  surfaceId: PolishingSurfaceOption['id'],
  finishId: PolishingFinishOption['id']
): number {
  const surface = POLISHING_SURFACES.find((s) => s.id === surfaceId);
  const finish = POLISHING_FINISHES.find((f) => f.id === finishId);
  if (!surface || !finish) {
    throw new Error('Invalid polishing configuration');
  }
  return Math.round(surface.baseRateSqFt * finish.multiplier);
}

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
}

export interface BulkDiscountTier {
  minUnits: number;
  rate: number;
  label: string;
}

export const BULK_DISCOUNT_TIERS: BulkDiscountTier[] = [
  { minUnits: 500, rate: 0.1, label: 'Project Lot Discount' },
  { minUnits: 200, rate: 0.06, label: 'Trade Volume Discount' },
  { minUnits: 50, rate: 0.03, label: 'Bulk Yard Discount' },
];

export interface BulkDiscountBreakdown {
  totalUnits: number;
  discountRate: number;
  discountPercent: number;
  discountLabel: string | null;
  discountAmount: number;
  discountedSubtotal: number;
  nextTier: {
    minUnits: number;
    percent: number;
    label: string;
    unitsRemaining: number;
  } | null;
}

export function computeBulkDiscount(
  totalUnits: number,
  subtotal: number
): BulkDiscountBreakdown {
  const safeUnits = Math.max(0, Math.round(totalUnits));
  const activeTier = BULK_DISCOUNT_TIERS.find((tier) => safeUnits >= tier.minUnits) ?? null;

  const ascendingTiers = [...BULK_DISCOUNT_TIERS].sort((a, b) => a.minUnits - b.minUnits);
  const nextRaw = ascendingTiers.find((tier) => safeUnits < tier.minUnits) ?? null;

  const discountRate = activeTier ? activeTier.rate : 0;
  const discountPercent = Math.round(discountRate * 100);
  const discountAmount = Math.round(subtotal * discountRate * 100) / 100;
  const discountedSubtotal = Math.round((subtotal - discountAmount) * 100) / 100;

  return {
    totalUnits: safeUnits,
    discountRate,
    discountPercent,
    discountLabel: activeTier ? activeTier.label : null,
    discountAmount,
    discountedSubtotal,
    nextTier: nextRaw
      ? {
          minUnits: nextRaw.minUnits,
          percent: Math.round(nextRaw.rate * 100),
          label: nextRaw.label,
          unitsRemaining: nextRaw.minUnits - safeUnits,
        }
      : null,
  };
}