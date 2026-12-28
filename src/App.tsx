import { ChevronLeft, ChevronRight, Instagram, MapPin, MessageCircle, Volume2, VolumeX } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import gateImage from "./assets/nikah-dholki-garden-gate.jpg";
import venueImage from "./assets/nikah-dholki-venue.jpg";
import coupleImage from "./assets/nikah-dholki-couple.jpg";
import twilightImage from "./assets/nikah-dholki-twilight.jpg";
import dholkiImage from "./assets/dholki-drum-night.jpg";
import banglesImage from "./assets/dholki-bangles-night.jpg";
import textilesImage from "./assets/dholki-textiles-night.jpg";
import focusImage from "./assets/nikah-dholki-focus.jpg";

// Drop the childhood photo into src/assets/ as childhood-pair.jpg (or .jpeg/.png/.webp).
// If the file is missing the page still builds and shows a soft placeholder frame.
const childhoodModules = import.meta.glob("./assets/childhood-pair.{jpg,jpeg,png,webp}", { eager: true, import: "default" }) as Record<string, string>;
const childhoodImage: string | undefined = Object.values(childhoodModules)[0];

const MOOD_PAGES = [
  { image: focusImage, title: "The Nikkah", note: "Sheer veils, soft light and a blessed beginning." },
  { image: dholkiImage, title: "The Dholki beat", note: "A beloved drum, ready for a night of music." },
  { image: banglesImage, title: "Bangles & marigolds", note: "Emerald glass, golden light and orange blooms." },
  { image: textilesImage, title: "Colours of the night", note: "Festive green, yellow and marigold orange." },
];
const LAST_MOOD_PAGE = MOOD_PAGES.length - 1;

const EVENT = {
  date: "7 JANUARY 2027",
  dateDay: "7",
  dateMonth: "JANUARY",
  dateYear: "2027",
  time: "8:00 PM",
  venue: "ROYAL LOUNGE (B) MARRIAGE LAWN",
  city: "KARACHI",
  mapUrl: "https://www.google.com/maps/place/Royal+Lounge%DB%94+%D8%B1%D8%A7%D8%A6%D9%84+%D9%84%D8%A7%D8%A4%D9%86%D8%AC%E2%80%AD/@24.8825726,66.8931609,12z/data=!4m22!1m15!4m14!1m6!1m2!1s0x3eb33e5af6422b2b:0x747747cec021d241!2zUm95YWwgTG91bmdl25Qg2LHYp9im2YQg2YTYp9ik2YbYrCwgVjJNUCsyV0csIEJ1c2luZXNzIFJlY29yZGVyIFJkLCBKaXdhbmkgQXBhcnRtZW50cywgS2FyYWNoaSwgUGFraXN0YW4!2m2!1d67.0373574!2d24.8825716!1m6!1m2!1s0x3eb33e5af6422b2b:0x747747cec021d241!2zUm95YWwgTG91bmdl25Qg2LHYp9im2YQg2YTYp9ik2YbYrCwgVjJNUCsyV0csIEJ1c2luZXNzIFJlY29yZGVyIFJkLCBKaXdhbmkgQXBhcnRtZW50cywgS2FyYWNoaSwgUGFraXN0YW4!2m2!1d67.0373574!2d24.8825716!3m5!1s0x3eb33e5af6422b2b:0x747747cec021d241!8m2!3d24.8825589!4d67.0373377!16s%2Fg%2F11gf5qrr8t?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
  instagramUrl: "https://www.instagram.com/digital_invites_bymili/",
  whatsappUrl: "https://api.whatsapp.com/message/N24AWOP5IQURG1?autoload=1&app_absent=0",
};

const petals = Array.from({ length: 14 }, (_, index) => index);

