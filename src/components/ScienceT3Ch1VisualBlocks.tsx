import type { VisualBlockKey } from '../types/domain';

interface ScienceT3Ch1VisualBlockProps {
  kind: VisualBlockKey;
}

export function isSciT3Ch1VisualBlock(kind: VisualBlockKey): boolean {
  return kind.startsWith('sci-t3-c1-');
}

const PLANET_ROWS = [
  {
    name: 'Mercury',
    indian: 'Budh',
    order: 'first',
    satellites: '0',
    facts: ['Boiling hot by day and freezing cold at night'],
  },
  {
    name: 'Venus',
    indian: 'Shukra',
    order: 'second',
    satellites: '0',
    facts: [
      'It spins in the opposite direction of the Earth.',
      'Because it rotates backwards, the sun rises in the west and sets in the east.',
    ],
  },
  {
    name: 'Earth',
    indian: 'Prithvi',
    order: 'third',
    satellites: '1',
    facts: ['The only planet that supports life'],
  },
  {
    name: 'Mars',
    indian: 'Mangal',
    order: 'fourth',
    satellites: '2',
    facts: [
      'One can jump three times higher on Mars because of its gravity.',
      'A year on Mars lasts 687 Earth days.',
    ],
  },
  {
    name: 'Jupiter',
    indian: 'Brihaspati',
    order: 'fifth',
    satellites: '79',
    facts: [
      'Largest and fastest spinning planet',
      'Weighs more than 318 Earths put together',
      'Wider than eleven Earths side by side',
    ],
  },
  {
    name: 'Saturn',
    indian: 'Shani',
    order: 'sixth',
    satellites: '82',
    facts: ['Its rings are made up of ice, rocks and dust.'],
  },
  {
    name: 'Uranus',
    indian: 'Arun',
    order: 'seventh',
    satellites: '27',
    facts: ['Covered with a thick layer of blue-green gas'],
  },
  {
    name: 'Neptune',
    indian: 'Varun',
    order: 'eighth',
    satellites: '14',
    facts: [
      'It is dark, cold and windy with winds that blow at a speed greater than that of a flying aeroplane.',
    ],
  },
];

