export const categories = [
  { id: 'tenda', nama: 'Tenda', icon: 'Tent' },
  { id: 'matras', nama: 'Matras', icon: 'BedDouble' },
  { id: 'carrier', nama: 'Carrier', icon: 'Backpack' },
  { id: 'kompor', nama: 'Kompor', icon: 'Flame' },
  { id: 'cooking-set', nama: 'Cooking Set', icon: 'UtensilsCrossed' },
  { id: 'sleeping-bag', nama: 'Sleeping Bag', icon: 'Moon' },
  { id: 'lighting', nama: 'Lighting', icon: 'Lightbulb' },
  { id: 'aksesoris', nama: 'Aksesoris', icon: 'Compass' },
];

export const campingItems = [
  {
    id: 1,
    nama: 'Tenda Dome 4 Orang',
    kategori: 'tenda',
    harga: 50000,
    status: 'tersedia',
    deskripsi: 'Tenda dome berkualitas tinggi untuk 4 orang dengan bahan waterproof dan ventilasi yang baik. Cocok untuk camping keluarga atau bersama teman.',
    spesifikasi: {
      kapasitas: '4 Orang',
      berat: '3.5 kg',
      dimensi: '240 x 210 x 130 cm',
      bahan: 'Polyester 190T Waterproof',
      kondisi: '95% Bagus',
    },
    images: [
      'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800',
      'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=800',
    ],
  },
  {
    id: 2,
    nama: 'Tenda Dome 2 Orang',
    kategori: 'tenda',
    harga: 35000,
    status: 'tersedia',
    deskripsi: 'Tenda dome compact untuk 2 orang, ringan dan mudah dipasang. Ideal untuk hiking dan solo camping.',
    spesifikasi: {
      kapasitas: '2 Orang',
      berat: '2.2 kg',
      dimensi: '200 x 150 x 110 cm',
      bahan: 'Nylon Ripstop',
      kondisi: '90% Bagus',
    },
    images: [
      'https://images.unsplash.com/photo-1445308394109-4ec2920981b1?w=800',
      'https://images.unsplash.com/photo-1517823382935-51bfcb0ec6bc?w=800',
    ],
  },
  {
    id: 3,
    nama: 'Carrier 60L Deuter',
    kategori: 'carrier',
    harga: 40000,
    status: 'tersedia',
    deskripsi: 'Carrier berkapasitas besar 60 liter dengan sistem back support ergonomis. Nyaman untuk perjalanan panjang.',
    spesifikasi: {
      kapasitas: '60 Liter',
      berat: '2.1 kg',
      dimensi: '75 x 35 x 25 cm',
      bahan: 'Nylon 420D',
      kondisi: '90% Bagus',
    },
    images: [
      'https://images.unsplash.com/photo-1622260614927-208ad5d0a9b8?w=800',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800',
    ],
  },
  {
    id: 4,
    nama: 'Carrier 45L Osprey',
    kategori: 'carrier',
    harga: 35000,
    status: 'disewa',
    deskripsi: 'Carrier medium 45 liter cocok untuk weekend trip. Desain modern dengan banyak kompartemen.',
    spesifikasi: {
      kapasitas: '45 Liter',
      berat: '1.8 kg',
      dimensi: '65 x 30 x 22 cm',
      bahan: 'Cordura',
      kondisi: '85% Bagus',
    },
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800',
      'https://images.unsplash.com/photo-1622260614927-208ad5d0a9b8?w=800',
    ],
  },
  {
    id: 5,
    nama: 'Sleeping Bag Polar',
    kategori: 'sleeping-bag',
    harga: 25000,
    status: 'tersedia',
    deskripsi: 'Sleeping bag bahan polar hangat dan nyaman. Cocok untuk suhu dingin di pegunungan.',
    spesifikasi: {
      kapasitas: '1 Orang',
      berat: '1.2 kg',
      dimensi: '210 x 80 cm',
      bahan: 'Polar Fleece',
      kondisi: '95% Bagus',
    },
    images: [
      'https://images.unsplash.com/photo-1510312305653-8ed496efae75?w=800',
      'https://images.unsplash.com/photo-1487730116645-74489c95b41b?w=800',
    ],
  },
  {
    id: 6,
    nama: 'Matras Foam',
    kategori: 'matras',
    harga: 15000,
    status: 'tersedia',
    deskripsi: 'Matras foam tebal dan empuk untuk tidur nyaman di tenda. Anti air dan mudah digulung.',
    spesifikasi: {
      kapasitas: '1 Orang',
      berat: '0.5 kg',
      dimensi: '180 x 60 x 2 cm',
      bahan: 'EVA Foam',
      kondisi: '90% Bagus',
    },
    images: [
      'https://images.unsplash.com/photo-1476827000850-a9f63ae0cc96?w=800',
    ],
  },
  {
    id: 7,
    nama: 'Kompor Portable',
    kategori: 'kompor',
    harga: 20000,
    status: 'tersedia',
    deskripsi: 'Kompor gas portable ringan dengan api kuat. Dilengkapi windscreen untuk outdoor.',
    spesifikasi: {
      kapasitas: '-',
      berat: '350 gram',
      dimensi: '10 x 8 cm (folded)',
      bahan: 'Stainless Steel',
      kondisi: '95% Bagus',
    },
    images: [
      'https://images.unsplash.com/photo-1571687949921-1306bfb24b72?w=800',
    ],
  },
  {
    id: 8,
    nama: 'Cooking Set Aluminium',
    kategori: 'cooking-set',
    harga: 25000,
    status: 'tersedia',
    deskripsi: 'Set perlengkapan masak camping lengkap dengan panci, wajan, dan mangkuk.',
    spesifikasi: {
      kapasitas: '2-3 Orang',
      berat: '800 gram',
      dimensi: '15 x 15 cm (stacked)',
      bahan: 'Aluminium Anodized',
      kondisi: '90% Bagus',
    },
    images: [
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800',
    ],
  },
  {
    id: 9,
    nama: 'Headlamp LED 500 Lumen',
    kategori: 'lighting',
    harga: 15000,
    status: 'tersedia',
    deskripsi: 'Headlamp LED super terang dengan 3 mode pencahayaan. Tahan air IPX4.',
    spesifikasi: {
      kapasitas: '-',
      berat: '85 gram',
      dimensi: '-',
      bahan: 'Plastik ABS',
      kondisi: '95% Bagus',
    },
    images: [
      'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=800',
    ],
  },
  {
    id: 10,
    nama: 'Lentera Camping',
    kategori: 'lighting',
    harga: 20000,
    status: 'disewa',
    deskripsi: 'Lentera LED rechargeable dengan power bank built-in. Cahaya hangat dan terang.',
    spesifikasi: {
      kapasitas: '-',
      berat: '250 gram',
      dimensi: '12 x 8 cm',
      bahan: 'Plastik ABS + Metal',
      kondisi: '90% Bagus',
    },
    images: [
      'https://images.unsplash.com/photo-1510312305653-8ed496efae75?w=800',
    ],
  },
  {
    id: 11,
    nama: 'Kompas Navigasi',
    kategori: 'aksesoris',
    harga: 10000,
    status: 'tersedia',
    deskripsi: 'Kompas navigasi presisi tinggi dengan cover pelindung. Wajib untuk hiking.',
    spesifikasi: {
      kapasitas: '-',
      berat: '50 gram',
      dimensi: '6 x 6 cm',
      bahan: 'Metal + Plastik',
      kondisi: '95% Bagus',
    },
    images: [
      'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800',
    ],
  },
  {
    id: 12,
    nama: 'Trekking Pole',
    kategori: 'aksesoris',
    harga: 20000,
    status: 'tersedia',
    deskripsi: 'Sepasang trekking pole aluminium adjustable. Ringan dan kokoh untuk medan berat.',
    spesifikasi: {
      kapasitas: '-',
      berat: '500 gram (sepasang)',
      dimensi: '65-135 cm (adjustable)',
      bahan: 'Aluminium 7075',
      kondisi: '90% Bagus',
    },
    images: [
      'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800',
    ],
  },
];

