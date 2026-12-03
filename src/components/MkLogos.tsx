import React from 'react';
import { Shield, Compass, BookOpen, Scale } from 'lucide-react';

export const MkLogos: React.FC = () => {
  const regulations = [
    {
      name: 'Perda Kab. Purworejo No. 10 Tahun 2021',
      role: 'Rencana Tata Ruang Wilayah (RTRW) Kabupaten Purworejo Tahun 2021–2041 beserta lampiran peta pola dan struktur ruang.',
      badge: 'Regulasi Daerah',
      icon: BookOpen,
    },
    {
      name: 'Peraturan Pemerintah No. 21 Tahun 2021',
      role: 'Penyelenggaraan Penataan Ruang nasional sebagai pedoman penerbitan Kesesuaian Kegiatan Pemanfaatan Ruang (KKPR).',
      badge: 'Standar Nasional',
      icon: Scale,
    },
    {
      name: 'Permen ATR/Kepala BPN No. 13 Tahun 2021',
      role: 'Pelaksanaan Kesesuaian Kegiatan Pemanfaatan Ruang dan Sinkronisasi Program Pemanfaatan Ruang terintegrasi OSS-RBA.',
      badge: 'Pedoman KKPR',
      icon: Compass,
    },
    {
      name: 'Kepmenhub No. KP 1994 Tahun 2018 (KKOP YIA)',
      role: 'Ketentuan Kawasan Keselamatan Operasi Penerbangan Bandar Udara Internasional Yogyakarta pada koridor selatan Purworejo.',
      badge: 'Keselamatan Ruang',
      icon: Shield,
    },
  ];

  return (
    <section id="regulasi" className="py-24 sm:py-32 px-4 sm:px-8 bg-[#F8FAF5] border-t border-[#0A2129]/10">
      <div className="max-w-7xl mx-auto">
        <span className="font-mono text-xs uppercase tracking-widest text-[#5d6f76] block mb-4 font-semibold">
          LANDASAN HUKUM PENATAAN RUANG
        </span>
        <h2 className="font-onest font-black text-3xl sm:text-5xl md:text-6xl text-[#0A2129] leading-tight max-w-4xl mb-16">
          Dasar regulasi tata ruang{' '}
          <span className="accent font-extrabold"><em>Kabupaten Purworejo</em></span> dari pegunungan hingga pesisir.
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {regulations.map((reg, idx) => {
            const Icon = reg.icon;
            return (
              <div
                key={idx}
                className="bg-white border border-[#0A2129]/10 hover:border-[#00FFAF] p-8 rounded-[28px] shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-[#0A2129]/5 group-hover:bg-[#00FFAF]/20 flex items-center justify-center text-[#0A2129] group-hover:text-[#00a874] transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="font-mono text-[11px] text-[#5d6f76] bg-[#0A2129]/5 px-3 py-1 rounded-full font-semibold">
                      {reg.badge}
                    </span>
                  </div>

                  <h3 className="font-onest font-bold text-xl text-[#0A2129] mb-2 group-hover:text-[#00a874] transition-colors">
                    {reg.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#5d6f76] font-light leading-relaxed">
                    {reg.role}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-[#0A2129]/5 flex items-center justify-between font-mono text-xs text-[#0A2129]/40">
                  <span>ACUAN RESMI RTRW 2021–2041</span>
                  <span className="w-2 h-2 rounded-full bg-[#00FFAF] animate-pulse" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
