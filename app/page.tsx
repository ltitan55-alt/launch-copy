"use client";

import { useMemo, useState } from "react";

type FormState = {
  title: string;
  genre: string;
  platform: string;
  mechanic: string;
  mood: string;
  audience: string;
  feature1: string;
  feature2: string;
  feature3: string;
  tone: "punchy" | "cinematic" | "cozy";
};

const sample: FormState = {
  title: "Mothlight Station",
  genre: "narrative puzzle adventure",
  platform: "PC and Steam Deck",
  mechanic: "rotate abandoned rooms to redirect beams of moonlight",
  mood: "melancholic, mysterious, and quietly hopeful",
  audience: "players who love compact atmospheric mysteries",
  feature1: "A hand-crafted station that changes with every beam you redirect",
  feature2: "A wordless story told through objects, sound, and light",
  feature3: "A focused 2–3 hour experience with no filler",
  tone: "cinematic",
};

const blank: FormState = {
  title: "",
  genre: "",
  platform: "PC",
  mechanic: "",
  mood: "",
  audience: "",
  feature1: "",
  feature2: "",
  feature3: "",
  tone: "punchy",
};

const toneWords = {
  punchy: { lead: "Jump into", verb: "Master", closer: "Built to be easy to start—and hard to put down." },
  cinematic: { lead: "Step into", verb: "Unravel", closer: "Every choice pulls you deeper into its world." },
  cozy: { lead: "Settle into", verb: "Explore", closer: "Take your time, find your rhythm, and make the journey your own." },
};

function clean(value: string, fallback: string) {
  return value.trim() || fallback;
}

