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
    color: '#38bdf8',
    borderColor: '#0284c7',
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
    color: '#e11d48',
    borderColor: '#be123c',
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
    color: '#facc15',
    borderColor: '#ca8a04',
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
    color: '#57534e',
    borderColor: '#292524',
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
    color: '#86efac',
    borderColor: '#22c55e',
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
    color: '#ea580c',
    borderColor: '#c2410c',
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
    color: '#06b6d4',
    borderColor: '#0891b2',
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
    color: '#c084fc',
    borderColor: '#9333ea',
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
    color: '#f59e0b',
    borderColor: '#d97706',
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
    color: '#fef08a',
    borderColor: '#eab308',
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
    color: '#65a30d',
    borderColor: '#3f6212',
    category: 'Kawasan Budi Daya'
  }
};

export const getAturanZonasi = (rawCodeOrFeature: any): AturanZonasiItem => {
  let code = '';
  if (typeof rawCodeOrFeature === 'string') {
    code = rawCodeOrFeature.trim().toUpperCase();
  } else if (rawCodeOrFeature && typeof rawCodeOrFeature === 'object') {
    const props = rawCodeOrFeature.properties || rawCodeOrFeature;
    const extracted =
      props.kode_zona ||
      props.KODE_ZONA ||
      props.kode ||
      props.KODE ||
      props.zona ||
      props.ZONA ||
      props.JNSSPR ||
      props.NAMOBJ ||
      '';
    if (typeof extracted === 'string') {
      code = extracted.trim().toUpperCase();
    }
  }

  if (aturanZonasi[code]) {
    return aturanZonasi[code];
  }

  if (code.includes('SP') || code.includes('PANTAI') || code.includes('PESISIR') || code.includes('MANGROVE')) return aturanZonasi['SP'];
  if (code.includes('HL') || code.includes('HUTAN LINDUNG')) return aturanZonasi['HL'];
  if (code === 'PK' || code.includes('PERMUKIMAN PERKOTAAN')) return aturanZonasi['PK'];
  if (code === 'P-1' || code === 'P1' || code.includes('KP2B') || code.includes('LP2B') || code.includes('TANAMAN PANGAN') || code.includes('SAWAH')) return aturanZonasi['P-1'];
  if (code.includes('MN') || code.includes('TAMBANG') || code.includes('MINERAL') || code.includes('BATUAN')) return aturanZonasi['MN'];
  if (code.includes('SS') || code.includes('SUNGAI')) return aturanZonasi['SS'];
  if (code.includes('DW') || code.includes('DANAU') || code.includes('WADUK') || code.includes('BENDUNGAN')) return aturanZonasi['DW'];
  if (code.includes('LGE') || code.includes('AIR TANAH') || code.includes('RESAPAN') || code.includes('MATA AIR') || code.includes('KARST')) return aturanZonasi['LGE-4'];
  if (code.includes('CB') || code.includes('CAGAR')) return aturanZonasi['CB'];
  if (code.includes('KHP') || code.includes('HUTAN PRODUKSI') || code.includes('HPT')) return aturanZonasi['KHP'];
  if (code.includes('P-3') || code.includes('PERKEBUNAN') || code.includes('HORTIKULTURA')) return aturanZonasi['P-3'];
  if (code.includes('P-4') || code.includes('PETERNAKAN')) return aturanZonasi['P-4'];
  if (code.includes('IK') || code.includes('PERIKANAN')) return aturanZonasi['IK-2'];
  if (code.includes('PTL') || code.includes('LISTRIK')) return aturanZonasi['PTL'];
  if (code.includes('KPI') || code.includes('INDUSTRI')) return aturanZonasi['KPI'];
  if (code.includes('PARIWISATA') || code.includes('WISATA') || code === 'W') return aturanZonasi['W'];
  if (code.includes('PERDESAAN') || code === 'PD') return aturanZonasi['PD'];
  if (code.includes('HANKAM') || code.includes('PERTAHANAN') || code === 'HK') return aturanZonasi['HK'];

  return aturanZonasi['PK'];
};

