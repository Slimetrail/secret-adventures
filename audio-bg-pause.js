/* WO-AUDIO-PAUSE-ON-BACKGROUND: pause all game audio/video while the app is in the background, resume on return.
   Hooks: visibilitychange (hidden/visible) and pagehide/pageshow.
   Only resumes what this handler paused; never unmutes; never resumes something the game or user had already stopped. */
(function () {
  "use strict";
  if (window.__audioBgPause) return;
  var ctxs = [];
  // Record every AudioContext the game creates (including ones created later).
  ["AudioContext", "webkitAudioContext"].forEach(function (name) {
    var Orig = window[name];
    if (typeof Orig !== "function") return;
    var Wrapped = function () {
      var c = Reflect.construct(Orig, arguments, new.target || Wrapped);
      ctxs.push(c);
      return c;
    };
    Wrapped.prototype = Orig.prototype;
    try { Object.setPrototypeOf(Wrapped, Orig); } catch (e) {}
    window[name] = Wrapped;
  });

  var media = [];
  function note(m) { if (m && media.indexOf(m) < 0) media.push(m); }
  try {
    var OrigAudio = window.Audio;
    if (typeof OrigAudio === "function") {
      var WA = function () { var m = Reflect.construct(OrigAudio, arguments, new.target || WA); note(m); return m; };
      WA.prototype = OrigAudio.prototype;
      try { Object.setPrototypeOf(WA, OrigAudio); } catch (e) {}
      window.Audio = WA;
    }
  } catch (e) {}
  try {
    var MP = HTMLMediaElement.prototype, origPlay = MP.play;
    MP.play = function () {
      note(this);
      // A play() while we hold audio paused (game cue change, splash advancing) must not sound in the background.
      if (away) {
        var el = this;
        if (released.indexOf(el) >= 0) released.splice(released.indexOf(el), 1);
        var pr = origPlay.apply(this, arguments);
        var hold = function () { if (away) pauseMedia(el); };
        if (pr && pr.then) pr.then(hold, function () {}); else hold();
        return pr;
      }
      return origPlay.apply(this, arguments);
    };
    var origPause = MP.pause;
    MP.pause = function () {
      // The game/splash stopped this element itself while we were away: do not restart it on return.
      if (away && !internal && pausedMedia.indexOf(this) >= 0 && released.indexOf(this) < 0) released.push(this);
      return origPause.apply(this, arguments);
    };
  } catch (e) {}

  var away = false;          // we are holding audio paused
  var hiddenByVis = false;   // document hidden (visibilitychange)
  var hiddenByPage = false;  // pagehide without a later pageshow
  var pausedCtx = [];
  var pausedMedia = [];
  var released = [];
  var internal = false;

  function mediaAll() {
    var list = media.slice();
    try {
      var dom = document.querySelectorAll("audio,video");
      for (var i = 0; i < dom.length; i++) if (list.indexOf(dom[i]) < 0) list.push(dom[i]);
    } catch (e) {}
    return list;
  }
  function pauseMedia(m) {
    if (!m || m.paused || m.ended) return;
    if (pausedMedia.indexOf(m) < 0) pausedMedia.push(m);
    internal = true;
    try { m.pause(); } catch (e) {}
    internal = false;
  }
  function suspendCtx(c) {
    if (!c || c.state !== "running") return;
    if (pausedCtx.indexOf(c) >= 0) return;
    pausedCtx.push(c);
    try { var p = c.suspend(); if (p && p.catch) p.catch(function () {}); } catch (e) {}
  }
  function sweep() {
    for (var i = 0; i < ctxs.length; i++) suspendCtx(ctxs[i]);
    var ms = mediaAll();
    for (var j = 0; j < ms.length; j++) pauseMedia(ms[j]);
  }
  // While away, anything that starts playing (a cue change, a splash clip advancing) is paused too.
  function onPlay(e) {
    if (!away) return;
    var t = e.target;
    if (t && (t instanceof HTMLMediaElement)) pauseMedia(t);
  }
  document.addEventListener("play", onPlay, true);

  function goAway() {
    if (away) { sweep(); return; }   // double hide: just re-sweep, keep the original record
    away = true;
    pausedCtx = [];
    pausedMedia = [];
    sweep();
    // catch async starts (play() promises resolving just after the hide)
    setTimeout(function () { if (away) sweep(); }, 0);
    setTimeout(function () { if (away) sweep(); }, 300);
  }
  function comeBack() {
    if (!away) return;
    if (hiddenByVis || hiddenByPage || document.hidden) return; // still away by the other signal
    away = false;
    var cs = pausedCtx; pausedCtx = [];
    var ms = pausedMedia; pausedMedia = [];
    var rel = released; released = [];
    cs.forEach(function (c) {
      if (c.state === "suspended" || c.state === "interrupted") {
        try { var p = c.resume(); if (p && p.catch) p.catch(function () {}); } catch (e) {}
      }
    });
    ms.forEach(function (m) {
      if (!m.paused || m.ended) return;
      if (rel.indexOf(m) >= 0) return;
      // If the game moved this element on (e.g. splash finished it) leave it alone.
      try { var p = m.play(); if (p && p.catch) p.catch(function () {}); } catch (e) {}
    });
  }

  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "hidden" || document.hidden) { hiddenByVis = true; goAway(); }
    else { hiddenByVis = false; comeBack(); }
  });
  window.addEventListener("pagehide", function () { hiddenByPage = true; goAway(); });
  window.addEventListener("pageshow", function () { hiddenByPage = false; comeBack(); });

  window.__audioBgPause = {
    isAway: function () { return away; },
    held: function () { return { ctx: pausedCtx.length, media: pausedMedia.length }; }
  };
})();
