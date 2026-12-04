import { KecamatanBoneBolango, KECAMATAN_BONE_BOLANGO } from '../data/boneBolangoKecamatan';
import { KKPRCalculationResult, SpatialZone } from '../types/spatial';

export interface AturanZonasiItem {
  kodeZona: string;
  namaKawasan: string;
  luasTotal: string;
  rujukanLuas: string;
  lokasi: string;
  rujukanPemanfaatan: string;
  ketentuanPemanfaatan: {
    diperbolehkan?: string[];
    diperbolehkanBersyarat?: string[];
    dilarang?: string[];
    wajib?: string[];
    pengecualian?: string[];
    intensitas?: string;
    jarakAman?: string;
  };
  intensitasBangunan?: {
    kdbMax: number;
    klbMax: number;
    kdhMin: number;
    gsbMin: number;
  };
  color: string;
  borderColor: string;
  category: 'Kawasan Lindung' | 'Kawasan Budi Daya';
}

export interface PolaRuangClassifiedResult {
  code: string;
  subCode?: string;
  name: string;
  category: 'lindung' | 'budidaya';
  color: string;
  borderColor: string;
  dashArray?: string;
  colorLabel: string;
  patternLabel?: string;
  icon?: string;
  description: string;
}

// DATABASE INFORMASI ZONASI (Berdasarkan PERDA Kabupaten Purworejo No. 10 Tahun 2021)
export const aturanZonasi: Record<string, AturanZonasiItem> = {
  SP: {
    kodeZona: 'SP',
    namaKawasan: 'Kawasan Suaka Pesisir, Mangrove & Sempadan Pantai',
    luasTotal: '± 919 Hektar (827 Ha Suaka Pesisir, 92 Ha Mangrove)',
    rujukanLuas: 'Pasal 21 & 24, Perda No. 10/2021',
    lokasi: 'Pesisir Selatan Kab. Purworejo (Kec. Grabag, Kec. Ngombol, Kec. Purwodadi).',
    rujukanPemanfaatan: 'Pasal 43 & 44, Perda No. 10/2021',
    ketentuanPemanfaatan: {
      diperbolehkan: [
        'Pelindung pantai dan penanaman vegetasi mangrove',
        'Penelitian, pendidikan konservasi & mitigasi bencana pesisir'
      ],
      diperbolehkanBersyarat: [
        'Wisata alam pesisir terbatas tanpa bangunan permanen',
        'Fasilitas keselamatan pelayaran dan dermaga nelayan tradisional'
      ],
      dilarang: [
        'Mendirikan bangunan permukiman permanen di sempadan pantai',
        'Penambangan pasir pantai dan perusakan ekosistem mangrove'
      ],
      jarakAman: 'Sempadan pantai minimal 100 meter dari titik pasang tertinggi.'
    },
    intensitasBangunan: { kdbMax: 0, klbMax: 0, kdhMin: 100, gsbMin: 100 },
    color: '#46b4be',
    borderColor: 'transparent',
    category: 'Kawasan Lindung'
  },
  EM: {
    kodeZona: 'EM',
    namaKawasan: 'Kawasan Ekosistem Mangrove',
    luasTotal: '± 92 Hektar',
    rujukanLuas: 'Pasal 21 & 24, Perda No. 10/2021',
    lokasi: 'Pesisir Selatan Kab. Purworejo (Kec. Grabag, Kec. Ngombol, Kec. Purwodadi).',
    rujukanPemanfaatan: 'Pasal 43 & 44, Perda No. 10/2021',
    ketentuanPemanfaatan: {
      diperbolehkan: [
        'Pelestarian dan penanaman vegetasi mangrove pelindung pantai',
        'Penelitian, pendidikan konservasi & mitigasi abrasi pesisir'
      ],
      diperbolehkanBersyarat: [
        'Ekowisata mangrove terbatas dengan struktur non-permanen'
      ],
      dilarang: [
        'Penebangan, reklamasi, dan alih fungsi ekosistem mangrove menjadi permukiman atau industri'
      ],
      jarakAman: 'Wajib menjaga kelestarian sabuk hijau mangrove pesisir.'
    },
    intensitasBangunan: { kdbMax: 0, klbMax: 0, kdhMin: 100, gsbMin: 100 },
    color: '#2d966e',
    borderColor: 'transparent',
    category: 'Kawasan Lindung'
  },
  SPS: {
    kodeZona: 'SPS',
    namaKawasan: 'Suaka Pesisir',
    luasTotal: '± 827 Hektar',
    rujukanLuas: 'Pasal 21 & 24, Perda No. 10/2021',
    lokasi: 'Pesisir Selatan Kab. Purworejo (Kec. Grabag, Kec. Ngombol, Kec. Purwodadi).',
    rujukanPemanfaatan: 'Pasal 43 & 44, Perda No. 10/2021',
    ketentuanPemanfaatan: {
      diperbolehkan: [
        'Konservasi habitat pesisir, perlindungan penyu & vegetasi pantai',
        'Penelitian, pendidikan konservasi & mitigasi bencana tsunami'
      ],
      diperbolehkanBersyarat: [
        'Wisata alam pesisir terbatas tanpa bangunan permanen',
        'Fasilitas keselamatan pelayaran dan dermaga nelayan tradisional'
      ],
      dilarang: [
        'Mendirikan bangunan permukiman permanen di suaka pesisir',
        'Penambangan pasir pantai tanpa izin'
      ],
      jarakAman: 'Sempadan pantai minimal 100 meter dari titik pasang tertinggi.'
    },
    intensitasBangunan: { kdbMax: 0, klbMax: 0, kdhMin: 100, gsbMin: 100 },
    color: '#46b4be',
    borderColor: 'transparent',
    category: 'Kawasan Lindung'
  },
  BA: {
    kodeZona: 'BA',
    namaKawasan: 'Badan Air (Sungai, Waduk & Perairan Darat)',
    luasTotal: 'Koridor Sungai Bogowonto–Jali–Wawar & Badan Air',
    rujukanLuas: 'Pasal 21, Perda No. 10/2021',
    lokasi: 'Sungai utama, embung, dan perairan darat tersebar di 16 Kecamatan Kabupaten Purworejo.',
    rujukanPemanfaatan: 'Pasal 43, Perda No. 10/2021',
    ketentuanPemanfaatan: {
      diperbolehkan: ['Prasarana pengendalian banjir, intake air baku, dan jaringan irigasi'],
      diperbolehkanBersyarat: ['Jembatan penyeberangan dan wisata air non-permanen'],
      dilarang: ['Reklamasi badan air tanpa izin', 'Pembuangan limbah cair atau sampah ke perairan']
    },
    intensitasBangunan: { kdbMax: 0, klbMax: 0, kdhMin: 100, gsbMin: 50 },
    color: '#97dbf2',
    borderColor: 'transparent',
    category: 'Kawasan Lindung'
  },
  HL: {
    kodeZona: 'HL',
    namaKawasan: 'Kawasan Lindung & Konservasi Ekologis',
    luasTotal: '± 1.150 Hektar',
    rujukanLuas: 'Pasal 20–24, Perda No. 10/2021',
    lokasi: 'Perbukitan Menoreh (Kaligesing, Bener, Loano, Bagelen) dan Pegunungan Utara (Bruno, Kemiri).',
    rujukanPemanfaatan: 'Pasal 43–44, Perda No. 10/2021',
    ketentuanPemanfaatan: {
      diperbolehkan: ['Kegiatan konservasi, reboisasi, dan perlindungan tata air DAS'],
      diperbolehkanBersyarat: ['Wisata alam terbatas', 'Penelitian kehutanan dan lingkungan hidup'],
      dilarang: [
        'Penebangan liar dan alih fungsi kawasan lindung menjadi permukiman',
        'Penambangan yang merusak struktur tanah & akuifer'
      ]
    },
    intensitasBangunan: { kdbMax: 0, klbMax: 0, kdhMin: 100, gsbMin: 30 },
    color: '#166534',
    borderColor: '#14532d',
    category: 'Kawasan Lindung'
  },
  PK: {
    kodeZona: 'PK',
    namaKawasan: 'Kawasan Permukiman Perkotaan (PKL)',
    luasTotal: '± 9.654 Hektar',
    rujukanLuas: 'Pasal 33, Perda No. 10/2021',
    lokasi: 'Kec. Purworejo, Kutoarjo, Banyuurip, Bayan, Gebang, Loano, Purwodadi, Grabag.',
    rujukanPemanfaatan: 'Pasal 46, Perda No. 10/2021',
    ketentuanPemanfaatan: {
      diperbolehkan: ['Hunian perkotaan, fasilitas pemerintahan, pendidikan, kesehatan, perdagangan dan jasa'],
      diperbolehkanBersyarat: ['Kegiatan komersial menengah dengan Amdalalin & batas ketinggian KKOP YIA'],
      wajib: ['Penyediaan Ruang Terbuka Hijau (RTH) minimal 30%'],
      intensitas: 'KDB Maks 70%, KLB Maks 4,5, KDH Min 30%.'
    },
    intensitasBangunan: { kdbMax: 70, klbMax: 4.5, kdhMin: 30, gsbMin: 8 },
    color: '#f59b1e',
    borderColor: 'transparent',
    category: 'Kawasan Budi Daya'
  },
  'P-1': {
    kodeZona: 'P-1',
    namaKawasan: 'Kawasan Tanaman Pangan & KP2B',
    luasTotal: '± 29.785 Hektar (KP2B: 29.273 Ha)',
    rujukanLuas: 'Pasal 28, Perda No. 10/2021',
    lokasi: 'Tersebar di seluruh 16 Kecamatan Kabupaten Purworejo (termasuk Banyuurip, Butuh, Pituruh, Ngombol, Grabag, Purwodadi).',
    rujukanPemanfaatan: 'Pasal 45, Perda No. 10/2021',
    ketentuanPemanfaatan: {
      diperbolehkan: ['Pertanian tanaman pangan', 'Jaringan irigasi teknis & jalan usaha tani'],
      dilarang: [
        'Alih fungsi Lahan Pertanian Pangan Berkelanjutan (KP2B)',
        'Pembangunan perumahan atau industri di lahan sawah irigasi'
      ],
      pengecualian: [
        'Pembangunan non-pertanian hanya di luar KP2B (KDB maks 40%, KLB maks 0,6, KDH min 60%) atau kepentingan umum dengan lahan pengganti'
      ]
    },
    intensitasBangunan: { kdbMax: 40, klbMax: 0.6, kdhMin: 60, gsbMin: 10 },
    color: '#c8f546',
    borderColor: 'transparent',
    category: 'Kawasan Budi Daya'
  },
  MN: {
    kodeZona: 'MN',
    namaKawasan: 'Kawasan Pertambangan Mineral Logam / Batuan',
    luasTotal: '± 96 Hektar (WIUP Batuan)',
    rujukanLuas: 'Pasal 31, Perda No. 10/2021',
    lokasi: 'Kecamatan Bagelen dan zona WIUP batuan berizin sesuai RTRW.',
    rujukanPemanfaatan: 'Pasal 45, Perda No. 10/2021',
    ketentuanPemanfaatan: {
      diperbolehkan: ['Eksplorasi dan eksploitasi batuan berizin resmi'],
      dilarang: [
        'Penambangan tanpa izin',
        'Penambangan di zona imbuhan air tanah karst & rawan longsor',
        'Tanpa reklamasi pasca tambang'
      ],
      jarakAman: 'Wajib menjaga jarak aman dari permukiman warga dan sempadan sungai/mata air.'
    },
    intensitasBangunan: { kdbMax: 30, klbMax: 0.5, kdhMin: 70, gsbMin: 25 },
    color: '#5f7391',
    borderColor: 'transparent',
    category: 'Kawasan Budi Daya'
  },
  SS: {
    kodeZona: 'SS',
    namaKawasan: 'Sempadan Sungai & DAS Bogowonto–Jali–Wawar',
    luasTotal: '± 3.210 Hektar',
    rujukanLuas: 'Pasal 21, Perda No. 10/2021',
    lokasi: 'Koridor Sungai Bogowonto, Sungai Jali, Sungai Wawar, dan Sungai Lereng di seluruh kecamatan.',
    rujukanPemanfaatan: 'Pasal 43, Perda No. 10/2021',
    ketentuanPemanfaatan: {
      diperbolehkan: ['Reboisasi bantaran sungai', 'Tanggul pengendali banjir dan bangunan intake air baku'],
      diperbolehkanBersyarat: ['Jalan inspeksi sungai dan jembatan'],
      dilarang: ['Mendirikan hunian di bantaran sungai', 'Pembuangan limbah cair atau sampah ke badan sungai']
    },
    intensitasBangunan: { kdbMax: 5, klbMax: 0.1, kdhMin: 95, gsbMin: 50 },
    color: '#0ea5e9',
    borderColor: '#0369a1',
    category: 'Kawasan Lindung'
  },
  DW: {
    kodeZona: 'DW',
    namaKawasan: 'Kawasan Sekitar Waduk / PSN Bendungan Bener',
    luasTotal: '± 355 Hektar',
    rujukanLuas: 'Pasal 21, Perda No. 10/2021',
    lokasi: 'Kecamatan Bener (Proyek Strategis Nasional Bendungan Bener) dan embung wilayah.',
    rujukanPemanfaatan: 'Pasal 43, Perda No. 10/2021',
    ketentuanPemanfaatan: {
      diperbolehkan: ['Konservasi sempadan waduk', 'RTH sabuk hijau tepian bendungan'],
      diperbolehkanBersyarat: ['Wisata tirta terbatas & fasilitas observasi hidrologi'],
      dilarang: ['Bangunan permanen dalam sempadan 50m dari muka air pasang tertinggi', 'Pencemaran badan air waduk']
    },
    intensitasBangunan: { kdbMax: 10, klbMax: 0.1, kdhMin: 90, gsbMin: 50 },
    color: '#60a5fa',
    borderColor: '#2563eb',
    category: 'Kawasan Lindung'
  },
  'LGE-4': {
    kodeZona: 'LGE-4',
    namaKawasan: 'Kawasan Imbuhan Air Tanah & Sempadan Mata Air',
    luasTotal: '59 Titik Mata Air & Karst Menoreh',
    rujukanLuas: 'Pasal 22–23, Perda No. 10/2021',
    lokasi: 'Perbukitan Menoreh (Kaligesing, Loano, Bagelen) dan 59 titik mata air tersebar di Purworejo.',
    rujukanPemanfaatan: 'Pasal 44, Perda No. 10/2021',
    ketentuanPemanfaatan: {
      diperbolehkan: ['Sumur resapan, penghijauan pohon penyerap air, dan konservasi karst'],
      dilarang: [
        'Pengeboran air tanah atau pembangunan dalam radius 200m sekitar mata air',
        'Penutupan lahan oleh lapisan kedap air'
      ]
    },
    intensitasBangunan: { kdbMax: 10, klbMax: 0.1, kdhMin: 90, gsbMin: 20 },
    color: '#fef08a',
    borderColor: '#ca8a04',
    category: 'Kawasan Lindung'
  },
  CB: {
    kodeZona: 'CB',
    namaKawasan: 'Kawasan Cagar Budaya Kabupaten Purworejo',
    luasTotal: '17 Titik Situs & Bangunan Cagar Budaya',
    rujukanLuas: 'Pasal 23, Perda No. 10/2021',
    lokasi: 'Kec. Purworejo, Kutoarjo, Loano, Bagelen, Kaligesing, Banyuurip.',
    rujukanPemanfaatan: 'Pasal 44, Perda No. 10/2021',
    ketentuanPemanfaatan: {
      diperbolehkan: ['Pelestarian cagar budaya, penelitian sejarah, dan wisata budaya'],
      dilarang: ['Merusak struktur peninggalan sejarah', 'Mendirikan bangunan yang mengganggu nilai visual situs']
    },
    intensitasBangunan: { kdbMax: 20, klbMax: 0.2, kdhMin: 80, gsbMin: 15 },
    color: '#b45309',
    borderColor: '#78350f',
    category: 'Kawasan Lindung'
  },
  KHP: {
    kodeZona: 'KHP',
    namaKawasan: 'Kawasan Hutan Produksi (HPT / HP)',
    luasTotal: '± 3.749 Hektar (HPT 2.863 Ha, HP 886 Ha)',
    rujukanLuas: 'Pasal 26, Perda No. 10/2021',
    lokasi: 'Kec. Bruno, Kemiri, Pituruh, Bener, Bagelen, Loano, Kaligesing.',
    rujukanPemanfaatan: 'Pasal 45, Perda No. 10/2021',
    ketentuanPemanfaatan: {
      diperbolehkan: ['Pemanfaatan hasil hutan kayu/non-kayu berizin & agroforestri'],
      diperbolehkanBersyarat: ['Perhutanan sosial dan wisata alam hutan'],
      dilarang: ['Penebangan liar (illegal logging) dan pembakaran lahan hutan']
    },
    intensitasBangunan: { kdbMax: 5, klbMax: 0.05, kdhMin: 95, gsbMin: 25 },
    color: '#4b9b37',
    borderColor: 'transparent',
    category: 'Kawasan Budi Daya'
  },
  'P-2': {
    kodeZona: 'P-2',
    namaKawasan: 'Kawasan Hortikultura',
    luasTotal: '± 12.900 Hektar',
    rujukanLuas: 'Pasal 28, Perda No. 10/2021',
    lokasi: 'Kec. Kaligesing, Kemiri, Bruno, Loano, Gebang, Pituruh, Bener.',
    rujukanPemanfaatan: 'Pasal 45, Perda No. 10/2021',
    ketentuanPemanfaatan: {
      diperbolehkan: ['Budidaya buah unggulan (durian, manggis, dukuh), sayuran, dan agrowisata hortikultura'],
      dilarang: ['Pembukaan lahan di lereng curam tanpa terasering', 'Pencemaran sumber air baku']
    },
    intensitasBangunan: { kdbMax: 40, klbMax: 0.6, kdhMin: 60, gsbMin: 10 },
    color: '#e6ff4b',
    borderColor: 'transparent',
    category: 'Kawasan Budi Daya'
  },
  KR: {
    kodeZona: 'KR',
    namaKawasan: 'Kawasan Perkebunan Rakyat',
    luasTotal: '± 25.002 Hektar',
    rujukanLuas: 'Pasal 28, Perda No. 10/2021',
    lokasi: 'Kec. Bruno, Kemiri, Kaligesing, Bener, Loano, Gebang, Pituruh, Bagelen.',
    rujukanPemanfaatan: 'Pasal 45, Perda No. 10/2021',
    ketentuanPemanfaatan: {
      diperbolehkan: ['Budidaya kelapa, cengkeh, kopi, kakao & agroforestri perkebunan rakyat'],
      dilarang: ['Pembukaan lahan di lereng curam tanpa terasering', 'Pencemaran sumber air baku']
    },
    intensitasBangunan: { kdbMax: 40, klbMax: 0.6, kdhMin: 60, gsbMin: 10 },
    color: '#9bdc9b',
    borderColor: 'transparent',
    category: 'Kawasan Budi Daya'
  },
  'P-3': {
    kodeZona: 'P-3',
    namaKawasan: 'Kawasan Perkebunan & Hortikultura',
    luasTotal: '± 37.902 Hektar (Perkebunan 25.002 Ha, Hortikultura 12.900 Ha)',
    rujukanLuas: 'Pasal 28, Perda No. 10/2021',
    lokasi: 'Kec. Bruno, Kemiri, Kaligesing, Bener, Loano, Gebang, Pituruh, Bagelen.',
    rujukanPemanfaatan: 'Pasal 45, Perda No. 10/2021',
    ketentuanPemanfaatan: {
      diperbolehkan: ['Budidaya kelapa, cengkeh, kopi, kakao, durian, manggis & agroforestri'],
      dilarang: ['Pembukaan lahan di lereng curam tanpa terasering', 'Pencemaran sumber air baku']
    },
    intensitasBangunan: { kdbMax: 40, klbMax: 0.6, kdhMin: 60, gsbMin: 10 },
    color: '#9bdc9b',
    borderColor: 'transparent',
    category: 'Kawasan Budi Daya'
  },
  'P-4': {
    kodeZona: 'P-4',
    namaKawasan: 'Kawasan Peternakan',
    luasTotal: 'Sentra Kambing PE Kaligesing & Ternak Rakyat',
    rujukanLuas: 'Pasal 28, Perda No. 10/2021',
    lokasi: 'Kec. Kaligesing, Kemiri, Bruno, Loano, Bener.',
    rujukanPemanfaatan: 'Pasal 45, Perda No. 10/2021',
    ketentuanPemanfaatan: {
      diperbolehkan: ['Budidaya kambing Peranakan Etawa (PE), sapi potong, dan biogas limbah ternak'],
      dilarang: ['Pembuangan limbah ternak langsung ke badan sungai tanpa pengolahan']
    },
    intensitasBangunan: { kdbMax: 40, klbMax: 0.6, kdhMin: 60, gsbMin: 15 },
    color: '#78350f',
    borderColor: '#451a03',
    category: 'Kawasan Budi Daya'
  },
  'IK-2': {
    kodeZona: 'IK-2',
    namaKawasan: 'Kawasan Perikanan Tangkap & Budidaya',
    luasTotal: '± 332 Hektar',
    rujukanLuas: 'Pasal 29–30, Perda No. 10/2021',
    lokasi: 'Pesisir Grabag–Ngombol–Purwodadi (PPI Kertojayan, TPI Pagak, Keburuhan, Jatimalang) serta Gebang & Loano.',
    rujukanPemanfaatan: 'Pasal 45, Perda No. 10/2021',
    ketentuanPemanfaatan: {
      diperbolehkan: ['Tambak perikanan ramah lingkungan, TPI/PPI, dan balai benih ikan'],
      dilarang: ['Penggunaan bahan kimia terlarang dan perusakan sempadan pantai']
    },
    intensitasBangunan: { kdbMax: 30, klbMax: 0.3, kdhMin: 70, gsbMin: 15 },
    color: '#82b9d2',
    borderColor: 'transparent',
    category: 'Kawasan Budi Daya'
  },
  PTL: {
    kodeZona: 'PTL',
    namaKawasan: 'Kawasan Infrastruktur Ketenagalistrikan',
    luasTotal: 'Gardu Induk & Koridor SUTT/SUTET',
    rujukanLuas: 'Pasal 16, Perda No. 10/2021',
    lokasi: 'Gardu Induk Purworejo/Kutoarjo dan jalur transmisi SUTT 150 kV serta SUTET 500 kV.',
    rujukanPemanfaatan: 'Pasal 45, Perda No. 10/2021',
    ketentuanPemanfaatan: {
      diperbolehkan: ['Fasilitas gardu induk dan koridor transmisi SUTT/SUTET'],
      dilarang: ['Mendirikan hunian di ruang bebas (ROW) jaringan transmisi tegangan tinggi']
    },
    intensitasBangunan: { kdbMax: 50, klbMax: 1.0, kdhMin: 30, gsbMin: 20 },
    color: '#eab308',
    borderColor: '#ca8a04',
    category: 'Kawasan Budi Daya'
  },
  KPI: {
    kodeZona: 'KPI',
    namaKawasan: 'Kawasan Peruntukan Industri (KPI)',
    luasTotal: '± 1.250 Hektar',
    rujukanLuas: 'Pasal 32, Perda No. 10/2021',
    lokasi: 'Grabag (498 Ha), Ngombol (294 Ha), Bayan (150 Ha), Purwodadi (130 Ha), Gebang (66 Ha), Bener (62 Ha), Kemiri (42 Ha), Loano (7 Ha).',
    rujukanPemanfaatan: 'Pasal 46, Perda No. 10/2021',
    ketentuanPemanfaatan: {
      diperbolehkan: ['Industri pengolahan agro, perikanan, manufaktur ramah lingkungan, dan pergudangan'],
      wajib: ['Penyediaan IPAL terpadu dan sabuk hijau penyangga (KDB Maks 70%, KLB Maks 2,5, KDH Min 30%)'],
      dilarang: ['Industri polutif tanpa dokumen lingkungan dan pengelolaan limbah B3']
    },
    intensitasBangunan: { kdbMax: 70, klbMax: 2.5, kdhMin: 30, gsbMin: 15 },
    color: '#690000',
    borderColor: 'transparent',
    category: 'Kawasan Budi Daya'
  },
  W: {
    kodeZona: 'W',
    namaKawasan: 'Kawasan Pariwisata & KSK Borobudur (BOB)',
    luasTotal: '± 343 Hektar (40 Desa Wisata & Outline BOB 52 Ha)',
    rujukanLuas: 'Pasal 34, Perda No. 10/2021',
    lokasi: 'Kaligesing, Loano, Bener (BOB), Pesisir Jatimalang–Ketawang, serta destinasi sejarah Purworejo.',
    rujukanPemanfaatan: 'Pasal 46, Perda No. 10/2021',
    ketentuanPemanfaatan: {
      diperbolehkan: ['Daya tarik wisata alam/budaya/buatan, akomodasi wisata, dan sentra UMKM'],
      intensitas: 'Dataran tinggi: KDB Maks 20%, KLB 0,2, KDH Min 80%. Dataran rendah: KDB Maks 70%, KLB 2,5, KDH Min 30%.',
      dilarang: ['Pembangunan yang merusak stabilitas lereng, cagar budaya, dan sempadan pantai']
    },
    intensitasBangunan: { kdbMax: 40, klbMax: 1.0, kdhMin: 60, gsbMin: 15 },
    color: '#ffa5ff',
    borderColor: 'transparent',
    category: 'Kawasan Budi Daya'
  },
  PD: {
    kodeZona: 'PD',
    namaKawasan: 'Kawasan Permukiman Perdesaan',
    luasTotal: '± 18.863 Hektar',
    rujukanLuas: 'Pasal 33, Perda No. 10/2021',
    lokasi: 'Tersebar di 469 desa pada 16 kecamatan Kabupaten Purworejo.',
    rujukanPemanfaatan: 'Pasal 46, Perda No. 10/2021',
    ketentuanPemanfaatan: {
      diperbolehkan: ['Hunian perdesaan, fasilitas sosial/kesehatan/pendidikan desa, dan UMKM'],
      intensitas: 'KDB Maks 65%, KLB Maks 2,5, KDH Min 35%.',
      dilarang: ['Alih fungsi lahan KP2B tanpa izin dan pencemaran mata air warga']
    },
    intensitasBangunan: { kdbMax: 65, klbMax: 2.5, kdhMin: 35, gsbMin: 5 },
    color: '#eb9b3c',
    borderColor: 'transparent',
    category: 'Kawasan Budi Daya'
  },
  HK: {
    kodeZona: 'HK',
    namaKawasan: 'Kawasan Pertahanan dan Keamanan',
    luasTotal: '± 94 Hektar',
    rujukanLuas: 'Pasal 35, Perda No. 10/2021',
    lokasi: 'Yonif Mekanis Raider 412/BES (Purworejo), Makodim 0708, Polres, Pos AL Ngombol, & lapangan tembak.',
    rujukanPemanfaatan: 'Pasal 46, Perda No. 10/2021',
    ketentuanPemanfaatan: {
      diperbolehkan: ['Instalasi pertahanan TNI AD, TNI AL, dan fasilitas keamanan Polri'],
      dilarang: ['Aktivitas sipil tanpa izin di kawasan steril pertahanan negara']
    },
    intensitasBangunan: { kdbMax: 40, klbMax: 1.0, kdhMin: 40, gsbMin: 20 },
    color: '#9b00ff',
    borderColor: 'transparent',
    category: 'Kawasan Budi Daya'
  }
};

