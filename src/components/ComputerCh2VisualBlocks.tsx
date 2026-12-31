import {
  Accessibility,
  AppWindow,
  Clock,
  Globe,
  Monitor,
  Palette,
  Printer,
  ShieldCheck,
  Trash2,
  Users,
} from 'lucide-react';
import type { VisualBlockKey } from '../types/domain';

interface ComputerCh2VisualBlockProps {
  kind: VisualBlockKey;
  activeSegmentId?: string | null;
  registerSectionRef?: (id: string, el: HTMLElement | null) => void;
}

export function isCh2VisualBlock(kind: VisualBlockKey): boolean {
  return kind.startsWith('ch2-');
}

export function ComputerCh2VisualBlock({
  kind,
  activeSegmentId,
  registerSectionRef,
}: ComputerCh2VisualBlockProps) {
  const hl = (...ids: string[]) => (activeSegmentId && ids.includes(activeSegmentId) ? 'bp-reading-active' : '');
  const refFn = (id: string) => (el: HTMLElement | null) => registerSectionRef?.(id, el);
  const multiRef = (...ids: string[]) => (el: HTMLElement | null) => ids.forEach((id) => registerSectionRef?.(id, el));
  if (kind === 'ch2-os-cui-gui') {
    return (
      <div className="mt-4 space-y-4">
        {/* Operating System intro (exact p. 20 text) */}
        <section ref={refFn('p-0')} className={`rounded-[26px] border-[3px] border-[#C7D2FE] bg-gradient-to-br from-[#F2F0FF] via-white to-[#EEF7FF] p-4 shadow-sm ${hl('p-0')}`}>
          <span className="inline-block rounded-full bg-[#5D3FE0] px-3 py-0.5 font-display text-xs font-extrabold uppercase tracking-wide text-white">
            Operating System
          </span>
          <p className="mt-2 text-[15px] leading-[1.7] text-[#2D3748]">
            You have already learnt that an{' '}
            <strong className="rounded bg-[#E7E1FF] px-1.5 py-0.5 text-[#4D34C7]">
              operating system
            </strong>{' '}
            is the interface between a user and a computer. It manages and controls the working of
            different parts of a computer. The two types of operating systems are{' '}
            <strong className="rounded bg-[#E2E8F0] px-1.5 py-0.5 text-[#1E293B]">
              Character User Interface (CUI)
            </strong>{' '}
            and{' '}
            <strong className="rounded bg-[#DCEEFF] px-1.5 py-0.5 text-[#13528A]">
              Graphical User Interface (GUI)
            </strong>
            .
          </p>
        </section>

        {/* CUI vs GUI paired cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <section ref={refFn('p-1')} className={`rounded-[26px] border-[3px] border-[#475569] bg-[#F4F6FA] p-4 shadow-sm ${hl('p-1')}`}>
            <img
              src="/images/comp2-cui.svg"
              alt="Command line interface with blinking cursor"
              className="h-auto w-full rounded-2xl bg-[#1E2433] shadow-sm"
            />
            <div className="mt-3 flex items-center gap-2">
              <span className="rounded-full bg-[#1E293B] px-3 py-0.5 font-display text-xs font-extrabold text-white">
                CUI
              </span>
              <h3 className="font-display text-sm font-extrabold text-[#1E293B]">
                Character User Interface
              </h3>
            </div>
            <p className="mt-2 text-[14.5px] leading-[1.65] text-[#2D3748]">
              <strong>DOS</strong> (for Windows) and the <strong>Bash shell</strong> (for Linux and
              iOS) are examples of CUI. Here, the instructions are given to the computer by typing
              text commands. You cannot do anything on a CUI if you do not know the commands.
            </p>
          </section>

          <section ref={refFn('p-2')} className={`rounded-[26px] border-[3px] border-[#60A5FA] bg-[#EFF7FF] p-4 shadow-sm ${hl('p-2')}`}>
            <img
              src="/images/comp2-gui.svg"
              alt="Graphical user interface with icons, window, and moving mouse pointer"
              className="h-auto w-full rounded-2xl shadow-sm"
            />
            <div className="mt-3 flex items-center gap-2">
              <span className="rounded-full bg-[#2563EB] px-3 py-0.5 font-display text-xs font-extrabold text-white">
                GUI
              </span>
              <h3 className="font-display text-sm font-extrabold text-[#134B8A]">
                Graphical User Interface
              </h3>
            </div>
            <p className="mt-2 text-[14.5px] leading-[1.65] text-[#2D3748]">
              <strong>Microsoft Windows</strong> and <strong>Mac OS</strong> are examples of GUI.
              Unlike CUI, you do not need to remember all the commands in GUI. Here, the
              instructions are given to the computer with a keyboard and a mouse. Icons, buttons,
              windows and menus are used in place of text commands.
            </p>
          </section>
        </div>

        <section ref={refFn('p-3')} className={`rounded-[22px] border-2 border-[#BFE8CD] bg-[#F2FBF5] px-4 py-3 ${hl('p-3')}`}>
          <p className="text-[14.5px] leading-[1.65] text-[#1E3B2B]">
            You will learn how to use the various icons, buttons and menus of a Windows desktop.
            You will also learn how to customize the Windows operating system and its various
            components.
          </p>
        </section>
      </div>
    );
  }

  if (kind === 'ch2-desktop-icons') {
    const taskbarParts = [
      { label: 'Start button', bg: '#E0F2FE', color: '#0C4A6E' },
      { label: 'Quick Launch Bar', bg: '#FEF3C7', color: '#92400E' },
      { label: 'Notification Area', bg: '#EDE9FE', color: '#5B21B6' },
      { label: 'Clock', bg: '#DCFCE7', color: '#14532D' },
      { label: 'Show desktop button', bg: '#FFE4E6', color: '#881337' },
    ];

    return (
      <div className="mt-4 space-y-4">
        {/* Desktop */}
        <section ref={refFn('p-0')} className={`rounded-[26px] border-[3px] border-[#93C5FD] bg-gradient-to-b from-[#EFF6FF] to-white p-4 shadow-sm ${hl('p-0')}`}>
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            WINDOWS DESKTOP AND ITS COMPONENTS
          </h3>
          <p className="mt-1.5 text-[15px] leading-[1.7] text-[#2D3748]">
            The{' '}
            <strong className="rounded bg-[#DCEEFF] px-1.5 py-0.5 text-[#13528A]">desktop</strong>{' '}
            is the first window that appears when a Windows-based computer is switched on. The
            desktop displays a background image. There are also some icons and a taskbar at the
            bottom.
          </p>
          <img
            src="/images/comp2-desktop.svg"
            alt="Windows desktop with icons and taskbar"
            className="mt-3.5 h-auto w-full rounded-2xl shadow-md"
          />
        </section>

        {/* Icons */}
        <section ref={refFn('p-1')} className={`rounded-[26px] border-2 border-[#BFE8CD] bg-[#F2FBF5] p-4 shadow-sm ${hl('p-1')}`}>
          <h3 className="font-display text-sm font-extrabold text-[#1E7A45]">Icons</h3>
          <p className="mt-1.5 text-[14.5px] leading-[1.65] text-[#2D3748]">
            The small pictures on the desktop are called{' '}
            <strong className="rounded bg-[#D7F5E2] px-1.5 py-0.5 text-[#125429]">icons</strong>.
            An icon represents a file, folder or software. For example, <strong>Computer</strong>{' '}
            and <strong>Recycle Bin</strong> are two desktop icons.
          </p>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <div className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-xs ring-2 ring-[#B3DCF8]">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#2563EB] text-white">
                <Monitor className="h-6 w-6" />
              </div>
              <span className="font-display text-sm font-extrabold text-[#134B8A]">Computer</span>
            </div>
            <div className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-xs ring-2 ring-[#94DCAA]">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#249456] text-white">
                <Trash2 className="h-6 w-6" />
              </div>
              <span className="font-display text-sm font-extrabold text-[#125429]">
                Recycle Bin
              </span>
            </div>
          </div>
        </section>

        {/* Taskbar */}
        <section ref={refFn('p-2')} className={`rounded-[26px] border-2 border-[#DDD1FF] bg-white p-4 shadow-sm ${hl('p-2')}`}>
          <h3 className="font-display text-sm font-extrabold text-[#5D3FE0]">Taskbar</h3>
          <p className="mt-1.5 text-[14.5px] leading-[1.65] text-[#2D3748]">
            The long bar displayed at the bottom of the desktop is called the{' '}
            <strong className="rounded bg-[#EDE8FF] px-1.5 py-0.5 text-[#4D34C7]">taskbar</strong>.
            The taskbar shows the icons of the programs that are open. It also contains Start
            button, Quick Launch Bar, Notification Area, Clock and Show desktop button.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {taskbarParts.map((part) => (
              <span
                key={part.label}
                style={{ backgroundColor: part.bg, color: part.color }}
                className="rounded-full px-3 py-1 font-display text-xs font-extrabold shadow-xs"
              >
                {part.label}
              </span>
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (kind === 'ch2-taskbar-parts') {
    const items = [
      {
        title: 'Start button',
        img: '/images/comp2-startmenu.svg',
        alt: 'Start button and Start Menu',
        bg: '#EDF5FF',
        ring: '#93C5FD',
        color: '#134B8A',
        text: 'The Start button is located at the bottom-left corner of the taskbar. On clicking the Start button, the Start Menu will appear. The Start Menu shows the various software and programs installed on the computer.',
      },
      {
        title: 'Quick launch bar',
        img: '/images/comp2-quicklaunch.svg',
        alt: 'Quick launch bar showing open window preview',
        bg: '#EFFBF4',
        ring: '#94DCAA',
        color: '#125429',
        text: 'Just next to the Start button on the taskbar, there is a Quick Launch bar. It contains the icons of programs that are frequently used. Click on any program icon to quickly open it. If you hold the mouse over one of the icons, a small window pop-up shows the preview of any open windows.',
      },
      {
        title: 'Notification Area',
        img: '/images/comp2-notif.svg',
        alt: 'Notification area white up arrow and hidden icons pop-up',
        bg: '#F4F0FF',
        ring: '#C4B5FD',
        color: '#4D34C7',
        text: 'The Notification Area shows the icons of the applications or devices that are running in the background. Click on the show hidden icons option to see more icons in a pop-up rectangular area.',
      },
    ];

    return (
      <div className="mt-4 space-y-4">
        {items.map((item, idx) => (
          <section
            key={item.title}
            ref={refFn(`p-${idx}`)}
            style={{ backgroundColor: item.bg, borderColor: item.ring }}
            className={`flex flex-col gap-3.5 rounded-[26px] border-2 p-4 shadow-sm sm:flex-row sm:items-center ${hl(`p-${idx}`)}`}
          >
            <img
              src={item.img}
              alt={item.alt}
              className="h-32 w-full shrink-0 rounded-2xl bg-white object-contain p-1 shadow-xs sm:h-28 sm:w-44"
            />
            <div className="min-w-0 flex-1">
              <h3
                style={{ color: item.color }}
                className="font-display text-base font-extrabold"
              >
                {item.title}
              </h3>
              <p className="mt-1.5 text-[14.5px] leading-[1.65] text-[#2D3748]">{item.text}</p>
            </div>
          </section>
        ))}
      </div>
    );
  }

  if (kind === 'ch2-volume-clock') {
    const dateSteps = [
      'Click on the clock present on the taskbar.',
      'A new expanded window appears that shows a calendar and a clock.',
      'Click on the Change date and time settings... option at the bottom. The Date and Time dialog box appears.',
      'In the Date and Time tab, click on the Change date and time... button. The Date and Time Settings dialog box appears.',
      'Use the arrows under Date, to get the required month. Then, click on the required date.',
      'Use up and down arrows below the clock, to change the time.',
      'Click on OK.',
    ];

    return (
      <div className="mt-4 space-y-4">
        {/* Speaker Volume */}
        <section ref={refFn('p-0')} className={`rounded-[26px] border-[3px] border-[#93C5FD] bg-[#F2F8FF] p-4 shadow-sm ${hl('p-0')}`}>
          <h3 className="font-display text-sm font-extrabold text-[#134B8A]">
            Setting the speaker volume
          </h3>
          <img
            src="/images/comp2-volume.svg"
            alt="Animated speaker volume slider moving up and down beside muted speaker with red cross"
            className="mt-3 h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#D4EAFF]"
          />
          <p className="mt-3 text-[14.5px] leading-[1.65] text-[#2D3748]">
            A speaker icon, present in the notification area, is used for setting the volume of the
            computer speakers. Click the speaker icon in the notification area. A slider appears.
            Click and hold the mouse on the slider and move it up to increase the volume. Moving
            the slider down will decrease the volume. If a red cross appears over the icon and the
            slider appears grey, it means the speaker is{' '}
            <strong className="rounded bg-[#FFE4E6] px-1.5 py-0.5 text-[#9F1239]">muted</strong>{' '}
            and you cannot hear any sound.
          </p>
          <p className="mt-2 text-[14.5px] leading-[1.65] text-[#2D3748]">
            You can click on the speaker icon to mute or unmute the sound.
          </p>
        </section>

        {/* Clock */}
        <section ref={refFn('p-1')} className={`rounded-[26px] border-[3px] border-[#C4B5FD] bg-[#F7F4FF] p-4 shadow-sm ${hl('p-1')}`}>
          <h3 className="font-display text-sm font-extrabold text-[#5D3FE0]">Clock</h3>
          <img
            src="/images/comp2-clock.svg"
            alt="Animated calendar and ticking analog clock"
            className="mt-3 h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#E4DCFF]"
          />
          <p className="mt-3 text-[14.5px] leading-[1.65] text-[#2D3748]">
            A computer displays the date and time using the Clock. It appears on the bottom-right
            corner of the desktop on the taskbar.
          </p>
          <p className="mt-2 text-[14.5px] leading-[1.65] text-[#2D3748]">
            This clock keeps track of the date and time even when the computer is switched off. The
            Windows operating system uses this date and time to identify when a file is created and
            saved.
          </p>
        </section>

        {/* Setting the Date and Time (exact 7 steps) */}
        <section ref={refFn('p-2')} className={`rounded-[26px] border-2 border-[#BFE8CD] bg-[#F2FBF5] p-4 shadow-sm ${hl('p-2')}`}>
          <h3 className="font-display text-sm font-extrabold text-[#1E7A45]">
            Setting the Date and Time
          </h3>
          <p className="mt-1 text-[14.5px] text-[#2D3748]">
            You can set the date or time or both by using the following steps.
          </p>
          <ol className="mt-3 space-y-2 text-[14.5px] leading-[1.6] text-[#2D3748]">
            {dateSteps.map((step, i) => (
              <li key={step} className="flex items-start gap-2.5">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#249456] font-display text-[11px] font-extrabold text-white">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          <p className="mt-3 rounded-xl bg-white/80 px-3 py-2 text-[14px] font-semibold text-[#125429]">
            The corrected date and time will be displayed in the clock.
          </p>
        </section>
      </div>
    );
  }

  if (kind === 'ch2-show-jump-practice') {
    const practiceSteps = [
      'Click on the clock in the bottom-right corner where you see the date and time on the taskbar.',
      'Now, click on the “Change date and time settings . . .” at the bottom of the window that opens.',
      'Select the Change date and time button and then click on Set the Date and Time.',
      'Select the month and day from the calendar. Then, set the time using the up and down arrows below the clock.',
      'Click on OK.',
    ];

    return (
      <div className="mt-4 space-y-4">
        {/* Show Desktop button */}
        <section ref={refFn('p-0')} className={`rounded-[24px] border-2 border-[#93C5FD] bg-[#EFF7FF] p-4 shadow-sm ${hl('p-0')}`}>
          <h3 className="font-display text-sm font-extrabold text-[#134B8A]">
            Show Desktop button
          </h3>
          <p className="mt-1.5 text-[14.5px] leading-[1.65] text-[#2D3748]">
            This button is located on the extreme right of the notification area. When you click on
            this button, all the open windows will minimize and you can view the desktop screen.
          </p>
        </section>

        {/* Jump Lists */}
        <section ref={refFn('p-1')} className={`flex flex-col gap-3.5 rounded-[26px] border-[3px] border-[#C4B5FD] bg-[#F7F4FF] p-4 shadow-sm sm:flex-row sm:items-center ${hl('p-1')}`}>
          <img
            src="/images/comp2-jumplist.svg"
            alt="Animated Jump List pop-up above taskbar icon"
            className="h-32 w-full shrink-0 rounded-2xl bg-white object-contain p-1 shadow-xs sm:h-28 sm:w-48"
          />
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-base font-extrabold text-[#5D3FE0]">Jump Lists</h3>
            <p className="mt-1.5 text-[14.5px] leading-[1.65] text-[#2D3748]">
              Jump List is a pop-up list of tasks or recently opened documents that appear when you
              right-click on any of the program icons present on the taskbar.
            </p>
            <p className="mt-1.5 inline-block rounded-full bg-[#6F52F5] px-3 py-0.5 text-xs font-extrabold text-white">
              This feature was first introduced in Windows 7.
            </p>
          </div>
        </section>

        {/* BrightPath Practice Time (renamed from publisher mascot Ava) */}
        <section ref={refFn('p-2')} className={`rounded-[26px] border-[3px] border-[#FBBF24] bg-gradient-to-br from-[#FFFBEB] to-[#FFF3D1] p-4 shadow-sm ${hl('p-2')}`}>
          <span className="inline-block rounded-full bg-[#D97706] px-3 py-0.5 font-display text-xs font-extrabold text-white">
            BrightPath Practice Time
          </span>
          <p className="mt-2 text-[14.5px] font-semibold leading-[1.6] text-[#451A03]">
            Shriya is happy as her parents have bought her a new laptop. But, she doesn&apos;t know
            how to set the date and time. Help her out.
          </p>
          <p className="mt-2 font-display text-xs font-extrabold uppercase tracking-wide text-[#92400E]">
            Steps:
          </p>
          <ol className="mt-2 space-y-1.5 text-[14.5px] leading-[1.6] text-[#2D3748]">
            {practiceSteps.map((step, i) => (
              <li key={step} className="flex items-start gap-2.5">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#D97706] font-display text-[11px] font-extrabold text-white">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>
      </div>
    );
  }

  if (kind === 'ch2-control-panel') {
    const categories = [
      {
        name: 'System and Security',
        use: 'It is used to set the overall operations and security of Windows 7.',
        Icon: ShieldCheck,
        bg: '#EEF4FF',
        ring: '#93C5FD',
        color: '#1E40AF',
      },
      {
        name: 'Network and Internet',
        use: 'It is used to set the interaction between the various computers connected to your computer.',
        Icon: Globe,
        bg: '#E8F9F5',
        ring: '#86EFAC',
        color: '#0F766E',
      },
      {
        name: 'Hardware and Sound',
        use: 'It is used to adjust the settings of all hardware devices attached to your computer such as keyboard, printer and mouse. It is also used to control the sound settings of the computer.',
        Icon: Printer,
        bg: '#FFF4E8',
        ring: '#FDBA74',
        color: '#C2410C',
      },
      {
        name: 'Programs',
        use: 'It is used to install or uninstall programs on the computer.',
        Icon: AppWindow,
        bg: '#F3EEFF',
        ring: '#C4B5FD',
        color: '#5B21B6',
      },
      {
        name: 'User Accounts',
        use: 'It is used to manage various users and store their preferred settings.',
        Icon: Users,
        bg: '#FFF0F5',
        ring: '#F9A8D4',
        color: '#BE185D',
      },
      {
        name: 'Appearance',
        use: 'It is used to adjust the visual effects of your computer such as how the Start menu or desktop should look like.',
        Icon: Palette,
        bg: '#FEF9C3',
        ring: '#FDE047',
        color: '#854D0E',
      },
      {
        name: 'Clock, Language, and Region',
        use: 'It is used to change the date, time and language settings of your computer, and also to change the region where the computer is being used.',
        Icon: Clock,
        bg: '#E0F2FE',
        ring: '#7DD3FC',
        color: '#075985',
      },
      {
        name: 'Ease of Access',
        use: 'It is used by differently-abled users. Some of the inbuilt features are text-to-speech and user input options.',
        Icon: Accessibility,
        bg: '#ECFDF5',
        ring: '#6EE7B7',
        color: '#065F46',
      },
    ];

    return (
      <div className="mt-4 space-y-4">
        <section ref={multiRef('p-0', 'p-1')} className={`rounded-[26px] border-[3px] border-[#C4B5FD] bg-gradient-to-br from-[#F5F2FF] via-white to-[#EEF6FF] p-4 shadow-sm ${hl('p-0', 'p-1')}`}>
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            CUSTOMIZING WINDOWS AND TASKBARS
          </h3>
          <p className="mt-1.5 text-[14.5px] leading-[1.65] text-[#2D3748]">
            Customizing Windows means to change its existing appearance and behaviour. This can be
            done using the Control Panel.
          </p>
          <p className="mt-2 text-[14.5px] leading-[1.65] text-[#2D3748]">
            The Control Panel is an important part of Windows. It helps to make changes to various
            settings of the computer system. You can add or remove hardware or software, change the
            desktop wallpaper and screen saver, set the date and time and so on.
          </p>
          <p className="mt-3 font-display text-xs font-extrabold text-[#5D3FE0]">
            To customize Windows using the Control Panel, follow these steps:
          </p>
          <ol className="mt-2 space-y-1.5 text-[14.5px] leading-[1.6] text-[#2D3748]">
            <li className="flex items-start gap-2">
              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#6F52F5] font-display text-[11px] font-extrabold text-white">
                1
              </span>
              <span>Click on the Start button.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#6F52F5] font-display text-[11px] font-extrabold text-white">
                2
              </span>
              <span>
                Click on Control Panel to open the Control Panel dialog box. The Control Panel
                dialog box opens. By default, the Control Panel is displayed in{' '}
                <strong className="rounded bg-[#EDE8FF] px-1.5 py-0.5 text-[#4D34C7]">
                  Category view
                </strong>
                . It has <strong>eight categories</strong>, as shown in Table 2.1.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#6F52F5] font-display text-[11px] font-extrabold text-white">
                3
              </span>
              <span>Click on the category&apos;s name to open its sub-categories and change the settings.</span>
            </li>
          </ol>
        </section>

        {/* Table 2.1 — All 8 categories as crisp colorful cards */}
        <section ref={refFn('p-2')} className={`space-y-3 ${hl('p-2')}`}>
          <h3 className="text-center font-display text-sm font-extrabold text-[#1F2242]">
            Table 2.1 Categories of the Control Panel
          </h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {categories.map(({ name, use, Icon, bg, ring, color }, idx) => (
              <div
                key={name}
                ref={refFn(`p-${idx + 3}`)}
                style={{ backgroundColor: bg, borderColor: ring }}
                className={`flex items-start gap-3 rounded-[22px] border-2 p-3.5 shadow-xs ${hl(`p-${idx + 3}`)}`}
              >
                <div
                  style={{ backgroundColor: color }}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white shadow-xs"
                >
                  <Icon className="h-6 w-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <p style={{ color }} className="font-display text-sm font-extrabold leading-tight">
                    {name}
                  </p>
                  <p className="mt-1 text-[13.5px] leading-[1.55] text-[#2D3748]">{use}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (kind === 'ch2-shortcut-shortcuts') {
    const shortcuts = [
      { keys: 'Shift + F10', desc: 'Use it to display the shortcut menu for the selected item', bg: '#EDE8FF', color: '#5B21B6' },
      { keys: 'Ctrl + Esc', desc: 'Use it to open the Start menu', bg: '#E0F2FE', color: '#075985' },
      { keys: 'Ctrl + Mouse scroll wheel', desc: 'Use it to change the size of icons on the desktop', bg: '#DCFCE7', color: '#14532D' },
      { keys: 'Alt + Windows logo key + number', desc: 'Use it to open the jump list for the program pinned to the taskbar in the position indicated by the number.', bg: '#FFF4E8', color: '#9A3412' },
      { keys: 'Windows logo key + Plus Sign (+) or Minus Sign (−)', desc: 'Use it to zoom in or out', bg: '#FFE4E6', color: '#9F1239' },
      { keys: 'Alt + Spacebar', desc: 'Use it to open the shortcut menu for the active window', bg: '#FEF9C3', color: '#854D0E' },
    ];

    return (
      <div className="mt-4 space-y-4">
        {/* Shortcut Menu */}
        <section ref={refFn('p-0')} className={`flex flex-col gap-3.5 rounded-[26px] border-[3px] border-[#93C5FD] bg-[#F2F7FF] p-4 shadow-sm sm:flex-row sm:items-center ${hl('p-0')}`}>
          <img
            src="/images/comp2-shortcutmenu.svg"
            alt="Right-click mouse opening shortcut menu"
            className="h-32 w-full shrink-0 rounded-2xl bg-white object-contain p-1 shadow-xs sm:h-32 sm:w-44"
          />
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
              SHORTCUT MENU
            </h3>
            <p className="mt-1.5 text-[14.5px] leading-[1.65] text-[#2D3748]">
              The shortcut menu is a list of options that appears when you right-click on the
              desktop or file or on a folder. It is also known as context menu or pop-up menu. The
              shortcut menu provides basic commands such as Cut, Copy, Paste, Open and so on.
            </p>
          </div>
        </section>

        {/* Keyboard Shortcuts */}
        <section ref={multiRef('p-1', 'p-2')} className={`rounded-[26px] border-[3px] border-[#C4B5FD] bg-white p-4 shadow-sm ${hl('p-1', 'p-2')}`}>
          <h3 className="font-display text-sm font-extrabold text-[#5D3FE0]">Keyboard Shortcuts</h3>
          <img
            src="/images/comp2-keyboard.svg"
            alt="Animated keyboard highlighting Ctrl+Esc, Shift+F10, and Alt+Spacebar shortcuts"
            className="mt-3 h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#E2DCFF]"
          />
          <p className="mt-3 text-[14.5px] leading-[1.65] text-[#2D3748]">
            You can open, close and navigate the Start Menu, desktop menus, dialog boxes and web
            pages using keyboard shortcuts. A keyboard shortcut is a combination of keys pressed
            from the keyboard to perform a task. Keyboard shortcuts make it easier for you to
            interact with the computer without using the mouse.
          </p>
          <p className="mt-3 font-display text-xs font-extrabold text-[#2E7D4F]">
            Some popular keyboard shortcuts are:
          </p>
          <div className="mt-2.5 space-y-2.5">
            {shortcuts.map((s, idx) => (
              <div
                key={s.keys}
                ref={refFn(`p-${idx + 3}`)}
                style={{ backgroundColor: s.bg }}
                className={`flex flex-col gap-1.5 rounded-2xl p-3 sm:flex-row sm:items-center sm:gap-3 ${hl(`p-${idx + 3}`)}`}
              >
                <span
                  style={{ backgroundColor: s.color }}
                  className="inline-block w-fit rounded-xl px-3 py-1 font-mono text-xs font-extrabold text-white shadow-xs"
                >
                  {s.keys}
                </span>
                <p className="text-[14px] leading-[1.55] text-[#2D3748]">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  // ch2-flashback-lab
  const flashbackBullets = [
    'The two types of operating systems are Character User Interface (CUI) and Graphical User Interface (GUI).',
    'In a GUI operating system, instructions are given to the computer using a keyboard and a mouse.',
    'The Start Menu displays the different software and programs installed on the computer.',
    'Jump List is a pop-up list of tasks or recently opened documents which appears when you right-click on any of the program icon present on the taskbar.',
    'The Control Panel is used to make changes to various settings of the computer system.',
    'There are eight categories in the Control Panel.',
    'The shortcut menu appears on right-clicking the desktop or a file or a folder in Windows.',
  ];

  const labASteps = [
    'Open the Control Panel of your system.',
    'Click on System and Security option and then click on the System option from the list.',
    'Note down the required details.',
  ];

  const labBSteps = [
    'Click on the clock on the bottom-right corner of your desktop.',
    'Click on the “Change date and time settings...” option. The Date and Time dialog box appears.',
    'In the Date and Time tab, click on the Change time zone... button.',
    'In the Time Zone Settings dialog box, select the time zone from the drop-down list.',
    'Click on OK.',
  ];

  return (
    <div className="mt-4 space-y-4">
      {/* Flashback */}
      <section ref={refFn('p-0')} className={`rounded-[24px] border-2 border-[#C4B5FD] bg-[#F7F4FF] p-4 shadow-sm ${hl('p-0')}`}>
        <h3 className="font-display text-sm font-extrabold text-[#5D3FE0]">Flashback</h3>
        <img
          src="/images/comp2-flashback.svg?v=2"
          alt="Animated recap of CUI/GUI, Start Menu, Jump List, Control Panel 8 categories, and Shortcut Menu"
          className="mt-3 h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#E2DCFF]"
        />
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[14.5px] leading-[1.6] text-[#2D3748]">
          {flashbackBullets.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      {/* Lab Activity A */}
      <section ref={refFn('p-1')} className={`rounded-[24px] border-2 border-[#93C5FD] bg-[#F0F8FF] p-4 shadow-sm ${hl('p-1')}`}>
        <p className="font-display text-[11px] font-extrabold uppercase tracking-wide text-[#2563EB]">
          Lab Activity
        </p>
        <h3 className="font-display text-sm font-extrabold text-[#134B8A]">
          Use the Control Panel to find out the following information about your system: Windows
          edition, Processor and Installed memory (RAM)
        </h3>
        <img
          src="/images/comp2-systeminfo.svg?v=2"
          alt="Animated monitor showing Start button, Control Panel, System and Security, System, and Windows edition, Processor, Installed memory (RAM)"
          className="mt-3 h-auto w-full rounded-2xl bg-white shadow-sm ring-1 ring-[#D4EAFF]"
        />
        <ol className="mt-3 space-y-1.5 text-[14.5px] leading-[1.6] text-[#2D3748]">
          {labASteps.map((step, i) => (
            <li key={step} className="flex items-start gap-2.5">
              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2563EB] font-display text-[11px] font-extrabold text-white">
                {i + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Lab Activity B */}
      <section ref={refFn('p-2')} className={`rounded-[24px] border-2 border-[#86EFAC] bg-[#EFFCF4] p-4 shadow-sm ${hl('p-2')}`}>
        <h3 className="font-display text-sm font-extrabold text-[#1E7A45]">
          Changing the time zone
        </h3>
        <p className="mt-1 text-[14.5px] font-semibold text-[#125429]">
          Follow these steps to change the time zone of your computer.
        </p>
        <img
          src="/images/comp2-timezone.svg?v=2"
          alt="Animated monitor showing mouse clicking bottom-right Clock, Change date and time settings, Change time zone, UTC+05:30 drop-down, and OK"
          className="mt-3 h-auto w-full rounded-2xl bg-white shadow-sm ring-1 ring-[#C9F0DA]"
        />
        <ol className="mt-3 space-y-1.5 text-[14.5px] leading-[1.6] text-[#2D3748]">
          {labBSteps.map((step, i) => (
            <li key={step} className="flex items-start gap-2.5">
              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#249456] font-display text-[11px] font-extrabold text-white">
                {i + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
