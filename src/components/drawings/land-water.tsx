/** The land, water and place names under the Our Work map. Drawn to fit the area in lib/map.ts. */
export function LandAndWater() {
  return (
    <>

    <path d="M496 160C486 140 488 112 496 92C502 70 504 40 514 0H592C586 30 574 58 556 78C538 98 522 122 508 150Z" fill="#dde5ee" />

    <path d="M497 158C484 176 470 188 469 204C468 220 470 230 460 240C444 254 420 262 404 272" fill="none" stroke="#dde5ee" strokeWidth="7" strokeLinecap="round" />

    <path d="M410 272C392 266 372 266 350 254C326 244 296 250 262 240C244 236 236 250 214 254C192 258 178 262 162 270C130 286 100 292 60 300C36 304 16 312 0 316V358C24 356 56 354 84 348C110 342 140 330 172 318C200 310 222 310 240 306C262 302 278 292 300 290C330 288 352 282 372 280C390 279 400 280 410 278Z" fill="#dde5ee" />

    <g className="max-sm:hidden" fill="#5d636e" fontSize="13">
      <text x="196" y="150">
        Co. Clare
      </text>
      <text x="470" y="462">
        Co. Limerick
      </text>
      <text x="604" y="132" textAnchor="end">
        Lough Derg
      </text>
      <text x="40" y="330">
        River Shannon
      </text>
      <text x="396" y="263" textAnchor="end">
        Limerick
      </text>
    </g>

    <circle cx="404" cy="273" r="4" fill="#5d636e" />

    </>
  );
}
