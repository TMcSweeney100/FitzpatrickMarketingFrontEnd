import styles from "./marketing.module.css";
import { cx } from "./cx";

const c = cx(styles);

/**
 * The made-up bakery's pictures on Marketing, converted from docs/mockups/marketing.html.
 * Render <MarketingSprite /> once at the top of the page: the pictures draw with <use href="#...">.
 */
export function MarketingSprite() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <radialGradient id="crust" cx=".4" cy=".32" r=".8">
          <stop stopColor="#f3c283" />
          <stop offset=".55" stopColor="#cb853d" />
          <stop offset="1" stopColor="#81471b" />
        </radialGradient>
        <linearGradient id="flake" x2="0" y2="1">
          <stop stopColor="#f6cb8c" />
          <stop offset=".5" stopColor="#d08a3e" />
          <stop offset="1" stopColor="#87491a" />
        </linearGradient>
        <radialGradient id="glaze" cx=".38" cy=".28" r=".9">
          <stop stopColor="#dd9448" />
          <stop offset=".5" stopColor="#a85a22" />
          <stop offset="1" stopColor="#662f0f" />
        </radialGradient>
        <radialGradient id="cream" cx=".4" cy=".32" r=".8">
          <stop stopColor="#fffdf8" />
          <stop offset="1" stopColor="#ecd9bd" />
        </radialGradient>
        <radialGradient id="jam" cx=".36" cy=".3" r=".8">
          <stop stopColor="#ee5566" />
          <stop offset=".5" stopColor="#bb2139" />
          <stop offset="1" stopColor="#7d1229" />
        </radialGradient>
        <linearGradient id="lake" x2="1" y2="1">
          <stop stopColor="#3d8fc0" />
          <stop offset="1" stopColor="#17466c" />
        </linearGradient>
        <linearGradient id="hull" x2="0" y2="1">
          <stop stopColor="#ff8a5c" />
          <stop offset=".5" stopColor="#e8512f" />
          <stop offset="1" stopColor="#a8300f" />
        </linearGradient>
        <linearGradient id="pin" x2="0" y2="1">
          <stop stopColor="#f0cf9d" />
          <stop offset=".5" stopColor="#d2a163" />
          <stop offset="1" stopColor="#8f5f2b" />
        </linearGradient>
        <ellipse id="pt" cx="0" cy="-30" rx="11" ry="19" />
        <path id="qt" d="M0 0h40v40H0z" />
      </defs>
      <symbol id="croissant" viewBox="0 0 200 140">
        <g fill="#0003" transform="translate(4 7)">
          <path d="M14 112C22 50 60 18 100 18s78 32 86 94c-18 8-34-2-42-18-12-18-28-24-44-24s-32 6-44 24c-8 16-24 26-42 18z" />
        </g>
        <g fill="url(#flake)" stroke="#7a3f14" strokeOpacity=".55" strokeWidth="1.500">
          <ellipse cx="100" cy="47" rx="15" ry="15" transform="rotate(-77 100 124)" />
          <ellipse cx="100" cy="47" rx="15" ry="15" transform="rotate(77 100 124)" />
          <ellipse cx="100" cy="47" rx="17" ry="21" transform="rotate(-60 100 124)" />
          <ellipse cx="100" cy="47" rx="17" ry="21" transform="rotate(60 100 124)" />
          <ellipse cx="100" cy="46" rx="19" ry="27" transform="rotate(-41 100 124)" />
          <ellipse cx="100" cy="46" rx="19" ry="27" transform="rotate(41 100 124)" />
          <ellipse cx="100" cy="45" rx="20" ry="32" transform="rotate(-21 100 124)" />
          <ellipse cx="100" cy="45" rx="20" ry="32" transform="rotate(21 100 124)" />
          <ellipse cx="100" cy="45" rx="21" ry="35" />
        </g>
        <g fill="none" stroke="#ffe9c4" strokeOpacity=".6" strokeWidth="3" strokeLinecap="round">
          <path d="M92 20q-4 18 0 40M62 30q2 16 12 34M36 54q8 10 20 22M132 26q0 16-6 34M160 48q-4 12-16 24" />
        </g>
      </symbol>
      <symbol id="scone" viewBox="0 0 100 100">
        <circle cx="53" cy="55" r="43" fill="#0004" />
        <circle cx="50" cy="50" r="40" fill="url(#crust)" stroke="#d99a55" strokeWidth="5" strokeDasharray="9 3.500" />
        <path d="M22 52c-3-16 12-29 27-28 17-1 31 11 30 27s-14 27-29 26-26-9-28-25z" fill="url(#cream)" />
        <path d="M33 51c-2-10 7-17 17-17s18 6 17 16-8 17-18 17-15-6-16-16z" fill="url(#jam)" />
        <path d="M40 44q4-5 10-5" fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="3" strokeLinecap="round" />
      </symbol>
      <symbol id="bun" viewBox="0 0 100 100">
        <rect x="3" y="3" width="95" height="95" rx="31" fill="url(#glaze)" />
        <g fill="#3d1a0a">
          <circle cx="28" cy="32" r="3.500" />
          <circle cx="72" cy="27" r="3" />
          <circle cx="76" cy="70" r="3.500" />
          <circle cx="31" cy="74" r="3" />
          <circle cx="20" cy="62" r="2.500" />
          <circle cx="63" cy="80" r="2.500" />
        </g>
        <path d="M50 6v88M6 50h88" stroke="#fbf0dc" strokeWidth="11" />
        <path d="M20 24q8-9 20-11" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="4" strokeLinecap="round" />
      </symbol>
      <symbol id="dahlia" viewBox="-52 -52 104 104">
        <circle r="48" cx="2" cy="4" fill="#0003" />
        <g fill="currentColor" stroke="#0000002e">
          <g id="p3">
            <g id="p1">
              <use href="#pt" />
              <use href="#pt" transform="rotate(120)" />
              <use href="#pt" transform="rotate(240)" />
            </g>
            <use href="#p1" transform="rotate(30)" />
            <use href="#p1" transform="rotate(60)" />
            <use href="#p1" transform="rotate(90)" />
          </g>
          <use href="#p3" transform="rotate(15) scale(.76)" />
          <use href="#p3" transform="scale(.54)" />
          <use href="#p3" transform="rotate(15) scale(.34)" />
        </g>
        <circle r="5" fill="#0003" />
      </symbol>
      <symbol id="lens" viewBox="0 0 20 20">
        <circle cx="8.500" cy="8.500" r="5.500" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="m13 13 5 5" stroke="currentColor" strokeWidth="2" />
      </symbol>
    </svg>
  );
}