export function ScienceT3Ch1VisualBlock({ kind }: ScienceT3Ch1VisualBlockProps) {
  if (kind === 'sci-t3-c1-sky-stars') {
    return (
      <div className="mt-4 space-y-5">
        <section className="rounded-[26px] border-[3px] border-[#C4B5FD] bg-[#F5F3FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#5B21B6]">
            THE SKY
          </h3>
          <p className="mt-1.5 text-[15px] leading-[1.75] text-[#2D3748]">
            The sky is full of heavenly objects. Some of them are brighter than others. You can see
            the <strong>Sun</strong> in the day sky. In the night sky, you can see the{' '}
            <strong>Moon</strong> and innumerable <strong>stars</strong> that appear as tiny specks
            of twinkling light. Among the stars, you may be able to spot a few heavenly bodies that
            appear bigger and brighter than the stars. They do not twinkle like the stars. They are
            called <strong>planets</strong>.
          </p>

          <h3 className="mt-4 font-display text-sm font-extrabold uppercase tracking-wide text-[#5B21B6]">
            STARS
          </h3>
          <p className="mt-1.5 text-[15px] leading-[1.75] text-[#2D3748]">
            A star is a huge ball of gases. It gives out light and heat. The Sun is a star. It is
            the star nearest to the Earth. Some stars are smaller than the Sun. Some are a thousand
            times bigger than it. Stars shine for millions of years. Many patterns of stars are
            visible in the sky. We call these patterns <strong>constellations</strong>.
          </p>
          <p className="mt-2 text-[15px] leading-[1.75] text-[#2D3748]">
            The stars we see in the night sky are only a part of a huge star cloud. This star
            cloud is called the <strong>Milky Way Galaxy</strong> which has billions of stars.
            Milky Way is a spiral-shaped galaxy.
          </p>
          <p className="mt-2 text-[15px] leading-[1.75] text-[#2D3748]">
            There are billions of galaxies in the universe. Can you imagine how big our universe
            is!
          </p>
        </section>

        <section className="grid gap-4 rounded-[26px] border-[3px] border-[#93C5FD] bg-[#EFF6FF] p-4 shadow-sm sm:grid-cols-[1.2fr_auto] sm:items-center">
          <div>
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#1E40AF]">
              PLANETS
            </h3>
            <p className="mt-1.5 text-[15px] leading-[1.75] text-[#2D3748]">
              The Earth on which we live is a planet. It does not have light or heat of its own.
            </p>
          </div>
          <div className="rounded-2xl border border-[#BFDBFE] bg-white p-2 text-center">
            <img
              src="/images/sci-t3-ch1-fig1-1.jpg"
              alt="Fig. 1.1 The Earth"
              className="mx-auto block h-28 w-auto rounded-xl object-contain"
            />
            <span className="mt-1 block text-[11px] font-bold text-[#1E40AF]">
              Fig. 1.1 The Earth
            </span>
          </div>
        </section>
      </div>
    );
  }

  if (kind === 'sci-t3-c1-solar-system') {
    return (
      <div className="mt-4 space-y-5">
        <section className="rounded-[26px] border-[3px] border-[#93C5FD] bg-[#EFF6FF] p-4 shadow-sm">
          <p className="text-[15px] leading-[1.75] text-[#2D3748]">
            However, when the sun&rsquo;s light falls upon the Earth it shines. Though planets
            appear to be bigger than stars, they are actually much smaller in size than the stars.
            They look bigger because they are much closer to us than the stars.
          </p>
          <p className="mt-2 text-[15px] leading-[1.75] text-[#2D3748]">
            The Earth is one of the eight planets that move around the Sun in their fixed circular
            paths known as <strong>orbits</strong>. Five of these planets have been known to us for
            a long time. They are <strong>Mercury</strong>, <strong>Venus</strong>,{' '}
            <strong>Mars</strong>, <strong>Jupiter</strong> and <strong>Saturn</strong>. The
            others, namely <strong>Uranus</strong> and <strong>Neptune</strong>, were discovered
            after the invention of the telescope. The planets were named after the gods and
            goddesses of Greece and Rome. Mars, for example, was the Roman god of war.
          </p>
          <p className="mt-2 text-[15px] leading-[1.75] text-[#2D3748]">
            Mars appears as a bright, reddish coloured object in the night sky. That is why Mars is
            often called the <strong>Red Planet</strong>. Venus is the brightest planet and can
            easily be seen in the morning and evening. That is why Venus is called the{' '}
            <strong>morning star</strong> or the <strong>evening star</strong>. Mercury is
            difficult to see because it is very close to the Sun. Jupiter is bright and is the
            largest of all planets. Saturn is not so bright. It has a prominent system of rings
            around it. Uranus and Neptune can be seen only through a telescope.
          </p>
        </section>

        <section className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-[22px] border-[3px] border-[#FDE68A] bg-[#FFFBEB] p-4 shadow-sm">
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#92400E]">
              SATELLITES
            </h3>
            <p className="mt-1.5 text-[14.5px] leading-[1.72] text-[#2D3748]">
              <strong>Satellites</strong> are small heavenly bodies that revolve around planets. The
              Moon is a natural satellite of the Earth.
            </p>
          </div>
          <div className="rounded-[22px] border-[3px] border-[#FDBA74] bg-[#FFF7ED] p-4 shadow-sm">
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#9A3412]">
              SOLAR SYSTEM
            </h3>
            <p className="mt-1.5 text-[14.5px] leading-[1.72] text-[#2D3748]">
              The Sun and the eight planets revolving around it along with their satellites make up
              the <strong>solar system</strong>.
            </p>
          </div>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#C4B5FD] bg-white p-3 shadow-sm text-center">
          <img
            src="/images/sci-t3-ch1-fig1-2.jpg"
            alt="Fig. 1.2 Our solar system"
            className="mx-auto block h-auto w-full rounded-xl object-contain"
          />
          <p className="mt-2 text-xs font-bold text-[#5B21B6]">Fig. 1.2 Our solar system</p>
        </section>
      </div>
    );
  }

  if (kind === 'sci-t3-c1-more-planets') {
    return (
      <div className="mt-4 space-y-5">
        <section className="rounded-[26px] border-[3px] border-[#FDBA74] bg-[#FFF7ED] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#9A3412]">
            MORE ABOUT PLANETS
          </h3>
          <div className="mt-3 overflow-x-auto rounded-2xl border border-[#FED7AA] bg-white">
            <table className="w-full min-w-[560px] text-left text-[13px] text-[#2D3748]">
              <thead>
                <tr className="bg-[#FFEDD5] text-[11.5px] font-extrabold uppercase text-[#9A3412]">
                  <th className="px-3 py-2.5">Name of Planet</th>
                  <th className="px-3 py-2.5">Indian Name</th>
                  <th className="px-3 py-2.5">Order from Sun</th>
                  <th className="px-3 py-2.5 text-center">No. of Satellites</th>
                  <th className="px-3 py-2.5">Interesting Facts</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#FED7AA]/70">
                {PLANET_ROWS.map((p) => (
                  <tr key={p.name} className="align-top odd:bg-white even:bg-[#FFFBF5]">
                    <td className="px-3 py-2 font-extrabold text-[#7C2D12]">{p.name}</td>
                    <td className="px-3 py-2 font-semibold">{p.indian}</td>
                    <td className="px-3 py-2">{p.order}</td>
                    <td className="px-3 py-2 text-center font-bold">{p.satellites}</td>
                    <td className="px-3 py-2">
                      <ul className="list-disc space-y-0.5 pl-4">
                        {p.facts.map((f) => (
                          <li key={f}>{f}</li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs italic text-[#7C2D12]">
            Jupiter, Uranus and Neptune also have rings around them but these are not very prominent.
          </p>
        </section>

        <section className="rounded-[24px] border-2 border-dashed border-[#60A5FA] bg-[#EFF6FF] p-4 shadow-sm">
          <span className="inline-flex items-center rounded-full bg-[#2563EB] px-3 py-0.5 font-display text-xs font-extrabold text-white">
            FactWise
          </span>
          <p className="mt-2 text-[14.5px] leading-[1.7] text-[#1E3A8A]">
            Venus is covered with thick, white clouds. The clouds trap the heat of the sun. So, the
            surface of Venus is very hot. The rocks are hotter than boiling water!
          </p>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#86EFAC] bg-[#F0FDF4] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#166534]">
            OUR PLANET EARTH
          </h3>
          <p className="mt-1.5 text-[15px] leading-[1.75] text-[#2D3748]">
            The Earth is a beautiful planet. It has land and water, mountains and valleys, hills
            and plains. It has plants, animals and people. However, it was not always like this. It
            was born as a huge ball of dust and hot gases. The ball kept on spinning.
          </p>
        </section>
      </div>
    );
  }

  if (kind === 'sci-t3-c1-earth-layers') {
    return (
      <div className="mt-4 space-y-5">
        <section className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#FDBA74] bg-white p-3 text-center">
            <img
              src="/images/sci-t3-ch1-fig1-3.jpg"
              alt="Fig. 1.3 The layers of the Earth"
              className="mx-auto block h-auto w-full rounded-xl object-contain"
            />
            <p className="mt-1.5 text-xs font-bold text-[#9A3412]">
              Fig. 1.3 The layers of the Earth
            </p>
          </div>
          <div className="rounded-2xl border border-[#FCA5A5] bg-white p-3 text-center">
            <img
              src="/images/sci-t3-ch1-fig1-4.jpg"
              alt="Fig. 1.4 An active volcano"
              className="mx-auto block h-auto w-full rounded-xl object-contain"
            />
            <p className="mt-1.5 text-xs font-bold text-[#991B1B]">Fig. 1.4 An active volcano</p>
          </div>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#FDE68A] bg-[#FFFBEB] p-4 shadow-sm">
          <p className="text-[15px] leading-[1.75] text-[#2D3748]">
            As it spun, its outer surface grew cold and hard. Some gases escaped while some were
            trapped inside. Today the Earth is like a half-boiled egg! Its outer surface is hard,
            but, deep inside, it has hot, molten material. The outer surface is called the{' '}
            <strong>crust</strong>. The inside portion is called the <strong>core</strong>. Between
            the outer crust and the inner core, there are layers of rocks, minerals and metals in
            solid form. This layer is called the <strong>mantle</strong>.
          </p>
          <p className="mt-2 text-[15px] leading-[1.75] text-[#2D3748]">
            Today, even after millions of years, the core has an extremely high temperature and is
            under great pressure. The boiling liquids and gases of the core push against the outer
            crust. The weak spots of the Earth crack open under this pressure, letting the hot
            boiling liquids and gases gush out. This is how a <strong>volcano</strong> is formed.
          </p>
          <p className="mt-2 text-[15px] leading-[1.75] text-[#2D3748]">
            An <strong>active volcano</strong> is one which erupts regularly. A{' '}
            <strong>dormant volcano</strong> is one which has not erupted for a long time. A volcano
            is said to be <strong>extinct</strong> if it has not erupted during recorded history.
          </p>
        </section>

        <section className="grid gap-4 rounded-[26px] border-[3px] border-[#93C5FD] bg-[#EFF6FF] p-4 shadow-sm sm:grid-cols-[1.15fr_1fr] sm:items-center">
          <div>
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#1E40AF]">
              Movements of the Earth
            </h3>
            <p className="mt-1.5 text-[14.5px] leading-[1.72] text-[#2D3748]">
              You already know that the <strong>axis</strong> of the Earth is an imaginary line that
              runs through the centre of the Earth. This axis is slightly tilted. The two points
              where the axis seems to enter are called the <strong>poles</strong>: the{' '}
              <strong>North Pole</strong> and the <strong>South Pole</strong>. The{' '}
              <strong>equator</strong> is another imaginary line around the Earth, exactly halfway
              between the poles. It divides the Earth into two equal halves.
            </p>
          </div>
          <div className="rounded-2xl border border-[#BFDBFE] bg-white p-2 text-center">
            <img
              src="/images/sci-t3-ch1-fig1-5.jpg"
              alt="Fig. 1.5 The equator divides the Earth into two equal halves"
              className="mx-auto block h-auto w-full rounded-xl object-contain"
            />
            <p className="mt-1.5 text-[11px] font-bold text-[#1E40AF]">
              Fig. 1.5 The equator is an imaginary line which divides the Earth into two equal
              halves.
            </p>
          </div>
        </section>

        <div className="rounded-2xl border-2 border-dashed border-[#FBBF24] bg-[#FEFCE8] px-4 py-3 text-[13.5px] font-semibold text-[#854D0E]">
          📄 Textbook page 103 (Rotation, Day &amp; Night, Revolution &amp; start of Seasons) was
          not included in the uploaded photos — once uploaded, it will be added right after this
          page.
        </div>
      </div>
    );
  }

  if (kind === 'sci-t3-c1-seasons-festivals') {
    return (
      <div className="mt-4 space-y-5">
        <section className="rounded-[26px] border-[3px] border-[#93C5FD] bg-white p-3 text-center shadow-sm">
          <img
            src="/images/sci-t3-ch1-fig1-7.jpg"
            alt="Fig. 1.7 The revolution of Earth around the sun causes seasons"
            className="mx-auto block h-auto w-full rounded-xl object-contain"
          />
          <p className="mt-2 text-xs font-bold text-[#1E40AF]">
            Fig. 1.7 The revolution of Earth around the sun causes seasons.
          </p>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#FDE68A] bg-[#FFFBEB] p-4 shadow-sm">
          <ul className="list-disc space-y-2 pl-5 text-[14.5px] leading-[1.72] text-[#2D3748]">
            <li>
              <strong>When the North Pole is towards the Sun (Fig. 1.7)</strong>, it is summer in
              the Northern Hemisphere. The days seem to be hotter because the Sun&rsquo;s rays fall
              directly. At the North Pole there is sunlight for most of the day and some part of
              the evening. During this time the South Pole is turned away from the Sun. So, the
              Sun&rsquo;s rays do not reach the South Pole and there is not much daylight. It is
              winter in the Southern Hemisphere.
            </li>
            <li>
              <strong>When the North Pole is turned away from the Sun (Fig. 1.7)</strong>, it is
              winter in the Northern Hemisphere. The days are shorter and the Sun seems low in the
              sky. Now it is summer in the Southern Hemisphere.
            </li>
          </ul>
          <p className="mt-2.5 text-[14.5px] leading-[1.72] text-[#2D3748]">
            Look at the region near the equator. This part gets almost the same amount of sunlight
            all the year round. It is like summer throughout the year. Days and nights are of about
            twelve hours each. If the axis of the Earth was not tilted, the distance of the South
            Pole and the North Pole from the Sun would have been the same. Both the hemispheres
            would have received the same amount of heat and light. There would have been no change
            of seasons. So, the two factors which cause seasons are:
          </p>
          <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[14.5px] font-bold text-[#92400E]">
            <li>the tilted axis of the Earth, and</li>
            <li>the revolution of the Earth.</li>
          </ul>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#C4B5FD] bg-[#F5F3FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#5B21B6]">
            FESTIVALS AND THE HEAVENLY BODIES
          </h3>
          <div className="mt-3 rounded-2xl border border-[#DDD6FE] bg-white p-2 text-center">
            <img
              src="/images/sci-t3-ch1-fig1-8.jpg"
              alt="Fig. 1.8 Holi, Eid-ul-Fitr and Pongal"
              className="mx-auto block h-auto w-full rounded-xl object-contain"
            />
            <p className="mt-1.5 text-xs font-bold text-[#5B21B6]">
              Fig. 1.8 Many Indian festivals are linked with the movement of heavenly bodies and
              seasons.
            </p>
          </div>
          <p className="mt-3 text-[14.5px] leading-[1.72] text-[#2D3748]">
            You must have seen in your school diary and calendars that the holiday for Eid is marked
            with &lsquo;Depending on the appearance of the Moon&rsquo;. This is because the Islamic
            calendar is based on the phases of the Moon. Many other Indian festivals too are linked
            to the movement of the Moon, the planets, the Sun and the seasons. Holi marks the
            coming of spring. Pongal, Ugadi, Baisakhi and Bihu are linked to the seasons. The days
            of the week in the Indian calendar are named after the heavenly bodies. For example,{' '}
            <em>Shanivaar</em> means the day of <em>Shani</em> or Saturn and <em>Somvaar</em> means
            the day of <em>Som</em> or Moon.
          </p>
        </section>
      </div>
    );
  }

  if (kind === 'sci-t3-c1-do-learn') {
    return (
      <div className="mt-4 space-y-4">
        <section className="rounded-[24px] border-2 border-dashed border-[#93C5FD] bg-[#EFF6FF] p-4">
          <h4 className="font-display text-xs font-extrabold uppercase text-[#1E40AF]">
            🪐 Project F · Making a solar system chart
          </h4>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-[14px] text-[#1E3A8A]">
            <li>
              Divide the class into nine teams. Name the teams: Sun, Mercury, Venus, Earth, Mars,
              Jupiter, Saturn, Uranus and Neptune.
            </li>
            <li>
              Now collect all the information you can about the heavenly body after which your team
              has been named. Make charts.
            </li>
            <li>Each team can then talk about what they have found.</li>
            <li>
              Be ready to answer questions and to write or draw on the blackboard to explain facts.
            </li>
          </ul>
        </section>

        <section className="grid gap-4 rounded-[24px] border-2 border-dashed border-[#86EFAC] bg-[#F0FDF4] p-4 sm:grid-cols-[1fr_auto] sm:items-center">
          <div>
            <h4 className="font-display text-xs font-extrabold uppercase text-[#166534]">
              🌞 Fun To Do G · Cycle of Day and Night
            </h4>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-[14px] text-[#1E3A2F]">
              <li>Cut out a &lsquo;Sun&rsquo; from a piece of cardboard. Paint it yellow. One child will stand with the &lsquo;Sun&rsquo;.</li>
              <li>
                Two children will stand back to back, hold hands and represent the &lsquo;Earth&rsquo;. One child will face the Sun and the other will face away from it.
              </li>
              <li>
                The &lsquo;Earth&rsquo; children should rotate slowly, while on the spot. The child who faces the Sun is &lsquo;day&rsquo;. The child who faces away from the Sun is &lsquo;night&rsquo;.
              </li>
            </ul>
          </div>
          <img
            src="/images/sci-t3-ch1-act-g.jpg"
            alt="Three children acting out the cycle of day and night"
            className="mx-auto block h-28 w-auto rounded-xl bg-white p-1 object-contain"
          />
        </section>

        <section className="rounded-[22px] border border-[#DDD6FE] bg-[#F5F3FF] px-4 py-3 text-[13.5px] font-semibold text-[#5B21B6]">
          💻 <strong>Science Online H:</strong> To know more about planets and their satellites,
          visit <span className="underline">rsgr.in/ri-sc-4-4</span>.
        </section>

        <section className="grid gap-4 rounded-[24px] border-2 border-dashed border-[#FDBA74] bg-[#FFF7ED] p-4 sm:grid-cols-[1fr_auto] sm:items-center">
          <div>
            <h4 className="font-display text-xs font-extrabold uppercase text-[#9A3412]">
              🪔 Life Skills I · Favourite Festival
            </h4>
            <p className="mt-1.5 text-[14px] text-[#7C2D12]">
              Which is your favourite festival? Decide which habits are thoughtful and safe on that
              special day inside <strong>Activities → I</strong>!
            </p>
          </div>
          <img
            src="/images/sci-t3-ch1-life-diyas.jpg"
            alt="Festival diyas arranged in a circle"
            className="mx-auto block h-24 w-auto rounded-xl bg-white p-1 object-contain"
          />
        </section>
      </div>
    );
  }

  return null;
}
