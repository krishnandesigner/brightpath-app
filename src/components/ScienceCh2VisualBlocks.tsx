import type { VisualBlockKey } from '../types/domain';

interface ScienceCh2VisualBlockProps {
  kind: VisualBlockKey;
}

export function isSciCh2VisualBlock(kind: VisualBlockKey): boolean {
  return kind.startsWith('sci2-');
}

export function ScienceCh2VisualBlock({ kind }: ScienceCh2VisualBlockProps) {
  if (kind === 'sci2-terrestrial-1') {
    return (
      <div className="mt-4 space-y-5">
        {/* Intro + Terrestrial Plants */}
        <section className="rounded-[26px] border-[3px] border-[#BBF7D0] bg-white p-4 shadow-sm">
          <p className="text-[15.5px] leading-[1.75] text-[#2D3748]">
            Plants grow on mountain slopes, on ocean beds, in deserts and in river valleys. In fact
            they grow almost everywhere. Plants differ from each other depending on the
            surroundings where they grow. Let us read about them.
          </p>

          <h3 className="mt-4 font-display text-sm font-extrabold uppercase tracking-wide text-[#047857]">
            TERRESTRIAL PLANTS
          </h3>
          <p className="mt-1.5 text-[15.5px] leading-[1.75] text-[#2D3748]">
            The word &lsquo;terrestrial&rsquo; means living on land.{' '}
            <strong className="rounded bg-[#DCFCE7] px-1.5 py-0.5 text-[#14532D]">
              Plants that grow on land are called terrestrial plants.
            </strong>
          </p>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-3.5">
              <div className="flex items-center gap-2">
                <span className="text-2xl" aria-hidden="true">🌲</span>
                <span className="font-display text-xs font-extrabold uppercase tracking-wide text-[#1E40AF]">
                  Hilly Areas
                </span>
              </div>
              <p className="mt-2 text-[14.5px] leading-[1.7] text-[#2D3748]">
                In <strong>hilly areas</strong>, where it is generally cold, trees are tall and
                straight. These trees have needle-like leaves. Instead of flowers, these trees bear
                cones. The <strong>pine, fir</strong> and <strong>cedar</strong> (deodar) are some
                such trees. Spruce trees are found in very cold places.
              </p>
            </div>
            <div className="rounded-2xl border border-[#BBF7D0] bg-[#F0FDF4] p-3.5">
              <div className="flex items-center gap-2">
                <span className="text-2xl" aria-hidden="true">🌳</span>
                <span className="font-display text-xs font-extrabold uppercase tracking-wide text-[#166534]">
                  Plains
                </span>
              </div>
              <p className="mt-2 text-[14.5px] leading-[1.7] text-[#2D3748]">
                In the <strong>plains</strong>, trees have lots of branches. These trees can bear
                the heat, but shed their leaves during winter.{' '}
                <strong>Teak, sheesham, neem, peepal</strong>, and <strong>sal</strong> are some
                such trees.
              </p>
            </div>
          </div>

          <div className="mt-4 rounded-2xl border border-[#DCFCE7] bg-[#FAFDF9] p-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="flex flex-col items-center rounded-xl bg-white p-3 ring-1 ring-[#DCFCE7]">
                <svg viewBox="0 0 120 96" className="h-24 w-28" aria-label="Mango tree">
                  <rect x="52" y="58" width="16" height="32" rx="4" fill="#7C5230" />
                  <circle cx="44" cy="44" r="22" fill="#2E7D32" />
                  <circle cx="76" cy="44" r="22" fill="#388E3C" />
                  <circle cx="60" cy="28" r="22" fill="#43A047" />
                  <circle cx="42" cy="50" r="4" fill="#F59E0B" />
                  <circle cx="76" cy="48" r="4" fill="#F59E0B" />
                  <circle cx="62" cy="36" r="4" fill="#FBBF24" />
                </svg>
                <span className="mt-1 font-display text-xs font-extrabold text-[#166534]">MANGO</span>
              </div>
              <div className="flex flex-col items-center rounded-xl bg-white p-3 ring-1 ring-[#DCFCE7]">
                <img
                  src="/images/sci-ch1-banyan.jpg"
                  alt="Banyan tree with aerial prop roots"
                  className="h-24 w-auto rounded-lg object-contain"
                />
                <span className="mt-1 font-display text-xs font-extrabold text-[#166534]">BANYAN</span>
              </div>
            </div>
            <p className="mt-2 text-center text-xs font-extrabold text-[#166534]">
              Fig. 2.1 Trees growing in the plains have lots of branches.
            </p>
          </div>
        </section>
      </div>
    );
  }

  if (kind === 'sci2-terrestrial-2') {
    return (
      <div className="mt-4 space-y-4">
        {/* Hot and damp */}
        <section className="rounded-[24px] border-[3px] border-[#86EFAC] bg-[#F0FDF4] p-4 shadow-sm">
          <div className="flex items-center gap-2">
            <span className="text-2xl" aria-hidden="true">🥥</span>
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#166534]">
              Hot and Damp Areas
            </h3>
          </div>
          <p className="mt-2 text-[15px] leading-[1.7] text-[#2D3748]">
            In <strong>hot and damp areas</strong>, trees have lots of leaves. But they do not shed
            their leaves in winter. They remain evergreen. Some plants that grow in such places are{' '}
            <strong>coconut, pepper, rubber, ebony, mahogany</strong> and <strong>rosewood</strong>.
          </p>
        </section>

        {/* Deserts + Fig 2.2 Cactus */}
        <section className="grid gap-4 rounded-[24px] border-[3px] border-[#FDE68A] bg-[#FFFBEB] p-4 shadow-sm sm:grid-cols-[1.35fr_1fr] sm:items-center">
          <div>
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#92400E]">
              Deserts
            </h3>
            <p className="mt-2 text-[15px] leading-[1.7] text-[#2D3748]">
              In <strong>deserts</strong>, most plants grow without leaves. <strong>Cactus</strong>{' '}
              (Fig. 2.2) is one such plant. Some desert plants have spines instead of leaves. Spines
              prevent the loss of water. How do these plants make food in the absence of leaves? The
              green, fleshy stem of such plants contains chlorophyll and makes food. It also stores
              water.
            </p>
          </div>
          <div className="rounded-2xl border border-[#FDE68A] bg-white p-3 text-center">
            <svg viewBox="0 0 120 110" className="mx-auto h-24 w-28" aria-label="Desert cactus">
              <ellipse cx="60" cy="96" rx="44" ry="8" fill="#E7D3A3" />
              <rect x="48" y="34" width="24" height="62" rx="12" fill="#4CAF50" stroke="#1B5E20" strokeWidth="2" />
              <path d="M48 64 C28 64, 24 44, 34 38 C42 38, 42 52, 48 52" fill="#4CAF50" stroke="#1B5E20" strokeWidth="2" />
              <path d="M72 58 C92 58, 96 38, 86 32 C78 32, 78 46, 72 46" fill="#4CAF50" stroke="#1B5E20" strokeWidth="2" />
              <circle cx="60" cy="28" r="9" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.5" />
              <circle cx="60" cy="28" r="3" fill="#EA580C" />
            </svg>
            <p className="mt-1 text-[11px] font-extrabold text-[#92400E]">
              Fig. 2.2 Cactus is a desert plant.
            </p>
          </div>
        </section>

        {/* Marshy areas + Fig 2.3 Mangroves */}
        <section className="grid gap-4 rounded-[24px] border-[3px] border-[#93C5FD] bg-[#EFF6FF] p-4 shadow-sm sm:grid-cols-[1.2fr_1fr] sm:items-center">
          <div>
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#1E40AF]">
              Marshy Areas
            </h3>
            <p className="mt-2 text-[15px] leading-[1.7] text-[#2D3748]">
              In <strong>marshy areas</strong>, the soil is sticky and clayey. The plants that grow
              here are called <strong>mangroves</strong> (Fig. 2.3). Their roots do not get air as
              the soil is covered with water. So, the roots grow out of the soil and water to
              breathe. Such roots are called{' '}
              <strong className="rounded bg-[#DBEAFE] px-1.5 py-0.5 text-[#1E3A8A]">
                breathing roots
              </strong>
              .
            </p>
          </div>
          <div className="rounded-2xl border border-[#BFDBFE] bg-white p-2 text-center">
            <img
              src="/images/sci-ch2-mangrove.jpg"
              alt="Mangroves growing in marshy areas with arching breathing roots"
              className="mx-auto block h-auto max-h-[160px] w-full rounded-xl object-contain"
            />
            <p className="mt-1.5 text-[11px] font-extrabold text-[#1E40AF]">
              Fig. 2.3 Mangroves grow in marshy areas.
            </p>
          </div>
        </section>
      </div>
    );
  }

  if (kind === 'sci2-aquatic') {
    return (
      <div className="mt-4 space-y-5">
        <section className="rounded-[26px] border-[3px] border-[#7DD3FC] bg-[#F0F9FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#0369A1]">
            AQUATIC PLANTS
          </h3>
          <p className="mt-1.5 text-[15px] leading-[1.7] text-[#2D3748]">
            Plants that grow in water are called <strong>aquatic plants</strong>. Among them, some
            float on water while others grow completely underwater. Aquatic plants are of three
            types &ndash; <strong>floating plants, fixed plants</strong> and{' '}
            <strong>underwater plants</strong> (Figs. 2.4, 2.5, 2.6).
          </p>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {/* Floating */}
            <div className="rounded-2xl border border-[#BAE6FD] bg-white p-3.5">
              <div className="flex items-center gap-2">
                <span className="text-xl" aria-hidden="true">🌊</span>
                <h4 className="font-display text-xs font-extrabold uppercase tracking-wide text-[#0369A1]">
                  Floating plants
                </h4>
              </div>
              <p className="mt-1.5 text-[14px] leading-[1.65] text-[#2D3748]">
                These plants float because they are either light or small in size.{' '}
                <strong>Duckweed, water lettuce</strong> and <strong>water hyacinth</strong> are
                some such plants. These plants protect small water animals from the heat of the sun.
              </p>
              <div className="mt-2 flex items-center justify-around rounded-xl bg-[#F0F9FF] py-2 text-xs font-bold text-[#0369A1]">
                <span>🌿 DUCKWEED</span>
                <span>🪻 WATER HYACINTH</span>
              </div>
              <p className="mt-1 text-center text-[10.5px] font-extrabold text-[#0369A1]">
                Fig. 2.4 Floating plants
              </p>
            </div>

            {/* Fixed */}
            <div className="rounded-2xl border border-[#FBCFE8] bg-white p-3.5">
              <div className="flex items-center gap-2">
                <span className="text-xl" aria-hidden="true">🪷</span>
                <h4 className="font-display text-xs font-extrabold uppercase tracking-wide text-[#BE185D]">
                  Fixed plants
                </h4>
              </div>
              <p className="mt-1.5 text-[14px] leading-[1.65] text-[#2D3748]">
                Some plants are fixed to the bed of the pond. You must have seen plants like the{' '}
                <strong>lotus</strong> and the <strong>water lily</strong>. The stem of the lotus is
                hollow and light which keeps the leaves and the flowers afloat. This is also used to
                make tasty dishes. The leaves are broad and have stomata only on the upper side.
                These broad, floating leaves provide a nesting place for some tiny birds.
              </p>
              <p className="mt-1.5 text-center text-[10.5px] font-extrabold text-[#BE185D]">
                Fig. 2.5 Fixed plant (LOTUS)
              </p>
            </div>
          </div>

          {/* Underwater + Fig 2.6 */}
          <div className="mt-3 grid gap-4 rounded-2xl border border-[#99F6E4] bg-white p-3.5 sm:grid-cols-[1.2fr_1fr] sm:items-center">
            <div>
              <h4 className="font-display text-xs font-extrabold uppercase tracking-wide text-[#0F766E]">
                Underwater plants
              </h4>
              <p className="mt-1.5 text-[14.5px] leading-[1.7] text-[#2D3748]">
                Plants like <strong>hydrilla, tape grass</strong> and <strong>pondweed</strong>{' '}
                remain under water. These plants have long, ribbon-like, narrow leaves. These leaves
                arise in clusters from the roots and have no stomata at all. They breathe through
                their body surface. These plants clean the water by removing the carbon dioxide
                breathed out by aquatic animals like fish and turtles. This is why we put such plants
                in aquariums.
              </p>
            </div>
            <div className="text-center">
              <svg
                viewBox="0 0 280 175"
                className="mx-auto block h-auto max-h-[185px] w-full rounded-xl bg-[#ECFEFF] ring-1 ring-[#99F6E4]"
                aria-label="Underwater plants tape grass and hydrilla inside an aquarium"
              >
                {/* Glass rim */}
                <rect x="8" y="10" width="264" height="156" rx="10" fill="#CFFAFE" stroke="#0E7490" strokeWidth="4" />
                <path d="M10 26 Q70 18 140 26 T270 26 L270 164 L10 164 Z" fill="#A5F3FC" opacity="0.7" />
                {/* Sand & stones */}
                <rect x="10" y="138" width="260" height="26" fill="#D6C4A1" />
                <ellipse cx="48" cy="144" rx="16" ry="8" fill="#94A3B8" />
                <ellipse cx="90" cy="149" rx="12" ry="6" fill="#64748B" />
                <ellipse cx="212" cy="146" rx="22" ry="10" fill="#78716C" />
                <ellipse cx="242" cy="150" rx="13" ry="6" fill="#94A3B8" />
                {/* Tape grass (left ribbon leaves) */}
                <g stroke="#15803D" strokeWidth="5" fill="none" strokeLinecap="round">
                  <path d="M52 142 Q42 100 58 58 Q66 42 54 30" />
                  <path d="M62 142 Q76 98 66 56 Q60 40 72 28" stroke="#16A34A" />
                  <path d="M74 142 Q88 106 82 66 Q78 50 90 36" stroke="#22C55E" />
                </g>
                {/* Hydrilla (right branching stems + whorls) */}
                <g>
                  <path d="M172 144 Q166 96 176 40" stroke="#166534" strokeWidth="3.5" fill="none" />
                  <path d="M196 144 Q206 102 192 48" stroke="#15803D" strokeWidth="3.5" fill="none" />
                  {[58, 76, 94, 112, 128].map((y) => (
                    <g key={y} fill="#22C55E">
                      <ellipse cx={164 + (y % 7)} cy={y} rx="10" ry="3.2" transform={`rotate(-18 ${164 + (y % 7)} ${y})`} />
                      <ellipse cx={182 - (y % 5)} cy={y + 2} rx="10" ry="3.2" transform={`rotate(18 ${182 - (y % 5)} ${y + 2})`} />
                    </g>
                  ))}
                  {[64, 82, 100, 118].map((y) => (
                    <g key={`h2-${y}`} fill="#16A34A">
                      <ellipse cx="188" cy={y} rx="9" ry="3" transform={`rotate(-22 188 ${y})`} />
                      <ellipse cx="206" cy={y + 2} rx="9" ry="3" transform={`rotate(22 206 ${y + 2})`} />
                    </g>
                  ))}
                </g>
                {/* Bubbles */}
                <circle cx="118" cy="48" r="3" fill="#FFFFFF" opacity="0.85" className="animate-bounce" />
                <circle cx="128" cy="70" r="2.2" fill="#FFFFFF" opacity="0.85" />
                <circle cx="170" cy="36" r="2.5" fill="#FFFFFF" opacity="0.85" className="animate-pulse" />
                {/* Fish 1 */}
                <g transform="translate(110 88)">
                  <path d="M-20 0 L-32 -9 L-32 9 Z" fill="#F97316" />
                  <ellipse cx="0" cy="0" rx="22" ry="12" fill="#FB923C" stroke="#C2410C" strokeWidth="1.5" />
                  <path d="M-4 -12 Q4 -20 10 -10" fill="#F59E0B" />
                  <circle cx="11" cy="-3" r="2.5" fill="#1F2937" />
                  <circle cx="12" cy="-4" r="0.8" fill="#FFFFFF" />
                </g>
                {/* Fish 2 */}
                <g transform="translate(226 70) scale(-0.9 0.9)">
                  <path d="M-20 0 L-32 -9 L-32 9 Z" fill="#F59E0B" />
                  <ellipse cx="0" cy="0" rx="21" ry="11" fill="#FBBF24" stroke="#B45309" strokeWidth="1.5" />
                  <circle cx="11" cy="-3" r="2.5" fill="#1F2937" />
                  <circle cx="12" cy="-4" r="0.8" fill="#FFFFFF" />
                </g>
              </svg>
              <div className="mt-1 flex justify-around text-[10px] font-extrabold text-[#0F766E]">
                <span>TAPE GRASS</span>
                <span>HYDRILLA</span>
              </div>
              <p className="mt-0.5 text-[10.5px] font-extrabold text-[#0F766E]">
                Fig. 2.6 Underwater plants in an aquarium
              </p>
            </div>
          </div>
        </section>

        {/* Checkpoint teaser (NO spoiled answers!) */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-dashed border-[#86EFAC] bg-[#F0FDF4] px-4 py-3">
          <p className="text-[13.5px] font-extrabold text-[#166534]">
            🦉 Checkpoint (Page 118): Check desert, marshy &amp; floating plants!
          </p>
          <span className="rounded-full bg-[#059669] px-3 py-1 text-[11px] font-extrabold text-white">
            Try in Activities → CP
          </span>
        </div>
      </div>
    );
  }

  if (kind === 'sci2-grass') {
    const cereals = [
      { emoji: '🌾', name: 'WHEAT' },
      { emoji: '🍚', name: 'RICE' },
      { emoji: '🌿', name: 'BAJRA' },
      { emoji: '🎋', name: 'SUGARCANE' },
    ];
    return (
      <div className="mt-4 space-y-4">
        <section className="rounded-[26px] border-[3px] border-[#FDE68A] bg-[#FFFBEB] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#92400E]">
            PLANTS OF THE GRASS FAMILY
          </h3>
          <p className="mt-1.5 text-[15px] leading-[1.7] text-[#2D3748]">
            Plants of the grass family are useful to us in many ways.
          </p>

          <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {cereals.map((c) => (
              <div
                key={c.name}
                className="flex flex-col items-center rounded-2xl border border-[#FDE68A] bg-white py-3 shadow-xs"
              >
                <span className="text-3xl" aria-hidden="true">{c.emoji}</span>
                <span className="mt-1 font-display text-[11px] font-extrabold text-[#92400E]">{c.name}</span>
              </div>
            ))}
          </div>
          <p className="mt-1.5 text-center text-xs font-extrabold text-[#92400E]">
            Fig. 2.7 Some plants of the grass family
          </p>

          <ul className="mt-3 space-y-2 pl-5 text-[14.5px] leading-[1.7] text-[#2D3748] list-disc">
            <li>
              <strong>Cereal plants</strong> like wheat, rice, jowar, bajra and oats provide food
              for humans and fodder for animals.
            </li>
            <li>
              <strong>Sugar</strong> is obtained from sugarcane plants.
            </li>
            <li>
              <strong>Bamboo plants</strong> (Fig. 2.8) are actually giant grass. Bamboo is used for
              making things like brooms, baskets, chairs, mats, curtains, toys and huts. Bamboo
              shoots have a high nutritional value and are rich in vitamins. In many parts of India,
              specially in the north-east, these are used to prepare tasty dishes.
            </li>
            <li>
              <strong>Paper</strong> was first made by the people of <strong>Egypt</strong> from a
              grass called <strong>papyrus</strong>. From &lsquo;papyrus&rsquo; comes the word
              paper. Various kinds of grasses are now used to make different types of paper.
            </li>
            <li>Some plants of the grass family are used in preparing medicines.</li>
            <li>Dried grass is used as packing material.</li>
            <li>The roots of the plants of the grass family help to bind the soil.</li>
          </ul>
          <p className="mt-2.5 rounded-xl bg-white px-3 py-2 text-center text-xs font-bold text-[#78350F] ring-1 ring-[#FDE68A]">
            🎋 Fig. 2.8 Bamboo plants and some bamboo products: baskets, chairs, mats, curtains, toys &amp; huts
          </p>
        </section>
      </div>
    );
  }

  if (kind === 'sci2-unusual-rainforests') {
    return (
      <div className="mt-4 space-y-4">
        {/* Unusual / Insectivorous Plants */}
        <section className="rounded-[26px] border-[3px] border-[#FDBA74] bg-[#FFF7ED] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#9A3412]">
            SOME UNUSUAL PLANTS
          </h3>
          <p className="mt-2 text-[15px] leading-[1.7] text-[#2D3748]">
            We all know that some animals eat plants. But do you know that there are some plants
            which eat animals (insects)! They are called{' '}
            <strong className="rounded bg-[#FFEDD5] px-1.5 py-0.5 text-[#9A3412]">
              insectivorous plants
            </strong>
            . In <strong>Venus flytrap</strong>, for example, the leaf is folded into two halves.
            When an insect sits on the leaf, the two halves close and the insect is trapped. The{' '}
            <strong>pitcher plant</strong> and the <strong>sundew</strong> are other examples of
            insectivorous plants (Fig. 2.9).
          </p>
          <div className="mt-3 rounded-2xl border border-[#FED7AA] bg-white p-3">
            <div className="grid gap-3 sm:grid-cols-3">
              {/* Venus flytrap */}
              <div className="flex flex-col items-center rounded-xl bg-[#FFF7ED] p-3 ring-1 ring-[#FFEDD5]">
                <svg viewBox="0 0 120 105" className="h-24 w-28" aria-label="Venus flytrap">
                  <path d="M60 95 Q52 68 38 48" stroke="#16A34A" strokeWidth="6" fill="none" strokeLinecap="round" />
                  <path d="M60 95 Q68 70 84 48" stroke="#15803D" strokeWidth="6" fill="none" strokeLinecap="round" />
                  <path d="M60 95 L60 66" stroke="#22C55E" strokeWidth="5" fill="none" />
                  {/* Left trap */}
                  <g transform="translate(36 42) rotate(-25)">
                    <path d="M-20 4 C-18 -14, 18 -14, 20 4 C12 12, -12 12, -20 4 Z" fill="#EF4444" stroke="#15803D" strokeWidth="3.5" />
                    <path d="M-16 -4 L-20 -12 M-8 -8 L-10 -16 M0 -9 L0 -17 M8 -8 L10 -16 M16 -4 L20 -12" stroke="#15803D" strokeWidth="2" strokeLinecap="round" />
                  </g>
                  {/* Right trap */}
                  <g transform="translate(84 42) rotate(25)">
                    <path d="M-20 4 C-18 -14, 18 -14, 20 4 C12 12, -12 12, -20 4 Z" fill="#F87171" stroke="#15803D" strokeWidth="3.5" />
                    <path d="M-16 -4 L-20 -12 M-8 -8 L-10 -16 M0 -9 L0 -17 M8 -8 L10 -16 M16 -4 L20 -12" stroke="#15803D" strokeWidth="2" strokeLinecap="round" />
                  </g>
                </svg>
                <span className="mt-1 text-[11px] font-extrabold text-[#9A3412]">VENUS FLYTRAP</span>
              </div>
              {/* Pitcher plant */}
              <div className="flex flex-col items-center rounded-xl bg-[#FFF7ED] p-3 ring-1 ring-[#FFEDD5]">
                <svg viewBox="0 0 120 105" className="h-24 w-28" aria-label="Pitcher plant">
                  <path d="M36 96 C26 60, 34 26, 62 18" stroke="#16A34A" strokeWidth="6" fill="none" strokeLinecap="round" />
                  <path d="M62 18 C82 14, 92 24, 90 42" stroke="#22C55E" strokeWidth="3.5" fill="none" strokeLinecap="round" />
                  {/* Hanging pitcher */}
                  <path d="M74 44 C70 68, 72 92, 86 92 C100 92, 102 68, 96 44 Z" fill="#DC2626" stroke="#166534" strokeWidth="2.5" />
                  <ellipse cx="85" cy="44" rx="12" ry="4" fill="#7F1D1D" stroke="#15803D" strokeWidth="2" />
                  {/* Lid */}
                  <path d="M78 40 C74 28, 96 26, 94 38 Z" fill="#84CC16" stroke="#166534" strokeWidth="2" />
                  {/* Secondary leaf */}
                  <path d="M38 78 C18 68, 12 46, 28 36 C44 46, 48 64, 38 78 Z" fill="#4ADE80" stroke="#166534" strokeWidth="2" />
                </svg>
                <span className="mt-1 text-[11px] font-extrabold text-[#9A3412]">PITCHER PLANT</span>
              </div>
              {/* Sundew */}
              <div className="flex flex-col items-center rounded-xl bg-[#FFF7ED] p-3 ring-1 ring-[#FFEDD5]">
                <svg viewBox="0 0 120 105" className="h-24 w-28" aria-label="Sundew plant">
                  {[-38, -18, 0, 18, 38].map((dx, i) => (
                    <g key={dx}>
                      <path
                        d={`M60 88 Q${60 + dx * 0.6} 66 ${60 + dx} ${50 + Math.abs(dx) * 0.25}`}
                        stroke="#16A34A"
                        strokeWidth="4"
                        fill="none"
                        strokeLinecap="round"
                      />
                      <circle cx={60 + dx} cy={50 + Math.abs(dx) * 0.25} r="9" fill="#EF4444" opacity="0.85" />
                      {[-7, 0, 7].map((tx) => (
                        <g key={`${i}-${tx}`}>
                          <line
                            x1={60 + dx}
                            y1={50 + Math.abs(dx) * 0.25}
                            x2={60 + dx + tx * 1.4}
                            y2={37 + Math.abs(dx) * 0.25}
                            stroke="#B91C1C"
                            strokeWidth="1.5"
                          />
                          <circle
                            cx={60 + dx + tx * 1.4}
                            cy={36 + Math.abs(dx) * 0.25}
                            r="2.4"
                            fill="#BAE6FD"
                            stroke="#0284C7"
                            strokeWidth="0.8"
                          />
                        </g>
                      ))}
                    </g>
                  ))}
                  <ellipse cx="60" cy="90" rx="30" ry="6" fill="#A7F3D0" />
                </svg>
                <span className="mt-1 text-[11px] font-extrabold text-[#9A3412]">SUNDEW</span>
              </div>
            </div>
            <p className="mt-2 text-center text-xs font-extrabold text-[#9A3412]">
              Fig. 2.9 Some insectivorous plants
            </p>
          </div>
        </section>

        {/* Rainforests + FactWise */}
        <section className="rounded-[26px] border-[3px] border-[#86EFAC] bg-[#F0FDF4] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#166534]">
            RAINFORESTS
          </h3>
          <p className="mt-2 text-[15px] leading-[1.7] text-[#2D3748]">
            Rainforests are hot and wet forests that are found mostly near the equator. Most
            rainforests exist in parts of Asia, Africa, South America and Australia. In rainforests,
            there are both tall and short trees with lots of climbers around. The ground is covered
            with leaves, ferns and fungi. The thick growth of leaves has an umbrella-like shape.
            This creates dark areas underneath. A wide variety of animals are found here.
          </p>
          <div className="mt-3 rounded-2xl border-2 border-[#C4B5FD] bg-[#F5F3FF] px-3.5 py-2.5">
            <span className="inline-block rounded-full bg-[#6D28D9] px-2.5 py-0.5 text-[10.5px] font-extrabold text-white">
              FactWise
            </span>
            <p className="mt-1 text-[14px] font-medium text-[#4C1D95]">
              Climbers that grow in rainforests are called <strong>lianas</strong>. Some are as thick
              and strong as ropes.
            </p>
          </div>
        </section>

        {/* Fun To Do + Field Trip + Science Online + Life Skills */}
        <section className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#CCFBF1] bg-[#F0FDFA] p-3.5">
            <h4 className="font-display text-xs font-extrabold uppercase tracking-wide text-[#0F766E]">
              🧩 Fun To Do &amp; Field Trip
            </h4>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#134E4A]">
              Crack the alternate-letter puzzle <strong>A C Q A U I A P T A I T C</strong> inside
              Activities → <strong>H</strong>!
            </p>
            <p className="mt-2 text-[13px] text-[#115E59]">
              <strong>Hill stations:</strong> Udhagamandalam, Mahabaleshwar, Darjeeling, Mussoorie.
              <br />
              <strong>Beaches:</strong> Marina (Chennai), Calangute (Goa), Kovalam (Kerala), Marve
              (Mumbai).
            </p>
          </div>
          <div className="rounded-2xl border border-[#DDD6FE] bg-[#F5F3FF] p-3.5">
            <h4 className="font-display text-xs font-extrabold uppercase tracking-wide text-[#5B21B6]">
              🪴 Life Skills: Indoor Plants
            </h4>
            <ul className="mt-1.5 space-y-1 pl-4 text-[13px] text-[#374151] list-disc">
              <li>Keep a plate under a pot which has a plant.</li>
              <li>Water it regularly.</li>
              <li>Keep it near a window.</li>
              <li>Remove leaves which turn yellow.</li>
              <li>Transfer it to the veranda after a few days.</li>
            </ul>
          </div>
        </section>
      </div>
    );
  }

  return null;
}
