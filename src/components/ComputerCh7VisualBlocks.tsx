import type { VisualBlockKey } from '../types/domain';

interface ComputerCh7VisualBlockProps {
  kind: VisualBlockKey;
}

export function isCh7VisualBlock(kind: VisualBlockKey): boolean {
  return kind.startsWith('ch7-');
}

export function ComputerCh7VisualBlock({ kind }: ComputerCh7VisualBlockProps) {
  if (kind === 'ch7-intro-stepwise') {
    const topics = ['Stepwise thinking', 'Reasoning', 'Problem solving'];
    const morning = [
      'Wake up on time.',
      'Brush your teeth.',
      'Take a bath.',
      'Comb your hair.',
      'Wear your school uniform.',
      'Eat your breakfast.',
      'Wear your socks and shoes.',
      'Put your lunchbox and water-bottle in your packed school-bag.',
    ];
    const cookie = [
      'She gets up from her chair.',
      'She walks to the kitchen.',
      'She opens the cookie jar.',
      'She takes out a cookie.',
      'She closes the lid of the cookie jar.',
      'She places the jar back where it was.',
      'She eats the cookie.',
    ];
    return (
      <div className="mt-4 space-y-4">
        <section className="rounded-[26px] border-[3px] border-[#86EFAC] bg-[#F0FDF4] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#166534]">
            Let&apos;s Learn About
          </h3>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {topics.map((t) => (
              <span
                key={t}
                className="rounded-full bg-white px-3.5 py-1.5 text-[14px] font-bold text-[#1E3A2F] shadow-xs ring-1 ring-[#BBF7D0]"
              >
                ● {t}
              </span>
            ))}
          </div>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#FDBA74] bg-[#FFF7ED] p-4 shadow-sm">
          <img
            src="/images/comp7-dog-origami.svg"
            alt="Six steps to fold paper into a dog's face"
            className="h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#FED7AA]"
          />
          <p className="mt-3 text-[15px] leading-[1.7] text-[#2D3748]">
            Figure 7.1 shows the steps to make a dog&apos;s face by folding paper. If you follow
            the steps in the correct order, you can make a dog&apos;s face. If you do not follow
            the order of the steps, you will not be able to make it. So, it is important to follow
            stepwise instructions.
          </p>
          <p className="mt-2 text-[14.5px] leading-[1.65] text-[#2D3748]">
            In the same way, to do any task, you follow some instructions in the correct order. For
            example, Suleiman follows these steps to get ready for school in the morning.
          </p>
          <h4 className="mt-2.5 font-display text-sm font-extrabold text-[#9A3412]">
            Steps to get ready for school in the morning
          </h4>
          <ol className="mt-1.5 grid gap-1.5 sm:grid-cols-2 text-[14px] text-[#2D3748]">
            {morning.map((m, i) => (
              <li key={m} className="rounded-xl bg-white px-3 py-1.5 ring-1 ring-[#FED7AA]">
                <strong>{i + 1}.</strong> {m}
              </li>
            ))}
          </ol>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#93C5FD] bg-[#EFF6FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            STEPWISE THINKING
          </h3>
          <p className="mt-2 text-[15px] leading-[1.7] text-[#2D3748]">
            In everyday life, you think before starting any task.{' '}
            <strong className="rounded bg-[#DCFCE7] px-1.5 py-0.5 text-[#14532D]">
              When all your thoughts are put together in the correct order, it is known as stepwise
              thinking.
            </strong>{' '}
            For example, you follow the correct order of steps to wash your hands and brush your
            teeth. Stepwise thinking helps you to break up a task into a sequence of steps. Let us
            take an example: Harnidh is hungry. She wants to eat a cookie that is kept in a jar in
            the kitchen. To get a cookie, she follows some steps.
          </p>
          <img
            src="/images/comp7-cookie-steps.svg"
            alt="Animated 7 steps for Harnidh getting a cookie from the jar"
            className="mt-3 h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#BFDBFE]"
          />
          <ol className="mt-3 space-y-1.5 text-[14px] text-[#2D3748]">
            {cookie.map((c, i) => (
              <li key={c} className="rounded-xl bg-white px-3 py-1.5 ring-1 ring-[#DBEAFE]">
                <strong>{i + 1}.</strong> {c}
              </li>
            ))}
          </ol>
        </section>
      </div>
    );
  }

  if (kind === 'ch7-reasoning') {
    return (
      <div className="mt-4 space-y-4">
        <section className="rounded-[26px] border-[3px] border-[#C4B5FD] bg-[#F5F3FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            REASONING
          </h3>
          <p className="mt-2 text-[15px] leading-[1.7] text-[#2D3748]">
            The students of classes 4 and 5 are going to watch a play. The teacher who is
            accompanying them, Miss Nafisi, needs to book the number of buses for transportation.
            What should Miss Nafisi do?
          </p>
          <ol className="mt-2.5 space-y-2 text-[14.5px] text-[#2D3748]">
            <li className="rounded-xl bg-white px-3.5 py-2.5 ring-1 ring-[#DDD6FE]">
              <strong>1.</strong> She should first book the bus. Then she should make a list of the
              students who are going to the play.
            </li>
            <li className="rounded-xl bg-[#DCFCE7] px-3.5 py-2.5 font-bold text-[#14532D] ring-2 ring-[#22C55E]">
              <strong>2.</strong> ✓ She should first make a list of the students who are going.
              Then she should book the bus or buses.
            </li>
          </ol>
          <p className="mt-3 text-[14.5px] leading-[1.65] text-[#2D3748]">
            Did you choose the second option? What is the reason for choosing this option? Miss
            Nafisi must find out how many tickets to book. This is the reason why she must first
            have a list of names ready. This way she can book the correct number of ticket or
            tickets needed for transportation.
          </p>
          <p className="mt-2.5 text-[15px] leading-[1.7] text-[#2D3748]">
            Similarly, there is a reason for every step you take to complete a task. The reason
            also helps to decide the correct order of steps.{' '}
            <strong className="rounded bg-[#EDE9FE] px-1.5 py-0.5 text-[#5B21B6]">
              Thinking about doing a task logically is called reasoning.
            </strong>
          </p>
        </section>
      </div>
    );
  }

  if (kind === 'ch7-problem-solving') {
    const steps = [
      ['Step 1: Identify the problem.', 'This means knowing what the problem is.'],
      ['Step 2: Think of possible solutions.', 'There can be many solutions to a problem.'],
      ['Step 3: Select the best solution.', 'Choose the solution you want to test first. Calvin decided to learn to ride a bicycle on his own.'],
      ['Step 4: Test the solution.', 'Did this solve the problem? If yes, then good! If not, then try another solution until you succeed.'],
    ];
    return (
      <div className="mt-4 space-y-4">
        <section className="rounded-[26px] border-[3px] border-[#93C5FD] bg-[#EFF6FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            PROBLEM SOLVING
          </h3>
          <p className="mt-2 text-[15px] leading-[1.7] text-[#2D3748]">
            Calvin cannot ride a bicycle. This is called a <strong>problem</strong>. Calvin can
            solve his problem by thinking logically about it. He can follow these steps.
          </p>
          <img
            src="/images/comp7-problem-steps.svg"
            alt="Four steps of problem solving animated"
            className="mt-3 h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#BFDBFE]"
          />
          <div className="mt-3 space-y-2 text-[14.5px] text-[#2D3748]">
            {steps.map(([head, body]) => (
              <div key={head} className="rounded-xl bg-white px-3.5 py-2.5 ring-1 ring-[#DBEAFE]">
                <strong className="text-[#1E40AF]">{head}</strong> {body}
              </div>
            ))}
          </div>
          <p className="mt-3 text-[14.5px] leading-[1.65] text-[#2D3748]">
            Calvin was not able to ride a bicycle on his own. He asked his friend Hobbes to help
            him out (trying another solution).
          </p>
          <div className="mt-2.5 rounded-2xl bg-[#DCFCE7] p-3.5 text-[14px] font-bold text-[#14532D] ring-1 ring-[#86EFAC]">
            <p>Thus, to solve a problem, you should follow these steps (Fig. 7.3).</p>
            <ol className="mt-1 list-decimal pl-5">
              <li>Identify the problem.</li>
              <li>Think of possible solutions.</li>
              <li>Select the best solution.</li>
              <li>Test the solution.</li>
            </ol>
          </div>
        </section>
      </div>
    );
  }

  if (kind === 'ch7-algorithm') {
    const party = [
      'Make a list of friends.',
      'Order the decorative items.',
      'Order the cake.',
      'Arrange for the food and drinks.',
      'List the games to be played.',
      'Make a list of party songs to be played.',
      'Arrange for the return gifts.',
    ];
    return (
      <div className="mt-4 space-y-4">
        <section className="rounded-[26px] border-[3px] border-[#86EFAC] bg-[#F0FDF4] p-4 shadow-sm">
          <img
            src="/images/comp7-staircase.svg"
            alt="Problem solving staircase up to success and (10 x 2) + 3 = 23 algorithm"
            className="h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#BBF7D0]"
          />
          <h3 className="mt-3 font-display text-sm font-extrabold text-[#166534]">
            Let us read about another problem.
          </h3>
          <p className="mt-1.5 text-[15px] leading-[1.7] text-[#2D3748]">
            Hari wants to calculate <code>(10 × 2) + 3</code> using his computer. He enters the
            digits and signs using the keyboard. The computer works on it using its CPU. The result
            is displayed on the monitor as <strong>23</strong>. Computer can also work as per the
            instructions given to it using input devices.
          </p>
          <p className="mt-2 text-[15px] leading-[1.7] text-[#2D3748]">
            Hari has used step-by-step instructions to solve a problem.{' '}
            <strong className="rounded bg-[#DCFCE7] px-1.5 py-0.5 text-[#14532D]">
              The step-by-step instructions used to solve a problem is called an algorithm.
            </strong>{' '}
            Creating an algorithm is the first step in the process of giving instructions to
            computers.
          </p>
          <p className="mt-2 text-[14.5px] leading-[1.65] text-[#2D3748]">
            There are many benefits of algorithmic thinking. The ability to define clear steps to
            solve a problem, is crucial in subjects like math and science.
          </p>
        </section>

        <section className="rounded-[24px] border-[3px] border-[#FCD34D] bg-[#FFFBEB] p-4 shadow-sm">
          <span className="inline-block rounded-full bg-[#B45309] px-3 py-0.5 font-display text-xs font-extrabold text-white">
            Info Box
          </span>
          <p className="mt-2 text-[14.5px] text-[#78350F]">
            Google makes changes to its algorithm roughly <strong>500 times a year</strong>.
          </p>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#FDBA74] bg-[#FFF7ED] p-4 shadow-sm">
          <span className="inline-block rounded-full bg-[#C2410C] px-3 py-0.5 font-display text-xs font-extrabold text-white">
            BrightPath Practice Time
          </span>
          <p className="mt-2 text-[14.5px] text-[#7C2D12]">
            Ambika wants to invite people to her birthday party. Make an algorithm to plan the
            party. (Her elder brother and sister will help her do this.)
          </p>
          <p className="mt-1.5 text-[14px] font-bold text-[#9A3412]">
            The algorithm for the party is as follows.
          </p>
          <ol className="mt-1.5 space-y-1 text-[14px] text-[#2D3748]">
            {party.map((p, i) => (
              <li key={p} className="rounded-xl bg-white px-3 py-1.5 ring-1 ring-[#FED7AA]">
                <strong>{i + 1}.</strong> {p}
              </li>
            ))}
          </ol>
        </section>
      </div>
    );
  }

  // ch7-flashback-lab
  const flashback = [
    'Stepwise thinking is used to break up a task into a sequence of steps.',
    'The step of problem solving are: Identify the problem; Think of possible solutions; Select the best solution and Test the solution.',
    'Creating an algorithm is the first step used in the process of giving instructions to computers.',
  ];
  const firstAid = [
    'Clean his wound with a soft cloth and some warm water.',
    'Put some anti-biotic cream on the wound (Ask a teacher to do it if you are not comfortable).',
    'Put an anti-septic liquid on a cotton piece and place it on the wound.',
    'Find a gauze or a Band-Aid from the first aid kit and tie it around the cotton piece.',
    'Give them some water to drink or a toffee so that they feel better.',
    'If your friend is not feeling well, tell your teacher to call a doctor.',
  ];
  return (
    <div className="mt-4 space-y-4">
      <section className="rounded-[26px] border-[3px] border-[#FCD34D] bg-[#FFFBEB] p-4 shadow-sm">
        <span className="inline-block rounded-full bg-[#D97706] px-3 py-0.5 font-display text-xs font-extrabold uppercase tracking-wide text-white">
          Flashback
        </span>
        <img
          src="/images/comp7-flashback.svg"
          alt="Chapter 7 revision chips"
          className="mt-3 h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#FDE68A]"
        />
        <ul className="mt-3 space-y-1.5 text-[14.5px] leading-[1.6] text-[#2D3748]">
          {flashback.map((f) => (
            <li
              key={f}
              className="flex items-start gap-2 rounded-xl bg-white px-3 py-2 ring-1 ring-[#FDE68A]"
            >
              <span className="mt-0.5 text-[#D97706]">●</span>
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-[26px] border-[3px] border-[#C4B5FD] bg-[#F5F3FF] p-4 shadow-sm">
        <span className="inline-block rounded-full bg-[#6D28D9] px-3 py-0.5 font-display text-xs font-extrabold text-white">
          BrightPath Activity Zone
        </span>
        <div className="mt-3 space-y-2.5 text-[14px] text-[#2D3748]">
          <div className="rounded-2xl bg-white p-3 ring-1 ring-[#DDD6FE]">
            <strong>A.</strong> Help the thirsty camel reach the water. (Maze activity)
          </div>
          <div className="rounded-2xl bg-white p-3 ring-1 ring-[#DDD6FE]">
            <strong>B.</strong> List the tasks you will need to perform while planning a family
            vacation. (Hints: Choose the location, decide the time and mode of travel, book the
            stay and so on.)
          </div>
        </div>
      </section>

      <section className="rounded-[26px] border-[3px] border-[#93C5FD] bg-[#EFF7FF] p-4 shadow-sm">
        <span className="inline-block rounded-full bg-[#1E6DA8] px-3 py-0.5 font-display text-xs font-extrabold text-white">
          Lab Activity
        </span>
        <p className="mt-2 text-[14.5px] font-bold text-[#1E3A8A]">
          A. Your friend fell down while playing and hurt his knee. What will you do to help him?
          Make an algorithm. You can take the help of elders to do this. (Hint: Think about using
          First Aid and giving them water to make them feel better.)
        </p>
        <ul className="mt-2 space-y-1 text-[13.5px] leading-[1.6] text-[#2D3748]">
          {firstAid.map((s, i) => (
            <li key={s} className="rounded-xl bg-white px-3 py-1.5 ring-1 ring-[#DBEAFE]">
              <strong>Step {i + 1}.</strong> {s}
            </li>
          ))}
        </ul>
      </section>

      <div className="grid gap-3 sm:grid-cols-2">
        <section className="rounded-[24px] border-2 border-[#C4B5FD] bg-[#F5F3FF] p-4 shadow-sm">
          <span className="inline-block rounded-full bg-[#6D28D9] px-3 py-0.5 font-display text-xs font-extrabold text-white">
            Group Discussion
          </span>
          <p className="mt-2 text-[14px] leading-[1.6] text-[#3B0764]">
            Taking the help of your teacher, discuss the importance of stepwise thinking in school.
            Give scenarios where it is most required. Discuss what happens if you do not follow
            this approach in school work.
          </p>
        </section>
        <section className="rounded-[24px] border-2 border-[#93C5FD] bg-[#EFF6FF] p-4 shadow-sm">
          <span className="inline-block rounded-full bg-[#1E6DA8] px-3 py-0.5 font-display text-xs font-extrabold text-white">
            Teacher&apos;s Notes
          </span>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-[13.5px] leading-[1.6] text-[#1E3A8A]">
            <li>
              Teachers need to emphasize that often we all perform activities without realising the
              intermediate steps that we follow. However, if the same activities have to be done
              using a computer, it will require detailed instructions.
            </li>
            <li>
              Tell the students that a computer cannot think on its own. A computer works using the
              instructions given by us.
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}