export const getAturanZonasi = (rawCodeOrFeature: any): AturanZonasiItem => {
  let code = '';
  let fallbackName = '';
  if (typeof rawCodeOrFeature === 'string') {
    code = rawCodeOrFeature.trim().toUpperCase();
  } else if (rawCodeOrFeature && typeof rawCodeOrFeature === 'object') {
    const props = rawCodeOrFeature.properties || rawCodeOrFeature;
    const extracted =
      props.kode_zona ??
      props.KODE_ZONA ??
      props.kode ??
      props.KODE ??
      props.zona ??
      props.ZONA ??
      props.NAMOBJ ??
      '';
    code = String(extracted ?? '').trim().toUpperCase();
    fallbackName = String(props.NAMOBJ ?? '').trim().toUpperCase();
  }

  const lookup = (candidate: string): AturanZonasiItem | null => {
    if (!candidate) return null;
    if (aturanZonasi[candidate]) return aturanZonasi[candidate];
    if (candidate === 'BA' || candidate.includes('BADAN AIR')) return aturanZonasi['BA'];
    if (candidate === 'EM' || candidate.includes('MANGROVE')) return aturanZonasi['EM'];
    if (candidate === 'SPS' || candidate.includes('SUAKA PESISIR')) return aturanZonasi['SPS'];
    if (candidate.includes('SP') || candidate.includes('PANTAI') || candidate.includes('PESISIR')) return aturanZonasi['SP'];
    if (candidate === 'HL' || candidate.includes('HUTAN LINDUNG')) return aturanZonasi['HL'];
    if (candidate === 'PK' || candidate.includes('PERMUKIMAN PERKOTAAN')) return aturanZonasi['PK'];
    if (candidate === 'P-1' || candidate === 'P1' || candidate.includes('KP2B') || candidate.includes('LP2B') || candidate.includes('TANAMAN PANGAN') || candidate.includes('SAWAH')) return aturanZonasi['P-1'];
    if (candidate === 'MBT' || candidate === 'MN' || candidate.includes('TAMBANG') || candidate.includes('MINERAL') || candidate.includes('BATUAN')) return aturanZonasi['MN'];
    if (candidate === 'SS' || candidate.includes('SUNGAI')) return aturanZonasi['SS'];
    if (candidate === 'DW' || candidate.includes('DANAU') || candidate.includes('WADUK') || candidate.includes('BENDUNGAN')) return aturanZonasi['DW'];
    if (candidate.includes('LGE') || candidate.includes('AIR TANAH') || candidate.includes('RESAPAN') || candidate.includes('MATA AIR') || candidate.includes('KARST')) return aturanZonasi['LGE-4'];
    if (candidate === 'CB' || candidate.includes('CAGAR')) return aturanZonasi['CB'];
    if (candidate === 'KHP' || candidate === 'HP' || candidate === 'HPT' || candidate.startsWith('HPT/') || candidate.includes('HUTAN PRODUKSI')) return aturanZonasi['KHP'];
    if (candidate === 'P-2' || candidate.includes('HORTIKULTURA')) return aturanZonasi['P-2'];
    if (candidate === 'KR' || candidate.includes('PERKEBUNAN')) return aturanZonasi['KR'];
    if (candidate === 'P-3') return aturanZonasi['P-3'];
    if (candidate === 'P-4' || candidate.includes('PETERNAKAN')) return aturanZonasi['P-4'];
    if (candidate.startsWith('IK') || candidate.includes('PERIKANAN')) return aturanZonasi['IK-2'];
    if (candidate === 'PTL' || candidate.includes('LISTRIK')) return aturanZonasi['PTL'];
    if (candidate === 'KPI' || candidate.includes('INDUSTRI')) return aturanZonasi['KPI'];
    if (candidate === 'W' || candidate.includes('PARIWISATA') || candidate.includes('WISATA')) return aturanZonasi['W'];
    if (candidate === 'PD' || candidate.includes('PERDESAAN')) return aturanZonasi['PD'];
    if (candidate === 'HK' || candidate.includes('HANKAM') || candidate.includes('PERTAHANAN')) return aturanZonasi['HK'];
    return null;
  };

  return lookup(code) || lookup(fallbackName) || aturanZonasi['PK'];
};