/** Social: three example posts. */
export function SocialPosts() {
  return (
    <div className={c("posts pic")}>
      <div>
        <h4>
          Monday
        </h4>
        <div className={c("po")}>
          <svg className={c("im")} viewBox="0 0 200 267" role="img" aria-label="Croissants on a blue cloth">
            <path fill="#b9cfdf" d="M0 0h200v267H0z" />
            <path d="M0 30h200M0 38h200M162 0v267M170 0v267" stroke="#fff" strokeOpacity=".55" strokeWidth="3" />
            <svg x="-34" y="-22" width="168" height="118">
              <use href="#croissant" />
            </svg>
            <svg x="92" y="26" width="168" height="118">
              <use href="#croissant" />
            </svg>
            <svg x="-16" y="88" width="168" height="118">
              <use href="#croissant" />
            </svg>
            <svg x="98" y="134" width="168" height="118">
              <use href="#croissant" />
            </svg>
            <svg x="-22" y="196" width="168" height="118">
              <use href="#croissant" />
            </svg>
          </svg>
          <p>
            First batch is out.
          </p>
        </div>
      </div>
      <div>
        <h4>
          Wednesday
        </h4>
        <div className={c("po")}>
          <div className={c("sq")} style={{ background: "#2d1d15", color: "#fbf6ee" }}>
            Saturday helper wanted
            <small>
              10 to 5, and all the buns you can eat
            </small>
          </div>
          <p>
            Call in for a chat.
          </p>
        </div>
      </div>
      <div>
        <h4>
          Friday
        </h4>
        <div className={c("po")}>
          <div className={c("sq")} style={{ background: "#9c3526", color: "#fff6ea" }}>
            Which will we bring back?
            <div>
              <span>
                Carrot cake
              </span>
              <span>
                Lemon slice
              </span>
            </div>
          </div>
          <p>
            Vote by Sunday.
          </p>
        </div>
      </div>
    </div>
  );
}

