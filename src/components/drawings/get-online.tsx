import type { ReactNode } from "react";
import motion from "../amber-line.module.css";
import styles from "./get-online.module.css";

type Words = { title: string; sub: string };

/** Hero: one search, before and after. The bakery's details are the made-up example. */
export function SearchLook({ find, before, after, note }: { find: string; before: Words; after: Words; note: string }) {
  return (
    <div className={styles.look}>
      <div className={styles.find}>
        <svg aria-hidden="true"><use href="#lens" /></svg>
        {find}
      </div>
      <div>
        <h2>{before.title}<span>{before.sub}</span></h2>
        <div className={`${styles.res} ${styles.no}`}>
          <strong>Oakfield Bakery</strong>
          <dl>
            <div><dt>Hours</dt><dd>Not listed</dd></div>
            <div><dt>Phone</dt><dd>Not listed</dd></div>
            <div><dt>Website</dt><dd>None</dd></div>
            <div><dt>Photos</dt><dd>None</dd></div>
          </dl>
        </div>
      </div>
      <div>
        <h2>{after.title}<span>{after.sub}</span></h2>
        <div className={`${styles.res} ${styles.yes}`}>
          <div className={styles.pics} aria-hidden="true">
            <i style={{ background: "#c9553d" }}><svg width="300" height="205"><use href="#sticks" /></svg></i>
            <i style={{ background: "#34445a" }}><svg width="104" height="104"><use href="#tart" /></svg></i>
            <i style={{ background: "#f0dcc0" }}><svg width="96" height="96"><use href="#ring" /></svg></i>
          </div>
          <strong>Oakfield Bakery</strong>
          <small>Bakery. Open until 6pm</small>
          <div className={styles.acts}><span>Call</span><span>Directions</span><span>Website</span></div>
          <dl>
            <div><dt>Hours</dt><dd>Open seven days</dd></div>
            <div><dt>Phone</dt><dd>020 915 0100</dd></div>
          </dl>
        </div>
      </div>
      <p className={styles.note}>{note}</p>
    </div>
  );
}

/** Google: a wide map with the route to the bakery. Position it with `className`. */
export function RouteMap({ className }: { className?: string }) {
  return (
    <svg className={`${styles.map} ${className ?? ""}`} viewBox="0 0 1184 600" preserveAspectRatio="xMaxYMid slice" role="img" aria-label="Map with directions to the bakery">
      <rect width="1184" height="600" fill="#e9edf2" />
      <g fill="#e0e5ec"><path d="M560 0h190l-40 130-170 40zM960 360l224-50v160l-200 40zM600 420l150 30-20 150H560z" /></g>
      <path d="M1184 40C1080 70 1060 150 960 170S800 130 720 210 640 380 520 400 300 360 0 480" fill="none" stroke="#c9dcec" strokeWidth="44" />
      <g fill="none" stroke="#fff">
        <path d="M470 600C560 520 640 500 700 440S790 330 880 330 1060 260 1184 250" strokeWidth="18" />
        <path d="M880 330C886 280 872 240 872 190L860 0M700 440C760 500 780 540 790 600M1040 283C1060 380 1040 480 1080 600" strokeWidth="12" />
        <path d="M560 0C600 120 700 170 872 190M470 250 640 480M1052 400 1184 420M872 190 1184 200M745 395 900 520 1055 500M900 520 910 600" strokeWidth="7" />
      </g>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round" className={motion.route}>
        <path className={motion.line} pathLength={1} d="M640 483C664 470 682 458 700 440 760 380 790 330 880 330 886 280 872 240 872 190L1010 195" stroke="#111317" strokeWidth="13" />
        <path className={motion.line} pathLength={1} d="M640 483C664 470 682 458 700 440 760 380 790 330 880 330 886 280 872 240 872 190L1010 195" stroke="#ffb224" strokeWidth="7" />
      </g>
      <circle cx="640" cy="483" r="13" fill="#fff" stroke="#111317" strokeWidth="6" />
      <g className={motion.pin}>
        <path d="M1010 199c-27-35-32-45-32-56a32 32 0 0164 0c0 11-5 21-32 56z" fill="#111317" />
        <circle cx="1010" cy="143" r="11" fill="#ffb224" />
      </g>
      <g fontSize="20" fontWeight="600" fill="#111317">
        <g className={motion.place} transform="translate(764 92)"><rect width="196" height="66" rx="14" fill="#fff" /><text x="18" y="28" fontSize="18">Oakfield Bakery</text><text x="18" y="51" fontSize="16" fontWeight="400" fill="#5d636e">8 minutes by car</text></g>
      </g>
    </svg>
  );
}

const Line = ({ children, price }: { children: ReactNode; price?: string }) => (
  <div className={styles.ln}>{children}{price && <b>{price}</b>}</div>
);
const Field = ({ label, value }: { label: string; value: string }) => (
  <div className={styles.field}>{label}<span>{value}</span></div>
);

/** Website: three pages of the bakery's site, stepped. */
export function WebsitePages() {
  return (
    <div className={styles.pages} role="img" aria-label="Three pages from the example bakery website: birthday cakes, order a cake, and visit us">
      <div className={styles.pg}>
        <div className={styles.top}><svg><use href="#cake" /></svg></div>
        <div className={styles.bd}>
          <strong>Birthday cakes</strong>
          <Line price="€32">Serves 8</Line>
          <Line price="€55">Serves 16</Line>
          <Line price="2 days">Ready in</Line>
          <u>Order a cake</u>
        </div>
      </div>
      <div className={styles.pg}>
        <div className={styles.bd}>
          <strong>Order a cake</strong>
          <Field label="Your name" value="Aoife" />
          <Field label="Size" value="Serves 8" />
          <Field label="Collect on" value="Saturday, 10am" />
          <Field label="Message on top" value="Happy 40th Mam" />
          <u>Send order</u>
        </div>
      </div>
      <div className={styles.pg}>
        <div className={styles.bake}>Open until 6pm today</div>
        <div className={styles.bd}>
          <strong>Visit us</strong>
          <Line price="9 to 6">Mon to Fri</Line>
          <Line price="10 to 5">Saturday</Line>
          <Line price="9 to 2">Sunday</Line>
          <Line>Park at the church, just across the road.</Line>
          <u>Call the bakery</u>
        </div>
      </div>
    </div>
  );
}

const swirls = [
  { left: "-9%", top: "-14%" }, { left: "33%", top: "7%" }, { left: "76%", top: "-6%" },
  { left: "3%", top: "52%" }, { left: "48%", top: "65%" },
];

/** Social: a post of cinnamon swirls, and a customer's message. */
export function SocialFeed() {
  return (
    <div className={styles.feed} role="img" aria-label="Example post of cinnamon swirls, and a customer asking about opening hours">
      <div className={styles.post}>
        <div className={styles.who}><span>O</span>oakfieldbakery</div>
        <div className={styles.tray}>
          {swirls.map((position) => (
            <svg key={position.left} style={position}><use href="#swirl" /></svg>
          ))}
        </div>
        <div className={styles.cap}>Cinnamon swirls, just out of the oven. We’re open until 6 today.</div>
      </div>
      <div className={styles.chat}>
        <b>Messages</b>
        <span>Are you open on the bank holiday?</span>
        <span className={styles.me}>We are, 10 to 4. See you then!</span>
      </div>
    </div>
  );
}
