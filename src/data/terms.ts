export interface TermsSection {
  title: { id: string; en: string };
  body: { id: string; en: string };
}

export const termsSections: TermsSection[] = [
  {
    title: { id: 'Ketentuan Umum', en: 'General Terms' },
    body: {
      id: 'Dengan mengakses dan menggunakan situs web rithacomps, Anda menyetujui untuk terikat oleh syarat dan ketentuan ini. Situs ini berfungsi sebagai katalog produk dan saluran komunikasi untuk permintaan penawaran harga kompresor udara industri.',
      en: 'By accessing and using the rithacomps website, you agree to be bound by these terms and conditions. This site serves as a product catalog and communication channel for industrial air compressor quote requests.',
    },
  },
  {
    title: { id: 'Proses Permintaan Penawaran', en: 'Quote Request Process' },
    body: {
      id: 'Pengiriman formulir permintaan penawaran melalui situs ini bukan merupakan pesanan atau kontrak yang mengikat. Formulir ini hanya merupakan permintaan informasi harga dan ketersediaan produk. Tim kami akan menindaklanjuti setiap permintaan melalui email atau telepon untuk diskusi lebih lanjut.',
      en: 'Submitting a quote request form through this site does not constitute an order or binding contract. This form is only a request for pricing information and product availability. Our team will follow up on each request via email or phone for further discussion.',
    },
  },
  {
    title: { id: 'Harga & Pembayaran', en: 'Pricing & Payment' },
    body: {
      id: 'Harga tidak dipublikasikan di situs ini. Harga ditetapkan melalui negosiasi berdasarkan volume, konfigurasi unit, dan persyaratan khusus setiap pelanggan. Syarat pembayaran akan disepakati dalam penawaran resmi yang diterbitkan oleh tim penjualan kami.',
      en: 'Prices are not published on this site. Pricing is set through negotiation based on volume, unit configuration, and each customer\'s specific requirements. Payment terms will be agreed upon in the official quotation issued by our sales team.',
    },
  },
  {
    title: { id: 'Pengiriman', en: 'Delivery' },
    body: {
      id: 'Pengiriman dilakukan ke seluruh wilayah Indonesia. Estimasi waktu pengiriman dan biaya akan diinformasikan dalam penawaran resmi. rithacomps tidak bertanggung jawab atas keterlambatan yang disebabkan oleh force majeure atau kondisi di luar kendali kami.',
      en: 'Delivery is available throughout Indonesia. Estimated delivery time and costs will be communicated in the official quotation. rithacomps is not responsible for delays caused by force majeure or conditions beyond our control.',
    },
  },
  {
    title: { id: 'Garansi', en: 'Warranty' },
    body: {
      id: 'Setiap produk dilengkapi dengan garansi resmi pabrik sesuai ketentuan Quincy Compressor. Garansi standar berlaku 1 tahun dengan opsi perpanjangan hingga 5 tahun untuk komponen utama. Klaim garansi harus diajukan melalui prosedur resmi rithacomps.',
      en: 'Every product comes with an official factory warranty per Quincy Compressor terms. Standard warranty is 1 year with extension options up to 5 years for major components. Warranty claims must be submitted through the official rithacomps procedure.',
    },
  },
  {
    title: { id: 'Batasan Tanggung Jawab', en: 'Limitation of Liability' },
    body: {
      id: 'rithacomps berupaya menyajikan informasi produk yang akurat di situs ini, namun tidak menjamin bahwa semua informasi bebas dari kesalahan. Spesifikasi teknis dapat berubah tanpa pemberitahuan sebelumnya sesuai kebijakan produsen.',
      en: 'rithacomps strives to present accurate product information on this site but does not guarantee that all information is error-free. Technical specifications may change without prior notice per manufacturer policy.',
    },
  },
  {
    title: { id: 'Perubahan Ketentuan', en: 'Changes to Terms' },
    body: {
      id: 'rithacomps berhak mengubah syarat dan ketentuan ini sewaktu-waktu tanpa pemberitahuan terlebih dahulu. Perubahan berlaku efektif sejak dipublikasikan di situs ini. Penggunaan situs secara berkelanjutan setelah perubahan dianggap sebagai persetujuan atas ketentuan yang diperbarui.',
      en: 'rithacomps reserves the right to change these terms and conditions at any time without prior notice. Changes become effective upon publication on this site. Continued use of the site after changes constitutes acceptance of the updated terms.',
    },
  },
];