export const classifyPolaRuangFeature = (feature: any): PolaRuangClassifiedResult => {
  const p = feature?.properties || {};
  const n = (p.NAMOBJ || '').toLowerCase();
  const j = (p.JNSSPR || '').toLowerCase();
  const o1 = (p.ORDE01 || '').toLowerCase();

  if (n.includes('hutan lindung') || n.includes('lindung setempat') || (o1.includes('lindung') && n.includes('hutan') && !n.includes('produksi'))) {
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

  if (n.includes('sempadan pantai') || n.includes('suaka pesisir') || n.includes('mangrove') || n.includes('pantai')) {
    return {
      code: 'SP',
      name: 'Suaka Pesisir, Mangrove & Sempadan Pantai',
      category: 'lindung',
      color: '#38bdf8',
      borderColor: '#0284c7',
      dashArray: '5, 3',
      colorLabel: 'Biru Muda (Pola Garis Pantai)',
      description: 'Sempadan garis pantai selatan, suaka pesisir (±827 Ha), dan ekosistem mangrove (±92 Ha).'
    };
  }

  if (n.includes('sempadan sungai') || n === 'sungai') {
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

  if (n.includes('danau') || n.includes('waduk') || n.includes('bendungan')) {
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

  if (n.includes('cagar alam geologi') || n.includes('geologi') || n.includes('karst') || n.includes('resapan air') || n.includes('mata air') || n.includes('imbuhan') || n.includes('lge-4')) {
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

  if (n.includes('cagar budaya') || n.includes('situs') || n.includes('cb')) {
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

  if (n.includes('hutan produksi terbatas')) {
    return {
      code: 'KHP',
      subCode: 'HPT',
      name: 'Hutan Produksi Terbatas (HPT)',
      category: 'budidaya',
      color: '#86efac',
      borderColor: '#22c55e',
      colorLabel: 'Hijau Muda (HPT)',
      description: 'Kawasan Hutan Produksi Terbatas (±2.863 Ha).'
    };
  }
  if (n.includes('hutan produksi')) {
    return {
      code: 'KHP',
      subCode: 'HP',
      name: 'Hutan Produksi Tetap (HP)',
      category: 'budidaya',
      color: '#4ade80',
      borderColor: '#16a34a',
      colorLabel: 'Hijau Muda (HP)',
      description: 'Kawasan Hutan Produksi Tetap (±886 Ha).'
    };
  }

  if (n.includes('tanaman pangan') || n.includes('lahan pangan') || n.includes('sawah') || n.includes('p-1') || n.includes('kp2b') || n.includes('lp2b')) {
    return {
      code: 'P-1',
      name: 'Kawasan Tanaman Pangan (KP2B)',
      category: 'budidaya',
      color: '#facc15',
      borderColor: '#ca8a04',
      colorLabel: 'Kuning Terang',
      description: 'Kawasan Pertanian Pangan Berkelanjutan (KP2B ±29.273 Ha).'
    };
  }

  if (n.includes('perkebunan') || n.includes('hortikultura') || n.includes('p-3')) {
    return {
      code: 'P-3',
      name: 'Kawasan Perkebunan & Hortikultura',
      category: 'budidaya',
      color: '#ea580c',
      borderColor: '#c2410c',
      colorLabel: 'Oranye/Cokelat Muda',
      description: 'Kawasan perkebunan (±25.002 Ha) dan hortikultura (±12.900 Ha).'
    };
  }

  if (n.includes('peternakan') || n.includes('p-4')) {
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

  if (n.includes('perikanan') || n.includes('ikan') || n.includes('ik-2')) {
    return {
      code: 'IK-2',
      name: 'Kawasan Perikanan Budidaya',
      category: 'budidaya',
      color: '#06b6d4',
      borderColor: '#0891b2',
      colorLabel: 'Biru Muda/Cyan',
      description: 'Kawasan perikanan tangkap & budidaya tambak pesisir (±1.137 Ha).'
    };
  }

  if (n.includes('pertambangan') || n.includes('mineral') || n.includes('batuan') || n.includes('mn')) {
    return {
      code: 'MN',
      name: 'Kawasan Pertambangan Batuan',
      category: 'budidaya',
      color: '#57534e',
      borderColor: '#292524',
      colorLabel: 'Abu-abu/Cokelat Tua',
      description: 'Wilayah peruntukan pertambangan batuan berizin (±96 Ha di Kec. Bagelen).'
    };
  }

  if (n.includes('pembangkit') || n.includes('listrik') || n.includes('ptl') || n.includes('plta') || n.includes('pltm')) {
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

  if (n.includes('industri') || n.includes('kpi')) {
    return {
      code: 'KPI',
      name: 'Kawasan Peruntukan Industri',
      category: 'budidaya',
      color: '#c084fc',
      borderColor: '#9333ea',
      colorLabel: 'Merah Muda/Ungu',
      description: 'Kawasan Peruntukan Industri (±1.250 Ha) koridor selatan Purworejo.'
    };
  }

  if (n.includes('wisata') || n.includes('pariwisata')) {
    return {
      code: 'W',
      name: 'Kawasan Pariwisata',
      category: 'budidaya',
      color: '#f59e0b',
      borderColor: '#d97706',
      dashArray: '5, 2',
      colorLabel: 'Kuning/Oranye dengan Pola',
      description: 'Kawasan pariwisata strategis BOB Menoreh, Goa Seplawan, & pesisir selatan.'
    };
  }

  if (n.includes('permukiman perkotaan') || n.includes('perkotaan') || n.includes('pk')) {
    return {
      code: 'PK',
      name: 'Permukiman Perkotaan',
      category: 'budidaya',
      color: '#e11d48',
      borderColor: '#be123c',
      colorLabel: 'Merah/Pink',
      description: 'Kawasan permukiman perkotaan PKL Purworejo, PKL Kutoarjo, dan Border City YIA.'
    };
  }

  if (n.includes('permukiman perdesaan') || n.includes('perdesaan') || n.includes('pd')) {
    return {
      code: 'PD',
      name: 'Permukiman Perdesaan',
      category: 'budidaya',
      color: '#fef9c3',
      borderColor: '#ca8a04',
      colorLabel: 'Kuning Pucat',
      description: 'Kawasan permukiman perdesaan Kabupaten Purworejo (±18.863 Ha).'
    };
  }

  if (n.includes('pertahanan') || n.includes('keamanan') || n.includes('hankam') || n.includes('militer') || n.includes('hk')) {
    return {
      code: 'HK',
      name: 'Kawasan Pertahanan dan Keamanan',
      category: 'budidaya',
      color: '#65a30d',
      borderColor: '#3f6212',
      dashArray: '4, 4',
      colorLabel: 'Hijau Zaitun dengan Pola',
      description: 'Kawasan pertahanan dan keamanan TNI/Polri Kabupaten Purworejo (±71 Ha).'
    };
  }

  return {
    code: j.includes('lindung') ? 'HL' : 'PD',
    name: p.NAMOBJ || 'Pola Ruang Lainnya',
    category: j.includes('lindung') ? 'lindung' : 'budidaya',
    color: j.includes('lindung') ? '#166534' : '#fef9c3',
    borderColor: '#334155',
    colorLabel: 'Standar Pola Ruang',
    description: p.JNSSPR || 'Kawasan peruntukan pola ruang RTRW.'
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
    return { color: '#166534', label: 'HL & W (Kawasan Lindung, Resapan Menoreh & Bendungan Bener)' };
  }
  if (norm === 'grabag' || norm === 'ngombol' || norm === 'purwodadi') {
    return { color: '#c084fc', label: 'KPI & SP (KSK Industri Selatan & Suaka Pesisir)' };
  }
  if (norm === 'purworejo' || norm === 'kutoarjo' || norm === 'bayan') {
    return { color: '#e11d48', label: 'PK (Permukiman Perkotaan PKL)' };
  }
  return { color: '#facc15', label: 'P-1 (Kawasan Tanaman Pangan KP2B)' };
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
