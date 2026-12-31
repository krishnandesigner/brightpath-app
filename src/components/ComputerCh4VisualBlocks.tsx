import type { VisualBlockKey } from '../types/domain';

interface ComputerCh4VisualBlockProps {
  kind: VisualBlockKey;
}

export function isCh4VisualBlock(kind: VisualBlockKey): boolean {
  return kind.startsWith('ch4-');
}

export function ComputerCh4VisualBlock({ kind }: ComputerCh4VisualBlockProps) {
  if (kind === 'ch4-intro-fonts') {
    const topics = [
      'Changing the font, size and color of text',
      'Making text bold, italic and underlined',
      'Changing text alignment',
      'Using bullets and numbering',
      'Changing the line and paragraph spacing',
      'Using shortcut keys',
      'Printing a document',
    ];
    return (
      <div className="mt-4 space-y-4">
        <section className="rounded-[26px] border-[3px] border-[#FDBA74] bg-gradient-to-br from-[#FFF7ED] via-white to-[#FEF3C7] p-4 shadow-sm">
          <p className="text-[15px] leading-[1.7] text-[#2D3748]">
            Children, you all have read story books, they are so colorful. Do you want your word
            documents to look as colorful and interesting as those storybooks. You can do so by
            formatting the text in Word. In this chapter you will learn to change the appearance
            of text.
          </p>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#86EFAC] bg-[#F0FDF4] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#166534]">
            Let&apos;s Learn About
          </h3>
          <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
            {topics.map((t) => (
              <li
                key={t}
                className="flex items-start gap-2 rounded-xl bg-white px-3 py-2 text-[14px] font-semibold text-[#1E3A2F] shadow-xs ring-1 ring-[#BBF7D0]"
              >
                <span className="mt-0.5 text-[#16A34A]">●</span>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#C7D2FE] bg-gradient-to-br from-[#F2F0FF] via-white to-[#EEF7FF] p-4 shadow-sm">
          <p className="text-[15px] leading-[1.7] text-[#2D3748]">
            You can change the font, size and color of the text in a Word document.{' '}
            <strong className="rounded bg-[#DCFCE7] px-1.5 py-0.5 text-[#14532D]">
              Changing the appearance of text is called formatting.
            </strong>{' '}
            You can also make other changes to the text such as changing the alignment, making the
            text bold, italic or underline and so on. All such changes can make a document look
            attractive.
          </p>
          <p className="mt-3 text-[15px] leading-[1.7] text-[#2D3748]">
            The{' '}
            <strong className="rounded bg-[#DBEAFE] px-1.5 py-0.5 text-[#1E40AF]">
              Font group of the HOME tab
            </strong>{' '}
            has various options that you can use to format the text. (Fig. 4.1)
          </p>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#93C5FD] bg-[#EFF7FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            CHANGING THE FONT AND FONT SIZE
          </h3>
          <img
            src="/images/comp4-fonts.svg"
            alt="Animated comparison of Calibri 9pt, Times New Roman 15pt, and Comic Sans MS 20pt"
            className="mt-3 h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#D4EAFF]"
          />
          <p className="mt-3 text-[15px] leading-[1.7] text-[#2D3748]">
            Each letter, number or symbol used in a text document is called a{' '}
            <strong className="rounded bg-[#FEF3C7] px-1.5 py-0.5 text-[#92400E]">character</strong>
            . A character designed in a particular way is called a{' '}
            <strong className="rounded bg-[#EDE9FE] px-1.5 py-0.5 text-[#5B21B6]">font</strong>.
            Font size is the overall size of a font shown on a screen or when printed on a page.
            There are many fonts that you can use. Each font has a different appearance from other
            fonts (Fig. 4.2).
          </p>
          <p className="mt-3 text-[14.5px] font-semibold text-[#1E3A8A]">
            To change the font and font size of the typed text, follow these steps (Fig. 4.3).
          </p>
          <ol className="mt-2 space-y-1.5 text-[14.5px] leading-[1.65] text-[#2D3748]">
            <li className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#DBEAFE]">
              <strong>1.</strong> Select the text. The selected text will be highlighted in{' '}
              <strong className="rounded bg-[#CBD5E1] px-1 py-0.5 text-[#1E293B]">grey</strong>.
            </li>
            <li className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#DBEAFE]">
              <strong>2.</strong> Click on the drop-down arrow of the Font box in the Font group
              of the HOME tab. Choose a font from the list.
            </li>
            <li className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#DBEAFE]">
              <strong>3.</strong> Then, click on the drop-down arrow of the Font Size box in the
              Font group of the HOME tab. Choose a font size from the list.
            </li>
          </ol>
        </section>

        <section className="rounded-[24px] border-[3px] border-[#6BB8FF] bg-gradient-to-r from-[#EBF5FF] via-white to-[#EEF7FF] p-4 shadow-sm">
          <span className="inline-block rounded-full bg-[#1E6DA8] px-3 py-0.5 font-display text-xs font-extrabold text-white">
            BrightPath Cool Tip
          </span>
          <p className="mt-2 text-[14.5px] leading-[1.65] text-[#1D3557]">
            You can use the <strong>Increase Font Size</strong> A▲ option or the{' '}
            <strong>Decrease Font Size</strong> A▼ option to change the font size. These two
            options are found in the Font group.
          </p>
        </section>
      </div>
    );
  }

  if (kind === 'ch4-color-biu') {
    const iconItems = [
      { sym: 'A', sub: 'red bar', ans: 'Font color', bg: '#FEE2E2', color: '#991B1B' },
      { sym: 'A▼', sub: 'small arrow', ans: 'Decrease font size', bg: '#DBEAFE', color: '#1E40AF' },
      { sym: 'I', sub: 'slanted', ans: 'Italic', bg: '#EDE9FE', color: '#5B21B6' },
    ];
    return (
      <div className="mt-4 space-y-4">
        <section className="rounded-[26px] border-[3px] border-[#FCA5A5] bg-[#FFF5F5] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            CHANGING THE FONT COLOR
          </h3>
          <p className="mt-2 text-[14.5px] font-semibold text-[#7F1D1D]">
            To change the color of text, follow these steps (Fig. 4.4).
          </p>
          <ol className="mt-2 space-y-1.5 text-[14.5px] leading-[1.65] text-[#2D3748]">
            <li className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#FECACA]">
              <strong>1.</strong> Select the text.
            </li>
            <li className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#FECACA]">
              <strong>2.</strong> Click on the Font Color drop-down arrow in the Font group of the
              Home tab. Choose a color from the drop-down menu. The color of the text changes.
            </li>
          </ol>
          <div className="mt-3 rounded-2xl bg-white px-4 py-2.5 text-center shadow-xs ring-1 ring-[#FECACA]">
            <span className="font-display text-lg font-extrabold tracking-wide text-[#DC2626]">
              PLANT MORE TREES
            </span>
            <p className="mt-0.5 text-xs font-semibold text-[#64748B]">
              Fig. 4.4 Changing the font color
            </p>
          </div>
        </section>

        <section className="rounded-[24px] border-[3px] border-[#6BB8FF] bg-gradient-to-r from-[#EBF5FF] via-white to-[#EEF7FF] p-4 shadow-sm">
          <span className="inline-block rounded-full bg-[#1E6DA8] px-3 py-0.5 font-display text-xs font-extrabold text-white">
            BrightPath Cool Tip
          </span>
          <p className="mt-2 text-[14.5px] leading-[1.65] text-[#1D3557]">
            To remove any formatting applied to the text, click on the{' '}
            <strong>Clear All Formatting</strong> option in the Font group of the Home tab.
          </p>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#C4B5FD] bg-[#F5F3FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            MAKING TEXT BOLD, ITALIC OR UNDERLINED
          </h3>
          <img
            src="/images/comp4-biu-color.svg"
            alt="Animated Bold, Italic, Underlined and Font Color demo on PLANT MORE TREES"
            className="mt-3 h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#DDD6FE]"
          />
          <p className="mt-3 text-[15px] leading-[1.7] text-[#2D3748]">
            Text can be made to draw attention by making it bold, italic or underlined (Fig. 4.5).{' '}
            <strong>Bold text appears darker than normal text.</strong>{' '}
            <em>Italicized text appears slanted.</em>{' '}
            <u>Underlined text has a line below it.</u>
          </p>
          <p className="mt-3 text-[14.5px] font-semibold text-[#4C1D95]">
            To make text bold, italic or underlined, follow these steps (Fig. 4.6).
          </p>
          <ol className="mt-2 space-y-1.5 text-[14.5px] leading-[1.65] text-[#2D3748]">
            <li className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#DDD6FE]">
              <strong>1.</strong> Select the text.
            </li>
            <li className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#DDD6FE]">
              <strong>2.</strong> In the Font group of the HOME tab,
              <ul className="mt-1.5 list-disc space-y-1 pl-5">
                <li>
                  Click on the <strong>Bold [B]</strong> option to make the text bold.
                </li>
                <li>
                  Click on the <em>Italic [I]</em> option to make the text italic.
                </li>
                <li>
                  Click on the <u>Underline [U]</u> option to make the text underlined.
                </li>
              </ul>
            </li>
          </ol>
        </section>

        <section className="rounded-[24px] border-[3px] border-[#FCD34D] bg-[#FFFBEB] p-4 shadow-sm">
          <span className="inline-block rounded-full bg-[#B45309] px-3 py-0.5 font-display text-xs font-extrabold text-white">
            Info Box
          </span>
          <p className="mt-2 text-[14.5px] leading-[1.65] text-[#78350F]">
            You can click on the <strong>Text Effects and Typography</strong> drop-down arrow in
            the Font group of the Home tab to apply various text effects in the document.
          </p>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#A7F3D0] bg-[#ECFDF5] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold text-[#065F46]">
            Let&apos;s Review — Write the function of the following icons of the Font group.
          </h3>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
            {iconItems.map((it, idx) => (
              <div
                key={it.ans}
                className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-xs ring-1 ring-[#BBF7D0]"
              >
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-display text-lg font-extrabold"
                  style={{ backgroundColor: it.bg, color: it.color }}
                >
                  {it.sym}
                </span>
                <div>
                  <p className="text-xs font-bold text-[#64748B]">Icon {idx + 1}</p>
                  <p className="text-[14px] font-extrabold text-[#1E293B]">{it.ans}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (kind === 'ch4-alignment') {
    const sample =
      'Once there was a miller who had a beautiful daughter. Now it happened that he had to go and in order to make himself appear important he said to him, “I have a daughter who can spin straw into gold.”';
    const demos: Array<{ label: string; align: 'left' | 'right' | 'center' | 'justify'; bg: string; border: string; badge: string }> = [
      { label: 'Left-aligned', align: 'left', bg: '#EFF6FF', border: '#93C5FD', badge: '#1D4ED8' },
      { label: 'Right-aligned', align: 'right', bg: '#F0FDFA', border: '#5EEAD4', badge: '#0F766E' },
      { label: 'Center-aligned', align: 'center', bg: '#F5F3FF', border: '#C4B5FD', badge: '#6D28D9' },
      { label: 'Justified', align: 'justify', bg: '#FFF7ED', border: '#FDBA74', badge: '#C2410C' },
    ];
    return (
      <div className="mt-4 space-y-4">
        <section className="rounded-[26px] border-[3px] border-[#93C5FD] bg-[#EFF7FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            CHANGING TEXT ALIGNMENT
          </h3>
          <img
            src="/images/comp4-align.svg"
            alt="Animated comparison of Left, Center, Right and Justify alignment"
            className="mt-3 h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#D4EAFF]"
          />
          <p className="mt-3 text-[15px] leading-[1.7] text-[#2D3748]">
            Alignment of text implies its arrangement on a page.{' '}
            <strong className="rounded bg-[#DCFCE7] px-1.5 py-0.5 text-[#14532D]">
              By default, Word aligns text to the left margin in a new document.
            </strong>
          </p>
          <p className="mt-2.5 text-[14.5px] font-semibold text-[#1E3A8A]">
            There are four options you can use to align text (Fig. 4.7).
          </p>
          <ul className="mt-2 space-y-1.5 text-[14.5px] leading-[1.65] text-[#2D3748]">
            <li className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#DBEAFE]">
              <strong className="text-[#1D4ED8]">Align Text Left:</strong> Aligns the selected text
              to the left margin of the page.
            </li>
            <li className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#EDE9FE]">
              <strong className="text-[#6D28D9]">Center:</strong> Aligns the selected text to the
              centre of the page.
            </li>
            <li className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#CCFBF1]">
              <strong className="text-[#0F766E]">Align Text Right:</strong> Aligns the selected
              text to the right margin of the page.
            </li>
            <li className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#FFEDD5]">
              <strong className="text-[#C2410C]">Justify:</strong> Distributes the text evenly
              between the margins.
            </li>
          </ul>
          <p className="mt-3 rounded-xl bg-[#FEF9C3] px-3 py-2 text-[14.5px] font-semibold text-[#713F12]">
            To align a paragraph, select the text and click on one of the alignment options in the
            Paragraph group of the HOME tab.
          </p>
        </section>

        <section className="rounded-[26px] border-2 border-[#CBD5E1] bg-white p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold text-[#1E293B]">
            Figure 4.8 shows a paragraph aligned in four different ways.
          </h3>
          <div className="mt-3 space-y-3">
            {demos.map((d) => (
              <div
                key={d.label}
                className="rounded-2xl border-2 p-3.5"
                style={{ backgroundColor: d.bg, borderColor: d.border }}
              >
                <span
                  className="inline-block rounded-full px-2.5 py-0.5 font-display text-xs font-extrabold text-white"
                  style={{ backgroundColor: d.badge }}
                >
                  {d.label}
                </span>
                <p
                  className="mt-2 text-[14px] leading-[1.6] text-[#1E293B]"
                  style={{ textAlign: d.align }}
                >
                  {sample}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (kind === 'ch4-lists') {
    const blanks = [
      'The Font group is found on the Home tab.',
      'Each letter, number or symbol used in a text document is called a character.',
      'Click on the Underline option to draw a line under the selected text.',
      'There are 4 alignment options by which you can align text.',
      'The Justify alignment option distributes the text equally between the margins.',
    ];
    return (
      <div className="mt-4 space-y-4">
        <section className="rounded-[26px] border-[3px] border-[#C4B5FD] bg-[#F5F3FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            USING BULLETS AND NUMBERING
          </h3>
          <p className="mt-2 text-[15px] leading-[1.7] text-[#2D3748]">
            When you make a list of items, you number the items or put a dot (bullet) at the
            beginning of each item for easy reading. You can also create a list of items with
            numbers and bullets in a Word document.
          </p>
          <img
            src="/images/comp4-lists.svg"
            alt="Animated numbered and bulleted list examples"
            className="mt-3 h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#DDD6FE]"
          />

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-white p-3.5 shadow-xs ring-1 ring-[#DDD6FE]">
              <h4 className="font-display text-sm font-extrabold text-[#5B21B6]">
                Creating a numbered list
              </h4>
              <p className="mt-1 text-[13.5px] font-semibold text-[#64748B]">
                To create a numbered list, follow these steps (Fig. 4.9).
              </p>
              <ol className="mt-2 space-y-1.5 text-[14px] leading-[1.6] text-[#2D3748]">
                <li>
                  <strong>1.</strong> Select the list.
                </li>
                <li>
                  <strong>2.</strong> Click on the drop-down arrow of the Numbering option in the
                  Paragraph group of the HOME tab.
                </li>
                <li>
                  <strong>3.</strong> Choose a style from the Numbering Library.
                </li>
              </ol>
            </div>

            <div className="rounded-2xl bg-white p-3.5 shadow-xs ring-1 ring-[#A7F3D0]">
              <h4 className="font-display text-sm font-extrabold text-[#047857]">
                Creating a bulleted list
              </h4>
              <p className="mt-1 text-[13.5px] font-semibold text-[#64748B]">
                To create a bulleted list, follow these steps (Fig. 4.10).
              </p>
              <ol className="mt-2 space-y-1.5 text-[14px] leading-[1.6] text-[#2D3748]">
                <li>
                  <strong>1.</strong> Select the list.
                </li>
                <li>
                  <strong>2.</strong> Click on the drop-down arrow of the Bullets option in the
                  Paragraph group of the HOME tab.
                </li>
                <li>
                  <strong>3.</strong> Choose a style from the Bullet Library
                </li>
              </ol>
            </div>
          </div>
        </section>

        <section className="rounded-[24px] border-[3px] border-[#6BB8FF] bg-gradient-to-r from-[#EBF5FF] via-white to-[#EEF7FF] p-4 shadow-sm">
          <span className="inline-block rounded-full bg-[#1E6DA8] px-3 py-0.5 font-display text-xs font-extrabold text-white">
            BrightPath Cool Tip
          </span>
          <p className="mt-2 text-[14.5px] leading-[1.65] text-[#1D3557]">
            When the ordering of the items is important, you must use{' '}
            <strong>numbered list</strong>, else you can use <strong>bulleted list</strong>.
          </p>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#A7F3D0] bg-[#ECFDF5] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold text-[#065F46]">
            Let&apos;s Review — Fill in the blanks.
          </h3>
          <ol className="mt-2.5 space-y-1.5 text-[14px] leading-[1.6] text-[#1E293B]">
            {blanks.map((b, i) => (
              <li key={b} className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#BBF7D0]">
                <strong>{i + 1}.</strong> {b}
              </li>
            ))}
          </ol>
        </section>
      </div>
    );
  }

  if (kind === 'ch4-spacing') {
    return (
      <div className="mt-4 space-y-4">
        <section className="rounded-[26px] border-[3px] border-[#67E8F9] bg-[#ECFEFF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            CHANGING LINE AND PARAGRAPH SPACING
          </h3>
          <img
            src="/images/comp4-spacing.svg"
            alt="Animated 1.0 vs 2.0 line spacing and paragraph spacing"
            className="mt-3 h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#A5F3FC]"
          />
          <p className="mt-3 text-[15px] leading-[1.7] text-[#2D3748]">
            <strong className="rounded bg-[#CFFAFE] px-1.5 py-0.5 text-[#155E75]">
              Line spacing is the vertical space between two adjacent lines of a paragraph.
            </strong>{' '}
            By default, line spacing is set at <strong>1.0</strong>. Figure 4.11 shows two
            different options of line spacing (a. 1.0 line spacing, b. 2.0 line spacing).
          </p>
          <p className="mt-3 text-[14.5px] font-semibold text-[#0E7490]">
            To change the line spacing of a paragraph, follow these steps (Fig. 4.12).
          </p>
          <ol className="mt-2 space-y-1.5 text-[14.5px] leading-[1.65] text-[#2D3748]">
            <li className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#CFFAFE]">
              <strong>1.</strong> Select the paragraph.
            </li>
            <li className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#CFFAFE]">
              <strong>2.</strong> Click on the Line and Paragraph Spacing drop-down arrow in the
              Paragraph group of the HOME tab.
            </li>
            <li className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#CFFAFE]">
              <strong>3.</strong> Choose an option from the list that appears.
            </li>
          </ol>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#FCD34D] bg-[#FFFBEB] p-4 shadow-sm">
          <p className="text-[15px] leading-[1.7] text-[#2D3748]">
            <strong className="rounded bg-[#FEF3C7] px-1.5 py-0.5 text-[#92400E]">
              Paragraph spacing is the vertical space before and after a paragraph.
            </strong>
          </p>
          <p className="mt-2.5 text-[14.5px] font-semibold text-[#92400E]">
            To change paragraph spacing, follow these steps (Fig. 4.13).
          </p>
          <ol className="mt-2 space-y-1.5 text-[14.5px] leading-[1.65] text-[#2D3748]">
            <li className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#FDE68A]">
              <strong>1.</strong> Select the paragraph.
            </li>
            <li className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#FDE68A]">
              <strong>2.</strong> Click on the Line and Paragraph Spacing drop-down arrow in the
              Paragraph group of the HOME tab.
            </li>
            <li className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#FDE68A]">
              <strong>3.</strong> Click on <strong>Add Space Before Paragraph</strong> or{' '}
              <strong>Add Space After Paragraph</strong> from the list that appears.
            </li>
          </ol>
        </section>

        <section className="rounded-[26px] border-2 border-[#CBD5E1] bg-white p-4 shadow-sm">
          <p className="text-[14.5px] font-semibold text-[#334155]">
            You can also use the Paragraph dialog box (Fig. 4.14). To change the line spacing and
            paragraph spacing, follow these steps.
          </p>
          <ol className="mt-2 space-y-1.5 text-[14.5px] leading-[1.65] text-[#2D3748]">
            <li className="rounded-xl bg-[#F8FAFC] px-3 py-2 ring-1 ring-[#E2E8F0]">
              <strong>1.</strong> Click on the Paragraph dialog box launcher at the bottom-right
              corner of the Paragraph group of the HOME tab.
            </li>
            <li className="rounded-xl bg-[#F8FAFC] px-3 py-2 ring-1 ring-[#E2E8F0]">
              <strong>2.</strong> The Paragraph dialog box appears.
            </li>
            <li className="rounded-xl bg-[#F8FAFC] px-3 py-2 ring-1 ring-[#E2E8F0]">
              <strong>3.</strong> Click on the Line spacing drop-down list arrow and choose an
              option.
            </li>
            <li className="rounded-xl bg-[#F8FAFC] px-3 py-2 ring-1 ring-[#E2E8F0]">
              <strong>4.</strong> Choose options to set the Before and After spacing
            </li>
          </ol>
        </section>
      </div>
    );
  }

  if (kind === 'ch4-shortcuts') {
    const col1: Array<[string, string]> = [
      ['Open', 'Ctrl + O'],
      ['Save', 'Ctrl + S'],
      ['Close', 'Ctrl + W'],
      ['Cut', 'Ctrl + X'],
      ['Copy', 'Ctrl + C'],
      ['Paste', 'Ctrl + V'],
      ['Select all', 'Ctrl + A'],
      ['Bold', 'Ctrl + B'],
      ['New', 'Ctrl + N'],
    ];
    const col2: Array<[string, string]> = [
      ['Italic', 'Ctrl + I'],
      ['Underline', 'Ctrl + U'],
      ['Centre text', 'Ctrl + E'],
      ['Left align text', 'Ctrl + L'],
      ['Right align text', 'Ctrl + R'],
      ['Undo', 'Ctrl + Z'],
      ['Redo', 'Ctrl + Y'],
      ['Spelling and Grammar', 'F7'],
    ];
    return (
      <div className="mt-4 space-y-4">
        <section className="rounded-[26px] border-[3px] border-[#A5B4FC] bg-[#EEF2FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            USING SHORTCUT KEYS
          </h3>
          <p className="mt-2 text-[15px] leading-[1.7] text-[#2D3748]">
            Keyboard shortcuts are a combination of keys you can press on a keyboard to perform a
            variety of tasks. Using keyboard shortcuts is often faster than using a mouse. Table
            4.1 lists some common keyboard shortcuts.
          </p>
          <img
            src="/images/comp4-shortcuts.svg"
            alt="Animated keyboard pressing MS Word formatting shortcuts"
            className="mt-3 h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#C7D2FE]"
          />
        </section>

        <section className="rounded-[26px] border-2 border-[#C7D2FE] bg-white p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold text-[#3730A3]">
            Table 4.1 Some common keyboard shortcuts
          </h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="overflow-hidden rounded-2xl border border-[#C7D2FE]">
              <div className="grid grid-cols-2 bg-[#4F46E5] px-3 py-2 text-xs font-extrabold uppercase tracking-wide text-white">
                <span>To do this</span>
                <span className="text-right">Press these keys</span>
              </div>
              {col1.map(([action, key], idx) => (
                <div
                  key={action}
                  className={`grid grid-cols-2 items-center px-3 py-2 text-[13.5px] ${
                    idx % 2 === 0 ? 'bg-white' : 'bg-[#F5F3FF]'
                  }`}
                >
                  <span className="font-semibold text-[#1E293B]">{action}</span>
                  <span className="text-right">
                    <code className="rounded-md bg-[#E0E7FF] px-2 py-0.5 text-xs font-extrabold text-[#312E81]">
                      {key}
                    </code>
                  </span>
                </div>
              ))}
            </div>
            <div className="overflow-hidden rounded-2xl border border-[#C7D2FE]">
              <div className="grid grid-cols-2 bg-[#4F46E5] px-3 py-2 text-xs font-extrabold uppercase tracking-wide text-white">
                <span>To do this</span>
                <span className="text-right">Press these keys</span>
              </div>
              {col2.map(([action, key], idx) => (
                <div
                  key={action}
                  className={`grid grid-cols-2 items-center px-3 py-2 text-[13.5px] ${
                    idx % 2 === 0 ? 'bg-white' : 'bg-[#F5F3FF]'
                  }`}
                >
                  <span className="font-semibold text-[#1E293B]">{action}</span>
                  <span className="text-right">
                    <code className="rounded-md bg-[#E0E7FF] px-2 py-0.5 text-xs font-extrabold text-[#312E81]">
                      {key}
                    </code>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (kind === 'ch4-printing') {
    const steps = [
      'Click on the Print option of the File tab (Fig. 4.15).',
      'Choose whether you want to print all the pages or a selected number of pages.',
      'Choose whether you want to print on one side or both sides of the paper.',
      'Type the number of copies you want in the Copies box.',
      'Click on Print to print the document.',
    ];
    return (
      <div className="mt-4 space-y-4">
        <section className="rounded-[26px] border-[3px] border-[#86EFAC] bg-[#F0FDF4] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            PRINTING A DOCUMENT
          </h3>
          <img
            src="/images/comp4-print.svg"
            alt="Animated Word File Print dialog and printer printing a page"
            className="mt-3 h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#BBF7D0]"
          />
          <p className="mt-3 text-[15px] leading-[1.7] text-[#2D3748]">
            You can take a printout of a Word document. To do so, follow these steps.
          </p>
          <ol className="mt-2 space-y-1.5 text-[14.5px] leading-[1.65] text-[#2D3748]">
            {steps.map((s, i) => (
              <li
                key={s}
                className="flex items-start gap-2.5 rounded-xl bg-white px-3 py-2 ring-1 ring-[#BBF7D0]"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#16A34A] text-xs font-extrabold text-white">
                  {i + 1}
                </span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
        </section>
      </div>
    );
  }

  // ch4-flashback-lab
  const flashback = [
    'Changing the appearance of the text in a document is called formatting.',
    'Each letter, number or symbol used in a text document is called a character.',
    'Bold text appears darker than normal text. Italicized text appears slanted. Underlined text has a line below it.',
    'There are four options you can use to align text: Align text left, Align text Right, Center and Justify.',
    'You can create a bulleted or numbered list in a Word document.',
    'You can change the line spacing and the paragraph spacing to format a paragraph.',
  ];
  const labSteps = [
    'Step 1. Select the heading.',
    'Step 2. In the Font group on the HOME tab, a. Click on the Bold option to make the heading bold. b. Click on the Underline option to make the heading underline.',
    'Step 3. Click on the Font Color drop-down arrow.',
    'Step 4. Choose blue color for the heading.',
    'Step 5. Click on the Center option in the Paragraph group on the HOME tab. This will make the heading center-aligned.',
    'Step 6. Select the text.',
    'Step 7. Click on the Font Color drop-down arrow in the Font group on the Home tab.',
    'Step 8. Choose the green color for the text.',
    'Step 9. Click on the Justify option in the Paragraph group on the Home tab. This justifies the text.',
  ];

  return (
    <div className="mt-4 space-y-4">
      <section className="rounded-[26px] border-[3px] border-[#FCD34D] bg-[#FFFBEB] p-4 shadow-sm">
        <span className="inline-block rounded-full bg-[#D97706] px-3 py-0.5 font-display text-xs font-extrabold uppercase tracking-wide text-white">
          Flashback
        </span>
        <img
          src="/images/comp4-flashback.svg"
          alt="Summary icons for formatting, character, style, alignment, lists, and spacing"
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
        <div className="mt-3 space-y-3 text-[14px] leading-[1.6] text-[#2D3748]">
          <div className="rounded-2xl bg-white p-3.5 ring-1 ring-[#DDD6FE]">
            <p className="font-bold text-[#4C1D95]">
              A. Write any short story in a Word document. Perform the following tasks:
            </p>
            <ol className="mt-1.5 list-decimal space-y-1 pl-5">
              <li>Underline the title and make it bold. Also, keep the title center-aligned.</li>
              <li>Change the font of the text to Calibri, size 18 and color blue.</li>
              <li>Increase the line spacing in your story.</li>
              <li>Justify the text of the story.</li>
            </ol>
          </div>
          <div className="rounded-2xl bg-white p-3.5 ring-1 ring-[#DDD6FE]">
            <p className="font-bold text-[#4C1D95]">
              B. Using the Internet, collect information on any five festivals of India. Use the
              information to create a Word document. Write the title as ‘Festivals of India’.
              Perform the following tasks:
            </p>
            <ol className="mt-1.5 list-decimal space-y-1 pl-5">
              <li>The title is to be font size 18 and bold. The title color is to be red.</li>
              <li>
                The text is to be in ‘Times New Roman’ font, the font size is to be 14 and the
                color dark blue.
              </li>
              <li>Use bullets to list the points of the text.</li>
              <li>Alignment of the text should be justified.</li>
            </ol>
          </div>
        </div>
      </section>

      <section className="rounded-[26px] border-[3px] border-[#93C5FD] bg-[#EFF7FF] p-4 shadow-sm">
        <span className="inline-block rounded-full bg-[#1E6DA8] px-3 py-0.5 font-display text-xs font-extrabold text-white">
          Lab Activity
        </span>
        <p className="mt-2 text-[14.5px] font-semibold text-[#1E3A8A]">
          Type the given text in a Word document and perform the following tasks.
        </p>
        <div className="mt-2 rounded-2xl bg-white p-3.5 shadow-xs ring-1 ring-[#BFDBFE]">
          <p className="text-center font-display text-[15px] font-extrabold text-[#1D4ED8] underline">
            MUKESH KEEPS A GOAT
          </p>
          <p className="mt-2 text-justify text-[13.5px] leading-[1.6] text-[#15803D]">
            Mukesh&apos;s favourite pet was the little black goat who followed him home from the
            mustard fields one day. Each year, before the monsoon rains came, the little Son River
            outside Dehra was just a narrow stream. Mukesh liked wading across it and then
            wandering through the fields and tea gardens, watching the men moving about among the
            yellow mustard and the women in their bright red saris, picking tea.
          </p>
        </div>
        <ol className="mt-3 list-decimal space-y-1 pl-5 text-[14px] text-[#2D3748]">
          <li>Make the heading ‘MUKESH KEEPS A GOAT’ bold and underlined.</li>
          <li>Center-align the heading.</li>
          <li>Change the color of the heading to blue.</li>
          <li>Change the color of the text to green.</li>
          <li>Justify the text.</li>
        </ol>
        <ul className="mt-3 space-y-1 text-[13.5px] leading-[1.6] text-[#334155]">
          {labSteps.map((st) => (
            <li key={st} className="rounded-xl bg-white px-3 py-1.5 ring-1 ring-[#DBEAFE]">
              {st}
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
            Using the Internet, find out the names of any five famous I.T. personalities. Create a
            Word document based on the information collected. Write 2–3 contributions on each
            personality using the bullets.
          </p>
        </section>
        <section className="rounded-[24px] border-2 border-[#93C5FD] bg-[#EFF6FF] p-4 shadow-sm">
          <span className="inline-block rounded-full bg-[#1E6DA8] px-3 py-0.5 font-display text-xs font-extrabold text-white">
            Teacher&apos;s Notes
          </span>
          <p className="mt-2 text-[14px] leading-[1.6] text-[#1E3A8A]">
            Make the kids write a paragraph on ‘The Benefits of Healthy Food’ and ask them to
            perform the following tasks:
          </p>
          <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[13.5px] text-[#1E3A8A]">
            <li>Bring the heading to the center and give it a bold effect.</li>
            <li>Change the font size of the heading to 18 and color to brown.</li>
            <li>Center-align the paragraph and make it italic.</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