export default function Home() {
  const [form, setForm] = useState<FormState>(sample);
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => {
    const title = clean(form.title, "Your Game");
    const genre = clean(form.genre, "indie adventure");
    const platform = clean(form.platform, "PC");
    const mechanic = clean(form.mechanic, "discover a fresh core mechanic");
    const mood = clean(form.mood, "distinctive and memorable");
    const audience = clean(form.audience, "players looking for something new");
    const words = toneWords[form.tone];
    const features = [form.feature1, form.feature2, form.feature3].map((item, index) =>
      clean(item, ["A focused, original core loop", "A world shaped by player choices", "A polished experience without filler"][index]),
    );
    const oneLiner = `${title} is a ${mood} ${genre} where you ${mechanic}.`;
    const description = `${words.lead} ${title}, a ${genre} created for ${audience}. ${words.verb} the art of ${mechanic}, then use what you learn to push further into a ${mood} world. ${words.closer}\n\nDesigned for ${platform}.`;
    const tags = Array.from(new Set([
      ...genre.toLowerCase().split(/\s+/),
      ...mood.toLowerCase().split(/[,\s]+/),
      "indie",
      form.tone,
    ].filter((tag) => tag.length > 3))).slice(0, 10);
    const social = `🎮 ${title} — ${oneLiner.replace(`${title} is `, "")}\n\n✨ ${features[0]}\n🔎 ${features[1]}\n⏱️ ${features[2]}\n\nWishlist / play now → [LINK]\n\n#indiedev #indiegame #gamedev`;
    return { title, oneLiner, description, features, tags, social };
  }, [form]);

  const fullText = `${result.title}\n\nONE-LINER\n${result.oneLiner}\n\nSTORE DESCRIPTION\n${result.description}\n\nKEY FEATURES\n${result.features.map((feature) => `• ${feature}`).join("\n")}\n\nSUGGESTED TAGS\n${result.tags.join(", ")}\n\nLAUNCH POST\n${result.social}`;

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function copyAll() {
    await navigator.clipboard.writeText(fullText);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  function download() {
    const blob = new Blob([fullText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${result.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "game"}-store-copy.txt`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Launch Copy home">
          <span className="brand-mark">LC</span>
          <span>LAUNCH COPY</span>
        </a>
        <div className="privacy"><span /> 100% local · no login · no data collection</div>
      </header>

      <aside className="afdian-verification" aria-label="爱发电创作者认证链接">
        <div>
          <strong>爱发电官方创作者认证</strong>
          <span>Launch Copy 已入驻爱发电，本网站为该创作者项目官网。</span>
        </div>
        <a href="https://ifdian.net/a/launchcopytool" target="_blank" rel="noreferrer">
          访问爱发电主页 · ifdian.net/a/launchcopytool
        </a>
      </aside>

      <section className="hero" id="top">
        <div>
          <p className="eyebrow">THE STORE-PAGE WORKBENCH FOR INDIE DEVS</p>
          <h1>Turn game ideas into<br /><em>copy that gets clicked.</em></h1>
          <p className="hero-copy">Generate a sharp one-liner, store description, feature list, tags, and launch post in under two minutes—without an API key.</p>
          <div className="hero-cta">
            <a className="primary-link" href="#generator">Try the free Lite version</a>
            <a className="secondary-link" href="https://ifdian.net/item/c4a5cd76830d11f1b9d45254001e7c00" target="_blank" rel="noreferrer">
              Get Launch Copy v1.0 · ¥59
            </a>
          </div>
        </div>
        <div className="hero-stats" aria-label="Product features">
          <div><strong>5</strong><span>assets in one pass</span></div>
          <div><strong>0</strong><span>accounts required</span></div>
          <div><strong>∞</strong><span>projects & revisions</span></div>
        </div>
      </section>

      <section className="workspace" id="generator" aria-label="Copy generator">
        <div className="panel input-panel">
          <div className="panel-head">
            <div><span className="step">01</span><h2>Describe your game</h2></div>
            <button className="text-button" onClick={() => setForm(sample)}>Load example</button>
          </div>

          <div className="form-grid">
            <label>Game title<input value={form.title} onChange={(e) => update("title", e.target.value)} placeholder="e.g. Mothlight Station" /></label>
            <label>Genre<input value={form.genre} onChange={(e) => update("genre", e.target.value)} placeholder="e.g. narrative puzzle adventure" /></label>
            <label className="wide">Core mechanic<textarea value={form.mechanic} onChange={(e) => update("mechanic", e.target.value)} placeholder="What does the player actually do?" rows={2} /></label>
            <label>Mood & atmosphere<input value={form.mood} onChange={(e) => update("mood", e.target.value)} placeholder="e.g. eerie but hopeful" /></label>
            <label>Target players<input value={form.audience} onChange={(e) => update("audience", e.target.value)} placeholder="e.g. fans of compact mysteries" /></label>
            <label>Platform<input value={form.platform} onChange={(e) => update("platform", e.target.value)} placeholder="PC, web, mobile…" /></label>
            <fieldset>
              <legend>Tone</legend>
              <div className="segmented">
                {(["punchy", "cinematic", "cozy"] as const).map((tone) => (
                  <button key={tone} className={form.tone === tone ? "active" : ""} onClick={() => update("tone", tone)} type="button">{tone}</button>
                ))}
              </div>
            </fieldset>
            <label className="wide">Feature 1<input value={form.feature1} onChange={(e) => update("feature1", e.target.value)} placeholder="Your strongest differentiator" /></label>
            <label className="wide">Feature 2<input value={form.feature2} onChange={(e) => update("feature2", e.target.value)} placeholder="A second concrete benefit" /></label>
            <label className="wide">Feature 3<input value={form.feature3} onChange={(e) => update("feature3", e.target.value)} placeholder="Scope, replayability, or experience length" /></label>
          </div>

          <button className="reset" onClick={() => setForm(blank)}>Clear all fields</button>
        </div>

        <div className="panel output-panel">
          <div className="panel-head sticky">
            <div><span className="step">02</span><h2>Your launch copy</h2></div>
            <div className="actions">
              <button className="secondary" onClick={download}>Download .txt</button>
              <button className="primary" onClick={copyAll}>{copied ? "Copied!" : "Copy everything"}</button>
            </div>
          </div>

          <article className="result-card accent-card">
            <div className="result-label"><span>ONE-LINER</span><small>≤ 160 characters</small></div>
            <p className="one-liner">{result.oneLiner}</p>
          </article>
          <article className="result-card">
            <div className="result-label"><span>STORE DESCRIPTION</span></div>
            {result.description.split("\n\n").map((line) => <p key={line}>{line}</p>)}
          </article>
          <article className="result-card">
            <div className="result-label"><span>KEY FEATURES</span></div>
            <ul>{result.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
          </article>
          <article className="result-card">
            <div className="result-label"><span>SUGGESTED TAGS</span></div>
            <div className="tags">{result.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
          </article>
          <article className="result-card">
            <div className="result-label"><span>LAUNCH POST</span><small>X · Bluesky · Mastodon</small></div>
            <pre>{result.social}</pre>
          </article>
        </div>
      </section>

      <section className="upgrade" id="upgrade">
        <div className="upgrade-copy">
          <p className="eyebrow">FREE TO TRY · ONE-TIME UPGRADE</p>
          <h2>Start with Lite. Upgrade when the launch gets real.</h2>
          <p>Use the free generator above for a quick first draft. The full offline toolkit adds the reusable assets you need to finish a store page and announce the launch without starting from a blank document.</p>
          <a className="primary-link" href="https://ifdian.net/item/c4a5cd76830d11f1b9d45254001e7c00" target="_blank" rel="noreferrer">
            Get the full offline toolkit · ¥59
          </a>
          <small>One-time purchase · automatic delivery · no subscription · no manual support required</small>
        </div>
        <div className="compare" aria-label="Lite and full version comparison">
          <div className="compare-head"><span>What you get</span><strong>Lite</strong><strong>Full v1.0</strong></div>
          <div><span>English one-liner</span><b>✓</b><b>✓</b></div>
          <div><span>Store description</span><b>✓</b><b>✓</b></div>
          <div><span>Feature list, tags & launch post</span><b>✓</b><b>✓</b></div>
          <div><span>Punchy, Cinematic & Cozy tones</span><b>—</b><b>✓</b></div>
          <div><span>40 launch-hook templates</span><b>—</b><b>✓</b></div>
          <div><span>Store-page shipping checklist</span><b>—</b><b>✓</b></div>
          <div><span>Chinese guide & zero-support FAQ</span><b>—</b><b>✓</b></div>
        </div>
      </section>

      <section className="checklist">
        <div><p className="eyebrow">BONUS · QUICK SHIP CHECKLIST</p><h2>Before you hit publish</h2></div>
        <ol>
          <li><span>1</span><div><strong>Lead with the mechanic</strong><p>Show what the player does before explaining the lore.</p></div></li>
          <li><span>2</span><div><strong>Use specific proof</strong><p>Replace “immersive” with a concrete feature, scope, or outcome.</p></div></li>
          <li><span>3</span><div><strong>Read it out loud</strong><p>Trim any sentence you cannot say in one comfortable breath.</p></div></li>
          <li><span>4</span><div><strong>End with one action</strong><p>Choose wishlist, download, or follow—never all three.</p></div></li>
        </ol>
      </section>

      <footer>
        <span>LAUNCH COPY v1.0</span>
        <a href="https://ifdian.net/a/launchcopytool" target="_blank" rel="noreferrer">
          Launch Copy 已入驻爱发电 · ifdian.net/a/launchcopytool
        </a>
        <span>Runs entirely in your browser. Your ideas stay yours.</span>
      </footer>
    </main>
  );
}
