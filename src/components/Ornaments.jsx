"use client";

export function TarazuEmblem({ className = "h-8 w-8", color = "currentColor" }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Finial & pillar */}
      <circle cx="24" cy="6.5" r="2" fill={color} />
      <line x1="24" y1="8.5" x2="24" y2="39" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      {/* Base pedestal */}
      <path d="M16 40.5C18.2 38.2 21 37.5 24 37.5C27 37.5 29.8 38.2 32 40.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <line x1="13" y1="41" x2="35" y2="41" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      {/* Ornate curved crossbeam */}
      <path
        d="M8.5 15.5C12.5 15.5 15.8 11.8 24 11.8C32.2 11.8 35.5 15.5 39.5 15.5"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="24" cy="11.8" r="2.2" fill="#e9dfc9" stroke={color} strokeWidth="1.3" />
      {/* Left chains & pan */}
      <line x1="9.5" y1="15.5" x2="5" y2="27" stroke={color} strokeWidth="1.1" />
      <line x1="9.5" y1="15.5" x2="14" y2="27" stroke={color} strokeWidth="1.1" />
      <path d="M4 27C5.4 30.2 13.6 30.2 15 27Z" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="1.3" strokeLinejoin="round" />
      {/* Right chains & pan */}
      <line x1="38.5" y1="15.5" x2="34" y2="27" stroke={color} strokeWidth="1.1" />
      <line x1="38.5" y1="15.5" x2="43" y2="27" stroke={color} strokeWidth="1.1" />
      <path d="M33 27C34.4 30.2 42.6 30.2 44 27Z" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  );
}

export function OrnamentalDivider({
  className = "",
  tone = "dark",
  width = "max-w-xs",
}) {
  const lineColor = tone === "light" ? "bg-gold-light/55" : "bg-gold/55";
  const diamondColor = tone === "light" ? "border-gold-light/85" : "border-gold/80";
  const dotColor = tone === "light" ? "bg-gold-light" : "bg-gold";

  return (
    <div
      className={`mx-auto flex items-center justify-center gap-3 ${width} ${className}`}
      aria-hidden="true"
    >
      <span className={`h-px flex-1 ${lineColor}`} />
      <span className={`h-1 w-1 rotate-45 ${dotColor} opacity-75`} />
      <span className={`h-2.5 w-2.5 rotate-45 border ${diamondColor}`} />
      <span className={`h-1 w-1 rotate-45 ${dotColor} opacity-75`} />
      <span className={`h-px flex-1 ${lineColor}`} />
    </div>
  );
}

export function EyebrowLabel({ children, tone = "dark", className = "" }) {
  const textColor = tone === "light" ? "text-gold-light" : "text-ink-muted";
  const lineColor = tone === "light" ? "bg-gold-light/55" : "bg-gold/65";

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <span className={`h-px w-7 ${lineColor}`} aria-hidden="true" />
      <span
        className={`font-caps text-[11px] font-medium uppercase tracking-[0.24em] ${textColor}`}
      >
        {children}
      </span>
      <span className={`h-px w-7 ${lineColor}`} aria-hidden="true" />
    </div>
  );
}

