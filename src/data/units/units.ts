export interface ConversionUnit {
  key: string;
  label: string;
  symbol: string;
  /** Multiply by this to express 1 unit in the category base unit. */
  baseFactor: number;
  isTemperature: boolean;
}

export interface UnitCategory {
  key: string;
  name: string;
  shortTitle: string;
  description: string;
  icon: string;
  units: ConversionUnit[];
  faqs: { question: string; answer: string }[];
}

export const unitCategories: UnitCategory[] = [
  {
    key: 'length',
    name: 'Length Converter',
    shortTitle: 'Length',
    description: 'Convert between kilometers, meters, centimeters, miles, yards, feet, inches, and more.',
    icon: '📏',
    units: [
      { key: 'kilometer', label: 'Kilometer', symbol: 'km', baseFactor: 1000, isTemperature: false },
      { key: 'meter', label: 'Meter', symbol: 'm', baseFactor: 1, isTemperature: false },
      { key: 'centimeter', label: 'Centimeter', symbol: 'cm', baseFactor: 0.01, isTemperature: false },
      { key: 'millimeter', label: 'Millimeter', symbol: 'mm', baseFactor: 0.001, isTemperature: false },
      { key: 'micrometer', label: 'Micrometer', symbol: 'µm', baseFactor: 0.000001, isTemperature: false },
      { key: 'nanometer', label: 'Nanometer', symbol: 'nm', baseFactor: 1e-9, isTemperature: false },
      { key: 'mile', label: 'Mile', symbol: 'mi', baseFactor: 1609.344, isTemperature: false },
      { key: 'yard', label: 'Yard', symbol: 'yd', baseFactor: 0.9144, isTemperature: false },
      { key: 'foot', label: 'Foot', symbol: 'ft', baseFactor: 0.3048, isTemperature: false },
      { key: 'inch', label: 'Inch', symbol: 'in', baseFactor: 0.0254, isTemperature: false }
    ],
    faqs: [
      {
        question: 'How many feet are in a meter?',
        answer: '1 meter equals approximately 3.28084 feet.'
      },
      {
        question: 'How do I convert kilometers to miles?',
        answer: 'Multiply kilometers by 0.621371 to get miles (1 km ≈ 0.621371 mi).'
      }
    ]
  },
  {
    key: 'weight',
    name: 'Weight Converter',
    shortTitle: 'Weight',
    description: 'Convert mass between kilograms, grams, pounds, ounces, stones, and metric tons.',
    icon: '⚖️',
    units: [
      { key: 'kilogram', label: 'Kilogram', symbol: 'kg', baseFactor: 1, isTemperature: false },
      { key: 'gram', label: 'Gram', symbol: 'g', baseFactor: 0.001, isTemperature: false },
      { key: 'milligram', label: 'Milligram', symbol: 'mg', baseFactor: 0.000001, isTemperature: false },
      { key: 'metric-ton', label: 'Metric Ton', symbol: 't', baseFactor: 1000, isTemperature: false },
      { key: 'pound', label: 'Pound', symbol: 'lb', baseFactor: 0.45359237, isTemperature: false },
      { key: 'ounce', label: 'Ounce', symbol: 'oz', baseFactor: 0.02834952, isTemperature: false },
      { key: 'stone', label: 'Stone', symbol: 'st', baseFactor: 6.35029318, isTemperature: false },
      { key: 'carat', label: 'Carat', symbol: 'ct', baseFactor: 0.0002, isTemperature: false }
    ],
    faqs: [
      {
        question: 'How many pounds are in a kilogram?',
        answer: '1 kilogram equals approximately 2.20462 pounds.'
      },
      {
        question: 'How many grams are in an ounce?',
        answer: '1 international ounce equals exactly 28.34952 grams.'
      }
    ]
  },
  {
    key: 'temperature',
    name: 'Temperature Converter',
    shortTitle: 'Temperature',
    description: 'Convert between Celsius (°C), Fahrenheit (°F), and Kelvin (K).',
    icon: '🌡️',
    units: [
      { key: 'celsius', label: 'Celsius', symbol: '°C', baseFactor: 0, isTemperature: true },
      { key: 'fahrenheit', label: 'Fahrenheit', symbol: '°F', baseFactor: 0, isTemperature: true },
      { key: 'kelvin', label: 'Kelvin', symbol: 'K', baseFactor: 0, isTemperature: true }
    ],
    faqs: [
      {
        question: 'What is the Celsius to Fahrenheit formula?',
        answer: '°F = (°C × 9/5) + 32. To convert back: °C = (°F − 32) × 5/9.'
      },
      {
        question: 'At what temperature are Celsius and Fahrenheit equal?',
        answer: 'Celsius and Fahrenheit are equal at −40 degrees (−40°C = −40°F).'
      }
    ]
  },
  {
    key: 'data-storage',
    name: 'Data Storage Converter',
    shortTitle: 'Data Storage',
    description: 'Convert digital storage sizes across bits, bytes, KB, MB, GB, and TB using binary (1024) factors.',
    icon: '💾',
    units: [
      { key: 'bit', label: 'Bit', symbol: 'bit', baseFactor: 0.125, isTemperature: false },
      { key: 'byte', label: 'Byte', symbol: 'B', baseFactor: 1, isTemperature: false },
      { key: 'kilobyte', label: 'Kilobyte', symbol: 'KB', baseFactor: 1024, isTemperature: false },
      { key: 'megabyte', label: 'Megabyte', symbol: 'MB', baseFactor: 1024 * 1024, isTemperature: false },
      { key: 'gigabyte', label: 'Gigabyte', symbol: 'GB', baseFactor: 1024 * 1024 * 1024, isTemperature: false },
      { key: 'terabyte', label: 'Terabyte', symbol: 'TB', baseFactor: 1099511627776, isTemperature: false }
    ],
    faqs: [
      {
        question: 'Why does a 1 TB drive show as ~931 GB on my computer?',
        answer: 'Drive makers use decimal (1000^4 bytes) while operating systems use binary (1024^4 bytes).'
      },
      {
        question: 'How many megabytes are in a gigabyte?',
        answer: 'In binary computing, 1 GB = 1,024 MB.'
      }
    ]
  },
  {
    key: 'speed',
    name: 'Speed Converter',
    shortTitle: 'Speed',
    description: 'Convert between kilometers per hour, meters per second, miles per hour, knots, and feet per second.',
    icon: '🏎️',
    units: [
      { key: 'kilometer-per-hour', label: 'Kilometer per Hour', symbol: 'km/h', baseFactor: 1, isTemperature: false },
      { key: 'meter-per-second', label: 'Meter per Second', symbol: 'm/s', baseFactor: 3.6, isTemperature: false },
      { key: 'mile-per-hour', label: 'Mile per Hour', symbol: 'mph', baseFactor: 1.609344, isTemperature: false },
      { key: 'knot', label: 'Knot', symbol: 'kn', baseFactor: 1.852, isTemperature: false },
      { key: 'foot-per-second', label: 'Foot per Second', symbol: 'ft/s', baseFactor: 1.09728, isTemperature: false }
    ],
    faqs: [
      {
        question: 'How do I convert km/h to m/s?',
        answer: 'Divide km/h by 3.6 to get meters per second (1 km/h ≈ 0.27778 m/s).'
      },
      {
        question: 'How many mph is 100 km/h?',
        answer: '100 km/h equals approximately 62.14 mph.'
      }
    ]
  },
  {
    key: 'area',
    name: 'Area Converter',
    shortTitle: 'Area',
    description: 'Convert between square meters, square kilometers, hectares, acres, square miles, square feet, and more.',
    icon: '📐',
    units: [
      { key: 'square-kilometer', label: 'Square Kilometer', symbol: 'km²', baseFactor: 1e6, isTemperature: false },
      { key: 'square-meter', label: 'Square Meter', symbol: 'm²', baseFactor: 1, isTemperature: false },
      { key: 'square-centimeter', label: 'Square Centimeter', symbol: 'cm²', baseFactor: 0.0001, isTemperature: false },
      { key: 'square-millimeter', label: 'Square Millimeter', symbol: 'mm²', baseFactor: 1e-6, isTemperature: false },
      { key: 'hectare', label: 'Hectare', symbol: 'ha', baseFactor: 10000, isTemperature: false },
      { key: 'acre', label: 'Acre', symbol: 'ac', baseFactor: 4046.8564224, isTemperature: false },
      { key: 'square-mile', label: 'Square Mile', symbol: 'mi²', baseFactor: 2589988.110336, isTemperature: false },
      { key: 'square-yard', label: 'Square Yard', symbol: 'yd²', baseFactor: 0.83612736, isTemperature: false },
      { key: 'square-foot', label: 'Square Foot', symbol: 'ft²', baseFactor: 0.09290304, isTemperature: false },
      { key: 'square-inch', label: 'Square Inch', symbol: 'in²', baseFactor: 0.00064516, isTemperature: false }
    ],
    faqs: [
      {
        question: 'How many square feet are in an acre?',
        answer: '1 acre equals 43,560 square feet.'
      },
      {
        question: 'How many square meters are in a hectare?',
        answer: '1 hectare equals 10,000 square meters.'
      }
    ]
  },
  {
    key: 'volume',
    name: 'Volume Converter',
    shortTitle: 'Volume',
    description: 'Convert between liters, milliliters, cubic meters, gallons, quarts, pints, cups, and fluid ounces.',
    icon: '🧪',
    units: [
      { key: 'liter', label: 'Liter', symbol: 'L', baseFactor: 1, isTemperature: false },
      { key: 'milliliter', label: 'Milliliter', symbol: 'ml', baseFactor: 0.001, isTemperature: false },
      { key: 'cubic-meter', label: 'Cubic Meter', symbol: 'm³', baseFactor: 1000, isTemperature: false },
      { key: 'cubic-centimeter', label: 'Cubic Centimeter', symbol: 'cm³', baseFactor: 0.001, isTemperature: false },
      { key: 'gallon-us', label: 'US Gallon', symbol: 'gal', baseFactor: 3.785411784, isTemperature: false },
      { key: 'quart-us', label: 'US Quart', symbol: 'qt', baseFactor: 0.946352946, isTemperature: false },
      { key: 'pint-us', label: 'US Pint', symbol: 'pt', baseFactor: 0.473176473, isTemperature: false },
      { key: 'cup-us', label: 'US Cup', symbol: 'cup', baseFactor: 0.2365882365, isTemperature: false },
      { key: 'fluid-ounce-us', label: 'US Fluid Ounce', symbol: 'fl oz', baseFactor: 0.0295735295625, isTemperature: false }
    ],
    faqs: [
      {
        question: 'How many milliliters are in a liter?',
        answer: '1 liter equals 1,000 milliliters.'
      },
      {
        question: 'How many liters are in a US gallon?',
        answer: '1 US gallon equals approximately 3.78541 liters.'
      }
    ]
  },
  {
    key: 'time',
    name: 'Time Converter',
    shortTitle: 'Time',
    description: 'Convert between seconds, milliseconds, minutes, hours, days, weeks, months, and years.',
    icon: '⏱️',
    units: [
      { key: 'second', label: 'Second', symbol: 's', baseFactor: 1, isTemperature: false },
      { key: 'millisecond', label: 'Millisecond', symbol: 'ms', baseFactor: 0.001, isTemperature: false },
      { key: 'minute', label: 'Minute', symbol: 'min', baseFactor: 60, isTemperature: false },
      { key: 'hour', label: 'Hour', symbol: 'h', baseFactor: 3600, isTemperature: false },
      { key: 'day', label: 'Day', symbol: 'd', baseFactor: 86400, isTemperature: false },
      { key: 'week', label: 'Week', symbol: 'wk', baseFactor: 604800, isTemperature: false },
      { key: 'month', label: 'Month (avg)', symbol: 'mo', baseFactor: 2629800, isTemperature: false },
      { key: 'year', label: 'Year (avg)', symbol: 'yr', baseFactor: 31557600, isTemperature: false }
    ],
    faqs: [
      {
        question: 'How many seconds are in an hour?',
        answer: '1 hour equals 3,600 seconds.'
      },
      {
        question: 'How many days are in a week?',
        answer: '1 week equals 7 days.'
      }
    ]
  }
];

