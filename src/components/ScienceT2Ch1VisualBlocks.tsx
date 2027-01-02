import type { VisualBlockKey } from '../types/domain';

interface ScienceT2Ch1VisualBlockProps {
  kind: VisualBlockKey;
}

export function isSciT2Ch1VisualBlock(kind: VisualBlockKey): boolean {
  return kind.startsWith('sci-t2-c1-');
}

export function ScienceT2Ch1VisualBlock({ kind }: ScienceT2Ch1VisualBlockProps) {
  if (kind === 'sci-t2-c1-sets') {
    return (
      <div className="mt-4 space-y-5">
        {/* Get Set, Go! poem */}
        <section className="rounded-[26px] border-[3px] border-[#86EFAC] bg-[#F0FDF4] p-4 shadow-sm">
          <span className="inline-flex items-center rounded-full bg-[#059669] px-3.5 py-1 font-display text-xs font-extrabold text-white shadow-xs">
            Get Set, Go!
          </span>
          <p className="mt-2.5 text-[14.5px] font-medium text-[#1E3A2F]">
            Whenever you feel lazy about brushing your teeth, think of this poem. You can even write
            it down and put it up on the wall near your bed.
          </p>
          <blockquote className="mt-2.5 rounded-2xl border border-[#BBF7D0] bg-white px-4 py-3 text-[15px] italic leading-[1.8] text-[#14532D]">
            Your teeth are important &ndash; they help you to chew,
            <br />
            They help you to smile and say, &ldquo;How do you do?&rdquo;
            <br />
            Be sure to take care of them morning and night,
            <br />
            By brushing and flossing, you&rsquo;ll keep your teeth bright.
          </blockquote>
        </section>

        {/* Intro + Two sets of teeth + Fig 1.1 */}
        <section className="grid gap-4 rounded-[26px] border-[3px] border-[#BBF7D0] bg-white p-4 shadow-sm sm:grid-cols-[1.2fr_1fr] sm:items-start">
          <div className="space-y-3 text-[15px] leading-[1.75] text-[#2D3748]">
            <p>
              When a photographer asks us to say &lsquo;cheese&rsquo;, she/he actually wants us to
              smile. Clean and well-kept teeth make our smile beautiful. They give proper shape to
              our face. Teeth help us to speak clearly. They enable us to bite and chew food. This
              makes digestion easy. So, our teeth are a very important part of our body.
            </p>
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#047857]">
              TWO SETS OF TEETH
            </h3>
            <p>
              A newborn baby has <strong>no teeth</strong>. She/he cuts her/his first tooth when
              she/he is about six months old. By the time the baby is two-and-a-half years old,
              she/he has <strong>20 teeth</strong>. These are called{' '}
              <strong className="rounded bg-[#DCFCE7] px-1.5 py-0.5 text-[#14532D]">
                milk teeth or temporary teeth
              </strong>
              .
            </p>
            <p>
              Between the ages of six and twelve, the milk teeth fall out one by one and new ones
              grow in their place. This new set consists of <strong>32 teeth</strong>, 16 in the
              upper jaw and 16 in the lower jaw. These are called{' '}
              <strong className="rounded bg-[#FEF3C7] px-1.5 py-0.5 text-[#92400E]">
                permanent teeth
              </strong>
              .
            </p>
          </div>
          <div className="rounded-2xl border border-[#DCFCE7] bg-[#FAFDF9] p-2">
            <img
              src="/images/sci-t2-ch1-fig1-1.jpg"
              alt="Fig. 1.1 Two sets of teeth: temporary teeth and permanent teeth"
              className="mx-auto block h-auto w-full rounded-xl object-contain"
            />
          </div>
        </section>
      </div>
    );
  }

  if (kind === 'sci-t2-c1-kinds-struct') {
    return (
      <div className="mt-4 space-y-5">
        {/* Kinds of teeth + Fig 1.2 */}
        <section className="rounded-[26px] border-[3px] border-[#93C5FD] bg-[#EFF6FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#1E40AF]">
            KINDS OF TEETH
          </h3>
          <p className="mt-1 text-[14.5px] text-[#374151]">
            Fig. 1.2 shows the four kinds of teeth in a permanent set.
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-white p-3.5 text-[14.5px] leading-[1.7] text-[#2D3748] ring-1 ring-[#BFDBFE]">
              <h4 className="font-display text-xs font-extrabold uppercase text-[#1E40AF]">
                Incisors or cutting teeth
              </h4>
              <p className="mt-1">
                The four chisel-shaped teeth at the front of each jaw are incisors. We use them to
                cut and bite our food.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-3.5 text-[14.5px] leading-[1.7] text-[#2D3748] ring-1 ring-[#BFDBFE]">
              <h4 className="font-display text-xs font-extrabold uppercase text-[#1E40AF]">
                Canines or tearing teeth
              </h4>
              <p className="mt-1">
                On either side of the cutting teeth is a sharp tooth. These are canines which we use
                to tear pieces of food.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-3.5 text-[14.5px] leading-[1.7] text-[#2D3748] ring-1 ring-[#BFDBFE]">
              <h4 className="font-display text-xs font-extrabold uppercase text-[#1E40AF]">
                Premolars or cracking teeth
              </h4>
              <p className="mt-1">
                There are four premolars in each jaw. These are the broad teeth next to the canines.
                They act like nutcrackers. They are meant for crushing food.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-3.5 text-[14.5px] leading-[1.7] text-[#2D3748] ring-1 ring-[#BFDBFE]">
              <h4 className="font-display text-xs font-extrabold uppercase text-[#1E40AF]">
                Molars or grinding teeth
              </h4>
              <p className="mt-1">
                There are six molars in each jaw. They are broader than the premolars and have broad
                upper surfaces to grind food.
              </p>
            </div>
          </div>
          <div className="mt-3 overflow-hidden rounded-2xl border border-[#BFDBFE] bg-white p-2">
            <img
              src="/images/sci-t2-ch1-fig1-2.jpg"
              alt="Fig. 1.2 Kinds of teeth: incisors, canines, premolars and molars"
              className="mx-auto block h-auto max-h-[260px] w-full rounded-xl object-contain"
            />
          </div>
        </section>

        {/* Structure of a tooth + Fig 1.3 */}
        <section className="grid gap-4 rounded-[26px] border-[3px] border-[#FDE68A] bg-[#FFFBEB] p-4 shadow-sm sm:grid-cols-[1.2fr_1fr] sm:items-center">
          <div className="space-y-2.5 text-[15px] leading-[1.72] text-[#2D3748]">
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#92400E]">
              THE STRUCTURE OF A TOOTH
            </h3>
            <p>
              A tooth has three parts: the <strong>crown</strong>, the <strong>neck</strong> and the{' '}
              <strong>root</strong> (Fig. 1.3). The crown is seen above the gum. The root remains
              inside the gum.
            </p>
            <p>
              The outer cover of a tooth is very hard. It is called <strong>enamel</strong>. Enamel
              is the hardest substance in our body. Below it lies the <strong>dentine</strong>. It
              is also quite hard. Inside the dentine is the <strong>pulp</strong>. It is soft and
              has blood vessels and nerves. The nerves are connected to the gum through a hole in
              the root.
            </p>
          </div>
          <div className="rounded-2xl border border-[#FDE68A] bg-white p-2">
            <img
              src="/images/sci-t2-ch1-fig1-3.jpg"
              alt="Fig. 1.3 Structure of a tooth"
              className="mx-auto block h-auto w-full rounded-xl object-contain"
            />
          </div>
        </section>
      </div>
    );
  }

  if (kind === 'sci-t2-c1-care-microbes') {
    return (
      <div className="mt-4 space-y-5">
        <section className="rounded-[26px] border-[3px] border-[#86EFAC] bg-[#F0FDF4] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#166534]">
            CARE OF TEETH
          </h3>
          <p className="mt-2 text-[15px] leading-[1.72] text-[#2D3748]">
            If we take good care of our teeth, we can save them from <strong>decaying</strong>. Bits
            of food that remain stuck to the teeth can cause the growth of bacteria. Bacteria first
            attack the enamel and form a sticky coating called <strong>plaque</strong>. Then they
            attack the dentine and finally the pulp. When the bacteria reach the nerves within the
            pulp, they cause pain. Tooth decay results in bad breath, cavities, toothache, bleeding
            gums and indigestion.
          </p>
          <p className="mt-2 text-[15px] leading-[1.72] text-[#2D3748]">
            <strong>Calcium</strong> and <strong>Vitamin C</strong> are important for healthy teeth
            and gums. Foods like milk, eggs, cheese and cottage cheese are rich sources of calcium.
            Vitamin C is present in oranges, guavas, papayas, tomatoes and green leafy vegetables
            like spinach and cabbage.
          </p>

          <div className="mt-3 grid gap-3 sm:grid-cols-[1.2fr_1fr] sm:items-center">
            <div>
              <h4 className="font-display text-xs font-extrabold uppercase tracking-wide text-[#166534]">
                Tips to keep teeth healthy
              </h4>
              <ul className="mt-1.5 space-y-1 pl-5 text-[14.5px] text-[#2D3748] list-disc">
                <li>
                  Brush your teeth every morning and every night before going to bed. Move your
                  brush both upwards and downwards (Fig. 1.4).
                </li>
                <li>Use a <strong>dental floss</strong> to clean between two teeth.</li>
                <li>Wash your mouth after every meal.</li>
                <li>Do not have too many sweets or colas.</li>
                <li>Visit your dentist regularly for checkups.</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-[#BBF7D0] bg-white p-2">
              <img
                src="/images/sci-t2-ch1-fig1-4.jpg"
                alt="Fig. 1.4 Regular brushing of teeth prevents tooth decay"
                className="mx-auto block h-auto w-full rounded-xl object-contain"
              />
            </div>
          </div>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-dashed border-[#86EFAC] bg-[#F0FDF4] px-4 py-3">
          <p className="text-[13.5px] font-extrabold text-[#166534]">
            🦉 Checkpoint (Page 102): Newborn teeth, molars &amp; enamel!
          </p>
          <span className="rounded-full bg-[#059669] px-3 py-1 text-[11px] font-extrabold text-white">
            Try in Activities → CP
          </span>
        </div>

        {/* Microbes intro + Fig 1.5 */}
        <section className="grid gap-4 rounded-[26px] border-[3px] border-[#C4B5FD] bg-[#F5F3FF] p-4 shadow-sm sm:grid-cols-[1.2fr_1fr] sm:items-center">
          <div className="space-y-2.5 text-[15px] leading-[1.72] text-[#2D3748]">
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#5B21B6]">
              MICROBES
            </h3>
            <p>
              <strong>Microbes</strong> are tiny living things. They can be seen only through a
              microscope. Microbes are found everywhere. They grow rapidly wherever they get{' '}
              <strong>warmth, moisture, food and air</strong>. They may grow in soil, in water,
              inside or outside our body and in the bodies of other animals. Our mouth and blood
              provide favourable conditions for certain microbes. Some microbes cause diseases in
              human beings. Disease-causing microbes are called <strong>germs</strong>. However,
              some microbes are useful.
            </p>
            <h4 className="font-display text-xs font-extrabold uppercase tracking-wide text-[#5B21B6]">
              Kinds of microbes · Bacteria
            </h4>
            <p>
              There are four main kinds of microbes. <strong>Bacteria</strong> are single-celled
              microbes. They may be rod-shaped, spiral or round. Harmful bacteria can cause diseases
              like typhoid, tuberculosis and pneumonia.
            </p>
          </div>
          <div className="rounded-2xl border border-[#DDD6FE] bg-white p-2">
            <img
              src="/images/sci-t2-ch1-fig1-5.jpg"
              alt="Fig. 1.5 Kinds of microbes: bacteria, virus, protozoa and fungus"
              className="mx-auto block h-auto w-full rounded-xl object-contain"
            />
          </div>
        </section>
      </div>
    );
  }

  if (kind === 'sci-t2-c1-microbes-useful') {
    return (
      <div className="mt-4 space-y-5">
        <div className="rounded-2xl border-2 border-[#FCD34D] bg-[#FFFBEB] px-4 py-3">
          <span className="inline-block rounded-full bg-[#B45309] px-2.5 py-0.5 text-[10.5px] font-extrabold text-white">
            FactWise
          </span>
          <p className="mt-1 text-[14px] text-[#78350F]">
            Microbes are the oldest form of life on earth. They outnumber all other living things on
            earth and make up most living matter. Most microbes do not cause any disease.
          </p>
        </div>

        <section className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-3.5 text-[14.5px] leading-[1.7] text-[#2D3748]">
            <h4 className="font-display text-xs font-extrabold uppercase text-[#1E40AF]">Viruses</h4>
            <p className="mt-1">
              <strong>Viruses</strong> are smaller than bacteria and can be seen only through a
              powerful microscope. They cause diseases like chickenpox, flu, polio, dengue (say
              den-gi) and common cold.
            </p>
          </div>
          <div className="rounded-2xl border border-[#86EFAC] bg-[#F0FDF4] p-3.5 text-[14.5px] leading-[1.7] text-[#2D3748]">
            <h4 className="font-display text-xs font-extrabold uppercase text-[#166534]">
              Protozoa
            </h4>
            <p className="mt-1">
              <strong>Protozoa</strong> are single-celled microbes. Diseases like{' '}
              <strong>malaria</strong> and <strong>dysentery</strong> are caused by protozoa.
            </p>
          </div>
          <div className="rounded-2xl border border-[#FDBA74] bg-[#FFF7ED] p-3.5 text-[14.5px] leading-[1.7] text-[#2D3748]">
            <h4 className="font-display text-xs font-extrabold uppercase text-[#9A3412]">Fungi</h4>
            <p className="mt-1">
              <strong>Fungi</strong> (singular: fungus) are microbes which grow on decaying matter
              and cause skin diseases like <strong>ringworm</strong> and{' '}
              <strong>athlete&rsquo;s foot</strong>.
            </p>
          </div>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#86EFAC] bg-[#F0FDF4] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#166534]">
            Some microbes are useful
          </h3>
          <p className="mt-1.5 text-[15px] leading-[1.7] text-[#2D3748]">
            Some fungi are useful. A type of fungi called <strong>yeast</strong> helps to make bread
            soft. Some bacteria are also useful. They:
          </p>
          <ul className="mt-2 space-y-1 pl-5 text-[14.5px] text-[#2D3748] list-disc">
            <li>change milk into curd.</li>
            <li>produce vitamins in our body.</li>
            <li>help in the rotting of dead plants and animals.</li>
            <li>help in the digestion of roughage in animals.</li>
          </ul>
        </section>

        <section className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border-2 border-dashed border-[#C4B5FD] bg-[#F5F3FF] p-3.5">
            <h4 className="font-display text-xs font-extrabold uppercase tracking-wide text-[#5B21B6]">
              🧩 F · Solve the Crossword
            </h4>
            <p className="mt-1 text-[13.5px] text-[#4C1D95]">
              Crack all 7 Across &amp; Down clues from page 105 inside Activities →{' '}
              <strong>F</strong>!
            </p>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border-2 border-dashed border-[#FDE68A] bg-[#FFFBEB] p-3">
            <img
              src="/images/sci-t2-ch1-dentist.jpg"
              alt="Dentist speaking to class"
              className="h-16 w-24 shrink-0 rounded-xl object-cover"
            />
            <div>
              <h4 className="font-display text-xs font-extrabold uppercase tracking-wide text-[#92400E]">
                🪥 H · Life Skills
              </h4>
              <p className="mt-0.5 text-[12.5px] text-[#78350F]">
                Questions for the dentist — check Activities → <strong>H</strong>!
              </p>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return null;
}
