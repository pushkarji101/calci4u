import { getAllConversionRoutes, getUnit, type ConversionUnit, type UnitCategory } from './units/units';
import { convertUnit, formatNumber } from '../utils/unit-converter/converter';

export interface ConversionUnitContent {
  title: string;
  meaning: string;
  symbol: string;
  relations: string[];
  uses: string[];
}

export interface ConversionContent {
  slug: string;
  fromUnit: ConversionUnitContent;
  toUnit: ConversionUnitContent;
  quickAnswer: string;
  quickAnswerDetail: string;
  formula: string;
  reverseFormula: string;
  formulaExplanation: string;
  exampleSteps: string[];
  exampleResultLine: string;
  applications: { title: string; description: string }[];
  practicalExample: {
    title: string;
    description: string;
    steps: string[];
    resultLine: string;
  };
  accuracy: string[];
  commonMistakes: { title: string; description: string }[];
  faqs: { question: string; answer: string }[];
  related: { label: string; href: string }[];
}

const FT2_TO_M2: ConversionContent = {
  slug: 'square-foot-to-square-meter',
  fromUnit: {
    title: 'Square Foot',
    meaning: 'The area of a square with sides of exactly 1 foot. It is an imperial and US customary unit of area.',
    symbol: 'ft²',
    relations: ['1 ft² = 144 in²', '1 ft² = 0.09290304 m² exactly'],
    uses: [
      'Real estate listings and property area (US, Canada, UK, India)',
      'Floor plans and room sizes',
      'Flooring, carpet, and tiling estimates',
      'Construction and interior design'
    ]
  },
  toUnit: {
    title: 'Square Meter',
    meaning: 'The SI unit of area: the area of a square with sides of exactly 1 meter. It is the standard unit worldwide.',
    symbol: 'm²',
    relations: ['1 m² ≈ 10.7639104167 ft²', '1 m² = 10,000 cm²'],
    uses: [
      'Real estate and land measurement outside the US',
      'Architecture and engineering drawings',
      'Scientific and technical documentation',
      'Urban planning and construction'
    ]
  },
  quickAnswer: 'There are exactly 0.09290304 square meters in 1 square foot.',
  quickAnswerDetail: 'So 100 square feet equals 9.290304 square meters. A square meter is larger than a square foot — you need about 10.76 square feet to make one square meter.',
  formula: 'm² = ft² × 0.09290304',
  reverseFormula: 'ft² = m² × 10.7639104167',
  formulaExplanation: 'Multiply the area in square feet by 0.09290304 — the exact conversion factor, derived from the international foot defined as exactly 0.3048 meters (0.3048² = 0.09290304).',
  exampleSteps: [
    'Identify the conversion factor: 1 ft² = 0.09290304 m².',
    'Set up the calculation: m² = 100 × 0.09290304.',
    'Multiply: 100 × 0.09290304 = 9.290304.',
    'Result: 100 ft² = 9.290304 m².'
  ],
  exampleResultLine: '100 ft² × 0.09290304 = 9.290304 m²',
  applications: [
    {
      title: 'Real Estate',
      description: 'Compare property listings and floor areas across markets that use square feet or square meters.'
    },
    {
      title: 'Architecture',
      description: 'Scale floor plans and blueprints between imperial and metric drawing standards.'
    },
    {
      title: 'Interior Design',
      description: 'Size rugs, flooring, and furniture layouts accurately in either unit system.'
    },
    {
      title: 'Construction',
      description: 'Estimate tiles, paint, drywall, and material quantities for measured areas.'
    }
  ],
  practicalExample: {
    title: 'Convert a 12 ft × 15 ft room',
    description: 'A room measuring 12 feet by 15 feet has an area of 180 square feet. Converting to square meters:',
    steps: [
      'Room area in square feet: 12 ft × 15 ft = 180 ft².',
      'Apply the conversion factor: 180 × 0.09290304 = 16.7225472 m².',
      'Result: the room is approximately 16.72 m².'
    ],
    resultLine: '180 ft² × 0.09290304 = 16.7225472 m² (≈ 16.72 m²)'
  },
  accuracy: [
    'The factor 0.09290304 is exact, not approximate, because the international foot is defined as exactly 0.3048 meters and squaring it gives 0.09290304 m².',
    'For everyday use (room sizes, flooring), rounding to 2–4 decimal places is more than enough.',
    'For large areas (land, construction), keep more decimals so rounding errors do not compound.',
    'Always square the length factor: do not convert feet to meters and then square a rounded intermediate value.'
  ],
  commonMistakes: [
    {
      title: 'Feet vs. square feet',
      description: 'Feet measure length; square feet measure area. You cannot convert a length in feet to an area without a second dimension (width).'
    },
    {
      title: 'Square meters vs. cubic feet',
      description: 'Square meters measure area; cubic feet measure volume. They are different dimensions and are not interchangeable.'
    },
    {
      title: 'Wrong direction',
      description: 'Going from ft² to m², the result must be smaller (multiply by 0.09290304). Multiplying by 10.7639 converts the wrong way.'
    },
    {
      title: 'Rough approximation as exact',
      description: '1 m² ≈ 10.76 ft² is handy for estimates, but use 0.09290304 / 10.7639104167 for accurate work.'
    }
  ],
  faqs: [
    {
      question: 'How many square meters are in 100 square feet?',
      answer: '100 square feet equals exactly 9.290304 square meters (100 × 0.09290304).'
    },
    {
      question: 'What is the formula to convert square feet to square meters?',
      answer: 'm² = ft² × 0.09290304. For example, 1 ft² × 0.09290304 = 0.09290304 m².'
    },
    {
      question: 'How many square feet are in one square meter?',
      answer: 'One square meter equals approximately 10.7639104167 square feet (1 ÷ 0.09290304).'
    },
    {
      question: 'Is the square foot to square meter conversion factor exact?',
      answer: 'Yes. 0.09290304 is exact because the international foot is defined as exactly 0.3048 meters (0.3048 × 0.3048 = 0.09290304).'
    },
    {
      question: 'Can I convert feet to square feet?',
      answer: 'No. Feet measure length and square feet measure area; they are different dimensions. Multiply length by width to get square feet first.'
    },
    {
      question: 'Which is bigger, a square foot or a square meter?',
      answer: 'A square meter is bigger — it equals about 10.76 square feet.'
    },
    {
      question: 'Where is this conversion used in real life?',
      answer: 'Real estate listings, architecture, interior design, flooring, and construction all convert between square feet and square meters.'
    },
    {
      question: 'How many decimal places should I use?',
      answer: 'Use 2–4 decimals for everyday measurements and 6 or more for technical or large-area calculations.'
    }
  ],
  related: [
    { label: 'Square Meter to Square Foot', href: '/unit-converter/area/square-meter-to-square-foot/' },
    { label: 'Square Kilometer to Hectare', href: '/unit-converter/area/square-kilometer-to-hectare/' },
    { label: 'Square Mile to Square Kilometer', href: '/unit-converter/area/square-mile-to-square-kilometer/' },
    { label: 'Hectare to Acre', href: '/unit-converter/area/hectare-to-acre/' },
    { label: 'Acre to Hectare', href: '/unit-converter/area/acre-to-hectare/' },
    { label: 'All Area Conversions', href: '/unit-converter/area/' }
  ]
};