export function getUnitCategory(key: string): UnitCategory | undefined {
  return unitCategories.find((c) => c.key === key);
}

export function getUnit(categoryKey: string, unitKey: string): ConversionUnit | undefined {
  const category = getUnitCategory(categoryKey);
  if (!category) return undefined;
  return category.units.find((u) => u.key === unitKey);
}

export function getAllConversionPairs(): { categoryKey: string; fromKey: string; toKey: string }[] {
  const pairs: { categoryKey: string; fromKey: string; toKey: string }[] = [
    { categoryKey: 'length', fromKey: 'kilometer', toKey: 'mile' },
    { categoryKey: 'length', fromKey: 'mile', toKey: 'kilometer' },
    { categoryKey: 'length', fromKey: 'meter', toKey: 'foot' },
    { categoryKey: 'length', fromKey: 'foot', toKey: 'meter' },
    { categoryKey: 'length', fromKey: 'centimeter', toKey: 'inch' },
    { categoryKey: 'length', fromKey: 'inch', toKey: 'centimeter' },
    { categoryKey: 'length', fromKey: 'kilometer', toKey: 'meter' },
    { categoryKey: 'length', fromKey: 'meter', toKey: 'centimeter' },
    { categoryKey: 'weight', fromKey: 'kilogram', toKey: 'pound' },
    { categoryKey: 'weight', fromKey: 'pound', toKey: 'kilogram' },
    { categoryKey: 'weight', fromKey: 'kilogram', toKey: 'gram' },
    { categoryKey: 'weight', fromKey: 'gram', toKey: 'kilogram' },
    { categoryKey: 'weight', fromKey: 'pound', toKey: 'ounce' },
    { categoryKey: 'weight', fromKey: 'ounce', toKey: 'pound' },
    { categoryKey: 'weight', fromKey: 'gram', toKey: 'milligram' },
    { categoryKey: 'weight', fromKey: 'kilogram', toKey: 'ounce' },
    { categoryKey: 'temperature', fromKey: 'celsius', toKey: 'fahrenheit' },
    { categoryKey: 'temperature', fromKey: 'fahrenheit', toKey: 'celsius' },
    { categoryKey: 'temperature', fromKey: 'celsius', toKey: 'kelvin' },
    { categoryKey: 'temperature', fromKey: 'kelvin', toKey: 'celsius' },
    { categoryKey: 'data-storage', fromKey: 'gigabyte', toKey: 'megabyte' },
    { categoryKey: 'data-storage', fromKey: 'megabyte', toKey: 'gigabyte' },
    { categoryKey: 'data-storage', fromKey: 'terabyte', toKey: 'gigabyte' },
    { categoryKey: 'data-storage', fromKey: 'gigabyte', toKey: 'terabyte' },
    { categoryKey: 'data-storage', fromKey: 'kilobyte', toKey: 'byte' },
    { categoryKey: 'data-storage', fromKey: 'byte', toKey: 'kilobyte' },
    { categoryKey: 'data-storage', fromKey: 'megabyte', toKey: 'kilobyte' },
    { categoryKey: 'speed', fromKey: 'kilometer-per-hour', toKey: 'mile-per-hour' },
    { categoryKey: 'speed', fromKey: 'mile-per-hour', toKey: 'kilometer-per-hour' },
    { categoryKey: 'speed', fromKey: 'meter-per-second', toKey: 'kilometer-per-hour' },
    { categoryKey: 'speed', fromKey: 'kilometer-per-hour', toKey: 'meter-per-second' },
    { categoryKey: 'speed', fromKey: 'knot', toKey: 'kilometer-per-hour' },
    { categoryKey: 'area', fromKey: 'square-meter', toKey: 'square-foot' },
    { categoryKey: 'area', fromKey: 'square-foot', toKey: 'square-meter' },
    { categoryKey: 'area', fromKey: 'hectare', toKey: 'acre' },
    { categoryKey: 'area', fromKey: 'acre', toKey: 'hectare' },
    { categoryKey: 'area', fromKey: 'square-kilometer', toKey: 'hectare' },
    { categoryKey: 'area', fromKey: 'square-mile', toKey: 'square-kilometer' },
    { categoryKey: 'volume', fromKey: 'liter', toKey: 'milliliter' },
    { categoryKey: 'volume', fromKey: 'milliliter', toKey: 'liter' },
    { categoryKey: 'volume', fromKey: 'liter', toKey: 'gallon-us' },
    { categoryKey: 'volume', fromKey: 'gallon-us', toKey: 'liter' },
    { categoryKey: 'volume', fromKey: 'cubic-meter', toKey: 'liter' },
    { categoryKey: 'volume', fromKey: 'cup-us', toKey: 'milliliter' },
    { categoryKey: 'time', fromKey: 'hour', toKey: 'minute' },
    { categoryKey: 'time', fromKey: 'minute', toKey: 'hour' },
    { categoryKey: 'time', fromKey: 'day', toKey: 'hour' },
    { categoryKey: 'time', fromKey: 'hour', toKey: 'day' },
    { categoryKey: 'time', fromKey: 'second', toKey: 'millisecond' },
    { categoryKey: 'time', fromKey: 'millisecond', toKey: 'second' },
    { categoryKey: 'time', fromKey: 'week', toKey: 'day' },
    { categoryKey: 'time', fromKey: 'day', toKey: 'week' }
  ];
  return pairs;
}

export interface ConversionRoute {
  slug: string;
  categoryKey: string;
  fromKey: string;
  toKey: string;
}

export function getAllConversionRoutes(): ConversionRoute[] {
  return getAllConversionPairs().map((p) => ({
    slug: `${p.fromKey}-to-${p.toKey}`,
    categoryKey: p.categoryKey,
    fromKey: p.fromKey,
    toKey: p.toKey
  }));
}

export function getConversionRoute(
  categoryKey: string,
  slug: string
): ConversionRoute | undefined {
  return getAllConversionRoutes().find(
    (r) => r.categoryKey === categoryKey && r.slug === slug
  );
}