/** The video slot's drawing. */
export function ShotVideo() {
  return (
    <>
      <svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A kayak on a lake, seen from above">
        <path fill="url(#lake)" d="M0 0h480v300H0z" />
        <g fill="none" stroke="#fff" strokeOpacity=".17" strokeWidth="3" strokeLinecap="round">
          <path d="M20 40q20-10 40 0t40 0M330 30q20-10 40 0t40 0M60 250q20-10 40 0t40 0M390 235q16-8 32 0t32 0M30 140q14-7 28 0t28 0M250 275q18-9 36 0t36 0M180 22q12-6 24 0t24 0M410 120q14-7 28 0" />
        </g>
        <g transform="translate(250 148) rotate(-22) scale(.82)">
          <path d="M-150 0Q-200-18-262-44M-150 0Q-200 18-262 44" fill="none" stroke="#fff" strokeOpacity=".3" strokeWidth="4" strokeLinecap="round" />
          <path d="M-146 10C-90-18 90-18 154 10 90 42-90 42-146 10z" fill="#0004" />
          <path d="M-150 0C-92-31 92-31 150 0 92 31-92 31-150 0z" fill="url(#hull)" />
          <path d="M-132-2C-80-18 80-18 132-2" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="3" strokeLinecap="round" />
          <path d="M62 0h62M-120 0h48" stroke="#7c220a" strokeWidth="2" />
          <ellipse rx="39" ry="18" fill="#3a1207" />
          <g transform="rotate(14)">
            <path d="M14-96V96" stroke="#111317" strokeWidth="5" strokeLinecap="round" />
            <ellipse cx="14" cy="-104" rx="9" ry="23" fill="#ffb224" />
            <ellipse cx="14" cy="104" rx="9" ry="23" fill="#ffb224" />
          </g>
          <path d="M-6-17Q6-34 18-36M-6 17Q10 34 4 38" fill="none" stroke="#e9b48c" strokeWidth="9" strokeLinecap="round" />
          <ellipse cx="-8" rx="16" ry="24" fill="#1d2b44" />
          <path d="M-16-15v30" stroke="#ffb224" strokeWidth="4" />
          <circle cx="-4" r="13" fill="#fff" />
          <path d="M-12-5q8-6 16 0" fill="none" stroke="#c9d0da" strokeWidth="3" strokeLinecap="round" />
        </g>
      </svg>
      <span className={c("play")}>
        0:20
      </span>
    </>
  );
}

/** Photo slot: tiles being laid. */
export function ShotTiles() {
  return (
    <>
      <svg viewBox="0 0 160 140" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Patterned tiles being laid">
        <path fill="#a39b90" d="M0 0h160v140H0z" />
        <path d="M84 88h80M84 94h80M84 100h80M84 106h80M84 112h80M84 118h80M84 124h80M84 130h80" stroke="#857d72" strokeWidth="2.500" />
        <g id="tl">
          <g id="tp">
            <path fill="#f4efe6" d="M1 1h38v38H1z" />
            <path d="M1 1h19A19 19 0 011 20zM39 39H20a19 19 0 0119-19z" fill="#2b4f86" />
            <path d="M39 1v11A11 11 0 0128 1zM1 39V28a11 11 0 0111 11z" fill="#d7774e" />
          </g>
          <use href="#tp" x="40" />
          <use href="#tp" x="80" />
          <use href="#tp" x="120" />
        </g>
        <use href="#tl" y="40" />
        <use href="#tp" y="80" />
        <use href="#tp" x="40" y="80" />
        <use href="#tp" y="120" />
        <use href="#tp" x="40" y="120" />
        <g transform="translate(98 91) rotate(9)">
          <path fill="#0004" d="M4 6h38v38H4z" />
          <use href="#tp" />
        </g>
      </svg>
    </>
  );
}

/** Photo slot: dahlias. */
export function ShotDahlias() {
  return (
    <>
      <svg viewBox="0 0 160 140" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Dahlias in a bunch">
        <path fill="#1f2c45" d="M0 0h160v140H0z" />
        <g fill="#3d5273">
          <ellipse cx="80" cy="10" rx="12" ry="34" transform="rotate(60 80 10)" />
          <ellipse cx="150" cy="78" rx="12" ry="34" />
          <ellipse cx="10" cy="74" rx="12" ry="30" />
        </g>
        <svg x="-22" y="-26" width="96" height="96" style={{ color: "#f3a5b1" }}>
          <use href="#dahlia" />
        </svg>
        <svg x="88" y="-20" width="92" height="92" style={{ color: "#f6e2c2" }}>
          <use href="#dahlia" />
        </svg>
        <svg x="-14" y="66" width="88" height="88" style={{ color: "#f29a62" }}>
          <use href="#dahlia" />
        </svg>
        <svg x="96" y="64" width="92" height="92" style={{ color: "#d9546b" }}>
          <use href="#dahlia" />
        </svg>
        <svg x="36" y="20" width="92" height="92" style={{ color: "#e8657a" }}>
          <use href="#dahlia" />
        </svg>
      </svg>
    </>
  );
}

