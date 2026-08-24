export interface Product {
  id: string;
  model: string;
  hp: number;
  kw: number;
  cfm: number;
  m3min: number;
  mount: string;
  mountShort: string;
  tank: string;
  voltage: string;
  starter: string;
  noise: string;
  weight: string;
  dimensions: string;
  popular: boolean;
  description: { id: string; en: string };
}

export const products: Product[] = [
  {
    id: 'qgs-5',
    model: 'QGS 5',
    hp: 5,
    kw: 3.7,
    cfm: 20,
    m3min: 0.57,
    mount: 'Tank Mounted (TM)',
    mountShort: 'TM',
    tank: '120 L',
    voltage: '220V / 1Ph / 50Hz',
    starter: 'DOL',
    noise: '68 dB(A)',
    weight: '180 kg',
    dimensions: '1150×650×980 mm',
    popular: false,
    description: {
      id: 'Kompresor udara rotary screw 5 HP dengan pemasangan tangki, cocok untuk bengkel kecil dan aplikasi ringan yang membutuhkan pasokan udara bertekanan stabil dan efisien.',
      en: 'A 5 HP tank-mounted rotary screw air compressor, ideal for small workshops and light-duty applications requiring stable and efficient compressed air supply.',
    },
  },
  {
    id: 'qgs-10',
    model: 'QGS 10',
    hp: 10,
    kw: 7.5,
    cfm: 38,
    m3min: 1.08,
    mount: 'Tank Mounted (TM)',
    mountShort: 'TM',
    tank: '270 L',
    voltage: '380V / 3Ph / 50Hz',
    starter: 'DOL',
    noise: '70 dB(A)',
    weight: '310 kg',
    dimensions: '1450×750×1150 mm',
    popular: false,
    description: {
      id: 'Kompresor udara rotary screw 10 HP dengan tangki 270 liter, dirancang untuk kebutuhan industri menengah dengan performa andal dan tingkat kebisingan rendah.',
      en: 'A 10 HP rotary screw compressor with a 270-liter tank, designed for medium industrial needs with reliable performance and low noise levels.',
    },
  },
  {
    id: 'qgs-15',
    model: 'QGS 15',
    hp: 15,
    kw: 11,
    cfm: 58,
    m3min: 1.64,
    mount: 'Tank Mounted + Dryer (TMD)',
    mountShort: 'TMD',
    tank: '270 L',
    voltage: '380V / 3Ph / 50Hz',
    starter: 'DOL',
    noise: '71 dB(A)',
    weight: '395 kg',
    dimensions: '1450×750×1450 mm',
    popular: true,
    description: {
      id: 'Kompresor udara rotary screw 15 HP lengkap dengan pengering udara terintegrasi dan tangki 270 liter, solusi lengkap untuk lini produksi yang membutuhkan udara kering dan bersih.',
      en: 'A 15 HP rotary screw compressor with integrated air dryer and 270-liter tank, a complete solution for production lines requiring dry, clean air.',
    },
  },
  {
    id: 'qgs-20',
    model: 'QGS 20',
    hp: 20,
    kw: 15,
    cfm: 85,
    m3min: 2.41,
    mount: 'Base Mounted (BM)',
    mountShort: 'BM',
    tank: '—',
    voltage: '380V / 3Ph / 50Hz',
    starter: 'Wye-Delta',
    noise: '72 dB(A)',
    weight: '480 kg',
    dimensions: '1550×850×1250 mm',
    popular: true,
    description: {
      id: 'Kompresor udara rotary screw 20 HP tipe base mounted untuk instalasi permanen, menawarkan kapasitas udara tinggi yang ideal untuk operasi industri berskala besar.',
      en: 'A 20 HP base-mounted rotary screw compressor for permanent installation, offering high air capacity ideal for large-scale industrial operations.',
    },
  },
  {
    id: 'qgs-30',
    model: 'QGS 30',
    hp: 30,
    kw: 22,
    cfm: 125,
    m3min: 3.54,
    mount: 'Base Mounted (BM)',
    mountShort: 'BM',
    tank: '—',
    voltage: '380V / 3Ph / 50Hz',
    starter: 'Wye-Delta',
    noise: '74 dB(A)',
    weight: '650 kg',
    dimensions: '1750×950×1350 mm',
    popular: false,
    description: {
      id: 'Kompresor udara rotary screw 30 HP berkapasitas besar untuk kebutuhan industri berat, dilengkapi motor efisiensi tinggi dan sistem kontrol canggih untuk operasi 24/7.',
      en: 'A 30 HP high-capacity rotary screw compressor for heavy industrial needs, equipped with a high-efficiency motor and advanced control system for 24/7 operation.',
    },
  },
];

export const sharedFeatures = {
  id: [
    'Motor penggerak TEFC efisiensi tinggi',
    'After-cooler berpendingin udara terintegrasi',
    'Sistem kontrol Airlogic untuk pemantauan real-time',
    'Enclosure peredam suara rendah',
    'Cairan sintetis QuinSyn-Plus dengan interval servis 8.000 jam',
  ],
  en: [
    'High-efficiency TEFC drive motor',
    'Integrated air-cooled after-cooler',
    'Airlogic control system for real-time monitoring',
    'Low sound enclosure',
    'QuinSyn-Plus synthetic fluid with 8,000-hour service interval',
  ],
};

export const applications = {
  id: ['Manufaktur', 'Otomotif', 'Konstruksi', 'Percetakan', 'Makanan & Minuman', 'Farmasi'],
  en: ['Manufacturing', 'Automotive', 'Construction', 'Printing', 'Food & Beverage', 'Pharmaceutical'],
};

export const warrantyText = {
  id: 'Garansi standar 1 tahun untuk kompresor dasar, dengan opsi perpanjangan garansi 3 dan 5 tahun untuk airend, motor, dan komponen utama lainnya.',
  en: 'Standard 1-year warranty on the base compressor, with optional 3- and 5-year extended coverage for the airend, motor, and other major components.',
};
