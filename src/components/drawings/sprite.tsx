/**
 * The shared symbols for the made-up bakery's pictures. Render it once at the top of a page
 * that uses them, then draw with <use href="#loaf" />. Copied from the mock-up's hidden <svg>.
 */
export function Sprite() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <radialGradient id="cr" cx=".4" cy=".35" r=".75"><stop stopColor="#f0bd78" /><stop offset=".55" stopColor="#c47d37" /><stop offset="1" stopColor="#7a4219" /></radialGradient>
        <radialGradient id="bu" cx=".38" cy=".3" r=".8"><stop stopColor="#ffd797" /><stop offset=".5" stopColor="#dc9547" /><stop offset="1" stopColor="#9a5620" /></radialGradient>
        <radialGradient id="co" cx=".4" cy=".35" r=".8"><stop stopColor="#b57a4a" /><stop offset="1" stopColor="#5a3018" /></radialGradient>
        <radialGradient id="pl" cx=".4" cy=".35" r=".8"><stop stopColor="#fff" /><stop offset="1" stopColor="#d9d5cf" /></radialGradient>
      </defs>
      <symbol id="loaf" viewBox="0 0 100 100"><circle cx="52" cy="55" r="44" fill="#0005" /><circle cx="50" cy="50" r="44" fill="url(#cr)" /><g fill="none" stroke="#f8e3bf" strokeLinecap="round"><path d="M24 34Q50 20 76 34M18 52Q50 38 82 52M24 70Q50 56 76 70" strokeWidth="4.5" /><path d="M50 12Q42 50 50 88" strokeWidth="2.5" opacity=".7" /></g></symbol>
      <symbol id="bun" viewBox="0 0 100 100"><circle cx="53" cy="56" r="42" fill="#0004" /><circle cx="50" cy="50" r="42" fill="url(#bu)" /><g fill="#fff3d9"><ellipse cx="38" cy="30" rx="4" ry="2.4" /><ellipse cx="56" cy="26" rx="4" ry="2.4" transform="rotate(30 56 26)" /><ellipse cx="66" cy="44" rx="4" ry="2.4" /><ellipse cx="46" cy="46" rx="4" ry="2.4" transform="rotate(-25 46 46)" /><ellipse cx="30" cy="52" rx="4" ry="2.4" /><ellipse cx="56" cy="64" rx="4" ry="2.4" transform="rotate(15 56 64)" /></g></symbol>
      <symbol id="cookie" viewBox="0 0 100 100"><circle cx="53" cy="55" r="42" fill="#0003" /><circle cx="50" cy="50" r="42" fill="url(#bu)" /><g fill="#4a2413"><circle cx="36" cy="34" r="6" /><circle cx="60" cy="30" r="5" /><circle cx="68" cy="52" r="6.5" /><circle cx="46" cy="54" r="5.5" /><circle cx="30" cy="60" r="5" /><circle cx="54" cy="74" r="6" /></g></symbol>
      <symbol id="cup" viewBox="0 0 100 100"><circle cx="53" cy="55" r="46" fill="#0003" /><circle cx="50" cy="50" r="46" fill="url(#pl)" /><circle cx="50" cy="50" r="31" fill="#fff" /><circle cx="50" cy="50" r="27" fill="url(#co)" /><path d="M50 66C34 54 34 38 43 38c5 0 7 5 7 5s2-5 7-5c9 0 9 16-7 28z" fill="#f3dcc0" /></symbol>
      <symbol id="pie" viewBox="0 0 100 100"><circle cx="53" cy="55" r="44" fill="#0003" /><circle cx="50" cy="50" r="44" fill="url(#cr)" /><circle cx="50" cy="50" r="34" fill="#8e2438" /><g stroke="#e8b06a" strokeWidth="6"><path d="M22 36 64 18M18 54 80 28M24 72 84 46M40 84 82 64M36 18 64 82M18 44 44 84M54 16 80 70" /></g><circle cx="50" cy="50" r="39" fill="none" stroke="#e0a25a" strokeWidth="10" /></symbol>
      <symbol id="roads" viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice"><path d="M760-20C800 140 960 180 1020 300S1180 520 1460 560" fill="none" stroke="#e3edf5" strokeWidth="54" /><g fill="none" stroke="#e7e9ee"><path d="M420-20C520 160 480 300 620 400S900 560 940 800M-20 520C220 470 420 560 620 400S1040 140 1460 120M1180-20C1140 160 1240 300 1200 470S1240 680 1300 800" strokeWidth="9" /><path d="M620 400 720 160 900 40M620 400 500 620 520 800M940 470 1200 470 1460 360M240 490 300 260 180-20M720 160 480 120 280 200M1200 470 1060 680 1080 800" strokeWidth="4" /></g></symbol>
      <symbol id="map" viewBox="0 0 300 170" preserveAspectRatio="xMidYMid slice"><rect width="300" height="170" fill="#e9edf2" /><path d="M-10 130C60 110 90 150 160 125S260 90 310 100V180H-10z" fill="#c9dcec" /><g stroke="#fff" fill="none"><path d="M-10 60 310 30M90-10 120 180M210-10 190 180" strokeWidth="9" /><path d="M-10 100 310 75M40-10 55 180M260-10 255 180M150-10 155 180" strokeWidth="4" /></g><path d="M155 112c-17-22-20-28-20-35a20 20 0 0140 0c0 7-3 13-20 35z" fill="#111317" /><circle cx="155" cy="77" r="7" style={{ fill: "#ffb224" }} /></symbol>
    </svg>
  );
}