function ScratchDate() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isScratching, setIsScratching] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const drawCover = () => {
      const bounds = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(bounds.width * ratio);
      canvas.height = Math.round(bounds.height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const foil = context.createLinearGradient(0, 0, bounds.width, bounds.height);
      foil.addColorStop(0, "#ead7c0");
      foil.addColorStop(.45, "#d4af72");
      foil.addColorStop(.72, "#f3e3cf");
      foil.addColorStop(1, "#c99d62");
      context.fillStyle = foil;
      context.fillRect(0, 0, bounds.width, bounds.height);
      context.fillStyle = "rgba(255,255,255,.22)";
      for (let x = -bounds.height; x < bounds.width; x += 18) context.fillRect(x, 0, 5, bounds.height);
      context.fillStyle = "#59483e";
      context.textAlign = "center";
      context.font = "600 12px Montserrat, sans-serif";
      context.fillText("SCRATCH TO REVEAL", bounds.width / 2, bounds.height / 2 + 4);
    };

    drawCover();
    const resize = () => { if (!revealed) drawCover(); };
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, [revealed]);

  const moves = useRef(0);
  const clearedShare = (canvas: HTMLCanvasElement, context: CanvasRenderingContext2D) => {
    const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
    let cleared = 0, total = 0;
    for (let i = 3; i < data.length; i += 4 * 12) { total++; if ((data[i] ?? 255) < 128) cleared++; }
    return total ? cleared / total : 0;
  };

  const scratch = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!isScratching || revealed) return;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const bounds = canvas.getBoundingClientRect();
    const ratio = canvas.width / bounds.width;
    context.save();
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.globalCompositeOperation = "destination-out";
    context.beginPath();
    context.arc(event.clientX - bounds.left, event.clientY - bounds.top, 30, 0, Math.PI * 2);
    context.fill();
    context.restore();
    moves.current += 1;
    if (moves.current % 6 === 0 && clearedShare(canvas, context) >= 0.4) revealAll();
  };

  const revealAll = () => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (canvas && context) context.clearRect(0, 0, canvas.width, canvas.height);
    setRevealed(true);
  };

  return (
    <div className={`scratch-date ${revealed ? "is-revealed" : ""}`}>
      <div className="date-values">
        <span className="date-day">{EVENT.dateDay}</span>
        <h2 data-cursor="SAVE THE DATE">{EVENT.dateMonth}</h2>
        <span className="date-year">{EVENT.dateYear}</span>
      </div>
      <canvas
        ref={canvasRef}
        className="scratch-cover"
        aria-label="Scratch to reveal the celebration date"
        role="button"
        tabIndex={0}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          setIsScratching(true);
          scratch(event);
        }}
        onPointerMove={scratch}
        onPointerUp={() => { setIsScratching(false); const c = canvasRef.current, x = c?.getContext("2d"); if (c && x && !revealed && clearedShare(c, x) >= 0.4) revealAll(); }}
        onPointerCancel={() => setIsScratching(false)}
        onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") revealAll(); }}
      />
    </div>
  );
}

