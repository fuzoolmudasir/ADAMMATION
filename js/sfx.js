/* ADAMMATION — click sound effects, synthesised live with the Web Audio API (no audio files).
   PS1-style menu blips for everyday clicks, 8-bit chiptune for opening work.
   The speaker button in the header turns them on/off (remembered per visitor). */
window.SFX = (() => {
  let ctx = null, master = null;
  let on = true;
  try { on = localStorage.getItem("adm-sound") !== "off"; } catch (e) {}

  const init = () => {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    // warm low-pass + a short echo, for that soft PS1 "room" feel
    master = ctx.createGain(); master.gain.value = 0.5;
    const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 5200;
    const delay = ctx.createDelay(); delay.delayTime.value = 0.085;
    const fb = ctx.createGain(); fb.gain.value = 0.22;
    const wet = ctx.createGain(); wet.gain.value = 0.18;
    master.connect(lp); lp.connect(ctx.destination);
    lp.connect(delay); delay.connect(fb); fb.connect(delay); delay.connect(wet); wet.connect(ctx.destination);
    return ctx;
  };

  // one note: wave type, start/end pitch, length, volume, start offset
  const tone = (type, f0, f1, len, vol, at = 0) => {
    const c = ctx, t = c.currentTime + at;
    const o = c.createOscillator(), g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    if (f1 && f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + len);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(g); g.connect(master);
    o.start(t); o.stop(t + len + 0.03);
  };

  const sounds = {
    // PS1 menu cursor: short, soft glassy blip
    tick: () => { tone("triangle", 1320, 1150, 0.05, 0.16); tone("sine", 2640, 2400, 0.03, 0.04); },
    // PS1 confirm: two quick bright notes
    select: () => { tone("triangle", 880, 880, 0.06, 0.16); tone("triangle", 1318, 1318, 0.14, 0.16, 0.055); tone("sine", 2636, 2636, 0.1, 0.03, 0.055); },
    // PS1 cancel: falling blip
    back: () => { tone("triangle", 740, 420, 0.13, 0.17); },
    // 8-bit coin: two square notes
    coin: () => { tone("square", 988, 988, 0.08, 0.07); tone("square", 1319, 1319, 0.34, 0.07, 0.075); },
    // 8-bit power-up: fast rising arpeggio
    power: () => { [523, 659, 784, 1047, 1319].forEach((f, i) => tone("square", f, f, 0.07, 0.06, i * 0.045)); },
    // 8-bit jump: quick upward sweep
    jump: () => { tone("square", 320, 960, 0.16, 0.06); },
    // 8-bit 1-up style: three rising notes
    up: () => { [1319, 1568, 2637].forEach((f, i) => tone("square", f, f, 0.09, 0.05, i * 0.08)); }
  };

  const play = name => {
    if (!on || !sounds[name]) return;
    if (!init()) return;
    if (ctx.state === "suspended") ctx.resume();
    try { sounds[name](); } catch (e) {}
  };
  const set = v => { on = v; try { localStorage.setItem("adm-sound", v ? "on" : "off"); } catch (e) {} };
  return { play, set, get on() { return on; } };
})();
