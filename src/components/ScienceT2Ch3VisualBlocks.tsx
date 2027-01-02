import type { VisualBlockKey } from '../types/domain';

interface ScienceT2Ch3VisualBlockProps {
  kind: VisualBlockKey;
}

export function isSciT2Ch3VisualBlock(kind: VisualBlockKey): boolean {
  return kind.startsWith('sci-t2-c3-');
}

export function ScienceT2Ch3VisualBlock({ kind }: ScienceT2Ch3VisualBlockProps) {
  if (kind === 'sci-t2-c3-intro') {
    return (
      <div className="mt-4 space-y-5">
        <section className="rounded-[26px] border-[3px] border-[#86EFAC] bg-[#F0FDF4] p-4 shadow-sm">
          <span className="inline-flex items-center rounded-full bg-[#059669] px-3.5 py-1 font-display text-xs font-extrabold text-white shadow-xs">
            Get Set, Go!
          </span>
          <p className="mt-2 text-[14.5px] font-medium text-[#1E3A2F]">
            Collect pieces of three different kinds of fabrics (A, B, C). Feel them and notice how
            each feels, whether it stretches, and whether you can see through it!
          </p>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#BBF7D0] bg-white p-4 shadow-sm">
          <div className="grid gap-3 text-[15px] leading-[1.75] text-[#2D3748] sm:grid-cols-2">
            <p>
              Long ago, when humans lived in caves, they used animal skin, leaves and the bark of
              trees to cover themselves. Gradually they learnt the art of weaving and stitching
              clothes. These days we wear different types of clothes.
            </p>
            <p>
              We need clothes all the time &ndash; clothes for home, clothes for school, clothes for
              play, clothes for a party and clothes for sleeping in. We need clothes for different
              seasons. Clothes are as important to us as a house.
            </p>
          </div>
          <div className="mt-4 overflow-hidden rounded-2xl border border-[#DCFCE7] bg-[#FAFDF9] p-2">
            <img
              src="/images/sci-t2-ch3-fig3-1.jpg"
              alt="Fig. 3.1 Clothes protect us from cold, rain and heat"
              className="mx-auto block h-auto w-full rounded-xl object-contain"
            />
          </div>
        </section>
      </div>
    );
  }

  if (kind === 'sci-t2-c3-fibres') {
    return (
      <div className="mt-4 space-y-5">
        <section className="grid gap-4 rounded-[26px] border-[3px] border-[#BBF7D0] bg-white p-4 shadow-sm sm:grid-cols-2">
          <div className="space-y-2.5 text-[14.5px] leading-[1.72] text-[#2D3748]">
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#047857]">
              WHY DO WE NEED CLOTHES?
            </h3>
            <p>
              Good clothes make us look smart. They protect our body from{' '}
              <strong>dust, heat, cold, rain and insect bites</strong>. If we wear the same dress
              for many hours, it becomes dirty. Dust settles on it. Clothes protect us from dust.
            </p>
            <p>
              The covered part of the body is protected from the sun whereas the uncovered part gets
              tanned. During winter, we wear warm clothes that protect us from the cold. A raincoat
              is made of <strong>waterproof</strong> material and protects us from the rain.
              Long-sleeved nightwear protects us from mosquito bites too.
            </p>
          </div>
          <div className="space-y-2.5 text-[14.5px] leading-[1.72] text-[#2D3748]">
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#1E40AF]">
              MATERIAL FOR CLOTHES
            </h3>
            <p>
              Clothes can be made from natural or synthetic materials.{' '}
              <strong>Natural fibres</strong> are made from parts of plants or animals. We get{' '}
              <strong>cotton, jute and linen</strong> from plants. We get{' '}
              <strong>wool, silk and fur</strong> from animals.
            </p>
            <img
              src="/images/sci-t2-ch3-fig3-2.jpg"
              alt="Fig. 3.2 Cotton is a natural fibre obtained from plants"
              className="mx-auto block h-auto w-full rounded-xl border border-[#DCFCE7] object-contain p-1"
            />
            <img
              src="/images/sci-t2-ch3-fig3-3.jpg"
              alt="Fig. 3.3 Silk is a natural fibre obtained from animals"
              className="mx-auto block h-auto w-full rounded-xl border border-[#DCFCE7] object-contain p-1"
            />
          </div>
        </section>

        <section className="grid gap-4 rounded-[26px] border-[3px] border-[#C4B5FD] bg-[#F5F3FF] p-4 shadow-sm sm:grid-cols-2 sm:items-center">
          <div className="space-y-2 text-[14.5px] leading-[1.72] text-[#2D3748]">
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#5B21B6]">
              Synthetic fibres
            </h3>
            <p>
              Synthetic fibres like <strong>nylon, rayon and polyester</strong> are not found in
              nature. They are prepared artificially and are called{' '}
              <strong>human-made fabrics</strong>. These fabrics are stretchable, waterproof and
              wrinkle-free. They dry very quickly. Synthetic fabrics are{' '}
              <strong>non-porous</strong>.
            </p>
            <h4 className="pt-2 font-display text-xs font-extrabold uppercase tracking-wide text-[#5B21B6]">
              THE CLOTHES WE WEAR
            </h4>
            <p>
              In hot weather, we wear clothes made of <strong>cotton</strong>. Cotton clothes allow
              body heat to escape and absorb sweat. White or light-coloured clothes reflect heat and
              keep the body cool.
            </p>
          </div>
          <div className="rounded-2xl border border-[#DDD6FE] bg-white p-2">
            <img
              src="/images/sci-t2-ch3-fig3-4.jpg"
              alt="Fig. 3.4 Synthetic fibre clothes"
              className="mx-auto block h-auto w-full rounded-xl object-contain"
            />
          </div>
        </section>
      </div>
    );
  }

  if (kind === 'sci-t2-c3-regions-work') {
    return (
      <div className="mt-4 space-y-5">
        <section className="rounded-[26px] border-[3px] border-[#FDE68A] bg-[#FFFBEB] p-4 shadow-sm">
          <img
            src="/images/sci-t2-ch3-fig3-5.jpg"
            alt="Fig. 3.5 Traditional clothes from Jammu & Kashmir, Sikkim, Tamil Nadu and Maharashtra"
            className="mx-auto block h-auto w-full rounded-2xl border border-[#FDE68A] bg-white object-contain p-1.5"
          />
          <p className="mt-3 text-[15px] leading-[1.72] text-[#2D3748]">
            In cold weather, we wear <strong>woollen clothes</strong> to prevent body heat from
            escaping. People living in different regions wear different types of clothes, depending
            on the climate and the local custom. The dress of a person living in Srinagar will be
            different from that of a person living in Chennai. Clothes worn by people of certain
            areas only are called <strong>traditional clothes</strong>. <strong>Saree</strong> is
            the most common dress worn by women in India.
          </p>
        </section>

        <section className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-3">
            <img
              src="/images/sci-t2-ch3-fig3-6.jpg"
              alt="Fig. 3.6 Saree (India) and Kimono (Japan)"
              className="mx-auto block h-auto max-h-[260px] w-full rounded-xl bg-white object-contain p-1"
            />
          </div>
          <div className="rounded-2xl border border-[#BBF7D0] bg-[#F0FDF4] p-3">
            <h3 className="font-display text-xs font-extrabold uppercase tracking-wide text-[#166534]">
              Clothes at work place
            </h3>
            <p className="mt-1 text-[13.5px] leading-relaxed text-[#2D3748]">
              Doctors and nurses wear white coats. People working in factories wear{' '}
              <strong>overalls</strong>. A soldier wears a uniform made from tough material so it
              does not tear easily. School students wear a uniform so they can be recognized.
            </p>
            <img
              src="/images/sci-t2-ch3-fig3-7.jpg"
              alt="Fig. 3.7 Soldier and Doctor uniforms"
              className="mt-2 mx-auto block h-auto max-h-[200px] w-full rounded-xl bg-white object-contain p-1"
            />
          </div>
        </section>
      </div>
    );
  }

  if (kind === 'sci-t2-c3-care') {
    return (
      <div className="mt-4 space-y-5">
        <section className="grid gap-4 rounded-[26px] border-[3px] border-[#93C5FD] bg-[#EFF6FF] p-4 shadow-sm sm:grid-cols-[1.2fr_1fr] sm:items-center">
          <div>
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#1E40AF]">
              Socks and shoes
            </h3>
            <p className="mt-1.5 text-[14.5px] leading-[1.7] text-[#2D3748]">
              We wear socks and shoes to protect our feet from dust, heat, cold, germs and worms.
              Walking barefoot can cause cuts. Dirt, germs and worms may get into the cut and cause
              an infection. Do not wear wet or dirty socks or tight shoes.
            </p>
          </div>
          <div className="rounded-2xl border border-[#BFDBFE] bg-white p-2">
            <img
              src="/images/sci-t2-ch3-fig3-8.jpg"
              alt="Fig. 3.8 Socks and shoes protect our feet"
              className="mx-auto block h-auto w-full rounded-xl object-contain"
            />
          </div>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-dashed border-[#86EFAC] bg-[#F0FDF4] px-4 py-3">
          <p className="text-[13.5px] font-extrabold text-[#166534]">
            🦉 Checkpoint (Page 115): Winter clothes, natural plant fibre &amp; overalls!
          </p>
          <span className="rounded-full bg-[#059669] px-3 py-1 text-[11px] font-extrabold text-white">
            Try in Activities → CP
          </span>
        </div>

        <section className="rounded-[26px] border-[3px] border-[#86EFAC] bg-[#F0FDF4] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#166534]">
            CARE &amp; STORING OF CLOTHES
          </h3>
          <div className="mt-2 space-y-2 text-[14.5px] leading-[1.72] text-[#2D3748]">
            <p>
              Clean clothes make us look smart and feel comfortable. Dirty clothes can cause skin
              diseases. Wash dirty clothes with soap or detergent, dry in the sun, and iron them.
              Silk and woollen clothes need mild soap/detergent or dry cleaning. Mend tears in time
              (&ldquo;a stitch in time saves nine!&rdquo;). A patient&rsquo;s clothes must always be{' '}
              <strong>disinfected</strong> with an antiseptic solution.
            </p>
            <p>
              Once the season is over, keep silk and woollen clothes out in the sun for a few hours
              or dry-clean them. Keep <strong>mothballs or dried neem leaves</strong> between their
              folds to keep insects away.
            </p>
          </div>
        </section>

        <section className="rounded-2xl border-2 border-dashed border-[#C4B5FD] bg-[#F5F3FF] p-3">
          <h4 className="font-display text-xs font-extrabold uppercase tracking-wide text-[#5B21B6]">
            🗺️ Fun To Do F · Traditional Clothes Across India
          </h4>
          <img
            src="/images/sci-t2-ch3-fun-f.jpg"
            alt="Arti, Baldev, Ranbir and Gopa in traditional attire"
            className="mt-2 mx-auto block h-auto w-full rounded-xl bg-white object-contain p-1"
          />
          <p className="mt-1.5 text-[12.5px] font-bold text-[#5B21B6]">
            Guess all 4 states inside Activities → <strong>F</strong>!
          </p>
        </section>
      </div>
    );
  }

  return null;
}
