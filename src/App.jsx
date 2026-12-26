
import { useEffect, useRef, useState } from "react";

/* EDIT HERE. In Vite, put photos and music inside the /public folder. */
const CONFIG = {
  name: "Shweta",
  nickname: "Madam Ji",
  music: "/zara.mp3",

  photos: [
    { src: "/1.png", caption: "The birthday girl." },
    { src: "/swe.jpg", caption: "A beautiful memory." },
    { src: "/2.png", caption: "Madam Ji in her natural habitat." },
    { src: "/spe.png", caption: "Forever special." },
  ],

  story: [
    "Honestly, Madam Ji, my life was very happy during our training time. Those days were something different.",
    "It wasn't just about learning, training, or completing work. It was the endless gossip, random time pass, laughing about unnecessary things, and all those conversations.",
    "You telling me stories about your life, me listening, our random discussions: all those little moments made the days so much better.",
    "Sometimes we were productive. Sometimes we were just professionally wasting time. 😂",
    "If I could revisit one chapter, I would happily choose that training time again.",
  ],

  tiffin: [
    "Madam Ji, you probably thought sharing your tiffin was just a small thing.",
    "But honestly, it meant a lot to me.",
    "It wasn't just food. It was the care, the thoughtfulness, and the way you made someone feel included.",
    "I don't know whether you remember every time, but I genuinely remember that kindness.",
    "Thank you for sharing your food and making those moments special.",
  ],

  cards: [
    ["Caring Department", "You have a beautiful way of making people feel cared for."],
    ["Help Department", "Always ready to help. Better than Google sometimes."],
    ["Tiffin Department", "Food-sharing skills: 100/100."],
    ["Smile Department", "Warning: Can improve someone's mood without even trying."],
    ["Attitude Department", "Madam Ji designation is permanent. No resignation accepted. 😂"],
    ["Special Department", "One of those people whose presence makes ordinary days memorable."],
  ],

  confessions: [
    "You look pretty, but I won't say it too often. Otherwise, your attitude might increase., \n just kidding. You never shows your attitude, Madam Ji.",
    "Sometimes a simple message from you can make my day better.",
    "I don't know how you manage to be so caring and so bossy at the same time.",
    "You have a special talent for making people feel comfortable.",
    "And yes, you are a little more special than you probably realize.",
  ],

  letter: [
    "Dear Shweta,  (Madam Ji),",
    "First of all, HAPPY BIRTHDAY!",
    "I don't know whether I have ever properly expressed how much I appreciate you.",
    "Meeting you at Greet Technologies was one of those unexpected things that became a beautiful part of my life.",
    "Honestly, those training days were some of my happiest days.",
    "The gossip sessions, random time pass, your life stories, the laughter, and all those little moments made everything special.",
    "I still remember how you used to share your tiffin with me.",

    "You always brought a huge tiffin that you couldn’t finish, and then you’d start telling me to finish it for you. 😂❤️",
    "I remember how you always tried to convince me to quit smoking.",
    "I remember you saying that you didn't know how to dance, only to discover that you're actually an amazing dancer.",
    "And I remember your emotional moments too.",
    "You might consider many of these things ordinary, but I remember them because they mattered to me.",
    "Thank you for caring, helping, sharing, listening, and being the person you are.",
    "I hope this new year of your life brings you endless happiness, success, good health, beautiful experiences, and everything your heart wishes for.",
    "Keep smiling, keep shining, and never lose that beautiful kindness.",
    "And please, never let your Madam Ji attitude decrease. It's part of your identity now. 😂",
    "Happy Birthday once again, Shweta!",
    "With lots of care, appreciation, and a little extra affection,",
    "From your favourite tiffin partner,",
    "YOUR NOT-SO-INNOCENT FRIEND ❤️",
  ],

  smoking: "One thing I can never forget is how you always used to force me to quit smoking. You were seriously determined! Were you my colleague, my friend, or my personal health department? Jokes apart, I understood that you genuinely cared about my health. Thank you for looking out for me, even when I wasn't making it easy.",

  dancing: "You once told me that you didn't know how to dance. And then I discovered that you're actually an amazing dancer! EXCUSE ME??? Official verdict: Madam Ji is guilty of misleading information and excessive dancing talent.",

  gossip: [
    "Remember when you used to tell me stories about your life?",
    "I genuinely enjoyed listening to you.",
    "We talked, we gossiped, we laughed, and sometimes discussed much deeper things.",
    "Those conversations helped me know you beyond just someone I worked with.",
    "Some conversations end, but the memories remain.",
  ],

  emotional: "I also remember those moments when you cried. I won't turn them into jokes, because emotions are real. I hope whatever made you sad becomes lighter with time. You don't always have to pretend to be strong. It's okay to cry, and it's always okay to smile again.",

  wishes: [
    "May your smile never fade.",
    "May happiness find you in unexpected ways.",
    "May your dreams become beautiful realities.",
    "May you always be surrounded by people who genuinely care.",
    "May every new chapter be better than the previous one.",
    "May you always have a reason to celebrate.",
    "May your heart always find peace.",
    "May life give you countless reasons to laugh.",
  ],

  theme: {
    blush: "#F8C8DC",
    rose: "#EFA3C4",
    cream: "#FFF7F0",
    lav: "#DCD1F5",
    wine: "#743B59",
  },
};

