import type { VisualBlockKey } from '../types/domain';

interface ScienceCh3VisualBlockProps {
  kind: VisualBlockKey;
}

export function isSciCh3VisualBlock(kind: VisualBlockKey): boolean {
  return kind.startsWith('sci3-');
}

export function ScienceCh3VisualBlock({ kind }: ScienceCh3VisualBlockProps) {
  if (kind === 'sci3-mammals') {
    return (
      <div className="mt-4 space-y-5">
        {/* Lifespan & Reproduction */}
        <section className="rounded-[26px] border-[3px] border-[#BBF7D0] bg-white p-4 shadow-sm">
          <p className="text-[15.5px] leading-[1.75] text-[#2D3748]">
            Living things do not live forever. They die after completing their{' '}
            <strong className="rounded bg-[#DCFCE7] px-1.5 py-0.5 text-[#14532D]">lifespan</strong>.
            For life to go on, living things must produce more of their own kind. The process by
            which living things produce more of their own kind, is called{' '}
            <strong className="rounded bg-[#DCFCE7] px-1.5 py-0.5 text-[#14532D]">
              reproduction
            </strong>
            .
          </p>
          <p className="mt-2.5 text-[15.5px] leading-[1.75] text-[#2D3748]">
            Animals reproduce in two different ways. Some give birth to young ones whereas some lay
            eggs. Later, young ones hatch out from these eggs. Humans, cats and cows give birth to
            their young ones. Frogs, hens and snakes lay eggs out of which babies hatch.
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {[
              { emoji: '👩‍👧', label: 'Human & Child' },
              { emoji: '🐔', label: 'Hen & Chicks' },
              { emoji: '🦘', label: 'Kangaroo & Joey' },
              { emoji: '🐱', label: 'Cat & Kitten' },
            ].map((item) => (
              <div
                key={item.label}
                className="flex flex-col items-center rounded-2xl border border-[#DCFCE7] bg-[#F0FDF4] p-3 text-center"
              >
                <span className="text-4xl" aria-hidden="true">{item.emoji}</span>
                <span className="mt-1 text-[11px] font-extrabold text-[#166534]">{item.label}</span>
              </div>
            ))}
          </div>
          <p className="mt-2 text-center text-xs font-extrabold text-[#166534]">
            Fig. 3.1 Living things reproduce for life to go on.
          </p>
        </section>

        {/* Mammals + Care of the young */}
        <section className="rounded-[26px] border-[3px] border-[#FDE68A] bg-[#FFFBEB] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#92400E]">
            SOME ANIMALS GIVE BIRTH TO YOUNG ONES · Mammals
          </h3>
          <p className="mt-2 text-[15px] leading-[1.7] text-[#2D3748]">
            Animals which give birth to young ones and feed them on their milk are called{' '}
            <strong>mammals</strong>. They are the most developed among all animals. Their bodies
            are covered with hair. Some examples of mammals are cats, horses, goats, rabbits and
            rats. Humans too are mammals. Though bats fly like birds, they are mammals too. The
            smallest living mammal is the <strong>Kitti&rsquo;s hog-nosed bat</strong>.
          </p>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
            <div className="rounded-2xl bg-white p-3 text-[13.5px] font-medium text-[#78350F] ring-1 ring-[#FDE68A]">
              🦇 This bat has a body about <strong>one inch long</strong> and weighs about{' '}
              <strong>two grams</strong>!
            </div>
            <div className="rounded-2xl bg-white p-3 text-[13.5px] font-medium text-[#1E3A8A] ring-1 ring-[#BFDBFE]">
              🐋 <strong>Whales and dolphins</strong>, even though they look like fish and have
              hairless bodies, are <strong>mammals</strong>!
            </div>
          </div>

          <h4 className="mt-4 font-display text-xs font-extrabold uppercase tracking-wide text-[#92400E]">
            Care of the young
          </h4>
          <p className="mt-1.5 text-[14.5px] leading-[1.7] text-[#2D3748]">
            Mammals take care of their babies for a long period of time. Usually the mother cares
            for the young. She feeds the babies, cleans them and keeps them warm. She protects them
            from enemies. As they grow, the mother teaches them to find food and live on their own.
            In certain mammals the father also helps. He hunts for food and guards the young ones.
            Human beings are the only mammals who look after not only their children but their
            grandchildren too!
          </p>
          <div className="mt-2.5 flex flex-wrap justify-center gap-3 text-xs font-extrabold text-[#92400E]">
            <span className="rounded-full bg-white px-3 py-1 ring-1 ring-[#FDE68A]">
              🐶 Fig. 3.2 Mammals nourish their babies with milk.
            </span>
            <span className="rounded-full bg-white px-3 py-1 ring-1 ring-[#FDE68A]">
              🐱 Fig. 3.3 Mammals take care of their young ones.
            </span>
          </div>
        </section>
      </div>
    );
  }

  if (kind === 'sci3-birds-egg') {
    const stages = [
      { day: 'BEGINNING', label: 'The embryo appears as a red spot in the yolk', dot: 4, chick: false },
      { day: '5TH DAY', label: 'The embryo becomes clearer', dot: 7, chick: false },
      { day: '10TH DAY', label: 'Large eyes are seen', dot: 11, chick: false },
      { day: '15TH DAY', label: 'Wings, legs and body start forming', dot: 15, chick: false },
      { day: '20TH DAY', label: 'Wings, legs and body are clearly seen', dot: 19, chick: false },
      { day: '21ST DAY', label: 'The chick comes out of the egg', dot: 22, chick: true },
    ];
    return (
      <div className="mt-4 space-y-5">
        <section className="rounded-[26px] border-[3px] border-[#93C5FD] bg-[#EFF6FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#1E40AF]">
            SOME ANIMALS LAY EGGS · Birds
          </h3>
          <p className="mt-2 text-[15px] leading-[1.7] text-[#2D3748]">
            Birds reproduce by laying eggs. Most birds build nests to lay eggs. They sit on the eggs
            to keep them warm. After some time the eggs hatch and baby birds come out.
          </p>
          <p className="mt-2 text-[15px] leading-[1.7] text-[#2D3748]">
            The eggs of all birds have a similar internal structure. Each egg has a hard protective
            outer shell. Within the shell is the egg white called the <strong>albumen</strong>.
            Within the albumen is the round, yellow <strong>yolk</strong>.
          </p>
          <p className="mt-2 text-[15px] leading-[1.7] text-[#2D3748]">
            Fig. 3.4 shows the different stages of the development of a chick. The chick is formed
            and grows inside the yolk. A growing baby is called an <strong>embryo</strong>. The
            chick embryo uses the yolk as its food. The embryo develops only if the egg is kept
            warm. The chick comes out after twenty-one days.
          </p>

          {/* Fig 3.4 Strip */}
          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
            {stages.map((st, idx) => (
              <div
                key={st.day}
                className="flex flex-col items-center rounded-2xl border border-[#BFDBFE] bg-white p-2.5 text-center shadow-xs"
              >
                <span className="rounded-full bg-[#DBEAFE] px-2 py-0.5 text-[9.5px] font-extrabold text-[#1E40AF]">
                  {st.day}
                </span>
                {st.chick ? (
                  <div className="my-2 text-4xl" aria-label="Chick hatching">🐣</div>
                ) : (
                  <svg viewBox="0 0 80 96" className="my-1.5 h-16 w-14" aria-label={st.day}>
                    <ellipse cx="40" cy="48" rx="30" ry="39" fill="#FFFFFF" stroke="#64748B" strokeWidth="2.5" />
                    <ellipse cx="40" cy="52" rx="22" ry="26" fill="#FDE68A" />
                    <circle cx="40" cy="52" r={Math.min(18, st.dot)} fill={idx === 0 ? '#DC2626' : '#F97316'} opacity={0.85} />
                    {idx >= 2 && <circle cx="35" cy="46" r="2.8" fill="#1F2937" />}
                    {idx >= 4 && (
                      <path d="M30 60 Q40 68 50 58" stroke="#92400E" strokeWidth="2" fill="none" />
                    )}
                    {idx === 0 && (
                      <>
                        <text x="40" y="18" textAnchor="middle" fontSize="6.5" fontWeight="800" fill="#475569">SHELL</text>
                        <text x="40" y="83" textAnchor="middle" fontSize="6.5" fontWeight="800" fill="#64748B">ALBUMEN</text>
                      </>
                    )}
                  </svg>
                )}
                <p className="text-[10px] font-semibold leading-tight text-[#4B5563]">{st.label}</p>
              </div>
            ))}
          </div>
          <p className="mt-2.5 text-center text-xs font-extrabold text-[#1E3A8A]">
            Fig. 3.4 Different stages of the development of a chick embryo
          </p>
        </section>

        {/* Checkpoint teaser (no spoiled answers!) */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-dashed border-[#86EFAC] bg-[#F0FDF4] px-4 py-3">
          <p className="text-[13.5px] font-extrabold text-[#166534]">
            🦉 Checkpoint (Page 125): Quick check on mammals, embryo &amp; yolk!
          </p>
          <span className="rounded-full bg-[#059669] px-3 py-1 text-[11px] font-extrabold text-white">
            Try in Activities → CP
          </span>
        </div>
      </div>
    );
  }

  if (kind === 'sci3-frog-cockroach') {
    return (
      <div className="mt-4 space-y-5">
        <section className="grid gap-4 rounded-[26px] border-[3px] border-[#86EFAC] bg-[#F0FDF4] p-4 shadow-sm sm:grid-cols-[1.25fr_1fr] sm:items-center">
          <div className="space-y-2.5">
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#166534]">
              Other egg-laying animals
            </h3>
            <p className="text-[14.5px] leading-[1.7] text-[#2D3748]">
              Not only birds, but animals like <strong>fish and frogs</strong> too lay eggs. They
              lay their eggs in water. They care for their babies only for a short time.
            </p>
            <p className="text-[14.5px] leading-[1.7] text-[#2D3748]">
              A fish lays thousands of eggs at a time in water. Out of these only a few hundred grow
              into baby fish. Many eggs and baby fish are eaten up by big fish.
            </p>
            <p className="text-[14.5px] leading-[1.7] text-[#2D3748]">
              A frog&rsquo;s egg develops into a <strong>tadpole</strong>. It keeps growing and
              slowly changes into an adult frog (Fig. 3.5).
            </p>
            <p className="text-[14.5px] leading-[1.7] text-[#2D3748]">
              <strong>Reptiles</strong> like lizards, turtles and snakes lay their eggs in holes in
              the ground. After laying the eggs some mothers go away and never come back. Many eggs
              are eaten up by other animals. Some eggs get warmth from the heat of the sun and
              hatch.
            </p>
          </div>
          {/* Fig 3.5 Frog cycle */}
          <div className="rounded-2xl border border-[#BBF7D0] bg-white p-3 text-center">
            <div className="grid grid-cols-2 gap-2">
              {[
                { emoji: '🫧', label: '1. EGGS' },
                { emoji: '〰️', label: '2. TADPOLE' },
                { emoji: '🦎', label: '3. YOUNG FROG' },
                { emoji: '🐸', label: '4. ADULT FROG' },
              ].map((s) => (
                <div key={s.label} className="rounded-xl bg-[#ECFDF5] py-2.5">
                  <div className="text-3xl" aria-hidden="true">{s.emoji}</div>
                  <div className="mt-1 text-[10px] font-extrabold text-[#166534]">{s.label}</div>
                </div>
              ))}
            </div>
            <p className="mt-2 text-[11px] font-extrabold text-[#166534]">
              Fig. 3.5 Life cycle of a frog
            </p>
          </div>
        </section>

        {/* Insects 3-stage cycle: Cockroach */}
        <section className="grid gap-4 rounded-[26px] border-[3px] border-[#FDBA74] bg-[#FFF7ED] p-4 shadow-sm sm:grid-cols-[1.2fr_1fr] sm:items-center">
          <div className="space-y-2.5">
            <h4 className="font-display text-xs font-extrabold uppercase tracking-wide text-[#9A3412]">
              All insects hatch from eggs
            </h4>
            <p className="text-[14.5px] leading-[1.7] text-[#2D3748]">
              Some insects like <strong>grasshoppers and cockroaches</strong> have three stages in
              their life cycle. The baby insect which comes out of the egg is called a{' '}
              <strong>nymph</strong>. It is very similar to the parent. After{' '}
              <strong>moulting</strong> many times, it changes into an adult (Fig. 3.6).
            </p>
            <p className="text-[14.5px] leading-[1.7] text-[#2D3748]">
              Other insects like <strong>houseflies and butterflies</strong> have four stages in
              their life cycle. The young one that hatches from the egg of these insects is called a{' '}
              <strong>larva</strong>. It is very different from the parent.
            </p>
          </div>
          <div className="rounded-2xl border border-[#FED7AA] bg-white p-3 text-center">
            <div className="flex items-center justify-around gap-1">
              {[
                { emoji: '🥚', label: 'STAGE 1\nEGG' },
                { emoji: '🦗', label: 'STAGE 2\nNYMPH' },
                { emoji: '🪳', label: 'STAGE 3\nADULT' },
              ].map((s, i) => (
                <div key={s.label} className="flex items-center gap-1">
                  <div className="rounded-xl bg-[#FFF7ED] px-2.5 py-2 text-center">
                    <div className="text-2xl" aria-hidden="true">{s.emoji}</div>
                    <div className="mt-0.5 whitespace-pre-line text-[9.5px] font-extrabold text-[#9A3412]">
                      {s.label}
                    </div>
                  </div>
                  {i < 2 && <span className="font-black text-[#EA580C]">→</span>}
                </div>
              ))}
            </div>
            <p className="mt-2 text-[11px] font-extrabold text-[#9A3412]">
              Fig. 3.6 Life cycle of a cockroach
            </p>
          </div>
        </section>
      </div>
    );
  }

  if (kind === 'sci3-butterfly') {
    const steps = [
      { stage: 'STAGE 1', name: 'EGGS', emoji: '🍃', bg: '#ECFDF5', text: '#166534' },
      { stage: 'STAGE 2', name: 'CATERPILLAR', emoji: '🐛', bg: '#FEF9C3', text: '#854D0E' },
      { stage: 'STAGE 3', name: 'PUPA', emoji: '🫛', bg: '#F0FDF4', text: '#14532D' },
      { stage: 'STAGE 4', name: 'ADULT', emoji: '🦋', bg: '#FFF1E6', text: '#9A3412' },
    ];
    return (
      <div className="mt-4 space-y-4">
        <section className="rounded-[26px] border-[3px] border-[#C4B5FD] bg-[#F5F3FF] p-4 shadow-sm">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {steps.map((s) => (
              <div
                key={s.stage}
                style={{ backgroundColor: s.bg }}
                className="flex flex-col items-center rounded-2xl border border-white p-3 text-center shadow-xs"
              >
                <span style={{ color: s.text }} className="text-[10px] font-extrabold tracking-wide">
                  {s.stage}
                </span>
                <span className="my-1.5 text-4xl" aria-hidden="true">{s.emoji}</span>
                <span style={{ color: s.text }} className="font-display text-xs font-extrabold">
                  {s.name}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-2 text-center text-xs font-extrabold text-[#5B21B6]">
            Fig. 3.7 Life cycle of a butterfly
          </p>
          <div className="mt-3 space-y-2 text-[15px] leading-[1.7] text-[#2D3748]">
            <p>
              It looks more like a worm. The larvae of different insects have different names. The
              larva of a housefly is called a <strong>maggot</strong>. The larva of a butterfly is
              called a <strong>caterpillar</strong>. The caterpillar eats leaves and grows rapidly.
              After some time it stops eating and forms a covering called <strong>pupa</strong>{' '}
              around itself. Later the pupa bursts open and the butterfly comes out.
            </p>
            <p className="font-semibold text-[#5B21B6]">
              Adult insects do not look after their babies.
            </p>
          </div>
        </section>
      </div>
    );
  }

  if (kind === 'sci3-do-and-learn') {
    return (
      <div className="mt-4 space-y-4">
        {/* Experiment G */}
        <section className="rounded-[24px] border-[3px] border-[#86EFAC] bg-[#F0FDF4] p-4 shadow-sm">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#059669] px-3 py-0.5 text-[10.5px] font-extrabold text-white">
              EXPERIMENT G
            </span>
            <h3 className="font-display text-sm font-extrabold text-[#166534]">
              Observe the life cycle of a butterfly.
            </h3>
          </div>
          <p className="mt-2 text-[14.5px] leading-[1.7] text-[#2D3748]">
            Look on the underside of leaves. The leaves of some plants like the lemon may have tiny
            eggs on them. They are the eggs of a butterfly. Pluck a few such leaves. Put them in a
            jar with a wide mouth. Tie a thin muslin cloth over the mouth of the jar. Keep the jar
            clean and well supplied with fresh lemon leaves. After a day or two, you will see tiny
            dark caterpillars with white spots. When the caterpillars turn green, put a twig in the
            jar for them to rest on. Very soon, the caterpillars will change into pupae. When a
            butterfly wriggles out from a pupa, open the jar and keep it out in the sun. Let the
            butterfly fly out.
          </p>
        </section>

        {/* Crossword teaser + Values teaser */}
        <section className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border-2 border-dashed border-[#C4B5FD] bg-[#F5F3FF] p-3.5">
            <h4 className="font-display text-xs font-extrabold uppercase tracking-wide text-[#5B21B6]">
              🧩 H · Solve the Crossword
            </h4>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#4C1D95]">
              Crack all 8 Across &amp; Down clues from page 128 inside Activities →{' '}
              <strong>H</strong>!
            </p>
          </div>
          <div className="rounded-2xl border-2 border-dashed border-[#FDE68A] bg-[#FFFBEB] p-3.5">
            <h4 className="font-display text-xs font-extrabold uppercase tracking-wide text-[#92400E]">
              🪺 I · Values
            </h4>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#78350F]">
              You find a nest with eggs in your balcony. Answer what you would do inside Activities
              → <strong>I</strong>!
            </p>
          </div>
        </section>
      </div>
    );
  }

  return null;
}
