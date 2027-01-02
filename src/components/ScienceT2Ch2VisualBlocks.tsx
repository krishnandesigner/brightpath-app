import type { VisualBlockKey } from '../types/domain';

interface ScienceT2Ch2VisualBlockProps {
  kind: VisualBlockKey;
}

export function isSciT2Ch2VisualBlock(kind: VisualBlockKey): boolean {
  return kind.startsWith('sci-t2-c2-');
}

export function ScienceT2Ch2VisualBlock({ kind }: ScienceT2Ch2VisualBlockProps) {
  if (kind === 'sci-t2-c2-home-1') {
    return (
      <div className="mt-4 space-y-5">
        <section className="grid gap-4 rounded-[26px] border-[3px] border-[#BBF7D0] bg-white p-4 shadow-sm sm:grid-cols-[1.2fr_1fr] sm:items-center">
          <div className="space-y-3 text-[15px] leading-[1.75] text-[#2D3748]">
            <p>
              Newspapers carry news of accidents almost every day. Accidents cause harm to life and
              property. They cause pain and suffering. Accidents can be avoided if we follow{' '}
              <strong>safety rules</strong> at home, at school, on the playground and on the road.
            </p>
            <p>
              Injuries at home are mostly caused by{' '}
              <strong className="rounded bg-[#FEF3C7] px-1.5 py-0.5 text-[#92400E]">
                slipping on the floor, burns, electric shocks and chemical poisoning
              </strong>
              . Make your home a safe place. Being aware and alert will go a long way in keeping you
              safe.
            </p>
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#047857]">
              SAFETY AT HOME · Slipping on the floor
            </h3>
            <p>
              A person can slip and fall on a wet floor, trip over scattered toys or stumble down
              the stairs. To avoid such accidents:
            </p>
            <ul className="space-y-1 pl-5 list-disc">
              <li>keep the floors at home clean and dry. Take care that the bathroom and kitchen floors are not slippery.</li>
              <li>do not leave your toys and other things lying on the floor.</li>
              <li>use a step ladder or a stool to reach something placed high.</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-[#DCFCE7] bg-[#FAFDF9] p-2">
            <img
              src="/images/sci-t2-ch2-fig2-1.jpg"
              alt="Fig. 2.1 Keep away your toys after playing with them"
              className="mx-auto block h-auto w-full rounded-xl object-contain"
            />
          </div>
        </section>
      </div>
    );
  }

  if (kind === 'sci-t2-c2-home-2') {
    return (
      <div className="mt-4 space-y-4">
        <section className="rounded-[24px] border-[3px] border-[#FDBA74] bg-[#FFF7ED] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#9A3412]">
            Burns
          </h3>
          <p className="mt-1.5 text-[15px] leading-[1.7] text-[#2D3748]">
            Accidents due to a fire in the kitchen can cause serious injury (or even death). To
            avoid such accidents:
          </p>
          <ul className="mt-2 space-y-1 pl-5 text-[14.5px] text-[#2D3748] list-disc">
            <li>one must <strong>not wear synthetic clothes</strong> in the kitchen. Such clothes catch fire easily.</li>
            <li>when not in use, gas stoves must be turned off. Gas pipes must be checked regularly to avoid leakage.</li>
          </ul>
        </section>

        <section className="grid gap-4 rounded-[24px] border-[3px] border-[#FDE68A] bg-[#FFFBEB] p-4 shadow-sm sm:grid-cols-[1.2fr_1fr] sm:items-center">
          <div>
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#92400E]">
              Electric shocks
            </h3>
            <p className="mt-1.5 text-[15px] leading-[1.7] text-[#2D3748]">
              <strong>Electrical appliances</strong> make our work easy. They should be handled
              carefully.
            </p>
            <ul className="mt-2 space-y-1 pl-5 text-[14.5px] text-[#2D3748] list-disc">
              <li>Do not touch electrical fittings with wet hands. You may get an electric shock.</li>
              <li>Do not go too close to table fans or heaters if they are on.</li>
              <li>If someone gets an electric shock or sees a spark, the main switch or the MCB (Miniature Circuit Breaker) must be turned off immediately.</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-[#FDE68A] bg-white p-2">
            <img
              src="/images/sci-t2-ch2-fig2-2.jpg"
              alt="Fig. 2.2 Never touch electrical fittings with wet hands"
              className="mx-auto block h-auto w-full rounded-xl object-contain"
            />
          </div>
        </section>

        <section className="grid gap-4 rounded-[24px] border-[3px] border-[#C4B5FD] bg-[#F5F3FF] p-4 shadow-sm sm:grid-cols-[1.25fr_1fr] sm:items-center">
          <div className="space-y-2.5 text-[14.5px] leading-[1.7] text-[#2D3748]">
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#5B21B6]">
              Poisoning
            </h3>
            <p>Accidental consumption of chemicals and medicines can cause poisoning.</p>
            <ul className="space-y-1 pl-5 list-disc">
              <li>Poisonous chemicals should be properly labelled and kept away from eatables.</li>
              <li>Do not take any medicine without asking an adult.</li>
            </ul>
            <h4 className="pt-2 font-display text-xs font-extrabold uppercase tracking-wide text-[#5B21B6]">
              SAFETY AT SCHOOL
            </h4>
            <ul className="space-y-1 pl-5 list-disc">
              <li>Do not rush up or down the stairs. You may fall and hurt yourself and others.</li>
              <li>Do not climb on desks or chairs.</li>
              <li>Do not slide down the railings of the stairs.</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-[#DDD6FE] bg-white p-2">
            <img
              src="/images/sci-t2-ch2-fig2-3.jpg"
              alt="Fig. 2.3 Always ask an adult before taking any medicine"
              className="mx-auto block h-auto w-full rounded-xl object-contain"
            />
          </div>
        </section>
      </div>
    );
  }

  if (kind === 'sci-t2-c2-pool-road') {
    return (
      <div className="mt-4 space-y-4">
        <section className="grid gap-4 rounded-[26px] border-[3px] border-[#7DD3FC] bg-[#F0F9FF] p-4 shadow-sm sm:grid-cols-[1.15fr_1fr] sm:items-center">
          <div className="space-y-2 text-[15px] leading-[1.7] text-[#2D3748]">
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#0369A1]">
              SAFETY ON THE PLAYGROUND &amp; IN THE SWIMMING POOL
            </h3>
            <ul className="space-y-1 pl-5 list-disc">
              <li>Follow the rules of the game while playing. Wait for your turn at rides.</li>
              <li>
                Use a <strong>swimming tube</strong> for swimming if you are not an expert swimmer.
                Always swim in the presence of an adult.
              </li>
            </ul>
          </div>
          <div className="rounded-2xl border border-[#BAE6FD] bg-white p-2">
            <img
              src="/images/sci-t2-ch2-fig2-4.jpg"
              alt="Fig. 2.4 Stay in the shallow end when learning to swim"
              className="mx-auto block h-auto w-full rounded-xl object-contain"
            />
          </div>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#86EFAC] bg-[#F0FDF4] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#166534]">
            SAFETY ON THE ROAD
          </h3>
          <p className="mt-1.5 text-[15px] leading-[1.7] text-[#2D3748]">
            Follow traffic rules for your own safety and the safety of others. Carelessness on the
            road can cause accidents. To avoid such accidents:
          </p>
          <ul className="mt-2 space-y-1 pl-5 text-[14.5px] text-[#2D3748] list-disc">
            <li>walk on the footpath.</li>
            <li>
              cross the road only at the zebra crossing. Look to your right, then to your left and
              then to your right again. Cross the road when the traffic stops.
            </li>
            <li>do not rush. Start out in time.</li>
          </ul>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#BBF7D0] bg-white p-2">
              <img
                src="/images/sci-t2-ch2-fig2-5.jpg"
                alt="Fig. 2.5 Walk on the footpath"
                className="mx-auto block h-auto max-h-[200px] w-full rounded-xl object-contain"
              />
            </div>
            <div className="rounded-2xl border border-[#BBF7D0] bg-white p-2">
              <img
                src="/images/sci-t2-ch2-fig2-6.jpg"
                alt="Fig. 2.6 Cross the road only at the zebra crossing"
                className="mx-auto block h-auto max-h-[200px] w-full rounded-xl object-contain"
              />
            </div>
          </div>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-dashed border-[#86EFAC] bg-[#F0FDF4] px-4 py-3">
          <p className="text-[13.5px] font-extrabold text-[#166534]">
            🦉 Checkpoint (Page 108): Accidents, wet hands, chemicals &amp; swimming!
          </p>
          <span className="rounded-full bg-[#059669] px-3 py-1 text-[11px] font-extrabold text-white">
            Try in Activities → CP
          </span>
        </div>
      </div>
    );
  }

  if (kind === 'sci-t2-c2-first-aid') {
    return (
      <div className="mt-4 space-y-4">
        <section className="rounded-[26px] border-[3px] border-[#93C5FD] bg-[#EFF6FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#1E40AF]">
            FIRST AID
          </h3>
          <p className="mt-1.5 text-[15px] leading-[1.72] text-[#2D3748]">
            <strong>First aid</strong> is the medical help given to an injured person before proper
            medical aid arrives. Immediate first aid can save a person&rsquo;s life or prevent
            permanent injury. You must learn to give first aid. While giving first aid, be calm and
            make the injured person comfortable. Make her/him lie down. Common emergencies that need
            first aid are <strong>minor cuts, burns, fainting</strong> and{' '}
            <strong>insect bites</strong>.
          </p>

          <div className="mt-3 overflow-hidden rounded-2xl border border-[#BFDBFE] bg-white p-2">
            <img
              src="/images/sci-t2-ch2-fig2-7.jpg"
              alt="Fig. 2.7 Apply antiseptic cream over the wound and a first-aid box"
              className="mx-auto block h-auto max-h-[240px] w-full rounded-xl object-contain"
            />
          </div>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-white p-3.5 text-[14px] leading-[1.7] text-[#2D3748] ring-1 ring-[#BFDBFE]">
              <h4 className="font-display text-xs font-extrabold uppercase text-[#1E40AF]">
                For minor cuts
              </h4>
              <p className="mt-1">
                First wash the cut with water. Then apply an antiseptic lotion or cream over it. If
                there is bleeding from the cut, try to stop it by tying a bandage on the cut. Dirt
                and flies should not be allowed to sit on the wound as they may cause infection. Send
                for a doctor immediately.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-3.5 text-[14px] leading-[1.7] text-[#2D3748] ring-1 ring-[#BFDBFE]">
              <h4 className="font-display text-xs font-extrabold uppercase text-[#1E40AF]">
                If a person faints
              </h4>
              <p className="mt-1">
                Make her/him lie down with her/his head at a level lower than the body. This helps
                the blood to reach the brain faster. Allow fresh air around the person. Loosen
                her/his clothes and sprinkle cold water on the forehead. Let the person rest
                quietly. Send for a doctor.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-3.5 text-[14px] leading-[1.7] text-[#2D3748] ring-1 ring-[#BFDBFE]">
              <h4 className="font-display text-xs font-extrabold uppercase text-[#1E40AF]">
                If bitten by an insect
              </h4>
              <p className="mt-1">
                Insect bites or stings are painful. If bitten by an insect like a bee or a wasp,
                wash the affected area with soap and water. Put some ice on the affected part.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-3.5 text-[14px] leading-[1.7] text-[#2D3748] ring-1 ring-[#BFDBFE]">
              <h4 className="font-display text-xs font-extrabold uppercase text-[#1E40AF]">
                For burns
              </h4>
              <p className="mt-1">
                If a burn is minor, wash the burnt area with cold running water. Put an ice pack on
                the burnt area. Then apply an antiseptic cream on the affected area.
              </p>
            </div>
          </div>

          <p className="mt-3 rounded-xl bg-[#FEF3C7] px-3.5 py-2 text-center text-[14px] font-extrabold text-[#92400E]">
            Always remember: &lsquo;Prevention is better than cure.&rsquo;
          </p>
        </section>
      </div>
    );
  }

  return null;
}