/** Photo slot: dough and a rolling pin. */
export function ShotDough() {
  return (
    <>
      <svg viewBox="0 0 160 140" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A rolling pin and dough on a floured worktop">
        <path fill="#5b6b82" d="M0 0h160v140H0z" />
        <g fill="#fff" opacity=".5">
          <circle cx="14" cy="22" r="1.500" />
          <circle cx="30" cy="12" r="1" />
          <circle cx="140" cy="118" r="2" />
          <circle cx="150" cy="100" r="1" />
          <circle cx="126" cy="130" r="1.500" />
          <circle cx="18" cy="122" r="2" />
          <circle cx="10" cy="104" r="1" />
        </g>
        <path d="M22 74C16 40 46 14 84 16s62 24 58 58-34 54-66 50S26 106 22 74z" fill="#0003" transform="translate(3 5)" />
        <path d="M22 74C16 40 46 14 84 16s62 24 58 58-34 54-66 50S26 106 22 74z" fill="#f3e2c3" />
        <g fill="#5b6b82">
          <circle cx="58" cy="98" r="12" />
          <circle cx="90" cy="104" r="12" />
        </g>
        <g transform="rotate(-24 80 60)">
          <path d="M-8 64h180" stroke="#0003" strokeWidth="10" strokeLinecap="round" transform="translate(3 7)" />
          <path d="M-8 58h180" stroke="#9c6a33" strokeWidth="9" strokeLinecap="round" />
          <rect x="20" y="44" width="122" height="29" rx="8" fill="url(#pin)" />
        </g>
      </svg>
    </>
  );
}

