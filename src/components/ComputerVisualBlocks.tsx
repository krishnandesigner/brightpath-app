import type { VisualBlockKey } from '../types/domain';

interface ComputerVisualBlockProps {
  kind: VisualBlockKey;
}

export function ComputerVisualBlock({ kind }: ComputerVisualBlockProps) {
  if (kind === 'data-info-memory-tree') {
    return (
      <div className="mt-4 space-y-4">
        {/* Input → Process → Output Flow */}
        <div className="rounded-[24px] bg-gradient-to-r from-[#EDE8FF] via-[#E6F4FF] to-[#E4F8EC] p-4 shadow-[0_8px_22px_rgba(92,66,214,0.08)]">
          <p className="mb-3 text-center font-display text-xs font-extrabold uppercase tracking-wider text-[#5D3FE0]">
            ✨ Easy Memory Flow
          </p>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:items-center">
            <div className="rounded-2xl bg-white p-3 text-center shadow-sm">
              <span className="text-2xl">📥</span>
              <p className="mt-1 font-display text-sm font-extrabold text-[#5D3FE0]">
                Data
              </p>
              <p className="text-[11px] font-semibold text-[#6E7391]">
                Raw facts &amp; input
              </p>
            </div>
            <div className="rounded-2xl bg-[#6F52F5] p-3 text-center text-white shadow-md">
              <span className="text-2xl">💻</span>
              <p className="mt-1 font-display text-sm font-extrabold">
                Computer
              </p>
              <p className="text-[11px] font-semibold text-white/85">
                Processes data
              </p>
            </div>
            <div className="rounded-2xl bg-white p-3 text-center shadow-sm">
              <span className="text-2xl">📤</span>
              <p className="mt-1 font-display text-sm font-extrabold text-[#1E824C]">
                Information
              </p>
              <p className="text-[11px] font-semibold text-[#6E7391]">
                Organized output
              </p>
            </div>
          </div>
        </div>

        {/* Computer Memory Hierarchy Tree */}
        <div className="rounded-[26px] border-2 border-[#E5DCFF] bg-white p-4 shadow-[0_8px_24px_rgba(92,66,214,0.08)]">
          <div className="flex justify-center">
            <div className="rounded-2xl bg-[#E85B7B] px-5 py-2 font-display text-sm font-extrabold text-white shadow-sm">
              🧠 Computer Memory
            </div>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {/* Primary */}
            <div className="rounded-2xl bg-[#E7F8EE] p-3.5 ring-2 ring-[#94DCAA]">
              <p className="text-center font-display text-xs font-extrabold uppercase tracking-wide text-[#1A6E3C]">
                Primary Memory (Main / Internal)
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                <div className="rounded-xl bg-white p-2.5 text-center shadow-xs">
                  <img
                    src="/images/comp1-vec-rom.jpg"
                    alt="ROM"
                    className="mx-auto h-14 w-14 rounded-lg object-cover"
                  />
                  <p className="mt-1 font-display text-xs font-extrabold text-[#1E7A45]">
                    ROM
                  </p>
                  <p className="text-[9.5px] font-semibold text-[#6E7391]">
                    Permanent
                  </p>
                </div>
                <div className="rounded-xl bg-white p-2.5 text-center shadow-xs">
                  <img
                    src="/images/comp1-vec-ram.svg"
                    alt="RAM"
                    className="mx-auto h-14 w-14 rounded-lg object-contain"
                  />
                  <p className="mt-1 font-display text-xs font-extrabold text-[#0E78A8]">
                    RAM
                  </p>
                  <p className="text-[9.5px] font-semibold text-[#6E7391]">
                    Temporary
                  </p>
                </div>
              </div>
            </div>

            {/* Secondary */}
            <div className="rounded-2xl bg-[#E8F2FF] p-3.5 ring-2 ring-[#9BD3F3]">
              <p className="text-center font-display text-xs font-extrabold uppercase tracking-wide text-[#1A4E8A]">
                Secondary Memory (External)
              </p>
              <div className="mt-2.5 grid grid-cols-3 gap-1.5 text-center">
                {[
                  { img: '/images/comp1-vec-harddisk.svg', label: 'Hard Disk' },
                  { img: '/images/comp1-vec-cd.svg', label: 'CD' },
                  { img: '/images/comp1-vec-dvd.svg', label: 'DVD' },
                  { img: '/images/comp1-vec-bluray.svg', label: 'Blu-ray' },
                  { img: '/images/comp1-vec-pendrive.jpg', label: 'USB Drive' },
                  { img: '/images/comp1-vec-memorycard.svg', label: 'Memory Card' },
                ].map((d) => (
                  <div key={d.label} className="rounded-xl bg-white p-1.5 shadow-xs">
                    <img
                      src={d.img}
                      alt={d.label}
                      className="mx-auto h-9 w-9 rounded-md object-contain"
                    />
                    <p className="mt-0.5 text-[9.5px] font-extrabold leading-tight text-[#1F2242]">
                      {d.label}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-white px-3 py-1.5 shadow-xs">
                <img
                  src="/images/comp1-vec-cloud.svg"
                  alt="Cloud Storage"
                  className="h-7 w-7 object-contain"
                />
                <span className="text-[11px] font-extrabold text-[#1E6DA8]">
                  Cloud Storage (Online)
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (kind === 'ram-vs-rom') {
    return (
      <div className="mt-4 space-y-3">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-[24px] bg-[#E8F8EF] p-4 ring-2 ring-[#94DCAA] shadow-sm">
            <div className="flex items-center gap-2.5">
              <img
                src="/images/comp1-vec-rom.jpg"
                alt="ROM"
                className="h-12 w-12 rounded-xl object-cover shadow-xs"
              />
              <div>
                <p className="font-display text-sm font-extrabold text-[#125429]">
                  ROM (Locked 🔒)
                </p>
                <p className="text-[10.5px] font-bold text-[#1E7A45]">
                  Non-volatile · Permanent
                </p>
              </div>
            </div>
            <ul className="mt-2.5 space-y-1 text-xs font-semibold text-[#1E3B2B]">
              <li>✅ Keeps data when power is OFF</li>
              <li>✅ CPU can only <strong>read</strong> data</li>
              <li>✅ Cannot be changed</li>
            </ul>
          </div>

          <div className="rounded-[24px] bg-[#E6F4FF] p-4 ring-2 ring-[#9BD3F3] shadow-sm">
            <div className="flex items-center gap-2.5">
              <img
                src="/images/comp1-vec-ram.svg"
                alt="RAM"
                className="h-12 w-12 rounded-xl object-contain bg-white p-0.5 shadow-xs"
              />
              <div>
                <p className="font-display text-sm font-extrabold text-[#0B4A75]">
                  RAM (Fast ⚡)
                </p>
                <p className="text-[10.5px] font-bold text-[#0E78A8]">
                  Volatile · Temporary
                </p>
              </div>
            </div>
            <ul className="mt-2.5 space-y-1 text-xs font-semibold text-[#123854]">
              <li>⚡ Loses data when power is OFF</li>
              <li>⚡ CPU can <strong>read &amp; write</strong> data</li>
              <li>⚡ Holds active work in use</li>
            </ul>
          </div>
        </div>

        {/* Fun Memory Trick */}
        <div className="rounded-2xl bg-[#FFF6D6] px-4 py-2.5 text-center ring-2 ring-[#FFE17D]">
          <p className="font-display text-xs font-extrabold text-[#7D5400]">
            💡 Memory Trick: ROM stays Rock-solid forever · RAM Resets when power is off!
          </p>
        </div>

        {/* Cache Memory Diagram */}
        <div className="rounded-2xl bg-[#F3EEFF] px-4 py-3 text-center">
          <p className="mb-2 text-[10.5px] font-extrabold uppercase tracking-wider text-[#5D3FE0]">
            ⚡ Super-Fast Cache Memory Position
          </p>
          <div className="flex items-center justify-center gap-2 text-xs font-extrabold">
            <span className="rounded-xl bg-white px-3 py-1.5 text-[#1F2242] shadow-xs">
              CPU
            </span>
            <span className="text-[#6F52F5]">↔</span>
            <span className="rounded-xl bg-[#6F52F5] px-3 py-1.5 text-white shadow-sm">
              Cache Memory
            </span>
            <span className="text-[#6F52F5]">↔</span>
            <span className="rounded-xl bg-white px-3 py-1.5 text-[#1F2242] shadow-xs">
              Main Memory
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (kind === 'storage-units-ladder') {
    const units = [
      { label: 'Bit (0 or 1)', val: 'Smallest unit', color: '#9C94F5', width: '48%' },
      { label: '1 Byte', val: '8 bits (1 letter)', color: '#2B7FFF', width: '58%' },
      { label: '1 KB (Kilobyte)', val: '1024 bytes', color: '#249456', width: '68%' },
      { label: '1 MB (Megabyte)', val: '1024 KB', color: '#F5B400', width: '78%' },
      { label: '1 GB (Gigabyte)', val: '1024 MB', color: '#F97A2B', width: '88%' },
      { label: '1 TB (Terabyte)', val: '1024 GB', color: '#E04F5F', width: '100%' },
    ];
    return (
      <div className="mt-4 rounded-[26px] border-2 border-[#E5DCFF] bg-white p-4 shadow-[0_8px_24px_rgba(92,66,214,0.08)]">
        <p className="mb-3 text-center font-display text-sm font-extrabold text-[#1F2242]">
          🪜 Data Storage Units Ladder (Small → Huge)
        </p>
        <div className="space-y-2">
          {units.map((u) => (
            <div key={u.label} className="flex items-center gap-2">
              <div
                style={{ width: u.width, backgroundColor: u.color }}
                className="flex items-center justify-between gap-2 rounded-full px-3.5 py-2 text-white shadow-xs transition-all"
              >
                <span className="font-display text-xs font-extrabold">{u.label}</span>
                <span className="rounded-full bg-white/25 px-2 py-0.5 text-[10.5px] font-extrabold">
                  {u.val}
                </span>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-3 text-center text-[11px] font-bold text-[#6E7391]">
          ⭐ Tip: Every step up multiplies by <strong className="text-[#5D3FE0]">1024</strong>!
        </p>
      </div>
    );
  }

  const devices =
    kind === 'storage-devices-part1'
      ? [
          {
            name: 'Hard Disk (HDD)',
            size: '250 GB – 3 TB',
            note: 'Fixed inside CPU box · OS & files',
            img: '/images/comp1-vec-harddisk.svg',
            bg: '#F1ECFF',
            accent: '#5D3FE0',
          },
          {
            name: 'Compact Disc (CD)',
            size: '700 MB',
            note: 'CD-R (once) · CD-RW (rewrite)',
            img: '/images/comp1-vec-cd.svg',
            bg: '#E6F8F5',
            accent: '#1D7A74',
          },
          {
            name: 'DVD',
            size: '4.7 GB (9.4 GB dual)',
            note: 'Movies & larger files',
            img: '/images/comp1-vec-dvd.svg',
            bg: '#FFF2E8',
            accent: '#C45B1A',
          },
        ]
      : [
          {
            name: 'Blu-ray Disc',
            size: '25 GB',
            note: 'Blue-violet laser · HD video',
            img: '/images/comp1-vec-bluray.svg',
            bg: '#E7F0FF',
            accent: '#2463B8',
          },
          {
            name: 'Pen Drive (USB)',
            size: '4 GB – 512 GB',
            note: 'Pocket-size · rewrite anytime',
            img: '/images/comp1-vec-pendrive.jpg',
            bg: '#FFF0E6',
            accent: '#C9413D',
          },
          {
            name: 'Memory Card',
            size: '2 GB – 512 GB',
            note: 'Cameras, phones & consoles',
            img: '/images/comp1-vec-memorycard.svg',
            bg: '#E7FBF1',
            accent: '#176E64',
          },
          {
            name: 'Cloud Storage',
            size: 'Online Anytime',
            note: 'Google Drive & Dropbox',
            img: '/images/comp1-vec-cloud.svg',
            bg: '#EAF6FF',
            accent: '#1E6DA8',
          },
        ];

  return (
    <div
      className={`mt-4 grid gap-3 ${
        devices.length === 3 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-2'
      }`}
    >
      {devices.map((d) => (
        <div
          key={d.name}
          style={{ backgroundColor: d.bg }}
          className="flex flex-col items-center rounded-[24px] p-3.5 text-center shadow-[0_6px_16px_rgba(31,34,66,0.06)]"
        >
          <img
            src={d.img}
            alt={d.name}
            className="h-24 w-24 rounded-2xl object-contain"
          />
          <p
            style={{ color: d.accent }}
            className="mt-2 font-display text-sm font-extrabold leading-tight"
          >
            {d.name}
          </p>
          <span
            style={{ backgroundColor: d.accent }}
            className="mt-1 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold text-white"
          >
            {d.size}
          </span>
          <p className="mt-1 text-[10.5px] font-semibold text-[#4B5070]">
            {d.note}
          </p>
        </div>
      ))}
    </div>
  );
}