const KELVIN_TO_CELSIUS: ConversionContent = {
  slug: 'kelvin-to-celsius',
  fromUnit: {
    title: 'Kelvin',
    meaning: 'The SI base unit of thermodynamic temperature. 0 K is absolute zero, and one kelvin is the same size as one degree Celsius.',
    symbol: 'K',
    relations: ['0 K = −273.15 °C (absolute zero)', '273.15 K = 0 °C (water freezes)', '310.15 K ≈ 37 °C (body temperature)'],
    uses: ['Physics and engineering calculations', 'Thermodynamics and chemistry', 'Scientific research and labs', 'Low-temperature and cryogenic work']
  },
  toUnit: {
    title: 'Celsius',
    meaning: 'A temperature scale on which water freezes at 0° and boils at 100° at standard atmospheric pressure.',
    symbol: '°C',
    relations: ['0 °C = 273.15 K', '100 °C = 373.15 K', '°C = K − 273.15'],
    uses: ['Weather and daily temperatures', 'Cooking and food safety', 'Health and medicine', 'Science and engineering']
  },
  quickAnswer: '°C = K − 273.15. To convert Kelvin to Celsius, subtract 273.15 from the Kelvin reading.',
  quickAnswerDetail: 'For example, 300 K − 273.15 = 26.85 °C. Kelvin and Celsius use the same degree size, so you only apply the 273.15 offset — there is no multiplier.',
  formula: '°C = K − 273.15',
  reverseFormula: 'K = °C + 273.15',
  formulaExplanation: 'The Kelvin scale starts at absolute zero (0 K), while Celsius starts at the freezing point of water (0 °C = 273.15 K). Because both scales use the same size degree, converting only requires shifting by 273.15: subtract it for Kelvin to Celsius, add it for Celsius to Kelvin.',
  exampleSteps: [
    'Identify the formula: °C = K − 273.15.',
    'Substitute the Kelvin value: 300 − 273.15.',
    'Subtract: 300 − 273.15 = 26.85.',
    'Result: 300 K = 26.85 °C.'
  ],
  exampleResultLine: '300 K − 273.15 = 26.85 °C',
  applications: [
    { title: 'Science & Engineering', description: 'Convert thermodynamic and laboratory temperature readings between Kelvin and Celsius.' },
    { title: 'Weather & Travel', description: 'Understand scientific or international data reported in Kelvin.' },
    { title: 'Cooking & Food Safety', description: 'Translate temperature guidance between °C and K when following technical sources.' },
    { title: 'Health & Medicine', description: 'Read clinical and research temperatures recorded on either scale.' }
  ],
  practicalExample: {
    title: 'Convert room temperature of 293.15 K',
    description: 'A comfortable room at 293.15 K converted into degrees Celsius:',
    steps: [
      'Apply the formula: °C = K − 273.15.',
      'Substitute: 293.15 − 273.15.',
      'Result: 293.15 K = 20 °C.'
    ],
    resultLine: '293.15 K − 273.15 = 20 °C'
  },
  accuracy: [
    '273.15 is exact: the Celsius and Kelvin scales are defined so that 0 °C equals exactly 273.15 K.',
    'A temperature difference of 1 K is exactly equal to a difference of 1 °C.',
    'Kelvin is an absolute scale, so there are no negative kelvin values; the lowest possible temperature is 0 K.'
  ],
  commonMistakes: [
    { title: 'Writing 300°K', description: 'The kelvin is not written with a degree sign. Write 300 K, not 300°K.' },
    { title: 'Multiplying instead of offsetting', description: 'Kelvin and Celsius share the same degree size, so you subtract 273.15 — you do not multiply by a ratio.' },
    { title: 'Reversing the offset', description: 'Subtract 273.15 to go from K to °C; add 273.15 to go from °C to K.' }
  ],
  faqs: [
    { question: 'How do I convert Kelvin to Celsius?', answer: 'Subtract 273.15 from the Kelvin value: °C = K − 273.15. For example, 300 K − 273.15 = 26.85 °C.' },
    { question: 'How do I convert Celsius to Kelvin?', answer: 'Add 273.15 to the Celsius value: K = °C + 273.15. For example, 25 °C + 273.15 = 298.15 K.' },
    { question: 'What is 0 K in Celsius?', answer: '0 K is absolute zero, which equals −273.15 °C.' },
    { question: 'Is a change of 1 K the same as a change of 1 °C?', answer: 'Yes. The scales have the same degree size, so a temperature difference of 1 K equals a difference of 1 °C.' },
    { question: 'Is Kelvin written with a degree symbol?', answer: 'No. Kelvin is written as a plain number followed by K, for example 300 K.' },
    { question: 'What is 273.15 K in Celsius?', answer: '273.15 K = 0 °C, the freezing point of water at standard pressure.' }
  ],
  related: [
    { label: 'Celsius to Kelvin', href: '/unit-converter/temperature/celsius-to-kelvin/' },
    { label: 'Celsius to Fahrenheit', href: '/unit-converter/temperature/celsius-to-fahrenheit/' },
    { label: 'Fahrenheit to Celsius', href: '/unit-converter/temperature/fahrenheit-to-celsius/' },
    { label: 'All Temperature Conversions', href: '/unit-converter/temperature/' }
  ]
};

