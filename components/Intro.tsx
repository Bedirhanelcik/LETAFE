/**
 * LETAFÉ brand intro — a ~2.6s CSS-only reveal shown once per browser session.
 *
 * It is server-rendered so it covers the very first paint (no flash of content),
 * and the inline script hides it on later page loads within the same session.
 */

const WORD = "LETAFÉ".split("");

const SEEN_SCRIPT = `try{var k="letafe-intro";if(sessionStorage.getItem(k)){document.documentElement.classList.add("intro-seen")}else{sessionStorage.setItem(k,"1")}}catch(e){}`;

export default function Intro() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: SEEN_SCRIPT }} />
      <div className="intro" aria-hidden>
        <span className="intro-scan" />
        <div className="intro-mark">
          <span className="intro-word">
            {WORD.map((ch, i) => (
              <span key={i} style={{ animationDelay: `${0.12 + i * 0.075}s` }}>
                {ch}
              </span>
            ))}
          </span>
          <span className="intro-rule" />
          <span className="intro-tag">Skin, understood</span>
        </div>
      </div>
    </>
  );
}
