/* ADAMMATION — site behaviour. Content comes from js/content.js */
{
  const S = window.SITE;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  // music videos with a YouTube ID get their thumbnail straight from YouTube
  [...S.musicVideos, ...S.visualizers].forEach(it => { if (it && !it.img && it.youtube) it.img = `https://i.ytimg.com/vi/${encodeURIComponent(it.youtube)}/maxresdefault.jpg`; });
  const has = it => it && it.img;
  const groups = { art: S.artworks.filter(has), mv: S.musicVideos.filter(has), viz: S.visualizers.filter(has), reel: (S.reels || []).filter(it => it && it.video) };
  const tri = '<svg viewBox="0 0 20 20" aria-hidden="true"><use href="#i-tri"/></svg>';
  const pad = n => String(n).padStart(2, "0");

  /* ---------- smooth scroll ---------- */
  let lenis = null;
  if (!calm && window.Lenis) {
    try {
      lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
      const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    } catch (e) { lenis = null; }
  }
  const scrollToEl = (el, instant) => {
    const y = el ? el.getBoundingClientRect().top + scrollY - 70 : 0;
    if (lenis) lenis.scrollTo(Math.max(0, y), { immediate: !!instant, duration: 1.2 });
    else scrollTo({ top: Math.max(0, y), behavior: instant || calm ? "auto" : "smooth" });
  };

  /* ---------- render ---------- */
  const row = (g, it, i, n, meta) => `
    <button class="row" type="button" data-open="${g}" data-i="${i}" data-peek="${esc(it.img)}" data-cur="View">
      <span class="n">${pad(n)}</span>
      <span class="t"><img src="${esc(it.img)}" alt="" loading="lazy" decoding="async">${esc(it.title)}</span>
      <span class="m">${esc(meta)}</span>
      <span class="y">${esc(it.year)}</span>
      <span class="a" aria-hidden="true">↗</span>
    </button>`;

  // work: artworks grid + list
  $("#g-art").innerHTML = groups.art.map((it, i) => `
    <button class="tile rv" style="--d:${i % 4}" type="button" data-open="art" data-i="${i}" data-cur="View">
      <span class="ph"><img src="${esc(it.img)}" alt="${esc(it.title)}" loading="lazy" decoding="async"></span>
      <span class="cap"><i>${pad(i + 1)}</i><b>${esc(it.title)}</b><span>${esc(it.year)}</span></span>
    </button>`).join("");
  $("#l-art").innerHTML = groups.art.map((it, i) => row("art", it, i, i + 1, it.artist || it.medium || "")).join("");

  $("#g-mv").innerHTML = groups.mv.map((it, i) => `
    <button class="mv rv" style="--d:${i % 2}" data-open="mv" data-i="${i}" data-cur="Play" type="button">
      <span class="frame" data-title="${esc(it.title)}"><img src="${esc(it.img)}" alt="" loading="lazy" decoding="async"><span class="play">${tri}</span></span>
      <span class="meta"><span><b>${esc(it.title)}</b><small>${esc(it.artist)}</small></span><span>${esc(it.year)}</span></span>
    </button>`).join("");

  const wideCard = (g, it, i, d) => `
    <button class="mv rv" style="--d:${d}" data-open="${g}" data-i="${i}" data-cur="Play" type="button">
      <span class="frame" data-title="${esc(it.title)}"><img src="${esc(it.img)}" alt="" loading="lazy" decoding="async"><span class="play">${tri}</span></span>
      <span class="meta"><span><b>${esc(it.title)}</b><small>${esc(it.artist)}</small></span><span>${esc(it.year)}</span></span>
    </button>`;
  const vizYT = groups.viz.some(it => it.youtube);
  if (vizYT) $("#g-viz").className = "mvs three";
  $("#g-viz").innerHTML = vizYT ? groups.viz.map((it, i) => wideCard("viz", it, i, i % 3)).join("") : groups.viz.map((it, i) => `
    <button class="viz rv" style="--d:${i % 4}" data-open="viz" data-i="${i}" data-cur="Play" type="button">
      <span class="frame"><img src="${esc(it.img)}" alt="" loading="lazy" decoding="async">
        ${it.video ? `<video src="${esc(it.video)}" muted loop playsinline preload="none"></video>` : ""}
        <span class="play">${tri}</span></span>
      <span class="meta"><b>${esc(it.title)}</b><span>${esc(it.artist)} · ${esc(it.year)}</span></span>
    </button>`).join("");

  // home: selected work, top 3 of each kind behind tabs
  const tabs = [["mv", "work-music-videos"], ["art", "work-artworks"], ["viz", "work-visualizers"]].filter(([g]) => groups[g].length);
  const selKey = { mv: "musicVideos", art: "artworks", viz: "visualizers" };
  const norm = t => String(t || "").toLowerCase().replace(/[^a-z0-9$]/g, "");
  const pickSel = g => {
    const want = (S.selected && S.selected[selKey[g]]) || [];
    const out = [];
    want.forEach(t => { const i = groups[g].findIndex(it => norm(it.title) === norm(t)); if (i > -1) out.push([groups[g][i], i]); });
    return out.length ? out : groups[g].slice(0, 3).map((it, i) => [it, i]);
  };
  const selCard = (g, it, i, d) => g === "art" ? `
    <button class="tile" style="--d:${d}" type="button" data-open="art" data-i="${i}" data-cur="View">
      <span class="ph"><img src="${esc(it.img)}" alt="${esc(it.title)}" loading="lazy" decoding="async"></span>
      <span class="cap"><i>${pad(i + 1)}</i><b>${esc(it.title)}</b><span>${esc(it.year)}</span></span>
    </button>` : wideCard(g, it, i, d).replace('class="mv rv"', 'class="mv"');
  const showTab = g => {
    $$("#sel-tabs [data-tab]").forEach(b => { const on = b.dataset.tab === g; b.classList.toggle("on", on); b.setAttribute("aria-selected", String(on)); });
    const grid = $("#sel-grid");
    grid.classList.remove("swap"); void grid.offsetWidth; grid.classList.add("swap");
    grid.innerHTML = pickSel(g).map(([it, i], k) => selCard(g, it, i, k)).join("");
    const t = tabs.find(x => x[0] === g); $("#sel-all").href = "#" + t[1];
    if (lenis) lenis.resize();
  };
  $$("#sel-tabs [data-tab]").forEach(b => {
    if (!groups[b.dataset.tab].length) { b.hidden = true; return; }
    $("sup", b).textContent = groups[b.dataset.tab].length;
    b.addEventListener("click", () => showTab(b.dataset.tab));
  });
  if (tabs.length) showTab(tabs[0][0]);
  const picks = tabs.flatMap(([g]) => pickSel(g));

  // vinyl pop-outs: the reels come out of the record and play (artworks only if there are no reels)
  const reelPops = groups.reel.length > 0;
  const popItems = reelPops
    ? groups.reel.map((it, i) => ["reel", i, it])
    : groups.art.slice(0, 10).map((it, i) => ["art", i, it]);
  const wideSpots = [[-22, -31, -5], [24, 31, 4], [-26, 30, 3], [24, -30, -4]];
  const tallSpots = [[12, -36, 4], [38, -6, 5], [-6, 37, 2], [-30, 27, -4], [-40, -4, -5], [40, 18, 3]];
  let wN = 0, tN = 0;
  $("#pops").innerHTML = popItems.map(([g, i, it], k) => {
    if (g === "reel") {
      const [x, y, t] = it.tall ? tallSpots[tN++ % tallSpots.length] : wideSpots[wN++ % wideSpots.length];
      return `<button class="pop pop-reel${it.tall ? " tall" : ""}" type="button" data-open="reel" data-i="${i}" data-cur="Sound on" tabindex="-1"
        style="--x:${x}cqw;--y:${y}cqw;--t:${t}deg;--k:${k}" aria-label="${esc(it.title)}">
        <video src="${esc(it.video)}" ${it.img ? `poster="${esc(it.img)}"` : ""} muted loop playsinline preload="metadata"></video>
        <span class="snd-tag" aria-hidden="true"><i></i><i></i><i></i></span></button>`;
    }
    const a = -90 + 18 + (360 / popItems.length) * k;
    const x = Math.cos(a * Math.PI / 180) * 39, y = Math.sin(a * Math.PI / 180) * 39;
    const t = ((k * 37) % 13) - 6;
    return `<button class="pop" type="button" data-open="${g}" data-i="${i}" data-cur="View" tabindex="-1"
      style="--x:${x.toFixed(2)}cqw;--y:${y.toFixed(2)}cqw;--t:${t}deg;--k:${k}" aria-label="${esc(it.title)}"><img src="${esc(it.img)}" alt="" loading="lazy" decoding="async"></button>`;
  }).join("");
  if (reelPops) $("#hint").textContent = "Hover the record and the reels come out. Hover one to hear it.";

  // counts in the hero tracklist + badge
  const nArt = groups.art.length;
  $$(".t-n").forEach(el => el.textContent = nArt);
  $(".t-art").textContent = "0:" + pad(nArt);
  $(".t-sel").textContent = "0:" + pad(picks.length);
  $(".t-rec").textContent = "0:" + pad(popItems.length);
  if (reelPops) {
    const vids = $$(".pop-reel video"); let total = 0, got = 0;
    vids.forEach(v => v.addEventListener("loadedmetadata", () => {
      total += v.duration || 0;
      if (++got === vids.length) $(".t-rec").textContent = Math.floor(total / 60) + ":" + pad(Math.round(total % 60));
    }, { once: true }));
  }
  const badge = $("#badge"); if (badge) badge.textContent = String(nArt).padStart(3, "0");
  $$(".t-mvn").forEach(el => el.textContent = groups.mv.length);
  const tmv = $(".t-mv"); if (tmv) tmv.textContent = "0:" + pad(groups.mv.length);
  if (!groups.mv.length) $$('.tracks a[href="#work-music-videos"]').forEach(a => a.closest("li").hidden = true);

  // hide work sections that have nothing yet
  [["work-artworks", groups.art], ["work-music-videos", groups.mv], ["work-visualizers", groups.viz]].forEach(([id, arr]) => {
    const l = $(`#filters a[data-sec="${id}"]`);
    if (l) $("sup", l).textContent = arr.length || "";
    if (arr.length) return;
    document.getElementById(id).hidden = true;
    if (l) l.hidden = true;
  });
  $("#w-count").textContent = groups.art.length + groups.mv.length + groups.viz.length;

  // contact
  $("#email").textContent = S.email;
  $("#email").href = "mailto:" + S.email;
  $("#socials").innerHTML = S.socials.filter(x => x.url && !/^https?:\/\/(www\.)?[^/]+\/?$/.test(x.url))
    .map(s => `<a class="glass" href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)} <span aria-hidden="true">↗</span></a>`).join("");
  $$(".yr").forEach(el => el.textContent = new Date().getFullYear());

  /* ---------- grid / list toggle ---------- */
  const setView = list => {
    $("#v-work").classList.toggle("as-list", list);
    $("#v-grid").classList.toggle("on", !list); $("#v-grid").setAttribute("aria-pressed", String(!list));
    $("#v-list").classList.toggle("on", list); $("#v-list").setAttribute("aria-pressed", String(list));
    try { localStorage.setItem("adm-view", list ? "list" : "grid"); } catch (e) {}
    if (lenis) lenis.resize();
  };
  $("#v-grid").addEventListener("click", () => setView(false));
  $("#v-list").addEventListener("click", () => setView(true));
  try { if (localStorage.getItem("adm-view") === "list") setView(true); } catch (e) {}

  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
  $$(".rv").forEach(el => io.observe(el));

  /* ---------- router (#work = work page, everything else = home) ---------- */
  let current = null;
  const views = { home: $("#v-home"), work: $("#v-work") };
  const route = () => {
    const h = decodeURIComponent(location.hash.slice(1));
    const next = h.startsWith("work") ? "work" : "home";
    let target = h && h !== "home" && h !== "work" ? document.getElementById(h) : null;
    if (target && target.hidden) target = null;
    const swap = () => {
      for (const k in views) views[k].hidden = k !== next;
      const navKey = h === "about" || h === "contact" ? h : next;
      $$(".nav [data-nav]").forEach(a => a.setAttribute("aria-current", String(a.dataset.nav === navKey)));
      document.title = next === "work" ? "Work — ADAMMATION" : "ADAMMATION";
    };
    if (next !== current) {
      const first = current === null;
      current = next;
      const go = () => { swap(); if (lenis) lenis.resize(); scrollToEl(target, true); };
      if (!first && document.startViewTransition && !calm) document.startViewTransition(go);
      else go();
      if (target && !first) setTimeout(() => scrollToEl(target), 60);
    } else { swap(); scrollToEl(target, false); }
  };
  addEventListener("hashchange", route);
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    if (a.id === "totop") { e.preventDefault(); scrollToEl(null); return; }
    const href = a.getAttribute("href");
    if (href === location.hash || (href === "#home" && !location.hash)) { e.preventDefault(); route(); }
  });
  route();

  // filter pills follow the scroll
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) $$("#filters a").forEach(a => a.classList.toggle("on", a.dataset.sec === e.target.id));
  }), { rootMargin: "-40% 0px -55% 0px" });
  $$("#v-work .sec").forEach(s => spy.observe(s));

  /* ---------- vinyl ---------- */
  const deck = $("#deck"), vinyl = $("#vinyl"), disc = $("#disc");
  const setOpen = v => {
    deck.classList.toggle("open", v);
    vinyl.setAttribute("aria-expanded", String(v));
    $$(".pop", deck).forEach(b => b.tabIndex = v ? 0 : -1);
    $$(".pop-reel", deck).forEach(b => {
      const vid = $("video", b);
      if (v) { vid.muted = true; vid.play().catch(() => {}); }
      else { vid.pause(); vid.muted = true; b.classList.remove("loud"); }
    });
  };
  // hovering a reel on the record turns its sound on (browsers allow sound once the visitor has clicked anywhere on the page)
  const loud = (b, onOff) => {
    const vid = $("video", b);
    $$(".pop-reel", deck).forEach(o => { if (o !== b) { $("video", o).muted = true; o.classList.remove("loud"); } });
    if (!onOff) { vid.muted = true; b.classList.remove("loud"); return; }
    const activated = !navigator.userActivation || navigator.userActivation.hasBeenActive;
    if (!activated) { b.dataset.cur = "Click for sound"; return; }
    vid.muted = false; vid.volume = 0.9;
    vid.play().then(() => b.classList.add("loud")).catch(() => { vid.muted = true; vid.play().catch(() => {}); b.dataset.cur = "Click for sound"; });
  };
  $$(".pop-reel", deck).forEach(b => {
    b.addEventListener("pointerenter", () => { if (fine) loud(b, true); });
    b.addEventListener("pointerleave", () => { if (fine) loud(b, false); b.dataset.cur = "Sound on"; });
  });
  if (fine) {
    vinyl.addEventListener("pointerenter", () => setOpen(true));
    deck.addEventListener("pointerleave", () => setOpen(false));
  } else {
    $("#hint").textContent = "Tap the record and the reels come out. Tap one to watch.";
  }
  vinyl.addEventListener("click", () => setOpen(!deck.classList.contains("open")));
  deck.addEventListener("focusout", e => { if (e.relatedTarget && !deck.contains(e.relatedTarget)) setOpen(false); });
  if (!calm) {
    let ang = 0, sp = 0.03, last = performance.now(), vis = true;
    new IntersectionObserver(es => { vis = es[0].isIntersecting; }).observe(deck);
    const spin = now => {
      const dt = Math.min(64, now - last); last = now;
      sp += ((deck.classList.contains("open") ? 0.2 : 0.03) - sp) * 0.04;
      if (vis) { ang = (ang + sp * dt) % 360; disc.style.transform = `rotate(${ang}deg)`; }
      requestAnimationFrame(spin);
    };
    requestAnimationFrame(spin);
  }

  /* ---------- lightbox ---------- */
  const lb = $("#lb"), media = $("#lb-media");
  let lg = "art", li = 0, lastFocus = null;
  // YouTube only plays embeds on a real web address (http/https), and needs the page's address sent along.
  // Opened as a file, or inside a preview frame, we show the thumbnail with a "Watch on YouTube" link instead.
  const onWeb = /^https?:$/.test(location.protocol);
  let framed = false; try { framed = window.top !== window.self; } catch (e) { framed = true; }
  const canEmbed = onWeb && !framed;
  const ytWatch = id => `https://www.youtube.com/watch?v=${encodeURIComponent(id)}`;
  const yt = (id, it) => canEmbed
    ? `<iframe src="https://www.youtube.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&playsinline=1&origin=${encodeURIComponent(location.origin)}" title="${esc(it.title)} music video" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen; clipboard-write; web-share" allowfullscreen></iframe>`
    : `<a class="ytout" href="${ytWatch(id)}" target="_blank" rel="noopener"><img src="${esc(it.img)}" alt="${esc(it.title)}"><span class="play">${tri}</span><b>Watch on YouTube ↗</b></a>`;
  const show = () => {
    const list = groups[lg], it = list[li];
    media.classList.remove("ready");
    let html;
    if (lg === "art" || (!it.youtube && !it.video)) html = `<img src="${esc(it.img)}" alt="${esc(it.title)}">`;
    else if (it.youtube) html = yt(it.youtube, it);
    else html = `<video src="${esc(it.video)}" ${lg === "viz" ? "loop muted" : "controls"} autoplay playsinline poster="${esc(it.img)}"></video>`;
    media.innerHTML = html;
    const m = media.querySelector("img,video,iframe");
    const ready = () => requestAnimationFrame(() => media.classList.add("ready"));
    if (m && m.tagName === "IMG" && !m.complete) m.addEventListener("load", ready, { once: true }); else ready();
    $("#lb-title").textContent = it.title;
    $("#lb-meta").textContent = [it.artist, it.medium || it.role, it.year].filter(Boolean).join(" · ");
    $("#lb-count").textContent = `${pad(li + 1)} / ${pad(list.length)}`;
    const ytl = $("#lb-yt");
    if (lg !== "art" && it.youtube) { ytl.href = ytWatch(it.youtube); ytl.hidden = false; } else ytl.hidden = true;
  };
  const open = (g, i) => {
    if (!groups[g] || !groups[g][i]) return;
    lg = g; li = i; lastFocus = document.activeElement;
    $("#cur").classList.remove("on"); $("#peek").classList.remove("on");
    $$(".reel.playing, .viz.playing").forEach(c => stopIn(c, false));
    $$(".pop-reel video").forEach(v => { v.muted = true; v.pause(); });
    show();
    lb.classList.add("open"); lb.setAttribute("aria-hidden", "false");
    if (lenis) lenis.stop(); document.documentElement.style.overflow = "hidden";
    $("#lb-x").focus();
  };
  const close = () => {
    lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true");
    setTimeout(() => { if (!lb.classList.contains("open")) media.innerHTML = ""; }, 400);
    if (lenis) lenis.start(); document.documentElement.style.overflow = "";
    if (lastFocus) lastFocus.focus({ preventScroll: true });
    if (deck.classList.contains("open")) $$(".pop-reel video").forEach(v => v.play().catch(() => {}));
  };
  const step = d => { const n = groups[lg].length; li = (li + d + n) % n; show(); };
  document.addEventListener("click", e => { const b = e.target.closest("[data-open]"); if (b) open(b.dataset.open, +b.dataset.i); });
  $("#lb-x").addEventListener("click", close);
  $("#lb-prev").addEventListener("click", () => step(-1));
  $("#lb-next").addEventListener("click", () => step(1));
  lb.addEventListener("click", e => { if (e.target.classList.contains("lb-stage")) close(); });
  addEventListener("keydown", e => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowRight") step(1);
    else if (e.key === "ArrowLeft") step(-1);
    else if (e.key === "Tab") {
      const f = $$("button,a[href]:not([hidden]),iframe,video[controls]", lb); const a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });

  // reels + visualizers play on hover (mouse) or when on screen (touch)
  const playIn = card => { const v = card.querySelector("video"); if (!v) return; card.classList.add("playing"); v.play().catch(() => card.classList.remove("playing")); };
  const stopIn = (card, reset) => { const v = card.querySelector("video"); if (!v) return; v.pause(); if (reset) v.currentTime = 0; card.classList.remove("playing"); };
  if (fine) {
    document.addEventListener("pointerover", e => { const c = e.target.closest(".viz, .reel"); if (c && !c.classList.contains("playing")) playIn(c); });
    document.addEventListener("pointerout", e => { const c = e.target.closest(".viz, .reel"); if (c && !c.contains(e.relatedTarget)) stopIn(c, true); });
  } else if (!calm) {
    const vio = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? playIn(e.target) : stopIn(e.target, false)), { threshold: 0.6 });
    $$(".reel, .viz").forEach(c => vio.observe(c));
  }

  /* ---------- cursor label + hover preview for tracklist rows ---------- */
  if (fine && !calm) {
    const cur = $("#cur"), peek = $("#peek"), pimg = $("#peek-img");
    let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y, px = x, py = y;
    addEventListener("pointermove", e => {
      x = e.clientX; y = e.clientY;
      const r = e.target.closest("[data-peek]");
      if (r) { if (pimg.getAttribute("src") !== r.dataset.peek) pimg.src = r.dataset.peek; peek.classList.add("on"); cur.classList.remove("on"); }
      else {
        peek.classList.remove("on");
        const t = e.target.closest("[data-cur]");
        if (t) { cur.textContent = t.dataset.cur; cur.classList.add("on"); } else cur.classList.remove("on");
      }
    });
    const loop = () => {
      cx += (x - cx) * 0.22; cy += (y - cy) * 0.22; px += (x - px) * 0.12; py += (y - py) * 0.12;
      cur.style.left = cx + 16 + "px"; cur.style.top = cy + 16 + "px";
      peek.style.left = px + 150 + "px"; peek.style.top = py + "px";
      requestAnimationFrame(loop);
    };
    loop();
  }

  /* ---------- YouTube thumbnail fallback (maxres → hq → title card) ---------- */
  document.addEventListener("error", e => {
    const im = e.target;
    if (!im || im.tagName !== "IMG") return;
    if (/i\.ytimg\.com\/.+maxresdefault/.test(im.src)) { im.src = im.src.replace("maxresdefault", "hqdefault"); return; }
    const f = im.closest(".frame"); if (f) f.classList.add("noimg");
  }, true);
  // YouTube serves a tiny 120px grey image when a video has no HD thumbnail: swap to the standard one
  document.addEventListener("load", e => {
    const im = e.target;
    if (im && im.tagName === "IMG" && /maxresdefault/.test(im.src) && im.naturalWidth <= 120) im.src = im.src.replace("maxresdefault", "hqdefault");
  }, true);

  /* ---------- giant wordmark always fits the width ---------- */
  const giant = $(".giant");
  const fit = () => {
    const sp = giant.firstElementChild; giant.style.fontSize = "100px";
    const w = giant.clientWidth, tw = sp.getBoundingClientRect().width;
    if (w && tw) giant.style.fontSize = (100 * w / tw * 0.99) + "px";
  };
  fit(); addEventListener("resize", fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);

  /* ---------- sky scenes: hills drift a little with the pointer ---------- */
  if (fine && !calm) {
    $$(".sky").forEach(sky => {
      sky.addEventListener("pointermove", e => {
        const r = sky.getBoundingClientRect();
        sky.style.setProperty("--px", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
        sky.style.setProperty("--py", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
      });
      sky.addEventListener("pointerleave", () => { sky.style.setProperty("--px", 0); sky.style.setProperty("--py", 0); });
    });
  }

  /* ---------- click sound effects (js/sfx.js) ---------- */
  const sfx = name => { if (window.SFX) window.SFX.play(name); };
  const snd = $("#snd");
  if (snd && window.SFX) {
    snd.setAttribute("aria-pressed", String(window.SFX.on));
    snd.addEventListener("click", () => {
      window.SFX.set(!window.SFX.on);
      snd.setAttribute("aria-pressed", String(window.SFX.on));
      if (window.SFX.on) sfx("select");
    });
  }
  /* ---------- light / dark toggle ---------- */
  const thm = $("#thm"), root = document.documentElement, tc = document.querySelector('meta[name="theme-color"]');
  const applyTheme = t => {
    root.dataset.theme = t;
    if (thm) thm.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
    if (tc) tc.content = t === "dark" ? "#0d0d0d" : "#f5f3ef";
  };
  applyTheme(root.dataset.theme === "dark" ? "dark" : "light");
  if (thm) thm.addEventListener("click", () => {
    const t = root.dataset.theme === "dark" ? "light" : "dark";
    root.classList.add("theming");
    applyTheme(t);
    try { localStorage.setItem("adm-theme", t); } catch (e) {}
    setTimeout(() => root.classList.remove("theming"), 500);
    sfx("select");
  });
  document.addEventListener("click", e => {
    const t = e.target;
    if (t.closest("#snd, #thm")) return;
    if (t.closest("#vinyl")) return sfx(deck.classList.contains("open") ? "back" : "power");
    const o = t.closest("[data-open]");
    if (o) return sfx(o.dataset.open === "art" ? "coin" : "up");
    if (t.closest("#lb-x") || t.classList.contains("lb-stage")) return sfx("back");
    if (t.closest("#lb-prev, #lb-next, #v-grid, #v-list, #sel-tabs")) return sfx("tick");
    if (t.closest("#copy")) return sfx("coin");
    if (t.closest("a, button")) return sfx("select");
  }, true);
  addEventListener("keydown", e => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") sfx("back");
    else if (e.key === "ArrowRight" || e.key === "ArrowLeft") sfx("tick");
  }, true);

  /* ---------- copy email ---------- */
  const toast = msg => { const t = $("#toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("on"), 2200); };
  $("#copy").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(S.email); toast("Copied. Talk soon."); }
    catch (e) {
      const r = document.createRange(); r.selectNodeContents($("#email"));
      const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
      toast("Selected. Press ⌘ + C to copy");
    }
  });
}