export const testimonials = [
  {
    id: 1,
    nama: 'Ahmad Rizki',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    rating: 5,
    komentar: 'Pelayanan sangat memuaskan! Alat-alatnya bersih dan lengkap. Pasti sewa lagi di sini.',
    tanggal: '2024-12-15',
  },
  {
    id: 2,
    nama: 'Siti Nurhaliza',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    rating: 5,
    komentar: 'Harga terjangkau untuk kualitas premium. Admin ramah dan fast response!',
    tanggal: '2024-12-10',
  },
  {
    id: 3,
    nama: 'Budi Santoso',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    rating: 4,
    komentar: 'Tenda yang disewa dalam kondisi sangat baik. Proses sewa mudah via WhatsApp.',
    tanggal: '2024-12-05',
  },
  {
    id: 4,
    nama: 'Dewi Lestari',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
    rating: 5,
    komentar: 'Sudah 3x sewa di sini dan selalu puas. Recommended banget untuk camping pemula!',
    tanggal: '2024-11-28',
  },
  {
    id: 5,
    nama: 'Fajar Nugroho',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    rating: 5,
    komentar: 'Carrier yang disewa nyaman banget dipakai naik gunung. Pasti balik lagi!',
    tanggal: '2024-11-20',
  },
];

export const faqs = [
  {
    id: 1,
    pertanyaan: 'Bagaimana cara menyewa alat camping?',
    jawaban: 'Pilih alat yang diinginkan, klik tombol "Sewa Sekarang", dan Anda akan diarahkan ke WhatsApp untuk konfirmasi pemesanan. Setelah deal, Anda bisa ambil barang di lokasi kami.',
  },
  {
    id: 2,
    pertanyaan: 'Berapa lama durasi sewa minimum?',
    jawaban: 'Durasi sewa minimum adalah 1 hari (24 jam). Untuk sewa lebih lama, harga per hari akan lebih murah.',
  },
  {
    id: 3,
    pertanyaan: 'Apakah ada deposit atau jaminan?',
    jawaban: 'Ya, kami meminta deposit berupa KTP/SIM asli yang akan dikembalikan saat pengembalian barang dalam kondisi baik.',
  },
  {
    id: 4,
    pertanyaan: 'Bagaimana jika barang rusak saat disewa?',
    jawaban: 'Kerusakan ringan karena pemakaian normal tidak dikenakan biaya. Untuk kerusakan berat atau kehilangan, akan dikenakan biaya sesuai tingkat kerusakan.',
  },
  {
    id: 5,
    pertanyaan: 'Apakah bisa delivery?',
    jawaban: 'Ya, kami menyediakan layanan delivery dengan biaya tambahan sesuai jarak. Hubungi kami untuk info lebih lanjut.',
  },
  {
    id: 6,
    pertanyaan: 'Metode pembayaran apa saja yang diterima?',
    jawaban: 'Kami menerima pembayaran tunai dan transfer bank (BCA, Mandiri, BNI). Pembayaran dilakukan saat pengambilan barang.',
  },
  {
    id: 7,
    pertanyaan: 'Apakah alat-alat sudah dibersihkan?',
    jawaban: 'Ya, semua alat selalu dibersihkan dan dicek kondisinya sebelum disewakan. Kami menjamin kebersihan dan kelayakan setiap item.',
  },
];

export const whatsappNumber = '6281234567890';

export const formatPrice = (price) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(price);
};

export const getWhatsAppLink = (item) => {
  const message = encodeURIComponent(
    `Halo admin, saya mau sewa:\n\nNama Barang: ${item.nama}\nHarga: ${formatPrice(item.harga)} / hari\n\nTerima kasih`
  );
  return `https://wa.me/${whatsappNumber}?text=${message}`;
};