export const classifyPolaRuangFeature = (feature: any): PolaRuangClassifiedResult => {
  const p = feature?.properties || {};
  const n = String(p.NAMOBJ ?? '').toLowerCase();
  const j = String(p.JNSSPR ?? '').toLowerCase();
  const o1 = String(p.ORDE01 ?? '').toLowerCase();
  const kz = String(p.kode_zona ?? p.KODE_ZONA ?? '').trim().toLowerCase();

  if (kz === 'ba' || n.includes('badan air')) {
    return {
      code: 'BA',
      name: 'Badan Air',
      category: 'lindung',
      color: '#97dbf2',
      borderColor: 'transparent',
      colorLabel: 'Biru Cerah (QGIS R:151 G:219 B:242)',
      description: 'Badan air sungai, waduk, dan jaringan perairan darat Kabupaten Purworejo.'
    };
  }

  if (kz === 'hl' || n.includes('hutan lindung') || n.includes('lindung setempat') || (o1.includes('lindung') && n.includes('hutan') && !n.includes('produksi'))) {
    return {
      code: 'HL',
      name: 'Kawasan Lindung & Konservasi Ekologis',
      category: 'lindung',
      color: '#166534',
      borderColor: '#14532d',
      colorLabel: 'Hijau Tua',
      description: 'Perlindungan kawasan resapan air, lereng curam Perbukitan Menoreh & Pegunungan Serayu Selatan.'
    };
  }

  if (kz === 'em' || n.includes('mangrove')) {
    return {
      code: 'EM',
      name: 'Kawasan Ekosistem Mangrove',
      category: 'lindung',
      color: '#2d966e',
      borderColor: 'transparent',
      colorLabel: 'Hijau Mangrove (QGIS R:45 G:150 B:110)',
      description: 'Kawasan perlindungan ekosistem mangrove pesisir selatan Purworejo (±92 Ha).'
    };
  }

  if (kz === 'sps' || n.includes('suaka pesisir')) {
    return {
      code: 'SPS',
      name: 'Suaka Pesisir',
      category: 'lindung',
      color: '#46b4be',
      borderColor: 'transparent',
      colorLabel: 'Biru Tosca (QGIS R:70 G:180 B:190)',
      description: 'Kawasan suaka pesisir selatan Kabupaten Purworejo (±827 Ha).'
    };
  }

  if (kz === 'sp' || n.includes('sempadan pantai') || n.includes('pantai')) {
    return {
      code: 'SP',
      name: 'Sempadan Pantai & Pesisir',
      category: 'lindung',
      color: '#46b4be',
      borderColor: 'transparent',
      colorLabel: 'Biru Tosca (Pesisir)',
      description: 'Sempadan garis pantai selatan Kabupaten Purworejo.'
    };
  }

  if (kz === 'ss' || n.includes('sempadan sungai') || n === 'sungai') {
    return {
      code: 'SS',
      name: 'Sempadan Sungai',
      category: 'lindung',
      color: '#0ea5e9',
      borderColor: '#0369a1',
      colorLabel: 'Biru Muda di sepanjang sungai',
      description: 'Sempadan koridor sungai DAS Bogowonto, Jali, Cokroyasan, dan Wawar.'
    };
  }

  if (kz === 'dw' || n.includes('danau') || n.includes('waduk') || n.includes('bendungan')) {
    return {
      code: 'DW',
      name: 'Kawasan Sekitar Waduk / Bendungan',
      category: 'lindung',
      color: '#60a5fa',
      borderColor: '#2563eb',
      colorLabel: 'Biru Muda',
      description: 'Kawasan perlindungan sempadan PSN Bendungan Bener dan badan air waduk.'
    };
  }

  if (kz === 'lge-4' || n.includes('cagar alam geologi') || n.includes('geologi') || n.includes('karst') || n.includes('resapan air') || n.includes('mata air') || n.includes('imbuhan')) {
    return {
      code: 'LGE-4',
      name: 'Cagar Alam Geologi & Sekitar Mata Air',
      category: 'lindung',
      color: '#fef08a',
      borderColor: '#ca8a04',
      dashArray: '4, 2',
      colorLabel: 'Kuning Pucat (Pola Tertentu)',
      description: 'Perlindungan 59 mata air, bentang alam karst Kaligesing, dan kawasan imbuhan air tanah.'
    };
  }

  if (kz === 'cb' || n.includes('cagar budaya') || n.includes('situs')) {
    return {
      code: 'CB',
      name: 'Cagar Budaya',
      category: 'lindung',
      color: '#b45309',
      borderColor: '#78350f',
      icon: '🏛️',
      colorLabel: 'Simbol Khusus (Titik/Ikon Cagar Budaya)',
      description: 'Kawasan dan 17 situs cagar budaya Kabupaten Purworejo.'
    };
  }

  if (kz === 'hpt' || kz.startsWith('hpt/') || n.includes('hutan produksi terbatas')) {
    return {
      code: 'KHP',
      subCode: 'HPT',
      name: 'Kawasan Hutan Produksi Terbatas',
      category: 'budidaya',
      color: '#4b9b37',
      borderColor: 'transparent',
      colorLabel: 'Hijau Hutan Gelap (QGIS R:75 G:155 B:55)',
      description: 'Kawasan Hutan Produksi Terbatas (±2.863 Ha).'
    };
  }
  if (kz === 'hp' || kz === 'khp' || n.includes('hutan produksi')) {
    return {
      code: 'KHP',
      subCode: 'HP',
      name: 'Kawasan Hutan Produksi Tetap',
      category: 'budidaya',
      color: '#69b437',
      borderColor: 'transparent',
      colorLabel: 'Hijau Hutan Terang (QGIS R:105 G:180 B:55)',
      description: 'Kawasan Hutan Produksi Tetap (±886 Ha).'
    };
  }

  if (kz === 'p-1' || n.includes('tanaman pangan') || n.includes('lahan pangan') || n.includes('sawah') || n.includes('kp2b') || n.includes('lp2b')) {
    return {
      code: 'P-1',
      name: 'Kawasan Tanaman Pangan',
      category: 'budidaya',
      color: '#c8f546',
      borderColor: 'transparent',
      colorLabel: 'Hijau Limau Terang (QGIS R:200 G:245 B:70)',
      description: 'Kawasan Pertanian Pangan Berkelanjutan (KP2B ±29.273 Ha).'
    };
  }

  if (kz === 'p-2' || n.includes('hortikultura')) {
    return {
      code: 'P-2',
      name: 'Kawasan Hortikultura',
      category: 'budidaya',
      color: '#e6ff4b',
      borderColor: 'transparent',
      colorLabel: 'Kuning Limau Cerah (QGIS R:230 G:255 B:75)',
      description: 'Kawasan hortikultura unggulan daerah (±12.900 Ha).'
    };
  }

  if (kz === 'kr' || n.includes('perkebunan')) {
    return {
      code: 'KR',
      name: 'Kawasan Perkebunan Rakyat',
      category: 'budidaya',
      color: '#9bdc9b',
      borderColor: 'transparent',
      colorLabel: 'Hijau Pastel (QGIS R:155 G:220 B:155)',
      description: 'Kawasan perkebunan rakyat Kabupaten Purworejo (±25.002 Ha).'
    };
  }

  if (kz === 'p-3') {
    return {
      code: 'P-3',
      name: 'Kawasan Perkebunan',
      category: 'budidaya',
      color: '#9bdc9b',
      borderColor: 'transparent',
      colorLabel: 'Hijau Pastel',
      description: 'Kawasan perkebunan Kabupaten Purworejo.'
    };
  }

  if (kz === 'p-4' || n.includes('peternakan')) {
    return {
      code: 'P-4',
      name: 'Kawasan Peternakan',
      category: 'budidaya',
      color: '#78350f',
      borderColor: '#451a03',
      colorLabel: 'Cokelat',
      description: 'Sentra peternakan Kambing PE Kaligesing & ternak produktif (±405 Ha).'
    };
  }

  if (kz === 'ik-2' || n.includes('perikanan') || n.includes('ikan')) {
    return {
      code: 'IK-2',
      name: 'Kawasan Perikanan Budi Daya',
      category: 'budidaya',
      color: '#82b9d2',
      borderColor: 'transparent',
      colorLabel: 'Biru Baja Muda (QGIS R:130 G:185 B:210)',
      description: 'Kawasan perikanan tangkap & budidaya tambak pesisir (±1.137 Ha).'
    };
  }

  if (kz === 'mbt' || kz === 'mn' || n.includes('pertambangan') || n.includes('mineral') || n.includes('batuan')) {
    return {
      code: 'MN',
      subCode: 'MBT',
      name: 'Kawasan Peruntukan Pertambangan Batuan',
      category: 'budidaya',
      color: '#5f7391',
      borderColor: 'transparent',
      colorLabel: 'Abu-abu Kebiruan (QGIS R:95 G:115 B:145)',
      description: 'Wilayah peruntukan pertambangan batuan berizin (±96 Ha di Kec. Bagelen).'
    };
  }

  if (kz === 'ptl' || n.includes('pembangkit') || n.includes('listrik') || n.includes('plta') || n.includes('pltm')) {
    return {
      code: 'PTL',
      name: 'Kawasan Pembangkit Tenaga Listrik',
      category: 'budidaya',
      color: '#eab308',
      borderColor: '#ca8a04',
      icon: '⚡',
      colorLabel: 'Simbol Khusus (Ikon Listrik ⚡)',
      description: 'Infrastruktur Gardu Induk 150 kV dan jaringan kelistrikan.'
    };
  }

  if (kz === 'kpi' || n.includes('industri')) {
    return {
      code: 'KPI',
      name: 'Kawasan Peruntukan Industri',
      category: 'budidaya',
      color: '#690000',
      borderColor: 'transparent',
      colorLabel: 'Merah Marun Gelap (QGIS R:105 G:0 B:0)',
      description: 'Kawasan Peruntukan Industri (±1.250 Ha) koridor selatan Purworejo.'
    };
  }

  if (kz === 'w' || n.includes('wisata') || n.includes('pariwisata')) {
    return {
      code: 'W',
      name: 'Kawasan Pariwisata',
      category: 'budidaya',
      color: '#ffa5ff',
      borderColor: 'transparent',
      colorLabel: 'Merah Muda Magenta (QGIS R:255 G:165 B:255)',
      description: 'Kawasan pariwisata strategis BOB Menoreh, Goa Seplawan, & pesisir selatan.'
    };
  }

  if (kz === 'pk' || n.includes('permukiman perkotaan') || n.includes('perkotaan')) {
    return {
      code: 'PK',
      name: 'Kawasan Permukiman Perkotaan',
      category: 'budidaya',
      color: '#f59b1e',
      borderColor: 'transparent',
      colorLabel: 'Oranye Cerah (QGIS R:245 G:155 B:30)',
      description: 'Kawasan permukiman perkotaan PKL Purworejo, PKL Kutoarjo, dan Border City YIA.'
    };
  }

  if (kz === 'pd' || n.includes('permukiman perdesaan') || n.includes('perdesaan')) {
    return {
      code: 'PD',
      name: 'Kawasan Permukiman Perdesaan',
      category: 'budidaya',
      color: '#eb9b3c',
      borderColor: 'transparent',
      colorLabel: 'Oranye Hangat (QGIS R:235 G:155 B:60)',
      description: 'Kawasan permukiman perdesaan Kabupaten Purworejo (±18.863 Ha).'
    };
  }

  if (kz === 'hk' || n.includes('pertahanan') || n.includes('keamanan') || n.includes('hankam') || n.includes('militer')) {
    return {
      code: 'HK',
      name: 'Kawasan Pertahanan dan Keamanan',
      category: 'budidaya',
      color: '#9b00ff',
      borderColor: 'transparent',
      colorLabel: 'Ungu Terang (QGIS R:155 G:0 B:255)',
      description: 'Kawasan pertahanan dan keamanan TNI/Polri Kabupaten Purworejo (±71 Ha).'
    };
  }

  const isLindungFallback = j === '1' || j.includes('lindung');
  return {
    code: isLindungFallback ? 'HL' : 'PD',
    name: p.NAMOBJ || 'Pola Ruang Lainnya',
    category: isLindungFallback ? 'lindung' : 'budidaya',
    color: '#d0f2b8',
    borderColor: '#6e6e6e',
    colorLabel: 'Hijau Pucat Lainnya (QGIS R:208 G:242 B:184)',
    description: typeof p.JNSSPR === 'string' ? p.JNSSPR : 'Kawasan peruntukan pola ruang RTRW.'
  };
};

