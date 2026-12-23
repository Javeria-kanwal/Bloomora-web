/**
 * EDITABLE SAMPLE DELIVERY ZONE CONFIGURATION (PAKISTAN)
 * ---------------------------------------------------------------------------
 * IMPORTANT: The areas, cities, and fees below are clearly labelled editable
 * sample configurations for Phase 1 demonstration. Replace these zones, area
 * lists, and PKR charges with your actual courier coverage before launch.
 */

export const DELIVERY_ZONES_META = {
  isSampleConfig: true,
  label: 'Editable Sample Delivery Zones (Pakistan)',
  disclaimer:
    'Serviceable cities, areas, and PKR delivery charges shown below are sample configurations. Preferred delivery dates remain subject to stem & courier availability confirmation.',
};

export const PROVINCES = [
  {
    id: 'punjab',
    name: 'Punjab',
    cities: [
      {
        id: 'punjab-sample-metro',
        name: 'Sample Metro Zone A (Punjab)',
        supported: true,
        areas: [
          {
            id: 'punjab-a-central',
            name: 'Sample Central Sector (Zone 1)',
            fee: 350,
            supported: true,
            estimatedInfo: 'Estimated 1–2 business days (subject to confirmation)',
          },
          {
            id: 'punjab-a-suburb',
            name: 'Sample Outer Ring (Zone 2)',
            fee: 550,
            supported: true,
            estimatedInfo: 'Estimated 1–3 business days (subject to confirmation)',
          },
          {
            id: 'punjab-a-unsupported',
            name: 'Unlisted / Remote Outskirts (Unsupported)',
            fee: null,
            supported: false,
            estimatedInfo: 'Currently outside active courier coverage',
          },
        ],
      },
      {
        id: 'punjab-sample-regional',
        name: 'Sample Regional City B (Punjab)',
        supported: true,
        areas: [
          {
            id: 'punjab-b-main',
            name: 'Sample Main Town Area',
            fee: 700,
            supported: true,
            estimatedInfo: 'Estimated 2–3 business days (subject to confirmation)',
          },
          {
            id: 'punjab-b-unsupported',
            name: 'Remote Tehsil / Rural Route (Unsupported)',
            fee: null,
            supported: false,
            estimatedInfo: 'Currently outside active courier coverage',
          },
        ],
      },
    ],
  },
  {
    id: 'sindh',
    name: 'Sindh',
    cities: [
      {
        id: 'sindh-sample-coastal',
        name: 'Sample Coastal Metro (Sindh)',
        supported: true,
        areas: [
          {
            id: 'sindh-c-core',
            name: 'Sample Core District (Zone 1)',
            fee: 450,
            supported: true,
            estimatedInfo: 'Estimated 1–2 business days (subject to confirmation)',
          },
          {
            id: 'sindh-c-extended',
            name: 'Sample Extended District (Zone 2)',
            fee: 650,
            supported: true,
            estimatedInfo: 'Estimated 2–3 business days (subject to confirmation)',
          },
          {
            id: 'sindh-c-unsupported',
            name: 'Unlisted Coastal Fringe (Unsupported)',
            fee: null,
            supported: false,
            estimatedInfo: 'Currently outside active courier coverage',
          },
        ],
      },
    ],
  },
  {
    id: 'ict',
    name: 'Islamabad Capital Territory',
    cities: [
      {
        id: 'ict-sample-capital',
        name: 'Sample Capital Zone (ICT)',
        supported: true,
        areas: [
          {
            id: 'ict-central',
            name: 'Sample Capital Sectors (Zone 1)',
            fee: 400,
            supported: true,
            estimatedInfo: 'Estimated 1–2 business days (subject to confirmation)',
          },
          {
            id: 'ict-outer',
            name: 'Sample Hill / Outer Sectors (Zone 2)',
            fee: 600,
            supported: true,
            estimatedInfo: 'Estimated 2–3 business days (subject to confirmation)',
          },
        ],
      },
    ],
  },
  {
    id: 'kpk',
    name: 'Khyber Pakhtunkhwa',
    cities: [
      {
        id: 'kpk-sample-valley',
        name: 'Sample Regional Zone (KPK)',
        supported: true,
        areas: [
          {
            id: 'kpk-main',
            name: 'Sample Urban Zone',
            fee: 850,
            supported: true,
            estimatedInfo: 'Estimated 2–4 business days (subject to confirmation)',
          },
          {
            id: 'kpk-highland-unsupported',
            name: 'Highland / Remote Valley (Unsupported)',
            fee: null,
            supported: false,
            estimatedInfo: 'Fresh stems cannot currently be routed to this area',
          },
        ],
      },
    ],
  },
  {
    id: 'balochistan',
    name: 'Balochistan (Outside Current Fresh-Stem Coverage)',
    cities: [
      {
        id: 'balochistan-unsupported',
        name: 'Sample Unserviceable Region',
        supported: false,
        areas: [
          {
            id: 'balochistan-none',
            name: 'No Fresh-Stem Courier Route Available',
            fee: null,
            supported: false,
            estimatedInfo: 'Fresh floral delivery is not yet supported in this province',
          },
        ],
      },
    ],
  },
];

export function findDeliverySelection(provinceId, cityId, areaId) {
  const province = PROVINCES.find((p) => p.id === provinceId) || null;
  const city = province?.cities.find((c) => c.id === cityId) || null;
  const area = city?.areas.find((a) => a.id === areaId) || null;
  return { province, city, area };
}

export function calculateDeliveryFee(area, subtotal, freeThreshold = 15000) {
  if (!area || !area.supported || area.fee === null) {
    return { supported: false, fee: null, isFreeApplied: false };
  }
  if (subtotal >= freeThreshold) {
    return { supported: true, fee: 0, baseFee: area.fee, isFreeApplied: true };
  }
  return { supported: true, fee: area.fee, baseFee: area.fee, isFreeApplied: false };
}
