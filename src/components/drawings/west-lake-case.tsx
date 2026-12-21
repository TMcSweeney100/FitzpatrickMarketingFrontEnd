/** West Lake's two pictures on its own page, holding the place of Finn's photos. From docs/mockups/case-study.html. */
export function WestLakeWide() {
  return (
    <svg viewBox="0 0 1184 470" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="size-full">
      <defs>
        <linearGradient id="w-sky" x2="0" y2="1">
          <stop stopColor="#c3d0de" />
          <stop offset="1" stopColor="#f7efe2" />
        </linearGradient>
        <linearGradient id="w-lake" x2="0" y2="1">
          <stop stopColor="#c4ced9" />
          <stop offset=".35" stopColor="#8fa4b8" />
          <stop offset="1" stopColor="#566d84" />
        </linearGradient>
        <linearGradient id="w-hill" x2="0" y2="1">
          <stop stopColor="#4a5563" />
          <stop offset="1" stopColor="#2b323c" />
        </linearGradient>
      </defs>
      <rect width="1184" height="200" fill="url(#w-sky)" />
      <circle cx="846" cy="84" r="26" fill="#fff8ea" />
      <path d="M0 130C120 92 220 84 340 112S560 74 700 96S960 128 1184 72V200H0Z" fill="#b9c4d1" />
      <path d="M0 158C160 118 280 126 420 146S700 116 860 134S1080 130 1184 112V200H0Z" fill="#96a4b5" />
      <path d="M0 180C200 158 420 170 600 172S980 156 1184 160V204H0Z" fill="#74839a" />
      <rect y="186" width="1184" height="284" fill="url(#w-lake)" />
      <g fill="#fff" opacity=".3">
        <rect x="120" y="214" width="150" height="2" />
        <rect x="420" y="204" width="220" height="2" />
        <rect x="900" y="222" width="180" height="2" />
        <rect x="60" y="256" width="100" height="3" />
        <rect x="960" y="282" width="140" height="3" />
        <rect x="330" y="236" width="70" height="2" />
      </g>
      <g fill="#13283c" opacity=".22">
        <path d="M452 300 712 276 902 316 640 352Z" />
      </g>
      <g strokeLinejoin="round" strokeLinecap="round" fill="none">
        <path d="M462 288 584 276 706 264 800 282 884 300 760 318 634 336 548 312Z" stroke="#c97f0e" strokeWidth="17" transform="translate(0 5)" />
        <path d="M462 288 584 276 706 264 800 282 884 300 760 318 634 336 548 312Z" stroke="#ffb224" strokeWidth="15" />
        <path d="M584 276 662 298 760 318M662 298 800 282M548 312 662 298" stroke="#c9d1da" strokeWidth="12" transform="translate(0 4)" />
        <path d="M584 276 662 298 760 318M662 298 800 282M548 312 662 298" stroke="#fff" strokeWidth="11" />
      </g>
      <path d="M642 298 654 244H672L686 298Z" fill="#fff" />
      <path d="M672 244 686 298H706C694 286 686 262 680 244Z" fill="#dfe5ec" />
      <path d="M651 257H676L679 270H648Z" fill="#ffb224" />
      <path d="M784 282 792 256H808L816 282Z" fill="#fff" />
      <path d="M790 264H810L813 272H787Z" fill="#ffb224" />
      <g fill="#1d2733">
        <circle cx="520" cy="277" r="3.4" />
        <rect x="517.500" y="280" width="5" height="9" rx="2" />
        <circle cx="604" cy="321" r="3.400" />
        <rect x="601.500" y="324" width="5" height="9" rx="2" />
        <circle cx="838" cy="283" r="3.400" />
        <rect x="835.500" y="286" width="5" height="9" rx="2" />
        <circle cx="663" cy="236" r="3" />
        <rect x="661" y="238" width="4" height="8" rx="2" />
      </g>
      <g fill="#fff">
        <path d="M196 236V206L216 236Z" />
        <path d="M192 236V212L178 236Z" opacity=".8" />
        <path d="M174 239H222L214 246H182Z" fill="#2b323c" />
        <path d="M1030 226V204L1045 226Z" />
        <path d="M1014 229H1050L1044 234H1020Z" fill="#2b323c" />
      </g>
      <path d="M286 470 430 338 446 340 356 470Z" fill="#a98a68" />
      <path d="M430 338 446 340 446 345 356 476Z" fill="#7a6148" />
      <g stroke="#8b6f52" strokeWidth="2">
        <path d="M414 354 436 356" />
        <path d="M394 372 424 375" />
        <path d="M370 394 408 398" />
        <path d="M344 418 392 422" />
      </g>
      <path d="M0 372C120 352 240 392 360 420S640 446 780 428S1040 366 1184 350V470H0Z" fill="url(#w-hill)" />
      <g stroke="#5d6a7a" strokeWidth="2" fill="none" strokeLinecap="round">
        <path d="M60 392 66 368" />
        <path d="M80 396 78 366" />
        <path d="M98 398 108 372" />
        <path d="M1090 390 1084 352" />
        <path d="M1112 386 1120 348" />
        <path d="M1140 382 1138 340" />
        <path d="M1012 408 1006 380" />
        <path d="M1034 402 1042 372" />
      </g>
      <g fill="#ffb224">
        <circle cx="66" cy="366" r="5" />
        <circle cx="78" cy="363" r="4" />
        <circle cx="109" cy="370" r="5" />
        <circle cx="1083" cy="350" r="5" />
        <circle cx="1121" cy="346" r="6" />
        <circle cx="1138" cy="338" r="4" />
        <circle cx="1005" cy="378" r="4" />
        <circle cx="1043" cy="370" r="5" />
      </g>
    </svg>
  );
}

