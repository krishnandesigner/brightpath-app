import type { VisualBlockKey } from '../types/domain';

interface ScienceT3Ch4VisualBlockProps {
  kind: VisualBlockKey;
}

export function isSciT3Ch4VisualBlock(kind: VisualBlockKey): boolean {
  return kind.startsWith('sci-t3-c4-');
}

export function ScienceT3Ch4VisualBlock({ kind }: ScienceT3Ch4VisualBlockProps) {
  if (kind === 'sci-t3-c4-environment') {
    return (
      <div className="mt-4 space-y-5">
        <section className="rounded-[26px] border-[3px] border-[#FDE68A] bg-[#FFFBEB] p-4 shadow-sm">
          <p className="text-[15px] leading-[1.75] text-[#2D3748]">
            The <strong>environment</strong> includes all living and non-living things surrounding
            us. This includes land, water, air, plants and animals. Human beings are also a part of
            it.
          </p>
          <p className="mt-2.5 text-[15px] leading-[1.75] text-[#2D3748]">
            The environment keeps on changing due to rise in population. As the population is
            increasing day by day, more and more houses are being made. Where does the land for
            making these houses come from? More and more trees are being cut down to make this land
            available. New factories are being set up to meet the various demands of human beings.
            The number of vehicles running on the road too is increasing continuously. The smoke
            produced from them is also increasing and the purity of air, water and land is getting
            affected. In other words, air, water and land are getting polluted.
          </p>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#93C5FD] bg-white p-3 text-center shadow-sm">
          <img
            src="/images/sci-t3-ch4-fig4-1.jpg"
            alt="Fig. 4.1 Land for these buildings is made available by cutting down a large number of trees"
            className="mx-auto block max-h-60 w-auto rounded-xl object-contain"
          />
          <p className="mt-2 text-xs font-bold text-[#1E40AF]">
            Fig. 4.1 Land for these buildings is made available by cutting down a large number of
            trees.
          </p>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#FCA5A5] bg-[#FEF2F2] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#991B1B]">
            POLLUTION
          </h3>
          <p className="mt-1.5 text-[15px] leading-[1.75] text-[#2D3748]">
            <strong>Pollution</strong> means the presence of harmful substances in air, water and
            land that can cause harm or discomfort to human beings and other living organisms. The
            harmful substances which pollute air, water and land are called{' '}
            <strong>pollutants</strong>.
          </p>
        </section>
      </div>
    );
  }

  if (kind === 'sci-t3-c4-pollution-types') {
    return (
      <div className="mt-4 space-y-5">
        <section className="grid gap-4 rounded-[26px] border-[3px] border-[#93C5FD] bg-[#EFF6FF] p-4 shadow-sm sm:grid-cols-[1fr_220px] sm:items-center">
          <div>
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#1E40AF]">
              Air pollution
            </h3>
            <p className="mt-1.5 text-[14.5px] leading-[1.7] text-[#2D3748]">
              As the number of vehicles and industrial units increase, air pollution increases. This
              is because of the burning of fuels like coal, petrol or diesel in vehicles and
              factories. The smoke from these vehicles and factories is released into the air, making
              it dirty and unfit for breathing. Gases like carbon dioxide and methane from
              industrial units also mix with the air and pollute it.
            </p>
          </div>
          <div className="rounded-2xl border-2 border-[#BFDBFE] bg-white p-2 text-center">
            <img
              src="/images/sci-t3-ch4-fig4-2.jpg"
              alt="Fig. 4.2 Air pollution is caused by smoke from the factories"
              className="mx-auto block h-auto w-full rounded-lg object-contain"
            />
            <p className="mt-1.5 text-[11px] font-bold text-[#1E40AF]">
              Fig. 4.2 Air pollution is caused by smoke from the factories.
            </p>
          </div>
        </section>

        <section className="grid gap-4 rounded-[26px] border-[3px] border-[#67E8F9] bg-[#ECFEFF] p-4 shadow-sm sm:grid-cols-[1fr_220px] sm:items-center">
          <div>
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#0E7490]">
              Water pollution
            </h3>
            <p className="mt-1.5 text-[14.5px] leading-[1.7] text-[#2D3748]">
              Those who live near rivers and lakes throw all kinds of waste into the water. Many
              people wash clothes and utensils in river water and pollute it. Drains from towns and
              cities carry dirty water mixed with soap, detergent and chemicals and release all
              these into rivers, lakes or seas. Some amount of fertilizers and chemicals from
              agricultural fields also pollute the water. Many harmful microorganisms grow in
              polluted water and cause diseases such as diarrhoea and typhoid. When fertilizers and
              chemicals reach the water, they harm aquatic life and kill fish and other water
              animals.
            </p>
          </div>
          <div className="rounded-2xl border-2 border-[#A5F3FC] bg-white p-2 text-center">
            <img
              src="/images/sci-t3-ch4-fig4-3.jpg"
              alt="Fig. 4.3 Water pollution is caused by soapy waste and chemicals"
              className="mx-auto block h-auto w-full rounded-lg object-contain"
            />
            <p className="mt-1.5 text-[11px] font-bold text-[#0E7490]">
              Fig. 4.3 Water pollution is caused by soapy waste and chemicals.
            </p>
          </div>
        </section>

        <section className="grid gap-4 rounded-[26px] border-[3px] border-[#FCD34D] bg-[#FFFBEB] p-4 shadow-sm sm:grid-cols-[1fr_220px] sm:items-center">
          <div>
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#92400E]">
              Land pollution
            </h3>
            <p className="mt-1.5 text-[14.5px] leading-[1.7] text-[#2D3748]">
              Mixing of harmful substances with soil is called land pollution. Land pollution is
              caused by domestic, industrial and agricultural waste. Agricultural waste includes
              not only parts of plants but also chemicals used to destroy weeds and pests. Animal
              waste too pollutes land.
            </p>
          </div>
          <div className="rounded-2xl border-2 border-[#FDE68A] bg-white p-2 text-center">
            <img
              src="/images/sci-t3-ch4-fig4-4.jpg"
              alt="Fig. 4.4 Land pollution is caused by domestic and industrial waste"
              className="mx-auto block h-auto w-full rounded-lg object-contain"
            />
            <p className="mt-1.5 text-[11px] font-bold text-[#92400E]">
              Fig. 4.4 Land pollution is caused by domestic and industrial waste.
            </p>
          </div>
        </section>

        <section className="grid gap-4 rounded-[26px] border-[3px] border-[#C4B5FD] bg-[#F5F3FF] p-4 shadow-sm sm:grid-cols-[1fr_220px] sm:items-center">
          <div>
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#5B21B6]">
              Noise pollution
            </h3>
            <p className="mt-1.5 text-[14.5px] leading-[1.7] text-[#2D3748]">
              A sound which is unpleasant to our ears is known as <strong>noise</strong>. Noise is
              produced by music systems, loudspeakers, vehicles on the road and machines in
              factories. Noise also causes environmental pollution. Noise pollution can cause
              headaches, loss of sleep and hearing. It can also cause loss of memory.
            </p>
          </div>
          <div className="rounded-2xl border-2 border-[#DDD6FE] bg-white p-2 text-center">
            <img
              src="/images/sci-t3-ch4-fig4-5.jpg"
              alt="Fig. 4.5 Noise pollution is caused by loudspeakers, vehicles and machines"
              className="mx-auto block h-auto w-full rounded-lg object-contain"
            />
            <p className="mt-1.5 text-[11px] font-bold text-[#5B21B6]">
              Fig. 4.5 Noise pollution is caused by loudspeakers, vehicles and machines.
            </p>
          </div>
        </section>

        <section className="rounded-[24px] border-[3px] border-[#FDE68A] bg-[#FEF9C3] p-4 shadow-sm">
          <span className="inline-flex items-center rounded-full bg-[#B45309] px-3 py-0.5 font-display text-xs font-extrabold text-white">
            Checkpoint
          </span>
          <p className="mt-1.5 text-[14.5px] font-medium text-[#78350F]">
            Check what you have learned about pollution and diseases in{' '}
            <strong>Activities &rarr; CP</strong>!
          </p>
        </section>
      </div>
    );
  }

  if (kind === 'sci-t3-c4-waste') {
    return (
      <div className="mt-4 space-y-5">
        <section className="rounded-[26px] border-[3px] border-[#86EFAC] bg-[#F0FDF4] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#166534]">
            TYPES OF WASTE
          </h3>
          <p className="mt-1.5 text-[15px] leading-[1.75] text-[#2D3748]">
            Some wastes like fruit and vegetable peels, things made out of paper and wood, generally
            decompose or rot. They get mixed with the soil. Such waste is called{' '}
            <strong>biodegradable waste</strong>.
          </p>
          <p className="mt-2 text-[15px] leading-[1.75] text-[#2D3748]">
            On the other hand, waste of plastic, metal, glass and rubber cannot be decomposed. Such
            waste is called <strong>non-biodegradable waste</strong>. It never rots but remains in
            the soil for a very long time and pollutes it.
          </p>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#93C5FD] bg-[#EFF6FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#1E40AF]">
            PREVENTING POLLUTION
          </h3>
          <p className="mt-1.5 text-[15px] leading-[1.75] text-[#2D3748]">
            Disposal of waste is a big problem. Hence, waste management is of utmost importance.
            This is the job given to panchayats in villages, municipalities in towns and
            corporations in cities. Also, each one of us can do our bit.
          </p>
          <ul className="mt-2.5 list-disc space-y-2 pl-5 text-[14.5px] leading-[1.68] text-[#2D3748]">
            <li>
              Wet waste and dry waste must be disposed off separately. Wet waste must be taken to
              decomposing units and dry waste for recycling or burning.
            </li>
            <li>
              The authorities must dump the decomposable waste in pits where it can be changed into
              manure or compost.
            </li>
            <li>
              We must avoid the use of plastic bags because plastic bags block drains and stop the
              flow of dirty water. Wherever there is standing water mosquitoes lay eggs. These
              spread diseases.
            </li>
            <li>
              Before letting dirty water into seas, rivers or lakes, it must be treated with
              chemicals to make it less harmful.
            </li>
            <li>
              To check air pollution, we must get our vehicles fitted with CNG or LPG kits. CNG and
              LPG are non-polluting fuels. Regular pollution checks of vehicles help prevent air
              pollution.
            </li>
            <li>
              Chimneys in factories must be fitted with filters so that harmful gases are removed
              before other gases are released into the air.
            </li>
          </ul>
        </section>
      </div>
    );
  }

  if (kind === 'sci-t3-c4-recycle') {
    return (
      <div className="mt-4 space-y-5">
        <section className="grid gap-4 rounded-[26px] border-[3px] border-[#86EFAC] bg-[#F0FDF4] p-4 shadow-sm sm:grid-cols-[1fr_180px] sm:items-center">
          <div>
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#166534]">
              REUSE OR RECYCLE
            </h3>
            <p className="mt-1.5 text-[15px] leading-[1.75] text-[#2D3748]">
              These days plastic is used to make a lot of useful, colourful and lightweight things
              for daily use. However, plastic waste is not easy to dispose off. Our landfills or
              dumping places are filled with plastic objects, especially plastic bags. We must say
              &lsquo;No&rsquo; to plastic bags and carry paper or jute bags for shopping. There are
              some plastics that can be recycled and used for making things like flower pots, tubs
              and park furniture. They have the universal recycling symbol marked on them.
            </p>
          </div>
          <div className="rounded-2xl border-2 border-[#BBF7D0] bg-white p-2 text-center">
            <img
              src="/images/sci-t3-ch4-fig4-6.jpg"
              alt="Fig. 4.6 The universal recycling symbol"
              className="mx-auto block h-28 w-auto rounded-lg object-contain"
            />
            <p className="mt-1.5 text-[11px] font-bold text-[#166534]">
              Fig. 4.6 The universal recycling symbol
            </p>
          </div>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#FDE68A] bg-[#FFFBEB] p-4 shadow-sm">
          <span className="inline-flex items-center rounded-full bg-[#B45309] px-3.5 py-1 font-display text-xs font-extrabold text-white">
            Words to Know
          </span>
          <dl className="mt-3 space-y-2">
            <div className="rounded-xl bg-white p-2.5 shadow-2xs">
              <dt className="font-display text-sm font-extrabold text-[#92400E]">
                biodegradable waste
              </dt>
              <dd className="text-sm text-[#2D3748]">
                waste that decomposes or rots and gets mixed with the soil
              </dd>
            </div>
            <div className="rounded-xl bg-white p-2.5 shadow-2xs">
              <dt className="font-display text-sm font-extrabold text-[#92400E]">
                non-biodegradable waste
              </dt>
              <dd className="text-sm text-[#2D3748]">waste that never rots or decomposes</dd>
            </div>
          </dl>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#93C5FD] bg-[#EFF6FF] p-4 shadow-sm">
          <span className="inline-flex items-center rounded-full bg-[#1D4ED8] px-3.5 py-1 font-display text-xs font-extrabold text-white">
            Quick Recap
          </span>
          <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-[14.5px] font-medium text-[#1E3A8A]">
            <li>Our environment includes everything that surrounds us.</li>
            <li>Pollution means the presence of harmful substances in air, water and land.</li>
            <li>Air pollution is caused by smoke and poisonous gases from vehicles and industrial units.</li>
            <li>
              Water pollution is caused by the disposal of waste from living things, industries and
              agricultural fields into water.
            </li>
            <li>
              Land pollution is caused by the disposal of domestic, industrial and agricultural waste
              on land.
            </li>
            <li>Noise pollution is caused by loudspeakers, music systems, vehicles and machines.</li>
            <li>Disposal of waste has to be managed well to prevent pollution.</li>
            <li>
              As responsible citizens we must help panchayats, municipalities and corporations to
              reduce pollution. Say &lsquo;No&rsquo; to plastic.
            </li>
          </ul>
        </section>
      </div>
    );
  }

  return (
    <div className="mt-4 space-y-5">
      <section className="rounded-[26px] border-[3px] border-[#86EFAC] bg-[#F0FDF4] p-4 shadow-sm">
        <span className="inline-flex items-center rounded-full bg-[#059669] px-3.5 py-1 font-display text-xs font-extrabold text-white">
          Do and Learn &middot; Experiment (F)
        </span>
        <h3 className="mt-2 font-display text-sm font-extrabold text-[#166534]">
          Recycling paper
        </h3>
        <p className="mt-1 text-[14.5px] leading-[1.7] text-[#2D3748]">
          Tear a sheet from an old newspaper into small pieces. Now request an adult to soak these
          pieces in boiling water for thirty minutes. Keep stirring till the pieces become soft and
          soggy. At this stage you can add some colour or pieces of dried flowers and leaves. Add
          some glue to the mixture. Drain out the excess water. Take out the soft paper pulp and put
          it on dry paper. Make balls out of it. Use a rolling pin to make square or rectangular
          shaped paper. Dry the paper or ask an adult to iron it. Use this recycled paper to make
          cards.
        </p>
        <img
          src="/images/sci-t3-ch4-recycle-paper.jpg"
          alt="Steps for recycling paper"
          className="mx-auto mt-3 block h-auto w-full max-w-md rounded-xl bg-white p-1.5 object-contain"
        />
      </section>

      <section className="rounded-[26px] border-[3px] border-[#C4B5FD] bg-[#F5F3FF] p-4 shadow-sm">
        <span className="inline-flex items-center rounded-full bg-[#6D28D9] px-3.5 py-1 font-display text-xs font-extrabold text-white">
          Project (G) &amp; Science Online (H)
        </span>
        <p className="mt-2 text-[14.5px] leading-[1.7] text-[#2D3748]">
          <strong>Project G:</strong> Find pictures of pollution in old magazines. Cut them out and
          paste them on a chart paper. Bring the chart to school. Discuss the pictures with your
          friends and your teacher.
        </p>
        <p className="mt-1.5 text-[14.5px] font-medium text-[#5B21B6]">
          <strong>Science Online H:</strong> To know more about waste, visit{' '}
          <code className="rounded bg-white px-1.5 py-0.5 text-xs">rsgr.in/ri-sc-4-5</code>.
        </p>
      </section>

      <section className="grid gap-4 rounded-[26px] border-[3px] border-[#FDE68A] bg-[#FFFBEB] p-4 shadow-sm sm:grid-cols-[1fr_auto] sm:items-center">
        <div>
          <span className="inline-flex items-center rounded-full bg-[#D97706] px-3.5 py-1 font-display text-xs font-extrabold text-white">
            Values (I) &middot; Do a good act
          </span>
          <p className="mt-2 text-[14.5px] leading-[1.7] text-[#2D3748]">
            Some people exchange old clothes for utensils. Some throw them away. Let&rsquo;s do
            something to bring happiness to others. Send your old clothes to children who need them
            and will be happy to wear them. Some clothes can be used to make blankets, carpets or as
            stuffing for mattresses, dolls and other toys.
          </p>
          <p className="mt-1.5 text-xs font-semibold text-[#92400E]">
            To know about Goonj, an NGO which collects and distributes clothes, visit{' '}
            <code className="rounded bg-white px-1.5 py-0.5">rsgr.in/ri-sc-4-6</code>.
          </p>
        </div>
        <img
          src="/images/sci-t3-ch4-donation.jpg"
          alt="Donation box of clothes"
          className="mx-auto block h-24 w-auto rounded-xl bg-white p-1 object-contain"
        />
      </section>
    </div>
  );
}
