export function TeaIllustration() {
  return (
    <svg
      viewBox="0 0 800 450"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="absolute inset-0 size-full"
    >
      {/* Wall and table */}
      <rect width="800" height="450" fill="#245a4b" />
      <circle cx="640" cy="190" r="270" fill="#33705f" />
      <rect y="322" width="800" height="128" fill="#0a2620" />

      {/* Tea and jug */}
      <g transform="translate(62 5) scale(0.85)">
        <path d="M288 160c62-5 97 30 105 102" fill="none" stroke="#cf8a52" strokeWidth="22" />

        <path d="M232 36c-38-24-82 8-66 52" fill="none" stroke="#d5dcd8" strokeWidth="13" />
        <path d="M180 97l66-60 70 107-85 40z" fill="#d5dcd8" />
        <path d="M232 50l14-15 70 109-13 6z" fill="#f4f7f5" />
      </g>

      {/* Saucer and cup */}
      <ellipse cx="396" cy="326" rx="152" ry="18" fill="#f4f7f5" />
      <ellipse cx="396" cy="322" rx="88" ry="9" fill="#cbd6d0" />
      <path d="M486 236c62-8 66 68-14 62" fill="none" stroke="#f4f7f5" strokeWidth="15" />
      <path d="M300 222c0 60 24 100 62 100h68c38 0 62-40 62-100z" fill="#f4f7f5" />
      <ellipse cx="396" cy="222" rx="96" ry="20" fill="#dfe6e2" />
      <ellipse cx="396" cy="224" rx="84" ry="14" fill="#cf8a52" />
    </svg>
  )
}
