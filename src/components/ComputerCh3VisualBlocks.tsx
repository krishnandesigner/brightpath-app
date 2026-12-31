import type { VisualBlockKey } from '../types/domain';

interface ComputerCh3VisualBlockProps {
  kind: VisualBlockKey;
}

export function isCh3VisualBlock(kind: VisualBlockKey): boolean {
  return kind.startsWith('ch3-');
}

export function ComputerCh3VisualBlock({ kind }: ComputerCh3VisualBlockProps) {
  if (kind === 'ch3-intro-selecting') {
    return (
      <div className="mt-4 space-y-4">
        <section className="rounded-[26px] border-[3px] border-[#C7D2FE] bg-gradient-to-br from-[#F2F0FF] via-white to-[#EEF7FF] p-4 shadow-sm">
          <p className="text-[15px] leading-[1.7] text-[#2D3748]">
            A{' '}
            <strong className="rounded bg-[#E7E1FF] px-1.5 py-0.5 text-[#4D34C7]">
              word processor
            </strong>{' '}
            is a software you can use to create a text document on a computer. Microsoft Word is an
            example of a word processor. You can open a Word document and type text in it. What if
            you need to make changes to your document? Word allows you to do this easily. Making
            changes to the text in a document is called{' '}
            <strong className="rounded bg-[#DCFCE7] px-1.5 py-0.5 text-[#14532D]">editing</strong>.
            In a Word document, the mouse pointer is in the shape of an{' '}
            <strong className="rounded bg-[#E0F2FE] px-1.5 py-0.5 text-[#075985]">I-beam</strong>.
            This shows the place where text can be inserted or deleted. You need to select the text
            before making changes in it.
          </p>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#93C5FD] bg-[#EFF7FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            SELECTING TEXT
          </h3>
          <img
            src="/images/comp3-select.svg"
            alt="Animated grey highlight sweeping over selected text with I-beam pointer"
            className="mt-3 h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#D4EAFF]"
          />
          <p className="mt-3 text-[15px] leading-[1.7] text-[#2D3748]">
            Before performing any action such as copying, moving and so on, you need to select the
            text. You can select text with a mouse or a keyboard. The selected text is highlighted
            in <strong className="rounded bg-[#CBD5E1] px-1.5 py-0.5 text-[#1E293B]">grey color</strong>.
          </p>
        </section>

        <section className="rounded-[24px] border-[3px] border-[#6BB8FF] bg-gradient-to-r from-[#EBF5FF] via-white to-[#EEF7FF] p-4 shadow-sm">
          <span className="inline-block rounded-full bg-[#1E6DA8] px-3 py-0.5 font-display text-xs font-extrabold text-white">
            BrightPath Cool Tip
          </span>
          <p className="mt-2 text-[14.5px] leading-[1.65] text-[#1D3557]">
            The mouse pointer changes from an I-beam to an arrow when you move it to the space to
            the left of the text. This space is known as the{' '}
            <strong className="rounded bg-[#DCEEFF] px-1.5 py-0.5 text-[#13528A]">
              selection bar
            </strong>
            . You can use it to quickly select lines, paragraphs or the entire document.
          </p>
        </section>
      </div>
    );
  }

  if (kind === 'ch3-select-tables') {
    const mouseRows = [
      { target: 'A word', action: 'Double-click anywhere on the word.', bg: '#EFF6FF' },
      { target: 'A line of text', action: 'Click on the selection bar to the left of the line.', bg: '#F0FDF4' },
      { target: 'A paragraph', action: 'Triple-click anywhere on the paragraph. Or, double-click on the selection bar to the left of the paragraph.', bg: '#F5F3FF' },
      { target: 'The entire document', action: 'Triple-click anywhere on the selection bar.', bg: '#FFF7ED' },
    ];
    const keyRows = [
      { target: 'One character to the right of the cursor', keys: 'Shift + Right Arrow' },
      { target: 'One character to the left of the cursor', keys: 'Shift + Left Arrow' },
      { target: 'Text till one line up', keys: 'Shift + Up Arrow' },
      { target: 'Text till one line down', keys: 'Shift + Down Arrow' },
      { target: 'Text till the beginning of the line', keys: 'Shift + Home' },
      { target: 'Text till the end of the line', keys: 'Shift + End' },
      { target: 'Text till the beginning of the document', keys: 'Shift + Ctrl + Home' },
      { target: 'Text till the end of the document', keys: 'Shift + Ctrl + End' },
      { target: 'The entire document', keys: 'Ctrl + A' },
    ];

    return (
      <div className="mt-4 space-y-4">
        <section className="rounded-[26px] border-2 border-[#93C5FD] bg-white p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold text-[#134B8A]">
            Selecting text with a mouse
          </h3>
          <p className="mt-1 text-[14.5px] leading-[1.6] text-[#2D3748]">
            You can select a word, sentence or paragraph by dragging the mouse pointer over it. You
            can also select text by just clicking on it as given in Table 3.1.
          </p>
          <p className="mt-2.5 mb-2 text-center font-display text-xs font-extrabold uppercase tracking-wide text-[#5D3FE0]">
            Table 3.1
          </p>
          <div className="space-y-2">
            {mouseRows.map((r) => (
              <div
                key={r.target}
                style={{ backgroundColor: r.bg }}
                className="flex flex-col gap-1 rounded-2xl p-3 sm:flex-row sm:items-center sm:gap-3"
              >
                <span className="w-fit shrink-0 rounded-xl bg-[#2563EB] px-3 py-1 font-display text-xs font-extrabold text-white sm:w-44 sm:text-center">
                  {r.target}
                </span>
                <p className="text-[14px] leading-[1.55] text-[#2D3748]">{r.action}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[22px] border-[3px] border-[#6BB8FF] bg-[#EEF7FF] px-4 py-3">
          <span className="inline-block rounded-full bg-[#1E6DA8] px-3 py-0.5 font-display text-xs font-extrabold text-white">
            BrightPath Cool Tip
          </span>
          <p className="mt-1.5 text-[14.5px] font-semibold text-[#1D3557]">
            A character is a letter, number or symbol.
          </p>
        </section>

        <section className="rounded-[26px] border-2 border-[#C4B5FD] bg-white p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold text-[#5D3FE0]">
            Selecting text with a keyboard
          </h3>
          <p className="mt-1 text-[14.5px] leading-[1.6] text-[#2D3748]">
            Place the cursor within the text. Use the keyboard to make different selections
            (Table 3.2).
          </p>
          <p className="mt-2.5 mb-2 text-center font-display text-xs font-extrabold uppercase tracking-wide text-[#5D3FE0]">
            Table 3.2
          </p>
          <div className="space-y-2">
            {keyRows.map((r) => (
              <div
                key={r.keys}
                className="flex flex-col gap-1.5 rounded-2xl bg-[#F7F4FF] p-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3"
              >
                <p className="text-[14px] font-semibold text-[#2D3748]">{r.target}</p>
                <span className="w-fit shrink-0 rounded-xl bg-[#5D3FE0] px-3 py-1 font-mono text-xs font-extrabold text-white shadow-xs">
                  {r.keys}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (kind === 'ch3-insert-delete-undo') {
    return (
      <div className="mt-4 space-y-4">
        <section className="rounded-[26px] border-[3px] border-[#86EFAC] bg-[#F2FBF5] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            INSERTING TEXT
          </h3>
          <img
            src="/images/comp3-insert.svg"
            alt="Animated typing inserting the word totally and shifting text to the right"
            className="mt-3 h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#C9F0DA]"
          />
          <p className="mt-3 text-[15px] leading-[1.7] text-[#2D3748]">
            You can insert new text in your document. Place the cursor to the right of the
            character where you want to insert the text. Start typing the new text. The existing
            text will shift to the right.
          </p>
        </section>

        <section className="rounded-[24px] border-[3px] border-[#F5B400] bg-gradient-to-r from-[#FFF6D1] via-[#FFFBF0] to-[#FFECC2] p-4 shadow-sm">
          <span className="inline-block rounded-full bg-[#C47C00] px-3 py-0.5 font-display text-xs font-extrabold text-white">
            Info Box
          </span>
          <p className="mt-2 text-[14.5px] font-semibold leading-[1.65] text-[#3B2600]">
            Microsoft Word was originally named{' '}
            <strong className="rounded bg-[#FFE396] px-1.5 py-0.5 text-[#8A4600]">
              &apos;Multi-Tool Word&apos;
            </strong>
            . Its first developers were Charles Simonyi, Bill Gates, Paul Allen and Richard Brodie.
          </p>
        </section>

        <section className="rounded-[26px] border-2 border-[#FCA5A5] bg-[#FFF5F5] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#991B1B]">
            DELETING TEXT
          </h3>
          <p className="mt-1 text-[14.5px] text-[#2D3748]">
            You can delete or remove a character, word or paragraph in a document.
          </p>
          <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-[14.5px] leading-[1.65] text-[#2D3748]">
            <li>
              To delete a character, place the cursor to its right and press the{' '}
              <strong className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-[#991B1B] ring-1 ring-[#FCA5A5]">
                Backspace
              </strong>{' '}
              key once.
            </li>
            <li>
              Or, place the cursor to its left and press the{' '}
              <strong className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-[#991B1B] ring-1 ring-[#FCA5A5]">
                Delete
              </strong>{' '}
              key once. You can also select the character and press the Delete key or the Backspace
              key.
            </li>
            <li>
              To delete a word, place the cursor to the right of the word and press{' '}
              <strong className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-[#991B1B] ring-1 ring-[#FCA5A5]">
                Ctrl + Backspace
              </strong>{' '}
              keys together.
            </li>
            <li>
              You can also place the cursor to the left of the word and press{' '}
              <strong className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-[#991B1B] ring-1 ring-[#FCA5A5]">
                Ctrl + Delete
              </strong>{' '}
              keys together.
            </li>
            <li>
              To delete a paragraph, select it and press either the Delete key or the Backspace
              key.
            </li>
          </ul>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#C4B5FD] bg-[#F7F4FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#5D3FE0]">
            USING THE UNDO AND REDO OPTIONS
          </h3>
          <img
            src="/images/comp3-undoredo.svg"
            alt="Animated Undo and Redo curved arrow buttons"
            className="mt-3 h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#E2DCFF]"
          />
          <p className="mt-3 text-[14.5px] leading-[1.65] text-[#2D3748]">
            The Undo and Redo options are present on the{' '}
            <strong className="rounded bg-[#EDE8FF] px-1.5 py-0.5 text-[#4D34C7]">
              Quick Access toolbar
            </strong>
            .
          </p>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[14.5px] leading-[1.65] text-[#2D3748]">
            <li>The Undo option is used to cancel the last action done in the document.</li>
            <li>The Redo option is used to cancel the action of the Undo option.</li>
          </ul>
        </section>
      </div>
    );
  }

  if (kind === 'ch3-copy-move') {
    return (
      <div className="mt-4 space-y-4">
        <section className="rounded-[26px] border-[3px] border-[#93C5FD] bg-[#EFF6FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            COPYING AND MOVING TEXT
          </h3>
          <p className="mt-1.5 text-[14.5px] leading-[1.65] text-[#2D3748]">
            Word allows you to copy the text that is already there in your document and paste it to
            the other areas of the document. The <strong>Copy and Paste</strong> options are used
            for copying text to another location, follow these steps.
          </p>
          <img
            src="/images/comp3-copypaste.svg"
            alt="Animated Copy and Paste showing original text staying while a copy appears in the new spot"
            className="mt-3 h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#D4EAFF]"
          />
          <ol className="mt-3 space-y-1.5 text-[14.5px] leading-[1.6] text-[#2D3748]">
            {[
              'Select the text that you wish to copy.',
              'Click on the Copy option in the Clipboard group of the HOME tab.',
              'Click in the document area where you wish to paste the text.',
              'Click on the Paste option in the Clipboard group. The copied text will be placed at the new location. It will also be displayed at the earlier location.',
            ].map((s, i) => (
              <li key={s} className="flex items-start gap-2.5">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2563EB] font-display text-[11px] font-extrabold text-white">
                  {i + 1}
                </span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#FDBA74] bg-[#FFF7ED] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold text-[#9A3412]">
            To move the selected text to another location, follow these steps.
          </h3>
          <img
            src="/images/comp3-cutpaste.svg"
            alt="Animated Cut and Paste showing text moving from old spot to new spot"
            className="mt-3 h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#FED7AA]"
          />
          <ol className="mt-3 space-y-1.5 text-[14.5px] leading-[1.6] text-[#2D3748]">
            {[
              'Click on the Cut option in the Clipboard group of the HOME tab.',
              'Click in the document area where you wish to paste the text.',
              'Click on the Paste option in the Clipboard group. The text will now be placed at the new location. It will be removed from its earlier location.',
            ].map((s, i) => (
              <li key={s} className="flex items-start gap-2.5">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EA580C] font-display text-[11px] font-extrabold text-white">
                  {i + 1}
                </span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="rounded-[24px] border-2 border-[#C4B5FD] bg-[#F7F4FF] p-4">
          <p className="font-display text-xs font-extrabold text-[#5D3FE0]">
            You can also use the following keyboard shortcuts to Cut, Copy and Paste:
          </p>
          <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
            {[
              { label: 'For copying, press', keys: 'Ctrl + C', color: '#2563EB' },
              { label: 'For cutting, press', keys: 'Ctrl + X', color: '#EA580C' },
              { label: 'For pasting, press', keys: 'Ctrl + V', color: '#1E824C' },
            ].map((k) => (
              <div
                key={k.keys}
                className="flex flex-col items-center rounded-2xl bg-white p-3 text-center shadow-xs"
              >
                <span className="text-xs font-semibold text-[#475569]">{k.label}</span>
                <span
                  style={{ backgroundColor: k.color }}
                  className="mt-1.5 rounded-xl px-3.5 py-1 font-mono text-sm font-extrabold text-white shadow-xs"
                >
                  {k.keys}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (kind === 'ch3-practice-clipboard') {
    const tasks = [
      'Insert the word Musical before Group.',
      'Move the first three names in the list to the end.',
      'Delete the name of the sixth student.',
      'Delete the word Group.',
      'Undo the last action to bring back the word Group.',
    ];
    const steps = [
      'Start Word and create the document as shown above.',
      'Now place the cursor before the word Group.',
      'Type Musical before Group.',
      'Select the first three names in the list and press Ctrl + X. This will delete the selected names from the list.',
      'Now position the cursor after the last name and press Ctrl + V. This will paste the deleted names at the new location.',
      'Select the last name in the list, that is, Radhika Bala and press the Delete key.',
      'Select the word Group and press the Delete key.',
      'To undo the last action, press Ctrl + Z.',
    ];

    return (
      <div className="mt-4 space-y-4">
        <section className="rounded-[26px] border-[3px] border-[#FBBF24] bg-gradient-to-br from-[#FFFBEB] to-[#FFF3D1] p-4 shadow-sm">
          <span className="inline-block rounded-full bg-[#D97706] px-3 py-0.5 font-display text-xs font-extrabold text-white">
            BrightPath Practice Time
          </span>
          <p className="mt-2 text-[14.5px] font-semibold leading-[1.6] text-[#451A03]">
            The teacher has asked Ravi to create a Word document listing the names of the students
            in the Musical Group of his class. After creating the list, she wants him to do the
            following:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-[14px] text-[#2D3748]">
            {tasks.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <p className="mt-2.5 rounded-xl bg-white/80 px-3 py-2 text-[13.5px] font-semibold text-[#78350F]">
            Group from Class IV B: 1. Aditi Rai · 2. K Rajni · 3. Radhika Bala · 4. Vamsi
            Vishwanath · 5. Gurpreet Kaur · 6. Rahul Jha
          </p>
          <p className="mt-3 font-display text-xs font-extrabold uppercase tracking-wide text-[#92400E]">
            Steps:
          </p>
          <ol className="mt-2 space-y-1.5 text-[14px] leading-[1.6] text-[#2D3748]">
            {steps.map((s, i) => (
              <li key={s} className="flex items-start gap-2.5">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#D97706] font-display text-[11px] font-extrabold text-white">
                  {i + 1}
                </span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="rounded-[24px] border-[3px] border-[#F5B400] bg-gradient-to-r from-[#FFF6D1] via-[#FFFBF0] to-[#FFECC2] p-4 shadow-sm">
          <span className="inline-block rounded-full bg-[#C47C00] px-3 py-0.5 font-display text-xs font-extrabold text-white">
            Info Box
          </span>
          <p className="mt-2 text-[15px] font-semibold leading-[1.65] text-[#3B2600]">
            The{' '}
            <strong className="rounded bg-[#FFE396] px-1.5 py-0.5 text-[#8A4600]">clipboard</strong>{' '}
            is a special location in the computer&apos;s memory. It temporarily stores data that
            has been cut or copied from a document. This data can then be pasted at a new location.
          </p>
        </section>

        <section className="rounded-[24px] border-[3px] border-[#6BB8FF] bg-[#EEF7FF] p-4 shadow-sm">
          <span className="inline-block rounded-full bg-[#1E6DA8] px-3 py-0.5 font-display text-xs font-extrabold text-white">
            BrightPath Cool Tip
          </span>
          <p className="mt-2 text-[14.5px] leading-[1.65] text-[#1D3557]">
            For copying text, you can also right-click on the selected text and select Copy from
            the menu that appears. For pasting text, you can move the cursor to the location where
            the text is to be copied, right-click and select Paste from the menu that appears.
            Similarly, you can Cut and Paste the selected text.
          </p>
        </section>
      </div>
    );
  }

  if (kind === 'ch3-spelling-grammar') {
    return (
      <div className="mt-4 space-y-4">
        <section className="rounded-[26px] border-[3px] border-[#FCA5A5] bg-[#FFF8F8] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            CHECKING SPELLING AND GRAMMAR
          </h3>
          <img
            src="/images/comp3-spelling.svg"
            alt="Animated red wavy line for spelling mistake and blue wavy line for grammatical mistake"
            className="mt-3 h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#FFE4E6]"
          />
          <p className="mt-3 text-[15px] leading-[1.7] text-[#2D3748]">
            When you create a Word document for others to read, it should not have any mistakes.
            You can find and correct spelling errors using the <strong>Spelling &amp; Grammar</strong>{' '}
            feature of Word.
          </p>
          <p className="mt-2 text-[15px] leading-[1.7] text-[#2D3748]">
            By default, in a Word document, a spelling mistake is highlighted with a{' '}
            <strong className="rounded bg-[#FEE2E2] px-1.5 py-0.5 text-[#991B1B]">
              red wavy line
            </strong>
            . A grammatical mistake is highlighted with a{' '}
            <strong className="rounded bg-[#DBEAFE] px-1.5 py-0.5 text-[#1E3A8A]">
              blue wavy line
            </strong>
            .
          </p>
        </section>

        <section className="rounded-[24px] border-2 border-[#93C5FD] bg-[#EFF6FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold text-[#134B8A]">
            To correct a spelling mistake, follow these steps.
          </h3>
          <ol className="mt-2.5 space-y-1.5 text-[14.5px] leading-[1.6] text-[#2D3748]">
            <li className="flex items-start gap-2.5">
              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2563EB] font-display text-[11px] font-extrabold text-white">
                1
              </span>
              <span>Right-click on the underlined word. A pop-up menu appears.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2563EB] font-display text-[11px] font-extrabold text-white">
                2
              </span>
              <span>
                Choose the appropriate word from the menu that opens. Click on Ignore All if you
                want to keep the word as it is.
              </span>
            </li>
          </ol>
        </section>

        <section className="rounded-[24px] border-2 border-[#C4B5FD] bg-[#F7F4FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold text-[#5D3FE0]">
            To run a spelling and grammar check in a Word document, follow these steps.
          </h3>
          <ol className="mt-2.5 space-y-1.5 text-[14.5px] leading-[1.6] text-[#2D3748]">
            <li className="flex items-start gap-2.5">
              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#6F52F5] font-display text-[11px] font-extrabold text-white">
                1
              </span>
              <span>
                Click on the Spelling &amp; Grammar option in the Proofing group of the REVIEW tab.
                The Spelling pane appears on the right.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#6F52F5] font-display text-[11px] font-extrabold text-white">
                2
              </span>
              <span>
                Select the correct word from the Spelling pane and click on the Change button to
                replace the word.
              </span>
            </li>
          </ol>
          <p className="mt-2.5 text-[14px] font-semibold text-[#4D34C7]">
            In the spelling pane, you can also do the following.
          </p>
          <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[14px] leading-[1.6] text-[#2D3748]">
            <li>Click on Change All button to replace the word throughout the document.</li>
            <li>Click on Ignore or Ignore All to keep the word as it is.</li>
            <li>
              Click on Add so that it will never come up as an error. Make sure the word is spelled
              correctly before choosing this option.
            </li>
          </ul>
          <ol start={3} className="mt-2 space-y-1.5 text-[14.5px] leading-[1.6] text-[#2D3748]">
            <li className="flex items-start gap-2.5">
              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#6F52F5] font-display text-[11px] font-extrabold text-white">
                3
              </span>
              <span>
                When Microsoft Word finishes checking the entire document, it displays a dialog
                box. Click on Yes to complete the spell check.
              </span>
            </li>
          </ol>
        </section>

        <section className="rounded-[22px] border-[3px] border-[#6BB8FF] bg-[#EEF7FF] px-4 py-3">
          <span className="inline-block rounded-full bg-[#1E6DA8] px-3 py-0.5 font-display text-xs font-extrabold text-white">
            BrightPath Cool Tip
          </span>
          <p className="mt-1.5 text-[14.5px] font-semibold text-[#1D3557]">
            The AutoCorrect option automatically corrects a spelling as you type.
          </p>
        </section>
      </div>
    );
  }

  if (kind === 'ch3-thesaurus') {
    return (
      <div className="mt-4 space-y-4">
        <section className="rounded-[26px] border-[3px] border-[#86EFAC] bg-[#F2FBF5] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            USING THESAURUS
          </h3>
          <img
            src="/images/comp3-thesaurus.svg"
            alt="Animated Thesaurus pane showing synonyms for feast: banquet, spread, repast, dinner"
            className="mt-3 h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#C9F0DA]"
          />
          <p className="mt-3 text-[15px] leading-[1.7] text-[#2D3748]">
            <strong className="rounded bg-[#DCFCE7] px-1.5 py-0.5 text-[#14532D]">Thesaurus</strong>{' '}
            helps you to improve your vocabulary. It is a dictionary of words with the same meanings
            (synonyms) and their opposites (antonyms). The Thesaurus option in Microsoft Word 2013
            provides a list of synonyms and antonyms.
          </p>
          <p className="mt-3 font-display text-xs font-extrabold text-[#1E7A45]">
            To use the Thesaurus option, follow these steps.
          </p>
          <ol className="mt-2 space-y-2 text-[14.5px] leading-[1.6] text-[#2D3748]">
            <li className="flex items-start gap-2.5">
              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#249456] font-display text-[11px] font-extrabold text-white">
                1
              </span>
              <span>Select the word.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#249456] font-display text-[11px] font-extrabold text-white">
                2
              </span>
              <span>
                Click on the Thesaurus option in the Proofing group of the Review tab. The
                Thesaurus pane appears on the right side of the document window. The pane displays a
                list of synonyms for the selected word. To use a synonym for the selected word,
                click on the options provided.
              </span>
            </li>
          </ol>
        </section>
      </div>
    );
  }

  // ch3-flashback-lab
  const flashbackBullets = [
    'Making changes to the text in a document is called editing.',
    'The selected text in a document is highlighted in grey color.',
    'The Undo option is used to cancel the last action done in a document.',
    'The Redo option is used to cancel the action of the Undo option.',
    'Use the Copy and Paste options to copy text.',
    'Use the Cut and Paste options to move text.',
    'A spelling mistake is highlighted with a red wavy line.',
    'A grammatical mistake is highlighted with a blue wavy line.',
    'The Thesaurus option provides a list of synonyms and antonyms for a selected word',
  ];

  return (
    <div className="mt-4 space-y-4">
      <section className="rounded-[24px] border-2 border-[#C4B5FD] bg-[#F7F4FF] p-4 shadow-sm">
        <h3 className="font-display text-sm font-extrabold text-[#5D3FE0]">Flashback</h3>
        <img
          src="/images/comp3-flashback.svg"
          alt="Animated recap of Select grey, Undo/Redo, Copy/Cut, Spelling wavy lines, and Thesaurus"
          className="mt-3 h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#E2DCFF]"
        />
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[14.5px] leading-[1.6] text-[#2D3748]">
          {flashbackBullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      </section>

      <section className="rounded-[24px] border-2 border-[#86EFAC] bg-[#EFFCF4] p-4 shadow-sm">
        <p className="font-display text-[11px] font-extrabold uppercase tracking-wide text-[#1E7A45]">
          Lab Activity
        </p>
        <p className="mt-1.5 rounded-xl bg-white/90 px-3.5 py-2.5 text-[14.5px] italic leading-[1.65] text-[#2D3748]">
          One day, a jakal called Gomaya was very hungry, and was wandering about in search of food.
          After some time, he wandered out of the jungle he lived in, and reached a deserted
          battlefield. In this deserted battlefield, a battle was. The fighting armies had left
          behind a drum, which was lying near a tree.
        </p>
        <ol className="mt-3 space-y-1.5 text-[14.5px] leading-[1.6] text-[#2D3748]">
          <li>
            <strong>1.</strong> Type the above paragraph and save the document with name
            &apos;Stories from forests&apos; using the FILE tab &gt; Save option.
          </li>
          <li>
            <strong>2.</strong> Close the document by clicking on the FILE tab and selecting the
            Close option.
          </li>
          <li>
            <strong>3.</strong> Press the Ctrl + O key combination to open the document
            &apos;Stories from forests&apos; again. Make the following correction in it:
            <ul className="mt-1 list-none space-y-1 pl-4 text-[14px]">
              <li>
                <strong>a.</strong> In the first line, place the cursor before &apos;k&apos; of
                &apos;jakal&apos; and insert &apos;c&apos; in the current position.
              </li>
              <li>
                <strong>b.</strong> Insert the words &apos;fought recently&apos; in the second
                sentence of the third line
              </li>
              <li>
                <strong>c.</strong> Use thesaurus and find the synonym of &apos;battlefield&apos;.
              </li>
            </ul>
          </li>
          <li>
            <strong>4.</strong> Save your document again by using the Ctrl + S key combination.
          </li>
          <li>
            <strong>5.</strong> Exit from the Microsoft Word application by clicking on the File
            tab &gt; Close option.
          </li>
        </ol>
      </section>
    </div>
  );
}
