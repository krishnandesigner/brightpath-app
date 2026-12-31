import type { VisualBlockKey } from '../types/domain';

interface ComputerCh5VisualBlockProps {
  kind: VisualBlockKey;
}

export function isCh5VisualBlock(kind: VisualBlockKey): boolean {
  return kind.startsWith('ch5-');
}

export function ComputerCh5VisualBlock({ kind }: ComputerCh5VisualBlockProps) {
  if (kind === 'ch5-internet-basics') {
    const topics = [
      'The Internet',
      'Basic requirements for an Internet connection',
      'Parts of a browser Window',
      'Terms related to the Internet',
      'Search engine',
    ];
    return (
      <div className="mt-4 space-y-4">
        <section className="rounded-[26px] border-[3px] border-[#FDBA74] bg-gradient-to-br from-[#FFF7ED] via-white to-[#FEF3C7] p-4 shadow-sm">
          <p className="text-[15px] leading-[1.7] text-[#2D3748]">
            Hello kids! The Internet is a fascinating creation! It is a network or connection of
            many computers all over the world. You can do so many things on the Internet like
            search for information for a project, send letters, order books, and learn music! In
            this chapter, you will learn more about the Internet, the basic requirements for an
            Internet connection, different parts of a browser window and what a search engine is.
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

        <section className="rounded-[26px] border-[3px] border-[#93C5FD] bg-[#EFF6FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            THE INTERNET
          </h3>
          <p className="mt-2 text-[15px] leading-[1.7] text-[#2D3748]">
            While traveling on the road, you must have seen a lot of highways and flyovers
            criss-crossing each other at the same place. These are called a &lsquo;network&rsquo;
            of roads. They connect one place to other.
          </p>
          <p className="mt-2 text-[15px] font-semibold leading-[1.7] text-[#1E3A8A]">
            In the same way, when computers are connected they form a network.
          </p>
          <img
            src="/images/comp5-road-network.svg"
            alt="Animated crisscrossing highways and flyovers showing a network of roads"
            className="mt-3 h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#FDE68A]"
          />
          <img
            src="/images/comp5-network.svg"
            alt="Animated global network of computers connected around Earth"
            className="mt-3 h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#BFDBFE]"
          />
          <p className="mt-3 text-[15px] leading-[1.7] text-[#2D3748]">
            The Internet is a global network of computers (Fig. 5.2). It links millions of people,
            businesses, government offices and educational institutions.{' '}
            <strong className="rounded bg-[#DCFCE7] px-1.5 py-0.5 text-[#14532D]">
              The word &lsquo;Internet&rsquo; stands for Interconnected network.
            </strong>{' '}
            Internet enables all the connected computers to share information and services.
          </p>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#86EFAC] bg-[#F0FDF4] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            BASIC REQUIREMENTS FOR AN INTERNET CONNECTION
          </h3>
          <p className="mt-2 text-[14.5px] leading-[1.65] text-[#2D3748]">
            To connect to the Internet, you need a computer system with an Internet Service
            Provider (ISP), a modem, a phone line and a web browser (Fig. 5.3).
          </p>
          <img
            src="/images/comp5-connection.svg"
            alt="Animated ISP to phone line to modem to computer chain"
            className="mt-3 h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#BBF7D0]"
          />
          <ul className="mt-3 space-y-2 text-[14.5px] leading-[1.65] text-[#2D3748]">
            <li className="rounded-xl bg-white px-3 py-2.5 ring-1 ring-[#BBF7D0]">
              <strong className="text-[#166534]">Internet Connection:</strong> Internet connection
              is a service provided by Internet Service Providers (ISPs) at various speeds, usually
              measured in{' '}
              <strong className="rounded bg-[#DCFCE7] px-1 py-0.5 text-[#14532D]">
                megabits per second (Mbps)
              </strong>
              . An ISP is an organisation that provides Internet services. Some examples of Indian
              ISPs are Reliance, Sify and Data Infosys.
            </li>
            <li className="rounded-xl bg-white px-3 py-2.5 ring-1 ring-[#BBF7D0]">
              <strong className="text-[#5B21B6]">Modem:</strong> A modem is a hardware device that
              allows a computer to send and receive data. Its full-form is{' '}
              <strong>Modulator-Demodulator</strong>. It can be either internal or external to your
              computer.{' '}
              <strong className="rounded bg-[#EDE9FE] px-1 py-0.5 text-[#4C1D95]">
                The speed of a modem is measured in bits per second (bps).
              </strong>
            </li>
            <li className="rounded-xl bg-white px-3 py-2.5 ring-1 ring-[#BBF7D0]">
              <strong className="text-[#1E40AF]">Telephone Line:</strong> A telephone line connects
              the computer to an Internet Service Provider. It is a wired medium. These days,
              wireless medium is also used to transfer data. So, a telephone line is not always
              required for an Internet connection.
            </li>
            <li className="rounded-xl bg-white px-3 py-2.5 ring-1 ring-[#BBF7D0]">
              <strong className="text-[#C2410C]">Web browser:</strong> The word &lsquo;browse&rsquo;
              means to go through the contents of something.{' '}
              <strong className="rounded bg-[#FEF3C7] px-1 py-0.5 text-[#92400E]">
                Web browser is a type of software that allows you to access the contents of a
                website on the Internet.
              </strong>{' '}
              Some popular web browsers are Internet Explorer, Google Chrome, Opera and Mozilla
              Firefox (Fig. 5.4).
            </li>
          </ul>
          <img
            src="/images/comp5-browsers.svg"
            alt="Popular web browsers: Internet Explorer, Google Chrome, Mozilla Firefox, Opera"
            className="mt-3 h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#E2E8F0]"
          />
        </section>

        <section className="rounded-[24px] border-[3px] border-[#FCD34D] bg-[#FFFBEB] p-4 shadow-sm">
          <span className="inline-block rounded-full bg-[#B45309] px-3 py-0.5 font-display text-xs font-extrabold text-white">
            Info Box
          </span>
          <p className="mt-2 text-[14.5px] leading-[1.65] text-[#78350F]">
            A web browser only displays websites that are stored on the Internet, it is not itself
            the Internet.
          </p>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#A7F3D0] bg-[#ECFDF5] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold text-[#065F46]">
            Let&apos;s Review — Fill in the blanks.
          </h3>
          <ol className="mt-2 space-y-1.5 text-[14px] text-[#1E293B]">
            <li className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#BBF7D0]">
              <strong>1.</strong> A <strong>network</strong> connects different computers with each
              other.
            </li>
            <li className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#BBF7D0]">
              <strong>2.</strong> The word <strong>Internet</strong> stands for Interconnected
              Network.
            </li>
            <li className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#BBF7D0]">
              <strong>3.</strong> The full form of modem is <strong>Modulator-Demodulator</strong>.
            </li>
          </ol>
        </section>
      </div>
    );
  }

  if (kind === 'ch5-browser-window') {
    const parts = [
      'Back button',
      'Forward button',
      'Address bar',
      'Refresh button',
      'New Tab button',
      'Home button',
      'Favorites button',
      'Close button',
    ];
    return (
      <div className="mt-4 space-y-4">
        <section className="rounded-[26px] border-[3px] border-[#93C5FD] bg-[#EFF6FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            PARTS OF A BROWSER WINDOW
          </h3>
          <p className="mt-2 text-[15px] leading-[1.7] text-[#2D3748]">
            Previously, the names of some of the most commonly used web browsers are mentioned. In
            this section you will learn about Internet Explorer.
          </p>
          <p className="mt-2 text-[14.5px] font-semibold text-[#1E3A8A]">
            Internet Explorer is a web browser that comes pre-installed with the Windows operating
            system. To open Internet Explorer, follow these steps (Fig. 5.5):
          </p>
          <ol className="mt-2 space-y-1.5 text-[14.5px] text-[#2D3748]">
            <li className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#DBEAFE]">
              <strong>1.</strong> Click on the <strong>Start</strong> button.
            </li>
            <li className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#DBEAFE]">
              <strong>2.</strong> Click on <strong>All Programs</strong>.
            </li>
            <li className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#DBEAFE]">
              <strong>3.</strong> Click on <strong>Internet Explorer</strong>.
            </li>
          </ol>
          <img
            src="/images/comp5-browser-window.svg"
            alt="Animated browser window showing labeled buttons"
            className="mt-3 h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#BFDBFE]"
          />
          <p className="mt-3 text-[14px] font-semibold text-[#334155]">
            The homepage of National Geographic website appears (Fig 5.6) after using the Internet
            Explorer web browser. It has various parts. You can use them to navigate.
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {parts.map((p) => (
              <span
                key={p}
                className="rounded-full bg-white px-3 py-1 text-xs font-extrabold text-[#1E40AF] ring-1 ring-[#93C5FD]"
              >
                {p}
              </span>
            ))}
          </div>
        </section>

        <section className="rounded-[24px] border-[3px] border-[#6BB8FF] bg-gradient-to-r from-[#EBF5FF] via-white to-[#EEF7FF] p-4 shadow-sm">
          <span className="inline-block rounded-full bg-[#1E6DA8] px-3 py-0.5 font-display text-xs font-extrabold text-white">
            BrightPath Cool Tip
          </span>
          <p className="mt-2 text-[14.5px] leading-[1.65] text-[#1D3557]">
            You can also open Internet Explorer by clicking on its icon on the taskbar.
          </p>
        </section>
      </div>
    );
  }

  if (kind === 'ch5-tabs-favorites-history') {
    return (
      <div className="mt-4 space-y-4">
        <section className="rounded-[26px] border-[3px] border-[#93C5FD] bg-[#EFF6FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold text-[#2E7D4F]">Address Bar</h3>
          <p className="mt-1.5 text-[15px] leading-[1.7] text-[#2D3748]">
            The address bar is the place where the website address is typed to open it. For
            example, to open the Disney website, type <code>www.disney.in</code> in the address bar
            and press the Enter key.{' '}
            <strong className="rounded bg-[#DCFCE7] px-1.5 py-0.5 text-[#14532D]">
              The address of a website is also called the Uniform Resource Locator or URL.
            </strong>
          </p>
          <div className="mt-3 rounded-2xl border-2 border-[#FCD34D] bg-[#FFFBEB] p-3">
            <span className="inline-block rounded-full bg-[#B45309] px-2.5 py-0.5 font-display text-[11px] font-extrabold text-white">
              Info Box
            </span>
            <p className="mt-1.5 text-[14px] text-[#78350F]">
              The URL in the address bar updates automatically when you move from one web page to
              another.
            </p>
          </div>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#C4B5FD] bg-[#F5F3FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold text-[#5B21B6]">Tabs</h3>
          <p className="mt-1.5 text-[15px] leading-[1.7] text-[#2D3748]">
            Tabs are used to open many websites at the same time. It displays the currently open
            websites. You can click on any of them or type a new website address in the address
            bar. To open more than one tab, click on the New tab button (Fig. 5.7).
          </p>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#FCD34D] bg-[#FFFBEB] p-4 shadow-sm">
          <img
            src="/images/comp5-favorites-history.svg"
            alt="Favorites bookmarking and History by date"
            className="h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#FDE68A]"
          />
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-white p-3.5 ring-1 ring-[#FDE68A]">
              <h4 className="font-display text-sm font-extrabold text-[#92400E]">Favorites</h4>
              <p className="mt-1 text-[13.5px] leading-[1.6] text-[#2D3748]">
                The Favorites button helps to store (bookmark) your favorite web pages. You can
                access them later by clicking on the Favorite button and selecting the desired web
                page from the list.
              </p>
              <p className="mt-2 text-xs font-bold text-[#92400E]">
                To add your favorite web page, follow these steps (Fig. 5.8):
              </p>
              <ol className="mt-1 list-decimal space-y-1 pl-5 text-[13.5px] text-[#334155]">
                <li>Click on the Favorites button.</li>
                <li>Click on Add to favorites. The Add a Favorite dialog box appears.</li>
                <li>Type the name and folder details in the Name box and Create in box.</li>
                <li>Click on Add.</li>
              </ol>
            </div>
            <div className="rounded-2xl bg-white p-3.5 ring-1 ring-[#BFDBFE]">
              <h4 className="font-display text-sm font-extrabold text-[#1E40AF]">History</h4>
              <p className="mt-1 text-[13.5px] leading-[1.6] text-[#2D3748]">
                History displays the information related to the work you have done or the websites
                you have visited since today, last week and so on. You can also reopen or delete
                the visited files or websites.
              </p>
              <p className="mt-2 text-xs font-bold text-[#1E40AF]">
                To check the history, follow these steps.
              </p>
              <ol className="mt-1 list-decimal space-y-1 pl-5 text-[13.5px] text-[#334155]">
                <li>Click on the Favorites button (Fig. 5.9).</li>
                <li>
                  Click on History tab from the drop-down menu and choose the appropriate option.
                </li>
              </ol>
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (kind === 'ch5-nav-terms') {
    const navButtons = [
      { name: 'Refresh button', desc: 'This button is used to reload the current web page.' },
      { name: 'Stop button', desc: 'This button is used to stop the ongoing search process of the current web page.' },
      { name: 'Home button', desc: 'This button opens the first page of the web browser at any point of time.' },
      { name: 'Backward and Forward buttons', desc: 'These buttons let you browse the recently viewed web pages.' },
      { name: 'Close button', desc: 'This button is used to close the Internet Explorer window.' },
    ];
    return (
      <div className="mt-4 space-y-4">
        <section className="rounded-[24px] border-[3px] border-[#6BB8FF] bg-gradient-to-r from-[#EBF5FF] via-white to-[#EEF7FF] p-4 shadow-sm">
          <span className="inline-block rounded-full bg-[#1E6DA8] px-3 py-0.5 font-display text-xs font-extrabold text-white">
            BrightPath Cool Tip
          </span>
          <p className="mt-2 text-[14.5px] leading-[1.65] text-[#1D3557]">
            Use the keyboard shortcut key <strong>Ctrl+T</strong> to open a new tab.
          </p>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#93C5FD] bg-[#EFF6FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold text-[#2E7D4F]">Navigation Buttons</h3>
          <ul className="mt-2 space-y-1.5 text-[14.5px] leading-[1.6] text-[#2D3748]">
            {navButtons.map((b) => (
              <li key={b.name} className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#DBEAFE]">
                <strong className="text-[#1E40AF]">{b.name}:</strong> {b.desc}
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#C4B5FD] bg-[#F5F3FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            TERMS RELATED TO THE INTERNET
          </h3>
          <img
            src="/images/comp5-www-hyperlink.svg"
            alt="Animated hyperlink jumping from one web page to another"
            className="mt-3 h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#DDD6FE]"
          />
          <div className="mt-3 space-y-2.5 text-[14.5px] leading-[1.65] text-[#2D3748]">
            <div className="rounded-xl bg-white p-3 ring-1 ring-[#DDD6FE]">
              <strong className="text-[#5B21B6]">World Wide Web:</strong> The World Wide Web (WWW)
              is a huge collection of interlinked pages. These pages are called web pages and
              contain text, pictures, audios and videos. You can use the Internet to locate these
              web pages. A web browser searches for any desired information in the World Wide Web.
              The World Wide Web is popularly known as the <strong>Web</strong>.
            </div>
            <div className="rounded-xl bg-white p-3 ring-1 ring-[#DDD6FE]">
              <strong className="text-[#1E40AF]">URL:</strong> A Uniform Resource Locator is the
              address of a World Wide Web page. It provides a way to locate something on the web.{' '}
              <strong>It is typed in small letters and without spaces.</strong>
            </div>
            <div className="rounded-xl bg-white p-3 ring-1 ring-[#DDD6FE]">
              <strong className="text-[#0F766E]">Net Surfing:</strong> Net surfing means to browse
              the internet using a web browser. It is also called web browsing. You surf the net
              by moving from one web page to another. This is possible because all the web pages
              are connected. They are linked together through <strong>hyperlinks</strong>.
            </div>
            <div className="rounded-xl bg-white p-3 ring-1 ring-[#DDD6FE]">
              <strong className="text-[#C2410C]">Hyperlink:</strong> A hyperlink is a highlighted
              text or graphic on a web page that you can click to jump to another location. When
              you move the cursor over a hyperlink, the arrow changes into a small hand pointing at
              the link. Clicking on a hyperlink can take you to another part of the same page. Or,
              it can take you to another page.
            </div>
          </div>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#FDBA74] bg-[#FFF7ED] p-4 shadow-sm">
          <span className="inline-block rounded-full bg-[#C2410C] px-3 py-0.5 font-display text-xs font-extrabold text-white">
            BrightPath Practice Time
          </span>
          <p className="mt-2 text-[14.5px] font-semibold text-[#7C2D12]">
            Let us open a web browser on the Internet.
          </p>
          <ol className="mt-1.5 list-decimal space-y-1 pl-5 text-[14px] text-[#2D3748]">
            <li>Click on a web browser on your computer (say Google Chrome).</li>
            <li>
              Type <code>www.animalplanet.com</code> in the address bar and press the Enter key.
            </li>
            <li>The web browser will display a web page.</li>
            <li>Click on any hyperlink to jump to another location.</li>
          </ol>
          <p className="mt-2 rounded-xl bg-white px-3 py-2 text-[14px] font-bold text-[#9A3412] ring-1 ring-[#FED7AA]">
            The first page that appears when you open a website is called its homepage.
          </p>
        </section>

        <section className="rounded-[24px] border-[3px] border-[#FCD34D] bg-[#FFFBEB] p-4 shadow-sm">
          <span className="inline-block rounded-full bg-[#B45309] px-3 py-0.5 font-display text-xs font-extrabold text-white">
            Info Box
          </span>
          <p className="mt-2 text-[14.5px] text-[#78350F]">
            The latest version of Google Chrome 68.0 was released on 14 April, 2018.
          </p>
        </section>
      </div>
    );
  }

  if (kind === 'ch5-search-engine') {
    const engines = [
      ['Google', 'www.google.com'],
      ['Bing', 'www.bing.com'],
      ['Ask', 'www.ask.com'],
      ['Yahoo Search', 'www.search.yahoo.com'],
      ['AOL Search', 'www.aol.com'],
      ['MSN search', 'www.msn.com'],
    ];
    return (
      <div className="mt-4 space-y-4">
        <section className="rounded-[26px] border-[3px] border-[#67E8F9] bg-[#ECFEFF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#2E7D4F]">
            SEARCH ENGINE
          </h3>
          <p className="mt-2 text-[15px] leading-[1.7] text-[#2D3748]">
            Suppose your teacher has given you an assignment on &lsquo;The seventh largest country
            in the world&rsquo;. To collect information on this, you would need to go to the school
            library to read books. But with the help of the Internet, you can search for
            information on any topic (Fig. 5.10). For this, you use a software called search
            engine.
          </p>
          <p className="mt-2 text-[15px] leading-[1.7] text-[#2D3748]">
            Websites that provide the facility of searching for information on various topics are
            known as search engines. A search engine has a search box in which you can type the
            word or phrase related to the information you want (Fig 5.10) Some popular search
            engines and their addresses are as follows:
          </p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {engines.map(([name, url]) => (
              <div
                key={name}
                className="flex items-center justify-between rounded-xl bg-white px-3 py-2 shadow-xs ring-1 ring-[#A5F3FC]"
              >
                <span className="font-extrabold text-[#0E7490]">{name}</span>
                <code className="text-xs font-bold text-[#475569]">{url}</code>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[24px] border-[3px] border-[#FCD34D] bg-[#FFFBEB] p-4 shadow-sm">
          <span className="inline-block rounded-full bg-[#B45309] px-3 py-0.5 font-display text-xs font-extrabold text-white">
            Info Box
          </span>
          <p className="mt-2 text-[14.5px] leading-[1.65] text-[#78350F]">
            The first search engine was named <strong>Archie</strong>. Veronica and Jughead are
            search tools. Archie, Veronica and Jughead are well-known comic characters.
          </p>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#A7F3D0] bg-[#ECFDF5] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold text-[#065F46]">
            Let&apos;s Review — State True (T) or False (F).
          </h3>
          <ol className="mt-2 space-y-1.5 text-[14px] text-[#1E293B]">
            <li className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#BBF7D0]">
              <strong>1.</strong> The address of a website is also called the Uniform Reverse
              Locator. — <strong>False</strong>
            </li>
            <li className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#BBF7D0]">
              <strong>2.</strong> The Favorites button deletes your favorite web pages. —{' '}
              <strong>False</strong>
            </li>
            <li className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#BBF7D0]">
              <strong>3.</strong> Tabs are used to open multiple websites at the same time. —{' '}
              <strong>True</strong>
            </li>
          </ol>
        </section>
      </div>
    );
  }

  if (kind === 'ch5-keywords-safety') {
    return (
      <div className="mt-4 space-y-4">
        <section className="rounded-[26px] border-[3px] border-[#67E8F9] bg-[#ECFEFF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold text-[#2E7D4F]">
            Keywords to collect Information
          </h3>
          <p className="mt-2 text-[14.5px] leading-[1.7] text-[#2D3748]">
            When you type a keyword (subject) in the search box, so many links appear! This is like
            searching for a needle in a haystack. So, you need to plan your search, otherwise you
            will keep on getting thousands of unwanted pages while searching. Keep the following
            points in mind while searching:
          </p>
          <img
            src="/images/comp5-search-operators.svg"
            alt="Animated AND, OR and NOT search operators"
            className="mt-3 h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#A5F3FC]"
          />
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[14.5px] leading-[1.6] text-[#2D3748]">
            <li>Spell the search words correctly.</li>
            <li>
              Do not rush into a search for information. First note down what it is you are
              searching for.
            </li>
            <li>Know what you are looking for. Be specific.</li>
            <li>
              If you want to look for information about the Code Red computer virus, do not just
              search for &ldquo;code&rdquo; or &ldquo;red&rdquo; or &ldquo;virus&rdquo;&mdash;try
              out all the terms together.
            </li>
            <li>
              Use <strong>AND, OR and NOT</strong> operators to make your search bigger or smaller.
              It is a good habit to type these words in upper case letters.
            </li>
          </ul>
          <div className="mt-3 space-y-2 text-[14px] text-[#1E293B]">
            <p className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#BFDBFE]">
              <strong>Example:</strong> If you type &lsquo;Asia AND tigers&rsquo; in the search
              box, you get information only on tigers from Asia. AND makes your search smaller.
            </p>
            <p className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#BBF7D0]">
              <strong>Example:</strong> If you type &lsquo;oceans OR rivers&rsquo; in the search
              box, you get information on oceans or rivers or both. OR makes your search larger.
            </p>
            <p className="rounded-xl bg-white px-3 py-2 ring-1 ring-[#FDE68A]">
              <strong>Example:</strong> If you type &lsquo;tables NOT chairs&rsquo;, you get
              information only on the first keyword&mdash;tables. NOT makes your search smaller.
            </p>
          </div>
        </section>

        <section className="rounded-[24px] border-[3px] border-[#6BB8FF] bg-gradient-to-r from-[#EBF5FF] via-white to-[#EEF7FF] p-4 shadow-sm">
          <span className="inline-block rounded-full bg-[#1E6DA8] px-3 py-0.5 font-display text-xs font-extrabold text-white">
            BrightPath Cool Tip
          </span>
          <p className="mt-2 text-[14.5px] leading-[1.65] text-[#1D3557]">
            You can use a plus sign (+) instead of AND and a minus sign (&minus;) instead of OR.{' '}
            <span className="text-xs font-semibold text-[#64748B]">
              (Note: in search engines, &minus; works like NOT.)
            </span>
          </p>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#FCA5A5] bg-[#FEF2F2] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold text-[#991B1B]">
            A Note on Responsible Browsing
          </h3>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[14.5px] leading-[1.6] text-[#7F1D1D]">
            <li>Always have a parent or an adult around when you are surfing the net.</li>
            <li>
              Don&apos;t post any personal information online &ndash; like your address, email
              address or mobile number.
            </li>
            <li>
              Check with your parents/guardians before downloading or installing software or doing
              anything that could harm your computer.
            </li>
          </ul>
        </section>
      </div>
    );
  }

  if (kind === 'ch5-flashback-lab') {
    const flashback = [
      'You must have a computer system with an Internet Service Provider, a modem and a web browser to connect to the Internet.',
      'An Internet Service Provider (ISP) is an organisation that provides Internet services.',
      'Internet Explorer comes pre-installed with the Windows operating system.',
      'A website is a collection of related/interlinked web pages.',
      'The address bar is the place where you type the address of the website.',
      'The address of a website is also called the Uniform Resource Locator.',
      'The first page of a website is called the homepage.',
      'The Favorites button helps to store favorite web pages that can be accessed later.',
      'The World Wide Web (WWW) is a huge collection of web pages.',
      'The web pages are linked together by hyperlinks.',
      'Some of the popular search engines Google, Bing, Ask, Yahoo and so on.',
    ];
    return (
      <div className="mt-4 space-y-4">
        <section className="rounded-[26px] border-[3px] border-[#FCD34D] bg-[#FFFBEB] p-4 shadow-sm">
          <span className="inline-block rounded-full bg-[#D97706] px-3 py-0.5 font-display text-xs font-extrabold uppercase tracking-wide text-white">
            Flashback
          </span>
          <img
            src="/images/comp5-flashback.svg"
            alt="Chapter 5 revision chips"
            className="mt-3 h-auto w-full rounded-2xl bg-white shadow-xs ring-1 ring-[#FDE68A]"
          />
          <ul className="mt-3 space-y-1.5 text-[14px] leading-[1.6] text-[#2D3748]">
            {flashback.map((f) => (
              <li
                key={f}
                className="flex items-start gap-2 rounded-xl bg-white px-3 py-1.5 ring-1 ring-[#FDE68A]"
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
          <div className="mt-3 space-y-2.5 text-[14px] leading-[1.6] text-[#2D3748]">
            <div className="rounded-2xl bg-white p-3 ring-1 ring-[#DDD6FE]">
              <strong>A.</strong> Search for information about &lsquo;The deepest point on the
              Earth&rsquo; using the Internet. Compile the information in a word document. Use
              proper formatting techniques you have learnt, wherever required.
            </div>
            <div className="rounded-2xl bg-white p-3 ring-1 ring-[#DDD6FE]">
              <strong>B.</strong> Use Internet to read these interesting facts about the new
              2000-rupee note.
              <ol className="mt-1 list-decimal pl-5">
                <li>
                  The new note will be of the size 66 mm × 166 mm, smaller than the old notes, and
                  it will be available in a magenta base colour.
                </li>
                <li>The new note will have the portrait of Mahatma Gandhi at the centre.</li>
              </ol>
            </div>
            <div className="rounded-2xl bg-white p-3 ring-1 ring-[#DDD6FE]">
              <p className="font-bold text-[#4C1D95]">
                C. Complete the crossword with the help of the clues given below.
              </p>
              <div className="mt-2 grid gap-2 sm:grid-cols-2 text-[13.5px]">
                <div>
                  <p className="font-extrabold text-[#6D28D9]">Across</p>
                  <p>2. Browser · 4. Internet Explorer · 5. Favorites · 6. Modem · 8. Network</p>
                </div>
                <div>
                  <p className="font-extrabold text-[#6D28D9]">Down</p>
                  <p>1. Search Engine · 3. Hyperlink · 7. URL</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-[26px] border-[3px] border-[#93C5FD] bg-[#EFF7FF] p-4 shadow-sm">
          <span className="inline-block rounded-full bg-[#1E6DA8] px-3 py-0.5 font-display text-xs font-extrabold text-white">
            Lab Activity
          </span>
          <p className="mt-2 text-[14.5px] font-bold text-[#1E3A8A]">
            A. Search for information about &lsquo;The first woman astronaut from India in
            space&rsquo; using the Internet and write a paragraph on it.
          </p>
          <ul className="mt-2 space-y-1 text-[13.5px] text-[#2D3748]">
            <li>
              <strong>Step 1.</strong> Type an appropriate phrase in the search box. For example,
              &lsquo;Who was the first woman astronaut from India in space&rsquo;?
            </li>
            <li>
              <strong>Step 2.</strong> Click on any one of the list of websites displayed.
            </li>
            <li>
              <strong>Step 3.</strong> The website opens. Read the information, make a note of
              important points from it and click on the Back button to see the list again.
            </li>
            <li>
              <strong>Step 4.</strong> Click on any other website to note down more information.
            </li>
            <li>
              <strong>Step 5.</strong> Write a paragraph in your notebook using the information
              collected from different websites. If you do not have internet facility on your
              computer, request for a demonstration from your teacher.
            </li>
          </ul>
        </section>

        <div className="grid gap-3 sm:grid-cols-2">
          <section className="rounded-[24px] border-2 border-[#C4B5FD] bg-[#F5F3FF] p-4 shadow-sm">
            <span className="inline-block rounded-full bg-[#6D28D9] px-3 py-0.5 font-display text-xs font-extrabold text-white">
              Group Discussion
            </span>
            <p className="mt-2 text-[14px] leading-[1.6] text-[#3B0764]">
              Use the Search Engine of your choice and find information on &lsquo;Planets and the
              Solar System&rsquo;. Make a board display on any one planet after discussion with
              your classmates.
            </p>
          </section>
          <section className="rounded-[24px] border-2 border-[#93C5FD] bg-[#EFF6FF] p-4 shadow-sm">
            <span className="inline-block rounded-full bg-[#1E6DA8] px-3 py-0.5 font-display text-xs font-extrabold text-white">
              Teacher&apos;s Notes
            </span>
            <p className="mt-2 text-[14px] leading-[1.6] text-[#1E3A8A]">
              Talk to the students about being safe online. They should be careful and should be
              able to protect their own privacy and that of their family, school, etc.
            </p>
          </section>
        </div>
      </div>
    );
  }

  // ch5-worksheet2
  return (
    <div className="mt-4 space-y-4">
      <section className="rounded-[26px] border-[3px] border-[#60A5FA] bg-[#EFF6FF] p-4 shadow-sm">
        <span className="inline-block rounded-full bg-[#1D4ED8] px-3 py-0.5 font-display text-xs font-extrabold text-white">
          WORKSHEET 2 · Based on chapters 3–5
        </span>

        <div className="mt-3 rounded-2xl bg-white p-3.5 ring-1 ring-[#BFDBFE]">
          <h4 className="font-display text-sm font-extrabold text-[#1E40AF]">
            A. Name the keys you will press to select the following.
          </h4>
          <ol className="mt-2 space-y-1 text-[14px] text-[#1E293B]">
            <li>1. text till the end of the line → <code>Shift + End</code></li>
            <li>2. text till the beginning of the line → <code>Shift + Home</code></li>
            <li>3. the entire document → <code>Ctrl + A</code></li>
            <li>4. one character to the right of the cursor → <code>Shift + Right Arrow</code></li>
            <li>5. text till one line down → <code>Shift + Down Arrow</code></li>
          </ol>
        </div>

        <div className="mt-3 rounded-2xl bg-white p-3.5 ring-1 ring-[#BFDBFE]">
          <h4 className="font-display text-sm font-extrabold text-[#1E40AF]">
            B. Number the steps in the correct order to print a document.
          </h4>
          <ol className="mt-2 space-y-1 text-[14px] text-[#1E293B]">
            <li><strong>Step 1:</strong> Click on the Print option of the File tab.</li>
            <li><strong>Step 2:</strong> Choose whether you want to print all the pages or a selected number of pages.</li>
            <li><strong>Step 3:</strong> Choose whether you want to print on one side or both sides of the paper.</li>
            <li><strong>Step 4:</strong> Type the number of copies you want in the Copies box.</li>
            <li><strong>Step 5:</strong> Click on Print to print the document.</li>
          </ol>
        </div>

        <div className="mt-3 rounded-2xl bg-white p-3.5 ring-1 ring-[#BFDBFE]">
          <h4 className="font-display text-sm font-extrabold text-[#1E40AF]">
            C. Functions, Tab and Group of icons
          </h4>
          <div className="mt-2 space-y-1.5 text-[13.5px] text-[#1E293B]">
            <p><strong>1. Font Color (A):</strong> Change the font color · <em>Home</em> → <em>Font</em></p>
            <p><strong>2. Align Left:</strong> Align the text to left · <em>Home</em> → <em>Paragraph</em></p>
            <p><strong>3. Copy:</strong> Copy text or object · <em>Home</em> → <em>Clipboard</em></p>
            <p><strong>4. Read Mode:</strong> Display the document in read mode · <em>View</em> → <em>Views</em></p>
          </div>
        </div>

        <div className="mt-3 rounded-2xl bg-white p-3.5 ring-1 ring-[#BFDBFE]">
          <h4 className="font-display text-sm font-extrabold text-[#1E40AF]">
            D. Rearrange the letters to form words related to the Internet.
          </h4>
          <div className="mt-2 grid gap-2 sm:grid-cols-2 text-[14px] text-[#1E293B]">
            <p>1. CRHEIA → <strong>ARCHIE</strong></p>
            <p>2. SWTEBIE → <strong>WEBSITE</strong></p>
            <p>3. HLYPERIKN → <strong>HYPERLINK</strong></p>
            <p>4. ARSCHE GENEIN → <strong>SEARCH ENGINE</strong></p>
          </div>
        </div>
      </section>
    </div>
  );
}