/** The symbols for Get Online's pictures (cakes, tarts, swirls, the search icon). Render once on that page. */
export function GetOnlineSprite() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <radialGradient id="crust" cx=".4" cy=".32" r=".8"><stop stopColor="#f3c283" /><stop offset=".55" stopColor="#cb853d" /><stop offset="1" stopColor="#81471b" /></radialGradient>
        <linearGradient id="stick" x2="0" y2="1"><stop stopColor="#eab56f" /><stop offset=".5" stopColor="#cb853d" /><stop offset="1" stopColor="#7d451a" /></linearGradient>
        <radialGradient id="icing" cx=".4" cy=".32" r=".8"><stop stopColor="#fffdf8" /><stop offset="1" stopColor="#eedcc2" /></radialGradient>
        <radialGradient id="china" cx=".4" cy=".35" r=".8"><stop stopColor="#fff" /><stop offset="1" stopColor="#d5d0c9" /></radialGradient>
        <radialGradient id="berry" cx=".36" cy=".3" r=".8"><stop stopColor="#ef5a68" /><stop offset=".5" stopColor="#c22740" /><stop offset="1" stopColor="#7d1229" /></radialGradient>
        <g id="b"><circle r="10.5" fill="#0002" cx="1.5" cy="2.5" /><circle r="10" fill="url(#berry)" /><ellipse cx="-3.4" cy="-4" rx="2.6" ry="1.7" fill="#fff9" transform="rotate(-35 -3.4 -4)" /></g>
      </defs>
      <symbol id="cake" viewBox="0 0 200 200"><circle cx="104" cy="106" r="93" fill="#0005" /><circle cx="100" cy="100" r="94" fill="url(#china)" /><circle cx="103" cy="105" r="78" fill="#0002" /><circle cx="100" cy="100" r="77" fill="url(#icing)" /><circle cx="100" cy="101.500" r="69" fill="none" stroke="#d9c19d" strokeWidth="15" strokeLinecap="round" strokeDasharray=".1 18.060" /><circle cx="100" cy="100" r="69" fill="none" stroke="#fffaf0" strokeWidth="14" strokeLinecap="round" strokeDasharray=".1 18.060" />
        <g><use href="#b" x="100" y="51" /><use href="#b" x="134.600" y="65.400" /><use href="#b" x="149" y="100" /><use href="#b" x="134.600" y="134.600" /><use href="#b" x="100" y="149" /><use href="#b" x="65.400" y="134.600" /><use href="#b" x="51" y="100" /><use href="#b" x="65.400" y="65.400" /></g>
        <g style={{ fontFamily: "var(--font-young), Georgia, serif" }} fill="#5a2c17" textAnchor="middle"><text x="100" y="93" fontSize="14">Happy</text><text x="100" y="109" fontSize="16">40th</text><text x="100" y="124" fontSize="14">Mam</text></g></symbol>
      <symbol id="tart" viewBox="0 0 100 100"><circle cx="52.500" cy="54" r="45" fill="#0004" /><circle cx="50" cy="50" r="42" fill="url(#crust)" stroke="#d6934c" strokeWidth="6" strokeDasharray="5 3.800" /><circle cx="50" cy="50" r="35" fill="#f3d48e" /><g fill="none" strokeLinecap="round"><g stroke="#8e1730"><circle cx="50" cy="50" r="28.500" strokeWidth="12" strokeDasharray=".1 12.690" /><circle cx="50" cy="50" r="5" strokeWidth="11" strokeDasharray=".1 10.400" /></g><circle cx="50" cy="50" r="16.500" stroke="#27304f" strokeWidth="11" strokeDasharray=".1 11.500" /><g stroke="#fff" opacity=".5"><circle cx="48.200" cy="47.800" r="28.500" strokeWidth="2.400" strokeDasharray=".1 12.690" /><circle cx="48.500" cy="48.200" r="16.500" strokeWidth="2" strokeDasharray=".1 11.500" /></g></g></symbol>
      <symbol id="swirl" viewBox="0 0 100 100"><circle cx="53" cy="55" r="45" fill="#0004" /><circle cx="50" cy="50" r="45" fill="url(#crust)" /><path d="M50 50a4 4 0 018 0a8.500 8.500 0 01-17 0a13 13 0 0126 0a17.500 17.500 0 01-35 0a22 22 0 0144 0a26.500 26.500 0 01-53 0a31 31 0 0162 0a35 35 0 01-70 0" fill="none" stroke="#743c17" strokeWidth="3.600" strokeLinecap="round" /><path d="M14 40Q30 22 40 38T62 30T88 44M16 64Q32 48 46 62T70 56T85 68M34 86Q46 72 58 82T76 80" fill="none" stroke="#fff8ea" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="ring" viewBox="0 0 100 100"><circle cx="53" cy="55" r="29" fill="none" stroke="#0003" strokeWidth="31" /><circle cx="50" cy="50" r="29" fill="none" stroke="url(#crust)" strokeWidth="31" /><circle cx="50" cy="50" r="29" fill="none" stroke="#4a2413" strokeWidth="24" /><path d="M26 38A28 28 0 0146 23" fill="none" stroke="#fff" opacity=".35" strokeWidth="4" strokeLinecap="round" /><g strokeWidth="3" strokeLinecap="round"><path stroke="#ffb224" d="m62 24 4 3M22 52l4-3M44 78l5 1M74 60l1-5" /><path stroke="#fff3d9" d="m72 36 4 4M28 68l4 3M60 74l4-3M32 46l1-4" /><path stroke="#ef5a68" d="m54 22 3-3M80 48l-4-2M36 70l-1-5M70 70l3-3M24 60l-4 0" /></g></symbol>
      <symbol id="sticks" viewBox="0 0 220 150"><g id="st"><g transform="rotate(-16 110 75)"><rect x="6" y="19" width="208" height="36" rx="18" fill="#0004" /><rect x="4" y="13" width="208" height="36" rx="18" fill="url(#stick)" /><path d="M28 40 52 22M62 40 86 22M96 40 120 22M130 40 154 22M164 40 188 22" stroke="#f9e6c6" strokeWidth="6" strokeLinecap="round" /></g></g><use href="#st" y="46" /><use href="#st" y="92" /></symbol>
      <symbol id="lens" viewBox="0 0 20 20"><circle cx="8.500" cy="8.500" r="5.500" fill="none" stroke="currentColor" strokeWidth="2" /><path d="m13 13 5 5" stroke="currentColor" strokeWidth="2" /></symbol>
    </svg>
  );
}
