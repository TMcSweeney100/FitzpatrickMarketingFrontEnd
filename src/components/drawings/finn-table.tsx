/** A table with an empty chair, holding the place of Finn's photo. From docs/mockups/about.html. */
export function FinnTable() {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className="size-full">
      <defs>
        <linearGradient id="ab-wall" x1="0" x2="1" y2=".6">
          <stop stopColor="#566272" />
          <stop offset="1" stopColor="#2f3844" />
        </linearGradient>
        <linearGradient id="ab-sky" x2="0" y2="1">
          <stop stopColor="#c3cfdb" />
          <stop offset="1" stopColor="#fbeed6" />
        </linearGradient>
        <linearGradient id="ab-top" x2="0" y2="1">
          <stop stopColor="#c99a68" />
          <stop offset=".35" stopColor="#a87647" />
          <stop offset="1" stopColor="#7c5230" />
        </linearGradient>
        <linearGradient id="ab-post" x1="0" x2="1">
          <stop stopColor="#3a2a20" />
          <stop offset=".3" stopColor="#7a5a41" />
          <stop offset="1" stopColor="#241812" />
        </linearGradient>
        <linearGradient id="ab-slat" x2="0" y2="1">
          <stop stopColor="#80604a" />
          <stop offset=".25" stopColor="#58402f" />
          <stop offset="1" stopColor="#2f2119" />
        </linearGradient>
        <linearGradient id="ab-mug" x1="0" x2="1">
          <stop stopColor="#fff" />
          <stop offset=".55" stopColor="#eceff3" />
          <stop offset="1" stopColor="#aab2bd" />
        </linearGradient>
        <linearGradient id="ab-amb" x1="0" x2="1">
          <stop stopColor="#ffd078" />
          <stop offset=".5" stopColor="#ffb224" />
          <stop offset="1" stopColor="#b87010" />
        </linearGradient>
        <linearGradient id="ab-ray" x1="0" x2="1" y2="1">
          <stop stopColor="#fff3d8" stopOpacity=".55" />
          <stop offset="1" stopColor="#fff3d8" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="ab-sun">
          <stop stopColor="#fff8e6" />
          <stop offset=".3" stopColor="#fff3d8" stopOpacity=".6" />
          <stop offset="1" stopColor="#fff3d8" stopOpacity="0" />
        </radialGradient>
        <clipPath id="ab-win">
          <rect x="58" y="62" width="284" height="214" rx="3" />
        </clipPath>
      </defs>
      <rect width="400" height="500" fill="url(#ab-wall)" />
      <g clipPath="url(#ab-win)">
        <rect x="58" y="62" width="284" height="214" fill="url(#ab-sky)" />
        <circle cx="274" cy="150" r="20" fill="#fffaf0" />
        <circle cx="274" cy="150" r="90" fill="url(#ab-sun)" />
        <path d="M58 190C96 168 132 160 170 176S246 196 342 164V276H58Z" fill="#a9b7c6" />
        <path d="M58 214C110 194 160 204 214 212S300 208 342 196V276H58Z" fill="#8293a5" />
        <path d="M58 240C120 226 180 236 240 238S310 232 342 228V276H58Z" fill="#5e6f81" />
        <g fill="none" stroke="#4c5b6b" strokeWidth="3" strokeLinecap="round" opacity=".7">
          <path d="M58 226Q120 214 176 226" />
          <path d="M176 226Q196 236 188 262" />
          <path d="M214 213Q264 224 342 214" />
          <path d="M264 221Q256 238 276 262" />
        </g>
      </g>
      <g fill="#eef1f4">
        <rect x="50" y="54" width="300" height="10" rx="2" />
        <rect x="50" y="54" width="10" height="226" />
        <rect x="340" y="54" width="10" height="226" />
        <rect x="196" y="60" width="8" height="218" />
        <rect x="58" y="140" width="284" height="7" />
      </g>
      <rect x="38" y="274" width="324" height="14" rx="3" fill="#f7f8fa" />
      <rect x="38" y="286" width="324" height="8" fill="#0003" />
      <path d="M58 288H342L420 430H-10Z" fill="url(#ab-ray)" opacity=".35" />
      <g>
        <rect x="118" y="196" width="15" height="190" rx="7" fill="url(#ab-post)" />
        <rect x="267" y="196" width="15" height="190" rx="7" fill="url(#ab-post)" />
        <path d="M126 214Q200 196 274 214V240Q200 224 126 240Z" fill="url(#ab-slat)" />
        <path d="M126 260Q200 244 274 260V284Q200 270 126 284Z" fill="url(#ab-slat)" />
        <path d="M126 304Q200 290 274 304V326Q200 314 126 326Z" fill="url(#ab-slat)" />
      </g>
      <path d="M0 356H400V500H0Z" fill="url(#ab-top)" />
      <rect y="354" width="400" height="5" fill="#e6bd8c" />
      <g stroke="#6b4526" strokeWidth="1.5" opacity=".55">
        <path d="M96 359 30 500" />
        <path d="M168 359 144 500" />
        <path d="M238 359 262 500" />
        <path d="M310 359 378 500" />
      </g>
      <path d="M60 359H250L300 500H-30Z" fill="#fff3d8" opacity=".14" />
      <ellipse cx="262" cy="392" rx="38" ry="7" fill="#3b210d" opacity=".45" />
      <path d="M276 352c22-4 24 26 1 26" fill="none" stroke="#d98f1a" strokeWidth="6" />
      <path d="M226 342H278L274 386Q252 394 230 386Z" fill="url(#ab-amb)" />
      <ellipse cx="252" cy="342" rx="26" ry="6" fill="#ffd98f" />
      <ellipse cx="252" cy="343" rx="22" ry="4.4" fill="#7a4322" />
      <path d="M176 408 318 412 344 474 168 468Z" fill="#3b210d" opacity=".35" />
      <path d="M172 402 246 404 250 464 158 460Z" fill="#fff" />
      <path d="M246 404 318 406 336 466 250 464Z" fill="#f1f2f5" />
      <path d="M246 404 250 464" stroke="#c4c9d1" strokeWidth="2" />
      <g stroke="#9aa3b0" strokeWidth="2" strokeLinecap="round">
        <path d="M182 416 232 417" />
        <path d="M180 427 236 428" />
        <path d="M177 438 220 439" />
        <path d="M175 449 230 450" />
        <path d="M260 418 302 419" />
      </g>
      <path d="M288 470 330 418" stroke="#111317" strokeWidth="7" strokeLinecap="round" />
      <path d="M288 470 296 460" stroke="#ffb224" strokeWidth="7" strokeLinecap="round" />
      <ellipse cx="88" cy="476" rx="56" ry="10" fill="#3b210d" opacity=".5" />
      <path d="M54 410C18 404 18 458 58 452" fill="none" stroke="#cfd5dd" strokeWidth="10" />
      <path d="M48 392H128L122 468Q88 480 54 468Z" fill="url(#ab-mug)" />
      <ellipse cx="88" cy="392" rx="40" ry="10" fill="#fff" />
      <ellipse cx="88" cy="394" rx="34" ry="7.4" fill="#8a4f2a" />
      <path d="M48 392a40 10 0 0 1 80 0" fill="none" stroke="#111317" strokeWidth="2.5" />
    </svg>
  );
}
