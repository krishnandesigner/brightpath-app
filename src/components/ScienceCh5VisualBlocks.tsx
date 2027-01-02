import type { VisualBlockKey } from '../types/domain';

interface ScienceCh5VisualBlockProps {
  kind: VisualBlockKey;
}

export function isSciCh5VisualBlock(kind: VisualBlockKey): boolean {
  return kind.startsWith('sci5-');
}

export function ScienceCh5VisualBlock({ kind }: ScienceCh5VisualBlockProps) {
  if (kind === 'sci5-intro-nutrients') {
    return (
      <div className="mt-4 space-y-5">
        {/* Intro + Nutrients + Fig 5.1 */}
        <section className="rounded-[26px] border-[3px] border-[#BBF7D0] bg-white p-4 shadow-sm">
          <p className="text-[15.5px] leading-[1.75] text-[#2D3748]">
            All living things need food. Food helps us to grow and to stay alive. It gives us
            energy to work and keeps us fit and healthy.
          </p>
          <p className="mt-2 text-[15.5px] leading-[1.75] text-[#2D3748]">
            We eat wheat, rice, vegetables, fruits and pulses. Some of us also eat meat, fish and
            eggs. Food contains substances called{' '}
            <strong className="rounded bg-[#DCFCE7] px-1.5 py-0.5 text-[#14532D]">nutrients</strong>{' '}
            which provide nourishment to the body.
          </p>

          <h3 className="mt-4 font-display text-sm font-extrabold uppercase tracking-wide text-[#047857]">
            NUTRIENTS IN FOOD
          </h3>
          <p className="mt-1.5 text-[15.5px] leading-[1.75] text-[#2D3748]">
            Food contains nutrients like{' '}
            <strong>proteins, carbohydrates, fats, vitamins</strong> and <strong>minerals</strong>.
            Food also contains <strong>roughage</strong> and <strong>water</strong>.
          </p>

          <div className="mt-4 overflow-hidden rounded-2xl border border-[#DCFCE7] bg-[#FAFDF9] p-2">
            <img
              src="/images/sci-ch5-fig5-1.jpg"
              alt="Fig. 5.1 Food helps us to grow and gives us energy to work"
              className="mx-auto block h-auto w-full rounded-xl object-contain"
            />
            <p className="mt-2 text-center text-xs font-extrabold text-[#166534]">
              Fig. 5.1 Food helps us to grow and gives us energy to work.
            </p>
          </div>
        </section>
      </div>
    );
  }

  if (kind === 'sci5-nutrient-types') {
    return (
      <div className="mt-4 space-y-5">
        <section className="rounded-[26px] border-[3px] border-[#93C5FD] bg-[#EFF6FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#1E40AF]">
            What do nutrients do for us?
          </h3>
          <div className="mt-3 space-y-3 text-[15px] leading-[1.75] text-[#2D3748]">
            <p>
              <strong>Carbohydrates</strong> give us energy to work. People who do more physical
              work need more carbohydrates. <strong>Sugar</strong> and <strong>starch</strong> are
              two types of carbohydrates. Rice, wheat and potato contain starch.
            </p>
            <p>
              <strong>Fats</strong> give us more energy than starch or sugar. Oil, nuts and butter
              contain fat. Fats help to keep our body warm. Extra fat is stored in the body for
              future use. However, we must not have too much fat.{' '}
              <strong className="rounded bg-[#FEF3C7] px-1.5 py-0.5 text-[#92400E]">
                Foods that are rich in carbohydrates and fats are called energy-giving foods.
              </strong>
            </p>
            <p>
              <strong>Proteins</strong> help us to grow. This is why children need more protein.
              Eggs, fish, meat, cheese, peas and pulses contain proteins.{' '}
              <strong className="rounded bg-[#DBEAFE] px-1.5 py-0.5 text-[#1E3A8A]">
                Foods that are rich in proteins are called body-building foods.
              </strong>
            </p>
            <p>
              <strong>Vitamins</strong> help our body to fight diseases. <strong>Minerals</strong>{' '}
              help in the formation of bones, teeth and blood. Calcium, potassium, sodium, iodine
              and iron are some examples of minerals. We get vitamins and minerals from fresh
              fruits, vegetables, meat, fish, liver and milk. Foods rich in vitamins and minerals
              keep us fit and healthy. They are called{' '}
              <strong className="rounded bg-[#DCFCE7] px-1.5 py-0.5 text-[#14532D]">
                protective foods
              </strong>
              . We must regularly have foods which contain vitamins and minerals though our body
              needs a very small quantity of them.
            </p>
          </div>

          <div className="mt-4 space-y-3">
            <div className="overflow-hidden rounded-2xl border border-[#BFDBFE] bg-white p-2">
              <img
                src="/images/sci-ch5-fig5-2.jpg"
                alt="Fig. 5.2 Foods rich in carbohydrates and fats give us energy"
                className="mx-auto block h-auto w-full rounded-xl object-contain"
              />
            </div>
            <div className="overflow-hidden rounded-2xl border border-[#BFDBFE] bg-white p-2">
              <img
                src="/images/sci-ch5-fig5-3.jpg"
                alt="Fig. 5.3 Foods rich in proteins help us to grow"
                className="mx-auto block h-auto w-full rounded-xl object-contain"
              />
            </div>
            <div className="overflow-hidden rounded-2xl border border-[#BFDBFE] bg-white p-2">
              <img
                src="/images/sci-ch5-fig5-4.jpg"
                alt="Fig. 5.4 Foods rich in vitamins and minerals keep us fit and healthy"
                className="mx-auto block h-auto w-full rounded-xl object-contain"
              />
            </div>
          </div>
        </section>

        <section className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#86EFAC] bg-[#F0FDF4] p-3.5 text-[14.5px] leading-[1.7] text-[#2D3748]">
            <strong>Roughage</strong> is the fibre present in our food. It is necessary for the
            proper functioning of the digestive system. It adds bulk to the food.
          </div>
          <div className="rounded-2xl border border-[#7DD3FC] bg-[#F0F9FF] p-3.5 text-[14.5px] leading-[1.7] text-[#2D3748]">
            <strong>Water</strong> is essential for our body to function properly. Three-fourths of
            our body weight is water.
          </div>
        </section>

        <section className="rounded-2xl border-2 border-[#FDE68A] bg-[#FFFBEB] p-3.5 text-[15px] leading-[1.7] text-[#2D3748]">
          <h4 className="font-display text-xs font-extrabold uppercase tracking-wide text-[#92400E]">
            A balanced diet
          </h4>
          <p className="mt-1">
            A balanced diet has the right amounts of nutrients, that is, carbohydrates, fats,
            proteins, vitamins and minerals.
          </p>
        </section>
      </div>
    );
  }

  if (kind === 'sci5-digestion') {
    return (
      <div className="mt-4 space-y-5">
        <section className="grid gap-4 rounded-[26px] border-[3px] border-[#BBF7D0] bg-white p-4 shadow-sm sm:grid-cols-[1.2fr_1fr] sm:items-start">
          <div className="space-y-3 text-[15px] leading-[1.72] text-[#2D3748]">
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#047857]">
              DIGESTION OF FOOD
            </h3>
            <p>
              The food that we eat is not directly used to provide energy. It is broken down into a
              simpler form.{' '}
              <strong className="rounded bg-[#DCFCE7] px-1.5 py-0.5 text-[#14532D]">
                The process of breaking down of food into a simpler form is called digestion.
              </strong>{' '}
              Digested food is absorbed by the blood and taken to all the parts of the body.
            </p>
            <h4 className="font-display text-xs font-extrabold uppercase tracking-wide text-[#166534]">
              The process of digestion
            </h4>
            <p>
              The process of digestion begins from the moment we put food into our mouth. With the
              help of our teeth, we bite and chew the food and break it into small pieces. As we
              chew, the <strong>saliva</strong> in our mouth mixes with the food. Saliva is a
              digestive liquid secreted by the <strong>salivary glands</strong>. Saliva changes the
              insoluble starch in food into soluble sugar. That is why starchy foods like bread and
              rice taste sweet after we chew them.
            </p>
            <p>
              From the mouth the food passes through the <strong>food pipe</strong> into the{' '}
              <strong>stomach</strong>. Our stomach is a hollow, muscular bag. The food is churned
              here. The digestive juices in the stomach break down the proteins present in the food
              into a simpler form.
            </p>
            <p>
              From the stomach, the food is pushed into a long coiled tube called the{' '}
              <strong>small intestine</strong>. The inside walls of the small intestine produce a
              juice that mixes with the food. The <strong>liver</strong> and the{' '}
              <strong>pancreas</strong> also pour their juices into the small intestine. These
              juices help to completely digest the food. The digested food is almost like a liquid.
              The blood vessels present in the walls of the small intestine absorb the digested food
              and carry it to all the parts of the body.
            </p>
            <p>
              The undigested food passes into the <strong>large intestine</strong>. The blood
              vessels in the walls of the large intestine absorb the extra water. The semi-solid
              waste is passed out through the <strong>anus</strong>.
            </p>
          </div>

          <div className="rounded-2xl border border-[#DCFCE7] bg-[#FAFDF9] p-2">
            <img
              src="/images/sci-ch5-fig5-5.jpg"
              alt="Fig. 5.5 The human digestive system"
              className="mx-auto block h-auto w-full rounded-xl object-contain"
            />
          </div>
        </section>

        <div className="rounded-2xl border-2 border-[#C4B5FD] bg-[#F5F3FF] px-4 py-3">
          <span className="inline-block rounded-full bg-[#6D28D9] px-2.5 py-0.5 text-[10.5px] font-extrabold text-white">
            FactWise
          </span>
          <p className="mt-1 text-[14px] text-[#4C1D95]">
            If our intestines were not coiled but straight, we would have had to be nearly{' '}
            <strong>thirty-three feet tall</strong>!
          </p>
        </div>

        <section className="rounded-2xl border border-[#86EFAC] bg-[#F0FDF4] p-4">
          <h4 className="font-display text-xs font-extrabold uppercase tracking-wide text-[#166534]">
            Some tips for proper digestion
          </h4>
          <ul className="mt-2 space-y-1 pl-5 text-[14.5px] text-[#2D3748] list-disc">
            <li>Have your food at fixed hours.</li>
            <li>Chew your food well before swallowing.</li>
            <li>Eat lots of green vegetables and fruits.</li>
            <li>Do not overeat.</li>
            <li>Drink plenty of water.</li>
          </ul>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-dashed border-[#86EFAC] bg-[#F0FDF4] px-4 py-3">
          <p className="text-[13.5px] font-extrabold text-[#166534]">
            🦉 Checkpoint (Page 139): Energy-giving foods, roughage &amp; small intestine!
          </p>
          <span className="rounded-full bg-[#059669] px-3 py-1 text-[11px] font-extrabold text-white">
            Try in Activities → CP
          </span>
        </div>
      </div>
    );
  }

  if (kind === 'sci5-preparing') {
    return (
      <div className="mt-4 space-y-4">
        <section className="grid gap-4 rounded-[26px] border-[3px] border-[#FDBA74] bg-[#FFF7ED] p-4 shadow-sm sm:grid-cols-[1.25fr_1fr] sm:items-center">
          <div className="space-y-2.5 text-[15px] leading-[1.72] text-[#2D3748]">
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#9A3412]">
              PREPARING FOOD
            </h3>
            <p>
              We eat raw as well as cooked food. Fruits and certain vegetables are eaten raw. We
              should wash them properly before eating so as to free them from dust and germs. Other
              types of food are cooked before eating. Some foods, such as rice and potatoes are
              boiled. Idlis are steamed. Puris are fried. Potatoes, brinjals and meat are sometimes
              roasted. Cooking makes food soft, tasty and easily digestible. It also kills the germs
              in the food.
            </p>
          </div>
          <div className="rounded-2xl border border-[#FED7AA] bg-white p-2 text-center">
            <img
              src="/images/sci-ch5-fig5-6.jpg"
              alt="Fig. 5.6 Cooking makes food soft, tasty and easily digestible"
              className="mx-auto block h-auto w-full rounded-xl object-contain"
            />
            <p className="mt-1.5 text-[11px] font-extrabold text-[#9A3412]">
              Fig. 5.6 Cooking makes food soft, tasty and easily digestible.
            </p>
          </div>
        </section>

        <section className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-4">
          <h4 className="font-display text-xs font-extrabold uppercase tracking-wide text-[#92400E]">
            Things to remember while cooking
          </h4>
          <ul className="mt-2 space-y-1.5 pl-5 text-[14.5px] text-[#2D3748] list-disc">
            <li>
              Do not throw away the water in which pulses are soaked. It contains vitamins. Use it
              for cooking.
            </li>
            <li>Do not wash vegetables and fruits after cutting them.</li>
            <li>
              While boiling, take just enough water so that the water which has dissolved the
              nutrients is not thrown away.
            </li>
            <li>Do not overcook. Too much roasting and frying destroys the nutrients.</li>
          </ul>
        </section>
      </div>
    );
  }

  if (kind === 'sci5-preserving') {
    return (
      <div className="mt-4 space-y-5">
        <section className="rounded-[26px] border-[3px] border-[#93C5FD] bg-[#EFF6FF] p-4 shadow-sm">
          <div className="overflow-hidden rounded-2xl border border-[#BFDBFE] bg-white p-2">
            <img
              src="/images/sci-ch5-fig5-7.jpg"
              alt="Fig. 5.7 These are some methods of preserving food"
              className="mx-auto block h-auto w-full rounded-xl object-contain"
            />
          </div>
          <h3 className="mt-4 font-display text-sm font-extrabold uppercase tracking-wide text-[#1E40AF]">
            PRESERVING FOOD
          </h3>
          <p className="mt-1.5 text-[15px] leading-[1.72] text-[#2D3748]">
            Food is valuable. If not preserved, it may begin to spoil. The process of treating food
            in a way that preserves its value for a long time is called{' '}
            <strong className="rounded bg-[#DBEAFE] px-1.5 py-0.5 text-[#1E3A8A]">
              preservation
            </strong>
            . Cooked or uncooked food can be preserved in different ways (Fig. 5.7).
          </p>
        </section>

        {/* Activity G & Life Skills J photos (no spoiled answers!) */}
        <section className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border-2 border-dashed border-[#86EFAC] bg-[#F0FDF4] p-3">
            <h4 className="font-display text-xs font-extrabold uppercase tracking-wide text-[#166534]">
              🫀 Activity G · Label the Digestive System
            </h4>
            <img
              src="/images/sci-ch5-act-g.jpg"
              alt="Unlabeled digestive system diagram with word box"
              className="mt-2 h-auto w-full rounded-xl object-contain"
            />
            <p className="mt-1.5 text-[12.5px] font-bold text-[#166534]">
              Identify all 7 organs inside Activities → <strong>G</strong>!
            </p>
          </div>
          <div className="rounded-2xl border-2 border-dashed border-[#C4B5FD] bg-[#F5F3FF] p-3">
            <h4 className="font-display text-xs font-extrabold uppercase tracking-wide text-[#5B21B6]">
              🍽️ Life Skills J · Balanced Meal
            </h4>
            <img
              src="/images/sci-ch5-plates.jpg"
              alt="Plate A, Plate B and empty Plate C"
              className="mt-2 h-auto w-full rounded-xl bg-white object-contain p-1"
            />
            <p className="mt-1.5 text-[12.5px] font-bold text-[#5B21B6]">
              Which is a healthy breakfast — Plate A or Plate B? Try Activities →{' '}
              <strong>J &amp; K</strong>!
            </p>
          </div>
        </section>
      </div>
    );
  }

  return null;
}