const TERABYTE_TO_GIGABYTE: ConversionContent = {
  slug: 'terabyte-to-gigabyte',
  fromUnit: {
    title: 'Terabyte',
    meaning: 'A unit of digital information. In binary (used by operating systems) 1 TB = 1,024 GB; in decimal (used by drive makers) 1 TB = 1,000 GB.',
    symbol: 'TB',
    relations: ['1 TB = 1,024 GB (binary, 1024-based)', '1 TB = 1,000 GB (decimal, 1000-based)', '1 TB = 1,048,576 MB (binary)'],
    uses: ['Hard drive and SSD capacities', 'Data centre storage', 'Large backups and archives', 'External and cloud storage']
  },
  toUnit: {
    title: 'Gigabyte',
    meaning: 'A unit of digital information equal to 1,024 megabytes in binary, or 1,000 megabytes in decimal.',
    symbol: 'GB',
    relations: ['1 GB = 1,024 MB (binary)', '1 GB = 1,000 MB (decimal)', '1 TB = 1,024 GB (binary)'],
    uses: ['File and video sizes', 'RAM and smartphone storage', 'Download and data-plan sizes', 'Game and app installs']
  },
  quickAnswer: '1 TB = 1,024 GB in binary (what your operating system reports) or 1,000 GB in decimal (how drive makers label capacity).',
  quickAnswerDetail: 'This converter uses the binary standard, so 1 TB = 1,024 GB. For example, 2 TB = 2,048 GB (binary) = 2,000 GB (decimal). Always check which standard applies.',
  formula: 'GB = TB × 1,024 (binary) | GB = TB × 1,000 (decimal)',
  reverseFormula: 'TB = GB ÷ 1,024 (binary) | TB = GB ÷ 1,000 (decimal)',
  formulaExplanation: 'A terabyte is 1,024 gigabytes in the binary standard (1,024-based) used by operating systems, and 1,000 gigabytes in the decimal standard (1,000-based) used by drive manufacturers. Multiply by 1,024 for binary or 1,000 for decimal.',
  exampleSteps: [
    'Choose the standard: binary (1 TB = 1,024 GB) or decimal (1 TB = 1,000 GB).',
    'Binary: GB = TB × 1,024, so 1 × 1,024 = 1,024 GB.',
    'Decimal: GB = TB × 1,000, so 1 × 1,000 = 1,000 GB.',
    'Result: 1 TB = 1,024 GB (binary) or 1,000 GB (decimal).'
  ],
  exampleResultLine: '1 TB × 1,024 = 1,024 GB (binary) · 1 TB × 1,000 = 1,000 GB (decimal)',
  applications: [
    { title: 'Devices & Upgrades', description: 'Compare advertised drive capacity with the usable space your operating system shows.' },
    { title: 'Backups & Cloud', description: 'Plan how many gigabytes a terabyte backup will occupy.' },
    { title: 'File Sizes', description: 'Convert large archive and disk-image sizes into gigabytes.' },
    { title: 'Network & Transfers', description: 'Estimate transfer sizes when tools report terabytes but plans use gigabytes.' }
  ],
  practicalExample: {
    title: 'How much usable space is a 1 TB SSD?',
    description: 'A 1 TB SSD sold using decimal capacity, read by an operating system that uses binary units:',
    steps: [
      'Advertised decimal capacity: 1 TB = 1,000 GB.',
      'Operating system uses binary: 1,000,000,000,000 bytes ÷ 1024³ ≈ 931 GiB.',
      'Result: a “1 TB” SSD shows about 931 GB in your OS.'
    ],
    resultLine: '1 TB (decimal) ≈ 931 GB (binary GiB)'
  },
  accuracy: [
    'The binary factor 1,024 = 2^10 and the decimal factor 1,000 are both exact by definition; only the displayed result is rounded.',
    'Operating systems label binary gigabytes as “GB” even though the precise unit is the gibibyte (GiB).',
    'Never mix standards in one calculation — convert fully in one system.'
  ],
  commonMistakes: [
    { title: 'Mixing 1000 and 1024', description: 'Multiplying by 1,024 but then dividing by 1,000 (or vice versa) gives a wrong result. Use one standard.' },
    { title: 'Assuming a 1 TB drive has 1,024 GB usable', description: 'A “1 TB” drive is 1,000 GB decimal, which is about 931 GiB in your operating system.' },
    { title: 'Confusing TB with TiB', description: 'TB is decimal (1,000 GB); TiB is binary (1,024 GiB). Operating systems often show TiB labelled as “TB”.' }
  ],
  faqs: [
    { question: 'How many GB are in 1 TB?', answer: '1 TB = 1,024 GB in binary (operating systems) or 1,000 GB in decimal (drive makers).' },
    { question: 'How many GB are in 2 TB?', answer: '2 TB = 2,048 GB in binary, or 2,000 GB in decimal.' },
    { question: 'Why does my 1 TB drive show ~931 GB?', answer: 'The drive is 1,000 GB decimal; your operating system uses binary, so 10^12 ÷ 1024^3 ≈ 931 GiB, shown as “GB”.' },
    { question: 'What is the difference between TB and TiB?', answer: 'TB (decimal) is 1,000 GB; TiB (binary) is 1,024 GiB. They differ by about 10%.' },
    { question: 'Which standard does this converter use?', answer: 'This converter uses the binary (1024) standard that operating systems use, and shows the decimal equivalent for comparison.' }
  ],
  related: [
    { label: 'Gigabyte to Terabyte', href: '/unit-converter/data-storage/gigabyte-to-terabyte/' },
    { label: 'Gigabyte to Megabyte', href: '/unit-converter/data-storage/gigabyte-to-megabyte/' },
    { label: 'Megabyte to Gigabyte', href: '/unit-converter/data-storage/megabyte-to-gigabyte/' },
    { label: 'All Data Storage Conversions', href: '/unit-converter/data-storage/' }
  ]
};

