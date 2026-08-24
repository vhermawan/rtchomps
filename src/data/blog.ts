export interface BlogPost {
  slug: string;
  category: { id: string; en: string };
  date: string;
  title: { id: string; en: string };
  excerpt: { id: string; en: string };
  body: { id: string[]; en: string[] };
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'cara-memilih-kapasitas-kompresor',
    category: { id: 'Panduan', en: 'Guide' },
    date: '12 Jan 2026',
    title: {
      id: 'Cara Memilih Kapasitas Kompresor yang Tepat untuk Pabrik Anda',
      en: 'How to Choose the Right Compressor Capacity for Your Factory',
    },
    excerpt: {
      id: 'Memilih kapasitas kompresor yang tepat adalah langkah krusial untuk efisiensi produksi.',
      en: 'Choosing the right compressor capacity is a crucial step for production efficiency.',
    },
    body: {
      id: [
        'Memilih kapasitas kompresor yang tepat adalah langkah krusial yang sering diabaikan oleh banyak pelaku industri. Kompresor yang terlalu kecil akan bekerja berlebihan dan cepat aus, sementara kompresor yang terlalu besar membuang energi dan biaya operasional. Langkah pertama adalah menghitung total kebutuhan udara (CFM) dari semua peralatan pneumatik yang digunakan secara bersamaan di lini produksi Anda.',
        'Setelah mengetahui total CFM yang dibutuhkan, tambahkan margin 20-30% untuk mengakomodasi fluktuasi beban dan ekspansi di masa depan. Pertimbangkan juga tekanan kerja yang dibutuhkan — standar industri umumnya 7-8.5 bar. Konsultasikan dengan tim teknis kami untuk analisis kebutuhan udara yang lebih akurat dan rekomendasi model yang sesuai dengan budget dan kebutuhan produksi Anda.',
      ],
      en: [
        'Choosing the right compressor capacity is a crucial step often overlooked by many industry players. An undersized compressor will overwork and wear out quickly, while an oversized one wastes energy and operational costs. The first step is calculating the total air demand (CFM) from all pneumatic equipment running simultaneously on your production line.',
        'After determining your total CFM requirement, add a 20-30% margin to accommodate load fluctuations and future expansion. Also consider the required working pressure — the industry standard is generally 7-8.5 bar. Consult with our technical team for a more accurate air demand analysis and model recommendations that fit your budget and production needs.',
      ],
    },
  },
  {
    slug: 'rotary-screw-vs-piston',
    category: { id: 'Perbandingan', en: 'Comparison' },
    date: '28 Jan 2026',
    title: {
      id: 'Rotary Screw vs Piston: Mana yang Cocok untuk Industri Anda?',
      en: 'Rotary Screw vs Piston: Which Is Right for Your Industry?',
    },
    excerpt: {
      id: 'Perbandingan mendalam antara kompresor rotary screw dan piston untuk aplikasi industri.',
      en: 'An in-depth comparison between rotary screw and piston compressors for industrial applications.',
    },
    body: {
      id: [
        'Kompresor piston dan rotary screw adalah dua teknologi yang paling umum digunakan di industri. Kompresor piston bekerja dengan gerakan bolak-balik yang menghasilkan udara bertekanan secara intermiten, cocok untuk penggunaan sesekali dengan kebutuhan udara yang tidak konstan. Di sisi lain, kompresor rotary screw menggunakan dua rotor heliks yang berputar untuk menghasilkan udara bertekanan secara kontinu.',
        'Untuk operasi industri yang membutuhkan pasokan udara 24/7, kompresor rotary screw adalah pilihan yang lebih baik karena dirancang untuk duty cycle 100%. Mereka juga lebih efisien energi pada beban tinggi, menghasilkan lebih sedikit panas, dan memiliki tingkat kebisingan yang jauh lebih rendah. Meskipun investasi awalnya lebih tinggi, total cost of ownership rotary screw umumnya lebih rendah dalam jangka panjang.',
      ],
      en: [
        'Piston and rotary screw compressors are the two most commonly used technologies in industry. Piston compressors work with reciprocating motion that produces compressed air intermittently, suitable for occasional use with inconsistent air demand. On the other hand, rotary screw compressors use two helical rotors that spin to produce compressed air continuously.',
        'For industrial operations requiring 24/7 air supply, rotary screw compressors are the better choice as they are designed for 100% duty cycle. They are also more energy-efficient at high loads, generate less heat, and have significantly lower noise levels. Although the initial investment is higher, the total cost of ownership of rotary screw compressors is generally lower in the long run.',
      ],
    },
  },
  {
    slug: '5-tanda-kompresor-perlu-diservis',
    category: { id: 'Perawatan', en: 'Maintenance' },
    date: '10 Feb 2026',
    title: {
      id: '5 Tanda Kompresor Udara Anda Perlu Diservis',
      en: '5 Signs Your Air Compressor Needs Servicing',
    },
    excerpt: {
      id: 'Kenali tanda-tanda awal kerusakan kompresor untuk mencegah downtime yang mahal.',
      en: 'Recognize early signs of compressor damage to prevent costly downtime.',
    },
    body: {
      id: [
        'Kompresor udara yang tidak dirawat dengan baik dapat mengakibatkan downtime yang mahal dan mengganggu proses produksi. Ada lima tanda utama yang harus Anda waspadai: peningkatan suhu operasi yang tidak normal, suara atau getaran yang tidak biasa, penurunan tekanan udara output, peningkatan konsumsi energi, dan kontaminasi oli pada udara bertekanan.',
        'Jika Anda menemukan salah satu dari tanda-tanda ini, segera jadwalkan inspeksi dengan teknisi bersertifikat. Perawatan preventif rutin setiap 2.000-4.000 jam operasi dapat mencegah kerusakan mayor dan memperpanjang umur kompresor hingga 15-20 tahun. rithacomps menyediakan kontrak perawatan berkala yang mencakup penggantian oli, filter, dan inspeksi menyeluruh.',
      ],
      en: [
        'A poorly maintained air compressor can result in costly downtime and disrupt production processes. There are five key signs to watch for: abnormal operating temperature increases, unusual sounds or vibrations, decreased output air pressure, increased energy consumption, and oil contamination in compressed air.',
        'If you notice any of these signs, immediately schedule an inspection with a certified technician. Routine preventive maintenance every 2,000-4,000 operating hours can prevent major damage and extend compressor life up to 15-20 years. rithacomps provides scheduled maintenance contracts covering oil changes, filter replacements, and comprehensive inspections.',
      ],
    },
  },
  {
    slug: 'menghitung-total-cost-of-ownership',
    category: { id: 'Analisis Biaya', en: 'Cost Analysis' },
    date: '3 Mar 2026',
    title: {
      id: 'Menghitung Total Cost of Ownership Kompresor Industri',
      en: 'Calculating the Total Cost of Ownership of Industrial Compressors',
    },
    excerpt: {
      id: 'Pahami komponen biaya sesungguhnya dari kepemilikan kompresor udara industri.',
      en: 'Understand the true cost components of owning an industrial air compressor.',
    },
    body: {
      id: [
        'Banyak pembeli kompresor industri hanya fokus pada harga beli awal tanpa memperhitungkan total cost of ownership (TCO). Faktanya, harga beli hanya mewakili sekitar 10-15% dari TCO selama masa pakai kompresor. Komponen terbesar adalah biaya energi yang bisa mencapai 70-80% dari TCO, diikuti oleh biaya perawatan dan suku cadang.',
        'Untuk menghitung TCO secara akurat, Anda perlu mempertimbangkan: harga beli unit, biaya instalasi, konsumsi energi tahunan (kW × jam operasi × tarif listrik), biaya perawatan preventif dan korektif, biaya suku cadang, serta biaya downtime. Kompresor dengan harga beli lebih tinggi tetapi efisiensi energi yang lebih baik seringkali memiliki TCO yang lebih rendah dalam 5-10 tahun.',
      ],
      en: [
        'Many industrial compressor buyers focus solely on the purchase price without considering the total cost of ownership (TCO). In reality, the purchase price represents only about 10-15% of TCO over the compressor\'s lifetime. The largest component is energy cost, which can reach 70-80% of TCO, followed by maintenance and spare parts costs.',
        'To calculate TCO accurately, you need to consider: unit purchase price, installation costs, annual energy consumption (kW × operating hours × electricity rate), preventive and corrective maintenance costs, spare parts costs, and downtime costs. Compressors with a higher purchase price but better energy efficiency often have lower TCO over 5-10 years.',
      ],
    },
  },
];