export const normalizeKecamatanName = (name: string): string =>
  name
    .toLowerCase()
    .replace(/^kecamatan\s+|^kec\.?\s+/i, '')
    .replace(/[^a-z0-9]/g, '');

export const getKecamatanColor = (adm3_name: string): string => {
  const norm = normalizeKecamatanName(adm3_name);
  if (norm === 'purworejo') return '#FFB6C1';
  if (norm === 'kutoarjo') return '#FA8072';
  if (norm === 'banyuurip') return '#D4E157';
  if (norm === 'bayan') return '#AFEEEE';
  if (norm === 'grabag') return '#F5DEB3';
  if (norm === 'ngombol') return '#FFFACD';
  if (norm === 'purwodadi') return '#FFDAB9';
  if (norm === 'bagelen') return '#87CEEB';
  if (norm === 'kaligesing') return '#6B8E23';
  if (norm === 'butuh') return '#FFFF99';
  if (norm === 'pituruh') return '#C1FFC1';
  if (norm === 'kemiri') return '#98FB98';
  if (norm === 'bruno') return '#8FBC8F';
  if (norm === 'gebang') return '#B4CDA0';
  if (norm === 'loano') return '#FFA07A';
  if (norm === 'bener') return '#E6E6FA';
  return '#B4CDA0';
};

