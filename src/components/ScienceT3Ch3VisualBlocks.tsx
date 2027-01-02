import type { VisualBlockKey } from '../types/domain';

interface ScienceT3Ch3VisualBlockProps {
  kind: VisualBlockKey;
}

export function isSciT3Ch3VisualBlock(kind: VisualBlockKey): boolean {
  return kind.startsWith('sci-t3-c3-');
}

export function ScienceT3Ch3VisualBlock({ kind }: ScienceT3Ch3VisualBlockProps) {
  if (kind === 'sci-t3-c3-force') {
    return (
      <div className="mt-4 space-y-5">
        <section className="rounded-[26px] border-[3px] border-[#FDE68A] bg-[#FFFBEB] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#92400E]">
            FORCE
          </h3>
          <p className="mt-1.5 text-[15px] leading-[1.75] text-[#2D3748]">
            You must have seen a cricket match. The bowler uses <strong>force</strong> to bowl. The
            batsman uses force to hit the ball. The fielder uses force to stop it. These are the
            ways in which the cricketers use force. Force is used to:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-[14.5px] font-medium text-[#2D3748]">
            <li>move a body (throwing the ball)</li>
            <li>stop a moving body (catching the ball) and</li>
            <li>change the direction of a moving body (hitting the ball with the bat).</li>
          </ul>
          <p className="mt-2.5 text-[15px] leading-[1.75] text-[#2D3748]">
            Force can be used to push or pull something. We apply force to push the pedals of a
            bicycle to make it move. Similarly, we use force to press the brakes to stop it.
          </p>

          <h3 className="mt-4 font-display text-sm font-extrabold uppercase tracking-wide text-[#92400E]">
            Types of force
          </h3>
          <p className="mt-1.5 text-[15px] leading-[1.75] text-[#2D3748]">
            There are different types of force (Fig. 3.1). The force exerted by the muscles of our
            body is called <strong>muscular force</strong>. Various tools use{' '}
            <strong>mechanical force</strong> to do work. <strong>Elastic force</strong> is used to
            move a catapult. The force by which the earth pulls an object towards it is called{' '}
            <strong>gravitational force</strong>. A moving body slows down or stops on its own due
            to <strong>frictional force</strong>.
          </p>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#93C5FD] bg-white p-3 text-center shadow-sm">
          <img
            src="/images/sci-t3-ch3-fig3-1.jpg"
            alt="Fig. 3.1 There are different types of force"
            className="mx-auto block h-auto w-full rounded-xl object-contain"
          />
          <p className="mt-2 text-xs font-bold text-[#1E40AF]">
            Fig. 3.1 There are different types of force.
          </p>
        </section>
      </div>
    );
  }

  if (kind === 'sci-t3-c3-work') {
    return (
      <div className="mt-4 space-y-5">
        <section className="rounded-[26px] border-[3px] border-[#93C5FD] bg-[#EFF6FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#1E40AF]">
            WORK
          </h3>
          <p className="mt-1.5 text-[15px] leading-[1.75] text-[#2D3748]">
            When we use force on an object and the object moves through a distance, we say that{' '}
            <strong>work</strong> is done.
          </p>
          <p className="mt-2 text-[15px] leading-[1.75] text-[#2D3748]">
            According to science, we do not do any work if we stand at a place with a load on our
            head, even for a whole day because there is no movement of the load! Work is done when
            a load is lifted, when a door is opened, when a nut is cracked or when a flag is
            hoisted.
          </p>
          <div className="mt-3 rounded-2xl border-2 border-[#BFDBFE] bg-white p-3 text-center">
            <img
              src="/images/sci-t3-ch3-fig3-2.jpg"
              alt="Fig. 3.2 Work is done when a flag is hoisted or a load is lifted"
              className="mx-auto block max-h-64 w-auto rounded-xl object-contain"
            />
            <p className="mt-2 text-xs font-bold text-[#1E40AF]">
              Fig. 3.2 Work is done when a flag is hoisted or a load is lifted.
            </p>
          </div>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#C4B5FD] bg-[#F5F3FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#5B21B6]">
            SIMPLE MACHINES
          </h3>
          <p className="mt-1.5 text-[15px] leading-[1.75] text-[#2D3748]">
            Often we have to use some tools to do some work. Such tools are called{' '}
            <strong>simple machines</strong>. For example, we use a knife to cut an apple. Here,
            knife is a tool or a simple machine. Simple machines enable us to:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-[14.5px] font-medium text-[#2D3748]">
            <li>do our work faster,</li>
            <li>do work with less force or effort, and</li>
            <li>change the direction of force used.</li>
          </ul>
          <p className="mt-2 text-[15px] leading-[1.75] text-[#2D3748]">
            Some examples of simple machines are the <strong>lever</strong>, the{' '}
            <strong>pulley</strong>, the <strong>wheel and axle</strong>, the{' '}
            <strong>inclined plane</strong>, the <strong>screw</strong> and the{' '}
            <strong>wedge</strong> (Fig. 3.3).
          </p>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border-2 border-[#DDD6FE] bg-white p-3">
              <h4 className="font-display text-xs font-extrabold uppercase tracking-wide text-[#6D28D9]">
                Lever
              </h4>
              <p className="mt-1 text-[14px] leading-[1.65] text-[#2D3748]">
                A lever is used to lift weights, cut things and open lids. Hammers and
                bottle-openers are examples of levers. A small child lifts up a heavier child on a
                see-saw which is also a type of lever.
              </p>
            </div>
            <div className="rounded-2xl border-2 border-[#DDD6FE] bg-white p-3">
              <h4 className="font-display text-xs font-extrabold uppercase tracking-wide text-[#6D28D9]">
                Pulley
              </h4>
              <p className="mt-1 text-[14px] leading-[1.65] text-[#2D3748]">
                A pulley is made from a wheel and a rope. It is used to lift things easily.
                Villagers use pulleys to draw water from wells.
              </p>
            </div>
            <div className="rounded-2xl border-2 border-[#DDD6FE] bg-white p-3">
              <h4 className="font-display text-xs font-extrabold uppercase tracking-wide text-[#6D28D9]">
                Wheel and axle
              </h4>
              <p className="mt-1 text-[14px] leading-[1.65] text-[#2D3748]">
                A wheel-and-axle arrangement is made up of two circular objects of different sizes.
                The <strong>wheel</strong> is the larger object. It rotates around the smaller
                circular object called <strong>axle</strong>. A steering wheel, a bicycle pedal and a
                screwdriver are some examples of wheel and axle.
              </p>
            </div>
            <div className="rounded-2xl border-2 border-[#DDD6FE] bg-white p-3">
              <h4 className="font-display text-xs font-extrabold uppercase tracking-wide text-[#6D28D9]">
                Inclined plane
              </h4>
              <p className="mt-1 text-[14px] leading-[1.65] text-[#2D3748]">
                An inclined plane is simply a slope over which a load can be pushed up or down. A
                plank of wood is often used to load heavy boxes or barrels onto trucks.
              </p>
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (kind === 'sci-t3-c3-machines') {
    return (
      <div className="mt-4 space-y-5">
        <section className="rounded-[26px] border-[3px] border-[#93C5FD] bg-white p-3 text-center shadow-sm">
          <img
            src="/images/sci-t3-ch3-fig3-3.jpg"
            alt="Fig. 3.3 These are some examples of simple machines"
            className="mx-auto block h-auto w-full rounded-xl object-contain"
          />
          <p className="mt-2 text-xs font-bold text-[#1E40AF]">
            Fig. 3.3 These are some examples of simple machines.
          </p>
        </section>

        <div className="grid gap-3 sm:grid-cols-2">
          <section className="rounded-[24px] border-[3px] border-[#FCD34D] bg-[#FFFBEB] p-4 shadow-sm">
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#92400E]">
              Screw
            </h3>
            <p className="mt-1.5 text-[14.5px] leading-[1.7] text-[#2D3748]">
              A screw looks like a nail with grooves cut into it. It is used to hold things
              together.
            </p>
          </section>
          <section className="rounded-[24px] border-[3px] border-[#FCD34D] bg-[#FFFBEB] p-4 shadow-sm">
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#92400E]">
              Wedge
            </h3>
            <p className="mt-1.5 text-[14.5px] leading-[1.7] text-[#2D3748]">
              Observe a knife or a woodcutter&rsquo;s axe. Note that the edges are sharp in front
              and blunt at the back. They are shaped like two inclined planes attached back to
              back. This structure is called a wedge. It is used to cut hard objects.
            </p>
          </section>
        </div>

        <section className="grid gap-4 rounded-[26px] border-[3px] border-[#A7F3D0] bg-[#ECFDF5] p-4 shadow-sm sm:grid-cols-[1fr_200px] sm:items-center">
          <div>
            <span className="inline-flex items-center rounded-full bg-[#059669] px-3 py-0.5 font-display text-xs font-extrabold text-white">
              EXPERIMENT 1
            </span>
            <p className="mt-2 text-[14.5px] leading-[1.7] text-[#1E3A2F]">
              Take a sheet of paper. Cut a right-angled triangle from it to form an inclined plane.
              Colour the inclined edge. Now wrap the paper around a pencil as shown in Fig. 3.4. The
              coloured inclined edge forms the grooves of a screw.
            </p>
          </div>
          <div className="rounded-2xl border-2 border-[#6EE7B7] bg-white p-2 text-center">
            <img
              src="/images/sci-t3-ch3-fig3-4.jpg"
              alt="Fig. 3.4 A screw is an inclined plane wound around a rod"
              className="mx-auto block max-h-48 w-auto rounded-lg object-contain"
            />
            <p className="mt-1.5 text-[11px] font-bold text-[#065F46]">
              Fig. 3.4 A screw is an inclined plane wound around a rod.
            </p>
          </div>
        </section>

        <section className="rounded-[24px] border-[3px] border-[#FDE68A] bg-[#FEF9C3] p-4 shadow-sm">
          <span className="inline-flex items-center rounded-full bg-[#B45309] px-3 py-0.5 font-display text-xs font-extrabold text-white">
            Checkpoint
          </span>
          <p className="mt-1.5 text-[14.5px] font-medium text-[#78350F]">
            Ready to test yourself on forces and simple machines? Answer the Checkpoint questions in{' '}
            <strong>Activities &rarr; CP</strong>!
          </p>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#FCA5A5] bg-[#FEF2F2] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#991B1B]">
            ENERGY
          </h3>
          <p className="mt-1.5 text-[15px] leading-[1.75] text-[#2D3748]">
            <strong>Energy</strong> is the ability to do work. Energy is needed for everything you
            do &ndash; laugh, eat, play, breathe, and so on. All living things need energy to live.
          </p>
        </section>
      </div>
    );
  }

  if (kind === 'sci-t3-c3-energy') {
    return (
      <div className="mt-4 space-y-5">
        <section className="rounded-[26px] border-[3px] border-[#FDBA74] bg-[#FFF7ED] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#9A3412]">
            Sources of energy
          </h3>
          <p className="mt-1.5 text-[15px] leading-[1.75] text-[#2D3748]">
            Most of our energy comes from the sun directly or indirectly. Green plants trap the
            sun&rsquo;s energy to make food. Humans and other animals eat food and use this energy
            to do work and to stay alive. The <strong>atom</strong> and the{' '}
            <strong>hot interior of the earth</strong> are two other important sources of energy.
          </p>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border-2 border-[#FED7AA] bg-white p-3">
              <h4 className="font-display text-xs font-extrabold uppercase tracking-wide text-[#C2410C]">
                Solar energy
              </h4>
              <p className="mt-1 text-[14px] leading-[1.68] text-[#2D3748]">
                Have you seen a solar cooker or a solar heater? What is their source of energy? The
                sun. The energy that we get from the sun is called solar energy. This solar energy
                can be changed into heat energy, light energy and electrical energy. We use solar
                cells to trap solar energy.
              </p>
              <p className="mt-1.5 text-[14px] leading-[1.68] text-[#2D3748]">
                Fuels like coal, oil and wood have chemical energy. This chemical energy is
                converted into heat and light energy on burning of these fuels.
              </p>
            </div>
            <div className="rounded-2xl border-2 border-[#FED7AA] bg-white p-3">
              <h4 className="font-display text-xs font-extrabold uppercase tracking-wide text-[#C2410C]">
                Wind and water energy
              </h4>
              <p className="mt-1 text-[14px] leading-[1.68] text-[#2D3748]">
                We also get energy from wind and water. This energy is mainly used to generate
                electricity. Energy from natural sources like the sun, though limitless, should not
                be wasted.
              </p>
            </div>
            <div className="rounded-2xl border-2 border-[#FED7AA] bg-white p-3">
              <h4 className="font-display text-xs font-extrabold uppercase tracking-wide text-[#C2410C]">
                Atomic energy
              </h4>
              <p className="mt-1 text-[14px] leading-[1.68] text-[#2D3748]">
                An atom is the smallest particle of matter. Atomic energy comes from the splitting
                of an atom. Atomic energy should be used for the welfare of humankind. For example,
                atomic energy is used for producing electricity. However, weapons like atom bombs,
                which can kill lakhs of people, have also been made and used.
              </p>
            </div>
            <div className="rounded-2xl border-2 border-[#FED7AA] bg-white p-3">
              <h4 className="font-display text-xs font-extrabold uppercase tracking-wide text-[#C2410C]">
                Geothermal energy
              </h4>
              <p className="mt-1 text-[14px] leading-[1.68] text-[#2D3748]">
                The hot interior of the earth is another important source of energy. This energy is
                called geothermal energy. Geothermal energy is mostly used for generating
                electricity.
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#93C5FD] bg-[#EFF6FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#1E40AF]">
            Different forms of energy
          </h3>
          <p className="mt-1.5 text-[15px] leading-[1.75] text-[#2D3748]">
            We use different forms of energy in our daily life. Energy can be changed from one form
            to another. Where does a car get the energy to move? This energy is provided by the fuel
            we fill in the car. When we beat a drum our muscular energy is changed into sound energy.
            In electric motors, electrical energy is changed into mechanical energy. Can you think of
            more such examples?
          </p>
          <div className="mt-3 rounded-2xl border-2 border-[#BFDBFE] bg-white p-3 text-center">
            <img
              src="/images/sci-t3-ch3-fig3-5.jpg"
              alt="Fig. 3.5 We use different forms of energy in our daily life"
              className="mx-auto block h-auto w-full rounded-xl object-contain"
            />
            <p className="mt-2 text-xs font-bold text-[#1E40AF]">
              Fig. 3.5 We use different forms of energy in our daily life.
            </p>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="mt-4 space-y-5">
      <section className="rounded-[26px] border-[3px] border-[#86EFAC] bg-[#F0FDF4] p-4 shadow-sm">
        <span className="inline-flex items-center rounded-full bg-[#15803D] px-3.5 py-1 font-display text-xs font-extrabold text-white">
          Words to Know
        </span>
        <dl className="mt-3 grid gap-2 sm:grid-cols-2">
          <div className="rounded-xl bg-white p-2.5 shadow-2xs">
            <dt className="font-display text-sm font-extrabold text-[#166534]">force</dt>
            <dd className="text-sm text-[#2D3748]">
              a push or a pull that makes a body move or stop moving
            </dd>
          </div>
          <div className="rounded-xl bg-white p-2.5 shadow-2xs">
            <dt className="font-display text-sm font-extrabold text-[#166534]">work</dt>
            <dd className="text-sm text-[#2D3748]">
              when force is applied on a body to make it move through a distance
            </dd>
          </div>
          <div className="rounded-xl bg-white p-2.5 shadow-2xs">
            <dt className="font-display text-sm font-extrabold text-[#166534]">machine</dt>
            <dd className="text-sm text-[#2D3748]">a tool that makes work easy</dd>
          </div>
          <div className="rounded-xl bg-white p-2.5 shadow-2xs">
            <dt className="font-display text-sm font-extrabold text-[#166534]">energy</dt>
            <dd className="text-sm text-[#2D3748]">the ability to do work</dd>
          </div>
        </dl>
      </section>

      <section className="rounded-[26px] border-[3px] border-[#93C5FD] bg-[#EFF6FF] p-4 shadow-sm">
        <span className="inline-flex items-center rounded-full bg-[#1D4ED8] px-3.5 py-1 font-display text-xs font-extrabold text-white">
          Quick Recap
        </span>
        <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-[14.5px] font-medium text-[#1E3A8A]">
          <li>Force can move a body, stop a moving body and change the direction of a moving body.</li>
          <li>Force is applied to push or pull something.</li>
          <li>Work is done when force moves an object through a certain distance.</li>
          <li>Work is made easier by using tools. These tools are called simple machines.</li>
          <li>Energy is the ability to do work.</li>
        </ul>
      </section>

      <section className="rounded-[26px] border-[3px] border-[#C4B5FD] bg-[#F5F3FF] p-4 shadow-sm">
        <span className="inline-flex items-center rounded-full bg-[#6D28D9] px-3.5 py-1 font-display text-xs font-extrabold text-white">
          Do and Learn &middot; Project (E)
        </span>
        <h3 className="mt-2 font-display text-sm font-extrabold text-[#4C1D95]">
          Forms of energy and their uses
        </h3>
        <p className="mt-1 text-[14.5px] leading-[1.7] text-[#2D3748]">
          Divide the class into four teams. Each team finds about a source of energy and makes a
          chart on its uses. Organize a class exhibition:
        </p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {['SOLAR ENERGY', 'WIND ENERGY', 'GEOTHERMAL ENERGY', 'WATER ENERGY'].map((item) => (
            <span
              key={item}
              className="rounded-full border border-[#DDD6FE] bg-white px-3 py-1 text-xs font-extrabold text-[#5B21B6]"
            >
              {item}
            </span>
          ))}
        </div>
      </section>

      <section className="grid gap-4 rounded-[26px] border-[3px] border-[#FDE68A] bg-[#FFFBEB] p-4 shadow-sm sm:grid-cols-[1fr_auto] sm:items-center">
        <div>
          <span className="inline-flex items-center rounded-full bg-[#D97706] px-3.5 py-1 font-display text-xs font-extrabold text-white">
            Life Skills (F)
          </span>
          <p className="mt-2 text-[14.5px] font-medium text-[#78350F]">
            Do you switch off the lights and fans before leaving the room, use ample sunlight, and
            watch television in a common room? Try the Life Skills check and Read &amp; Answer
            questions in <strong>Activities</strong>!
          </p>
        </div>
        <img
          src="/images/sci-t3-ch3-lifeskills.jpg"
          alt="Girl switching off fan to save electricity"
          className="mx-auto block h-24 w-auto rounded-xl bg-white p-1 object-contain"
        />
      </section>
    </div>
  );
}