const GIGABYTE_TO_TERABYTE: ConversionContent = {
  slug: 'gigabyte-to-terabyte',
  fromUnit: {
    title: 'Gigabyte',
    meaning: 'A unit of digital information equal to 1,024 megabytes in binary, or 1,000 megabytes in decimal.',
    symbol: 'GB',
    relations: ['1 GB = 1,024 MB (binary)', '1 GB = 1,000 MB (decimal)', '1 GB = 1/1,024 TB (binary)'],
    uses: ['File and video sizes', 'RAM and smartphone storage', 'Download and data-plan sizes', 'Game and app installs']
  },
  toUnit: {
    title: 'Terabyte',
    meaning: 'A unit of digital information. In binary (used by operating systems) 1 TB = 1,024 GB; in decimal (used by drive makers) 1 TB = 1,000 GB.',
    symbol: 'TB',
    relations: ['1 TB = 1,024 GB (binary)', '1 TB = 1,000 GB (decimal)', '1 TB = 1,048,576 MB (binary)'],
    uses: ['Hard drive and SSD capacities', 'Data centre storage', 'Large backups and archives', 'External and cloud storage']
  },
  quickAnswer: '1 GB = 1/1,024 TB ≈ 0.0009765625 TB in binary, or 1/1,000 = 0.001 TB in decimal.',
  quickAnswerDetail: 'This converter uses the binary standard, so 1,024 GB = 1 TB. For example, 1,024 GB = 1 TB (binary) = 1.024 TB (decimal).',
  formula: 'TB = GB ÷ 1,024 (binary) | TB = GB ÷ 1,000 (decimal)',
  reverseFormula: 'GB = TB × 1,024 (binary) | GB = TB × 1,000 (decimal)',
  formulaExplanation: 'A terabyte is 1,024 gigabytes in the binary standard (1,024-based) used by operating systems, and 1,000 gigabytes in the decimal standard (1,000-based) used by drive manufacturers. Divide by 1,024 for binary or 1,000 for decimal.',
  exampleSteps: [
    'Choose the standard: binary (1 TB = 1,024 GB) or decimal (1 TB = 1,000 GB).',
    'Binary: TB = GB ÷ 1,024, so 1,024 ÷ 1,024 = 1 TB.',
    'Decimal: TB = GB ÷ 1,000, so 1,024 ÷ 1,000 = 1.024 TB.',
    'Result: 1,024 GB = 1 TB (binary) or 1.024 TB (decimal).'
  ],
  exampleResultLine: '1,024 GB ÷ 1,024 = 1 TB (binary) · 1,024 GB ÷ 1,000 = 1.024 TB (decimal)',
  applications: [
    { title: 'Devices & Upgrades', description: 'Estimate how many terabytes a large pile of gigabyte-sized files occupies.' },
    { title: 'Backups & Cloud', description: 'Combine many gigabyte backups into a terabyte total.' },
    { title: 'File Sizes', description: 'Express large data collections in terabytes for readability.' },
    { title: 'Network & Transfers', description: 'Convert gigabyte quotas into terabytes for capacity planning.' }
  ],
  practicalExample: {
    title: 'Convert 500 GB of photos to terabytes',
    description: 'A 500 GB photo library expressed in terabytes:',
    steps: [
      'Apply the binary formula: TB = GB ÷ 1,024.',
      'Substitute: 500 ÷ 1,024 = 0.48828125.',
      'Result: 500 GB = 0.488 TB (binary), or 0.5 TB (decimal).'
    ],
    resultLine: '500 GB ÷ 1,024 = 0.488 TB (binary) · 500 GB ÷ 1,000 = 0.5 TB (decimal)'
  },
  accuracy: [
    'The binary factor 1,024 = 2^10 and the decimal factor 1,000 are both exact by definition; only the displayed result is rounded.',
    'Operating systems label binary terabytes as “TB” even though the precise unit is the tebibyte (TiB).',
    'Never mix standards in one calculation — convert fully in one system.'
  ],
  commonMistakes: [
    { title: 'Mixing 1000 and 1024', description: 'Multiplying by 1,024 but then dividing by 1,000 (or vice versa) gives a wrong result. Use one standard.' },
    { title: 'Assuming 1,000 GB = 1 TB in your OS', description: 'Your operating system uses binary, so it shows 1,024 GB as 1 TB; 1,000 GB appears as about 0.976 TB.' },
    { title: 'Confusing GB with GiB', description: 'GB is decimal (1,000 MB); GiB is binary (1,024 MiB). Operating systems often show GiB labelled as “GB”.' }
  ],
  faqs: [
    { question: 'How many TB are in 1,024 GB?', answer: '1,024 GB = 1 TB in binary (operating systems), or 1.024 TB in decimal.' },
    { question: 'How many TB are in 500 GB?', answer: '500 GB = 0.488 TB in binary, or 0.5 TB in decimal.' },
    { question: 'How do I convert GB to TB?', answer: 'Divide by 1,024 for binary (1,024 ÷ 1,024 = 1 TB) or by 1,000 for decimal.' },
    { question: 'What is the difference between GB and GiB?', answer: 'GB (decimal) is 1,000 MB; GiB (binary) is 1,024 MiB. Operating systems often show GiB labelled as “GB”.' },
    { question: 'Which standard does this converter use?', answer: 'This converter uses the binary (1024) standard that operating systems use, and shows the decimal equivalent for comparison.' }
  ],
  related: [
    { label: 'Terabyte to Gigabyte', href: '/unit-converter/data-storage/terabyte-to-gigabyte/' },
    { label: 'Megabyte to Gigabyte', href: '/unit-converter/data-storage/megabyte-to-gigabyte/' },
    { label: 'Kilobyte to Byte', href: '/unit-converter/data-storage/kilobyte-to-byte/' },
    { label: 'All Data Storage Conversions', href: '/unit-converter/data-storage/' }
  ]
};

interface UnitFact {
  meaning: string;
  uses: string[];
}

