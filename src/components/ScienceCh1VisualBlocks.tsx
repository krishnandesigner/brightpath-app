import type { VisualBlockKey } from '../types/domain';

interface ScienceCh1VisualBlockProps {
  kind: VisualBlockKey;
}

export function isSciCh1VisualBlock(kind: VisualBlockKey): boolean {
  return kind.startsWith('sci1-');
}

function LeafGlyph({ kind }: { kind: 'lotus' | 'papaya' | 'banana' | 'mango' | 'peepal' }) {
  if (kind === 'lotus') {
    return (
      <svg viewBox="0 0 100 84" className="h-16 w-20" aria-hidden="true">
        <path d="M50 76 L50 42" stroke="#2D7A32" strokeWidth="3.5" strokeLinecap="round" />
        <ellipse cx="38" cy="36" rx="22" ry="13" fill="#4BA84F" stroke="#235E26" strokeWidth="1.5" />
        <path d="M38 36 L60 32" stroke="#9EE09D" strokeWidth="1.5" />
        <ellipse cx="66" cy="54" rx="18" ry="10" fill="#5DBA5F" stroke="#235E26" strokeWidth="1.5" />
        <path d="M66 54 L66 76" stroke="#2D7A32" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="52" cy="40" r="2.2" fill="#235E26" />
        <path d="M38 36 L26 28 M38 36 L34 24 M38 36 L20 38 M38 36 L28 45 M38 36 L44 46" stroke="#92DB92" strokeWidth="1" opacity="0.7" />
      </svg>
    );
  }
  if (kind === 'papaya') {
    return (
      <svg viewBox="0 0 100 84" className="h-16 w-20" aria-hidden="true">
        <path
          d="M50 76 L50 48"
          stroke="#2E7D32"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M50 54 L41 56 L30 62 L35 50 L18 46 L31 38 L22 25 L39 30 L42 12 L50 24 L58 10 L62 30 L79 23 L70 38 L83 45 L66 50 L71 62 L59 56 Z"
          fill="#3E8E41"
          stroke="#1B5E20"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M50 52 L50 18 M50 48 L26 30 M50 48 L74 28 M50 50 L24 46 M50 50 L76 45"
          stroke="#A5E0A0"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (kind === 'banana') {
    return (
      <svg viewBox="0 0 100 84" className="h-16 w-20" aria-hidden="true">
        <path
          d="M14 68 C22 40, 48 22, 88 22 C82 52, 58 68, 14 68 Z"
          fill="#4CA64C"
          stroke="#1F6124"
          strokeWidth="1.5"
        />
        <path
          d="M14 68 C40 48, 62 34, 88 22"
          stroke="#C8F0BE"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M34 54 L26 36 M46 46 L42 28 M58 39 L58 24 M70 32 L72 22 M36 53 L48 60 M50 44 L63 51 M63 36 L75 40"
          stroke="#2E7D32"
          strokeWidth="1"
          opacity="0.55"
        />
      </svg>
    );
  }
  if (kind === 'mango') {
    return (
      <svg viewBox="0 0 100 84" className="h-16 w-20" aria-hidden="true">
        <path
          d="M50 42 C32 28, 16 28, 12 46 C26 52, 38 52, 50 42 Z"
          fill="#479C43"
          stroke="#1E5E1C"
          strokeWidth="1.5"
        />
        <path
          d="M50 42 C66 24, 82 26, 88 46 C74 52, 62 52, 50 42 Z"
          fill="#3E8E3A"
          stroke="#1E5E1C"
          strokeWidth="1.5"
        />
        <path
          d="M50 42 C34 52, 26 66, 36 74 C48 64, 52 54, 50 42 Z"
          fill="#55B151"
          stroke="#1E5E1C"
          strokeWidth="1.5"
        />
        <path
          d="M50 42 C64 52, 74 66, 62 74 C52 64, 50 54, 50 42 Z"
          fill="#4CA648"
          stroke="#1E5E1C"
          strokeWidth="1.5"
        />
        <circle cx="50" cy="42" r="3" fill="#2E5F2C" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 100 84" className="h-16 w-20" aria-hidden="true">
      <path d="M12 46 L26 45" stroke="#2E7D32" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M25 45 C25 22, 52 14, 72 30 C82 38, 88 43, 92 45 C88 47, 82 52, 72 60 C52 76, 25 68, 25 45 Z"
        fill="#44A346"
        stroke="#1B5E20"
        strokeWidth="1.5"
      />
      <path
        d="M25 45 L88 45 M36 45 L46 25 M48 45 L58 26 M60 45 L69 32 M36 45 L46 65 M48 45 L58 64 M60 45 L69 58"
        stroke="#B9F0B2"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function LabBoilBeakers({ leafColor = '#4CAF50', strip = false, coleus = false }: { leafColor?: string; strip?: boolean; coleus?: boolean }) {
  return (
    <svg viewBox="0 0 210 112" className="mx-auto h-auto w-full max-w-[230px]" aria-label="Boiling leaf in water and alcohol">
      {/* Left beaker: Water */}
      <rect x="14" y="20" width="60" height="58" rx="6" fill="#DBEAFE" stroke="#1E40AF" strokeWidth="2" />
      <path d="M14 28 Q28 24 44 28 T74 28" fill="none" stroke="#60A5FA" strokeWidth="2" />
      {/* Leaf inside left beaker */}
      {coleus ? (
        <g transform="translate(44 52) rotate(-15)">
          <ellipse cx="0" cy="0" rx="16" ry="11" fill="#3E8E41" stroke="#14532D" strokeWidth="1" />
          <ellipse cx="0" cy="0" rx="8" ry="5" fill="#FDE68A" opacity="0.9" />
        </g>
      ) : (
        <g transform="translate(44 52) rotate(-12)">
          <ellipse cx="0" cy="0" rx="16" ry="10" fill={leafColor} stroke="#14532D" strokeWidth="1" />
          {strip && <rect x="-5" y="-10" width="9" height="20" fill="#1F2937" />}
        </g>
      )}
      <text x="44" y="14" textAnchor="middle" fontSize="8" fontWeight="800" fill="#1E3A8A">WATER</text>
      {/* Flame under left beaker */}
      <path d="M36 96 C36 86, 44 80, 44 80 C44 80, 52 86, 52 96 Z" fill="#F59E0B" className="animate-pulse" />
      <path d="M40 96 C40 90, 44 86, 44 86 C44 86, 48 90, 48 96 Z" fill="#FEF08A" />
      <rect x="40" y="96" width="8" height="12" rx="1" fill="#64748B" />
      <line x1="16" y1="80" x2="72" y2="80" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />

      {/* Right beaker: Water bath + Alcohol test tube */}
      <rect x="112" y="20" width="66" height="58" rx="6" fill="#DBEAFE" stroke="#1E40AF" strokeWidth="2" />
      <path d="M112 28 Q128 24 145 28 T178 28" fill="none" stroke="#60A5FA" strokeWidth="2" />
      {/* Test tube containing alcohol */}
      <rect x="133" y="6" width="24" height="62" rx="12" fill="#FEF3C7" stroke="#92400E" strokeWidth="1.8" />
      <ellipse cx="145" cy="48" rx="7" ry="12" fill={coleus ? '#B4D484' : '#86EFAC'} stroke="#166534" strokeWidth="1" />
      {strip && <rect x="138" y="44" width="14" height="7" fill="#1F2937" />}
      <line x1="158" y1="12" x2="196" y2="12" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
      <text x="193" y="34" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#92400E">ALCOHOL</text>
      <text x="193" y="62" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#1E3A8A">WATER</text>
      {/* Flame under right beaker */}
      <path d="M137 96 C137 86, 145 80, 145 80 C145 80, 153 86, 153 96 Z" fill="#F59E0B" className="animate-pulse" />
      <path d="M141 96 C141 90, 145 86, 145 86 C145 86, 149 90, 149 96 Z" fill="#FEF08A" />
      <rect x="141" y="96" width="8" height="12" rx="1" fill="#64748B" />
      <line x1="114" y1="80" x2="176" y2="80" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function ColdWashAndIodine({ resultMode }: { resultMode: 'full' | 'strip' | 'coleus' }) {
  return (
    <svg viewBox="0 0 210 100" className="mx-auto h-auto w-full max-w-[230px]" aria-label="Wash in cold water and add iodine drops">
      {/* Cold water beaker */}
      <text x="46" y="14" textAnchor="middle" fontSize="8" fontWeight="800" fill="#0E7490">COLD WATER</text>
      <rect x="18" y="20" width="56" height="54" rx="6" fill="#ECFEFF" stroke="#0891B2" strokeWidth="2" />
      <ellipse cx="46" cy="50" rx="16" ry="10" fill={resultMode === 'coleus' ? '#9EC97E' : '#C8E6C9'} stroke="#2E7D32" strokeWidth="1" />
      {resultMode === 'strip' && <rect x="41" y="40" width="9" height="20" fill="#94A3B8" />}
      {resultMode === 'coleus' && <ellipse cx="46" cy="50" rx="7" ry="4" fill="#FEF3C7" />}

      {/* Arrow */}
      <path d="M84 48 L104 48" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M98 43 L105 48 L98 53" fill="none" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Iodine petri dish */}
      <text x="155" y="14" textAnchor="middle" fontSize="8" fontWeight="800" fill="#5B21B6">IODINE</text>
      {/* Dropper */}
      <path d="M168 18 L156 36 L152 33 L164 15 Z" fill="#A855F7" stroke="#581C87" strokeWidth="1.2" />
      <circle cx="151" cy="44" r="2.6" fill="#6D28D9" className="animate-bounce" />
      {/* Dish */}
      <ellipse cx="155" cy="72" rx="40" ry="16" fill="#EDE9FE" stroke="#6D28D9" strokeWidth="2" />
      {resultMode === 'full' && (
        <ellipse cx="155" cy="71" rx="22" ry="10" fill="#1E1B4B" stroke="#0F172A" strokeWidth="1" />
      )}
      {resultMode === 'strip' && (
        <g>
          <ellipse cx="155" cy="71" rx="22" ry="10" fill="#1E1B4B" stroke="#0F172A" strokeWidth="1" />
          <rect x="148" y="61" width="14" height="20" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1" />
        </g>
      )}
      {resultMode === 'coleus' && (
        <g>
          <ellipse cx="155" cy="71" rx="22" ry="10" fill="#1E1B4B" stroke="#0F172A" strokeWidth="1" />
          <ellipse cx="155" cy="71" rx="10" ry="5" fill="#FEF3C7" stroke="#B45309" strokeWidth="1" />
        </g>
      )}
    </svg>
  );
}

export function ScienceCh1VisualBlock({ kind }: ScienceCh1VisualBlockProps) {
  if (kind === 'sci1-get-set-go') {
    return (
      <div className="mt-4 space-y-5">
        {/* Opening text + Fig 1.1 */}
        <section className="rounded-[26px] border-[3px] border-[#BBF7D0] bg-white p-4 shadow-sm">
          <p className="text-[15.5px] leading-[1.75] text-[#2D3748]">
            How green and beautiful is this tree! It is full of green leaves. Why are leaves green?
            Why do most plants and trees have green leaves?{' '}
            <strong className="rounded bg-[#DCFCE7] px-1.5 py-0.5 text-[#14532D]">
              The presence of a substance called chlorophyll makes a leaf green.
            </strong>{' '}
            Only green leaves can make food for the plant or the tree since they contain
            chlorophyll. Green leaves need air, water and sunlight to prepare food.
          </p>
          <div className="mt-4 overflow-hidden rounded-2xl border border-[#DCFCE7] bg-[#FAFDF9] p-2">
            <img
              src="/images/sci-ch1-banyan.jpg"
              alt="A lush green banyan tree with hanging prop roots"
              className="mx-auto block h-auto max-h-[300px] w-full rounded-xl object-contain"
            />
            <p className="mt-2 text-center text-xs font-extrabold text-[#166534]">
              Fig. 1.1 A banyan tree
            </p>
          </div>
        </section>

        {/* Food For Plants */}
        <section className="rounded-[26px] border-[3px] border-[#FDE68A] bg-[#FFFBEB] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#92400E]">
            FOOD FOR PLANTS
          </h3>
          <p className="mt-2 text-[15.5px] leading-[1.75] text-[#2D3748]">
            A plant takes in water from the soil and carbon dioxide from the air. In the presence
            of sunlight, the green leaves change air and water into food in the form of{' '}
            <strong className="rounded bg-[#FEF3C7] px-1.5 py-0.5 text-[#92400E]">sugar</strong>.
            Sunlight provides energy to these leaves for preparing food. Hence,{' '}
            <strong>water, carbon dioxide, chlorophyll and sunlight</strong> are needed by leaves
            to prepare food.
          </p>
          <p className="mt-2.5 text-[15.5px] leading-[1.75] text-[#2D3748]">
            &lsquo;Photo&rsquo; means light and &lsquo;synthesis&rsquo; means putting together.
            Since sunlight is required to put water and carbon dioxide together to prepare food,
            this process is called{' '}
            <strong className="rounded bg-[#DCFCE7] px-1.5 py-0.5 text-[#14532D]">
              photosynthesis
            </strong>
            .
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              { emoji: '💧', label: 'Water', bg: 'bg-[#EFF6FF] text-[#1D4ED8]' },
              { emoji: '💨', label: 'Carbon Dioxide', bg: 'bg-[#F3F4F6] text-[#374151]' },
              { emoji: '🍃', label: 'Chlorophyll', bg: 'bg-[#ECFDF5] text-[#047857]' },
              { emoji: '☀️', label: 'Sunlight', bg: 'bg-[#FEF3C7] text-[#B45309]' },
            ].map((req) => (
              <div
                key={req.label}
                className={`flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold ${req.bg}`}
              >
                <span>{req.emoji}</span>
                <span>{req.label}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (kind === 'sci1-food-leaf') {
    const storedParts = [
      { name: 'MANGO', part: '(FRUIT)', emoji: '🥭', bg: '#FFF7ED', border: '#FDBA74', text: '#9A3412' },
      { name: 'SPINACH', part: '(LEAVES)', emoji: '🥬', bg: '#F0FDF4', border: '#86EFAC', text: '#166534' },
      { name: 'PEAS', part: '(SEEDS)', emoji: '🫛', bg: '#ECFDF5', border: '#6EE7B7', text: '#065F46' },
      { name: 'CARROT', part: '(ROOT)', emoji: '🥕', bg: '#FFF1E6', border: '#FDBA74', text: '#C2410C' },
      { name: 'SUGARCANE', part: '(STEM)', emoji: '🎋', bg: '#FEFCE8', border: '#FDE047', text: '#854D0E' },
    ];
    return (
      <div className="mt-4 space-y-5">
        {/* Fig 1.2 Photosynthesis */}
        <section className="rounded-[26px] border-[3px] border-[#93C5FD] bg-[#EFF6FF] p-4 shadow-sm">
          <div className="mx-auto max-w-[440px] rounded-2xl bg-white p-3 shadow-xs ring-1 ring-[#BFDBFE]">
            <svg viewBox="0 0 380 215" className="h-auto w-full" aria-label="Photosynthesis diagram">
              {/* Sun rays */}
              <g className="origin-[280px_42px]">
                {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
                  <line
                    key={deg}
                    x1="280"
                    y1="42"
                    x2={280 + Math.cos((deg * Math.PI) / 180) * 34}
                    y2={42 + Math.sin((deg * Math.PI) / 180) * 34}
                    stroke="#FACC15"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    opacity="0.7"
                  />
                ))}
                <circle cx="280" cy="42" r="22" fill="#FDE047" stroke="#EAB308" strokeWidth="2.5" />
              </g>
              <line x1="258" y1="62" x2="205" y2="112" stroke="#F59E0B" strokeWidth="3.5" strokeDasharray="6 4" className="animate-pulse" />
              <text x="315" y="96" fontSize="12" fontWeight="800" fill="#B45309">SUNLIGHT</text>

              {/* Green leaf */}
              <path
                d="M52 108 C92 78, 175 74, 232 102 C258 116, 266 142, 262 152 C215 156, 150 156, 102 134 C82 124, 65 116, 52 108 Z"
                fill="#4CAF50"
                stroke="#1B5E20"
                strokeWidth="2.5"
              />
              <path d="M52 108 C120 112, 190 126, 260 150" stroke="#C8F0BE" strokeWidth="3" fill="none" />
              <path d="M128 118 L156 96 M168 125 L196 104 M136 121 L120 138 M178 130 L166 148" stroke="#A5E0A0" strokeWidth="1.5" />
              {/* Stem */}
              <path d="M260 150 C272 156, 276 174, 272 198" stroke="#2E7D32" strokeWidth="9" strokeLinecap="round" fill="none" />

              {/* Carbon dioxide in */}
              <text x="16" y="42" fontSize="12" fontWeight="800" fill="#B91C1C">CARBON DIOXIDE</text>
              <path d="M112 46 Q155 56 174 104" stroke="#DC2626" strokeWidth="2.5" fill="none" strokeDasharray="5 3" />
              <path d="M167 98 L175 106 L178 95" fill="none" stroke="#DC2626" strokeWidth="2.5" strokeLinecap="round" />

              {/* Oxygen out */}
              <text x="58" y="185" fontSize="12" fontWeight="800" fill="#0F766E">OXYGEN</text>
              <path d="M180 138 Q152 158 116 174" stroke="#0D9488" strokeWidth="2.5" fill="none" strokeDasharray="5 3" />
              <path d="M124 166 L114 175 L127 177" fill="none" stroke="#0D9488" strokeWidth="2.5" strokeLinecap="round" />

              {/* Water up */}
              <text x="292" y="186" fontSize="12" fontWeight="800" fill="#1D4ED8">WATER</text>
              <path d="M284 190 L282 152 L248 138" stroke="#2563EB" strokeWidth="2.5" fill="none" strokeDasharray="5 3" />
              <path d="M256 135 L246 137 L253 145" fill="none" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>
          <p className="mt-2.5 text-center text-xs font-extrabold text-[#1E3A8A]">
            Fig. 1.2 Green leaves need water, carbon dioxide (air) and sunlight to prepare food.
          </p>
        </section>

        {/* Parts of a Leaf + Fig 1.3 Stoma */}
        <section className="grid gap-4 rounded-[26px] border-[3px] border-[#86EFAC] bg-[#F0FDF4] p-4 shadow-sm sm:grid-cols-[1.25fr_1fr] sm:items-center">
          <div className="space-y-3">
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#166534]">
              PARTS OF A LEAF
            </h3>
            <p className="text-[15px] leading-[1.7] text-[#2D3748]">
              Take a peepal leaf. Observe the lower surface of the leaf. You will see a{' '}
              <strong>main vein</strong> running along the centre of the leaf. It has a number of
              side veins. The main vein is called{' '}
              <strong className="rounded bg-[#DCFCE7] px-1.5 py-0.5 text-[#14532D]">midrib</strong>.
              It is formed by a double pipeline of cells. One pipeline carries water and minerals to
              all the cells of the leaf. The other carries prepared food from the green cells to the
              other parts of the plant.
            </p>
            <p className="text-[15px] leading-[1.7] text-[#2D3748]">
              On the underside of a leaf are tiny pores called{' '}
              <strong className="rounded bg-[#DCFCE7] px-1.5 py-0.5 text-[#14532D]">stomata</strong>{' '}
              (singular, stoma). During photosynthesis, a leaf takes in carbon dioxide and gives out
              oxygen and water vapour through the stomata.
            </p>
          </div>
          <div className="rounded-2xl border border-[#BBF7D0] bg-white p-3 text-center shadow-xs">
            <svg viewBox="0 0 200 140" className="mx-auto h-auto w-full max-w-[190px]" aria-label="Stoma seen through a microscope">
              {/* Outer surrounding cells */}
              <path
                d="M46 28 C78 12, 118 14, 144 36 C168 58, 162 102, 134 118 C100 134, 58 128, 36 102 C18 76, 20 42, 46 28 Z"
                fill="#A3E635"
                stroke="#365314"
                strokeWidth="2"
              />
              {/* Left guard cell */}
              <path
                d="M90 36 C60 36, 48 98, 90 104 C82 88, 82 52, 90 36 Z"
                fill="#4D7C0F"
                stroke="#1A2E05"
                strokeWidth="2"
              />
              {/* Right guard cell */}
              <path
                d="M96 36 C126 36, 138 98, 96 104 C104 88, 104 52, 96 36 Z"
                fill="#4D7C0F"
                stroke="#1A2E05"
                strokeWidth="2"
              />
              {/* Inner pore (stoma) */}
              <ellipse cx="93" cy="70" rx="8" ry="26" fill="#FFFFFF" stroke="#1A2E05" strokeWidth="1.5" />
              {/* Chloroplasts */}
              <circle cx="72" cy="54" r="3" fill="#166534" />
              <circle cx="68" cy="72" r="3" fill="#166534" />
              <circle cx="74" cy="88" r="3" fill="#166534" />
              <circle cx="114" cy="54" r="3" fill="#166534" />
              <circle cx="118" cy="72" r="3" fill="#166534" />
              <circle cx="112" cy="88" r="3" fill="#166534" />
              {/* Pointer line */}
              <line x1="93" y1="68" x2="152" y2="68" stroke="#1F2937" strokeWidth="1.8" />
              <text x="155" y="72" fontSize="11" fontWeight="800" fill="#1F2937">STOMA</text>
            </svg>
            <p className="mt-1.5 text-[11px] font-extrabold text-[#166534]">
              Fig. 1.3 A stoma as seen through a microscope
            </p>
          </div>
        </section>

        {/* How do plants use their food + Fig 1.4 */}
        <section className="rounded-[26px] border-[3px] border-[#FDBA74] bg-[#FFF7ED] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#9A3412]">
            HOW DO PLANTS USE THEIR FOOD?
          </h3>
          <p className="mt-2 text-[15px] leading-[1.7] text-[#2D3748]">
            The food prepared by plants is in the form of simple sugar. It is used in a number of
            ways by the plant.
          </p>
          <ul className="mt-2 space-y-1.5 pl-4 text-[15px] leading-relaxed text-[#2D3748] list-disc">
            <li>It is used to get energy.</li>
            <li>Some of it is used for growth.</li>
            <li>
              Extra food is stored in the form of <strong>starch</strong> in leaves, stems or roots.
            </li>
          </ul>
          <p className="mt-2 text-[15px] text-[#2D3748]">
            We eat that part of a plant which has food stored in it (Fig. 1.4).
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
            {storedParts.map((item) => (
              <div
                key={item.name}
                style={{ backgroundColor: item.bg, borderColor: item.border }}
                className="flex flex-col items-center rounded-2xl border-2 px-2 py-3 text-center shadow-xs"
              >
                <span className="text-4xl" role="img" aria-label={item.name}>
                  {item.emoji}
                </span>
                <span style={{ color: item.text }} className="mt-1.5 font-display text-[11.5px] font-extrabold">
                  {item.name}
                </span>
                <span className="text-[10.5px] font-bold text-[#4B5563]">{item.part}</span>
              </div>
            ))}
          </div>
          <p className="mt-2.5 text-center text-xs font-extrabold text-[#9A3412]">
            Fig. 1.4 Food is stored in the fruits, leaves, seeds, roots or stems of plants.
          </p>
        </section>
      </div>
    );
  }

  if (kind === 'sci1-unusual-exp1') {
    return (
      <div className="mt-4 space-y-5">
        {/* Checkpoint teaser (NO spoiled answers!) */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-dashed border-[#86EFAC] bg-[#F0FDF4] px-4 py-3">
          <p className="text-[13.5px] font-extrabold text-[#166534]">
            🦉 Checkpoint (Page 110): Test your knowledge on photosynthesis, main vein, stomata &amp; starch!
          </p>
          <span className="rounded-full bg-[#059669] px-3 py-1 text-[11px] font-extrabold text-white">
            Try in Activities → CP
          </span>
        </div>

        {/* Fig 1.5 Unusual Plants */}
        <section className="rounded-[26px] border-[3px] border-[#C4B5FD] bg-[#F5F3FF] p-4 shadow-sm">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#5B21B6]">
            SOME UNUSUAL PLANTS
          </h3>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { emoji: '🌵', label: 'CACTUS', note: 'Food made in green stem' },
              { emoji: '🦠', label: 'MOULDS', note: 'Non-green plant' },
              { emoji: '🍂', label: 'CROTON', note: 'Red hides chlorophyll' },
              { emoji: '🍄', label: 'MUSHROOMS', note: 'Non-green plant' },
            ].map((p) => (
              <div
                key={p.label}
                className="flex flex-col items-center rounded-2xl border border-[#DDD6FE] bg-white p-3 text-center shadow-xs"
              >
                <span className="text-4xl" aria-hidden="true">{p.emoji}</span>
                <span className="mt-1 font-display text-xs font-extrabold text-[#5B21B6]">{p.label}</span>
                <span className="mt-0.5 text-[10.5px] font-semibold text-[#6B7280]">{p.note}</span>
              </div>
            ))}
          </div>
          <p className="mt-2 text-center text-xs font-extrabold text-[#5B21B6]">
            Fig. 1.5 Some unusual plants
          </p>
          <div className="mt-3 space-y-2.5 text-[15px] leading-[1.7] text-[#2D3748]">
            <p>
              Some plants like the <strong>cactus</strong> do not have leaves. Where, then, is their
              food made? It is made in their green stems.
            </p>
            <p>
              <strong>Moulds and mushrooms</strong> are <strong>non-green plants</strong>. They do
              not have chlorophyll. They cannot make their food. They get their food from dead and
              decaying plants and animals.
            </p>
            <p>
              The leaves of some plants like the <strong>croton</strong> have chlorophyll, but they
              appear dark red. This is because of the presence of a red substance that hides the
              green chlorophyll.
            </p>
            <p>
              Does photosynthesis take place in such leaves? Yes, it does, because chlorophyll is
              present.
            </p>
          </div>
        </section>

        {/* Experiment 1 */}
        <section className="rounded-[26px] border-[3px] border-[#93C5FD] bg-[#EFF6FF] p-4 shadow-sm">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#1D4ED8] px-3 py-0.5 font-display text-[11px] font-extrabold text-white">
              EXPERIMENT 1
            </span>
            <h3 className="font-display text-[15px] font-extrabold text-[#1E3A8A]">
              Does a green leaf have starch?
            </h3>
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-white p-3 ring-1 ring-[#BFDBFE]">
              <span className="text-[11px] font-extrabold text-[#1D4ED8]">STEP 1</span>
              <div className="my-2 flex justify-center">
                <LeafGlyph kind="peepal" />
              </div>
              <p className="text-[13.5px] font-medium text-[#374151]">
                Pick a fallen green leaf of a healthy plant.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-3 ring-1 ring-[#BFDBFE]">
              <span className="text-[11px] font-extrabold text-[#1D4ED8]">STEP 2</span>
              <LabBoilBeakers />
              <p className="mt-1 text-[13.5px] font-medium text-[#374151]">
                Bleach the leaf by first boiling it in water and then boiling it in alcohol.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-3 ring-1 ring-[#BFDBFE] sm:col-span-2">
              <div className="flex justify-between text-[11px] font-extrabold text-[#1D4ED8]">
                <span>STEP 3</span>
                <span>STEP 4</span>
              </div>
              <ColdWashAndIodine resultMode="full" />
              <div className="mt-1 grid gap-2 text-[13.5px] font-medium text-[#374151] sm:grid-cols-2">
                <p>Wash it in cold water.</p>
                <p>Add a few drops of iodine.</p>
              </div>
            </div>
          </div>
          <div className="mt-3 rounded-2xl border border-[#86EFAC] bg-[#F0FDF4] px-3.5 py-2.5 text-[14px] text-[#14532D]">
            <strong>CONCLUSION:</strong> When you add iodine to the bleached leaf, it turns
            blue-black. This shows that starch is present in a green leaf.
          </div>
        </section>
      </div>
    );
  }

  if (kind === 'sci1-exp2-exp3') {
    return (
      <div className="mt-4 space-y-5">
        {/* Experiment 2 */}
        <section className="rounded-[26px] border-[3px] border-[#FDE68A] bg-[#FFFBEB] p-4 shadow-sm">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#D97706] px-3 py-0.5 font-display text-[11px] font-extrabold text-white">
              EXPERIMENT 2
            </span>
            <h3 className="font-display text-[15px] font-extrabold text-[#92400E]">
              Is sunlight needed for photosynthesis?
            </h3>
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-white p-3 ring-1 ring-[#FDE68A]">
              <span className="text-[11px] font-extrabold text-[#B45309]">STEP 1</span>
              <div className="my-2 flex items-center justify-center rounded-xl bg-[#1E293B] py-4 text-4xl">
                🪴
              </div>
              <p className="text-[13.5px] font-medium text-[#374151]">
                Take a healthy potted plant and keep it in the dark for about twenty-four hours.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-3 ring-1 ring-[#FDE68A]">
              <span className="text-[11px] font-extrabold text-[#B45309]">STEP 2</span>
              <div className="my-2 flex items-center justify-center gap-2 rounded-xl bg-[#FEF9C3] py-4">
                <span className="text-4xl">🪴</span>
                <span className="rounded bg-[#1F2937] px-2 py-0.5 text-[10px] font-extrabold text-white">
                  BLACK PAPER
                </span>
                <span className="text-3xl animate-pulse">☀️</span>
              </div>
              <p className="text-[13.5px] font-medium text-[#374151]">
                Cover one of its leaves partly with a strip of black paper. Keep the plant out in
                the sunlight for four to five hours.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-3 ring-1 ring-[#FDE68A]">
              <span className="text-[11px] font-extrabold text-[#B45309]">STEP 3</span>
              <LabBoilBeakers strip />
              <p className="mt-1 text-[13.5px] font-medium text-[#374151]">
                Bleach the covered leaf by first boiling it in water and then in alcohol.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-3 ring-1 ring-[#FDE68A]">
              <span className="text-[11px] font-extrabold text-[#B45309]">STEP 4</span>
              <ColdWashAndIodine resultMode="strip" />
              <p className="mt-1 text-[13.5px] font-medium text-[#374151]">
                Wash it in cold water. Add a few drops of iodine.
              </p>
            </div>
          </div>
          <div className="mt-3 rounded-2xl border border-[#86EFAC] bg-[#F0FDF4] px-3.5 py-2.5 text-[14px] text-[#14532D]">
            <strong>CONCLUSION:</strong> The part of the leaf that was covered with black paper does
            not turn blue-black. This part of the leaf does not contain starch, because it did not
            get any sunlight. So, sunlight is needed for photosynthesis.
          </div>
        </section>

        {/* Experiment 3 */}
        <section className="rounded-[26px] border-[3px] border-[#86EFAC] bg-[#F0FDF4] p-4 shadow-sm">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#059669] px-3 py-0.5 font-display text-[11px] font-extrabold text-white">
              EXPERIMENT 3
            </span>
            <h3 className="font-display text-[15px] font-extrabold text-[#166534]">
              Is chlorophyll needed for photosynthesis?
            </h3>
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-white p-3 ring-1 ring-[#BBF7D0]">
              <span className="text-[11px] font-extrabold text-[#047857]">STEP 1</span>
              <div className="my-2 flex items-center justify-center gap-3 py-2">
                <svg viewBox="0 0 90 60" className="h-14 w-20" aria-label="Coleus leaf">
                  <path d="M8 32 C18 8, 56 6, 82 30 C56 54, 18 52, 8 32 Z" fill="#2E7D32" stroke="#14532D" strokeWidth="2" />
                  <path d="M24 31 C32 18, 52 18, 62 30 C52 42, 32 42, 24 31 Z" fill="#FDE68A" stroke="#92400E" strokeWidth="1" />
                </svg>
                <div className="rounded border-2 border-[#64748B] bg-[#F8FAFC] p-1">
                  <svg viewBox="0 0 70 44" className="h-10 w-16" aria-label="Paper outline">
                    <path d="M6 22 C16 6, 44 6, 64 22 C44 38, 16 38, 6 22 Z" fill="none" stroke="#334155" strokeWidth="1.5" strokeDasharray="3 2" />
                    <path d="M20 22 C28 14, 42 14, 48 22 C42 30, 28 30, 20 22 Z" fill="none" stroke="#92400E" strokeWidth="1.2" />
                  </svg>
                </div>
              </div>
              <p className="text-[13.5px] font-medium text-[#374151]">
                Take a coleus leaf. Draw its outline on a sheet of paper. Mark the green and
                non-green areas.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-3 ring-1 ring-[#BBF7D0]">
              <span className="text-[11px] font-extrabold text-[#047857]">STEP 2</span>
              <LabBoilBeakers coleus />
              <p className="mt-1 text-[13.5px] font-medium text-[#374151]">
                Bleach the leaf by first boiling it in water and then boiling it in alcohol.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-3 ring-1 ring-[#BBF7D0]">
              <span className="text-[11px] font-extrabold text-[#047857]">STEP 3</span>
              <ColdWashAndIodine resultMode="coleus" />
              <p className="mt-1 text-[13.5px] font-medium text-[#374151]">
                Wash it in cold water. Add a few drops of iodine.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-3 ring-1 ring-[#BBF7D0]">
              <span className="text-[11px] font-extrabold text-[#047857]">STEP 4</span>
              <div className="my-2 flex items-center justify-center gap-3 py-2">
                <svg viewBox="0 0 90 60" className="h-14 w-20" aria-label="Leaf after iodine test">
                  <path d="M8 32 C18 8, 56 6, 82 30 C56 54, 18 52, 8 32 Z" fill="#1E1B4B" stroke="#0F172A" strokeWidth="2" />
                  <path d="M24 31 C32 18, 52 18, 62 30 C52 42, 32 42, 24 31 Z" fill="#FEF3C7" stroke="#B45309" strokeWidth="1" />
                </svg>
                <svg viewBox="0 0 90 60" className="h-14 w-20" aria-label="Original green leaf">
                  <path d="M8 32 C18 8, 56 6, 82 30 C56 54, 18 52, 8 32 Z" fill="#2E7D32" stroke="#14532D" strokeWidth="2" />
                  <path d="M24 31 C32 18, 52 18, 62 30 C52 42, 32 42, 24 31 Z" fill="#FDE68A" stroke="#92400E" strokeWidth="1" />
                </svg>
              </div>
              <p className="text-[13.5px] font-medium text-[#374151]">
                With the help of the paper outline, find out which parts of the leaf turn
                blue-black.
              </p>
            </div>
          </div>
          <div className="mt-3 rounded-2xl border border-[#86EFAC] bg-[#DCFCE7] px-3.5 py-2.5 text-[14px] text-[#14532D]">
            <strong>CONCLUSION:</strong> The parts of the leaf which are green in colour show the
            presence of starch. This shows that the green substance, that is chlorophyll, is needed
            for photosynthesis.
          </div>
        </section>
      </div>
    );
  }

  if (kind === 'sci1-energy-balance') {
    return (
      <div className="mt-4 space-y-5">
        {/* Fig 1.6 Interdependence */}
        <section className="rounded-[26px] border-[3px] border-[#93C5FD] bg-[#EFF6FF] p-4 shadow-sm">
          <div className="relative overflow-hidden rounded-2xl border border-[#BFDBFE] bg-white p-2">
            <div className="relative mx-auto w-full">
              <img
                src="/images/sci-ch1-energy-scene.jpg"
                alt="Tree, grass, goat and child depending on one another"
                className="block h-auto w-full rounded-xl object-contain"
              />
              <svg
                viewBox="0 0 1000 562"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                {/* Sun badge */}
                <circle cx="96" cy="72" r="44" fill="#FDE047" stroke="#EAB308" strokeWidth="4" className="animate-pulse" />
                <text x="96" y="79" textAnchor="middle" fontSize="22" fontWeight="900" fill="#713F12">SUN</text>

                {/* Labels */}
                <text x="58" y="250" fontSize="20" fontWeight="900" fill="#166534">TREE</text>
                <text x="480" y="542" textAnchor="middle" fontSize="19" fontWeight="900" fill="#166534">GRASS</text>
                <text x="515" y="295" textAnchor="middle" fontSize="20" fontWeight="900" fill="#78350F">GOAT</text>
                <text x="850" y="160" textAnchor="middle" fontSize="20" fontWeight="900" fill="#1E3A8A">HUMAN</text>

                {/* Curved arrow: Carbon dioxide from Human & Goat back to Tree */}
                <path
                  d="M845 112 Q610 18 355 152"
                  fill="none"
                  stroke="#3B82F6"
                  strokeWidth="12"
                  strokeLinecap="round"
                  opacity="0.88"
                />
                <polygon points="338,162 365,134 373,166" fill="#3B82F6" />
                <text x="612" y="56" textAnchor="middle" fontSize="17" fontWeight="900" fill="#1E3A8A">
                  CARBON DIOXIDE
                </text>

                {/* Branch arrow from Goat up to Tree */}
                <path
                  d="M495 256 Q442 204 372 178"
                  fill="none"
                  stroke="#60A5FA"
                  strokeWidth="9"
                  strokeLinecap="round"
                  opacity="0.88"
                />

                {/* Bottom curved arrow: Food and Oxygen from Tree/Grass to Goat & Human */}
                <path
                  d="M275 508 Q575 538 835 486"
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="12"
                  strokeLinecap="round"
                  opacity="0.88"
                />
                <polygon points="854,482 825,470 830,502" fill="#10B981" />
                <text x="556" y="514" textAnchor="middle" fontSize="16.5" fontWeight="900" fill="#FFFFFF">
                  FOOD AND OXYGEN
                </text>
              </svg>
            </div>
            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
              <div className="flex items-center gap-2 rounded-xl bg-[#ECFDF5] px-3 py-2 text-xs font-extrabold text-[#065F46]">
                <span className="text-base">🌿 → 🐐 / 👦</span>
                <span>FOOD AND OXYGEN from plants to animals &amp; humans</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-[#EFF6FF] px-3 py-2 text-xs font-extrabold text-[#1E40AF]">
                <span className="text-base">🐐 / 👦 → 🌿</span>
                <span>CARBON DIOXIDE from animals &amp; humans to plants</span>
              </div>
            </div>
          </div>
          <p className="mt-2 text-center text-xs font-extrabold text-[#1E3A8A]">
            Fig. 1.6 Plants, animals and humans depend on one another.
          </p>
        </section>

        {/* Energy Flow + Animals, Plants and Humans */}
        <section className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-[24px] border-[3px] border-[#FDE68A] bg-[#FFFBEB] p-4 shadow-sm">
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#92400E]">
              ENERGY FLOW IN LIVING THINGS
            </h3>
            <p className="mt-2 text-[14.5px] leading-[1.7] text-[#2D3748]">
              We need energy for every activity we do. This energy comes from food. This food is
              prepared by green plants. Green plants trap the sun&rsquo;s energy during
              photosynthesis to prepare food. This energy is passed on to humans and animals when
              they eat the plants. This way energy flows from the sun to plants and then to animals
              and human beings.
            </p>
          </div>
          <div className="rounded-[24px] border-[3px] border-[#86EFAC] bg-[#F0FDF4] p-4 shadow-sm">
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#166534]">
              ANIMALS, PLANTS AND HUMANS DEPEND ON EACH OTHER
            </h3>
            <p className="mt-2 text-[14.5px] leading-[1.7] text-[#2D3748]">
              Animals and plants depend on each other for survival. Animals and humans need food to
              eat and oxygen to breathe. Plants give them this food and oxygen.
            </p>
            <p className="mt-2 text-[14.5px] leading-[1.7] text-[#2D3748]">
              Plants need carbon dioxide to prepare food. Animals and humans breathe out carbon
              dioxide. This is used by plants.
            </p>
            <p className="mt-2 text-[14.5px] font-bold text-[#166534]">
              So, plants, animals and humans depend on each other.
            </p>
          </div>
        </section>

        {/* Fig 1.7 + Balance in Nature */}
        <section className="rounded-[26px] border-[3px] border-[#C4B5FD] bg-[#F5F3FF] p-4 shadow-sm">
          <div className="mx-auto max-w-[300px] rounded-2xl bg-white p-3 shadow-xs ring-1 ring-[#DDD6FE]">
            <svg viewBox="0 0 260 140" className="h-auto w-full" aria-label="Balance scale between animals and plants">
              {/* Central pillar */}
              <rect x="125" y="18" width="10" height="106" rx="4" fill="#94A3B8" stroke="#475569" strokeWidth="1.5" />
              <rect x="85" y="120" width="90" height="12" rx="6" fill="#64748B" />
              <circle cx="130" cy="24" r="9" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
              {/* Beam */}
              <rect x="38" y="20" width="184" height="8" rx="4" fill="#64748B" />
              {/* Left chains + pan (Animals) */}
              <line x1="56" y1="28" x2="26" y2="86" stroke="#475569" strokeWidth="2" />
              <line x1="56" y1="28" x2="86" y2="86" stroke="#475569" strokeWidth="2" />
              <path d="M20 86 Q56 106 92 86 Z" fill="#FDE68A" stroke="#B45309" strokeWidth="2" />
              <text x="42" y="83" fontSize="26">🐘</text>
              <text x="64" y="85" fontSize="20">🦁</text>
              {/* Right chains + pan (Plants) */}
              <line x1="204" y1="28" x2="174" y2="86" stroke="#475569" strokeWidth="2" />
              <line x1="204" y1="28" x2="234" y2="86" stroke="#475569" strokeWidth="2" />
              <path d="M168 86 Q204 106 240 86 Z" fill="#BBF7D0" stroke="#166534" strokeWidth="2" />
              <text x="184" y="83" fontSize="26">🌳</text>
              <text x="208" y="84" fontSize="20">🌿</text>
            </svg>
            <p className="mt-1 text-center text-[11px] font-extrabold text-[#5B21B6]">
              Fig. 1.7 A balance in nature must be maintained for life on earth to go on.
            </p>
          </div>
          <h3 className="mt-4 font-display text-sm font-extrabold uppercase tracking-wide text-[#5B21B6]">
            BALANCE IN NATURE
          </h3>
          <div className="mt-2 space-y-2 text-[15px] leading-[1.7] text-[#2D3748]">
            <p>
              A balance needs to be maintained between the number of plants and animals. What will
              happen if there is a sudden increase in the number of animals? Plants may not be able
              to supply enough food and oxygen to all the animals. Or, if there is a sudden increase
              in the number of plants, the carbon dioxide breathed out by animals may not be enough
              for the plants. Similarly, if there is a sudden decrease in the numbers of either
              plants or animals, it will disturb the balance in nature.
            </p>
            <p>
              To maintain this balance in nature, we have to protect both plant and animal life.
              Under wildlife protection programmes, wild animals are given special protection in
              forest reserves, national parks and sanctuaries. Programmes like{' '}
              <strong className="rounded bg-[#FEF08A] px-1.5 py-0.5 text-[#854D0E]">
                Vanamahotsava
              </strong>{' '}
              help promote the planting of trees. People are made aware of the harmful effects
              caused by the continuous cutting down of trees. If life on earth has to go on, a
              balance in nature must be maintained.
            </p>
          </div>
        </section>
      </div>
    );
  }

  return null;
}