const t = CONFIG.theme;

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Caveat:wght@600&family=DM+Sans:wght@400;600&family=Fraunces:wght@600&display=swap');
html{scroll-behavior:smooth}
.mj{background:${t.cream};color:${t.wine};font:17px/1.6 'DM Sans',sans-serif;overflow-x:hidden;min-height:100vh;text-align:center}
.mj *{box-sizing:border-box}
.mj h1,.mj h2{font-family:Fraunces,serif;line-height:1.15;margin:0 0 18px}
.mj h1{font-size:clamp(38px,9vw,76px)} .mj h2{font-size:clamp(28px,6vw,44px)}
.mj section{padding:72px 20px;scroll-margin-top:50px}
.mj section:nth-of-type(even){background:${t.blush}66}
.wrap{max-width:900px;margin:auto}
.hand{font-family:Caveat,cursive;font-size:25px;line-height:1.35}
.btn{background:${t.wine};color:#fff;border:0;border-radius:40px;padding:13px 26px;font:600 16px 'DM Sans',sans-serif;cursor:pointer;margin:8px}
.btn:hover{transform:translateY(-2px)} .mj button:focus-visible,.mj a:focus-visible{outline:3px solid ${t.rose};outline-offset:3px}
.nav{position:sticky;top:0;z-index:5;background:${t.cream}ee;display:flex;gap:18px;overflow-x:auto;padding:12px 16px}
.nav a{color:inherit;white-space:nowrap;text-decoration:none;font-weight:600;margin:auto}
.pol{background:#fff;border:0;border-radius:8px;padding:12px 12px 8px;box-shadow:0 10px 25px #743b5933;width:min(270px,100%);cursor:zoom-in;color:${t.wine};transition:transform .3s;animation:pop .7s both}
.pol:hover{transform:rotate(0) scale(1.05)!important}
.pol img,.ph{width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:4px;display:block}
.ph{display:grid;place-items:center;background:${t.lav};padding:10px;font-size:14px}
.grid{display:flex;flex-wrap:wrap;gap:28px;justify-content:center;margin-top:28px}
.note{background:#fff;border-radius:6px;padding:22px;box-shadow:0 6px 18px #743b5922;width:min(270px,100%)}
.paper{background:#fff;max-width:640px;margin:24px auto;padding:28px;text-align:left;box-shadow:0 8px 24px #743b5922;border-radius:6px;animation:pop .6s both}
.paper p{animation:pop .7s both}
.tl{border-left:3px dashed ${t.rose};max-width:560px;margin:24px auto;text-align:left;padding-left:20px}
.env{width:220px;height:140px;background:${t.rose};margin:30px auto;position:relative;border-radius:8px}
.env i{position:absolute;inset:0 0 45% 0;background:${t.blush};clip-path:polygon(0 0,100% 0,50% 100%);transform-origin:top;transition:transform .8s;z-index:2}
.env b{position:absolute;inset:18px;background:#fff;display:grid;place-items:center;font-size:36px;transition:transform .8s .4s}
.env.open i{transform:rotateX(180deg);z-index:0} .env.open b{transform:translateY(-70px)}
.box{font-size:90px;background:none;border:0;cursor:pointer;animation:bob 2s infinite}
.cake{width:240px;margin:50px auto 20px}
.candles{display:flex;justify-content:space-around;padding:0 30px}
.candle{width:10px;height:45px;background:${t.wine};position:relative;border-radius:3px}
.flame{position:absolute;top:-22px;left:-3px;width:16px;height:22px;background:#ffb52e;border-radius:50% 50% 45% 45%;animation:bob .5s infinite}
.tier{height:60px;background:${t.rose};border-radius:18px 18px 4px 4px;border-top:16px solid #fff}
.fall{position:fixed;pointer-events:none;z-index:20;animation:fall 3.5s linear forwards}
.float{position:fixed;bottom:-30px;pointer-events:none;opacity:.5;animation:rise 12s linear infinite}
.modal{position:fixed;inset:0;background:#3a1a2bee;z-index:30;display:grid;place-items:center;padding:20px;color:#fff}
.modal img{max-width:100%;max-height:75vh}
.stamp{display:inline-block;border:5px double #b3264a;color:#b3264a;font:600 32px Fraunces,serif;padding:6px 20px;rotate:-10deg;margin:14px;animation:pop .4s both}
.nav a[aria-current]{border-bottom:3px solid ${t.rose}}
.music{position:fixed;right:14px;bottom:14px;z-index:10}
@keyframes pop{from{opacity:0;translate:0 24px}to{opacity:1;translate:0 0}}
@keyframes bob{50%{translate:0 -6px}}
@keyframes rise{to{translate:0 -110vh;rotate:360deg}}
@keyframes fall{from{top:-20px}to{top:105vh;rotate:720deg}}
@media (prefers-reduced-motion:reduce){.mj *{animation:none!important;transition:none!important}.fall{display:none}}
`;

function Photo({ i, onOpen, tilt = -3 }) {
  const p = CONFIG.photos[i];
  const [missing, setMissing] = useState(false);

  return (
    <button
      className="pol"
      style={{ transform: `rotate(${tilt}deg)` }}
      onClick={() => !missing && onOpen(p)}
      aria-label={`Enlarge photo ${i + 1}`}
    >
      {missing ? (
        <div className="ph">📷 Add photo{i + 1}.jpg</div>
      ) : (
        <img
          src={p.src}
          alt={p.caption}
          loading="lazy"
          onError={() => setMissing(true)}
        />
      )}
      <div className="hand">{p.caption}</div>
    </button>
  );
}

export default function MadamJiBirthday() {
  const [stage, setStage] = useState(0); // 0 closed, 1 opening, 2 site
  const [zoom, setZoom] = useState(null);
  const [tiffin, setTiffin] = useState(false);
  const [count, setCount] = useState(0);
  const [enough, setEnough] = useState(false);
  const [letter, setLetter] = useState(false);
  const [blown, setBlown] = useState(false);
  const [last, setLast] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [musicError, setMusicError] = useState(false);
  const audio = useRef(null);
  const [closed, setClosed] = useState(false);
  const [hungry, setHungry] = useState(false);
  const [active, setActive] = useState("");

  // Create the audio player once so it stays alive across both screens.
  useEffect(() => {
    const player = new Audio(CONFIG.music);
    player.loop = true;
    player.preload = "auto";
    audio.current = player;

    return () => {
      player.pause();
      audio.current = null;
    };
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );

    document.querySelectorAll(".mj section[id]").forEach((el) => io.observe(el));

    return () => io.disconnect();
  }, [stage]);

  useEffect(() => {
    if (stage !== 1) return;

    const id = setTimeout(() => setStage(2), 2800);

    return () => clearTimeout(id);
  }, [stage]);

  useEffect(() => {
    const esc = (e) => e.key === "Escape" && setZoom(null);

    window.addEventListener("keydown", esc);

    return () => window.removeEventListener("keydown", esc);
  }, []);

  const go = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  // Start music from the opening button.
  const startMusic = () => {
    if (!audio.current) return;

    audio.current
      .play()
      .then(() => {
        setPlaying(true);
        setMusicError(false);
      })
      .catch(() => {
        setMusicError(true);
      });
  };

  const toggleMusic = () => {
    if (!audio.current) return;

    if (playing) {
      audio.current.pause();
      setPlaying(false);
      return;
    }

    audio.current
      .play()
      .then(() => {
        setPlaying(true);
        setMusicError(false);
      })
      .catch(() => {
        setMusicError(true);
      });
  };

  if (stage < 2)
    return (
      <div
        className="mj"
        style={{ display: "grid", placeItems: "center", padding: 20 }}
      >
        <style>{CSS}</style>

        <div>
          <h2>Attention {CONFIG.nickname}! 🚨</h2>
          <p>Your birthday surprise has officially arrived.</p>

          <div className={"env" + (stage ? " open" : "")}>
            <b>💌</b>
            <i />
          </div>

          <button
            className="btn"
            onClick={() => {
              startMusic();
              setStage(1);
            }}
          >
            Open It, Madam Ji 💌
          </button>

          <p className="hand">
            {stage
              ? "Happy Birthday, Madam Ji! A few memories are waiting for you... 🌷"
              : "Warning: This website contains unlimited appreciation, embarrassing memories, questionable jokes, and excessive Madam Ji references."}
          </p>
        </div>
      </div>
    );

  return (
    <div className="mj">
      <style>{CSS}</style>

      {[8, 25, 48, 70, 90].map((x, i) => (
        <span
          key={x}
          className="float"
          style={{ left: `${x}%`, animationDelay: `${i * 2.3}s` }}
        >
          {["💗", "🌸", "✨", "🎈", "💕"][i]}
        </span>
      ))}

      <nav className="nav">
        {[
          ["story", "Our story"],
          ["tiffin", "Tiffin"],
          ["smoking", "Smoking police"],
          ["dance", "Dance"],
          ["photos", "Photos"],
          ["letter", "Letter"],
          ["cake", "Cake"],
          ["final", "Surprise"],
        ].map(([id, label]) => (
          <a
            key={id}
            aria-current={active === id ? "true" : undefined}
            href={`#${id}`}
            onClick={(e) => {
              e.preventDefault();
              go(id);
            }}
          >
            {label}
          </a>
        ))}
      </nav>

      <section>
        <h1>HAPPY BIRTHDAY, {CONFIG.name.toUpperCase()}! ❤️</h1>
        <p className="hand">
          To the one and only {CONFIG.nickname.toUpperCase()}.
        </p>
        <p>
          Some people enter our lives unexpectedly and make ordinary days feel
          special. You are one of those people. 🎂
        </p>
        <div className="grid">
          <Photo i={0} onOpen={setZoom} />
        </div>
        <p>
          Officially one year older, but don't worry... your cuteness is still
          under investigation. 😂
        </p>
        <button className="btn" onClick={() => go("story")}>
          There's a lot more to tell you...
        </button>
      </section>

      <section id="story">
        <h2>Who knew Greet Technologies would give me a Madam Ji?</h2>
        <p>Some of my happiest days started as ordinary training days.</p>
        <div className="tl">
          {CONFIG.story.map((s) => (
            <p key={s}>🌷 {s}</p>
          ))}
        </div>
        <p className="hand">
          Official training report:
          <br />
          Productivity: Depends.
          <br />
          Gossip level: Unlimited.
          <br />
          Time-pass efficiency: 100%.
          <br />
          Memories created: Permanent.
        </p>
        <div className="grid">
          <Photo i={1} onOpen={setZoom} tilt={3} />
        </div>
      </section>

      <section id="tiffin">
        <h2>THE LEGENDARY TIFFIN STORY.</h2>
        <button
          className="box"
          onClick={() => setTiffin(!tiffin)}
          aria-label="Open the lunchbox"
          aria-expanded={tiffin}
        >
          {tiffin ? "🍛" : "🍱"}
        </button>
        <p>{tiffin ? "Tap to close" : "Tap the lunchbox"}</p>

        {tiffin && (
          <div className="paper hand">
            {CONFIG.tiffin.map((s, i) => (
              <p key={s} style={{ animationDelay: `${i * 0.6}s` }}>
                {s}
              </p>
            ))}
            <p>
              💬 Me: Just one bite?
              <br />
              💬 Madam Ji: ...
              <br />
              💭 Me internally: Best day of my life.
            </p>
            <p>
              <b>🏅 TIFFIN SHARING LEGEND: MADAM JI</b>
            </p>
            <small>(Totally imaginary dialogue.)</small>
            <p>Thank you for feeding both my stomach and my memories. ❤️</p>
          </div>
        )}
      </section>

      <section id="smoking">
        <h2>MY PERSONAL ANTI-SMOKING DEPARTMENT. 🚭</h2>
        <p className="paper">{CONFIG.smoking}</p>
        <div className="grid">
          {[
            "ME: Just one.",
            "MADAM JI: NO! 🙅‍♀️",
            "ME: Okay, Madam Ji. 🙇",
            "SMOKING POLICE: Case still under investigation. 🕵️‍♀️",
          ].map((c) => (
            <div key={c} className="note hand">
              {c}
            </div>
          ))}
        </div>
        <p className="hand">24/7 duty. No holidays. No excuses. 😂</p>
        <small>(Cartoon dialogue, just for fun.)</small>
      </section>

      <section id="dance">
        <h2>MADAM JI, WE NEED TO TALK! 💃</h2>
        <p className="paper">{CONFIG.dancing}</p>
        <div className="box" style={{ cursor: "default" }} aria-hidden="true">
          🎵💃🎶
        </div>
        <br />
        <button className="btn" onClick={() => setClosed(true)}>
          CASE CLOSED
        </button>
        <br />
        {closed && <span className="stamp">EXPOSED!</span>}
      </section>

      <section>
        <h2>Those Conversations I Still Remember. 💬</h2>
        {CONFIG.gossip.map((g, i) => (
          <div
            key={g}
            className="paper hand"
            style={{
              maxWidth: 480,
              borderRadius: 24,
              background: i % 2 ? t.lav : "#fff",
            }}
          >
            {g}
          </div>
        ))}
      </section>

      <section style={{ background: t.lav }}>
        <h2>Behind That Smile... 🌸</h2>
        <p className="paper hand">{CONFIG.emotional}</p>
      </section>

      <section>
        <h2>Some Official Reasons Why Madam Ji Is Special.</h2>
        <div className="grid">
          {CONFIG.cards.map(([title, text], i) => (
            <div
              key={title}
              className="note"
              style={{
                rotate: `${i % 2 ? 2 : -2}deg`,
                background: i % 2 ? t.lav : "#fff",
              }}
            >
              <b>{title}</b>
              <p className="hand">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2>Okay Madam Ji, A Few Confessions...</h2>
        {CONFIG.confessions.slice(0, count).map((c) => (
          <div key={c} className="paper hand">
            {c}
          </div>
        ))}
        {count < CONFIG.confessions.length && (
          <button className="btn" onClick={() => setCount(count + 1)}>
            Reveal a confession
          </button>
        )}
        <button className="btn" onClick={() => setEnough(true)}>
          Okay, Enough Compliments! 🙈
        </button>
        {enough && (
          <p className="hand">
            Sorry. Birthday privileges allow unlimited compliments.
          </p>
        )}
      </section>

      <section id="photos">
        <h2>Evidence That Madam Ji Is Actually Amazing.</h2>
        <p className="hand">
          Warning: Excessive cuteness detected. Proceed carefully. 🎀
        </p>
        <div className="grid">
          {[0, 1, 2, 3].map((i) => (
            <Photo
              key={i}
              i={i}
              onOpen={setZoom}
              tilt={i % 2 ? 4 : -4}
            />
          ))}
        </div>
      </section>

      <section id="letter">
        <h2>Something From My Heart.</h2>
        <button
          className="btn"
          onClick={() => setLetter(!letter)}
          aria-expanded={letter}
        >
          {letter ? "Close the letter" : "Open the letter 💌"}
        </button>
        {letter && (
          <div className="paper hand">
            {CONFIG.letter.map((s, i) => (
              <p key={s} style={{ animationDelay: `${i * 0.8}s` }}>
                {s}
              </p>
            ))}
          </div>
        )}
      </section>

      <section id="cake">
        <h2>One wish. One birthday. Unlimited happiness.</h2>
        <div className="cake" role="img" aria-label="Pink birthday cake">
          <div className="candles">
            {[1, 2, 3].map((n) => (
              <div key={n} className="candle">
                {!blown && <span className="flame" />}
              </div>
            ))}
          </div>
          <div className="tier" style={{ margin: "0 28px" }} />
          <div className="tier" />
        </div>
        <button className="btn" onClick={() => setBlown(!blown)}>
          {blown ? "Light them again" : "Blow the Candles!"}
        </button>
        {blown && (
          <>
            <p className="hand">May all your wishes come true, Madam Ji!</p>
            <p>
              Now don't forget to distribute birthday cake. We have
              expectations. 😂
            </p>
            {Array.from({ length: 50 }, (_, i) => (
              <span
                key={i}
                className="fall"
                style={{
                  top: -20,
                  left: `${(i * 37) % 100}%`,
                  animationDelay: `${(i % 10) * 0.12}s`,
                }}
              >
                {["🎉", "💖", "✨", "🌸"][i % 4]}
              </span>
            ))}
          </>
        )}
      </section>

      <section id="wishes">
        <h2>My Wishes for Madam Ji. 🌷</h2>
        <div className="grid">
          {CONFIG.wishes.map((w) => (
            <div key={w} className="note hand">
              {w}
            </div>
          ))}
        </div>
      </section>

      <section>
        <button
          className="btn"
          onClick={() => setHungry(!hungry)}
          aria-expanded={hungry}
        >
          MADAM JI, CLICK ONLY IF YOU ARE HUNGRY.
        </button>
        {hungry && (
          <div className="paper">
            <div className="box" aria-hidden="true">
              🍱🥟🤣
            </div>
            <h2>TIFFIN REQUEST APPROVED!</h2>
            <p>
              Madam Ji, your tiffin-sharing contract has officially been
              renewed for another year.
            </p>
            <p>Terms and conditions: One extra bite is compulsory.</p>
          </div>
        )}
      </section>

      <section id="final" style={{ background: t.wine, color: "#fff" }}>
        <h2>Happy Birthday, My Favourite Madam Ji! ❤️</h2>
        <p className="hand">
          Some people become beautiful memories without even trying.
          <br />
          Thank you for the care, the help, the laughter, the gossip, the
          tiffin, and all those ordinary moments.
          <br />
          Maybe those days were ordinary for everyone else. For me, they became
          some of the happiest memories.
          <br />
          Keep smiling, keep shining, and never stop being you.
        </p>
        <div className="grid wrap">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} style={{ width: "min(170px,42%)" }}>
              <Photo
                i={i}
                onOpen={setZoom}
                tilt={i % 2 ? 3 : -3}
              />
            </div>
          ))}
        </div>
        <div style={{ marginTop: 24 }}>
          {[
            [
              "Read My Message Again",
              () => {
                setLetter(true);
                go("letter");
              },
            ],
            ["See Our Memories", () => go("photos")],
            ["ONE LAST THING...", () => setLast(true)],
          ].map(([label, fn]) => (
            <button
              key={label}
              className="btn"
              style={{ background: t.blush, color: t.wine }}
              onClick={fn}
            >
              {label}
            </button>
          ))}
        </div>
        {last && (
         <p className="hand">
  No need to save me any tiffin!
  <br />
  Because I won't be there to finish it this time. 😂❤️
</p>
        )}
        <p className="paper hand" style={{ color: t.wine }}>
        
Maybe I don't remember every single day, every conversation, or every little detail. But I remember how happy those training days made me. I remember the gossip, the time pass, your stories, your care, your tiffin, your lectures, your dancing mystery, and even the emotional moments.

I wish I could be with you today, not just for this special occasion, but to celebrate this moment together. But life had other plans, and distance keeps us apart for now.

And I just wanted to make something special for someone who made those ordinary days special for me. ❤️
          <br />
          Happy Birthday, Shweta. Forever my Madam Ji. ❤️😂
        </p>
        <p style={{ paddingBottom: 70 }}>
          Made with care, a little madness, and lots of appreciation.
          Especially for SHWETA, MY MADAM JI.
          
        </p>
      </section>

      {/* Music controls */}
      {playing && (
        <input
          className="music"
          style={{ bottom: 76 }}
          type="range"
          min="0"
          max="1"
          step="0.1"
          defaultValue="1"
          aria-label="Volume"
          onChange={(e) => {
            if (audio.current) {
              audio.current.volume = Number(e.target.value);
            }
          }}
        />
      )}

      <button
        className="btn music"
        onClick={toggleMusic}
        aria-pressed={playing}
      >
        {musicError
          ? "Add a music file"
          : playing
            ? "⏸ Music"
            : "▶ Music"}
      </button>

      {zoom && (
        <div
          className="modal"
          role="dialog"
          aria-modal="true"
          onClick={() => setZoom(null)}
        >
          <div>
            <img src={zoom.src} alt={zoom.caption} />
            <p className="hand">{zoom.caption}</p>
            <button className="btn" onClick={() => setZoom(null)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