export const getPolaRuangColor = (adm3_name: string): { color: string; label: string } => {
  const norm = normalizeKecamatanName(adm3_name);
  if (norm === 'kaligesing' || norm === 'bruno' || norm === 'bener') {
    return { color: '#4b9b37', label: 'HPT/HP & W (Hutan Produksi, Resapan Menoreh & Bendungan Bener)' };
  }
  if (norm === 'grabag' || norm === 'ngombol' || norm === 'purwodadi') {
    return { color: '#690000', label: 'KPI & SPS (KSK Industri Selatan & Suaka Pesisir)' };
  }
  if (norm === 'purworejo' || norm === 'kutoarjo' || norm === 'bayan') {
    return { color: '#f59b1e', label: 'PK (Permukiman Perkotaan PKL)' };
  }
  return { color: '#c8f546', label: 'P-1 (Kawasan Tanaman Pangan KP2B)' };
};

export const getStrukturRuangColor = (adm3_name: string): { color: string; label: string } => {
  const norm = normalizeKecamatanName(adm3_name);
  if (norm === 'purworejo' || norm === 'kutoarjo') {
    return { color: '#4f46e5', label: 'Pusat Kegiatan Lokal (PKL)' };
  }
  if (norm === 'purwodadi' || norm === 'grabag' || norm === 'kemiri' || norm === 'pituruh' || norm === 'bruno' || norm === 'bener') {
    return { color: '#7c3aed', label: 'Pusat Pelayanan Kawasan (PPK)' };
  }
  return { color: '#475569', label: 'Pusat Pelayanan Lingkungan (PPL)' };
};