/** Accurate definitions and typical uses for every unit that appears in a conversion route. */
const UNIT_FACTS: Record<string, UnitFact> = {
  // Length
  kilometer: { meaning: 'A metric unit of length equal to 1,000 meters, widely used for road and map distances.', uses: ['Road and highway distances', 'Geographic mapping', 'Athletic races'] },
  meter: { meaning: 'The SI base unit of length, defined by the distance light travels in vacuum in 1/299,792,458 of a second.', uses: ['Scientific measurement', 'Construction dimensions', 'Everyday metric lengths'] },
  centimeter: { meaning: 'A metric unit of length equal to one hundredth of a meter.', uses: ['Body measurements', 'Tailoring', 'Small object dimensions'] },
  millimeter: { meaning: 'A metric unit of length equal to one thousandth of a meter.', uses: ['Engineering tolerances', 'Rainfall measurement', 'Small hardware'] },
  micrometer: { meaning: 'A metric unit of length equal to one millionth of a meter.', uses: ['Microscopy', 'Precision engineering', 'Wavelength measurement'] },
  nanometer: { meaning: 'A metric unit of length equal to one billionth of a meter.', uses: ['Semiconductor manufacturing', 'Optics', 'Molecular scales'] },
  mile: { meaning: 'An imperial and US customary unit of length equal to 5,280 feet or exactly 1,609.344 meters.', uses: ['Road distances in the US and UK', 'Aviation and navigation', 'Running distances'] },
  yard: { meaning: 'An imperial and US customary unit equal to 3 feet or exactly 0.9144 meters.', uses: ['Sports field lengths', 'Fabric measurement', 'Gardening'] },
  foot: { meaning: 'An imperial and US customary unit equal to 12 inches or exactly 0.3048 meters.', uses: ['Room dimensions', 'Human height in the US', 'Construction drawings'] },
  inch: { meaning: 'An imperial and US customary unit defined as exactly 2.54 centimeters.', uses: ['Screen sizes', 'Hardware and fittings', 'Imperial engineering drawings'] },

  // Weight / mass
  kilogram: { meaning: 'The SI base unit of mass, equal to 1,000 grams.', uses: ['Body weight', 'Grocery masses', 'Scientific mass measurement'] },
  gram: { meaning: 'A metric unit of mass equal to one thousandth of a kilogram.', uses: ['Cooking ingredients', 'Jewellery mass', 'Postal weights'] },
  milligram: { meaning: 'A metric unit of mass equal to one thousandth of a gram.', uses: ['Medicine dosages', 'Nutrition labels', 'Laboratory measurement'] },
  'metric-ton': { meaning: 'A metric unit of mass equal to 1,000 kilograms.', uses: ['Shipping and freight', 'Vehicle weights', 'Bulk commodities'] },
  pound: { meaning: 'An avoirdupois unit of mass equal to exactly 0.45359237 kilograms.', uses: ['Body weight in the US and UK', 'Parcel weights', 'Retail produce'] },
  ounce: { meaning: 'An avoirdupois unit of mass equal to 1/16 pound, or about 28.35 grams.', uses: ['Cooking portions', 'Postal weights', 'Retail packaging'] },
  stone: { meaning: 'A British unit of mass equal to 14 pounds.', uses: ['Body weight in the UK and Ireland', 'Sport weight classes'] },
  carat: { meaning: 'A unit of mass for gemstones equal to exactly 200 milligrams.', uses: ['Gemstone weights', 'Jewellery valuation'] },

  // Temperature
  celsius: { meaning: 'A temperature scale on which water freezes at 0° and boils at 100° at standard pressure.', uses: ['Weather forecasts', 'Scientific work', 'Everyday temperature in most countries'] },
  fahrenheit: { meaning: 'A temperature scale on which water freezes at 32° and boils at 212° at standard pressure.', uses: ['US weather reports', 'Food safety temperatures', 'HVAC in the United States'] },
  kelvin: { meaning: 'The SI thermodynamic temperature scale; 0 K is absolute zero and one kelvin is the same size as one degree Celsius.', uses: ['Physics and engineering', 'Thermodynamic calculations', 'Scientific research'] },

  // Data storage
  bit: { meaning: 'The smallest unit of digital information: a single binary 0 or 1.', uses: ['Network speeds', 'Data transmission rates', 'Information theory'] },
  byte: { meaning: 'A group of 8 bits and the basic addressable unit of computer memory.', uses: ['File sizes', 'Memory addressing', 'Storage capacities'] },
  kilobyte: { meaning: 'In binary computing, a kilobyte is 1,024 bytes.', uses: ['Small file sizes', 'Legacy storage capacities', 'Memory sizing'] },
  megabyte: { meaning: 'In binary computing, a megabyte is 1,024 kilobytes.', uses: ['Photo and document sizes', 'Music files', 'Memory sizing'] },
  gigabyte: { meaning: 'In binary computing, a gigabyte is 1,024 megabytes.', uses: ['RAM and SSD capacities', 'Video file sizes', 'Smartphone storage'] },
  terabyte: { meaning: 'In binary computing, a terabyte is 1,024 gigabytes.', uses: ['Hard drive capacities', 'Data centers', 'Large backups'] },

  // Speed
  'kilometer-per-hour': { meaning: 'A metric speed unit measuring kilometers travelled per hour.', uses: ['Road speed limits', 'Vehicle speedometers', 'Weather wind speeds'] },
  'meter-per-second': { meaning: 'The SI derived unit of speed: meters travelled per second.', uses: ['Physics calculations', 'Wind and fluid speeds', 'Athletics analysis'] },
  'mile-per-hour': { meaning: 'An imperial speed unit measuring miles travelled per hour.', uses: ['US and UK speed limits', 'Vehicle speedometers', 'Motorsports'] },
  knot: { meaning: 'A speed of one nautical mile per hour, exactly 1.852 kilometers per hour.', uses: ['Marine navigation', 'Aviation', 'Meteorology'] },
  'foot-per-second': { meaning: 'A speed unit measuring feet travelled per second.', uses: ['Ballistics', 'Sports analysis', 'Engineering'] },

  // Area
  'square-kilometer': { meaning: 'The area of a square with sides of 1 kilometer, equal to 1,000,000 square meters.', uses: ['City and country areas', 'Large land parcels', 'Geography'] },
  'square-meter': { meaning: 'The SI unit of area: the area of a square with sides of exactly 1 meter.', uses: ['Floor plans', 'Construction', 'Land measurement outside the US'] },
  'square-centimeter': { meaning: 'The area of a square with sides of 1 centimeter, equal to 0.0001 square meters.', uses: ['Small surface areas', 'Documents and labels', 'Craft projects'] },
  'square-millimeter': { meaning: 'The area of a square with sides of 1 millimeter, equal to 0.000001 square meters.', uses: ['Component footprints', 'Material stress areas', 'Microfabrication'] },
  hectare: { meaning: 'A metric land area equal to 10,000 square meters.', uses: ['Agricultural land', 'Land registry', 'Forestry'] },
  acre: { meaning: 'An imperial land area equal to 4,046.8564224 square meters or 43,560 square feet.', uses: ['US land parcels', 'Real estate in the US and UK', 'Agriculture'] },
  'square-mile': { meaning: 'The area of a square with sides of 1 mile, equal to 2,589,988.110336 square meters.', uses: ['Country and city areas', 'Large land tracts', 'Mapping'] },
  'square-yard': { meaning: 'The area of a square with sides of 1 yard, equal to 0.83612736 square meters.', uses: ['Carpeting', 'Gardening', 'US construction estimates'] },
  'square-foot': { meaning: 'The area of a square with sides of 1 foot, equal to exactly 0.09290304 square meters.', uses: ['US real estate', 'Floor plans', 'Flooring and tiling'] },
  'square-inch': { meaning: 'The area of a square with sides of 1 inch, equal to 0.00064516 square meters.', uses: ['Small component areas', 'Print layout', 'Hardware'] },

  // Volume
  liter: { meaning: 'A metric unit of volume equal to 1,000 cubic centimeters or one cubic decimeter.', uses: ['Beverages', 'Cooking', 'Fuel volumes outside the US'] },
  milliliter: { meaning: 'One thousandth of a liter, equal to one cubic centimeter.', uses: ['Medicine doses', 'Recipes', 'Laboratory measurements'] },
  'cubic-meter': { meaning: 'The SI derived unit of volume: a cube 1 meter on each side, equal to 1,000 liters.', uses: ['Shipping volumes', 'Water consumption', 'Construction materials'] },
  'cubic-centimeter': { meaning: 'A cube 1 centimeter on each side, equal to 1 milliliter.', uses: ['Engine displacement', 'Laboratory volumes', 'Small containers'] },
  'gallon-us': { meaning: 'A US liquid volume unit equal to exactly 3.785411784 liters.', uses: ['Fuel prices in the US', 'Milk and liquids', 'US recipes'] },
  'quart-us': { meaning: 'A US liquid volume unit equal to a quarter gallon, or 0.946352946 liters.', uses: ['Cooking measurements', 'Retail liquids', 'US recipes'] },
  'pint-us': { meaning: 'A US liquid volume unit equal to 0.473176473 liters.', uses: ['Beverage servings', 'Cooking', 'Retail packaging'] },
  'cup-us': { meaning: 'A US cooking cup equal to 236.5882365 milliliters.', uses: ['Recipes', 'Nutrition portions', 'Baking'] },
  'fluid-ounce-us': { meaning: 'A US fluid volume unit equal to 29.5735295625 milliliters.', uses: ['Beverage sizes', 'Recipes', 'Personal care products'] },

  // Time
  second: { meaning: 'The SI base unit of time, defined by a caesium atomic transition.', uses: ['Timing events', 'Physics', 'Everyday clocks'] },
  millisecond: { meaning: 'One thousandth of a second.', uses: ['Computing latency', 'Sports timing', 'Signal processing'] },
  minute: { meaning: 'A unit of time equal to 60 seconds.', uses: ['Scheduling', 'Cooking timers', 'Meeting durations'] },
  hour: { meaning: 'A unit of time equal to 60 minutes or 3,600 seconds.', uses: ['Work shifts', 'Travel planning', 'Billing'] },
  day: { meaning: 'A period of 24 hours.', uses: ['Calendars', 'Project planning', 'Daily schedules'] },
  week: { meaning: 'A period of 7 days.', uses: ['Weekly planning', 'Payroll periods', 'Project sprints'] },
  month: { meaning: 'An average calendar month of 30.4375 days, or 2,629,800 seconds.', uses: ['Monthly budgets', 'Rental periods', 'Long-range planning'] },
  year: { meaning: 'An average calendar year of 365.25 days, or 31,557,600 seconds.', uses: ['Annual planning', 'Age and anniversaries', 'Finance and interest'] }
};