export function WestLakeTall() {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="size-full">
      <defs>
        <linearGradient id="g-sky" x2="0" y2="1">
          <stop stopColor="#8d9bac" />
          <stop offset="1" stopColor="#d5dae0" />
        </linearGradient>
        <linearGradient id="g-cloud" x2="0" y2="1">
          <stop stopColor="#6f7d8e" />
          <stop offset="1" stopColor="#6f7d8e" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="g-lake" x2="0" y2="1">
          <stop stopColor="#91a1b1" />
          <stop offset="1" stopColor="#5f7284" />
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill="url(#g-sky)" />
      <path d="M-20 70C40 30 110 40 150 62C210 34 300 40 340 74C380 66 420 78 430 100H-20Z" fill="url(#g-cloud)" />
      <path d="M0 276C90 244 190 262 270 254S360 246 400 238V310H0Z" fill="#76859a" />
      <rect y="290" width="400" height="120" fill="url(#g-lake)" />
      <g stroke="#eef2f6" strokeWidth="2" opacity=".45" strokeLinecap="round">
        <path d="M60 120 48 160" />
        <path d="M130 150 118 190" />
        <path d="M330 130 318 170" />
        <path d="M366 190 354 230" />
        <path d="M40 210 28 250" />
        <path d="M306 226 294 266" />
        <path d="M96 230 84 270" />
      </g>
      <path d="M0 400H400V500H0Z" fill="#a08263" />
      <g stroke="#86694c" strokeWidth="3">
        <path d="M0 424H400" />
        <path d="M0 450H400" />
        <path d="M0 478H400" />
      </g>
      <path d="M0 400H400" stroke="#c3a583" strokeWidth="6" />
      <ellipse cx="205" cy="452" rx="112" ry="9" fill="#0003" />
      <g stroke="#f4f6f8" strokeWidth="11" strokeLinecap="round">
        <path d="M160 214 118 450" />
        <path d="M250 214 292 450" />
      </g>
      <g stroke="#d3dae1" strokeWidth="8" strokeLinecap="round">
        <path d="M148 290H262" />
        <path d="M139 340H271" />
        <path d="M130 392H280" />
      </g>
      <rect x="144" y="202" width="122" height="15" rx="6" fill="#fff" />
      <path d="M150 202V126Q150 118 158 118H252Q260 118 260 126V202H246V178H164V202Z" fill="#fff" />
      <rect x="164" y="132" width="82" height="34" rx="4" fill="#ffb224" />
      <path d="M262 206C286 214 288 240 280 262" stroke="#111317" strokeWidth="3" fill="none" />
      <g transform="rotate(14 282 292)">
        <rect x="268" y="258" width="30" height="78" rx="15" fill="#ffb224" />
        <rect x="268" y="284" width="30" height="10" fill="#fff" />
        <rect x="268" y="304" width="30" height="10" fill="#fff" />
      </g>
    </svg>
  );
}