/** Google: the bakery moved up the search results. */
export function RankPicture() {
  return (
    <div className={c("rank pic")} role="img" aria-label="Example search where the bakery has moved from fourth place to second">
      <div className={c("find")}>
        <svg aria-hidden="true">
          <use href="#lens" />
        </svg>
        fresh bread near me
      </div>
      <ol>
        <li>
          <b>
            Another bakery
          </b>
          Open until 5pm
        </li>
        <li className={c("us")}>
          <b>
            Oakfield Bakery
          </b>
          Open until 6pm
        </li>
        <li>
          <b>
            Another bakery
          </b>
          Closed today
        </li>
        <li className={c("was-here")}>
          <b>
            Where Oakfield was
          </b>
        </li>
      </ol>
      <svg className={c("up")} viewBox="0 0 46 216" fill="none">
        <path d="M10 184C40 184 42 160 42 120S40 34 12 34" stroke="#111317" strokeWidth="9" strokeLinecap="round" />
        <path d="M22 22 10 34l12 12" stroke="#111317" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10 184C40 184 42 160 42 120S40 34 12 34M22 22 10 34l12 12" stroke="#ffb224" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

/** Ads: rings around the bakery showing who sees the ad. */
export function AdRings() {
  return (
    <div className={c("rings")} role="img" aria-label="Example ad for half-price scones, shown only to people within 20 kilometres">
      <svg viewBox="0 0 660 660">
        <radialGradient id="fg" gradientUnits="userSpaceOnUse" cx="110" cy="100" r="440">
          <stop offset=".5" />
          <stop offset="1" stopColor="#fff" />
        </radialGradient>
        <mask id="fade" maskUnits="userSpaceOnUse" x="0" y="0" width="660" height="660">
          <path fill="url(#fg)" d="M0 0h660v660H0z" />
        </mask>
        <g fill="none" stroke="#ffb224">
          <circle cx="422" cy="330" r="164" strokeWidth="3" />
          <g mask="url(#fade)">
            <circle cx="422" cy="330" r="234" strokeWidth="2.500" opacity=".75" />
            <circle className={c("far")} cx="422" cy="330" r="296" strokeWidth="2" opacity=".5" />
          </g>
        </g>
        <g fill="#ffb224">
          <circle cx="276" cy="404" r="7" />
          <circle cx="560" cy="212" r="7" />
          <circle cx="300" cy="530" r="7" />
          <circle cx="572" cy="402" r="7" />
          <circle cx="486" cy="180" r="7" />
          <circle cx="498" cy="520" r="7" />
          <circle cx="206" cy="424" r="7" />
          <circle cx="604" cy="300" r="7" />
          <circle cx="378" cy="560" r="7" />
          <circle cx="520" cy="104" r="7" />
        </g>
        <g fill="#6c7482">
          <circle cx="634" cy="90" r="6" />
          <circle cx="650" cy="560" r="6" />
          <circle cx="196" cy="604" r="6" />
          <circle cx="580" cy="620" r="6" />
        </g>
        <g fontSize="15" fontWeight="600" textAnchor="middle">
          <g fill="#111317">
            <path d="M392 152h60v28h-60zM388 82h68v28h-68z" />
            <path className={c("far")} d="M388 20h68v28h-68z" />
          </g>
          <g fill="#fff">
            <text x="422" y="171">
              5 km
            </text>
            <text x="422" y="101">
              10 km
            </text>
            <text className={c("far")} x="422" y="39">
              20 km
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
}

/** Ads: the example ad. */
export function AdCard() {
  return (
    <div className={c("ad")} aria-hidden="true">
      <div className={c("who")}>
        Oakfield Bakery
        <i>
          Ad
        </i>
      </div>
      <svg viewBox="0 0 212 122" preserveAspectRatio="xMidYMid slice">
        <path fill="#7c2438" d="M0 0h212v122H0z" />
        <svg x="-18" y="-22" width="98" height="98">
          <use href="#scone" />
        </svg>
        <svg x="62" y="24" width="104" height="104">
          <use href="#scone" />
        </svg>
        <svg x="142" y="-28" width="98" height="98">
          <use href="#scone" />
        </svg>
        <svg x="-30" y="72" width="98" height="98">
          <use href="#scone" />
        </svg>
        <svg x="156" y="66" width="98" height="98">
          <use href="#scone" />
        </svg>
      </svg>
      <strong>
        Half-price scones this Tuesday
      </strong>
      <u>
        Get directions
      </u>
    </div>
  );
}

/** Email: an envelope with a letter. */
export function EmailPicture() {
  return (
    <div className={c("env")} role="img" aria-label="Example email from the bakery: hot cross buns are back">
      <svg viewBox="0 0 336 330" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 128 150 10q18-14 36 0l150 118v190a12 12 0 01-12 12H12a12 12 0 01-12-12z" fill="#a86a00" />
      </svg>
      <div className={c("let")}>
        Oakfield Bakery
        <strong>
          Hot cross buns are back
        </strong>
        <svg viewBox="0 0 248 128" preserveAspectRatio="xMidYMid slice">
          <path fill="#f1dfc4" d="M0 0h248v128H0z" />
          <svg x="-12" y="-28" width="92" height="92">
            <use href="#bun" />
          </svg>
          <svg x="78" y="-28" width="92" height="92">
            <use href="#bun" />
          </svg>
          <svg x="168" y="-28" width="92" height="92">
            <use href="#bun" />
          </svg>
          <svg x="-12" y="62" width="92" height="92">
            <use href="#bun" />
          </svg>
          <svg x="78" y="62" width="92" height="92">
            <use href="#bun" />
          </svg>
          <svg x="168" y="62" width="92" height="92">
            <use href="#bun" />
          </svg>
        </svg>
        <p>
          Order by Thursday
        </p>
      </div>
      <svg viewBox="0 0 336 330" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 128 168 252 336 128v190a12 12 0 01-12 12H12a12 12 0 01-12-12z" fill="#ffb224" />
        <path d="M4 326 140 218q28-20 56 0l136 108" fill="#ffc04a" stroke="#d98f0c" strokeWidth="2" />
      </svg>
    </div>
  );
}

/** Training: a sheet of tips with amber tape. */
export function TipsSheet() {
  return (
    <div className={c("sheet pic")}>
      <h4>
        Four tips for a good photo
      </h4>
      <ul>
        <li>
          <b>
            1
          </b>
          Wipe the lens first.
        </li>
        <li>
          <b>
            2
          </b>
          Keep the window behind you.
        </li>
        <li>
          <b>
            3
          </b>
          Get closer than you think.
        </li>
        <li>
          <b>
            4
          </b>
          Take five and keep the best one.
        </li>
      </ul>
    </div>
  );
}