type ApplicationTemplates = { title: string; description: (from: ConversionUnit, to: ConversionUnit) => string }[];

const CATEGORY_APPLICATIONS: Record<string, ApplicationTemplates> = {
  length: [
    { title: 'Travel & Navigation', description: (f, t) => `Convert ${f.label.toLowerCase()} distances into ${t.label.toLowerCase()} for maps, routes and trip planning.` },
    { title: 'Construction', description: (f, t) => `Read drawings that mix ${f.symbol} and ${t.symbol} without mis-sizing materials.` },
    { title: 'Sport & Fitness', description: (f, t) => `Compare race distances and training targets recorded in ${f.symbol} or ${t.symbol}.` },
    { title: 'Everyday Shopping', description: (f, t) => `Understand product dimensions listed in ${f.label.toLowerCase()} or ${t.label.toLowerCase()}.` }
  ],
  weight: [
    { title: 'Cooking', description: (f, t) => `Scale recipes that list ingredients in ${f.symbol} while your scale reads ${t.symbol}.` },
    { title: 'Shipping & Parcels', description: (f, t) => `Check parcel charges when the carrier quotes ${f.label.toLowerCase()} and your scale uses ${t.label.toLowerCase()}.` },
    { title: 'Health & Fitness', description: (f, t) => `Compare body-weight or equipment figures recorded in ${f.symbol} and ${t.symbol}.` },
    { title: 'Retail & Trade', description: (f, t) => `Convert bulk quantities between ${f.label.toLowerCase()} and ${t.label.toLowerCase()} for purchasing.` }
  ],
  temperature: [
    { title: 'Weather & Travel', description: (f, t) => `Understand forecasts given in ${f.symbol} when you are used to ${t.symbol}.` },
    { title: 'Cooking & Food Safety', description: (f, t) => `Translate oven and food-safe temperatures between ${f.symbol} and ${t.symbol}.` },
    { title: 'Science & Engineering', description: (f, t) => `Move between everyday ${f.label.toLowerCase()} readings and ${t.label.toLowerCase()} calculations.` },
    { title: 'Health & Medicine', description: (f, t) => `Read clinical temperature guidance recorded in ${f.symbol} or ${t.symbol}.` }
  ],
  'data-storage': [
    { title: 'File Sizes', description: (f, t) => `Compare file sizes reported in ${f.symbol} with quotas shown in ${t.symbol}.` },
    { title: 'Devices & Upgrades', description: (f, t) => `Translate advertised capacities between ${f.label.toLowerCase()} and ${t.label.toLowerCase()}.` },
    { title: 'Network & Transfers', description: (f, t) => `Estimate transfer sizes when tools report ${f.symbol} but your plan uses ${t.symbol}.` },
    { title: 'Backups & Cloud', description: (f, t) => `Plan storage needs by converting ${f.symbol} of data into ${t.symbol}.` }
  ],
  speed: [
    { title: 'Road Travel', description: (f, t) => `Compare speed limits and speedometers that use ${f.symbol} or ${t.symbol}.` },
    { title: 'Transport & Aviation', description: (f, t) => `Convert reported travel speeds between ${f.label.toLowerCase()} and ${t.label.toLowerCase()}.` },
    { title: 'Weather & Wind', description: (f, t) => `Read wind-speed reports given in ${f.symbol} as ${t.symbol}.` },
    { title: 'Physics & Sport', description: (f, t) => `Work through motion problems that mix ${f.symbol} and ${t.symbol}.` }
  ],
  area: [
    { title: 'Real Estate', description: (f, t) => `Compare floor areas listed in ${f.symbol} with listings that use ${t.symbol}.` },
    { title: 'Construction', description: (f, t) => `Keep material estimates consistent when plans switch between ${f.symbol} and ${t.symbol}.` },
    { title: 'Land & Agriculture', description: (f, t) => `Convert land parcels from ${f.label.toLowerCase()} to ${t.label.toLowerCase()} for records.` },
    { title: 'Interior Design', description: (f, t) => `Size rooms, flooring and furniture using ${f.symbol} or ${t.symbol} as needed.` }
  ],
  volume: [
    { title: 'Cooking & Recipes', description: (f, t) => `Scale recipes that use ${f.symbol} when your measuring jug reads ${t.symbol}.` },
    { title: 'Fuel & Travel', description: (f, t) => `Compare fuel volumes and prices quoted in ${f.symbol} or ${t.symbol}.` },
    { title: 'Health & Medicine', description: (f, t) => `Translate liquid doses between ${f.symbol} and ${t.symbol}.` },
    { title: 'Shipping & Industry', description: (f, t) => `Convert container and material volumes from ${f.label.toLowerCase()} to ${t.label.toLowerCase()}.` }
  ],
  time: [
    { title: 'Scheduling', description: (f, t) => `Plan durations given in ${f.symbol} using ${t.symbol} instead.` },
    { title: 'Billing & Work', description: (f, t) => `Convert time worked between ${f.label.toLowerCase()} and ${t.label.toLowerCase()} for invoices.` },
    { title: 'Science & Timing', description: (f, t) => `Work with measurements recorded in ${f.symbol} and ${t.symbol}.` },
    { title: 'Project Planning', description: (f, t) => `Estimate project lengths by converting ${f.symbol} into ${t.symbol}.` }
  ]
};

