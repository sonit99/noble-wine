import React from "react";

interface Props {
  category?: string;
  volume?: number;
  abv?: number;
  country?: string;
  className?: string;
}

export default function ProductBottlePlaceholder({
  category,
  volume,
  abv,
  country,
  className = "h-full w-full",
}: Props) {
  const isWhisky = category === "ruou-manh";

  return (
    <div
      className={`relative flex flex-col items-center justify-center bg-gradient-to-b from-[#fafafa] to-[#f1f2f4] p-3 text-center select-none ${className}`}
    >
      {/* Subtle dashed frame indicating image placeholder */}
      <div className="flex flex-col items-center justify-center">
        {isWhisky ? (
          <svg
            viewBox="0 0 80 160"
            className="h-32 w-auto drop-shadow-sm"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Whisky bottle silhouette */}
            <rect x="33" y="8" width="14" height="10" rx="2" fill="#450000" />
            <rect x="34" y="18" width="12" height="22" fill="#2d2d2d" />
            <path
              d="M34 40 C24 48 16 54 16 66 L16 144 C16 149 20 152 25 152 L55 152 C60 152 64 149 64 144 L64 66 C64 54 56 48 46 40 Z"
              fill="#3b2012"
            />
            <rect
              x="21"
              y="72"
              width="38"
              height="48"
              rx="2"
              fill="#fffdf7"
              stroke="#c59b27"
              strokeWidth="1.2"
            />
            <line x1="27" y1="88" x2="53" y2="88" stroke="#b30000" strokeWidth="1.5" />
            <line x1="30" y1="96" x2="50" y2="96" stroke="#9ca3af" strokeWidth="1" />
            <line x1="32" y1="103" x2="48" y2="103" stroke="#9ca3af" strokeWidth="1" />
          </svg>
        ) : (
          <svg
            viewBox="0 0 80 180"
            className="h-36 w-auto drop-shadow-sm"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Wine bottle silhouette */}
            <rect x="34" y="8" width="12" height="16" rx="1.5" fill="#b30000" />
            <rect x="34" y="24" width="12" height="28" fill="#1f2937" />
            <path
              d="M34 52 C34 62 20 68 20 82 L20 164 C20 169 24 172 29 172 L51 172 C56 172 60 169 60 164 L60 82 C60 68 46 62 46 52 Z"
              fill="#1b2420"
            />
            <rect
              x="24"
              y="92"
              width="32"
              height="46"
              rx="1.5"
              fill="#ffffff"
              stroke="#d1d5db"
              strokeWidth="1"
            />
            <line x1="29" y1="106" x2="51" y2="106" stroke="#b30000" strokeWidth="1.8" />
            <line x1="31" y1="115" x2="49" y2="115" stroke="#9ca3af" strokeWidth="1" />
            <line x1="33" y1="122" x2="47" y2="122" stroke="#9ca3af" strokeWidth="1" />
          </svg>
        )}
      </div>

      <span className="mt-1.5 rounded bg-white/90 px-2 py-0.5 text-[10px] font-medium text-gray-400 border border-dashed border-gray-300">
        Chờ ảnh sản phẩm
      </span>

      {(volume || abv || country) && (
        <div className="mt-1.5 flex flex-wrap items-center justify-center gap-1 text-[10px] text-gray-500">
          {country && <span>{country}</span>}
          {abv ? <span>• {abv}%</span> : null}
          {volume ? <span>• {volume}ml</span> : null}
        </div>
      )}
    </div>
  );
}
