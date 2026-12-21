import type { JSX } from "react";

/**
 * Drawings that hold the place of Finn's photos on Our Work, converted from docs/mockups/our-work.html.
 * Keyed by the client's slug. A client with no drawing gets the plain "Photo needed" box.
 */
export const clientDrawings: Record<string, () => JSX.Element> = {
  "west-lake": () => (
      <svg viewBox="0 0 640 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="size-full">
        <defs>
          <linearGradient id="wl-sky" x2="0" y2="1">
            <stop stopColor="#cdd7e2" />
            <stop offset="1" stopColor="#f5efe4" />
          </linearGradient>
          <linearGradient id="wl-lake" x2="0" y2="1">
            <stop stopColor="#9fb1c3" />
            <stop offset="1" stopColor="#5c7187" />
          </linearGradient>
          <linearGradient id="wl-amb" x2="0" y2="1">
            <stop stopColor="#ffcb62" />
            <stop offset="1" stopColor="#e08f14" />
          </linearGradient>
          <linearGradient id="wl-wht" x1="0" x2="1">
            <stop stopColor="#fff" />
            <stop offset="1" stopColor="#cdd4dc" />
          </linearGradient>
        </defs>
        <rect width="640" height="480" fill="url(#wl-sky)" />
        <circle cx="140" cy="96" r="30" fill="#fff7e6" />
        <path d="M0 236C70 200 130 206 200 222S330 186 420 200S560 222 640 196V300H0Z" fill="#b3becb" />
        <path d="M0 262C100 240 180 256 270 248S430 232 520 246S610 256 640 244V300H0Z" fill="#8f9cad" />
        <path d="M0 284C140 276 300 282 640 276V300H0Z" fill="#6f7d8e" />
        <rect y="292" width="640" height="188" fill="url(#wl-lake)" />
        <g fill="#fff" opacity=".25">
          <rect x="30" y="318" width="110" height="3" rx="1.5" />
          <rect x="250" y="306" width="80" height="3" rx="1.5" />
          <rect x="460" y="456" width="130" height="3" rx="1.5" />
          <rect x="560" y="312" width="60" height="3" rx="1.5" />
        </g>
        <g fill="#0b1a2a" opacity=".2">
          <ellipse cx="300" cy="362" rx="160" ry="9" />
          <ellipse cx="470" cy="354" rx="64" ry="8" />
          <ellipse cx="575" cy="430" rx="58" ry="8" />
        </g>
        <rect x="150" y="326" width="290" height="30" rx="15" fill="url(#wl-amb)" />
        <rect x="166" y="332" width="258" height="6" rx="3" fill="#fff" opacity=".6" />
        <path d="M424 350 442 236H500L518 350Z" fill="url(#wl-wht)" />
        <path d="M437 262H505L509 284H433Z" fill="url(#wl-amb)" />
        <path d="M440 306H512L515 322H437Z" fill="#dde3ea" />
        <path d="M500 246C552 248 560 318 604 352" fill="none" stroke="#e08f14" strokeWidth="18" strokeLinecap="round" />
        <path d="M500 246C552 248 560 318 604 352" fill="none" stroke="#ffcb62" strokeWidth="7" strokeLinecap="round" />
        <path d="M471 236V198" stroke="#4d5866" strokeWidth="3" />
        <path d="M473 198 498 206 473 214Z" fill="#ffb224" />
        <ellipse cx="575" cy="422" rx="56" ry="14" fill="url(#wl-amb)" />
        <ellipse cx="575" cy="419" rx="42" ry="8" fill="#fff" />
        <g fill="none" stroke="#fff" strokeWidth="2" opacity=".75">
          <ellipse cx="612" cy="362" rx="18" ry="5" />
          <ellipse cx="612" cy="362" rx="32" ry="9" opacity=".5" />
        </g>
        <g fill="#ffb224">
          <circle cx="40" cy="384" r="5" />
          <circle cx="80" cy="381" r="5" />
          <circle cx="120" cy="378" r="5" />
        </g>
        <path d="M40 384Q80 379 120 378" stroke="#fff" strokeWidth="1.5" fill="none" opacity=".6" />
      </svg>
  ),
  "basecamp": () => (
      <svg viewBox="0 0 640 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="size-full">
        <defs>
          <linearGradient id="bc-sky" x2="0" y2="1">
            <stop stopColor="#e4e7eb" />
            <stop offset="1" stopColor="#c5ccd5" />
          </linearGradient>
          <linearGradient id="bc-wood" x1="0" x2="1">
            <stop stopColor="#9b7049" />
            <stop offset=".5" stopColor="#b3865b" />
            <stop offset="1" stopColor="#7a5434" />
          </linearGradient>
          <radialGradient id="bc-ball" cx=".35" cy=".3" r=".8">
            <stop stopColor="#ffe0a0" />
            <stop offset=".55" stopColor="#ffb224" />
            <stop offset="1" stopColor="#a86a00" />
          </radialGradient>
        </defs>
        <rect width="640" height="480" fill="url(#bc-sky)" />
        <path fill="#b0b8c2" d="M-20 120L8 330H-48ZM24 147L52 330H-4ZM68 129L96 330H40ZM112 156L140 330H84ZM156 138L184 330H128ZM200 120L228 330H172ZM244 147L272 330H216ZM288 129L316 330H260ZM332 156L360 330H304ZM376 138L404 330H348ZM420 120L448 330H392ZM464 147L492 330H436ZM508 129L536 330H480ZM552 156L580 330H524ZM596 138L624 330H568ZM640 120L668 330H612ZM684 147L712 330H656Z" />
        <rect y="300" width="640" height="40" fill="#e9ecef" opacity=".55" />
        <path fill="#7d8895" d="M10 170L48 372H-28ZM72 188L110 372H34ZM134 206L172 372H96ZM196 179L234 372H158ZM258 197L296 372H220ZM320 170L358 372H282ZM382 188L420 372H344ZM444 206L482 372H406ZM506 179L544 372H468ZM568 197L606 372H530ZM630 170L668 372H592ZM692 188L730 372H654Z" />
        <path fill="#4f5864" d="M30 40L104 420H-44ZM610 49L684 420H536Z" />
        <path d="M0 384C160 370 420 376 640 364V480H0Z" fill="#4a423b" />
        <path d="M0 410C200 400 430 406 640 396V480H0Z" fill="#3c3530" />
        <ellipse cx="350" cy="412" rx="150" ry="10" fill="#0004" />
        <g fill="url(#bc-wood)">
          <path d="M228 156Q248 144 268 156V410H228Z" />
          <path d="M276 150Q296 138 316 150V410H276Z" />
          <path d="M324 154Q344 142 364 154V410H324Z" />
          <path d="M372 148Q392 136 412 148V410H372Z" />
          <path d="M420 156Q440 144 460 156V410H420Z" />
        </g>
        <g fill="#6a492d">
          <rect x="220" y="200" width="248" height="14" rx="4" />
          <rect x="220" y="362" width="248" height="14" rx="4" />
        </g>
        <g transform="translate(0 -58)">
          <path d="M342 262C356 254 366 270 378 262C392 254 404 268 392 280C384 288 404 296 394 308C384 318 370 306 362 318C354 330 336 324 334 312C332 300 312 306 308 292C304 278 322 274 318 264C314 252 330 250 342 262Z" fill="#ffb224" />
          <g fill="#ffb224">
            <rect x="352" y="312" width="7" height="44" rx="3.5" />
            <circle cx="355.5" cy="358" r="5" />
            <rect x="376" y="300" width="5" height="26" rx="2.5" />
            <circle cx="410" cy="262" r="5" />
            <circle cx="300" cy="300" r="4" />
            <circle cx="400" cy="318" r="3" />
            <circle cx="296" cy="252" r="3" />
          </g>
        </g>
        <g fill="url(#bc-ball)">
          <circle cx="512" cy="430" r="10" />
          <circle cx="536" cy="444" r="10" />
          <circle cx="560" cy="428" r="10" />
          <circle cx="590" cy="446" r="10" />
        </g>
      </svg>
  ),
  "daffys-bar": () => (
      <svg viewBox="0 0 640 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="size-full">
        <defs>
          <linearGradient id="df-bg" x2="0" y2="1">
            <stop stopColor="#241b17" />
            <stop offset="1" stopColor="#4a3427" />
          </linearGradient>
          <linearGradient id="df-bar" x2="0" y2="1">
            <stop stopColor="#94613a" />
            <stop offset=".12" stopColor="#5e3b22" />
            <stop offset="1" stopColor="#2a1a10" />
          </linearGradient>
          <linearGradient id="df-glass" x1="0" x2="1">
            <stop stopColor="#120a07" />
            <stop offset=".45" stopColor="#2c1b12" />
            <stop offset="1" stopColor="#0c0604" />
          </linearGradient>
          <linearGradient id="df-ale" x1="0" x2="1">
            <stop stopColor="#b8661a" />
            <stop offset=".45" stopColor="#e59a3a" />
            <stop offset="1" stopColor="#9a520f" />
          </linearGradient>
          <radialGradient id="df-glow">
            <stop stopColor="#ffb224" stopOpacity=".5" />
            <stop offset="1" stopColor="#ffb224" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="640" height="480" fill="url(#df-bg)" />
        <g fill="#3a2a20">
          <rect x="20" y="196" width="300" height="8" fill="#6b4a33" />
          <path d="M40 196V150Q40 140 46 136V118H54V136Q60 140 60 150V196ZM74 196V160Q74 150 80 146V126H88V146Q94 150 94 160V196ZM110 196V140Q110 132 116 128V110H124V128Q130 132 130 140V196ZM146 196V158Q146 150 152 146V128H160V146Q166 150 166 158V196ZM182 196V146Q182 138 188 134V114H196V134Q202 138 202 146V196ZM218 196V162Q218 154 224 150V132H232V150Q238 154 238 162V196Z" />
        </g>
        <g fill="#d0904a" opacity=".35">
          <rect x="44" y="152" width="3" height="36" />
          <rect x="78" y="164" width="3" height="26" />
          <rect x="114" y="144" width="3" height="44" />
          <rect x="186" y="150" width="3" height="40" />
        </g>
        <path d="M-10 52Q150 118 320 64T650 74" fill="none" stroke="#120d0a" strokeWidth="2" />
        <g fill="url(#df-glow)">
          <circle cx="40" cy="70" r="26" />
          <circle cx="120" cy="92" r="26" />
          <circle cx="200" cy="96" r="26" />
          <circle cx="280" cy="76" r="26" />
          <circle cx="360" cy="60" r="26" />
          <circle cx="440" cy="62" r="26" />
          <circle cx="520" cy="76" r="26" />
          <circle cx="600" cy="78" r="26" />
        </g>
        <g fill="#ffd27a">
          <circle cx="40" cy="70" r="6" />
          <circle cx="120" cy="92" r="6" />
          <circle cx="200" cy="96" r="6" />
          <circle cx="280" cy="76" r="6" />
          <circle cx="360" cy="60" r="6" />
          <circle cx="440" cy="62" r="6" />
          <circle cx="520" cy="76" r="6" />
          <circle cx="600" cy="78" r="6" />
        </g>
        <rect y="360" width="640" height="120" fill="url(#df-bar)" />
        <ellipse cx="408" cy="364" rx="66" ry="7" fill="#0006" />
        <ellipse cx="540" cy="364" rx="44" ry="6" fill="#0006" />
        <path d="M352 140H464L452 356Q408 364 364 356Z" fill="url(#df-glass)" />
        <path d="M352 140H464L461 184H355Z" fill="#efe2c8" />
        <ellipse cx="408" cy="140" rx="56" ry="7" fill="#fbf4e6" />
        <path d="M362 150 372 350" stroke="#fff" strokeWidth="4" opacity=".18" strokeLinecap="round" />
        <path d="M506 230H574L568 356Q540 362 512 356Z" fill="url(#df-ale)" />
        <path d="M506 230H574L572 248H508Z" fill="#fff6e4" />
        <ellipse cx="540" cy="230" rx="34" ry="5" fill="#fffaf0" />
        <path d="M514 240 519 350" stroke="#fff" strokeWidth="3" opacity=".3" strokeLinecap="round" />
      </svg>
  ),
  "essential-bathrooms": () => (
      <svg viewBox="0 0 640 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="size-full">
        <defs>
          <linearGradient id="eb-tub" x2="0" y2="1">
            <stop stopColor="#fff" />
            <stop offset="1" stopColor="#d3d9e0" />
          </linearGradient>
          <linearGradient id="eb-mir" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#f1f4f7" />
            <stop offset="1" stopColor="#c9d1da" />
          </linearGradient>
          <linearGradient id="eb-amb" x2="0" y2="1">
            <stop stopColor="#ffc552" />
            <stop offset="1" stopColor="#d98a12" />
          </linearGradient>
        </defs>
        <rect width="640" height="330" fill="#eceae6" />
        <g stroke="#dad7d1" strokeWidth="2">
          <path d="M160 0V330" />
          <path d="M320 0V330" />
          <path d="M480 0V330" />
          <path d="M0 110H640" />
          <path d="M0 220H640" />
        </g>
        <rect y="330" width="640" height="150" fill="#d3cfc7" />
        <g stroke="#c4bfb6" strokeWidth="2">
          <path d="M0 330H640" />
          <path d="M80 330L-40 480" />
          <path d="M200 330L140 480" />
          <path d="M320 330L320 480" />
          <path d="M440 330L500 480" />
          <path d="M560 330L680 480" />
        </g>
        <path d="M0 0H230L430 330H110Z" fill="#fff" opacity=".28" />
        <circle cx="395" cy="112" r="66" fill="url(#eb-mir)" stroke="#c2c7ce" strokeWidth="6" />
        <path d="M360 90Q372 70 394 64" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" opacity=".8" />
        <ellipse cx="395" cy="380" rx="176" ry="11" fill="#0002" />
        <g fill="#9aa3ad">
          <ellipse cx="292" cy="374" rx="13" ry="6" />
          <ellipse cx="498" cy="374" rx="13" ry="6" />
        </g>
        <path d="M235 250C235 238 245 232 262 232H528C545 232 555 238 555 250C555 330 500 368 395 368C290 368 235 330 235 250Z" fill="url(#eb-tub)" />
        <path d="M252 246C252 240 258 238 268 238H522C532 238 538 240 538 246C538 252 532 254 522 254H268C258 254 252 252 252 246Z" fill="#dde2e8" />
        <path d="M466 232H508V304C508 310 502 312 496 310L466 302Z" fill="url(#eb-amb)" />
        <rect x="462" y="228" width="50" height="10" rx="5" fill="#ffcf6e" />
        <path d="M592 376V212C592 192 578 188 564 192L548 198" stroke="#a3acb6" strokeWidth="7" fill="none" strokeLinecap="round" />
        <ellipse cx="592" cy="378" rx="14" ry="5" fill="#8d96a1" />
      </svg>
  ),
};