const CATEGORY_EXAMPLES: Record<string, { value: number; note: string }> = {
  length: { value: 5, note: 'a short journey or room dimension' },
  weight: { value: 2, note: 'a small parcel or recipe quantity' },
  temperature: { value: 20, note: 'a typical temperature reading' },
  'data-storage': { value: 500, note: 'a medium-sized file' },
  speed: { value: 100, note: 'a typical travel speed' },
  area: { value: 50, note: 'a small flat or garden plot' },
  volume: { value: 2, note: 'two standard bottles of liquid' },
  time: { value: 3, note: 'a short task or journey' }
};

const TEMPERATURE_EXPLANATIONS: Record<string, string> = {
  'celsius-to-fahrenheit': 'Celsius and Fahrenheit use different zero points and degree sizes: multiply the Celsius value by 9/5, then add 32.',
  'fahrenheit-to-celsius': 'To move from Fahrenheit to Celsius, subtract the 32-degree offset first, then multiply by 5/9.',
  'celsius-to-kelvin': 'The kelvin uses the same degree size as Celsius but starts at absolute zero, so add 273.15 to a Celsius value.',
  'kelvin-to-celsius': 'The kelvin scale starts at absolute zero, so subtract 273.15 from a Kelvin value to obtain degrees Celsius.'
};

/** Builds a unit block from real unit metadata plus pair-specific equivalent relations. */
function genericUnitContent(unit: ConversionUnit, category: UnitCategory, relations: string[]): ConversionUnitContent {
  const facts = UNIT_FACTS[unit.key];
  return {
    title: unit.label,
    meaning: facts?.meaning ?? `${unit.label} (${unit.symbol}) is a unit used with ${category.shortTitle.toLowerCase()}.`,
    symbol: unit.symbol,
    relations,
    uses: facts?.uses ?? [`${category.shortTitle} measurement`, 'Education', 'Everyday calculations']
  };
}

function buildRelated(category: UnitCategory, slug: string, from: ConversionUnit, to: ConversionUnit) {
  const routes = getAllConversionRoutes().filter((r) => r.categoryKey === category.key && r.slug !== slug);
  const labelFor = (key: string) => getUnit(category.key, key)?.label ?? key;
  const reverse = routes.find((r) => r.fromKey === to.key && r.toKey === from.key);
  const others = routes.filter((r) => r !== reverse).slice(0, 4);

  const related = others.map((r) => ({
    label: `${labelFor(r.fromKey)} to ${labelFor(r.toKey)}`,
    href: `/unit-converter/${category.key}/${r.slug}/`
  }));
  if (reverse) {
    related.unshift({
      label: `${labelFor(reverse.fromKey)} to ${labelFor(reverse.toKey)}`,
      href: `/unit-converter/${category.key}/${reverse.slug}/`
    });
  }
  related.push({ label: `All ${category.shortTitle} Conversions`, href: `/unit-converter/${category.key}/` });
  return related;
}

/**
 * Returns curated content for the flagship square-foot → square-meter page and
 * pair-specific generated content (real factors, formulas, examples and FAQs)
 * for every other conversion route.
 */
