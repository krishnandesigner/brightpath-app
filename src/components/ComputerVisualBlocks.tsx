import type { VisualBlockKey } from '../types/domain';

interface ComputerVisualBlockProps {
  kind: VisualBlockKey;
}

export function ComputerVisualBlock({ kind }: ComputerVisualBlockProps) {
  if (kind === 'data-info-memory-tree') {
    const examples = [
      {
        num: '1',
        title: 'Departmental Store',
        img: '/images/comp1-ex-store.svg',
        alt: 'Store products and prices organized into a checklist',
        text: 'A store worker keeps product quantity and price (data) to quickly find price and stock (information).',
        bg: '#FFF6EA',
        ring: '#FFD09A',
        badge: '#D45F1A',
      },
      {
        num: '2',
        title: 'School Admission Form → ID Card',
        img: '/images/comp1-ex-idcard.svg',
        alt: 'Admission form details used to print a student ID card',
        text: 'Admission form details (data) are used to print your ID card (information).',
        bg: '#EEF2FF',
        ring: '#BFCBFF',
        badge: '#4B55E8',
      },
      {
        num: '3',
        title: 'Subject Marks → Final Grade',
        img: '/images/comp1-ex-marksheet.svg',
        alt: 'Subject marks converted into a final grade star badge',
        text: 'Subject marks (data) are used to calculate your final grade (information).',
        bg: '#EAF9F0',
        ring: '#9FE0B9',
        badge: '#1E824C',
      },
    ];

    return (
      <div className="mt-4 space-y-5">
        {/* 1. DATA AND INFORMATION — Exact text paired directly with visual flow */}
        <section className="rounded-[26px] border-2 border-[#E4E8FA] bg-gradient-to-br from-[#F4F1FF] via-white to-[#EDF9F2] p-4 shadow-[0_8px_22px_rgba(92,66,214,0.06)]">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            DATA AND INFORMATION:
          </h3>
          <p className="mt-1.5 text-[15px] leading-[1.7] text-[#2D3748]">
            The collected facts and figures are known as{' '}
            <strong className="rounded bg-[#EDE8FF] px-1.5 py-0.5 text-[#4D34C7]">data</strong>.
            When the data is presented in an organized form, it answers certain questions. The
            answers you get from the collected data are known as{' '}
            <strong className="rounded bg-[#E4F8EC] px-1.5 py-0.5 text-[#1A6E3C]">
              information
            </strong>
            .
          </p>
          <p className="mt-2 text-[15px] leading-[1.7] text-[#2D3748]">
            Data is the input you give to a computer. The computer works on the input data and gives
            output. The output we get from the computer is known as information.
          </p>

          {/* Matching visual right underneath the exact definition */}
          <div className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-3 sm:items-stretch">
            <div className="rounded-2xl bg-white p-3 text-center shadow-sm ring-1 ring-[#DFD8FF]">
              <span className="text-2xl" aria-hidden="true">📥</span>
              <p className="mt-1 font-display text-sm font-extrabold text-[#5D3FE0]">Data</p>
              <p className="text-[11px] font-semibold text-[#5A607F]">
                Input you give to a computer
              </p>
            </div>
            <div className="rounded-2xl bg-[#6F52F5] p-3 text-center text-white shadow-md">
              <span className="text-2xl" aria-hidden="true">💻</span>
              <p className="mt-1 font-display text-sm font-extrabold">Computer</p>
              <p className="text-[11px] font-semibold text-white/90">
                Works on the input data
              </p>
            </div>
            <div className="rounded-2xl bg-white p-3 text-center shadow-sm ring-1 ring-[#B5E8C8]">
              <span className="text-2xl" aria-hidden="true">📤</span>
              <p className="mt-1 font-display text-sm font-extrabold text-[#1E824C]">
                Information
              </p>
              <p className="text-[11px] font-semibold text-[#5A607F]">
                Output we get from the computer
              </p>
            </div>
          </div>
        </section>

        {/* 2. EXAMPLES — Each textbook example paired with its own illustration */}
        <section className="space-y-3">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            Examples:
          </h3>
          {examples.map((ex) => (
            <div
              key={ex.num}
              style={{ backgroundColor: ex.bg, borderColor: ex.ring }}
              className="flex flex-col gap-3 rounded-[24px] border-2 p-3.5 shadow-sm sm:flex-row sm:items-center"
            >
              <img
                src={ex.img}
                alt={ex.alt}
                className="h-28 w-full shrink-0 rounded-2xl bg-white object-contain p-1 shadow-xs sm:h-24 sm:w-36"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span
                    style={{ backgroundColor: ex.badge }}
                    className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-display text-xs font-extrabold text-white"
                  >
                    {ex.num}
                  </span>
                  <p className="font-display text-sm font-extrabold text-[#1F2242]">
                    {ex.title}
                  </p>
                </div>
                <p className="mt-1.5 text-[14.5px] leading-[1.6] text-[#2D3748]">
                  {ex.text}
                </p>
              </div>
            </div>
          ))}
        </section>

        {/* 3. MEMORY — Exact definition paired directly with the Computer Memory chart */}
        <section className="rounded-[26px] border-2 border-[#E5DCFF] bg-white p-4 shadow-[0_8px_24px_rgba(92,66,214,0.08)]">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            MEMORY:
          </h3>
          <p className="mt-1.5 text-[15px] leading-[1.7] text-[#2D3748]">
            Computer memory is the hardware of a computer that stores data and information. There
            are two types of memory — primary memory and secondary memory.
          </p>

          <div className="mt-4 flex justify-center">
            <div className="rounded-2xl bg-[#E85B7B] px-5 py-2 font-display text-sm font-extrabold text-white shadow-sm">
              Computer Memory
            </div>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {/* Primary */}
            <div className="rounded-2xl bg-[#E7F8EE] p-3.5 ring-2 ring-[#94DCAA]">
              <p className="text-center font-display text-xs font-extrabold uppercase tracking-wide text-[#1A6E3C]">
                Primary Memory
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                <div className="rounded-xl bg-white p-2.5 text-center shadow-xs">
                  <img
                    src="/images/comp1-vec-rom.jpg"
                    alt="Read-Only Memory (ROM)"
                    className="mx-auto h-14 w-14 rounded-lg object-cover"
                  />
                  <p className="mt-1.5 font-display text-[11px] font-extrabold leading-tight text-[#1E7A45]">
                    Read-Only Memory (ROM)
                  </p>
                </div>
                <div className="rounded-xl bg-white p-2.5 text-center shadow-xs">
                  <img
                    src="/images/comp1-vec-ram.svg"
                    alt="Random Access Memory (RAM)"
                    className="mx-auto h-14 w-14 rounded-lg object-contain"
                  />
                  <p className="mt-1.5 font-display text-[11px] font-extrabold leading-tight text-[#0E78A8]">
                    Random Access Memory (RAM)
                  </p>
                </div>
              </div>
            </div>

            {/* Secondary */}
            <div className="rounded-2xl bg-[#E8F2FF] p-3.5 ring-2 ring-[#9BD3F3]">
              <p className="text-center font-display text-xs font-extrabold uppercase tracking-wide text-[#1A4E8A]">
                Secondary Memory
              </p>
              <div className="mt-2.5 grid grid-cols-3 gap-1.5 text-center">
                {[
                  { img: '/images/comp1-vec-harddisk.svg', label: 'Hard Disk' },
                  { img: '/images/comp1-vec-cd.svg', label: 'Compact Disc' },
                  { img: '/images/comp1-vec-dvd.svg', label: 'Digital Versatile Disc' },
                  { img: '/images/comp1-vec-bluray.svg', label: 'Blu-ray Disc' },
                  { img: '/images/comp1-vec-pendrive.jpg', label: 'USB Flash Drive' },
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
                  Cloud Storage
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (kind === 'primary-rom') {
    const romTypes = [
      {
        code: 'PROM',
        full: 'Programmable Read-Only Memory',
        desc: 'modified by a programmer only once',
        img: '/images/comp1-ex-prom.svg',
        bg: '#F3EEFF',
        ring: '#C9BAFF',
        accent: '#5D3FE0',
      },
      {
        code: 'EPROM',
        full: 'Erasable Programmable Read-Only Memory',
        desc: 'erased using strong ultraviolet light and rewritten',
        img: '/images/comp1-ex-eprom.svg',
        bg: '#FFF0F7',
        ring: '#F6B8D8',
        accent: '#B42E72',
      },
      {
        code: 'EEPROM',
        full: 'Electrically Erasable Programmable Read-Only Memory',
        desc: 'erased or rewritten using an electrical charge',
        img: '/images/comp1-ex-eeprom.svg',
        bg: '#E8F4FF',
        ring: '#A8D4FF',
        accent: '#1E6DA8',
      },
    ];

    return (
      <div className="mt-4 space-y-4">
        {/* Primary Memory exact text */}
        <section className="rounded-[26px] border-2 border-[#C8EDD5] bg-[#F2FBF5] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            PRIMARY MEMORY:
          </h3>
          <p className="mt-1.5 text-[15px] leading-[1.7] text-[#2D3748]">
            Primary memory stores programs and instructions that can be directly read by the CPU. It
            is also called main or internal memory (built-in memory). It is of two types: Read-Only
            Memory (ROM) and Random Access Memory (RAM).
          </p>
        </section>

        {/* ROM exact text paired right with ROM illustration */}
        <section className="flex flex-col gap-4 rounded-[26px] border-2 border-[#BFE8CD] bg-white p-4 shadow-sm sm:flex-row sm:items-center">
          <img
            src="/images/comp1-vec-rom.jpg"
            alt="ROM memory chip with a golden padlock symbolizing permanent memory"
            className="h-36 w-full shrink-0 rounded-2xl object-cover shadow-xs sm:h-32 sm:w-40"
          />
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-sm font-extrabold text-[#125429]">
              Read-Only Memory (ROM):
            </h3>
            <p className="mt-1.5 text-[14.5px] leading-[1.65] text-[#2D3748]">
              Located on the motherboard, ROM contains programs and instructions that a computer
              needs to operate. The data stored in ROM can only be read — it cannot be changed. ROM
              retains its contents even after the computer is turned off, so it is called{' '}
              <strong className="rounded bg-[#E4F8EC] px-1.5 py-0.5 text-[#125429]">
                permanent or non-volatile memory
              </strong>
              .
            </p>
          </div>
        </section>

        {/* Types of ROM paired with visual cards */}
        <section className="space-y-2.5">
          <h3 className="font-display text-sm font-extrabold text-[#2E7D4F]">
            Types of ROM:
          </h3>
          {romTypes.map((t) => (
            <div
              key={t.code}
              style={{ backgroundColor: t.bg, borderColor: t.ring }}
              className="flex flex-col gap-3 rounded-[22px] border-2 p-3.5 shadow-sm sm:flex-row sm:items-center"
            >
              <img
                src={t.img}
                alt={t.code}
                className="h-24 w-full shrink-0 rounded-2xl bg-white object-contain p-1 shadow-xs sm:h-20 sm:w-32"
              />
              <div className="min-w-0 flex-1">
                <span
                  style={{ backgroundColor: t.accent }}
                  className="inline-block rounded-full px-2.5 py-0.5 font-display text-xs font-extrabold text-white"
                >
                  {t.code}
                </span>
                <p className="mt-1 text-[14.5px] leading-[1.6] text-[#2D3748]">
                  <strong>{t.full}</strong> — {t.desc}.
                </p>
              </div>
            </div>
          ))}
        </section>
      </div>
    );
  }

  if (kind === 'ram-vs-rom') {
    return (
      <div className="mt-4 space-y-4">
        {/* RAM exact text paired with RAM illustration */}
        <section className="flex flex-col gap-4 rounded-[26px] border-2 border-[#B3DCF8] bg-[#F2F9FF] p-4 shadow-sm sm:flex-row sm:items-center">
          <img
            src="/images/comp1-vec-ram.svg"
            alt="RAM memory sticks"
            className="h-32 w-full shrink-0 rounded-2xl bg-white object-contain p-1 shadow-xs sm:h-28 sm:w-40"
          />
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-sm font-extrabold text-[#0B4A75]">
              Random Access Memory (RAM):
            </h3>
            <p className="mt-1.5 text-[14.5px] leading-[1.65] text-[#2D3748]">
              Keeps programs and data currently in use. It lets the CPU access data randomly and
              quickly. Data is stored temporarily in RAM and requires power to stay accessible. If
              the computer is switched off, all data in RAM is lost — so it is called{' '}
              <strong className="rounded bg-[#E0F2FF] px-1.5 py-0.5 text-[#0B4A75]">
                temporary or volatile memory
              </strong>
              .
            </p>
          </div>
        </section>

        {/* Differences between ROM and RAM */}
        <section className="space-y-2.5">
          <h3 className="font-display text-sm font-extrabold text-[#2E7D4F]">
            Differences between ROM and RAM:
          </h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-[24px] bg-[#E8F8EF] p-4 ring-2 ring-[#94DCAA] shadow-sm">
              <div className="flex items-center gap-2.5">
                <img
                  src="/images/comp1-vec-rom.jpg"
                  alt="ROM"
                  className="h-12 w-12 rounded-xl object-cover shadow-xs"
                />
                <p className="font-display text-sm font-extrabold text-[#125429]">
                  Read-Only Memory (ROM)
                </p>
              </div>
              <ul className="mt-2.5 space-y-1.5 text-[13px] font-semibold text-[#1E3B2B]">
                <li>
                  <strong>Storage:</strong> permanent (keeps data when off)
                </li>
                <li>
                  <strong>Nature:</strong> non-volatile
                </li>
                <li>
                  <strong>Use:</strong> CPU only reads from ROM
                </li>
              </ul>
            </div>

            <div className="rounded-[24px] bg-[#E6F4FF] p-4 ring-2 ring-[#9BD3F3] shadow-sm">
              <div className="flex items-center gap-2.5">
                <img
                  src="/images/comp1-vec-ram.svg"
                  alt="RAM"
                  className="h-12 w-12 rounded-xl bg-white object-contain p-0.5 shadow-xs"
                />
                <p className="font-display text-sm font-extrabold text-[#0B4A75]">
                  Random Access Memory (RAM)
                </p>
              </div>
              <ul className="mt-2.5 space-y-1.5 text-[13px] font-semibold text-[#123854]">
                <li>
                  <strong>Storage:</strong> temporary (loses data when off)
                </li>
                <li>
                  <strong>Nature:</strong> volatile
                </li>
                <li>
                  <strong>Use:</strong> CPU can read and write onto RAM
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Secondary Memory exact text paired with device icons */}
        <section className="rounded-[24px] border-2 border-[#C7DCFF] bg-white p-4 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-[#EEF5FF] p-3">
              <img
                src="/images/comp1-vec-harddisk.svg"
                alt="Hard Disk"
                className="h-11 w-11 object-contain"
              />
              <img
                src="/images/comp1-vec-pendrive.jpg"
                alt="Pen Drive"
                className="h-11 w-11 rounded-lg object-contain"
              />
              <img
                src="/images/comp1-vec-cloud.svg"
                alt="Cloud Storage"
                className="h-11 w-11 object-contain"
              />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="font-display text-sm font-extrabold text-[#2E7D4F]">
                Secondary Memory:
              </h3>
              <p className="mt-1 text-[14.5px] leading-[1.6] text-[#2D3748]">
                Stores data permanently until it is deleted or overwritten. It does not get erased
                when the computer is shut down. Also called auxiliary memory or external memory.
                Required because internal memory has limited capacity.
              </p>
            </div>
          </div>
        </section>

        {/* Cache Memory exact text paired with CPU <-> Cache <-> Main Memory diagram */}
        <section className="rounded-[24px] border-2 border-[#DDD1FF] bg-[#F3EEFF] p-4">
          <h3 className="font-display text-sm font-extrabold text-[#5D3FE0]">
            Cache Memory (Info Box):
          </h3>
          <p className="mt-1 text-[14.5px] leading-[1.6] text-[#2D3748]">
            A third, very fast temporary memory located between the CPU and main memory that stores
            data likely to be used again.
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs font-extrabold">
            <span className="rounded-xl bg-white px-3.5 py-2 text-[#1F2242] shadow-xs">
              CPU
            </span>
            <span className="text-[#6F52F5]">↔</span>
            <span className="rounded-xl bg-[#6F52F5] px-3.5 py-2 text-white shadow-sm">
              Cache Memory
            </span>
            <span className="text-[#6F52F5]">↔</span>
            <span className="rounded-xl bg-white px-3.5 py-2 text-[#1F2242] shadow-xs">
              Main Memory
            </span>
          </div>
        </section>
      </div>
    );
  }

  if (kind === 'storage-units-ladder') {
    const units = [
      { label: 'Bit', val: '0 or 1 (binary digit)', color: '#9C94F5', width: '58%' },
      { label: '1 byte', val: '8 bits (1 letter or number)', color: '#2B7FFF', width: '68%' },
      { label: '1 KB (Kilobyte)', val: '1024 bytes', color: '#249456', width: '76%' },
      { label: '1 MB (Megabyte)', val: '1024 KB', color: '#F5B400', width: '84%' },
      { label: '1 GB (Gigabyte)', val: '1024 MB', color: '#F97A2B', width: '92%' },
      { label: '1 TB (Terabyte)', val: '1024 GB', color: '#E04F5F', width: '100%' },
    ];
    return (
      <div className="mt-4 space-y-4">
        {/* Binary Digits & Binary System exact text paired with 0/1 visual */}
        <section className="flex flex-col gap-4 rounded-[26px] border-2 border-[#DDD1FF] bg-[#F8F6FF] p-4 shadow-sm sm:flex-row sm:items-center">
          <img
            src="/images/comp1-ex-binary.svg"
            alt="Off (0) and On (1) binary digits"
            className="h-28 w-full shrink-0 rounded-2xl bg-white object-contain p-1 shadow-xs sm:h-24 sm:w-44"
          />
          <div className="min-w-0 flex-1 space-y-1.5 text-[14.5px] leading-[1.6] text-[#2D3748]">
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
              DATA STORAGE UNITS:
            </h3>
            <p>
              Computer memory is measured in binary digits or bits. A computer understands only two
              digits: <strong>0 and 1</strong> (called binary digits). All instructions are
              converted into binary digits before processing.
            </p>
            <p>
              <strong>Binary System:</strong> Off or on states of tiny memory elements represent 0
              and 1 — each element stores one bit.
            </p>
          </div>
        </section>

        {/* Table of Units exact text + visual ladder */}
        <section className="rounded-[26px] border-2 border-[#E5DCFF] bg-white p-4 shadow-[0_8px_24px_rgba(92,66,214,0.08)]">
          <p className="text-[14.5px] leading-[1.6] text-[#2D3748]">
            Memory is represented in bytes, where <strong>1 byte = 8 bits</strong>. A byte is the
            memory needed to store a single letter or number.
          </p>
          <p className="mt-3 mb-2.5 text-center font-display text-sm font-extrabold text-[#1F2242]">
            Table of Units
          </p>
          <div className="space-y-2">
            {units.map((u) => (
              <div key={u.label} className="flex items-center gap-2">
                <div
                  style={{ width: u.width, backgroundColor: u.color }}
                  className="flex items-center justify-between gap-2 rounded-full px-3.5 py-2 text-white shadow-xs"
                >
                  <span className="font-display text-xs font-extrabold">{u.label}</span>
                  <span className="rounded-full bg-white/25 px-2 py-0.5 text-[10.5px] font-extrabold">
                    {u.val}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-3.5 rounded-2xl bg-[#FFF6D6] px-3.5 py-2.5 text-[13.5px] font-semibold leading-[1.55] text-[#5C4100]">
            Megabyte and Gigabyte are the most commonly used units of memory. New computers usually
            have between 4 GB and 8 GB of RAM.
          </p>
        </section>
      </div>
    );
  }

  if (kind === 'flashback-lab') {
    const insertSteps = [
      'Find the USB port on the CPU.',
      'Insert the pen drive carefully with your teacher’s help.',
      'Wait for the pen drive icon in the notification area.',
      'In AutoPlay, click “Open folder to view files”.',
    ];
    const ejectSteps = [
      'Never pull it out directly.',
      'Right-click the pen drive icon in the notification bar.',
      'Click “Eject” (e.g., Eject Cruzer Blade).',
      'Wait for “Safe To Remove Hardware”, then gently pull it out.',
    ];
    const identifyItems = [
      {
        name: 'Floppy disk',
        size: '1.44 MB',
        img: '/images/comp1-vec-floppy.jpg',
        bg: '#FFF0F6',
        ring: '#F6BDD5',
        accent: '#C43174',
      },
      {
        name: 'Blu-ray disc',
        size: '25 GB',
        img: '/images/comp1-vec-bluray.svg',
        bg: '#E8F1FF',
        ring: '#B5CEFA',
        accent: '#2463B8',
      },
      {
        name: 'Pen drive',
        size: 'up to 512 GB',
        img: '/images/comp1-vec-pendrive.jpg',
        bg: '#FFF1EE',
        ring: '#F8BEB6',
        accent: '#C9413D',
      },
    ];

    return (
      <div className="mt-4 space-y-4">
        {/* FLASHBACK */}
        <section className="flex items-start gap-3.5 rounded-[24px] border-2 border-[#FFE19A] bg-[#FFF9E8] p-4 shadow-sm">
          <img
            src="/images/comp1-lab-flashback.svg"
            alt="Flashback lightbulb"
            className="h-14 w-14 shrink-0 rounded-2xl bg-white object-contain p-1 shadow-xs"
          />
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#9A6700]">
              FLASHBACK:
            </h3>
            <p className="mt-1 text-[14.5px] leading-[1.65] text-[#2D3748]">
              Input given to a computer is data; output obtained is information. Memory has two
              types: primary (RAM &amp; ROM) and secondary. Secondary memory stores data
              permanently until deleted or overwritten. Binary digits (bits) are 0 and 1. Cloud is
              online storage accessible anytime.
            </p>
          </div>
        </section>

        {/* LAB ACTIVITY — Inserting a Pen Drive */}
        <section className="rounded-[24px] border-2 border-[#BFE0FF] bg-[#F0F8FF] p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <img
              src="/images/comp1-lab-insert.svg"
              alt="Inserting a pen drive into a USB port"
              className="h-14 w-14 shrink-0 rounded-2xl bg-white object-contain p-1 shadow-xs"
            />
            <h3 className="font-display text-sm font-extrabold text-[#1A4E8A]">
              LAB ACTIVITY — Inserting a Pen Drive:
            </h3>
          </div>
          <ol className="mt-3 space-y-1.5 text-[14.5px] leading-[1.6] text-[#2D3748]">
            {insertSteps.map((step, i) => (
              <li key={step} className="flex items-start gap-2">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2B7FFF] font-display text-[11px] font-extrabold text-white">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Removing a Pen Drive Safely */}
        <section className="rounded-[24px] border-2 border-[#B7E9CC] bg-[#EFFCF4] p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <img
              src="/images/comp1-lab-eject.svg"
              alt="Safely ejecting a pen drive"
              className="h-14 w-14 shrink-0 rounded-2xl bg-white object-contain p-1 shadow-xs"
            />
            <h3 className="font-display text-sm font-extrabold text-[#1E7A45]">
              Removing a Pen Drive Safely:
            </h3>
          </div>
          <ol className="mt-3 space-y-1.5 text-[14.5px] leading-[1.6] text-[#2D3748]">
            {ejectSteps.map((step, i) => (
              <li key={step} className="flex items-start gap-2">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#249456] font-display text-[11px] font-extrabold text-white">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Identify Storage Devices (Lab B) */}
        <section className="space-y-2.5">
          <h3 className="font-display text-sm font-extrabold text-[#2E7D4F]">
            Identify Storage Devices (Lab B):
          </h3>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {identifyItems.map((item) => (
              <div
                key={item.name}
                style={{ backgroundColor: item.bg, borderColor: item.ring }}
                className="flex items-center gap-3 rounded-[20px] border-2 p-3 shadow-xs sm:flex-col sm:text-center"
              >
                <img
                  src={item.img}
                  alt={item.name}
                  className="h-14 w-14 shrink-0 rounded-xl bg-white object-contain p-1 shadow-xs"
                />
                <div className="min-w-0">
                  <p
                    style={{ color: item.accent }}
                    className="font-display text-sm font-extrabold leading-tight"
                  >
                    {item.name}
                  </p>
                  <span
                    style={{ backgroundColor: item.accent }}
                    className="mt-1 inline-block rounded-full px-2.5 py-0.5 text-[10.5px] font-extrabold text-white"
                  >
                    {item.size}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  const isPart1 = kind === 'storage-devices-part1';
  const devices = isPart1
    ? [
        {
          name: 'Hard Disk (HDD)',
          size: '250 GB – 3 TB',
          text: 'The most important secondary storage device, usually fixed inside the CPU box (external hard disks are also used for backups). Stores the operating system, software applications, and all files and folders. Capacity ranges from 250 GB to 3 TB.',
          img: '/images/comp1-vec-harddisk.svg',
          bg: '#F3EEFF',
          ring: '#D1C4FF',
          accent: '#5D3FE0',
        },
        {
          name: 'Compact Disc (CD)',
          size: '700 MB',
          text: 'Stores up to 700 MB of pictures, sounds, and video clips. Two main types: CD-R (Recordable — write once only) and CD-RW (Rewritable — erase and rewrite).',
          img: '/images/comp1-vec-cd.svg',
          bg: '#E8F8F6',
          ring: '#A8E0D8',
          accent: '#1D7A74',
        },
        {
          name: 'Digital Versatile Disc (DVD)',
          size: '4.7 GB (9.4 GB double-sided)',
          text: 'Looks like a CD but holds much more — up to 4.7 GB (a double-sided DVD can store up to 9.4 GB). Widely used for movies and storing data.',
          img: '/images/comp1-vec-dvd.svg',
          bg: '#FFF3E8',
          ring: '#FFCFA3',
          accent: '#C45B1A',
        },
      ]
    : [
        {
          name: 'Blu-ray Disc',
          size: '25 GB',
          text: 'Higher capacity than a DVD — holds up to 25 GB of high-quality video and audio. Uses a blue-violet laser to read and write data.',
          img: '/images/comp1-vec-bluray.svg',
          bg: '#E8F1FF',
          ring: '#B5CEFA',
          accent: '#2463B8',
        },
        {
          name: 'Pen Drive (USB Flash Drive)',
          size: '4 GB – 512 GB',
          text: 'Small, compact, durable, and keeps data safe. Plugs into the USB port; capacity ranges from 4 GB to 512 GB, and data can be rewritten any number of times. Kingston Technology Corporation launched a 1 TB USB flash drive in 2013.',
          img: '/images/comp1-vec-pendrive.jpg',
          bg: '#FFF0ED',
          ring: '#F8BEB6',
          accent: '#C9413D',
        },
        {
          name: 'Memory Card (Flash Card)',
          size: '2 GB – 512 GB',
          text: 'Used in digital cameras, MP3 players, cell phones, and video game consoles. Capacity ranges from 2 GB to 512 GB; rewritable any number of times.',
          img: '/images/comp1-vec-memorycard.svg',
          bg: '#E7FBF1',
          ring: '#A3E4C2',
          accent: '#176E64',
        },
        {
          name: 'Cloud Storage',
          size: 'Online Storage',
          text: 'Online storage space on the Internet (e.g., Google Drive, Dropbox). Lets you upload and access your data anytime without using computer memory.',
          img: '/images/comp1-vec-cloud.svg',
          bg: '#EAF6FF',
          ring: '#B2DAF7',
          accent: '#1E6DA8',
        },
      ];

  return (
    <div className="mt-4 space-y-3.5">
      {isPart1 && (
        <section className="rounded-[24px] border-2 border-[#C8EDD5] bg-[#F2FBF5] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            STORAGE DEVICES:
          </h3>
          <p className="mt-1 text-[14.5px] leading-[1.6] text-[#2D3748]">
            Secondary storage devices help us save data permanently — e.g., hard disks, CDs, DVDs,
            pen drives, and memory cards (flash cards).
          </p>
        </section>
      )}
      {devices.map((d) => (
        <div
          key={d.name}
          style={{ backgroundColor: d.bg, borderColor: d.ring }}
          className="flex flex-col gap-3.5 rounded-[24px] border-2 p-4 shadow-[0_6px_16px_rgba(31,34,66,0.05)] sm:flex-row sm:items-center"
        >
          <img
            src={d.img}
            alt={d.name}
            className="h-28 w-28 shrink-0 self-center rounded-2xl bg-white object-contain p-1.5 shadow-xs sm:h-24 sm:w-24"
          />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <p
                style={{ color: d.accent }}
                className="font-display text-base font-extrabold leading-tight"
              >
                {d.name}
              </p>
              <span
                style={{ backgroundColor: d.accent }}
                className="rounded-full px-2.5 py-0.5 text-[10.5px] font-extrabold text-white"
              >
                {d.size}
              </span>
            </div>
            <p className="mt-1.5 text-[14.5px] leading-[1.65] text-[#2D3748]">
              {d.text}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
