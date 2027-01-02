import type { VisualBlockKey } from '../types/domain';

interface ScienceCh4VisualBlockProps {
  kind: VisualBlockKey;
}

export function isSciCh4VisualBlock(kind: VisualBlockKey): boolean {
  return kind.startsWith('sci4-');
}

export function ScienceCh4VisualBlock({ kind }: ScienceCh4VisualBlockProps) {
  if (kind === 'sci4-habitats-1') {
    return (
      <div className="mt-4 space-y-5">
        {/* Dinosaurs + Adaptation + Habitat + Terrestrial */}
        <section className="rounded-[26px] border-[3px] border-[#BBF7D0] bg-white p-4 shadow-sm">
          <p className="text-[15.5px] leading-[1.75] text-[#2D3748]">
            Millions of years ago, huge animals called <strong>dinosaurs</strong> roamed the earth.
            Now there are no dinosaurs. Do you know why? Some scientists believe this happened due
            to a sudden change in the earth&rsquo;s climate. They believe that it became very cold
            and the dinosaurs could not adjust to the cold conditions and died. In the natural
            world, a plant or an animal adapts or changes itself to suit its surroundings. This
            happens over hundreds and thousands of years.{' '}
            <strong className="rounded bg-[#DCFCE7] px-1.5 py-0.5 text-[#14532D]">
              This process of changing to suit the surroundings is called adaptation.
            </strong>{' '}
            Living things that are able to adapt themselves to their surroundings survive. Those
            that cannot adapt die.
          </p>

          <h3 className="mt-4 font-display text-sm font-extrabold uppercase tracking-wide text-[#047857]">
            ADAPTATIONS TO ENVIRONMENT
          </h3>
          <p className="mt-1.5 text-[15.5px] leading-[1.75] text-[#2D3748]">
            <strong className="rounded bg-[#FEF3C7] px-1.5 py-0.5 text-[#92400E]">
              The natural home of an animal is called its habitat.
            </strong>{' '}
            Animals can be grouped according to their habitats.
          </p>

          <h4 className="mt-4 font-display text-xs font-extrabold uppercase tracking-wide text-[#166534]">
            Terrestrial animals
          </h4>
          <p className="mt-1.5 text-[15px] leading-[1.7] text-[#2D3748]">
            Animals like horses, lions and camels live on land. They are called{' '}
            <strong>terrestrial animals</strong>. Such animals have legs to move and lungs to
            breathe. They have well-developed sense organs and a nervous system in order to sense
            the changes in their surroundings. Animals like snakes do not have legs. They have
            plates or scales that help them crawl. Animals like polar bears and arctic foxes live in
            cold regions. They have fur on their bodies to keep them warm. They have fat under the
            skin to be used as food in winter. Some animals like lizards and frogs sleep for several
            months to protect themselves from the cold. This is called{' '}
            <strong className="rounded bg-[#DBEAFE] px-1.5 py-0.5 text-[#1E3A8A]">
              hibernation
            </strong>
            . The skin of desert animals is thick and not very hairy. It protects them from the heat
            of the sun.
          </p>

          <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {[
              { emoji: '🦌', fig: 'Fig. 4.1', text: 'A deer runs with the help of its legs.' },
              { emoji: '🐍', fig: 'Fig. 4.2', text: 'A snake crawls with muscles and scales.' },
              { emoji: '🐻‍❄️', fig: 'Fig. 4.3', text: 'Fur on a polar bear keeps it warm.' },
              { emoji: '🐫', fig: 'Fig. 4.4', text: 'Thick skin protects a camel from heat.' },
            ].map((c) => (
              <div
                key={c.fig}
                className="flex flex-col items-center rounded-2xl border border-[#DCFCE7] bg-[#F0FDF4] p-2.5 text-center"
              >
                <span className="text-4xl" aria-hidden="true">{c.emoji}</span>
                <span className="mt-1 text-[10px] font-extrabold text-[#166534]">{c.fig}</span>
                <span className="mt-0.5 text-[11px] leading-snug text-[#374151]">{c.text}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (kind === 'sci4-habitats-2') {
    return (
      <div className="mt-4 space-y-4">
        <section className="rounded-[26px] border-[3px] border-[#7DD3FC] bg-[#F0F9FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#0369A1]">
            Aquatic animals
          </h3>
          <p className="mt-1.5 text-[15px] leading-[1.7] text-[#2D3748]">
            Animals that live in water are called <strong>aquatic animals</strong>. Fish, snails,
            turtles and crabs are some aquatic animals. Such animals have fins or limbs suited for
            swimming in water. The webbed feet of a duck and the paddle-like limbs of a turtle help
            them to push back water while swimming (Fig. 4.5). Fish and crabs have gills that help
            them to breathe in water (Fig. 4.6).
          </p>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
            <div className="flex items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-[#BAE6FD]">
              <span className="text-4xl" aria-hidden="true">🐢</span>
              <p className="text-xs font-bold text-[#0369A1]">
                Fig. 4.5 The paddle-like limbs of a turtle help it to swim.
              </p>
            </div>
            <div className="flex items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-[#BAE6FD]">
              <span className="text-4xl" aria-hidden="true">🦀</span>
              <p className="text-xs font-bold text-[#0369A1]">
                Fig. 4.6 The gills in a crab help it to breathe in water.
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#86EFAC] bg-[#F0FDF4] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#166534]">
            Amphibians
          </h3>
          <p className="mt-1.5 text-[15px] leading-[1.7] text-[#2D3748]">
            Animals that can live both on land and in water are called{' '}
            <strong>amphibians</strong>. Some amphibians are <strong>frogs, toads, salamanders</strong>{' '}
            and <strong>newts</strong>. They have limbs that help them in swimming (Fig. 4.7). A
            moist skin helps them to breathe in water. However, they also have lungs which help them
            to breathe on land.
          </p>
          <div className="mt-3 grid grid-cols-3 gap-2.5">
            {[
              { emoji: '🐸', name: 'FROG' },
              { emoji: '🟤', name: 'TOAD' },
              { emoji: '🦎', name: 'SALAMANDER' },
            ].map((a) => (
              <div key={a.name} className="rounded-2xl bg-white py-2.5 text-center ring-1 ring-[#BBF7D0]">
                <div className="text-3xl" aria-hidden="true">{a.emoji}</div>
                <div className="mt-1 text-[10.5px] font-extrabold text-[#166534]">{a.name}</div>
              </div>
            ))}
          </div>
          <p className="mt-2 text-center text-xs font-extrabold text-[#166534]">
            Fig. 4.7 Amphibians have limbs for swimming, moist skin to breathe in water and lungs to
            breathe on land.
          </p>
        </section>
      </div>
    );
  }

  if (kind === 'sci4-aerial-arboreal') {
    return (
      <div className="mt-4 space-y-4">
        <section className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-[24px] border-[3px] border-[#93C5FD] bg-[#EFF6FF] p-4 shadow-sm">
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#1E40AF]">
              Aerial animals
            </h3>
            <p className="mt-1.5 text-[14.5px] leading-[1.7] text-[#2D3748]">
              Animals that fly are called <strong>aerial animals</strong>. These animals have wings
              to fly (Fig. 4.8). Most birds and insects can fly.{' '}
              <strong>Bats are the only mammals that can fly.</strong> Animals which fly have a
              light body because of light bones and feathers. The body of flying animals is boat
              shaped so that it can easily cut through the air.
            </p>
            <div className="mt-3 flex flex-wrap justify-center gap-2 text-[11px] font-extrabold text-[#1E40AF]">
              <span className="rounded-full bg-white px-2.5 py-1 ring-1 ring-[#BFDBFE]">🐦 SWALLOW</span>
              <span className="rounded-full bg-white px-2.5 py-1 ring-1 ring-[#BFDBFE]">🦇 BAT</span>
              <span className="rounded-full bg-white px-2.5 py-1 ring-1 ring-[#BFDBFE]">🦅 EAGLE</span>
              <span className="rounded-full bg-white px-2.5 py-1 ring-1 ring-[#BFDBFE]">🪿 GOOSE</span>
            </div>
            <p className="mt-1.5 text-center text-[10.5px] font-bold text-[#1E3A8A]">
              Fig. 4.8 Aerial animals have wings to fly.
            </p>
          </div>

          <div className="rounded-[24px] border-[3px] border-[#FDE68A] bg-[#FFFBEB] p-4 shadow-sm">
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#92400E]">
              Arboreal animals
            </h3>
            <p className="mt-1.5 text-[14.5px] leading-[1.7] text-[#2D3748]">
              Some animals spend most of their time on trees. They are called{' '}
              <strong>arboreal animals</strong>. Monkeys, tree lizards, flying squirrels and opossums
              are some arboreal animals. They have claws and broad hip girdles to support their body
              while climbing. A monkey&rsquo;s long and curly tail helps it to swing from a branch
              (Fig. 4.9).
            </p>
            <div className="mt-3 flex items-center justify-center gap-2 rounded-2xl bg-white py-2.5 text-xs font-extrabold text-[#92400E] ring-1 ring-[#FDE68A]">
              <span className="text-3xl" aria-hidden="true">🐒</span>
              <span>Fig. 4.9 Monkey, an arboreal animal</span>
            </div>
          </div>
        </section>

        {/* Checkpoint teaser (no spoiled answers!) */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-dashed border-[#86EFAC] bg-[#F0FDF4] px-4 py-3">
          <p className="text-[13.5px] font-extrabold text-[#166534]">
            🦉 Checkpoint (Page 131): Cold areas, gills &amp; aerial animals!
          </p>
          <span className="rounded-full bg-[#059669] px-3 py-1 text-[11px] font-extrabold text-white">
            Try in Activities → CP
          </span>
        </div>
      </div>
    );
  }

  if (kind === 'sci4-food-protection') {
    const foodGroups = [
      {
        emoji: '🦒',
        label: 'Herbivores',
        bg: '#F0FDF4',
        border: '#86EFAC',
        text: '#166534',
        desc: 'Plant-eating animals. Cows, goats and giraffes eat plants. They have sharp biting and strong grinding teeth, and long, strong legs to travel long distances in search of food.',
      },
      {
        emoji: '🦁',
        label: 'Carnivores',
        bg: '#FFF7ED',
        border: '#FDBA74',
        text: '#9A3412',
        desc: 'Flesh-eating animals. Lions, tigers and dogs have well-developed tearing teeth. Flesh-eating birds like eagles and vultures have sharp beaks and claws.',
      },
      {
        emoji: '🐻',
        label: 'Omnivores',
        bg: '#F5F3FF',
        border: '#C4B5FD',
        text: '#5B21B6',
        desc: 'Animals that eat both plants and animals. Bears, crows and cockroaches are some omnivores.',
      },
      {
        emoji: '🦟',
        label: 'Parasites',
        bg: '#FEF2F2',
        border: '#FCA5A5',
        text: '#991B1B',
        desc: 'Live on or inside the bodies of other animals (hosts) for food. Mosquitoes, leeches, hookworms and bugs have suckers or sucking tubes to suck blood.',
      },
    ];
    return (
      <div className="mt-4 space-y-5">
        <section className="rounded-[26px] border-[3px] border-[#BBF7D0] bg-white p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#047857]">
            ADAPTATIONS FOR FOOD
          </h3>
          <p className="mt-1 text-[14.5px] text-[#374151]">
            Animals eat plants or other animals. They can be classified into four groups according
            to the type of food they eat (Fig. 4.10).
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {foodGroups.map((g) => (
              <div
                key={g.label}
                style={{ backgroundColor: g.bg, borderColor: g.border }}
                className="rounded-2xl border-2 p-3"
              >
                <div className="flex items-center gap-2">
                  <span className="text-3xl" aria-hidden="true">{g.emoji}</span>
                  <span style={{ color: g.text }} className="font-display text-sm font-extrabold">
                    {g.label}
                  </span>
                </div>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#2D3748]">{g.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#C4B5FD] bg-[#F5F3FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#5B21B6]">
            ADAPTATIONS FOR PROTECTION
          </h3>
          <p className="mt-1.5 text-[14.5px] leading-[1.7] text-[#2D3748]">
            It is very important for animals to protect themselves and live long enough to
            reproduce. Let us read about the three most common ways by which animals save themselves
            from being eaten up by other animals.
          </p>
          <ul className="mt-2 space-y-1.5 pl-5 text-[14.5px] leading-[1.7] text-[#2D3748] list-disc">
            <li>
              Houseflies, fish, frogs and deer <strong>move very fast</strong> to escape from their
              enemies.
            </li>
            <li>
              Whales, elephants and hippos are <strong>too big</strong> to be eaten by other
              animals.
            </li>
            <li>
              Zebras, tigers and leopards have stripes or spots on their bodies which help them to{' '}
              <strong>merge or mix with their surroundings</strong>. This is called{' '}
              <strong className="rounded bg-[#EDE9FE] px-1.5 py-0.5 text-[#5B21B6]">
                camouflage
              </strong>
              .
            </li>
            <li>
              In polar regions, arctic foxes have brown coats in summer but grow white fur in
              winter. Insects like the <strong>stick insect</strong> and the{' '}
              <strong>leaf insect</strong> look like what their names suggest! (Fig. 4.11)
            </li>
          </ul>
          <div className="mt-3 rounded-2xl border-2 border-[#FCD34D] bg-[#FFFBEB] px-3.5 py-2.5">
            <span className="inline-block rounded-full bg-[#B45309] px-2.5 py-0.5 text-[10.5px] font-extrabold text-white">
              FactWise
            </span>
            <p className="mt-1 text-[13.5px] text-[#78350F]">
              The <strong>sea urchin</strong> is just 3 to 10 cm long but can kill a shark! Its body
              is covered with spiny points. When a shark swallows it, the sea urchin curls itself
              into a deadly spiky ball &ndash; then bores and eats its way out through the
              shark&rsquo;s stomach and escapes.
            </p>
          </div>
        </section>
      </div>
    );
  }

  if (kind === 'sci4-do-and-learn') {
    return (
      <div className="mt-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-dashed border-[#86EFAC] bg-[#F0FDF4] px-4 py-3">
          <p className="text-[13.5px] font-extrabold text-[#166534]">
            📊 Table C (Page 134): Complete the habitat table inside Activities → <strong>C</strong>!
          </p>
          <span className="rounded-full bg-[#059669] px-3 py-1 text-[11px] font-extrabold text-white">
            Interactive Table Quiz
          </span>
        </div>

        <section className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-3.5">
            <h4 className="font-display text-xs font-extrabold uppercase tracking-wide text-[#1E40AF]">
              🚌 G · Plan a Class Field Trip
            </h4>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#1E3A8A]">
              Visit a zoo, a wildlife sanctuary or a national park. Divide the class into four
              groups to make a chart on <strong>arboreal, aerial, aquatic</strong> and{' '}
              <strong>terrestrial</strong> animals.
            </p>
          </div>
          <div className="rounded-2xl border border-[#DDD6FE] bg-[#F5F3FF] p-3.5">
            <h4 className="font-display text-xs font-extrabold uppercase tracking-wide text-[#5B21B6]">
              🐼 H · Giant Panda Club!
            </h4>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#4C1D95]">
              Giant Pandas live in bamboo forests high in the mountains. Make a project on the Giant
              Panda and find out about efforts being made to save it from extinction!
            </p>
          </div>
        </section>
      </div>
    );
  }

  return null;
}