/* Fine antique sepia engraving vignette for Step 04 so all four match seamlessly */
export function ArchwayExchangeIllustration({ className = "h-full w-full" }) {
  return (
    <svg
      viewBox="0 0 280 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Two townsfolk exchanging wrapped parcels beneath a marketplace archway"
    >
      {/* Warm ochre watercolor wash behind arch */}
      <ellipse cx="140" cy="128" rx="108" ry="88" fill="#E3D2B2" fillOpacity="0.52" />
      <ellipse cx="140" cy="186" rx="104" ry="18" fill="#C9B08A" fillOpacity="0.4" />

      {/* Renaissance stone archway */}
      <path
        d="M52 190V116C52 68 91 32 140 32C189 32 228 68 228 116V190"
        stroke="#5A412C"
        strokeWidth="2.4"
        fill="#F4EBDD"
        fillOpacity="0.45"
      />
      <path
        d="M66 190V118C66 77 99 46 140 46C181 46 214 77 214 118V190"
        stroke="#856542"
        strokeWidth="1.4"
      />
      {/* Keystone */}
      <path d="M132 30L148 30L145 48L135 48Z" fill="#DFCAA4" stroke="#5A412C" strokeWidth="1.5" />
      {/* Arch masonry ticks */}
      <path d="M90 48L98 60M190 48L182 60M68 82L81 89M212 82L199 89M55 128H66M214 128H225" stroke="#856542" strokeWidth="1.2" />
      {/* Hanging brass lantern */}
      <line x1="140" y1="48" x2="140" y2="70" stroke="#5A412C" strokeWidth="1.3" />
      <path d="M132 76C132 71 148 71 148 76L146 92H134Z" fill="#E9B85B" fillOpacity="0.48" stroke="#5A412C" strokeWidth="1.4" />
      <line x1="130" y1="76" x2="150" y2="76" stroke="#5A412C" strokeWidth="1.4" />
      <circle cx="140" cy="84" r="2.8" fill="#F6D27C" />

      {/* Ground cobble strokes */}
      <path d="M40 190H240" stroke="#5A412C" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M62 197H94M114 201H168M188 196H222" stroke="#9B7E5A" strokeWidth="1.1" strokeLinecap="round" />

      {/* Left merchant figure */}
      <g>
        <ellipse cx="101" cy="108" rx="9.5" ry="11" fill="#EAD5B8" stroke="#5A412C" strokeWidth="1.5" />
        <path d="M92 103C94 94 107 93 111 102C106 99 97 99 92 103Z" fill="#5A412C" />
        {/* Cloak */}
        <path
          d="M84 189L86 135C86 124 94 120 101 120C111 120 118 128 119 141L121 189"
          fill="#6C7354"
          fillOpacity="0.45"
          stroke="#4A3624"
          strokeWidth="1.6"
        />
        <path d="M94 122C96 134 95 162 93 189" stroke="#5A412C" strokeWidth="1" strokeOpacity="0.6" />
        {/* Extended arm offering parcel */}
        <path d="M108 134L130 142" stroke="#4A3624" strokeWidth="6" strokeLinecap="round" strokeOpacity="0.22" />
        <path d="M108 134L130 142" stroke="#4A3624" strokeWidth="1.5" strokeLinecap="round" />
      </g>

      {/* Right merchant figure */}
      <g>
        <ellipse cx="179" cy="108" rx="9.5" ry="11" fill="#EAD5B8" stroke="#5A412C" strokeWidth="1.5" />
        <path d="M169 104C172 94 186 93 189 104C184 100 175 100 169 104Z" fill="#6D3E3E" fillOpacity="0.88" />
        {/* Cloak */}
        <path
          d="M159 189L161 141C162 128 169 120 179 120C186 120 194 124 194 135L196 189"
          fill="#7D4B4B"
          fillOpacity="0.42"
          stroke="#4A3624"
          strokeWidth="1.6"
        />
        <path d="M186 122C184 134 185 162 187 189" stroke="#5A412C" strokeWidth="1" strokeOpacity="0.6" />
        {/* Extended arm receiving/offering parcel */}
        <path d="M172 134L150 142" stroke="#4A3624" strokeWidth="6" strokeLinecap="round" strokeOpacity="0.22" />
        <path d="M172 134L150 142" stroke="#4A3624" strokeWidth="1.5" strokeLinecap="round" />
      </g>

      {/* Linen-wrapped parcels tied with twine */}
      <rect x="122" y="131" width="22" height="17" rx="2.5" fill="#F4EBDD" stroke="#5A412C" strokeWidth="1.5" />
      <line x1="133" y1="131" x2="133" y2="148" stroke="#AD8748" strokeWidth="1.5" />
      <line x1="122" y1="139.5" x2="144" y2="139.5" stroke="#AD8748" strokeWidth="1.5" />

      <rect x="137" y="143" width="22" height="16" rx="2.5" fill="#E9D6B5" stroke="#5A412C" strokeWidth="1.5" />
      <line x1="148" y1="143" x2="148" y2="159" stroke="#7D4B4B" strokeWidth="1.4" />
      <line x1="137" y1="151" x2="159" y2="151" stroke="#7D4B4B" strokeWidth="1.4" />

      {/* Subtle golden exchange sparkles */}
      <path d="M140 111L142 116L147 118L142 120L140 125L138 120L133 118L138 116Z" fill="#AD8748" fillOpacity="0.8" />
    </svg>
  );
}
