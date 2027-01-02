import type { VisualBlockKey } from '../types/domain';

interface ScienceT3Ch2VisualBlockProps {
  kind: VisualBlockKey;
}

export function isSciT3Ch2VisualBlock(kind: VisualBlockKey): boolean {
  return kind.startsWith('sci-t3-c2-');
}

export function ScienceT3Ch2VisualBlock({ kind }: ScienceT3Ch2VisualBlockProps) {
  if (kind === 'sci-t3-c2-matter') {
    return (
      <div className="mt-4 space-y-5">
        <section className="rounded-[26px] border-[3px] border-[#FDE68A] bg-[#FFFBEB] p-4 shadow-sm">
          <p className="text-[15px] leading-[1.75] text-[#2D3748]">
            Look around your room. You will see doors, windows, books, boxes, toys, tumblers,
            water-bottles, balloons, bags, pens, CDs and many other things. All these are made of
            different <strong>materials</strong>. Doors and windows are made of wood, glass or
            metal. Books and boxes are made of paper. Tumblers and bottles are made of glass or
            plastic. CDs and pens are made of plastic. Thus, the things around us are made of
            different materials.
          </p>

          <h3 className="mt-4 font-display text-sm font-extrabold uppercase tracking-wide text-[#92400E]">
            WHAT IS MATTER?
          </h3>
          <p className="mt-1.5 text-[15px] leading-[1.75] text-[#2D3748]">
            <strong>Matter</strong> is anything that occupies space and has weight. All matter in
            the world is made up of <strong>molecules</strong>. Molecules are the smallest
            substances in matter that can exist independently. For example, a drop of water is made
            up of molecules of water.
          </p>

          <h3 className="mt-4 font-display text-sm font-extrabold uppercase tracking-wide text-[#92400E]">
            STATES OF MATTER
          </h3>
          <p className="mt-1.5 text-[15px] leading-[1.75] text-[#2D3748]">
            Matter exists in three states &ndash; <strong>solid</strong>, <strong>liquid</strong>{' '}
            and <strong>gas</strong>.
          </p>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#93C5FD] bg-white p-3 text-center shadow-sm">
          <img
            src="/images/sci-t3-ch2-fig2-1.jpg"
            alt="Fig. 2.1 Things around us are made of different materials"
            className="mx-auto block h-auto w-full rounded-xl object-contain"
          />
          <p className="mt-2 text-xs font-bold text-[#1E40AF]">
            Fig. 2.1 Things around us are made of different materials.
          </p>
        </section>
      </div>
    );
  }

  if (kind === 'sci-t3-c2-states') {
    return (
      <div className="mt-4 space-y-5">
        <section className="rounded-[26px] border-[3px] border-[#93C5FD] bg-[#EFF6FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#1E40AF]">
            Solids
          </h3>
          <p className="mt-1.5 text-[14.5px] leading-[1.72] text-[#2D3748]">
            Hold your pencil tightly. Do you feel its hardness? It is a solid. Solids have a fixed
            shape and a definite <strong>volume</strong>. Solids can be held. This is so because the
            molecules in a solid are tightly packed. They cannot move around. So, solids have:
          </p>
          <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[14.5px] font-semibold text-[#1E3A8A]">
            <li>a fixed shape and</li>
            <li>a fixed volume.</li>
          </ul>
          <p className="mt-2 text-[14.5px] leading-[1.72] text-[#2D3748]">
            However, we can change the shape of some solids by using force. Press a rubber ball. The
            shape of the ball changes.
          </p>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#86EFAC] bg-[#F0FDF4] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#166534]">
            Liquids
          </h3>
          <p className="mt-1.5 text-[14.5px] leading-[1.72] text-[#2D3748]">
            Milk is a liquid. Is it hard? Can you hold it in your hand? No. It does not have a
            fixed shape because the molecules in a liquid are loosely packed and can move around.
            It can be poured into a vessel. Liquids take the shape of the vessel in which they are
            kept. Thus, liquids:
          </p>
          <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[14.5px] font-semibold text-[#166534]">
            <li>have no fixed shape. They take the shape of the container in which they are kept,</li>
            <li>can be poured, and</li>
            <li>can flow.</li>
          </ul>
          <p className="mt-2 text-[14.5px] font-semibold text-[#2D3748]">
            However, liquids have a <strong>fixed volume</strong>.
          </p>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#C4B5FD] bg-[#F5F3FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#5B21B6]">
            Gases
          </h3>
          <p className="mt-1.5 text-[14.5px] leading-[1.72] text-[#2D3748]">
            Try to catch and hold in your hand the smoke of a lighted incense stick. Can you do it?
            No. Can you see the air around you? No. Air is a mixture of gases. Smoke can be seen
            but air cannot be seen. You cannot hold a gas in your hand. When air is filled into a
            balloon it takes up all the space inside the balloon. We can pump more and more air into
            a football. It means more air can be filled into the same space. The smell of a perfume
            spreads quickly from one corner of the room to the other. This is so because the
            molecules in gases are very loosely packed and gases can flow easily. Thus, gases:
          </p>
          <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[14.5px] font-semibold text-[#5B21B6]">
            <li>have no fixed shape,</li>
            <li>have no fixed volume,</li>
            <li>fill the space of the vessel, and</li>
            <li>flow more easily than liquids.</li>
          </ul>
        </section>

        <section className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#FDBA74] bg-[#FFF7ED] p-3.5">
            <h4 className="font-display text-xs font-extrabold uppercase text-[#9A3412]">
              Experiment 1 · Examples
            </h4>
            <p className="mt-1 text-[13.5px] text-[#7C2D12]">
              Draw up a list of some solids, liquids and gases:
            </p>
            <div className="mt-2 grid grid-cols-3 gap-2 rounded-xl bg-white p-2.5 text-center text-xs">
              <div>
                <p className="font-extrabold text-[#9A3412]">SOLIDS</p>
                <p className="mt-1 text-[#374151]">pencil, book, chair</p>
              </div>
              <div>
                <p className="font-extrabold text-[#9A3412]">LIQUIDS</p>
                <p className="mt-1 text-[#374151]">milk, water, tea</p>
              </div>
              <div>
                <p className="font-extrabold text-[#9A3412]">GASES</p>
                <p className="mt-1 text-[#374151]">smoke, oxygen, air</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#FCA5A5] bg-[#FEF2F2] p-3.5">
            <h4 className="font-display text-xs font-extrabold uppercase text-[#991B1B]">
              STATES OF MATTER ARE INTERCHANGEABLE
            </h4>
            <p className="mt-1.5 text-[14px] leading-relaxed text-[#7F1D1D]">
              Solid, liquid and gas are interchangeable states. We have already studied about the
              three forms of water. They are <strong>solid (ice)</strong>,{' '}
              <strong>liquid (water)</strong> and <strong>gas (water vapour)</strong>.
            </p>
          </div>
        </section>
      </div>
    );
  }

  if (kind === 'sci-t3-c2-interchange') {
    return (
      <div className="mt-4 space-y-5">
        <section className="rounded-[26px] border-[3px] border-[#86EFAC] bg-[#F0FDF4] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#166534]">
            Experiment 2 · States of Matter Sequence
          </h3>
          <div className="mt-3 overflow-x-auto rounded-2xl border border-[#BBF7D0] bg-white">
            <table className="w-full min-w-[420px] text-left text-[13.5px] text-[#2D3748]">
              <thead>
                <tr className="bg-[#DCFCE7] text-[11.5px] font-extrabold uppercase text-[#166534]">
                  <th className="px-3 py-2">Step</th>
                  <th className="px-3 py-2">Initial State</th>
                  <th className="px-3 py-2">Heating / Cooling</th>
                  <th className="px-3 py-2">Final State</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCFCE7]">
                <tr>
                  <td className="px-3 py-2 font-bold">A</td>
                  <td className="px-3 py-2">ice</td>
                  <td className="px-3 py-2 font-semibold text-[#C2410C]">heating</td>
                  <td className="px-3 py-2">water</td>
                </tr>
                <tr className="bg-[#F7FEE7]">
                  <td className="px-3 py-2 font-bold">B</td>
                  <td className="px-3 py-2">water</td>
                  <td className="px-3 py-2 font-semibold text-[#C2410C]">heating</td>
                  <td className="px-3 py-2">water vapour</td>
                </tr>
                <tr>
                  <td className="px-3 py-2 font-bold">C</td>
                  <td className="px-3 py-2">water vapour</td>
                  <td className="px-3 py-2 font-semibold text-[#0369A1]">cooling</td>
                  <td className="px-3 py-2">water</td>
                </tr>
                <tr className="bg-[#F7FEE7]">
                  <td className="px-3 py-2 font-bold">D</td>
                  <td className="px-3 py-2">water</td>
                  <td className="px-3 py-2 font-semibold text-[#0369A1]">cooling</td>
                  <td className="px-3 py-2">ice</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-3 rounded-2xl border border-[#BBF7D0] bg-white p-2 text-center">
            <img
              src="/images/sci-t3-ch2-fig2-2.jpg"
              alt="Fig. 2.2 States of matter are interchangeable"
              className="mx-auto block h-auto w-full rounded-xl object-contain"
            />
            <p className="mt-1.5 text-xs font-bold text-[#166534]">
              Fig. 2.2 States of matter are interchangeable.
            </p>
          </div>
        </section>

        <section className="grid gap-4 rounded-[26px] border-[3px] border-[#FDE68A] bg-[#FFFBEB] p-4 shadow-sm sm:grid-cols-[1.2fr_auto] sm:items-center">
          <div className="space-y-2 text-[14.5px] leading-[1.72] text-[#2D3748]">
            <p>
              It is clear from Fig. 2.2 that one form of matter can be changed into another by
              heating or cooling.
            </p>
            <p>
              Take a wax candle. Light it and let it burn (Fig. 2.3). Observe it carefully. What
              happens to the wax after some time?
            </p>
          </div>
          <div className="rounded-2xl border border-[#FDE68A] bg-white p-2 text-center">
            <img
              src="/images/sci-t3-ch2-fig2-3.jpg"
              alt="Fig. 2.3 Solid wax melts on getting heated"
              className="mx-auto block h-28 w-auto rounded-xl object-contain"
            />
            <span className="mt-1 block text-[11px] font-bold text-[#92400E]">
              Fig. 2.3 Solid wax melts on getting heated.
            </span>
          </div>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-dashed border-[#86EFAC] bg-[#F0FDF4] px-4 py-3">
          <p className="text-[13.5px] font-extrabold text-[#166534]">
            🦉 Checkpoint (Page 110): Solids, Liquids &amp; Ice melting!
          </p>
          <span className="rounded-full bg-[#059669] px-3 py-1 text-[11px] font-extrabold text-white">
            Try in Activities → CP
          </span>
        </div>
      </div>
    );
  }

  if (kind === 'sci-t3-c2-dissolving') {
    return (
      <div className="mt-4 space-y-5">
        <section className="rounded-[26px] border-[3px] border-[#93C5FD] bg-[#EFF6FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#1E40AF]">
            DISSOLVING SOLIDS IN WATER
          </h3>
          <div className="mt-2 grid gap-4 sm:grid-cols-[1.2fr_auto] sm:items-center">
            <p className="text-[14.5px] leading-[1.72] text-[#2D3748]">
              <strong>Experiment 3:</strong> Take a beaker half-filled with water. Put some sugar
              into it and stir well. Can you see the sugar now? No. Taste the water. Is it sweet?
              Yes. Why? This is because the sugar has <strong>dissolved</strong> in the water. The
              liquid is now a <strong>sugar solution</strong>. In this solution, sugar is the{' '}
              <strong>solute</strong> and water is the <strong>solvent</strong>. Because sugar
              dissolves easily in water, we say that sugar is <strong>soluble</strong> in water.
            </p>
            <div className="rounded-2xl border border-[#BFDBFE] bg-white p-2 text-center">
              <img
                src="/images/sci-t3-ch2-fig2-4.jpg"
                alt="Fig. 2.4 Sugar dissolves in water"
                className="mx-auto block h-32 w-auto rounded-xl object-contain"
              />
              <span className="mt-1 block text-[11px] font-bold text-[#1E40AF]">
                Fig. 2.4 Sugar dissolves in water.
              </span>
            </div>
          </div>

          <div className="mt-3 grid gap-2 rounded-2xl bg-white p-3 text-center text-[13px] ring-1 ring-[#BFDBFE] sm:grid-cols-3">
            <div>
              <p className="font-extrabold text-[#1E40AF]">SUGAR · solute</p>
              <p className="text-[#4B5563]">(a solid that dissolves in a liquid)</p>
            </div>
            <div>
              <p className="font-extrabold text-[#1E40AF]">+ WATER · solvent</p>
              <p className="text-[#4B5563]">(a liquid in which a solid dissolves)</p>
            </div>
            <div>
              <p className="font-extrabold text-[#059669]">= SWEET WATER · solution</p>
              <p className="text-[#4B5563]">(the solute dissolved in the solvent)</p>
            </div>
          </div>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#C4B5FD] bg-[#F5F3FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#5B21B6]">
            What happens when sugar dissolves in water?
          </h3>
          <p className="mt-1.5 text-[14.5px] leading-[1.72] text-[#2D3748]">
            When we put sugar in water, its molecules scatter throughout the water. They occupy the
            empty spaces in between the molecules of water. This is why sugar seems to disappear
            when it is dissolved in water. The sugar solution does not look different from pure
            water. However, it tastes sweet.
          </p>
          <p className="mt-2 rounded-2xl bg-white p-3 text-[14px] leading-[1.7] text-[#2D3748] ring-1 ring-[#DDD6FE]">
            <strong>Experiment 4:</strong> Take some water in a beaker. Mark the water level by
            pasting a strip of paper outside the beaker. Add three teaspoons of sugar to the water
            and stir well. What happens to the water level in the beaker? <strong>It remains the
            same.</strong> This is because sugar does not take up any extra space. Its molecules
            only fill up the empty spaces between the molecules of water.
          </p>
        </section>
      </div>
    );
  }

  if (kind === 'sci-t3-c2-do-learn') {
    return (
      <div className="mt-4 space-y-4">
        <section className="rounded-[24px] border-2 border-dashed border-[#86EFAC] bg-[#F0FDF4] p-4">
          <h4 className="font-display text-xs font-extrabold uppercase text-[#166534]">
            🧪 Experiment G · Dissolving different solids in water
          </h4>
          <p className="mt-1.5 text-[14px] leading-[1.7] text-[#1E3A2F]">
            Take four glass tumblers marked <strong>A, B, C</strong> and <strong>D</strong>, four
            spoons, water, <strong>sugar</strong> (A), <strong>sand</strong> (B),{' '}
            <strong>salt</strong> (C) and <strong>chalk powder</strong> (D). Stir well and leave
            undisturbed for ten minutes.
          </p>
          <p className="mt-1.5 text-[13.5px] font-bold text-[#166534]">
            In which tumblers can you still see the solid? Try inside <strong>Activities → G</strong>!
          </p>
        </section>

        <section className="rounded-[24px] border-2 border-dashed border-[#93C5FD] bg-[#EFF6FF] p-4">
          <h4 className="font-display text-xs font-extrabold uppercase text-[#1E40AF]">
            🧊 Field Trip H · Visit an ice factory
          </h4>
          <p className="mt-1.5 text-[14px] text-[#1E3A8A]">
            Visit an ice factory to see how ice is manufactured. Write your observations in your
            notebook.
          </p>
        </section>
      </div>
    );
  }

  return null;
}
