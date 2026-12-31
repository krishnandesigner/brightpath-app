import type { VisualBlockKey } from '../types/domain';

interface ComputerCh8VisualBlockProps {
  kind: VisualBlockKey;
}

export function isCh8VisualBlock(kind: VisualBlockKey): boolean {
  return kind.startsWith('ch8-');
}

export function ComputerCh8VisualBlock({ kind }: ComputerCh8VisualBlockProps) {
  if (kind === 'ch8-desktop-files') {
    const topics = [
      'Windows 7 desktop',
      'File management',
      'Copying and moving a file or folder',
      'Renaming a file or folder',
      'Deleting a file or folder',
      "Tampering with others' files or folders",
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

        <section className="rounded-[26px] border-[3px] border-[#93C5FD] bg-[#EFF6FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            WINDOWS 7 DESKTOP
          </h3>
          <img
            src="/images/comp8-desktop-drives.svg"
            alt="Windows 7 Computer window with left and right panes showing C: Drive and D: Drive"
            className="mt-3 h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#BFDBFE]"
          />
          <p className="mt-3 text-[15px] leading-[1.7] text-[#2D3748]">
            You have previously learnt about the desktop, which is the first window that appears
            when a Windows-based computer is switched on (Fig. 8.1). The icons shown on it
            represent a program, file or folder. Some standard Windows desktop icons are{' '}
            <strong>Computer, Recycle Bin, Documents and Internet Explorer</strong>.
          </p>
          <p className="mt-2 text-[15px] leading-[1.7] text-[#2D3748]">
            Whatever is stored on your computer can be accessed through the icon Computer. If you
            double-click the icon, you will get the Computer window (Fig. 8.2a). On opening the
            computer window, you see two panes. The left pane has some shortcut icons for easy
            access and the right pane shows the files/folders inside the selected icon on the left
            pane. It contains two main drives called <strong>C: Drive</strong> and{' '}
            <strong>D: Drive</strong>.
          </p>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#C4B5FD] bg-[#F5F3FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold text-[#5B21B6]">Files and Folders</h3>
          <p className="mt-1.5 text-[15px] leading-[1.7] text-[#2D3748]">
            The work we do on a computer is stored in the form of files.{' '}
            <strong className="rounded bg-[#EDE9FE] px-1.5 py-0.5 text-[#5B21B6]">
              A file is an object that stores data.
            </strong>{' '}
            Each file has a name and can contain anything, including a photo, text or drawing. A
            folder can contain various files and folders inside it.
          </p>
          <div className="mt-3 rounded-2xl border-2 border-[#FCD34D] bg-[#FFFBEB] p-3">
            <span className="inline-block rounded-full bg-[#B45309] px-2.5 py-0.5 font-display text-[11px] font-extrabold text-white">
              Info Box
            </span>
            <p className="mt-1.5 text-[14px] text-[#78350F]">
              The word &lsquo;file&rsquo; was taken from the Latin word &lsquo;
              <strong>filum</strong>&rsquo; which means a &lsquo;<strong>thread</strong>&rsquo;.
            </p>
          </div>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#86EFAC] bg-[#F0FDF4] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            FILE MANAGEMENT
          </h3>
          <p className="mt-2 text-[15px] leading-[1.7] text-[#2D3748]">
            Asha wants to find her project work she did on the History of Cricket. But there are so
            many files in the computer that she cannot locate it. When you have numerous files of
            different types, you need to organize them. Folders are useful in organizing files.{' '}
            <strong className="rounded bg-[#DCFCE7] px-1.5 py-0.5 text-[#14532D]">
              A folder is a place in the memory of a computer.
            </strong>
          </p>
          <p className="mt-2 text-[14.5px] leading-[1.65] text-[#2D3748]">
            Figure 8.3a shows the icon of a folder named New folder. You can double-click on the
            icon of the folder to open it. When you do this, a new window opens (Fig. 8.3b). You
            can see the contents of the folder in this window. Asha should put similar files into
            folders. For this, she has to create, select, copy, move and rename files and folders.{' '}
            <strong>
              This process of organizing files and folders is known as file management.
            </strong>{' '}
            File management will help her easily locate any file she wants.
          </p>
        </section>
      </div>
    );
  }

  if (kind === 'ch8-copy-move') {
    return (
      <div className="mt-4 space-y-4">
        <section className="rounded-[26px] border-[3px] border-[#93C5FD] bg-[#EFF6FF] p-4 shadow-sm">
          <img
            src="/images/comp8-copy-move.svg"
            alt="Animated comparison of Copying (Ctrl+C, Ctrl+V) vs Moving (Ctrl+X, Ctrl+V)"
            className="h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#BFDBFE]"
          />
          <h3 className="mt-4 font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            COPYING A FILE OR FOLDER
          </h3>
          <p className="mt-1.5 text-[15px] leading-[1.7] text-[#2D3748]">
            You can copy a file or folder to a new location. This allows you to also keep it in its
            original location. To copy a file or folder from one location to another, follow these
            steps (Fig. 8.4).
          </p>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-[14px] text-[#2D3748]">
            <li>Open the drive where the file is located and select it by right-clicking on it.</li>
            <li>Click on the Copy option from the pop-up menu.</li>
            <li>Open the drive or folder where you want to copy the file or folder.</li>
            <li>
              Right-click and then click on the Paste option from the pop-up menu. The file or
              folder will be copied to the desired location.
            </li>
          </ol>
          <p className="mt-2 rounded-xl bg-white px-3 py-2 text-[14px] font-bold text-[#1E40AF] ring-1 ring-[#BFDBFE]">
            Keyboard Shortcuts: To copy: <code>Ctrl + C</code> · To paste: <code>Ctrl + V</code>
          </p>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#FDBA74] bg-[#FFF7ED] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            MOVING A FILE OR FOLDER
          </h3>
          <p className="mt-1.5 text-[15px] leading-[1.7] text-[#2D3748]">
            When you move a file or folder, the original file or folder itself is shifted to the
            new location. To move a file or folder from one location to another, follow these steps
            (Fig. 8.5).
          </p>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-[14px] text-[#2D3748]">
            <li>Open the drive where the file or folder is located and select it by right-clicking on it.</li>
            <li>Click on the Cut option from the pop-up menu.</li>
            <li>Open the drive or folder where you want to move the file or folder.</li>
            <li>
              Right-click and then click on the Paste option from the pop-up menu. The file or
              folder is moved to the desired location.
            </li>
          </ol>
          <p className="mt-2 rounded-xl bg-white px-3 py-2 text-[14px] font-bold text-[#9A3412] ring-1 ring-[#FED7AA]">
            Keyboard Shortcuts: To cut: <code>Ctrl + X</code> · To paste: <code>Ctrl + V</code>
          </p>
        </section>
      </div>
    );
  }

  if (kind === 'ch8-drag-rename') {
    return (
      <div className="mt-4 space-y-4">
        <section className="rounded-[26px] border-[3px] border-[#C4B5FD] bg-[#F5F3FF] p-4 shadow-sm">
          <img
            src="/images/comp8-drag-rename.svg"
            alt="Drag and drop shortcuts and F2 rename animation"
            className="h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#DDD6FE]"
          />
          <h3 className="mt-4 font-display text-sm font-extrabold text-[#5B21B6]">
            Moving a file or folder using drag and drop
          </h3>
          <p className="mt-1.5 text-[14.5px] text-[#2D3748]">
            You can move a file or folder by dragging it from one location and dropping it to the
            other location. To move a file or folder using drag and drop, follow these steps (Fig.
            8.6).
          </p>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-[14px] text-[#2D3748]">
            <li>Open the drive or folder where the file or folder is located.</li>
            <li>Select the files or folders. Press the left mouse button.</li>
            <li>Drag and drop the selected file or folder in the desired folder.</li>
          </ol>
          <div className="mt-3 rounded-2xl border-2 border-[#6BB8FF] bg-[#EBF5FF] p-3">
            <span className="inline-block rounded-full bg-[#1E6DA8] px-2.5 py-0.5 font-display text-[11px] font-extrabold text-white">
              BrightPath Cool Tip
            </span>
            <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[14px] text-[#1D3557]">
              <li>
                Press the <strong>Ctrl</strong> button during drag and drop to make a{' '}
                <strong>copy</strong> of the original file.
              </li>
              <li>
                Press the <strong>Shift</strong> button during drag and drop to{' '}
                <strong>move</strong> the original file.
              </li>
            </ul>
          </div>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#86EFAC] bg-[#F0FDF4] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            RENAMING A FILE OR FOLDER
          </h3>
          <p className="mt-1.5 text-[14.5px] text-[#2D3748]">
            You can change the name of your file or folder. To rename a file or folder, follow
            these steps (Fig. 8.7).
          </p>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-[14px] text-[#2D3748]">
            <li>
              Select the file or folder and then right-click on it. A pop-up menu appears. Select
              the Rename option from the menu.
            </li>
            <li>
              Type the new name that you wish to give to the file or folder and then press the
              Enter key.
            </li>
          </ol>
          <div className="mt-3 rounded-2xl border-2 border-[#6BB8FF] bg-[#EBF5FF] p-3">
            <span className="inline-block rounded-full bg-[#1E6DA8] px-2.5 py-0.5 font-display text-[11px] font-extrabold text-white">
              BrightPath Cool Tip
            </span>
            <p className="mt-1.5 text-[14px] text-[#1D3557]">
              Select the file or folder. Press the <strong>F2 function key</strong> from the
              keyboard to rename it.
            </p>
          </div>
        </section>
      </div>
    );
  }

  if (kind === 'ch8-delete-restore') {
    return (
      <div className="mt-4 space-y-4">
        <section className="rounded-[26px] border-[3px] border-[#FCA5A5] bg-[#FEF2F2] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            DELETING A FILE OR FOLDER
          </h3>
          <img
            src="/images/comp8-delete-restore.svg"
            alt="Delete to Recycle Bin, Restore back, and Shift+Delete permanently"
            className="mt-3 h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#FECACA]"
          />
          <p className="mt-3 text-[14.5px] leading-[1.65] text-[#2D3748]">
            You can delete a file that is no longer useful to you. There are many ways to delete a
            file or folder. But before you delete something, make sure that the content in the file
            is not useful now. Also, do not delete the files or folders created by others.
          </p>
          <div className="mt-3 space-y-2.5 text-[14px] text-[#2D3748]">
            <div className="rounded-xl bg-white p-3 ring-1 ring-[#FECACA]">
              <strong className="text-[#991B1B]">Using the Delete key (easiest way):</strong> Select
              the file or folder(s), press the <strong>Delete</strong> key. The Delete File dialog
              box appears — click <strong>Yes</strong> to delete or <strong>No</strong> to cancel.
            </div>
            <div className="rounded-xl bg-white p-3 ring-1 ring-[#FECACA]">
              <strong className="text-[#991B1B]">Using the pop-up menu:</strong> Select the file or
              folder, right-click → click <strong>Delete</strong> → click <strong>Yes</strong> or{' '}
              <strong>No</strong>.
            </div>
            <div className="rounded-xl bg-white p-3 ring-1 ring-[#FECACA]">
              <strong className="text-[#991B1B]">Using the Organize menu:</strong> Locate the file
              or folder → click the drop-down arrow of the <strong>Organize</strong> button → click{' '}
              <strong>Delete</strong> → click <strong>Yes</strong> or <strong>No</strong>.
            </div>
          </div>
          <div className="mt-3 space-y-2">
            <div className="rounded-2xl border-2 border-[#6BB8FF] bg-[#EBF5FF] p-3 text-[14px] text-[#1D3557]">
              <strong>BrightPath Cool Tip:</strong> To select more than one file or folder, press
              the <strong>Ctrl</strong> key from the keyboard and select the files by pressing the
              left mouse button.
            </div>
            <div className="rounded-2xl border-2 border-[#6BB8FF] bg-[#EBF5FF] p-3 text-[14px] text-[#1D3557]">
              <strong>BrightPath Cool Tip:</strong> A deleted file or folder is moved to the
              Recycle Bin. It stays there until you delete it from there permanently. To
              permanently delete a file use, <strong>Shift + Delete Key</strong>.
            </div>
          </div>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#86EFAC] bg-[#F0FDF4] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold text-[#166534]">
            Restoring a File/Folder
          </h3>
          <p className="mt-1 text-[14.5px] text-[#2D3748]">
            Deleted files/folders can be restored to their original locations. To restore them,
            follow these steps (Fig. 8.11).
          </p>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-[14px] text-[#2D3748]">
            <li>Double-click on Recycle Bin to open it.</li>
            <li>
              Select the file/folder you want to restore. Click on the{' '}
              <strong>Restore this item</strong> option on the toolbar. Or right-click on the
              file/folder you want to restore and select <strong>Restore</strong>.
            </li>
            <li>
              The selected file/folder disappears from the Recycle Bin window and gets restored to
              the original location.
            </li>
          </ol>
          <div className="mt-3 rounded-2xl border-2 border-[#6BB8FF] bg-[#EBF5FF] p-3 text-[14px] text-[#1D3557]">
            <span className="inline-block rounded-full bg-[#1E6DA8] px-2.5 py-0.5 font-display text-[11px] font-extrabold text-white">
              BrightPath Cool Tip
            </span>
            <ul className="mt-1.5 list-disc space-y-1 pl-5">
              <li>
                To restore all the files to their original places, click on{' '}
                <strong>Restore all items</strong> button at the top. Do not select any file then.
              </li>
              <li>
                Click on <strong>Empty Recycle Bin</strong> button to delete all the files
                permanently from your computer.
              </li>
            </ul>
          </div>
        </section>
      </div>
    );
  }

  if (kind === 'ch8-tampering-flashback') {
    const flashback = [
      'File management allows you to create, select, copy, move and rename files and folders on your computer.',
      'A folder can also contain other folders.',
      'Copying allows to keep the file in its original location.',
      'While moving, the original file or folder itself is shifted to a different location.',
      'A file can be deleted by using: the Delete key, or the pop-up menu, or the Organize menu.',
      'Restoring a file means to bring back a deleted file/folder from the Recycle Bin to its original location.',
      'Tampering includes opening, editing, moving, renaming and deleting files of others.',
    ];
    return (
      <div className="mt-4 space-y-4">
        <section className="rounded-[26px] border-[3px] border-[#FCA5A5] bg-[#FEF2F2] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            TAMPERING WITH FILES OF OTHERS
          </h3>
          <img
            src="/images/comp8-tampering.svg"
            alt="Work only on your own files and do not tamper with others' files"
            className="mt-3 h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#FECACA]"
          />
          <p className="mt-3 text-[15px] leading-[1.7] text-[#2D3748]">
            It is wrong to pick up someone else&apos;s notebook without permission. Similarly, it is
            incorrect to tamper with files belonging to someone else without permission.{' '}
            <strong className="rounded bg-[#FEE2E2] px-1.5 py-0.5 text-[#991B1B]">
              Tampering includes opening, editing, moving, renaming and deleting files.
            </strong>
          </p>
          <p className="mt-2 text-[14.5px] leading-[1.65] text-[#2D3748]">
            A computer can have files belonging to other people. You must only work on your own
            files. You would not like it if someone tampers with your files. You have the right to
            keep your work to yourself. You may share your files only when you choose to. And you
            must respect this right of others over their own files.
          </p>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#FCD34D] bg-[#FFFBEB] p-4 shadow-sm">
          <span className="inline-block rounded-full bg-[#D97706] px-3 py-0.5 font-display text-xs font-extrabold uppercase tracking-wide text-white">
            Flashback
          </span>
          <img
            src="/images/comp8-flashback.svg"
            alt="Chapter 8 revision chips"
            className="mt-3 h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#FDE68A]"
          />
          <ul className="mt-3 space-y-1.5 text-[14px] leading-[1.6] text-[#2D3748]">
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
      </div>
    );
  }

  // ch8-lab-activities
  const labSteps = [
    'To create a new folder on the desktop window, right-click on any empty area. Choose New → Folder option from the drop-down menu.',
    'To rename the folder, first select it.',
    'Right-click on it and choose the Rename option from the drop-down menu.',
    "Type 'My Activities' in the highlighted area and press Enter.",
    'Select all the word documents you have made previously using Ctrl key. Right-click and select Copy.',
    "Right-click on the folder 'My Activities' on the desktop and select Paste.",
    'Click Start → All Programs → Accessories → Windows Explorer. The Windows Explorer screen appears which is divided into two panes.',
    'Click Desktop in the left pane. The files/folders will appear in the right pane of the Windows Explorer screen.',
    "Click the folder 'My Activities' on the right pane of Windows Explorer.",
    'Right-click and select Copy.',
    'Now click the D: drive in the left pane of Windows Explorer.',
    'Right-click and select Paste.',
    "Click Desktop in the left pane of Windows Explorer. Select the folder 'My Activities' in the right pane.",
    'Right-click and select Delete.',
    'A message box appears. Click Yes. The folder will be deleted from the desktop.',
  ];
  return (
    <div className="mt-4 space-y-4">
      <section className="rounded-[26px] border-[3px] border-[#C4B5FD] bg-[#F5F3FF] p-4 shadow-sm">
        <span className="inline-block rounded-full bg-[#6D28D9] px-3 py-0.5 font-display text-xs font-extrabold text-white">
          BrightPath Activity Zone
        </span>
        <div className="mt-3 rounded-2xl bg-white p-3.5 ring-1 ring-[#DDD6FE]">
          <p className="font-bold text-[#4C1D95]">
            A. Open Microsoft Word. Write at least ten lines about yourself.
          </p>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-[14px] text-[#2D3748]">
            <li>Save the file as &lsquo;About Me&rsquo; on the desktop.</li>
            <li>Draw some pictures in Paint and save it as &lsquo;Pic1&rsquo; on the desktop.</li>
            <li>
              Make a new folder named &lsquo;My Pictures&rsquo; on the desktop. Move the
              &lsquo;Pic1&rsquo; file in it.
            </li>
            <li>
              Create another folder named &lsquo;Class-IV&rsquo; on the desktop and move the file
              named &lsquo;About Me&rsquo; and folder &lsquo;My Pictures&rsquo; in it.
            </li>
            <li>Now rename the &lsquo;Class-IV&rsquo; folder as &lsquo;File Management&rsquo;.</li>
          </ol>
        </div>
      </section>

      <section className="rounded-[26px] border-[3px] border-[#93C5FD] bg-[#EFF7FF] p-4 shadow-sm">
        <span className="inline-block rounded-full bg-[#1E6DA8] px-3 py-0.5 font-display text-xs font-extrabold text-white">
          Lab Activity
        </span>
        <p className="mt-2 text-[14px] font-semibold text-[#1E3A8A]">
          A. During the course of a week, you have created a word document every day. In it, you
          have made a numbered list and written ten things that you have done each day. Name the
          files day-wise (e.g. &lsquo;Day 1-Monday&rsquo;). Place all the files in &lsquo;My
          Activities&rsquo; on the Desktop, copy it to D: drive, and delete it from Desktop.
        </p>
        <ul className="mt-2 space-y-1 text-[13.5px] leading-[1.6] text-[#2D3748]">
          {labSteps.map((st, idx) => (
            <li key={st} className="rounded-xl bg-white px-3 py-1.5 ring-1 ring-[#DBEAFE]">
              <strong>{idx + 1}.</strong> {st}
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
            Discuss the topic of ethics while using a public computer with your classmates. Discuss
            the importance of saving files and folders properly.
          </p>
        </section>
        <section className="rounded-[24px] border-2 border-[#93C5FD] bg-[#EFF6FF] p-4 shadow-sm">
          <span className="inline-block rounded-full bg-[#1E6DA8] px-3 py-0.5 font-display text-xs font-extrabold text-white">
            Teacher&apos;s Notes
          </span>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-[13.5px] leading-[1.6] text-[#1E3A8A]">
            <li>The different types of icons on the desktop may be discussed.</li>
            <li>Discuss the difference between copying and moving a file or folder.</li>
            <li>Explain what happens when a file or folder is deleted and how it can be retrieved.</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
