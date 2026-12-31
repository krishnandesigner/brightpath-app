import type { VisualBlockKey } from '../types/domain';

interface ComputerVisualBlockProps {
  kind: VisualBlockKey;
  activeSegmentId?: string | null;
  registerSectionRef?: (id: string, el: HTMLElement | null) => void;
}

export function ComputerVisualBlock({
  kind,
  activeSegmentId,
  registerSectionRef,
}: ComputerVisualBlockProps) {
  const hl = (...ids: string[]) => (activeSegmentId && ids.includes(activeSegmentId) ? 'bp-reading-active' : '');
  const refFn = (id: string) => (el: HTMLElement | null) => registerSectionRef?.(id, el);
  const multiRef = (...ids: string[]) => (el: HTMLElement | null) => ids.forEach((id) => registerSectionRef?.(id, el));
  if (kind === 'data-info-memory-tree') {
    const examples = [
      {
        num: '1',
        title: 'Departmental Store',
        img: '/images/comp1-ex-store.svg',
        alt: 'Departmental store products and prices organized into a checklist',
        text: 'A departmental store worker keeps the data of all its products including its quantity and price. If the data is organized in a proper manner, he can directly search for the price and the number of available quantity of a particular product.',
        bg: '#FFF6EA',
        ring: '#FFD09A',
        badge: '#D45F1A',
      },
      {
        num: '2',
        title: 'School Admission Form → Identity Card',
        img: '/images/comp1-ex-idcard.svg',
        alt: 'School admission form used to print an identity card',
        text: "At the time of your admission in school, your parents must have filled a form. The form had data as your name, mother's name, father's name and so on. When that data was used to print your identity card, then it becomes an information.",
        bg: '#EEF2FF',
        ring: '#BFCBFF',
        badge: '#4B55E8',
      },
      {
        num: '3',
        title: 'Marksheet → Final Grade',
        img: '/images/comp1-ex-marksheet.svg',
        alt: 'Marksheet data used to calculate a final grade',
        text: 'Your marksheet has data of marks obtained in various subjects. When this data is used to calculate your final grade then it becomes an information.',
        bg: '#EAF9F0',
        ring: '#9FE0B9',
        badge: '#1E824C',
      },
    ];

    return (
      <div className="mt-4 space-y-5">
        {/* 1. DATA AND INFORMATION — Exact textbook text paired directly with visual flow */}
        <section ref={multiRef('p-0', 'p-1')} className={`rounded-[26px] border-2 border-[#E4E8FA] bg-gradient-to-br from-[#F4F1FF] via-white to-[#EDF9F2] p-4 shadow-[0_8px_22px_rgba(92,66,214,0.06)] ${hl('p-0', 'p-1')}`}>
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            DATA AND INFORMATION
          </h3>
          <p className="mt-1.5 text-[15px] leading-[1.7] text-[#2D3748]">
            The collected facts and figures is known as{' '}
            <strong className="rounded bg-[#EDE8FF] px-1.5 py-0.5 text-[#4D34C7]">data</strong>.
            When the data is presented in an organized form, it answers certain questions.
            Similarly, the answers you get from the collected data is known as{' '}
            <strong className="rounded bg-[#E4F8EC] px-1.5 py-0.5 text-[#1A6E3C]">
              information
            </strong>
            .
          </p>
          <p className="mt-2 text-[15px] leading-[1.7] text-[#2D3748]">
            A computer processes data, which is a collection of facts, concepts or instructions
            given by the user. Data is the input you give to a computer. The computer works on the
            input data and gives output. The output we get from the computer is known as
            information.
          </p>

          {/* Animated IPO Flow illustration */}
          <img
            src="/images/comp1-ex-ipo.svg"
            alt="Data flows into the computer and comes out as organized information"
            className="mt-3.5 h-auto w-full rounded-2xl bg-white shadow-sm ring-1 ring-[#E4DCFF]"
          />

          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3 sm:items-stretch">
            <div className="rounded-2xl bg-white p-3 text-center shadow-sm ring-1 ring-[#DFD8FF]">
              <p className="font-display text-sm font-extrabold text-[#5D3FE0]">Data</p>
              <p className="text-[11px] font-semibold text-[#5A607F]">
                The input you give to a computer
              </p>
            </div>
            <div className="rounded-2xl bg-[#6F52F5] p-3 text-center text-white shadow-md">
              <p className="font-display text-sm font-extrabold">Computer</p>
              <p className="text-[11px] font-semibold text-white/90">
                Works on the input data and gives output
              </p>
            </div>
            <div className="rounded-2xl bg-white p-3 text-center shadow-sm ring-1 ring-[#B5E8C8]">
              <p className="font-display text-sm font-extrabold text-[#1E824C]">
                Information
              </p>
              <p className="text-[11px] font-semibold text-[#5A607F]">
                The output we get from the computer
              </p>
            </div>
          </div>
        </section>

        {/* 2. Some examples of data and information — exact text with custom vector illustrations */}
        <section ref={refFn('p-2')} className={`space-y-3 ${hl('p-2')}`}>
          <h3 className="font-display text-sm font-extrabold text-[#C45B1A]">
            Some examples of data and information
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
                <p className="mt-1.5 text-[14.5px] leading-[1.65] text-[#2D3748]">
                  {ex.text}
                </p>
              </div>
            </div>
          ))}
        </section>

      </div>
    );
  }

  if (kind === 'computer-memory-tree') {
    const secondaryDevices = [
      { img: '/images/comp1-vec-harddisk.svg', label: 'Hard Disk', ring: '#CFC2FF' },
      { img: '/images/comp1-vec-cd.svg', label: 'Compact Disc', ring: '#A8E0D8' },
      { img: '/images/comp1-vec-dvd.svg', label: 'Digital Versatile Disc', ring: '#FFCFA3' },
      { img: '/images/comp1-vec-bluray.svg', label: 'Blu-ray Disc', ring: '#B5CEFA' },
      { img: '/images/comp1-vec-pendrive.jpg', label: 'USB Flash Drive', ring: '#F8BEB6' },
      { img: '/images/comp1-vec-memorycard.svg', label: 'Memory Card', ring: '#A3E4C2' },
    ];

    return (
      <div className="mt-4 space-y-4">
        {/* Exact textbook MEMORY definition card */}
        <section ref={refFn('p-0')} className={`rounded-[26px] border-[3px] border-[#F6B4C4] bg-gradient-to-r from-[#FFF0F4] via-white to-[#F2EEFF] p-4 shadow-[0_8px_22px_rgba(232,91,123,0.10)] sm:p-5 ${hl('p-0')}`}>
          <span className="inline-block rounded-full bg-[#E85B7B] px-3.5 py-0.5 font-display text-xs font-extrabold uppercase tracking-wider text-white shadow-xs">
            MEMORY
          </span>
          <p className="mt-2 text-[15.5px] leading-[1.7] text-[#2D3748]">
            Computer memory is the{' '}
            <strong className="rounded bg-[#FFE3EB] px-1.5 py-0.5 text-[#B4274A]">
              hardware of a computer
            </strong>{' '}
            that stores data and information. There are two types of memory—
            <strong className="rounded bg-[#E4F8EC] px-1.5 py-0.5 text-[#1A6E3C]">
              primary memory
            </strong>{' '}
            and{' '}
            <strong className="rounded bg-[#E6F2FF] px-1.5 py-0.5 text-[#1A4E8A]">
              secondary memory
            </strong>
            .
          </p>
        </section>

        {/* Full-page Animated Computer Memory Hierarchy Showcase */}
        <section ref={refFn('p-1')} className={`rounded-[28px] border-[3px] border-[#E0D6FF] bg-gradient-to-b from-white via-[#FAF8FF] to-[#F4F8FF] p-4 shadow-[0_12px_30px_rgba(92,66,214,0.10)] sm:p-5 ${hl('p-1')}`}>
          {/* Root Hub */}
          <div className="flex justify-center">
            <div className="bp-anim-pulse-pill rounded-2xl bg-gradient-to-r from-[#E85B7B] to-[#F06C8A] px-7 py-2.5 font-display text-base font-extrabold text-white shadow-lg sm:text-lg">
              Computer Memory
            </div>
          </div>

          {/* 2-branch split arrow (accurate on both mobile & desktop) */}
          <img
            src="/images/comp1-mem-branch.svg"
            alt=""
            aria-hidden="true"
            className="mx-auto block h-auto w-full max-w-[440px]"
          />

          {/* Mobile-only side-by-side branch targets matching the two arrows */}
          <div className="mb-4 grid grid-cols-2 gap-3 md:hidden">
            <div className="rounded-xl bg-[#1E824C] px-2.5 py-2 text-center font-display text-[11px] font-extrabold uppercase tracking-wide text-white shadow-xs">
              Primary Memory
            </div>
            <div className="rounded-xl bg-[#1E6DA8] px-2.5 py-2 text-center font-display text-[11px] font-extrabold uppercase tracking-wide text-white shadow-xs">
              Secondary Memory
            </div>
          </div>

          {/* Balanced Two Main Branches */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            {/* PRIMARY MEMORY — balanced stacked hero tiles (no empty gap!) */}
            <div className="flex flex-col rounded-[26px] border-[3px] border-[#7FD69D] bg-gradient-to-b from-[#E6F9ED] to-[#F3FCF6] p-4 shadow-sm md:col-span-5">
              <div className="mb-3 rounded-xl bg-[#1E824C] px-3 py-2 text-center font-display text-xs font-extrabold uppercase tracking-wider text-white shadow-xs">
                Primary Memory
              </div>
              <div className="grid flex-1 grid-cols-2 gap-3 md:grid-cols-1">
                <div className="flex flex-col items-center justify-center rounded-2xl bg-white p-3.5 text-center shadow-md ring-2 ring-[#BFE8CD]">
                  <div className="aspect-[4/3] w-full max-w-[160px] overflow-hidden rounded-xl bg-[#EFFAF3] shadow-xs">
                    <img
                      src="/images/comp1-vec-rom.jpg"
                      alt="Read-Only Memory (ROM)"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="mt-2.5 font-display text-xs font-extrabold leading-snug text-[#125429] md:text-sm">
                    Read-Only Memory (ROM)
                  </p>
                </div>

                <div className="flex flex-col items-center justify-center rounded-2xl bg-white p-3.5 text-center shadow-md ring-2 ring-[#B3DCF8]">
                  <div className="aspect-[4/3] w-full max-w-[160px] overflow-hidden rounded-xl bg-[#EEF7FF] shadow-xs">
                    <img
                      src="/images/comp1-vec-ram.svg"
                      alt="Random Access Memory (RAM)"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="mt-2.5 font-display text-xs font-extrabold leading-snug text-[#0B4A75] md:text-sm">
                    Random Access Memory (RAM)
                  </p>
                </div>
              </div>
            </div>

            {/* SECONDARY MEMORY — balanced big animated grid */}
            <div className="flex flex-col rounded-[26px] border-[3px] border-[#88C6F4] bg-gradient-to-b from-[#E5F2FF] to-[#F4F9FF] p-4 shadow-sm md:col-span-7">
              <div className="mb-3 rounded-xl bg-[#1E6DA8] px-3 py-2 text-center font-display text-xs font-extrabold uppercase tracking-wider text-white shadow-xs">
                Secondary Memory
              </div>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {secondaryDevices.map((d) => (
                  <div
                    key={d.label}
                    style={{ borderColor: d.ring }}
                    className="flex flex-col items-center rounded-2xl border-2 bg-white p-2.5 text-center shadow-sm"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F8FAFF]">
                      <img
                        src={d.img}
                        alt={d.label}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <p className="mt-1.5 font-display text-[11.5px] font-extrabold leading-tight text-[#1F2242]">
                      {d.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Wide Cloud Storage hero tile */}
              <div className="mt-2.5 flex items-center justify-center gap-3.5 rounded-2xl border-2 border-[#B2DAF7] bg-white px-4 py-2.5 shadow-sm">
                <div className="aspect-[4/3] w-20 shrink-0 overflow-hidden rounded-xl bg-[#EAF6FF]">
                  <img
                    src="/images/comp1-vec-cloud.svg"
                    alt="Cloud Storage"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="font-display text-sm font-extrabold text-[#1E6DA8]">
                  Cloud Storage
                </p>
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
        full: 'Programmable Read-Only Memory (PROM)',
        desc: 'In this type of ROM, the contents of the memory can be modified by a programmer only once.',
        img: '/images/comp1-ex-prom.svg',
        bg: '#F3EEFF',
        ring: '#C9BAFF',
        accent: '#5D3FE0',
      },
      {
        code: 'EPROM',
        full: 'Erasable Programmable Read-Only Memory (EPROM)',
        desc: 'This is programmable read-only memory. Data on this can be erased by exposing a part of the chip to strong ultraviolet light. Data can then be rewritten on it.',
        img: '/images/comp1-ex-eprom.svg',
        bg: '#FFF0F7',
        ring: '#F6B8D8',
        accent: '#B42E72',
      },
      {
        code: 'EEPROM',
        full: 'Electrically Erasable Programmable Read-Only Memory (EEPROM)',
        desc: 'A programmable read-only memory on which data can be erased or rewritten using an electrical charge is known as EEPROM.',
        img: '/images/comp1-ex-eeprom.svg',
        bg: '#E8F4FF',
        ring: '#A8D4FF',
        accent: '#1E6DA8',
      },
    ];

    return (
      <div className="mt-4 space-y-4">
        {/* Primary Memory exact text */}
        <section ref={refFn('p-0')} className={`rounded-[26px] border-2 border-[#C8EDD5] bg-[#F2FBF5] p-4 shadow-sm ${hl('p-0')}`}>
          <h3 className="font-display text-sm font-extrabold text-[#2E7D4F]">
            Primary Memory
          </h3>
          <p className="mt-1.5 text-[15px] leading-[1.7] text-[#2D3748]">
            Primary memory stores programs and instructions that can be directly read by the CPU.
            Primary memory is also called the main or internal memory. It is the built-in memory.
            Primary memory is of two types — Read-Only Memory (ROM) and Random Access Memory (RAM).
          </p>
        </section>

        {/* ROM exact text paired right with ROM illustration */}
        <section ref={refFn('p-1')} className={`flex flex-col gap-4 rounded-[26px] border-2 border-[#BFE8CD] bg-white p-4 shadow-sm sm:flex-row sm:items-center ${hl('p-1')}`}>
          <img
            src="/images/comp1-vec-rom.jpg"
            alt="Read-Only Memory (ROM)"
            className="h-36 w-full shrink-0 rounded-2xl object-cover shadow-xs sm:h-32 sm:w-40"
          />
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-sm font-extrabold text-[#125429]">
              Read-Only Memory (ROM)
            </h3>
            <p className="mt-1.5 text-[14.5px] leading-[1.65] text-[#2D3748]">
              The ROM is located on a circuit board known as the motherboard of the computer. ROM
              contains programs and instructions that a computer needs to operate. As its name
              indicates, the data stored in ROM can only be read. It cannot be changed. ROM retains
              its contents even after the computer is turned off. That is why ROM is called{' '}
              <strong className="rounded bg-[#E4F8EC] px-1.5 py-0.5 text-[#125429]">
                permanent or non-volatile memory
              </strong>
              .
            </p>
          </div>
        </section>

        {/* Types of ROM exact text */}
        <section ref={refFn('p-2')} className={`space-y-2.5 ${hl('p-2')}`}>
          <p className="text-[14.5px] font-semibold text-[#2D3748]">
            There are several types of ROM that are used in computers. Some of these types are:
          </p>
          {romTypes.map((t, idx) => (
            <div
              key={t.code}
              ref={refFn(`p-${idx + 3}`)}
              style={{ backgroundColor: t.bg, borderColor: t.ring }}
              className={`flex flex-col gap-3 rounded-[22px] border-2 p-3.5 shadow-sm sm:flex-row sm:items-center ${hl(`p-${idx + 3}`)}`}
            >
              <img
                src={t.img}
                alt={t.code}
                className="h-24 w-full shrink-0 rounded-2xl bg-white object-contain p-1 shadow-xs sm:h-20 sm:w-32"
              />
              <div className="min-w-0 flex-1">
                <p style={{ color: t.accent }} className="font-display text-sm font-extrabold">
                  {t.full}
                </p>
                <p className="mt-1 text-[14.5px] leading-[1.6] text-[#2D3748]">{t.desc}</p>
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
        <section ref={refFn('p-0')} className={`flex flex-col gap-4 rounded-[26px] border-2 border-[#B3DCF8] bg-[#F2F9FF] p-4 shadow-sm sm:flex-row sm:items-center ${hl('p-0')}`}>
          <img
            src="/images/comp1-vec-ram.svg"
            alt="Random Access Memory (RAM)"
            className="h-32 w-full shrink-0 rounded-2xl bg-white object-contain p-1 shadow-xs sm:h-28 sm:w-40"
          />
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-sm font-extrabold text-[#0B4A75]">
              Random Access Memory (RAM)
            </h3>
            <p className="mt-1.5 text-[14.5px] leading-[1.65] text-[#2D3748]">
              RAM is a type of computer memory where the programs and data currently in use are
              kept. It allows the CPU to access data randomly and quickly. Data is stored
              temporarily in RAM. It requires power to keep the data on RAM accessible. If the
              computer is switched off, all the data contained in RAM is lost. So, before switching
              off a computer, the data has to be saved onto a permanent storage device. That is why
              RAM is called{' '}
              <strong className="rounded bg-[#E0F2FF] px-1.5 py-0.5 text-[#0B4A75]">
                temporary or volatile memory
              </strong>
              .
            </p>
          </div>
        </section>

        {/* Table 1.1 Differences between RAM and ROM — exact textbook wording */}
        <section ref={refFn('p-1')} className={`space-y-2.5 ${hl('p-1')}`}>
          <h3 className="font-display text-sm font-extrabold text-[#2E7D4F]">
            Table 1.1 Differences between RAM and ROM
          </h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-[24px] bg-[#E8F8EF] p-4 ring-2 ring-[#94DCAA] shadow-sm">
              <div className="flex items-center gap-2.5">
                <img
                  src="/images/comp1-vec-rom.jpg"
                  alt="ROM"
                  className="h-12 w-12 rounded-xl object-cover shadow-xs"
                />
                <p className="font-display text-sm font-extrabold text-[#125429]">ROM</p>
              </div>
              <ul className="mt-2.5 space-y-2 text-[13.5px] leading-[1.55] text-[#1E3B2B]">
                <li>
                  <strong>Storage:</strong> ROM stores data permanently and does not lose it even
                  when the computer is turned off.
                </li>
                <li>
                  <strong>Nature:</strong> It is known as non-volatile memory.
                </li>
                <li>
                  <strong>Use:</strong> It is used by the CPU only to read data.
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
                <p className="font-display text-sm font-extrabold text-[#0B4A75]">RAM</p>
              </div>
              <ul className="mt-2.5 space-y-2 text-[13.5px] leading-[1.55] text-[#123854]">
                <li>
                  <strong>Storage:</strong> RAM stores data temporarily and loses it when the
                  computer is turned off.
                </li>
                <li>
                  <strong>Nature:</strong> It is known as volatile memory.
                </li>
                <li>
                  <strong>Use:</strong> It is used by the CPU either to read data from it or to
                  write data onto it.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Secondary Memory exact text paired with device icons */}
        <section ref={refFn('p-2')} className={`rounded-[24px] border-2 border-[#C7DCFF] bg-white p-4 shadow-sm ${hl('p-2')}`}>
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
                Secondary Memory
              </h3>
              <p className="mt-1 text-[14.5px] leading-[1.65] text-[#2D3748]">
                Secondary memory stores data permanently until it is deleted or overwritten. The
                data stored in this memory can be saved for later use. Secondary memory does not
                get erased when the computer is shut down. Secondary memory is also called
                auxiliary memory or external memory. Internal memory has a limited storage capacity
                therefore, secondary memory is required.
              </p>
            </div>
          </div>
        </section>

        {/* Info Box — Cache memory exact text with animated chip bridge */}
        <section ref={refFn('p-3')} className={`rounded-[26px] border-[3px] border-[#B4A0FF] bg-gradient-to-br from-[#F4F0FF] via-white to-[#EEF7FF] p-4 shadow-[0_10px_24px_rgba(93,63,224,0.12)] ${hl('p-3')}`}>
          <span className="inline-block rounded-full bg-[#5D3FE0] px-3 py-0.5 font-display text-xs font-extrabold text-white shadow-xs">
            Info Box
          </span>
          <p className="mt-2 text-[15px] leading-[1.65] text-[#2D3748]">
            There is a third type of memory known as{' '}
            <strong className="rounded bg-[#EDE8FF] px-1.5 py-0.5 text-[#4D34C7]">
              cache memory
            </strong>
            . Cache memory is a{' '}
            <strong className="rounded bg-[#E0F2FF] px-1.5 py-0.5 text-[#0B4A75]">
              temporary memory
            </strong>{' '}
            used to store data that is likely to be used again. It is located between the CPU and
            the main memory. It can be accessed very quickly due to its{' '}
            <strong className="rounded bg-[#FFF2CC] px-1.5 py-0.5 text-[#8A5A00]">
              high speed
            </strong>
            .
          </p>
          <img
            src="/images/comp1-info-cache.svg?v=2"
            alt="Animated diagram showing Cache Memory located between CPU and Main Memory"
            className="mt-3.5 h-auto w-full rounded-2xl bg-white shadow-sm ring-1 ring-[#E2DCFF]"
          />
        </section>
      </div>
    );
  }

  if (kind === 'storage-units-ladder') {
    const units = [
      { label: 'Byte', val: '1 byte = 8 bits', color: '#2B7FFF', width: '66%' },
      { label: 'Kilobyte (KB)', val: '1 KB = 1024 bytes', color: '#249456', width: '75%' },
      { label: 'Megabyte (MB)', val: '1 MB = 1024 KB', color: '#F5B400', width: '83%' },
      { label: 'Gigabyte (GB)', val: '1 GB = 1024 MB', color: '#F97A2B', width: '92%' },
      { label: 'Terabyte (TB)', val: '1 TB = 1024 GB', color: '#E04F5F', width: '100%' },
    ];
    return (
      <div className="mt-4 space-y-4">
        {/* DATA STORAGE UNITS exact text */}
        <section ref={multiRef('p-0', 'p-1')} className={`rounded-[26px] border-2 border-[#DDD1FF] bg-[#F8F6FF] p-4 shadow-sm ${hl('p-0', 'p-1')}`}>
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            DATA STORAGE UNITS
          </h3>
          <p className="mt-1.5 text-[14.5px] leading-[1.65] text-[#2D3748]">
            Different units of measurements are used to measure distance, weight, and so on.
            Similarly, computer memory is measured in binary digits or bits. A computer can only
            understand two digits, <strong>0 and 1</strong>. These are called binary digits. All
            instructions given to a computer are converted into binary digits before being
            processed.
          </p>
          <p className="mt-2 text-[14.5px] leading-[1.65] text-[#2D3748]">
            The memory of a computer is represented in bytes, where <strong>1 byte = 8 bits</strong>
            . A byte is the memory needed to store a single letter or a number. There are other
            larger units of computer memory. The relationship between the different units of
            computer memory is given below.
          </p>
        </section>

        {/* Table 1.2 exact text + visual ladder */}
        <section ref={multiRef('p-2', 'p-3')} className={`rounded-[26px] border-2 border-[#E5DCFF] bg-white p-4 shadow-[0_8px_24px_rgba(92,66,214,0.08)] ${hl('p-2', 'p-3')}`}>
          <p className="mb-3 text-center font-display text-sm font-extrabold text-[#1F2242]">
            Table 1.2 Relationship between different units of computer memory
          </p>
          <div className="space-y-2">
            {units.map((u, idx) => (
              <div key={u.label} className="flex items-center gap-2">
                <div
                  style={{
                    width: u.width,
                    backgroundColor: u.color,
                    animationDelay: `${idx * 0.28}s`,
                  }}
                  className="bp-anim-ladder flex flex-wrap items-center justify-between gap-2 rounded-full px-3.5 py-2 text-white shadow-xs"
                >
                  <span className="font-display text-xs font-extrabold">{u.label}</span>
                  <span className="rounded-full bg-white/25 px-2 py-0.5 text-[10.5px] font-extrabold">
                    {u.val}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-3.5 rounded-2xl bg-[#FFF6D6] px-3.5 py-2.5 text-[14px] leading-[1.6] text-[#4A3500]">
            Megabyte and Gigabyte are the most commonly used units of memory. The RAM of new
            computers nowadays is usually between 4 GB and 8 GB. Earlier computers had much lesser
            RAM.
          </p>
        </section>

        {/* Info Box — Binary system exact text paired with Off (0) / On (1) illustration */}
        <section ref={refFn('p-4')} className={`flex flex-col gap-4 rounded-[26px] border-2 border-[#B3DCF8] bg-[#F2F9FF] p-4 shadow-sm sm:flex-row sm:items-center ${hl('p-4')}`}>
          <img
            src="/images/comp1-ex-binary.svg"
            alt="Off (0) and On (1) states representing one bit"
            className="h-28 w-full shrink-0 rounded-2xl bg-white object-contain p-1 shadow-xs sm:h-24 sm:w-44"
          />
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-sm font-extrabold text-[#0B4A75]">Info Box</h3>
            <p className="mt-1 text-[14.5px] leading-[1.65] text-[#2D3748]">
              The binary system (digits 0 and 1) is the basis of the modern technology of
              electronic computers. A computer&apos;s memory is made up of small elements that may
              be in two states—off or on, which are associated with digits 0 and 1. Such an element
              is said to represent one bit, that is, binary digit.
            </p>
          </div>
        </section>
      </div>
    );
  }

  if (kind === 'flashback-lab') {
    const flashbackBullets = [
      'The input given to a computer is called data. The output obtained from a computer is called information.',
      'Computer memory is of two types: primary memory and secondary memory.',
      'Primary memory stores programs and instructions that can be directly read by the CPU.',
      'Secondary memory stores data permanently until it is deleted or overwritten.',
      'The digits 0 and 1 are known as binary digits or bits.',
      'Cloud is an online storage for data and can be accessed anytime.',
    ];
    const insertSteps = [
      'Ask your teacher to help you in identifying the USB port present on the CPU.',
      'Insert the pen drive into the USB port with the help of the teacher.',
      'After it is inserted, a pen drive icon appears on the notification area as shown in the image.',
      'The Autoplay dialog box appears after the pen drive is inserted. Click on the Open folder to view files option to open the files/folders stored in the pen drive.',
    ];
    const ejectSteps = [
      'We should not directly pull out the pen drive from the USB port.',
      'To remove the pen drive, right-click on the pen drive icon on the notification bar. A rectangular pop-up appears as shown in the image below.',
      'Click on the Eject Cruzer Blade* option to safely remove the pen drive.',
      'After doing so, a notification stating Safe to Remove Hardware pops-up. Now, it is safe to pull out the pen drive.',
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
        size: '512 GB',
        img: '/images/comp1-vec-pendrive.jpg',
        bg: '#FFF1EE',
        ring: '#F8BEB6',
        accent: '#C9413D',
      },
    ];

    return (
      <div className="mt-4 space-y-4">
        {/* Flashback — exact 6 bullets with wide animated recap banner */}
        <section ref={refFn('p-0')} className={`rounded-[24px] border-2 border-[#FFE19A] bg-[#FFF9E8] p-4 shadow-sm ${hl('p-0')}`}>
          <h3 className="font-display text-sm font-extrabold text-[#9A6700]">Flashback</h3>
          <img
            src="/images/comp1-lab-flashback.svg?v=2"
            alt="Animated recap of binary digits, CPU memory chip, and cloud storage"
            className="mt-3 h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#FFE8AD]"
          />
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[14.5px] leading-[1.6] text-[#2D3748]">
            {flashbackBullets.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        {/* Lab Activity — Inserting a pen drive */}
        <section ref={refFn('p-1')} className={`rounded-[24px] border-2 border-[#BFE0FF] bg-[#F0F8FF] p-4 shadow-sm ${hl('p-1')}`}>
          <div>
            <p className="font-display text-[11px] font-extrabold uppercase tracking-wide text-[#2B7FFF]">
              Lab Activity · A. Using a pen drive
            </p>
            <h3 className="font-display text-sm font-extrabold text-[#1A4E8A]">
              Inserting a pen drive
            </h3>
          </div>
          <img
            src="/images/comp1-lab-insert.svg?v=2"
            alt="Animated pen drive inserting into the CPU USB port"
            className="mt-3 h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#D4EAFF]"
          />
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

        {/* Removing a pen drive */}
        <section ref={refFn('p-2')} className={`rounded-[24px] border-2 border-[#B7E9CC] bg-[#EFFCF4] p-4 shadow-sm ${hl('p-2')}`}>
          <h3 className="font-display text-sm font-extrabold text-[#1E7A45]">
            Removing a pen drive
          </h3>
          <img
            src="/images/comp1-lab-eject.svg?v=2"
            alt="Animated safe eject followed by removing the pen drive from the USB port"
            className="mt-3 h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#C9F0DA]"
          />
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
          <p className="mt-2.5 rounded-xl bg-white/80 px-3 py-2 text-[13px] font-semibold text-[#1E4F33]">
            Here, a Cruzer blade pen drive is used. Different pen drive will show a different brand
            name.
          </p>
        </section>

        {/* B. Identify the following storage devices — Prominent, high-memory showcase */}
        <section ref={refFn('p-3')} className={`rounded-[28px] border-2 border-[#94DCAA] bg-gradient-to-br from-[#F3FCF6] via-white to-[#EEF5FF] p-4 shadow-[0_10px_28px_rgba(36,148,86,0.12)] sm:p-5 ${hl('p-3')}`}>
          <div className="mb-4 rounded-2xl bg-gradient-to-r from-[#1E824C] to-[#249456] px-4 py-3 text-white shadow-sm">
            <h3 className="font-display text-sm font-extrabold leading-snug sm:text-[15px]">
              Identify the following storage devices and state their maximum storage capacity in the
              space provided.
            </h3>
          </div>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            {identifyItems.map((item) => (
              <div
                key={item.name}
                style={{ backgroundColor: item.bg, borderColor: item.accent }}
                className="flex items-center gap-4 rounded-[24px] border-[3px] p-3.5 shadow-[0_8px_20px_rgba(31,34,66,0.10)] sm:flex-col sm:p-4 sm:text-center"
              >
                <div className="aspect-[4/3] w-28 shrink-0 overflow-hidden rounded-2xl bg-white shadow-md ring-2 ring-white sm:w-full">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1 sm:w-full">
                  <p
                    style={{ color: item.accent }}
                    className="font-display text-lg font-extrabold leading-tight sm:text-base"
                  >
                    {item.name}
                  </p>
                  <span
                    style={{ backgroundColor: item.accent }}
                    className="bp-anim-pulse-pill mt-2 inline-block rounded-full px-4 py-1.5 font-display text-base font-extrabold tracking-wide text-white shadow-md sm:text-[15px]"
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
          name: 'Hard disk',
          size: '250 GB to 3 TB',
          text: 'A hard disk, also known as hard disk drive, is the most important secondary storage device of a computer. In a computer, the hard disk stores the operating system, software applications and all the files and folders. It is usually fixed inside the CPU box. But, it can also be attached externally to a computer to store additional data or to take a backup of the data. Such a hard disk is called an external hard disk. A hard disk has a large data storage capacity. The storage capacity of a hard disk ranges from 250 GB to 3 TB.',
          img: '/images/comp1-vec-harddisk.svg',
          bg: '#F3EEFF',
          ring: '#D1C4FF',
          accent: '#5D3FE0',
        },
        {
          name: 'Compact disc',
          size: '700 MB',
          text: 'A compact disc (CD) is a commonly used storage device. It can store up to 700 MB of data. It can store pictures, sounds and video clips. A CD is mainly of two types: CD-R and CD-RW. CD-R (Compact Disc – Recordable) is a recordable CD. Data can be written to this CD only once. This CD cannot be used for rewriting. CD-RW (Compact Disc – Rewritable) is a rewritable CD. Data can be rewritten to this CD after erasing the stored data.',
          img: '/images/comp1-vec-cd.svg',
          bg: '#E8F8F6',
          ring: '#A8E0D8',
          accent: '#1D7A74',
        },
        {
          name: 'Digital Versatile Disc',
          size: '4.7 GB',
          text: 'A digital versatile disc (DVD) looks like a CD, but can hold much more data than it. A DVD can store up to 4.7 GB of data. Today, DVDs are widely used for watching movies and storing data.',
          img: '/images/comp1-vec-dvd.svg',
          bg: '#FFF3E8',
          ring: '#FFCFA3',
          accent: '#C45B1A',
        },
      ]
    : [
        {
          name: 'Blu-ray disc',
          size: '25 GB',
          text: 'A Blu-ray disc has a higher data storage capacity than a DVD. It can hold up to 25 GB of data. It stores high quality video and audio. A blu-ray disc uses a blue-violet laser to read and write data.',
          img: '/images/comp1-vec-bluray.svg',
          bg: '#E8F1FF',
          ring: '#B5CEFA',
          accent: '#2463B8',
        },
        {
          name: 'Pen drive',
          size: '4 GB to 512 GB',
          text: 'A pen drive or USB is a small and compact storage device. It can store a large amount of data. Its storage capacity ranges from 4 GB to 512 GB. It is also known as USB flash drive. A USB flash drive is simply inserted into the USB port of a computer. It is a durable device. It keeps the data safe and secure. You can rewrite data onto it any number of times.',
          img: '/images/comp1-vec-pendrive.jpg',
          bg: '#FFF0ED',
          ring: '#F8BEB6',
          accent: '#C9413D',
        },
        {
          name: 'Memory card',
          size: '2 GB to 512 GB',
          text: 'Memory card (also known as flash card) is a storage device used to store photos, videos or other data. Memory cards are commonly used in digital cameras, MP3 players, cell phones, video game consoles and so on. The storage capacity of a memory card ranges from 2 GB to 512 GB. Data can re-written onto a memory card any number of times.',
          img: '/images/comp1-vec-memorycard.svg',
          bg: '#E7FBF1',
          ring: '#A3E4C2',
          accent: '#176E64',
        },
        {
          name: 'Cloud storage',
          size: 'Online storage',
          text: 'The internal and external storage devices of your computer have a specific amount of space. Once the storage space of a device is filled up, you cannot add any more data on it. This is where you can use cloud storage. Cloud is an online storage space for data. You can upload your data on the cloud without using the computer memory. Cloud saves your data on the Internet and you can access it anytime.',
          img: '/images/comp1-vec-cloud.svg',
          bg: '#EAF6FF',
          ring: '#B2DAF7',
          accent: '#1E6DA8',
        },
      ];

  return (
    <div className="mt-4 space-y-3.5">
      {isPart1 && (
        <section ref={refFn('p-0')} className={`rounded-[24px] border-2 border-[#C8EDD5] bg-[#F2FBF5] p-4 shadow-sm ${hl('p-0')}`}>
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            STORAGE DEVICES
          </h3>
          <p className="mt-1 text-[14.5px] leading-[1.65] text-[#2D3748]">
            Various storage devices connected to a computer help us to save data permanently. They
            are called secondary storage devices. Some examples of secondary storage devices are
            hard disks, CDs, DVDs, Pen drives and memory cards (also known as flash cards).
          </p>
        </section>
      )}
      {devices.map((d, idx) => {
        const segId = isPart1 ? `p-${idx + 1}` : idx === 0 ? 'p-0' : idx === 1 ? 'p-1' : idx === 2 ? 'p-3' : 'p-4';
        return (
        <div
          key={d.name}
          ref={refFn(segId)}
          style={{ backgroundColor: d.bg, borderColor: d.ring }}
          className={`flex flex-col gap-3.5 rounded-[24px] border-2 p-4 shadow-[0_6px_16px_rgba(31,34,66,0.05)] sm:flex-row sm:items-center ${hl(segId)}`}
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
                className="bp-anim-pulse-pill rounded-full px-2.5 py-0.5 text-[10.5px] font-extrabold text-white"
              >
                {d.size}
              </span>
            </div>
            <p className="mt-1.5 text-[14.5px] leading-[1.65] text-[#2D3748]">{d.text}</p>
          </div>
        </div>
        );
      })}
      {isPart1 ? (
        <section ref={refFn('p-4')} className={`flex flex-col gap-3 rounded-[24px] border-[3px] border-[#6BB8FF] bg-gradient-to-r from-[#EBF5FF] via-white to-[#EEF7FF] p-4 shadow-[0_8px_20px_rgba(36,99,184,0.10)] sm:flex-row sm:items-center ${hl('p-4')}`}>
          <img
            src="/images/comp1-vec-dvd.svg"
            alt="Double-sided DVD"
            className="h-20 w-24 shrink-0 self-center rounded-2xl bg-white object-cover shadow-xs ring-2 ring-[#CFE4FF]"
          />
          <div className="min-w-0 flex-1">
            <span className="inline-block rounded-full bg-[#1E6DA8] px-3 py-0.5 font-display text-xs font-extrabold text-white">
              BrightPath Cool Tip
            </span>
            <p className="mt-1.5 text-[14.5px] font-semibold leading-[1.6] text-[#1D3557]">
              There is also a{' '}
              <strong className="rounded bg-[#DCEEFF] px-1.5 py-0.5 text-[#13528A]">
                double-sided DVD
              </strong>{' '}
              available in the market. It can store up to{' '}
              <strong className="bp-anim-pulse-pill inline-block rounded-full bg-[#C45B1A] px-2.5 py-0.5 text-xs font-extrabold text-white">
                9.4 GB
              </strong>{' '}
              of data.
            </p>
          </div>
        </section>
      ) : (
        <section ref={refFn('p-2')} className={`flex flex-col gap-3.5 rounded-[26px] border-[3px] border-[#F5B400] bg-gradient-to-r from-[#FFF6D1] via-[#FFFBF0] to-[#FFECC2] p-4 shadow-[0_10px_24px_rgba(197,138,0,0.16)] sm:flex-row sm:items-center ${hl('p-2')}`}>
          <img
            src="/images/comp1-info-kingston.svg"
            alt="1 TB USB flash drive illustration"
            className="h-24 w-full shrink-0 rounded-2xl bg-white object-contain shadow-md ring-2 ring-[#FFE28A] sm:h-24 sm:w-36"
          />
          <div className="min-w-0 flex-1">
            <span className="inline-block rounded-full bg-[#C47C00] px-3 py-0.5 font-display text-xs font-extrabold text-white shadow-xs">
              Info Box
            </span>
            <p className="mt-2 text-[15px] font-semibold leading-[1.65] text-[#3B2600]">
              <strong className="rounded bg-[#FFE396] px-1.5 py-0.5 text-[#8A4600]">
                Kingston Technology Corporation
              </strong>
              , a leading manufacturer of pen drives, launched a USB flash drive with a capacity of{' '}
              <strong className="bp-anim-pulse-pill inline-block rounded-full bg-[#C9413D] px-2.5 py-0.5 text-xs font-extrabold text-white">
                1 TB
              </strong>{' '}
              in{' '}
              <strong className="bp-anim-pulse-pill inline-block rounded-full bg-[#6F52F5] px-2.5 py-0.5 text-xs font-extrabold text-white">
                2013
              </strong>
              .
            </p>
          </div>
        </section>
      )}
    </div>
  );
}
