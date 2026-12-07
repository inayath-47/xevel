export interface RepairServiceOption {
  id: string
  name: string
  shortLabel: string
  icon: string
  basePrice: number
  turnaround: string
  description: string
}

export interface PopularRepairPrice {
  id: string
  model: string
  repairType: string
  title: string
  subtitle: string
  price: number
  note: string
  image: string
}

export const PHONE_MODELS = [
  'iPhone 11',
  'iPhone 12 / 12 Pro',
  'iPhone 13 / 13 Pro',
  'iPhone 14 / 14 Pro',
  'iPhone 15 / 15 Pro',
  'iPhone X / XS / XR',
  'Samsung Galaxy S23 / S24',
  'OnePlus 11 / 12 Series',
  'Google Pixel 7 / 8',
  'Other Smartphone',
]

export const REPAIR_TYPES: RepairServiceOption[] = [
  {
    id: 'display',
    name: 'Display Replacement',
    shortLabel: 'Display',
    icon: 'smartphone',
    basePrice: 2800,
    turnaround: '45 - 60 Mins',
    description: 'OEM-grade OLED/LCD screens with True Tone calibration and 90-day warranty.',
  },
  {
    id: 'battery',
    name: 'Battery Replacement',
    shortLabel: 'Battery',
    icon: 'battery',
    basePrice: 1499,
    turnaround: '30 - 45 Mins',
    description: 'High-cycle zero-charge OEM-spec batteries restoring 100% peak health.',
  },
  {
    id: 'charging-port',
    name: 'Charging Port Repair',
    shortLabel: 'Charging Port',
    icon: 'plug',
    basePrice: 999,
    turnaround: '45 Mins',
    description: 'Fix loose connections, slow charging, or lint/pin damage.',
  },
  {
    id: 'back-glass',
    name: 'Back Glass Replacement',
    shortLabel: 'Back Glass',
    icon: 'layers',
    basePrice: 2000,
    turnaround: '2 Hours',
    description: 'Laser-assisted factory-precision back glass replacement without housing marks.',
  },
  {
    id: 'camera',
    name: 'Camera Repair',
    shortLabel: 'Camera',
    icon: 'camera',
    basePrice: 2200,
    turnaround: '60 Mins',
    description: 'Rear/front camera module & sapphire lens replacement for crisp focus.',
  },
  {
    id: 'motherboard',
    name: 'Motherboard Repair',
    shortLabel: 'Motherboard',
    icon: 'cpu',
    basePrice: 3500,
    turnaround: '1 - 2 Days',
    description: 'Micro-soldering chip-level IC, audio, power rail, and no-power diagnostics.',
  },
  {
    id: 'face-id',
    name: 'Face ID Repair',
    shortLabel: 'Face ID',
    icon: 'scan-face',
    basePrice: 2999,
    turnaround: '2 - 4 Hours',
    description: 'Flood illuminator & dot projector flex precision alignment repair.',
  },
  {
    id: 'water-damage',
    name: 'Water Damage Repair',
    shortLabel: 'Water Damage',
    icon: 'droplets',
    basePrice: 1800,
    turnaround: '1 Day',
    description: 'Ultrasonic PCB cleaning, corrosion removal, and component restoration.',
  },
  {
    id: 'speaker-mic',
    name: 'Speaker / Microphone Repair',
    shortLabel: 'Speaker / Mic',
    icon: 'volume-2',
    basePrice: 899,
    turnaround: '45 Mins',
    description: 'Earpiece, loudspeaker, and call mic cleaning or module replacement.',
  },
]

export const POPULAR_REPAIR_PRICES: PopularRepairPrice[] = [
  {
    id: 'ip11-disp-std',
    model: 'iPhone 11',
    repairType: 'Display Replacement',
    title: 'iPhone 11',
    subtitle: 'Display Replacement',
    price: 2800,
    note: '(With Unknown Part Message)',
    image: '/images/products/display.jpg',
  },
  {
    id: 'ip11-disp-orig',
    model: 'iPhone 11',
    repairType: 'Display Replacement',
    title: 'iPhone 11',
    subtitle: 'Display Replacement',
    price: 4500,
    note: '(Without Unknown Part Message)',
    image: '/images/products/display.jpg',
  },
  {
    id: 'ipx-oled',
    model: 'iPhone X / XS / XR',
    repairType: 'Display Replacement',
    title: 'iPhone X',
    subtitle: 'OLED Copy (Display)',
    price: 4500,
    note: '(Unknown Part Only)',
    image: '/images/products/display.jpg',
  },
  {
    id: 'ipx-lcd',
    model: 'iPhone X / XS / XR',
    repairType: 'Display Replacement',
    title: 'iPhone X',
    subtitle: 'LCD Copy (Display)',
    price: 2500,
    note: '(Unknown Part Only)',
    image: '/images/products/display.jpg',
  },
  {
    id: 'ipx-back',
    model: 'iPhone X / XS / XR',
    repairType: 'Back Glass Replacement',
    title: 'iPhone X',
    subtitle: 'Back Glass Replacement',
    price: 2000,
    note: '(Back Glass Only)',
    image: '/images/products/case.jpg',
  },
]

export const REPAIR_FAQS = [
  {
    question: 'Do you use genuine parts?',
    answer:
      'Yes. We offer both genuine OEM pulled displays/batteries and Grade-A tested replacement parts depending on your budget, and every part is bench-tested before installation.',
  },
  {
    question: 'Is there a warranty on repair?',
    answer:
      'All eligible XEVEL screen, battery, and component repairs include up to 90 days warranty covering manufacturing defects or touch/display issues.',
  },
  {
    question: 'How much time does it take?',
    answer:
      'Most walk-in display, battery, and charging port repairs at our Rajahmundry lab are completed within 30 to 60 minutes while you wait.',
  },
  {
    question: 'Can I send my device by courier?',
    answer:
      'Yes! Select "Mail-in Repair (Send by Courier)" when booking. We share safe packaging guidelines, diagnose on arrival, and ship back via insured express courier.',
  },
]