export default function App() {
  const [opened, setOpened] = useState(false);
  const [entered, setEntered] = useState(false);
  const [muted, setMuted] = useState(true);
  const [bookPage, setBookPage] = useState(0);
  const sectionsRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = sectionsRef.current;
    if (!root || !entered) return;
    const targets = root.querySelectorAll<HTMLElement>("[data-reveal]");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      targets.forEach((target) => target.classList.add("is-visible"));
      return;
    }
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      targets.forEach((target) => {
        ScrollTrigger.create({
          trigger: target,
          start: "top 72%",
          end: "bottom 20%",
          invalidateOnRefresh: true,
          onEnter: () => target.classList.add("is-visible"),
          onEnterBack: () => target.classList.add("is-visible"),
          onLeaveBack: () => target.classList.remove("is-visible"),
        });
      });
      gsap.fromTo(".focus-layer", { filter: "blur(18px)", scale: 1.08 }, {
        filter: "blur(0px)", scale: 1, ease: "none",
        scrollTrigger: { trigger: ".focus-scene", start: "top 75%", end: "center 45%", scrub: true, invalidateOnRefresh: true },
      });
    }, root);
    return () => context.revert();
  }, [entered]);

  useEffect(() => {
    document.documentElement.classList.toggle("invitation-locked", !entered);
    document.body.classList.toggle("invitation-locked", !entered);
    if (entered) {
      window.scrollTo({ top: 0, behavior: "auto" });
      window.requestAnimationFrame(() => ScrollTrigger.refresh());
    }
    return () => {
      document.documentElement.classList.remove("invitation-locked");
      document.body.classList.remove("invitation-locked");
    };
  }, [entered]);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor || window.matchMedia("(pointer: coarse)").matches) return;
    const move = (event: MouseEvent) => gsap.to(cursor, { x: event.clientX, y: event.clientY, duration: 0.22, ease: "power2.out" });
    const label = (event: Event) => {
      const target = event.target as HTMLElement;
      cursor.dataset["label"] = target.closest<HTMLElement>("[data-cursor]")?.dataset["cursor"] ?? "";
    };
    window.addEventListener("mousemove", move);
    document.addEventListener("mouseover", label);
    return () => { window.removeEventListener("mousemove", move); document.removeEventListener("mouseover", label); };
  }, []);

  return (
    <main ref={sectionsRef} className={`invitation-shell ${entered ? "has-entered" : "is-locked"}`}>
      {!entered && <section className={`gate-scene ${opened ? "is-open" : ""}`} aria-label="Welcome to the Nikkah and Dholki celebration">
        <img src={gateImage} alt="A marigold-covered garden gate opening onto the celebration pavilion" width={1280} height={1536} className="scene-image" />
        <div className="gate-shade" aria-hidden="true" />
        {petals.map((petal) => <span key={petal} className={`petal petal-${petal + 1}`} aria-hidden="true" />)}
        <button className="sound-control" type="button" onClick={() => setMuted((value) => !value)} aria-label={muted ? "Turn sound on" : "Turn sound off"}>
          {muted ? <VolumeX /> : <Volume2 />}
        </button>
        <div className="gate-copy">
          <p className="script-line">psst... something beautiful is waiting for you!</p>
          <h1>NIKKAH &amp; <span>Dholki</span></h1>
          <p className="eyebrow">FIRST THE NIKKAH · THEN THE DHOLKI · ONE BEAUTIFUL EVENING</p>
        </div>
        <button data-cursor="ENTER" className="doorbell" type="button" onClick={() => setOpened(true)} aria-label="Ring the bell and open the garden gate">
          <span className="bell-dot" aria-hidden="true" />
          <span>{opened ? "WELCOME IN" : "RING FOR JOY"}</span>
        </button>
        <button className="enter-button" type="button" onClick={() => setEntered(true)}>
          Step inside
        </button>
      </section>}

      {entered && <div className="invitation-content">
      <section id="hero" className="story-scene couple-scene" data-reveal>
        <div className="scene-background couple-layer"><img src={coupleImage} alt="Ayesha and Muheed celebrating in a marigold-filled garden" width={1280} height={1536} /></div>
        <div className="detail-copy hero-copy">
          <p className="eyebrow">NIKKAH &amp; DHOLKI</p>
          <p className="hero-intro">With hearts full of gratitude and joy,<br />we invite you to witness our Nikkah<br />and dance with us at our Dholki.</p>
          <h2><span>AYESHA</span><i>&</i><span>MUHEED</span></h2>
          <p className="eyebrow">ONE EVENING · TWO CELEBRATIONS</p>
          <p>A blessed beginning, followed by music, laughter and a night to remember.</p>
        </div>
      </section>

      <section id="nikkah" className="nk nk-opening" data-reveal>
        <div className="nk-bg" aria-hidden="true"><img src={gateImage} alt="" width={1280} height={1536} /></div>
        <div className="nk-card" data-rise>
          <span className="nk-ornament" aria-hidden="true">✦</span>
          <p className="nk-eyebrow">CHAPTER ONE</p>
          <h2>The Nikkah</h2>
          <span className="nk-divider" aria-hidden="true" />
          <p className="nk-note">Two families, one joyful beginning. We would be honoured to have you beside us as Ayesha &amp; Muheed start their life together.</p>
          <p className="nk-time">{EVENT.time} · {EVENT.venue}, {EVENT.city}</p>
        </div>
      </section>

      <section id="then-and-now" className="nk nk-memory" data-reveal>
        <header className="nk-head" data-rise>
          <p className="nk-eyebrow">LONG BEFORE TODAY</p>
          <h2>Once upon <i>a time…</i></h2>
          <p className="nk-lede">Two little hearts, standing side by side, with no idea what the years were quietly writing for them.</p>
        </header>
        <div className="memory-pair">
          <figure className="memory-frame then" data-rise>
            <div className="memory-arch">
              {childhoodImage
                ? <img src={childhoodImage} alt="Ayesha and Muheed as children, standing side by side" width={1024} height={1280} loading="lazy" />
                : <div className="photo-slot"><span>✦</span><p>Add your childhood photo</p><small>src/assets/childhood-pair.jpg</small></div>}
            </div>
            <figcaption><span>THEN</span>Two little ones, side by side</figcaption>
          </figure>
          <div className="memory-thread" aria-hidden="true"><i /></div>
          <figure className="memory-frame now" data-rise>
            <div className="memory-arch"><img src={coupleImage} alt="Ayesha and Muheed today, standing together in a marigold garden" width={1280} height={1536} loading="lazy" /></div>
            <figcaption><span>NOW</span>Still side by side</figcaption>
          </figure>
        </div>
        <p className="nk-script" data-rise>Some stories begin long before we know we’re in them.</p>
      </section>

      <section className="nk nk-blessing" data-reveal>
        <div className="blessing-bg" aria-hidden="true"><img src={focusImage} alt="" width={1280} height={1536} loading="lazy" /></div>
        <div className="nk-card light" data-rise>
          <p className="nk-eyebrow">A BLESSED BEGINNING</p>
          <h2>Two hearts,<br /><i>one beginning.</i></h2>
          <span className="nk-divider" aria-hidden="true" />
          <p>Be with us as we begin our forever, wrapped in your love and warm wishes.</p>
        </div>
      </section>

      <section className="nk-bridge" data-reveal aria-label="From the Nikkah to the Dholki">
        <div className="bridge-copy" data-rise>
          <p className="script-line">…and once the vows are said,</p>
          <h2>the music begins.</h2>
        </div>
      </section>

      <section className="story-scene festive-scene dholki-scene" data-reveal>
        <div className="detail-copy festive-copy"><p className="eyebrow">CHAPTER TWO</p><h2>DHOLKI KI RAAT</h2><p className="script-line">and a whole lot of happiness!</p></div>
        <figure className="dholki-feature"><img src={dholkiImage} alt="A dholak adorned with marigolds, ready for the night's music" width={1024} height={1280} loading="lazy" /><figcaption>Let the Dholki sing</figcaption></figure>
      </section>

      <section id="date" className="story-scene date-scene" data-reveal>
        <div className="scene-background date-bg" aria-hidden="true"><img src={textilesImage} alt="" width={1024} height={1280} loading="lazy" /></div>
        <div className="decorative-layer" aria-hidden="true">
          <span className="date-frame" /><span className="bud bud-one" /><span className="bud bud-two" /><span className="ribbon-glint" />
        </div>
        <div className="detail-copy date-copy">
          <p className="eyebrow">A NIGHT TO REMEMBER</p>
          <ScratchDate />
          <p className="script-line">One beautiful evening, a lifetime of lovely memories.</p>
        </div>
      </section>

      <section id="time" className="story-scene time-scene" data-reveal>
        <div className="night-sky" aria-hidden="true"><span className="moon-disc" /><span className="organza-line organza-one" /><span className="organza-line organza-two" /></div>
        <div className="horizon-glow" aria-hidden="true" />
        <div className="evening-lights" aria-hidden="true"><i /><i /><i /><i /><i /></div>
        <div className="detail-copy time-copy">
          <p className="eyebrow">WHEN THE MAGIC BEGINS</p>
          <h2>{EVENT.time}</h2>
          <span className="time-divider" aria-hidden="true" />
          <div className="two-part" aria-label="Order of the evening">
            <div><b>8:00 PM</b><span>The Nikkah</span></div>
            <i aria-hidden="true">✦</i>
            <div><b>After the Nikkah</b><span>The Dholki</span></div>
          </div>
        </div>
      </section>

      <section id="venue" className="story-scene venue-scene" data-reveal>
        <div className="scene-background venue-layer"><img src={venueImage} alt="A marigold-lined garden path leading to the celebration pavilion" width={1280} height={1536} loading="lazy" /></div>
        <div className="venue-arch" aria-hidden="true"><span /><span /></div>
        <div className="detail-copy venue-copy">
          <p className="eyebrow">WHERE WE’LL CELEBRATE</p>
          <h2>{EVENT.venue}</h2>
          <p className="city">{EVENT.city}</p>
          <a data-cursor="VIEW" className="venue-button" target="_blank" rel="noopener noreferrer" href={EVENT.mapUrl} onClick={(event) => EVENT.mapUrl === "#" && event.preventDefault()} aria-label="Find the venue on a map">
            <MapPin aria-hidden="true" /> FIND THE VENUE
          </a>
        </div>
      </section>

      <section className="mood-scene story-scene" data-reveal>
        <div className="mood-heading"><p className="eyebrow">NIKKAH & DHOLKI</p><h2>Beautiful Details</h2></div>
        <div className="book-wrap" data-cursor="TURN PAGE" onTouchStart={(event) => { const touch = event.touches.item(0); if (touch) event.currentTarget.dataset["startX"] = String(touch.clientX); }} onTouchEnd={(event) => {
          const touch = event.changedTouches.item(0);
          if (!touch) return;
          const start = Number(event.currentTarget.dataset["startX"] ?? 0);
          if (start - touch.clientX > 40) setBookPage((page) => Math.min(LAST_MOOD_PAGE, page + 1));
          if (touch.clientX - start > 40) setBookPage((page) => Math.max(0, page - 1));
        }}>
          <div className={`book-page page-${bookPage}`}>
            {MOOD_PAGES.map((page, index) => <article key={page.title} className={index === bookPage ? "active" : ""}><img src={page.image} alt={page.title} width={1024} height={1280} loading="lazy" /><div><span>0{index + 1}</span><h3>{page.title}</h3><p>{page.note}</p></div></article>)}
          </div>
          <button className="book-nav prev" type="button" onClick={() => setBookPage((page) => Math.max(0, page - 1))} disabled={bookPage === 0} aria-label="Previous mood book page"><ChevronLeft /></button>
          <button className="book-nav next" type="button" onClick={() => setBookPage((page) => Math.min(LAST_MOOD_PAGE, page + 1))} disabled={bookPage === LAST_MOOD_PAGE} aria-label="Next mood book page"><ChevronRight /></button>
        </div>
        <div className="page-dots" aria-label={`Mood book page ${bookPage + 1} of ${MOOD_PAGES.length}`}>{MOOD_PAGES.map((moodPage, page) => <button key={moodPage.title} type="button" className={bookPage === page ? "active" : ""} onClick={() => setBookPage(page)} aria-label={`Go to page ${page + 1}`} />)}</div>
      </section>

      <section className="story-scene focus-scene" data-reveal>
        <div className="scene-background focus-layer"><img src={focusImage} alt="A lantern-lit garden pavilion emerging through a soft veil at night" width={1280} height={1536} loading="lazy" /></div>
        <div className="detail-copy focus-copy"><p className="eyebrow">AND JUST LIKE THAT...</p><h2>A BEAUTIFUL<br />MEMORY BEGINS.</h2></div>
      </section>

      <section className="story-scene finale-scene" data-reveal>
        <div className="scene-background"><img src={twilightImage} alt="A glowing marigold pavilion ready for a night of Nikkah and Dholki" width={1280} height={1536} loading="lazy" /></div>
        <div className="detail-copy finale-copy">
          <h2>AYESHA <i>&</i> MUHEED</h2><p className="eyebrow">NIKKAH & DHOLKI</p><p className="final-date">7 JANUARY 2027 · 7:00 PM</p>
          <p className="script-line">We can't wait to celebrate with you!</p><p>With love, Ayesha & Muheed.</p>
          <div className="socials"><span>♡ INVITE CREDITS ♡</span><div>
            <a href={EVENT.instagramUrl} target="_blank" rel="noopener noreferrer" onClick={(event) => EVENT.instagramUrl === "#" && event.preventDefault()} aria-label="Instagram"><Instagram /> INSTAGRAM</a>
            <a href={EVENT.whatsappUrl} target="_blank" rel="noopener noreferrer" onClick={(event) => EVENT.whatsappUrl === "#" && event.preventDefault()} aria-label="WhatsApp"><MessageCircle /> WHATSAPP</a>
          </div></div>
        </div>
      </section>
      </div>}
      <div ref={cursorRef} className="custom-cursor" aria-hidden="true"><span>✦</span></div>
    </main>
  );
}