export const findMatchingKecamatanPreset = (
  adm3_name: string,
  list: KecamatanBoneBolango[] = KECAMATAN_BONE_BOLANGO
): KecamatanBoneBolango => {
  const cleanName = normalizeKecamatanName(adm3_name);
  const exact = list.find((k) => normalizeKecamatanName(k.name) === cleanName);
  if (exact) return exact;
  const partial = list.find((k) => {
    const kClean = normalizeKecamatanName(k.name);
    return cleanName.includes(kClean) || kClean.includes(cleanName);
  });
  return partial || list[0];
};

export interface ExtractedAdminFeatureProps {
  admName: string;
  areaKm2: number | undefined;
  areaLabel: string;
  pcode: string;
}

export const extractAdminFeatureProps = (
  rawProps: Record<string, any> | undefined,
  fallbackPreset?: KecamatanBoneBolango
): ExtractedAdminFeatureProps => {
  const props = rawProps || {};
  const admName = String(
    props.adm3_name ||
      props.WADMKC ||
      props.KECAMATAN ||
      props.NAMOBJ ||
      fallbackPreset?.name ||
      'Purworejo'
  );

  let areaKm2: number | undefined;
  if (typeof props.area_sqkm === 'number' || (props.area_sqkm && !Number.isNaN(Number(props.area_sqkm)))) {
    areaKm2 = Number(Number(props.area_sqkm).toFixed(2));
  } else if (typeof props.LUASWH === 'number' || (props.LUASWH && !Number.isNaN(Number(props.LUASWH)))) {
    areaKm2 = Number(Number(props.LUASWH).toFixed(2));
  } else if (typeof props.Shape_Area === 'number' || (props.Shape_Area && !Number.isNaN(Number(props.Shape_Area)))) {
    areaKm2 = Number((Number(props.Shape_Area) / 1_000_000).toFixed(2));
  } else if (fallbackPreset?.areaKm2) {
    areaKm2 = fallbackPreset.areaKm2;
  }

  const areaLabel = areaKm2 !== undefined ? `${areaKm2.toFixed(2)} km²` : '';

  const rawCode =
    props.adm3_pcode ??
    props.KDPBPS ??
    props.OBJECTID ??
    props.OBJECTID_1 ??
    fallbackPreset?.id ??
    '';

  return {
    admName,
    areaKm2,
    areaLabel,
    pcode: rawCode !== '' && rawCode !== undefined && rawCode !== null ? String(rawCode) : '-'
  };
};

