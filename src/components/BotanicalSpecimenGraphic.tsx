export function BotanicalSpecimenGraphic({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`relative w-full h-full bg-[#EAE6DC] flex flex-col justify-between select-none overflow-hidden ${
        compact ? 'p-5' : 'p-8'
      }`}
    >
      <div className="flex items-center justify-between text-[11px] tracking-widest uppercase text-[#5E5A52] border-b border-[#D5CFC4] pb-2">
        <span>Archivo Botánico</span>
        <span className="tabular-nums">5 × 5 ml</span>
      </div>

      <div className="flex items-center justify-center my-auto py-2">
        <svg
          viewBox="0 0 220 150"
          className={compact ? 'w-44 h-28 text-[#1F3A2E]' : 'w-64 h-44 text-[#1F3A2E]'}
          fill="none"
          aria-hidden="true"
        >
          {/* Delicate botanical sprig engraving */}
          <path
            d="M110 135 C110 95, 112 58, 110 20"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M110 105 C92 98, 78 86, 70 72 C85 72, 100 82, 110 96"
            stroke="currentColor"
            strokeWidth="1.1"
          />
          <path
            d="M110 88 C128 80, 144 68, 152 54 C136 55, 122 65, 110 79"
            stroke="currentColor"
            strokeWidth="1.1"
          />
          <path
            d="M110 66 C94 58, 84 46, 78 34 C91 36, 103 45, 110 57"
            stroke="currentColor"
            strokeWidth="1.1"
          />
          <path
            d="M110 46 C122 40, 132 31, 138 22 C126 23, 117 31, 110 40"
            stroke="currentColor"
            strokeWidth="1.1"
          />
          {/* Five numbered specimen vials along baseline */}
          {[42, 76, 110, 144, 178].map((cx, idx) => (
            <g key={cx}>
              <rect
                x={cx - 8}
                y={114}
                width={16}
                height={24}
                rx={2}
                fill="#F7F6F3"
                stroke="#5E5A52"
                strokeWidth="1"
              />
              <rect x={cx - 4} y={109} width={8} height={5} fill="#171614" />
              <text
                x={cx}
                y={129}
                textAnchor="middle"
                fontSize="7"
                fill="#171614"
                fontFamily="DM Sans, sans-serif"
              >
                0{idx + 1}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div className="flex items-center justify-between text-[11px] text-[#5E5A52] border-t border-[#D5CFC4] pt-2">
        <span>Tiras secantes · Libreta técnica</span>
        <span className="font-medium text-[#171614]">Edición Estudio</span>
      </div>
    </div>
  );
}
