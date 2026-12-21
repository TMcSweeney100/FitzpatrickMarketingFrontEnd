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
