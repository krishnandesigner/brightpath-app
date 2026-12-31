import type { VisualBlockKey } from '../types/domain';

interface ComputerCh6VisualBlockProps {
  kind: VisualBlockKey;
}

export function isCh6VisualBlock(kind: VisualBlockKey): boolean {
  return kind.startsWith('ch6-');
}

export function ComputerCh6VisualBlock({ kind }: ComputerCh6VisualBlockProps) {
  if (kind === 'ch6-intro-start') {
    const topics = [
      'Starting Microsoft PowerPoint',
      'Components of the PowerPoint window',
      'Creating and saving a presentation',
      'Viewing a slide show',
      'Closing and opening a presentation',
      'Editing and exiting a presentation',
    ];
    return (
      <div className="mt-4 space-y-4">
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

        <section className="rounded-[24px] border-[3px] border-[#FCD34D] bg-[#FFFBEB] p-4 shadow-sm">
          <span className="inline-block rounded-full bg-[#B45309] px-3 py-0.5 font-display text-xs font-extrabold text-white">
            Info Box
          </span>
          <p className="mt-2 text-[14.5px] leading-[1.65] text-[#78350F]">
            A Smart Class is one that uses an interactive smartboard and other devices. Students
            learn through modules that include videos, animations and presentations.
          </p>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#FCA5A5] bg-[#FEF2F2] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            STARTING MICROSOFT POWERPOINT
          </h3>
          <p className="mt-2 text-[15px] leading-[1.7] text-[#2D3748]">
            Microsoft PowerPoint is a part of the Microsoft Office package. You use it to create a
            presentation on the computer.
          </p>
          <img
            src="/images/comp6-uses.svg"
            alt="Uses of PowerPoint: Student, Salesperson, Teacher, Office"
            className="mt-3 h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#FECACA]"
          />
          <ul className="mt-3 space-y-1.5 text-[14.5px] text-[#2D3748]">
            <li className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#FECACA]">
              A student can use a presentation to make projects more interesting (Fig. 6.1)
            </li>
            <li className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#FECACA]">
              A salesperson can use a presentation to talk about his products (Fig. 6.2).
            </li>
            <li className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#FECACA]">
              A teacher can use a presentation to teach in her class (Fig. 6.3).
            </li>
            <li className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#FECACA]">
              Pratibha works in an office. She can use a presentation to talk about her work (Fig.
              6.4).
            </li>
          </ul>
          <div className="mt-3 rounded-2xl border-2 border-[#FCD34D] bg-[#FFFBEB] p-3">
            <span className="inline-block rounded-full bg-[#B45309] px-2.5 py-0.5 font-display text-[11px] font-extrabold text-white">
              Info Box
            </span>
            <p className="mt-1.5 text-[14px] text-[#78350F]">
              A company called <strong>Forethought</strong> developed PowerPoint in{' '}
              <strong>1984</strong>. Forethought was later bought by another company called{' '}
              <strong>Microsoft</strong>.
            </p>
          </div>
          <p className="mt-3 text-[14.5px] font-semibold text-[#991B1B]">
            To start Microsoft PowerPoint 2013, follow these steps (Fig. 6.5).
          </p>
          <ol className="mt-1.5 space-y-1.5 text-[14.5px] text-[#2D3748]">
            <li className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#FECACA]">
              <strong>1.</strong> Click on the <strong>Start</strong> button.
            </li>
            <li className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#FECACA]">
              <strong>2.</strong> Click on <strong>All Programs</strong>.
            </li>
            <li className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#FECACA]">
              <strong>3.</strong> Click on <strong>Microsoft Office</strong>.
            </li>
            <li className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#FECACA]">
              <strong>4.</strong> Click on <strong>Microsoft PowerPoint 2013</strong>. The
              Microsoft PowerPoint window appears.
            </li>
          </ol>
        </section>
      </div>
    );
  }

  if (kind === 'ch6-window-components') {
    const items = [
      ['1. Title bar', 'Displayed at the top of the PowerPoint window. It displays the name of the presentation currently opened. To the left of the title bar is the Quick Access toolbar. It contains icons for frequently-used commands such as Save, Undo and Redo. To the right of the title bar, there are five buttons – Minimize, Maximize/Restore Down, and Close.'],
      ['2. Ribbon', 'The Ribbon (Fig. 6.7) lies just below the title bar. It contains many tabs, each of which contains commands arranged in groups. You can click on a tab to view its commands.'],
      ['3. Dialog Box Launcher', 'It is an icon that appears in some groups at the bottom-right corner. On clicking it, a dialog box opens that provides more commands related to that group.'],
      ['4. Slide Navigation pane', 'The Slide Navigation pane (Fig. 6.8) allows you to view all the slides in your presentation. The selected slide will appear in the slide pane to the right. You can add, delete, duplicate, and rearrange slides in the Slide Navigation pane.'],
      ['5. Placeholder', 'It is a dotted rectangular box on a slide that can hold text, images and so on.'],
      ['6. Notes', 'It is used to add speaker’s notes to the current slide.'],
      ['7. Comments', 'It is used by reviewers to insert comments.'],
      ['8. View Buttons', 'a. Normal: It is the default view. b. Slide Sorter: It displays thumbnails of all the slides in a presentation. c. Reading View: It hides all the editing tools to make your slides easier to review. d. Slide Show: It displays the slides in a presentation one by one on the screen.'],
      ['9. Zoom Control', 'You need to click and drag the slider to use the Zoom control. The zoom percentage is reflected on the right of the slider.'],
      ['10. Scroll Bars', 'There are two scroll bars, vertical and horizontal.'],
    ];
    return (
      <div className="mt-4 space-y-4">
        <section className="rounded-[26px] border-[3px] border-[#FCA5A5] bg-[#FEF2F2] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            COMPONENTS OF THE POWERPOINT WINDOW
          </h3>
          <p className="mt-2 text-[14.5px] leading-[1.65] text-[#2D3748]">
            The Microsoft PowerPoint 2013 window (Fig. 6.6) has many components. Some of these are
            Title bar, Tabs, Ribbon, Dialog box launcher, Slide Navigation pane, Placeholder,
            Notes, Comments, View buttons, Zoom Control and Scroll bars.
          </p>
          <img
            src="/images/comp6-window.svg"
            alt="Labeled Microsoft PowerPoint 2013 window diagram"
            className="mt-3 h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#FECACA]"
          />
          <div className="mt-3 space-y-2 text-[14px] leading-[1.6] text-[#2D3748]">
            {items.map(([label, desc]) => (
              <div key={label} className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#FECACA]">
                <strong className="text-[#991B1B]">{label}:</strong> {desc}
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (kind === 'ch6-create-insert') {
    return (
      <div className="mt-4 space-y-4">
        <section className="rounded-[26px] border-[3px] border-[#93C5FD] bg-[#EFF6FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            CREATING A PRESENTATION
          </h3>
          <p className="mt-2 text-[15px] leading-[1.7] text-[#2D3748]">
            When you start PowerPoint, it opens a new presentation with the title{' '}
            <strong>&lsquo;Presentation1&rsquo;</strong>. The slide pane shows a slide with two
            placeholders. This slide is known as the <strong>Title slide</strong>.
          </p>
          <div className="mt-3 rounded-2xl bg-white p-3.5 ring-1 ring-[#BFDBFE]">
            <h4 className="font-display text-sm font-extrabold text-[#1E40AF]">
              Adding text into a placeholder
            </h4>
            <p className="mt-1 text-[14px] text-[#2D3748]">
              You can add text to a slide. To add text to a slide, just click inside a placeholder
              and start typing (Fig. 6.9).
            </p>
          </div>
          <div className="mt-3 rounded-2xl bg-white p-3.5 ring-1 ring-[#BFDBFE]">
            <h4 className="font-display text-sm font-extrabold text-[#1E40AF]">
              Adding text anywhere · Inserting a text box
            </h4>
            <p className="mt-1 text-[14px] text-[#2D3748]">
              You may sometimes feel the need to add text to a slide without using placeholder. For
              this, you will have to add a text box to the slide.
            </p>
            <ol className="mt-2 list-decimal space-y-1 pl-5 text-[14px] text-[#334155]">
              <li>Click on the Text Box option in the Text group of the INSERT tab.</li>
              <li>Click on the slide. A text box appears with the cursor inside it.</li>
              <li>Type your text in the text box. The size of text box will increase as you type.</li>
            </ol>
            <p className="mt-2 text-[13.5px] font-semibold text-[#1E3A8A]">
              To delete a text box, click on the border of the text box. Then press the Delete key.
            </p>
          </div>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#C4B5FD] bg-[#F5F3FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold text-[#5B21B6]">
            Inserting a picture on a slide
          </h3>
          <p className="mt-1.5 text-[14.5px] text-[#2D3748]">
            You can add pictures to your presentation to make it more interesting. To insert a
            picture, follow these steps.
          </p>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-[14px] text-[#334155]">
            <li>
              Click on the Pictures button in the Images group of the INSERT tab. The Insert
              Picture dialog box appears (Fig 6.11).
            </li>
            <li>Select a picture from the Pictures library.</li>
            <li>Click on the Insert button. The picture will be inserted on the slide.</li>
            <li>
              You can also insert pictures from the Internet. Using the ONLINE PICTURES button.
            </li>
            <li>Type the name of the image you want (Fig 6.12).</li>
            <li>Select the desired image and click Insert.</li>
          </ol>
        </section>
      </div>
    );
  }

  if (kind === 'ch6-save-review') {
    return (
      <div className="mt-4 space-y-4">
        <section className="rounded-[26px] border-[3px] border-[#86EFAC] bg-[#F0FDF4] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            SAVING A PRESENTATION
          </h3>
          <img
            src="/images/comp6-create-save.svg"
            alt="Saving Supercomputer presentation as Supercomputer.pptx"
            className="mt-3 h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#BBF7D0]"
          />
          <p className="mt-3 text-[14.5px] text-[#2D3748]">
            Once you have finished designing a presentation, you may want to save it to use it
            later. You should always save your work to avoid loss of data. To save your
            presentation, follow these steps (Fig. 6.13).
          </p>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-[14px] text-[#334155]">
            <li>Click on the FILE tab.</li>
            <li>Click on Save. The Save As window appears.</li>
            <li>Select Computer from the left pane and then click on Browse option.</li>
            <li>The Save As dialog box appears.</li>
            <li>Type a file name in the File name box at the bottom.</li>
            <li>Click on the Save button.</li>
          </ol>
          <p className="mt-3 rounded-xl bg-white px-3 py-2 text-[14.5px] font-bold text-[#166534] ring-1 ring-[#BBF7D0]">
            All PowerPoint presentations are saved with the extension <code>.pptx</code>. If you
            name your presentation as Supercomputer, then PowerPoint will save it as{' '}
            <code>Supercomputer.pptx</code>.
          </p>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#A7F3D0] bg-[#ECFDF5] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold text-[#065F46]">
            Let&apos;s Review — State True (T) or False (F).
          </h3>
          <ol className="mt-2 space-y-1.5 text-[14px] text-[#1E293B]">
            <li className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#BBF7D0]">
              <strong>1.</strong> PowerPoint 2013 opens a new presentation with name
              &lsquo;Presentation1&rsquo;. — <strong>True</strong>
            </li>
            <li className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#BBF7D0]">
              <strong>2.</strong> All PowerPoint presentations are saved with the extension .ptx. —{' '}
              <strong>False</strong> (<code>.pptx</code>)
            </li>
            <li className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#BBF7D0]">
              <strong>3.</strong> The Slide pane is the main working area. — <strong>True</strong>
            </li>
            <li className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#BBF7D0]">
              <strong>4.</strong> You can add text to a slide by just clicking inside a placeholder
              and start typing. — <strong>True</strong>
            </li>
          </ol>
        </section>
      </div>
    );
  }

  if (kind === 'ch6-views-slideshow') {
    const views = [
      ['Normal view', 'It is the default view used to design and create a presentation.'],
      ['Outline view', 'It allows quick editing of slide text. The content of multiple slides can be viewed at once.'],
      ['Slide Sorter view', 'It is used to see all slides of the presentation in thumbnail form. This makes it easy to add, delete, and move slides.'],
      ['Notes Page view', 'It is used to add notes to the slides in a presentation.'],
      ['Reading view', 'It provides a preview to the presentation. You can jump to specific slides through navigation bar.'],
    ];
    return (
      <div className="mt-4 space-y-4">
        <section className="rounded-[26px] border-[3px] border-[#C4B5FD] bg-[#F5F3FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            VIEWING A SLIDE SHOW
          </h3>
          <img
            src="/images/comp6-views.svg"
            alt="Animated PowerPoint views and F5 Slide Show"
            className="mt-3 h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#DDD6FE]"
          />
          <p className="mt-3 text-[14.5px] leading-[1.65] text-[#2D3748]">
            PowerPoint 2013 provides the option of combining all the slides of a presentation into
            a slide show. A slide show displays a series of slides on the full computer screen. It
            is just like the pictures in a photo album. The PowerPoint views can be found at two
            places: 1. The Presentation Views group on the VIEW tab (Fig. 6.14). 2. On the
            bottom-right side of the status bar (Fig. 6.15).
          </p>
          <ul className="mt-3 space-y-1.5 text-[14px] text-[#2D3748]">
            {views.map(([name, desc]) => (
              <li key={name} className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#DDD6FE]">
                <strong className="text-[#5B21B6]">{name}:</strong> {desc}
              </li>
            ))}
          </ul>
          <p className="mt-3 rounded-xl bg-[#FEE2E2] px-3 py-2 text-[14px] font-bold text-[#991B1B]">
            Press the F5 key on the keyboard to start the slide show from the first slide. Click on
            the Slide Show button on the status bar (Fig. 6.15). This starts the slide show from
            the current slide.
          </p>
        </section>

        <section className="rounded-[24px] border-[3px] border-[#6BB8FF] bg-gradient-to-r from-[#EBF5FF] via-white to-[#EEF7FF] p-4 shadow-sm">
          <span className="inline-block rounded-full bg-[#1E6DA8] px-3 py-0.5 font-display text-xs font-extrabold text-white">
            BrightPath Cool Tip
          </span>
          <p className="mt-2 text-[14.5px] text-[#1D3557]">
            During the slide show, use the <strong>Right arrow key</strong> to move to the next
            slide and the <strong>Left arrow key</strong> to move to the previous slide.
          </p>
        </section>

        <section className="rounded-[26px] border-2 border-[#CBD5E1] bg-white p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            CLOSING A PRESENTATION
          </h3>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-[14px] text-[#2D3748]">
            <li>Click on the FILE tab (Fig. 6.16a).</li>
            <li>Click on Close.</li>
          </ol>
          <p className="mt-2 text-[14px] text-[#334155]">
            If the file is not saved, a dialog box (Fig. 6.16b) will be displayed: Click on{' '}
            <strong>Save</strong> if you want to save the changes made. Click on{' '}
            <strong>Don&apos;t Save</strong> if you do not want to save the changes made. Click on{' '}
            <strong>Cancel</strong> if you want to cancel the command.
          </p>
        </section>
      </div>
    );
  }

  if (kind === 'ch6-open-layouts') {
    const layouts = [
      ['Title Slide layout', 'Used to add a title and subtitle. It is very easy to use. Just click on any of the placeholders and start typing.'],
      ['Title and Content layout', 'The most commonly used layout. It is used to give a title and its content in points.'],
      ['Title Only layout', 'Used if you want to place only a title on the page. You can then insert other types of objects such as pictures, if needed.'],
      ['Blank layout', 'Often used when a picture needs no further information. It will be inserted to cover the whole slide.'],
    ];
    return (
      <div className="mt-4 space-y-4">
        <section className="rounded-[26px] border-[3px] border-[#93C5FD] bg-[#EFF6FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            OPENING A SAVED PRESENTATION
          </h3>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-[14px] text-[#2D3748]">
            <li>Click on the Open tab. A new menu appears</li>
            <li>Click on Recent Presentations.</li>
            <li>Click on the file you wish to open.</li>
          </ol>
          <p className="mt-3 text-[14.5px] font-bold text-[#1E3A8A]">
            EDITING AN EXISTING PRESENTATION — Adding a slide
          </p>
          <p className="mt-1 text-[14px] text-[#2D3748]">
            Once you have created a presentation, you may need to edit it. You may want to add,
            delete and/or duplicate slides. Click on the <strong>New Slide</strong> option in the
            Slides group of the HOME tab (Fig. 6.18).
          </p>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#86EFAC] bg-[#F0FDF4] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold text-[#166534]">Slide layout</h3>
          <p className="mt-1.5 text-[14.5px] text-[#2D3748]">
            A slide layout is an arrangement of all the items that make up a slide in a
            presentation. It contains placeholders for text, videos, pictures, charts and shapes.
            Microsoft PowerPoint includes <strong>nine built-in slide layouts</strong> (Fig. 6.19).
          </p>
          <img
            src="/images/comp6-layouts.svg"
            alt="Four key slide layouts: Title Slide, Title and Content, Title Only, Blank"
            className="mt-3 h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#BBF7D0]"
          />
          <ul className="mt-3 space-y-1.5 text-[14px] text-[#2D3748]">
            {layouts.map(([name, desc]) => (
              <li key={name} className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#BBF7D0]">
                <strong className="text-[#166534]">{name}:</strong> {desc}
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-[24px] border-[3px] border-[#6BB8FF] bg-gradient-to-r from-[#EBF5FF] via-white to-[#EEF7FF] p-4 shadow-sm">
          <span className="inline-block rounded-full bg-[#1E6DA8] px-3 py-0.5 font-display text-xs font-extrabold text-white">
            BrightPath Cool Tip
          </span>
          <p className="mt-2 text-[14.5px] text-[#1D3557]">
            You can go to the Navigation pane and right click and select new slide to add a slide
            wherever you want.
          </p>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#FDBA74] bg-[#FFF7ED] p-4 shadow-sm">
          <span className="inline-block rounded-full bg-[#C2410C] px-3 py-0.5 font-display text-xs font-extrabold text-white">
            BrightPath Practice Time
          </span>
          <p className="mt-2 text-[14px] text-[#7C2D12]">
            Kiara has made a presentation called &lsquo;Penguins&rsquo;. Now, she wants to insert
            one more slide to write 3-4 sentences on penguins. Help her.
          </p>
          <ol className="mt-1.5 list-decimal space-y-1 pl-5 text-[14px] text-[#2D3748]">
            <li>Click on the FILE tab and then click on Open. The Open dialog box appears.</li>
            <li>Click on the file name &lsquo;Penguins&rsquo;.</li>
            <li>Click on the Open button.</li>
            <li>
              Select the slide from the Slides tab where you want to insert a new slide and press{' '}
              <strong>Ctrl + M</strong> key from the keyboard. A new blank slide is inserted.
            </li>
            <li>Now, start typing the sentences you want to add.</li>
          </ol>
        </section>
      </div>
    );
  }

  if (kind === 'ch6-delete-nav-exit') {
    return (
      <div className="mt-4 space-y-4">
        <section className="rounded-[26px] border-[3px] border-[#67E8F9] bg-[#ECFEFF] p-4 shadow-sm">
          <img
            src="/images/comp6-add-delete.svg"
            alt="Adding a slide with Ctrl+M and deleting a slide"
            className="h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#A5F3FC]"
          />
          <h3 className="mt-3 font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            DELETING A SLIDE
          </h3>
          <ol className="mt-1.5 list-decimal space-y-1 pl-5 text-[14px] text-[#2D3748]">
            <li>Select a slide that you want to delete from the Navigation pane.</li>
            <li>Right-click and select the Delete Slide option. Or, press the Delete key from the keyboard.</li>
          </ol>
          <h3 className="mt-3 font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            NAVIGATE BETWEEN SLIDES
          </h3>
          <p className="mt-1 text-[14px] text-[#2D3748]">
            Navigate between the slides in a presentation means to move from one slide to another.
            1. To move to the next slide, press the <strong>down arrow key</strong>. 2. To move to
            the previous slide, press the <strong>up arrow key</strong>.
          </p>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#93C5FD] bg-[#EFF6FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            EXITING POWERPOINT
          </h3>
          <img
            src="/images/comp6-exit-dialog.svg"
            alt="PowerPoint Save Don't Save Cancel dialog"
            className="mt-3 h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#BFDBFE]"
          />
          <ol className="mt-3 list-decimal space-y-1 pl-5 text-[14px] text-[#2D3748]">
            <li>Click the FILE tab. A new menu appears.</li>
            <li>Click Close in the left pane.</li>
            <li>If the presentation is not saved, a message box will appear (Fig. 6.21)</li>
            <li>Click Save if you want to save the changes.</li>
            <li>Click Don&apos;t Save if you do not wat to save the changes.</li>
            <li>Click Cancel if you want to go back to the presentation.</li>
          </ol>
        </section>
      </div>
    );
  }

  // ch6-flashback
  const flashback = [
    'A presentation is a way of displaying information using pictures, charts, music and speech.',
    'Microsoft PowerPoint is a software used to create presentations.',
    'You can create, save, open and edit a PowerPoint presentation using various tools.',
    'You can add text and pictures to a slide in a presentation.',
    'All PowerPoint presentations are saved with the extension .pptx.',
    'PowerPoint includes nine built-in slide layouts.',
    'You can add and delete slides in a presentation.',
  ];
  return (
    <div className="mt-4 space-y-4">
      <section className="rounded-[26px] border-[3px] border-[#FCD34D] bg-[#FFFBEB] p-4 shadow-sm">
        <span className="inline-block rounded-full bg-[#D97706] px-3 py-0.5 font-display text-xs font-extrabold uppercase tracking-wide text-white">
          Flashback
        </span>
        <img
          src="/images/comp6-flashback.svg"
          alt="Chapter 6 revision chips"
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
          BrightPath Activity Zone · Lab Activity
        </span>
        <div className="mt-3 rounded-2xl bg-white p-3.5 ring-1 ring-[#DDD6FE]">
          <p className="font-bold text-[#4C1D95]">
            A. Zoya has to create a presentation on &lsquo;Pollution&rsquo; having text and
            picture contents, save it and view the slide show. List down the steps for her to
            follow.
          </p>
          <ul className="mt-2 space-y-1 text-[13.5px] leading-[1.6] text-[#2D3748]">
            <li><strong>Step 1.</strong> Click Start → All Programs → Microsoft Office 2013 → PowerPoint 2013.</li>
            <li><strong>Step 2.</strong> The start screen appears. Click on Blank Presentation.</li>
            <li><strong>Step 3.</strong> A new presentation appears with the Title Slide in the Slide pane.</li>
            <li><strong>Step 4.</strong> Create the slide as shown in Figure A.</li>
            <li><strong>Step 5.</strong> To add text, click inside the text box and type.</li>
            <li>
              <strong>Step 6.</strong> To insert a picture:
              <ul className="mt-0.5 list-[lower-alpha] pl-5">
                <li>Click on the Picture button in the Images group of the Insert tab.</li>
                <li>Select a picture from a folder where you might have saved this photo.</li>
                <li>Click on the Insert button.</li>
                <li>Adjust the size and position of the picture as required.</li>
              </ul>
            </li>
            <li><strong>Step 7.</strong> Remove the extra text box by selecting it. Right-click and Delete.</li>
            <li>
              <strong>Step 8.</strong> To insert a new slide:
              <ul className="mt-0.5 list-[lower-alpha] pl-5">
                <li>Click the HOME tab. Click the New Slide drop-down menu in the Slides group.</li>
                <li>Select the desired layout.</li>
              </ul>
            </li>
            <li><strong>Step 9.</strong> Create and add other slides as required.</li>
            <li>
              <strong>Step 10.</strong> To save the presentation:
              <ul className="mt-0.5 list-[lower-alpha] pl-5">
                <li>Click on the FILE tab. Click Save as.</li>
                <li>Select Computer and click Browse.</li>
                <li>Save as dialog box will appear. Select desired drive and folder.</li>
                <li>Type &lsquo;Pollution&rsquo; in the File name box at the bottom. Click Save.</li>
              </ul>
            </li>
            <li><strong>Step 11.</strong> Press the F5 key to start the slide show.</li>
          </ul>
        </div>

        <div className="mt-3 rounded-2xl bg-white p-3.5 ring-1 ring-[#DDD6FE]">
          <p className="font-bold text-[#4C1D95]">
            B. Create a PowerPoint Presentation on the topic &lsquo;The Four Seasons&rsquo; and
            then save it.
          </p>
          <ul className="mt-2 space-y-1 text-[13.5px] leading-[1.6] text-[#2D3748]">
            <li><strong>Slide 1</strong> contains the names of the four seasons&mdash;Winters, Spring, Summer and Autumn.</li>
            <li><strong>Slide 2</strong> contains information on the Winter season.</li>
            <li><strong>Slide 3</strong> contains information on the Spring season.</li>
            <li><strong>Slide 4</strong> contains information on the Summer season.</li>
            <li><strong>Slide 5</strong> contains information on the Autumn season.</li>
          </ul>
        </div>
      </section>

      <div className="grid gap-3 sm:grid-cols-2">
        <section className="rounded-[24px] border-2 border-[#C4B5FD] bg-[#F5F3FF] p-4 shadow-sm">
          <span className="inline-block rounded-full bg-[#6D28D9] px-3 py-0.5 font-display text-xs font-extrabold text-white">
            Group Discussion
          </span>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-[13.5px] leading-[1.6] text-[#3B0764]">
            <li>Introduce yourself in the first slide. Write your name, your birthday and one interesting thing about yourself.</li>
            <li>In the second slide, list some things that you like. For example, you can list your favourite movie, food items and games.</li>
            <li>In the third slide, list some things that you dislike.</li>
            <li>In the last slide, write about your hobbies</li>
          </ul>
        </section>
        <section className="rounded-[24px] border-2 border-[#93C5FD] bg-[#EFF6FF] p-4 shadow-sm">
          <span className="inline-block rounded-full bg-[#1E6DA8] px-3 py-0.5 font-display text-xs font-extrabold text-white">
            Teacher&apos;s Notes
          </span>
          <p className="mt-2 text-[14px] leading-[1.6] text-[#1E3A8A]">
            Explain to the students the importance of creating presentations and situations in
            which they are used.
          </p>
        </section>
      </div>
    </div>
  );
}