export const toDMS = (dec: number, isLat: boolean): string => {
  const dir = isLat ? (dec >= 0 ? 'N' : 'S') : dec >= 0 ? 'E' : 'W';
  const abs = Math.abs(dec);
  const deg = Math.floor(abs);
  const minDec = (abs - deg) * 60;
  const min = Math.floor(minDec);
  const sec = Math.round((minDec - min) * 60);
  return `${deg}°${min}'${sec}"${dir}`;
};

export interface KkprFeasibilityParams {
  zone: SpatialZone;
  selectedActivity: string;
  landAreaM2: number;
  footprintM2: number;
  totalFloorAreaM2: number;
  greenSpaceM2: number;
  frontSetbackM: number;
  recommendationCode?: string;
}

export const calculateKkprFeasibility = ({
  zone,
  selectedActivity,
  landAreaM2,
  footprintM2,
  totalFloorAreaM2,
  greenSpaceM2,
  frontSetbackM,
  recommendationCode
}: KkprFeasibilityParams): KKPRCalculationResult => {
  const safeLandArea = landAreaM2 > 0 ? landAreaM2 : 1;
  const kdbAchieved = Number(((footprintM2 / safeLandArea) * 100).toFixed(1));
  const klbAchieved = Number((totalFloorAreaM2 / safeLandArea).toFixed(2));
  const kdhAchieved = Number(((greenSpaceM2 / safeLandArea) * 100).toFixed(1));

  const isKdbValid = kdbAchieved <= zone.kdbMax;
  const isKlbValid = klbAchieved <= zone.klbMax;
  const isKdhValid = kdhAchieved >= zone.kdhMin;
  const isGsbValid = frontSetbackM >= zone.gsbMin;

  const actLower = selectedActivity.toLowerCase();
  const isProhibited = zone.prohibitedUses.some(
    (p) => actLower.includes(p.toLowerCase()) || p.toLowerCase().includes(actLower)
  );
  const isConditional = zone.conditionalUses.some(
    (c) => actLower.includes(c.toLowerCase()) || c.toLowerCase().includes(actLower)
  );

  let status: 'SESUAI' | 'BERSYARAT' | 'TIDAK_SESUAI' = 'SESUAI';
  const notes: string[] = [];
  const requiredStudies: string[] = [];

  if (isProhibited || !isKdbValid || !isKlbValid) {
    status = 'TIDAK_SESUAI';
    if (!isKdbValid) {
      notes.push(
        `Luas tapak bangunan melebihi KDB maksimum (${kdbAchieved}% > ${zone.kdbMax}%). Kurangi luas lantai dasar.`
      );
    }
    if (!isKlbValid) {
      notes.push(
        `Koefisien Lantai Bangunan melebihi batas (${klbAchieved} > ${zone.klbMax}). Kurangi total lantai.`
      );
    }
    if (isProhibited) {
      notes.push(`Kegiatan '${selectedActivity}' dilarang pada peruntukan ${zone.name}.`);
    }
  } else if (isConditional || !isKdhValid || !isGsbValid) {
    status = 'BERSYARAT';
    if (!isKdhValid) {
      notes.push(
        `Area hijau berpori kurang dari batas minimum (${kdhAchieved}% < ${zone.kdhMin}%). Tambahkan area taman resapan.`
      );
    }
    if (!isGsbValid) {
      notes.push(`Jarak sempadan depan kurang dari standar (${frontSetbackM}m < ${zone.gsbMin}m).`);
    }
    if (isConditional) {
      notes.push(
        `Kegiatan masuk kategori bersyarat (B). Wajib melampirkan persetujuan lingkungan atau kajian teknis khusus.`
      );
    }
    requiredStudies.push('Kajian Pengelolaan Air Larian (Zero Run-Off)', 'Analisis Bangunan Hijau (BGH)');
  } else {
    status = 'SESUAI';
    notes.push('Seluruh indikator intensitas dan pola pemanfaatan ruang memenuhi standar RTRW Purworejo.');
    requiredStudies.push('Dokumen Standar SPPL / UKL-UPL', 'Pengajuan Persetujuan Bangunan Gedung (PBG)');
  }

  return {
    isFeasible: status !== 'TIDAK_SESUAI',
    status,
    kdbAchieved,
    kdbStatus: isKdbValid,
    klbAchieved,
    klbStatus: isKlbValid,
    kdhAchieved,
    kdhStatus: isKdhValid,
    gsbStatus: isGsbValid,
    notes,
    requiredStudies,
    recommendationCode: recommendationCode || `KKPR-REC-${zone.code}-2026`
  };
};
