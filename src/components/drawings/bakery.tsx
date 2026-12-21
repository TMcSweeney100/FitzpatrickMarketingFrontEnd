import styles from "./bakery.module.css";

const Icon = ({ id, className }: { id: string; className?: string }) => (
  <svg className={className}><use href={`#${id}`} /></svg>
);

const MapPicture = () => (
  <svg className={styles.map}><use href="#map" width="100%" height="100%" /></svg>
);

/** The Google listing: map, name, Call / Directions / Website. `more` adds the hours and the big button. */
function Listing({ more }: { more?: boolean }) {
  return (
    <div className={styles.g}>
      <b>Oakfield Bakery</b>
      <small>Bakery. <span className={styles.o}>Open now</span></small>
      <div className={styles.acts}><span>Call</span><span>Directions</span><span>Website</span></div>
      {more && (
        <>
          <div className={styles.hrs}><span>Mon to Fri</span><span>9am to 6pm</span></div>
          <div className={styles.hrs}><span>Saturday</span><span>10am to 5pm</span></div>
          <div className={styles.hrs}><span>Sunday</span><span>9am to 2pm</span></div>
          <span className={styles.btnx}>Get directions</span>
        </>
      )}
    </div>
  );
}

/** Home hero: the made-up bakery's website with its Google listing on a phone. */
export function HeroStage() {
  return (
    <div className={styles.stage} role="img" aria-label="Example website and Google listing for a made-up bakery">
      <div className={styles.win}>
        <div className={styles.chrome}><i /><i /><i /><span>Example website</span></div>
        <div className={styles.ok}>
          <div className={styles.sh}>Oakfield Bakery<em>Menu Visit Contact</em></div>
          <div className={styles.okh}>
            <div><b>Baked this morning.</b><small>Bread, cakes and coffee, seven days a week.</small><u>See today’s menu</u></div>
            <Icon id="loaf" className={styles.l1} />
            <Icon id="bun" className={styles.l2} />
            <Icon id="cookie" className={styles.l3} />
          </div>
        </div>
      </div>
      <div className={styles.phone}>
        <div className={styles.scr}><MapPicture /><Listing more /></div>
      </div>
    </div>
  );
}

/** The faint roads behind the hero. Put it first in a `relative overflow-hidden` section. */
export function Roads() {
  return <svg className={styles.roads} aria-hidden="true"><use href="#roads" width="100%" height="100%" /></svg>;
}

/** "A website": the bakery's menu page. */
export function MenuPicture() {
  return (
    <div className={styles.vis} aria-hidden="true">
      <div className={styles.mini}>
        <div className={styles.chrome}><i /><i /><i /></div>
        <div className={styles.ok}>
          <div className={styles.sh}>Oakfield Bakery<em>Menu Visit</em></div>
          <div className={styles.menu}>
            <b>Today’s menu</b>
            <div><Icon id="loaf" /><span>Sourdough</span><i>€5.50</i></div>
            <div><Icon id="pie" /><span>Cherry pie, slice</span><i>€4.00</i></div>
            <div><Icon id="bun" /><span>Seeded roll</span><i>€1.20</i></div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** "A spot on Google": a search and the bakery's listing. */
export function SearchPicture() {
  return (
    <div className={styles.vis} aria-hidden="true">
      <div className={styles.q}>
        <svg viewBox="0 0 20 20"><circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="2" /><path d="m13 13 5 5" stroke="currentColor" strokeWidth="2" /></svg>
        bakery near me
      </div>
      <div className={styles.card}><MapPicture /><Listing /></div>
    </div>
  );
}

/** "Your social pages": the bakery's Instagram profile. */
export function InstagramPicture() {
  const posts = [
    { bg: "#2d1d15", icon: "loaf" }, { bg: "#f3e7d6", icon: "cup" }, { bg: "#c9553d", icon: "cookie" },
    { bg: "#ffb224", text: "Open this Sunday" }, { bg: "#8fb0b5", icon: "pie" }, { bg: "#3a4a5c", icon: "bun" },
  ];
  return (
    <div className={styles.vis} aria-hidden="true">
      <div className={styles.ig}>
        <div className={styles.igt}>
          <span className={styles.av}><Icon id="loaf" /></span>
          <span><b>oakfieldbakery</b><small>Bread, cakes and coffee.<br />Open seven days.</small></span>
        </div>
        <div className={styles.igb}><span>Follow</span><span>Message</span><span>Call</span></div>
        <div className={styles.posts}>
          {posts.map((post) => (
            <i key={post.bg} style={{ background: post.bg }}>{post.icon ? <Icon id={post.icon} /> : <em>{post.text}</em>}</i>
          ))}
        </div>
      </div>
    </div>
  );
}
