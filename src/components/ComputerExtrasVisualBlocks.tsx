import type { VisualBlockKey } from '../types/domain';

interface ComputerExtrasVisualBlockProps {
  kind: VisualBlockKey;
}

export function isExtraVisualBlock(kind: VisualBlockKey): boolean {
  return kind.startsWith('extra-');
}

export function ComputerExtrasVisualBlock({ kind }: ComputerExtrasVisualBlockProps) {
  if (kind === 'extra-win10-basics') {
    return (
      <div className="mt-4 space-y-4">
        <section className="rounded-[26px] border-[3px] border-[#93C5FD] bg-[#EFF6FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            WINDOWS 10 DESKTOP AND ITS COMPONENTS
          </h3>
          <p className="mt-2 text-[15px] leading-[1.7] text-[#2D3748]">
            When a computer is switched on, the Windows OS gets automatically loaded into the
            computer memory. Desktop is the first window that appears after switching on. The
            desktop contains small pictures with names like{' '}
            <strong>This PC, Network, Recycle Bin</strong> and so on. These are called{' '}
            <strong>icons</strong>.
          </p>
          <p className="mt-2 text-[14.5px] leading-[1.65] text-[#2D3748]">
            All the work that you do on computer is stored in forms of files. Many times files may
            be stored together in a folder. A folder is used for organizing and storing files.
            Desktop icons represent different programs files and so on. You can double click on any
            icon to open it.
          </p>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#86EFAC] bg-[#F0FDF4] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            FILE EXPLORER
          </h3>
          <p className="mt-2 text-[15px] leading-[1.7] text-[#2D3748]">
            Windows Explorer from Windows 7 has a new name in Windows 10. It is called{' '}
            <strong className="rounded bg-[#DCFCE7] px-1.5 py-0.5 text-[#14532D]">
              File Explorer
            </strong>
            . Two ways to open it: select the <strong>Start</strong> button and find it on the
            Start menu, OR select the folder icon on the taskbar (Fig. 2).
          </p>
          <ul className="mt-2.5 space-y-1.5 text-[14px] text-[#2D3748]">
            <li className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#BBF7D0]">
              <strong>Left pane (Navigation Pane):</strong> Gives you access to your libraries of
              documents and pictures, storage devices, frequently used folders and network devices.
            </li>
            <li className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#BBF7D0]">
              <strong>Right pane:</strong> Divided into <strong>Frequent folders</strong> and{' '}
              <strong>Recent files</strong> sections for quick access.
            </li>
          </ul>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#C4B5FD] bg-[#F5F3FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold text-[#5B21B6]">
            Speaker Volume, Date &amp; Time, Show Desktop &amp; Jump List
          </h3>
          <div className="mt-2.5 space-y-2 text-[14px] leading-[1.6] text-[#2D3748]">
            <div className="rounded-xl bg-white p-3 ring-1 ring-[#DDD6FE]">
              <strong>Setting the Speaker Volume:</strong> Click the speaker icon in the
              notification area. Drag the slider right to increase or left to decrease volume. If a
              cross appears on the icon, speakers are muted.
            </div>
            <div className="rounded-xl bg-white p-3 ring-1 ring-[#DDD6FE]">
              <strong>Setting the Date and Time:</strong> 1. Click Control Panel from desktop
              icons. 2. Click Date and Time. 3. Date and Time dialog box appears. 4. Click
              &ldquo;Change date and time…&rdquo;. 5. Change time and click OK.
            </div>
            <div className="rounded-xl bg-white p-3 ring-1 ring-[#DDD6FE]">
              <strong>Show Desktop Button:</strong> Located on the extreme right of the
              notification area. Click it to view the desktop.
            </div>
            <div className="rounded-xl bg-white p-3 ring-1 ring-[#DDD6FE]">
              <strong>Jump List:</strong> A pop-up list of tasks or documents that appear when you
              right-click on any of the program icons present on the taskbar.
            </div>
            <div className="rounded-xl bg-white p-3 ring-1 ring-[#DDD6FE]">
              <strong>Control Panel:</strong> Helps to make changes to various settings of the
              computer system — add/remove hardware or software, change wallpaper/screen saver, set
              date &amp; time.
            </div>
          </div>
          <div className="mt-3 rounded-2xl border-2 border-[#FCD34D] bg-[#FFFBEB] p-3">
            <span className="inline-block rounded-full bg-[#B45309] px-2.5 py-0.5 font-display text-[11px] font-extrabold text-white">
              Info Box
            </span>
            <p className="mt-1.5 text-[14px] text-[#78350F]">
              <strong>Microsoft Edge</strong> replaces venerable Internet Explorer in the new
              Windows. It is based on a brand-new rendering engine that improves performance.
            </p>
          </div>
        </section>
      </div>
    );
  }

  if (kind === 'extra-win10-files') {
    return (
      <div className="mt-4 space-y-4">
        <section className="rounded-[26px] border-[3px] border-[#93C5FD] bg-[#EFF6FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            FILE MANAGEMENT (WINDOWS 10)
          </h3>
          <p className="mt-2 text-[14.5px] leading-[1.65] text-[#2D3748]">
            Vijayan wants to find his project work he did on the medal winners from India at
            Olympics. When you have numerous files of different types, you need to organize them.
            Folders are useful in organizing files. A folder (e.g. <strong>Book Covers</strong>) is
            a place in the memory of a computer. Double-click it to see its contents.
          </p>
          <p className="mt-2 text-[14.5px] text-[#2D3748]">
            Vijayan should put similar files into folders by creating, selecting, copying, moving
            and renaming files and folders. This process is known as{' '}
            <strong>file management</strong>.
          </p>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#86EFAC] bg-[#F0FDF4] p-4 shadow-sm">
          <div className="space-y-2.5 text-[14px] leading-[1.6] text-[#2D3748]">
            <div className="rounded-xl bg-white p-3 ring-1 ring-[#BBF7D0]">
              <strong className="text-[#166534]">Copying a File or Folder:</strong> 1. Right-click
              the file/folder. 2. Click Copy. 3. Open destination folder. 4. Right-click and click
              Paste. (Keeps original in place!)
            </div>
            <div className="rounded-xl bg-white p-3 ring-1 ring-[#BBF7D0]">
              <strong className="text-[#166534]">Moving a File or Folder:</strong> 1. Right-click
              the file/folder. 2. Click Cut. 3. Open destination folder. 4. Right-click and click
              Paste. (Or drag &amp; drop — same in Windows 10!)
            </div>
            <div className="rounded-xl bg-white p-3 ring-1 ring-[#BBF7D0]">
              <strong className="text-[#166534]">Renaming a File or Folder:</strong> Right-click →
              Rename → type new name → Enter. <em>BrightPath Cool Tip:</em> Press{' '}
              <strong>F2</strong>!
            </div>
            <div className="rounded-xl bg-white p-3 ring-1 ring-[#BBF7D0]">
              <strong className="text-[#166534]">Deleting:</strong> Use the <strong>Delete</strong>{' '}
              key, right-click pop-up menu, or the <strong>Organize</strong> menu under the{' '}
              <strong>Home</strong> tab (move, copy, delete and rename).
            </div>
            <div className="rounded-xl bg-white p-3 ring-1 ring-[#BBF7D0]">
              <strong className="text-[#166534]">Restoring from Recycle Bin:</strong> Double-click
              Recycle Bin → select file → click <strong>Restore the selected items</strong> or{' '}
              <strong>Restore all items</strong> (or right-click → Restore). Click{' '}
              <strong>Empty Recycle Bin</strong> to permanently delete all files.
            </div>
          </div>
          <div className="mt-3 rounded-2xl border-2 border-[#FCD34D] bg-[#FFFBEB] p-3">
            <span className="inline-block rounded-full bg-[#B45309] px-2.5 py-0.5 font-display text-[11px] font-extrabold text-white">
              Info Box
            </span>
            <p className="mt-1.5 text-[14px] text-[#78350F]">
              Windows 10 introduces <strong>&lsquo;Cortana&rsquo;</strong> to desktop. It is a
              personal digital assistant, and is implemented as a universal search bar that sits next
              to Start button.
            </p>
          </div>
        </section>
      </div>
    );
  }

  if (kind === 'extra-word2019') {
    return (
      <div className="mt-4 space-y-4">
        <section className="rounded-[26px] border-[3px] border-[#93C5FD] bg-[#EFF6FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            THE WORD 2019 INTERFACE
          </h3>
          <p className="mt-2 text-[14.5px] leading-[1.7] text-[#2D3748]">
            Word is the word processing program of Microsoft Office 2019 suite. The Start screen of
            Word 2019 (also known as <strong>Backstage view</strong>) allows the user to create a
            new document, choose a template, and access recently edited documents. Click on{' '}
            <strong>Blank document</strong> thumbnail to begin.
          </p>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#C4B5FD] bg-[#F5F3FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            COMPONENTS OF WORD 2019
          </h3>
          <ul className="mt-2 space-y-2 text-[14px] leading-[1.6] text-[#2D3748]">
            <li className="rounded-xl bg-white p-3 ring-1 ring-[#DDD6FE]">
              <strong>Title Bar:</strong> Located at the top of Word 2019 window. Displays document
              name. Has <strong>Quick Access Toolbar</strong> on its left and{' '}
              <strong>Ribbon Display Options, Minimize, Maximize, Close</strong> on its right.
            </li>
            <li className="rounded-xl bg-white p-3 ring-1 ring-[#DDD6FE]">
              <strong>Ribbon Display Options:</strong> Hide or show Ribbon — <em>Auto-hide Ribbon</em>
              , <em>Show Tabs</em>, or <em>Show Tabs and Commands</em>.
            </li>
            <li className="rounded-xl bg-white p-3 ring-1 ring-[#DDD6FE]">
              <strong>Ribbon &amp; Tabs:</strong> Different groups of related commands are arranged
              under each tab (e.g., Font group under Home tab).
            </li>
            <li className="rounded-xl bg-white p-3 ring-1 ring-[#DDD6FE]">
              <strong>File Tab:</strong> Located on the upper left corner. Create, open, save,
              print, and share files.
            </li>
          </ul>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#86EFAC] bg-[#F0FDF4] p-4 shadow-sm">
          <div className="space-y-2 text-[14px] leading-[1.6] text-[#2D3748]">
            <div className="rounded-xl bg-white p-3 ring-1 ring-[#BBF7D0]">
              <strong>Creating a New Document:</strong> File tab → New → Blank document.
            </div>
            <div className="rounded-xl bg-white p-3 ring-1 ring-[#BBF7D0]">
              <strong>Formatting Text:</strong> The process of modifying and changing the
              appearance of text is called formatting (similar to previous versions).
            </div>
            <div className="rounded-xl bg-white p-3 ring-1 ring-[#BBF7D0]">
              <strong>Saving a Document:</strong> File tab → Save As → select file location →
              enter file name → click Save.
            </div>
            <div className="rounded-xl bg-white p-3 ring-1 ring-[#BBF7D0]">
              <strong>Closing / Exiting Word 2019:</strong> Similar to previous versions, but the
              Save message box has a <strong>Choose a Location</strong> option to select where to
              save the file.
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (kind === 'extra-glossary') {
    const terms: Array<[string, string]> = [
      ['Algorithm', 'the stepwise instructions used to solve a problem'],
      ['Alignment of text', 'arrangement of text on a page'],
      ['Bit', 'the smallest unit of computer memory'],
      ['Character', 'a letter, number, or symbol in a text document'],
      ['Cloud storage', 'online storage space for data'],
      ['Data', 'the collected facts and figures given to a computer as input'],
      ['Default', 'pre-existing value or setting of a program'],
      ['Desktop', 'the first window that appears when a Windows-based computer is switched on'],
      ['File', 'collection of data stored in a computer memory'],
      ['Folder', 'a container for storing files or folders'],
      ['Font', 'a character designed in a particular way'],
      ['Formatting', 'changing the appearance of text'],
      ['Home page', 'the first page of a website'],
      ['Hyperlink', 'a highlighted word or image on a web page that takes you to a new web page when you click on it'],
      ['Icon', 'small picture on the desktop that represents a program or file'],
      ['Information', 'meaningful data'],
      ['Interface', 'a program that helps a user to communicate with a computer'],
      ['Modem', 'a device used to transmit data between two computers'],
      ['Net surfing', 'the activity of moving from one web page to another on the Internet.'],
      ['Notification area', 'is present at the right side of the taskbar, shows the current date and time, volume, Internet connectivity, and some other small icons'],
      ['Placeholder', 'a box with dotted borders on a slide in PowerPoint'],
      ['Screen Saver', 'a still or moving picture that appears when the computer remains idle for some time'],
      ['Slide', 'a single page in a PowerPoint presentation'],
      ['Taskbar', 'the long bar present at the bottom of the Windows desktop'],
      ['Thesaurus', 'dictionary of words with the same meanings (synonyms) and their opposites (antonyms)'],
      ['Wallpaper', 'background picture of the desktop'],
      ['Web browser', 'software used to access the World Wide Web (WWW)'],
      ['Web page', 'a single page on the Internet'],
      ['Website', 'a collection of linked web pages'],
      ['WWW', 'collection of web pages on the Internet'],
    ];
    return (
      <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
        {terms.map(([term, def], idx) => (
          <div
            key={term}
            className="rounded-2xl border-2 p-3 shadow-xs"
            style={{
              backgroundColor: idx % 2 === 0 ? '#F8FAFC' : '#F0FDF4',
              borderColor: idx % 2 === 0 ? '#CBD5E1' : '#BBF7D0',
            }}
          >
            <p className="font-display text-sm font-extrabold text-[#1E3A8A]">{term}</p>
            <p className="mt-0.5 text-[13.5px] leading-[1.55] text-[#334155]">{def}</p>
          </div>
        ))}
      </div>
    );
  }

  // extra-worksheets (Worksheet 1 + Worksheet 3)
  const maze = [
    'POWERPOINTMN',
    'REASONINGBON',
    'SXQTDJNPMIMA',
    'OBTTKKYOTMLM',
    'LXKYDWRALGGB',
    'UJBLYGTTOMLD',
    'TBDTANFRQBMM',
    'IZLNEYIORTRP',
    'ODISPTMBLTDL',
    'NZEMHLNGLDBJ',
    'ERGMZQBJTXER',
    'PYLJJXZTQXLR',
  ];
  const findWords = [
    'PRESENTATION',
    'POWERPOINT',
    'ALGORITHM',
    'REASONING',
    'FOLDER',
    'ORGANIZE',
    'SOLUTION',
  ];
  return (
    <div className="mt-4 space-y-4">
      <section className="rounded-[26px] border-[3px] border-[#60A5FA] bg-[#EFF6FF] p-4 shadow-sm">
        <span className="inline-block rounded-full bg-[#1D4ED8] px-3 py-0.5 font-display text-xs font-extrabold text-white">
          WORKSHEET 1 · Based on chapters 1–2
        </span>
        <div className="mt-3 rounded-2xl bg-white p-3.5 ring-1 ring-[#BFDBFE]">
          <h4 className="font-display text-sm font-extrabold text-[#1E40AF]">
            A. Full Forms
          </h4>
          <div className="mt-2 grid gap-1.5 sm:grid-cols-2 text-[13.5px] text-[#1E293B]">
            <p><strong>1. RAM:</strong> Random Access Memory</p>
            <p><strong>2. ROM:</strong> Read-Only Memory</p>
            <p><strong>3. DVD:</strong> Digital Versatile Disc</p>
            <p><strong>4. GUI:</strong> Graphical User Interface</p>
            <p><strong>5. CUI:</strong> Character User Interface</p>
            <p><strong>6. CD:</strong> Compact Disc</p>
          </div>
        </div>
        <div className="mt-3 rounded-2xl bg-white p-3.5 ring-1 ring-[#BFDBFE]">
          <h4 className="font-display text-sm font-extrabold text-[#1E40AF]">
            B. Match the Following
          </h4>
          <ul className="mt-1.5 space-y-1 text-[13.5px] text-[#1E293B]">
            <li>1. Computer icon · 2. Recycle bin icon · 3. Speaker icon · 4. Clock · 5. Primary memory (RAM) · 6. System and Security</li>
          </ul>
        </div>
      </section>

      <section className="rounded-[26px] border-[3px] border-[#34D399] bg-[#ECFDF5] p-4 shadow-sm">
        <span className="inline-block rounded-full bg-[#059669] px-3 py-0.5 font-display text-xs font-extrabold text-white">
          WORKSHEET 3 · Based on chapters 6–8
        </span>
        <h4 className="mt-3 font-display text-sm font-extrabold text-[#065F46]">
          A. Find the given terms in the maze
        </h4>
        <div className="mt-2 overflow-x-auto">
          <div className="inline-grid grid-cols-12 gap-0.5 rounded-xl bg-white p-2 ring-1 ring-[#A7F3D0] font-mono text-xs font-extrabold text-[#1E293B]">
            {maze.flatMap((row, r) =>
              row.split('').map((ch, c) => (
                <span
                  key={`${r}-${c}`}
                  className="flex h-6 w-6 items-center justify-center rounded bg-[#F0FDF4]"
                >
                  {ch}
                </span>
              ))
            )}
          </div>
        </div>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {findWords.map((w) => (
            <span
              key={w}
              className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-extrabold text-[#047857] ring-1 ring-[#6EE7B7]"
            >
              {w}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