export function getConversionContent(
  category: UnitCategory,
  from: ConversionUnit,
  to: ConversionUnit,
  slug = `${from.key}-to-${to.key}`
): ConversionContent {
  if (slug === 'square-foot-to-square-meter') return FT2_TO_M2;
  if (slug === 'kelvin-to-celsius') return KELVIN_TO_CELSIUS;
  if (slug === 'terabyte-to-gigabyte') return TERABYTE_TO_GIGABYTE;
  if (slug === 'gigabyte-to-terabyte') return GIGABYTE_TO_TERABYTE;

  const isTemperature = from.isTemperature || to.isTemperature;
  const example = CATEGORY_EXAMPLES[category.key] ?? { value: 10, note: 'a measured value' };
  const first = convertUnit(example.value, from, to);
  const practicalValue = example.value * 2;
  const second = convertUnit(practicalValue, from, to);
  const oneUnit = convertUnit(1, from, to);
  const reverseFormula = convertUnit(example.value, to, from).formula;
  const baseUnit = category.units.find((u) => u.baseFactor === 1) ?? category.units[0];
  const rate = isTemperature ? NaN : from.baseFactor / to.baseFactor;
  const rateText = isTemperature ? '' : formatNumber(rate, 10);
  const reverseRateText = isTemperature ? '' : formatNumber(1 / rate, 10);
  const exampleText = formatNumber(example.value);
  const practicalText = formatNumber(practicalValue);
  const firstResult = formatNumber(first.result);
  const secondResult = formatNumber(second.result);

  const fromRelations = isTemperature
    ? [`Scale formula: ${first.formula}`, 'Temperature scales have different zero points, so there is no single multiplier.']
    : [`1 ${from.symbol} = ${rateText} ${to.symbol}`, `1 ${from.symbol} = ${formatNumber(from.baseFactor, 10)} ${baseUnit.symbol}`];
  const toRelations = isTemperature
    ? [`Reverse scale formula: ${reverseFormula}`, 'Celsius, Fahrenheit and Kelvin readings are not related by a simple multiplier.']
    : [`1 ${to.symbol} = ${reverseRateText} ${from.symbol}`, `1 ${to.symbol} = ${formatNumber(to.baseFactor, 10)} ${baseUnit.symbol}`];

  let quickAnswer: string;
  let quickAnswerDetail: string;
  let formula: string;
  let formulaExplanation: string;
  let exampleSteps: string[];
  let exampleResultLine: string;
  let practicalSteps: string[];
  let practicalResultLine: string;
  let accuracy: string[];
  let commonMistakes: { title: string; description: string }[];
  let faqs: { question: string; answer: string }[];

  if (isTemperature) {
    quickAnswer = `1 ${from.symbol} corresponds to ${formatNumber(oneUnit.result)} ${to.symbol} on this scale.`;
    quickAnswerDetail = `${exampleText} ${from.symbol} converts to ${firstResult} ${to.symbol}. Because the scales have different zero points, use the exact formula below rather than a fixed multiplier.`;
    formula = first.formula;
    formulaExplanation = TEMPERATURE_EXPLANATIONS[slug] ?? `${from.label} and ${to.label} are converted through Celsius using exact scale definitions.`;
    exampleSteps = first.steps;
    exampleResultLine = `${exampleText} ${from.symbol} = ${firstResult} ${to.symbol}`;
    practicalSteps = second.steps;
    practicalResultLine = `${practicalText} ${from.symbol} = ${secondResult} ${to.symbol}`;
    accuracy = [
      'Celsius and Kelvin use the same degree size, and 0 K is exactly absolute zero (−273.15 °C).',
      'The Fahrenheit scale is fixed by 32 °F and 212 °F for the freezing and boiling points of water at standard pressure.',
      'Keep intermediate Celsius values precise and round only the final displayed result.'
    ];
    commonMistakes = [
      { title: 'Ignoring the zero-point offset', description: `Converting ${from.label.toLowerCase()} to ${to.label.toLowerCase()} is not a simple multiplication; the scale offset matters.` },
      { title: 'Using the reverse formula', description: `${reverseFormula} converts ${to.label.toLowerCase()} back to ${from.label.toLowerCase()}, not the other way round.` },
      { title: 'Rounding too early', description: 'Rounding an intermediate Celsius value can shift the final result, especially near freezing point.' }
    ];
    faqs = [
      { question: `How do I convert ${from.label.toLowerCase()} to ${to.label.toLowerCase()}?`, answer: `Use ${formula}. For example, ${exampleText} ${from.symbol} = ${firstResult} ${to.symbol}.` },
      { question: `What is the reverse ${to.label} to ${from.label} formula?`, answer: `${reverseFormula}` },
      { question: `How much is ${exampleText} ${from.symbol} in ${to.symbol}?`, answer: `${exampleText} ${from.symbol} = ${firstResult} ${to.symbol}.` },
      { question: 'At what temperature do Celsius and Fahrenheit coincide?', answer: 'They coincide at −40 degrees: −40 °C = −40 °F.' },
      { question: 'Are these temperature conversions exact?', answer: 'The scale definitions and formulas are exact; only the displayed result is rounded.' }
    ];
  } else {
    quickAnswer = `1 ${from.label} (${from.symbol}) equals ${rateText} ${to.label} (${to.symbol}).`;
    quickAnswerDetail = `For example, ${exampleText} ${from.symbol} = ${firstResult} ${to.symbol}. Multiply any value in ${from.label.toLowerCase()} by ${rateText} to get ${to.label.toLowerCase()}.`;
    formula = `${to.symbol} = ${from.symbol} × ${rateText}`;
    formulaExplanation = `Both units are defined against the ${category.name.toLowerCase()} base unit (${baseUnit.label}, ${baseUnit.symbol}). One ${from.label} is ${formatNumber(from.baseFactor, 10)} ${baseUnit.symbol} and one ${to.label} is ${formatNumber(to.baseFactor, 10)} ${baseUnit.symbol}, so dividing the two definitions gives ${rateText} ${to.symbol} per ${from.symbol}.`;
    exampleSteps = [
      `Identify the factor: 1 ${from.symbol} = ${rateText} ${to.symbol}.`,
      `Set up the equation: ${to.symbol} = ${from.symbol} × ${rateText}.`,
      `Substitute ${exampleText}: ${exampleText} × ${rateText} = ${firstResult}.`,
      `Result: ${exampleText} ${from.symbol} = ${firstResult} ${to.symbol}.`
    ];
    exampleResultLine = `${exampleText} ${from.symbol} × ${rateText} = ${firstResult} ${to.symbol}`;
    practicalSteps = [
      `Use the same factor: 1 ${from.symbol} = ${rateText} ${to.symbol}.`,
      `Multiply the practical value: ${practicalText} × ${rateText} = ${secondResult}.`,
      `Result: ${practicalText} ${from.symbol} = ${secondResult} ${to.symbol}.`
    ];
    practicalResultLine = `${practicalText} ${from.symbol} × ${rateText} = ${secondResult} ${to.symbol}`;
    accuracy = [
      `The factor ${rateText} follows from the standard unit definitions (1 ${from.symbol} = ${formatNumber(from.baseFactor, 10)} ${baseUnit.symbol}; 1 ${to.symbol} = ${formatNumber(to.baseFactor, 10)} ${baseUnit.symbol}).`,
      'Keep full precision until the end, then round to the number of decimals you actually need.',
      'Very large or very small values may be shown in scientific notation by the converter.'
    ];
    commonMistakes = [
      { title: 'Wrong direction', description: `Multiplying by ${reverseRateText} converts ${to.label.toLowerCase()} to ${from.label.toLowerCase()}. Use ${rateText} to convert ${from.label.toLowerCase()} to ${to.label.toLowerCase()}.` },
      { title: 'Mixing up symbols', description: `${from.symbol} and ${to.symbol} are different units; check the unit label on your source value before converting.` },
      { title: 'Rounding too early', description: 'Round only the final answer; rounding the conversion factor or an intermediate value introduces error.' }
    ];
    faqs = [
      { question: `How many ${to.label.toLowerCase()} are in one ${from.label.toLowerCase()}?`, answer: `1 ${from.symbol} = ${rateText} ${to.symbol}.` },
      { question: `What is the formula for ${from.label.toLowerCase()} to ${to.label.toLowerCase()}?`, answer: `${formula}. For example, ${exampleText} ${from.symbol} = ${firstResult} ${to.symbol}.` },
      { question: `How do I convert ${to.label.toLowerCase()} back to ${from.label.toLowerCase()}?`, answer: `Multiply by ${reverseRateText}: 1 ${to.symbol} = ${reverseRateText} ${from.symbol}.` },
      { question: `How much is ${exampleText} ${from.symbol} in ${to.symbol}?`, answer: `${exampleText} ${from.symbol} = ${firstResult} ${to.symbol}.` },
      { question: `Is the ${from.label.toLowerCase()} to ${to.label.toLowerCase()} conversion exact?`, answer: 'The converter uses the standard base-unit definitions; the displayed factor is rounded for readability and the result uses your chosen precision.' }
    ];
  }

  const templates = CATEGORY_APPLICATIONS[category.key] ?? [
    { title: 'Everyday Use', description: (f: ConversionUnit, t: ConversionUnit) => `Convert ${f.symbol} to ${t.symbol} when comparing ${category.shortTitle.toLowerCase()} values.` }
  ];

  return {
    slug,
    fromUnit: genericUnitContent(from, category, fromRelations),
    toUnit: genericUnitContent(to, category, toRelations),
    quickAnswer,
    quickAnswerDetail,
    formula,
    reverseFormula,
    formulaExplanation,
    exampleSteps,
    exampleResultLine,
    applications: templates.map((template) => ({
      title: template.title,
      description: template.description(from, to)
    })),
    practicalExample: {
      title: `Convert ${practicalText} ${from.symbol} to ${to.symbol}`,
      description: `A measured value of ${practicalText} ${from.label.toLowerCase()} — ${example.note} — converted into ${to.label.toLowerCase()}:`,
      steps: practicalSteps,
      resultLine: practicalResultLine
    },
    accuracy,
    commonMistakes,
    faqs,
    related: buildRelated(category, slug, from, to)
  };
}
