import type { VisualBlockKey } from '../types/domain';

interface ScienceT2Ch4VisualBlockProps {
  kind: VisualBlockKey;
}

export function isSciT2Ch4VisualBlock(kind: VisualBlockKey): boolean {
  return kind.startsWith('sci-t2-c4-');
}

export function ScienceT2Ch4VisualBlock({ kind }: ScienceT2Ch4VisualBlockProps) {
  if (kind === 'sci-t2-c4-sun-air') {
    return (
      <div className="mt-4 space-y-5">
        <section className="rounded-[26px] border-[3px] border-[#86EFAC] bg-[#F0FDF4] p-4 shadow-sm">
          <span className="inline-flex items-center rounded-full bg-[#059669] px-3.5 py-1 font-display text-xs font-extrabold text-white shadow-xs">
            Get Set, Go!
          </span>
          <p className="mt-2 text-[14.5px] font-medium text-[#1E3A2F]">
            Find these 7 weather words in the wordsearch (also playable inside <strong>Puzzle</strong>!):
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {['sun', 'flood', 'storm', 'wind', 'clouds', 'rain', 'winter'].map((w) => (
              <span
                key={w}
                className="rounded-full border border-[#86EFAC] bg-white px-3 py-1 text-xs font-extrabold text-[#166534]"
              >
                {w}
              </span>
            ))}
          </div>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#FDE68A] bg-[#FFFBEB] p-4 shadow-sm">
          <p className="text-[15px] leading-[1.75] text-[#2D3748]">
            Has it ever happened with you that you were out on a sunny day and suddenly it started
            raining? What caused this change in the weather? Surely not the weatherman! It&rsquo;s{' '}
            <strong>the sun which causes changes in the weather</strong>. The heat of the sun
            affects the movement of air and changes the form of water, which brings about a change
            in the weather.
          </p>
          <p className="mt-2 text-[15px] leading-[1.75] text-[#2D3748]">
            <strong>Weather</strong> is the condition of the atmosphere surrounding us at a
            particular time, in terms of temperature, atmospheric pressure, wind and moisture. The
            weather can be hot, cold, windy, dry or <strong>humid</strong>.
          </p>
          <h3 className="mt-3 font-display text-sm font-extrabold uppercase tracking-wide text-[#92400E]">
            THE SUN CAUSES CHANGES IN WEATHER
          </h3>
          <p className="mt-1.5 text-[14.5px] leading-[1.72] text-[#2D3748]">
            In countries like India, <strong>winter, summer and rainy season</strong> are the three
            main seasons. Noon is the hottest part of the day because the sun is overhead and its
            rays fall straight. During morning and evening, the sun is low and rays are slanting,
            so it is cooler. The sun heats up air — warm air is lighter and rises up, while heavier
            cool air moves in to take its place. This causes the <strong>wind</strong> to blow.
            Fast and strong winds can cause a <strong>storm</strong>.
          </p>
          <p className="mt-2 text-[14.5px] leading-[1.72] text-[#2D3748]">
            The heat of the sun also changes water in rivers, lakes and seas into water vapour,
            which rises to form clouds and falls as rain (or snow when extremely cold).
          </p>
        </section>

        <section className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#FDBA74] bg-white p-3">
            <h4 className="font-display text-xs font-extrabold uppercase text-[#9A3412]">
              Experiment 1 · Flame Direction
            </h4>
            <img
              src="/images/sci-t2-ch4-fig4-1.jpg"
              alt="Fig. 4.1 The candle flame always burns upwards"
              className="mt-2 mx-auto block h-auto w-full rounded-xl object-contain"
            />
            <p className="mt-1.5 text-[13.5px] text-[#374151]">
              You will find that the candle flame always burns <strong>upwards</strong>.
            </p>
          </div>
          <div className="rounded-2xl border border-[#FDBA74] bg-white p-3">
            <h4 className="font-display text-xs font-extrabold uppercase text-[#9A3412]">
              Experiment 2 · Hot Air Rises
            </h4>
            <img
              src="/images/sci-t2-ch4-fig4-2.jpg"
              alt="Fig. 4.2 Hot air always rises up"
              className="mt-2 mx-auto block h-auto w-full rounded-xl object-contain"
            />
            <p className="mt-1.5 text-[13.5px] text-[#374151]">
              Air at the sides of the flame is not as hot as the air above — proving hot air rises
              up.
            </p>
          </div>
        </section>
      </div>
    );
  }

  if (kind === 'sci-t2-c4-breeze') {
    return (
      <div className="mt-4 space-y-5">
        <section className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-3">
            <h4 className="font-display text-xs font-extrabold uppercase text-[#1E40AF]">
              Experiment 3 · Air Currents
            </h4>
            <img
              src="/images/sci-t2-ch4-fig4-3.jpg"
              alt="Fig. 4.3 Air currents are formed due to movement of air"
              className="mt-2 mx-auto block h-auto w-full rounded-xl bg-white object-contain p-1"
            />
            <p className="mt-1.5 text-[13.5px] text-[#1E3A8A]">
              Warm air above the candle rises; smoke rushes through the other chimney to take its
              place, setting up air currents.
            </p>
          </div>
          <div className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-3">
            <h4 className="font-display text-xs font-extrabold uppercase text-[#92400E]">
              Experiment 4 · Sand vs Water
            </h4>
            <img
              src="/images/sci-t2-ch4-fig4-4.jpg"
              alt="Fig. 4.4 Sand absorbs heat faster than water"
              className="mt-2 mx-auto block h-auto w-full rounded-xl bg-white object-contain p-1"
            />
            <p className="mt-1.5 text-[13.5px] text-[#78350F]">
              Sand (land) absorbs heat faster than water and cools down faster too. Water absorbs
              and loses heat more slowly than land.
            </p>
          </div>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#7DD3FC] bg-[#F0F9FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#0369A1]">
            LAND BREEZE AND SEA BREEZE
          </h3>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#BAE6FD] bg-white p-3">
              <img
                src="/images/sci-t2-ch4-fig4-5.jpg"
                alt="Fig. 4.5 Sea breeze blows during the day"
                className="mx-auto block h-auto w-full rounded-xl object-contain"
              />
              <p className="mt-2 text-[14px] leading-relaxed text-[#2D3748]">
                <strong>Sea breeze (day):</strong> Land heats quickly, warm air rises, and cool air
                from the sea rushes in to take its place.
              </p>
            </div>
            <div className="rounded-2xl border border-[#BAE6FD] bg-white p-3">
              <img
                src="/images/sci-t2-ch4-fig4-6.jpg"
                alt="Fig. 4.6 Land breeze blows during the night"
                className="mx-auto block h-auto w-full rounded-xl object-contain"
              />
              <p className="mt-2 text-[14px] leading-relaxed text-[#2D3748]">
                <strong>Land breeze (night):</strong> Land cools faster than the sea; warm air over
                the sea rises, and cooler land air blows towards the sea.
              </p>
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (kind === 'sci-t2-c4-water-forms') {
    return (
      <div className="mt-4 space-y-5">
        <section className="grid gap-4 rounded-[26px] border-[3px] border-[#93C5FD] bg-[#EFF6FF] p-4 shadow-sm sm:grid-cols-[1.2fr_1fr] sm:items-center">
          <div className="space-y-2.5 text-[14.5px] leading-[1.72] text-[#2D3748]">
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#1E40AF]">
              WATER · Evaporation &amp; Condensation
            </h3>
            <p>
              About three-fourths of the earth&rsquo;s surface is covered with water. The process of
              change of water into water vapour due to heating is called{' '}
              <strong>evaporation</strong>. It happens faster when:
            </p>
            <ul className="space-y-1 pl-5 list-disc">
              <li>there is a strong wind (Fig. 4.7),</li>
              <li>the exposed surface of water is large,</li>
              <li>the temperature of the surroundings is high,</li>
              <li>the air is dry.</li>
            </ul>
            <p>
              When water vapour cools down, it changes into drops of water. This is called{' '}
              <strong>condensation</strong>.
            </p>
          </div>
          <div className="rounded-2xl border border-[#BFDBFE] bg-white p-2">
            <img
              src="/images/sci-t2-ch4-fig4-7.jpg"
              alt="Fig. 4.7 Evaporation takes place faster when a strong wind is blowing"
              className="mx-auto block h-auto w-full rounded-xl object-contain"
            />
          </div>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#C4B5FD] bg-[#F5F3FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#5B21B6]">
            Forms of Water in Nature
          </h3>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { name: 'Fog', desc: 'Thick clouds of tiny drops of water formed just above land or water.' },
              { name: 'Dew', desc: 'Water vapour condensed as droplets on leaves, flowers & vehicles after a cold night.' },
              { name: 'Frost', desc: 'Dew or surface water frozen into tiny white crystals when it is very cold.' },
              { name: 'Hail', desc: 'Raindrops frozen when passing through a very cold region of the atmosphere.' },
              { name: 'Snow', desc: 'Water vapour suddenly cooled into tiny white snowflakes.' },
            ].map((f) => (
              <div key={f.name} className="rounded-2xl bg-white p-3 ring-1 ring-[#DDD6FE]">
                <h4 className="font-display text-xs font-extrabold uppercase text-[#5B21B6]">
                  {f.name}
                </h4>
                <p className="mt-1 text-[13.5px] leading-snug text-[#374151]">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-dashed border-[#86EFAC] bg-[#F0FDF4] px-4 py-3">
          <p className="text-[13.5px] font-extrabold text-[#166534]">
            🦉 Checkpoint (Page 122): Sea breeze, land breeze &amp; fog!
          </p>
          <span className="rounded-full bg-[#059669] px-3 py-1 text-[11px] font-extrabold text-white">
            Try in Activities → CP
          </span>
        </div>
      </div>
    );
  }

  if (kind === 'sci-t2-c4-purify-ground') {
    return (
      <div className="mt-4 space-y-5">
        <section className="rounded-[26px] border-[3px] border-[#86EFAC] bg-[#F0FDF4] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#166534]">
            IMPURITIES IN WATER &amp; PURIFICATION
          </h3>
          <p className="mt-1.5 text-[14.5px] leading-[1.72] text-[#2D3748]">
            Water in wells and rivers can contain <strong>insoluble impurities</strong> (visible),{' '}
            <strong>soluble impurities</strong> (invisible) and <strong>disease-causing germs</strong>.
          </p>

          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#BBF7D0] bg-white p-3">
              <img
                src="/images/sci-t2-ch4-fig4-8.jpg"
                alt="Fig. 4.8 Sedimentation and decantation"
                className="mx-auto block h-auto w-full rounded-xl object-contain"
              />
              <p className="mt-2 text-[13.5px] leading-relaxed text-[#2D3748]">
                <strong>Sedimentation &amp; decantation:</strong> Let heavy insoluble impurities
                settle at the bottom, then gently pour out clear water into another vessel.
              </p>
            </div>
            <div className="rounded-2xl border border-[#BBF7D0] bg-white p-3">
              <img
                src="/images/sci-t2-ch4-fig4-9.jpg"
                alt="Fig. 4.9 Filtration using filter paper"
                className="mx-auto block h-auto max-h-[220px] w-full rounded-xl object-contain"
              />
              <p className="mt-2 text-[13.5px] leading-relaxed text-[#2D3748]">
                <strong>Filtration:</strong> Straining water using a strainer, clean cloth or filter
                paper to remove insoluble impurities.
              </p>
            </div>
          </div>

          <ul className="mt-3 space-y-1 pl-5 text-[14.5px] text-[#2D3748] list-disc">
            <li>
              <strong>Chlorination:</strong> Adding chlorine to kill germs at city waterworks.
            </li>
            <li>
              <strong>Bleaching powder</strong> also kills germs in water.
            </li>
            <li>
              <strong>Potassium permanganate</strong> purifies well water.
            </li>
            <li>
              <strong>Boiling</strong> is the safest method because it destroys germs.
            </li>
            <li>Always store drinking water in clean, covered vessels.</li>
          </ul>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#93C5FD] bg-[#EFF6FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#1E40AF]">
            UNDERGROUND WATER
          </h3>
          <p className="mt-1.5 text-[15px] leading-[1.72] text-[#2D3748]">
            Rainwater seeps through topsoil, subsoil and porous rocks, and settles below porous
            rocks above non-porous rocks. We draw out underground water from{' '}
            <strong>tubewells and wells</strong>.{' '}
            <strong className="rounded bg-[#DBEAFE] px-1.5 py-0.5 text-[#1E3A8A]">
              The level of underground water in an area is called the water table.
            </strong>{' '}
            Water is a precious natural resource — use it carefully!
          </p>
        </section>
      </div>
    );
  }

  if (kind === 'sci-t2-c4-do-learn') {
    return (
      <div className="mt-4 space-y-4">
        <section className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border-2 border-dashed border-[#86EFAC] bg-[#F0FDF4] p-3">
            <h4 className="font-display text-xs font-extrabold uppercase text-[#166534]">
              💨 Experiment F · Windy Evaporation
            </h4>
            <img
              src="/images/sci-t2-ch4-exp-f.jpg"
              alt="Two glass bowls, one under a fan and one away"
              className="mt-2 mx-auto block h-auto w-full rounded-xl bg-white object-contain p-1"
            />
            <p className="mt-1.5 text-[12.5px] font-bold text-[#166534]">
              Which bowl has the lower water level after 2 hours? Try Activities → <strong>F &amp; G</strong>!
            </p>
          </div>
          <div className="rounded-2xl border-2 border-dashed border-[#BFDBFE] bg-[#EFF6FF] p-3">
            <h4 className="font-display text-xs font-extrabold uppercase text-[#1E40AF]">
              🔬 Activity G · Three Filtration Methods
            </h4>
            <img
              src="/images/sci-t2-ch4-act-g.jpg"
              alt="Fig. 1 cloth, Fig. 2 strainer, Fig. 3 filter paper"
              className="mt-2 mx-auto block h-auto w-full rounded-xl bg-white object-contain p-1"
            />
            <p className="mt-1.5 text-[12.5px] font-bold text-[#1E40AF]">
              Compare Fig. 1, Fig. 2 and Fig. 3 inside Activities → <strong>F &amp; G</strong>!
            </p>
          </div>
        </section>

        <section className="rounded-2xl border-2 border-dashed border-[#FDBA74] bg-[#FFF7ED] p-3.5 text-center">
          <p className="font-display text-sm font-extrabold text-[#9A3412]">
            📋 Includes Crossword (H), Values (J) &amp; full Term 2 Revision Worksheet (RW) inside Activities!
          </p>
        </section>
      </div>
    );
  }

  return null;
}
