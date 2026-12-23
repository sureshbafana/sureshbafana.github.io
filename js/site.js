/* Suresh Bafana / Decoding – site interactions. No trackers, no network calls except this site's own files. */
(function () {
  "use strict";
  var d = document, b = d.body, w = window, root = d.documentElement;
  var reduce = w.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = w.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var $ = function (s, r) { return (r || d).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); };
  var EMAIL = "sureshbafana00@gmail.com", WA = "919376374678";
  var canon = ($('link[rel="canonical"]') || {}).href || location.href;
  var shareText = "Suresh Bafana (Decoding) – content creator for brands. Reels, content strategy, brand marketing and podcasts.";

  /* ---- export mode (used only to render the card images) ---- */
  var exp = new URLSearchParams(location.search).get("export");
  if (exp === "front" || exp === "back") { b.classList.add("export-" + exp, "no-anim"); root.classList.add("no-loader"); return; }
  if (reduce) b.classList.add("no-anim");

  /* ---- decode / scramble text ---- */
  var GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=/<>";
  function scrambleRun(el, dur) {
    if (reduce) return;
    var final = el.getAttribute("data-final") || el.textContent;
    el.setAttribute("data-final", final);
    var t0 = performance.now(), total = dur || 900;
    cancelAnimationFrame(el._raf);
    var step = function (t) {
      var p = Math.min((t - t0) / total, 1), out = "";
      for (var i = 0; i < final.length; i++) {
        var c = final[i];
        out += (c === " " || p >= (i / final.length) * .75 + .25) ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0];
      }
      el.textContent = out;
      if (p < 1) el._raf = requestAnimationFrame(step); else el.textContent = final;
    };
    el._raf = requestAnimationFrame(step);
  }

  /* ---- intro loader (home, first visit in the tab) ---- */
  var loader = $(".loader");
  function ready() {
    b.classList.add("is-ready");
    $$(".hero [data-scramble]").forEach(function (el) { scrambleRun(el, 1000); });
  }
  if (loader && !root.classList.contains("no-loader") && !reduce) {
    try { sessionStorage.setItem("sb-seen", "1"); } catch (e) {}
    var word = $("[data-loader-word]"), count = $("[data-loader-count]"), line = $(".loader__line");
    scrambleRun(word, 1300);
    var t0 = performance.now(), LEN = 1500;
    (function tick(t) {
      var p = Math.min((t - t0) / LEN, 1), e = 1 - Math.pow(1 - p, 3);
      count.textContent = Math.round(e * 100);
      line.style.width = (e * 100) + "%";
      if (p < 1) requestAnimationFrame(tick);
      else setTimeout(function () { loader.classList.add("is-done"); setTimeout(ready, 250); setTimeout(function () { loader.remove(); }, 1100); }, 200);
    })(t0);
  } else {
    if (loader) loader.remove();
    setTimeout(ready, reduce ? 0 : 380);
  }

  /* ---- page transition ---- */
  w.addEventListener("pageshow", function (e) { if (e.persisted) b.classList.remove("is-leaving"); });
  d.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || reduce || e.metaKey || e.ctrlKey || e.shiftKey || a.target || a.hasAttribute("download")) return;
    var url = new URL(a.href, location.href);
    if (url.origin !== location.origin || url.pathname === location.pathname || /^(mailto|tel):/.test(a.href)) return;
    e.preventDefault();
    b.classList.add("is-leaving");
    setTimeout(function () { location.href = url.href; }, 420);
  });
  $$("[data-top]").forEach(function (a) { a.addEventListener("click", function (e) { e.preventDefault(); w.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); }); });

  /* ---- nav + menu ---- */
  var nav = $(".nav");
  function onScrollNav() { if (nav) nav.classList.toggle("is-solid", w.scrollY > 30); }
  w.addEventListener("scroll", onScrollNav, { passive: true }); onScrollNav();
  var menu = $("#menu"), burger = $("[data-menu-open]");
  function setMenu(open) {
    if (!menu) return;
    menu.classList.toggle("is-open", open); menu.setAttribute("aria-hidden", open ? "false" : "true");
    if (burger) burger.setAttribute("aria-expanded", open ? "true" : "false");
    b.style.overflow = open ? "hidden" : "";
  }
  $$("[data-menu-open]").forEach(function (x) { x.addEventListener("click", function () { setMenu(true); }); });
  $$("[data-menu-close]").forEach(function (x) { x.addEventListener("click", function () { setMenu(false); }); });

  /* ---- cursor ---- */
  if (fine && !reduce) {
    var cur = d.createElement("div"); cur.className = "cursor"; b.appendChild(cur);
    var dot = d.createElement("div"); dot.className = "cursor-dot"; b.appendChild(dot);
    var cx = -100, cy = -100, tx = -100, ty = -100;
    d.addEventListener("pointermove", function (e) { tx = e.clientX; ty = e.clientY; cur.classList.add("is-on"); dot.classList.add("is-on"); dot.style.transform = "translate(" + tx + "px," + ty + "px)"; });
    d.addEventListener("pointerleave", function () { cur.classList.remove("is-on"); dot.classList.remove("is-on"); });
    var curTxt = d.createElement("span"); cur.appendChild(curTxt);
    d.addEventListener("pointerover", function (e) {
      if (!e.target.closest) return;
      var tEl = e.target.closest("[data-cursor-text]");
      cur.classList.toggle("is-text", !!tEl);
      if (tEl) curTxt.textContent = tEl.getAttribute("data-cursor-text");
      cur.classList.toggle("is-big", !tEl && !!e.target.closest("a, button, .chip"));
    });
    (function loop() { cx += (tx - cx) * .2; cy += (ty - cy) * .2; cur.style.transform = "translate(" + cx + "px," + cy + "px)"; requestAnimationFrame(loop); })();

    /* magnetic buttons */
    $$(".btn, .ibtn").forEach(function (m) {
      m.addEventListener("pointermove", function (e) {
        var r = m.getBoundingClientRect();
        m.style.transform = "translate(" + ((e.clientX - r.left - r.width / 2) * .18) + "px," + ((e.clientY - r.top - r.height / 2) * .25) + "px)";
      });
      m.addEventListener("pointerleave", function () { m.style.transform = ""; });
    });
  }

  /* ---- split headings into letters ---- */
  function splitEl(el) {
    var idx = 0;
    if (!el.hasAttribute("aria-hidden") && !el.getAttribute("aria-label")) el.setAttribute("aria-label", el.textContent.replace(/\s+/g, " ").trim());
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = d.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(d.createTextNode(" ")); return; }
            var wd = d.createElement("span"); wd.className = "wd"; wd.setAttribute("aria-hidden", "true");
            Array.from(part).forEach(function (chr) { var c = d.createElement("span"); c.className = "ch"; c.textContent = chr; c.style.setProperty("--i", idx++); wd.appendChild(c); });
            frag.appendChild(wd);
          });
          n.parentNode.replaceChild(frag, n);
        } else if (n.nodeType === 1 && n.tagName !== "BR") walk(n);
      });
    })(el);
  }
  if (!reduce) $$(".split").forEach(splitEl);
  $$("[data-stagger]").forEach(function (g) { $$(":scope > *", g).forEach(function (c, i) { c.style.setProperty("--i", i); }); });
  $$("[data-wave] span").forEach(function (s, i) { s.style.setProperty("--i", i); s.style.setProperty("--h", (.25 + Math.abs(Math.sin(i * 1.7)) * .75).toFixed(2)); });

  /* ---- reveal + scramble labels on view ---- */
  if ("IntersectionObserver" in w && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add("in");
        $$(".split", en.target).forEach(function (s) { s.classList.add("in"); });
        if (en.target.hasAttribute("data-scramble") && !en.target.closest(".hero")) scrambleRun(en.target, 900);
        $$("[data-scramble]", en.target).forEach(function (s) { if (!s.closest(".hero")) scrambleRun(s, 1000); });
        io.unobserve(en.target);
      });
    }, { threshold: .15, rootMargin: "0px 0px -5% 0px" });
    $$(".rv, .split, [data-scramble]").forEach(function (el) { if (!el.closest(".rv") || el.classList.contains("rv")) io.observe(el); });
  } else { $$(".rv, .split").forEach(function (el) { el.classList.add("in"); }); }
  $$("[data-hover-scramble]").forEach(function (el) {
    var p = el.closest("h2") || el;
    p.addEventListener("pointerenter", function () { scrambleRun(el, 700); });
  });

  /* ---- scroll-linked effects ---- */
  var heroImg = $(".hero__bg img");
  var big = $(".statement .big"), words = big ? $$(".w", big) : [];
  var frames = $$("[data-parallax]");
  var cards = $$(".scard");
  var hp = $(".hproc"), track = $(".hproc__track"), prog = $(".hproc__prog i");
  var desktop = w.matchMedia("(min-width: 861px)");
  var progBar = $(".progress i");
  var ticking = false;
  function onScroll() {
    ticking = false;
    var vh = w.innerHeight, sy = w.scrollY;
    if (progBar) { var maxS = d.documentElement.scrollHeight - vh; progBar.style.transform = "scaleX(" + (maxS > 0 ? sy / maxS : 0) + ")"; }
    if (heroImg && !reduce && sy < vh * 1.2 && desktop.matches) heroImg.style.translate = "0 " + (sy * .25) + "px";
    if (words.length) {
      var r = big.getBoundingClientRect();
      var p = (vh * .85 - r.top) / (r.height + vh * .3);
      var n = Math.round(Math.min(Math.max(p, 0), 1) * words.length);
      words.forEach(function (wd, i) { wd.classList.toggle("lit", reduce || i < n); });
    }
    if (!reduce) frames.forEach(function (im) {
      var r2 = im.parentNode.getBoundingClientRect();
      if (r2.bottom < 0 || r2.top > vh) return;
      var q = (r2.top + r2.height / 2 - vh / 2) / vh;
      im.style.transform = "scale(1.14) translateY(" + (q * -50) + "px)";
    });
    if (cards.length && desktop.matches && !reduce) {
      cards.forEach(function (c, i) {
        var next = cards[i + 1];
        if (!next) { c.style.transform = ""; c.style.filter = ""; return; }
        var rn = next.getBoundingClientRect(), rc = c.getBoundingClientRect();
        var k = Math.min(Math.max((rc.bottom - rn.top) / rc.height, 0), 1);
        c.style.transform = "scale(" + (1 - k * .06) + ")";
        c.style.filter = "brightness(" + (1 - k * .45) + ")";
      });
    }
    if (hp && track) {
      if (desktop.matches) {
        var rh = hp.getBoundingClientRect();
        var dist = track.scrollWidth - w.innerWidth;
        var pr = Math.min(Math.max(-rh.top / (rh.height - vh), 0), 1);
        track.style.transform = "translateX(" + (-pr * Math.max(dist, 0)) + "px)";
        if (prog) prog.style.width = (pr * 100) + "%";
      } else track.style.transform = "";
    }
  }
  function req() { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }
  w.addEventListener("scroll", req, { passive: true });
  w.addEventListener("resize", req);
  onScroll();

  /* ---- velocity marquees (speed up and lean with scroll) ---- */
  var marqs = $$("[data-marq]").map(function (m) {
    var tr = $(".marq__track", m);
    tr.innerHTML += tr.innerHTML; // two copies for a seamless loop
    var o = { el: m, tr: tr, dir: +m.getAttribute("data-marq") || 1, x: 0, on: true };
    return o;
  });
  if (marqs.length && !reduce) {
    if ("IntersectionObserver" in w) {
      var mio = new IntersectionObserver(function (es) { es.forEach(function (en) { marqs.forEach(function (o) { if (o.el === en.target) o.on = en.isIntersecting; }); }); });
      marqs.forEach(function (o) { mio.observe(o.el); });
    }
    var lastY = w.scrollY, vel = 0;
    (function mloop() {
      var y = w.scrollY; vel += ((y - lastY) - vel) * .12; lastY = y;
      marqs.forEach(function (o) {
        if (!o.on) return;
        var half = o.tr.scrollWidth / 2;
        o.x -= (1 + Math.min(Math.abs(vel) * .4, 14)) * o.dir * (vel < 0 ? -1 : 1);
        if (o.x <= -half) o.x += half; if (o.x > 0) o.x -= half;
        o.tr.style.transform = "translate3d(" + o.x + "px,0,0) skewX(" + Math.max(Math.min(-vel * .25, 8), -8) + "deg)";
      });
      requestAnimationFrame(mloop);
    })();
  }

  /* ---- typewriter text ---- */
  $$("[data-type]").forEach(function (el) {
    var list = el.getAttribute("data-type").split("|"), li = 0, ci = 0, del = false;
    if (reduce) { el.textContent = list[0]; return; }
    (function tick() {
      var s = list[li];
      if (!del) { ci++; el.textContent = s.slice(0, ci); if (ci >= s.length) { del = true; return setTimeout(tick, 1700); } }
      else { ci--; el.textContent = s.slice(0, ci); if (ci <= 0) { del = false; li = (li + 1) % list.length; return setTimeout(tick, 350); } }
      setTimeout(tick, del ? 26 : 55);
    })();
  });

  /* ---- podcast REC timer ---- */
  $$("[data-timer]").forEach(function (el) {
    var s = 0;
    setInterval(function () { s = (s + 1) % 3600; el.textContent = ("0" + Math.floor(s / 60)).slice(-2) + ":" + ("0" + (s % 60)).slice(-2); }, 1000);
  });

  /* ---- hero spotlight follows the cursor ---- */
  var heroEl = $(".hero"), glow = $(".hero__glow");
  if (heroEl && glow && fine && !reduce) {
    heroEl.addEventListener("pointermove", function (e) {
      var r = heroEl.getBoundingClientRect();
      glow.style.setProperty("--gx", (e.clientX - r.left) + "px");
      glow.style.setProperty("--gy", (e.clientY - r.top) + "px");
    });
  }

  /* ---- India time in the footer ---- */
  var tEls = $$("[data-time]");
  function clock() {
    try {
      var s = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: true }).format(new Date());
      tEls.forEach(function (t) { t.textContent = s.toUpperCase() + " IST"; });
    } catch (e) {}
  }
  if (tEls.length) { clock(); setInterval(clock, 30000); }

  /* ---- toast + copy ---- */
  var toast = $(".toast"), tt;
  function say(m) { if (!toast) return; toast.textContent = m; toast.classList.add("is-show"); clearTimeout(tt); tt = setTimeout(function () { toast.classList.remove("is-show"); }, 2200); }
  function copy(text, msg) {
    if (navigator.clipboard && w.isSecureContext) navigator.clipboard.writeText(text).then(function () { say(msg); }, function () { say(text); });
    else { var t = d.createElement("textarea"); t.value = text; b.appendChild(t); t.select(); try { d.execCommand("copy"); say(msg); } catch (e) { say(text); } t.remove(); }
  }
  $$("[data-copy]").forEach(function (x) { x.addEventListener("click", function () { copy(x.getAttribute("data-copy"), "Copied ✓"); }); });

  /* ---- share sheet ---- */
  var sheet = $("#share"), lastFocus = null;
  function openSheet(url) {
    if (!sheet) return;
    var u = encodeURIComponent(url), t = encodeURIComponent(shareText);
    $("#shWa").href = "https://wa.me/?text=" + t + "%20" + u;
    $("#shIn").href = "https://www.linkedin.com/sharing/share-offsite/?url=" + u;
    $("#shX").href = "https://twitter.com/intent/tweet?text=" + t + "&url=" + u;
    $("#shFb").href = "https://www.facebook.com/sharer/sharer.php?u=" + u;
    $("#shTg").href = "https://t.me/share/url?url=" + u + "&text=" + t;
    $("#shMail").href = "mailto:?subject=" + encodeURIComponent("Meet Suresh Bafana – content creator (Decoding)") + "&body=" + t + "%0A%0A" + u;
    $("#shLink").value = url;
    lastFocus = d.activeElement;
    sheet.classList.add("is-open"); sheet.setAttribute("aria-hidden", "false");
    setTimeout(function () { var c = $(".sheet__head .ibtn", sheet); if (c) c.focus(); }, 60);
  }
  function closeSheet() {
    if (!sheet || !sheet.classList.contains("is-open")) return;
    sheet.classList.remove("is-open"); sheet.setAttribute("aria-hidden", "true");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  $$("[data-share]").forEach(function (x) {
    x.addEventListener("click", function () {
      var url = x.getAttribute("data-share") || canon;
      if (navigator.share && !fine) navigator.share({ title: "Suresh Bafana · Decoding", text: shareText, url: url }).catch(function () {});
      else openSheet(url);
    });
  });
  $$("[data-sheet-close]").forEach(function (x) { x.addEventListener("click", closeSheet); });
  d.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeSheet(); setMenu(false); } });
  var cl = $("#shCopy"); if (cl) cl.addEventListener("click", function () { copy($("#shLink").value, "Link copied ✓"); });

  /* ---- visiting card ---- */
  var scene = $(".scene"), flip = $(".flip");
  if (scene && flip) {
    var toggle = function () { flip.classList.toggle("is-back"); };
    scene.addEventListener("click", toggle);
    scene.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } });
    $$("[data-flip]").forEach(function (x) { x.addEventListener("click", toggle); });
    if (fine && !reduce) {
      scene.style.transition = "transform .5s cubic-bezier(.16,1,.3,1)";
      scene.addEventListener("pointermove", function (e) {
        var r = scene.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        scene.style.transform = "rotateX(" + (-y * 10) + "deg) rotateY(" + (x * 12) + "deg)";
      });
      scene.addEventListener("pointerleave", function () { scene.style.transform = ""; });
    }
    var sc = $("#shareCard");
    if (sc) sc.addEventListener("click", function () {
      var url = sc.getAttribute("data-url");
      if (navigator.share && navigator.canShare && !fine) {
        fetch("assets/card-front.png").then(function (r) { return r.blob(); }).then(function (bl) {
          var f = new File([bl], "suresh-bafana-visiting-card.png", { type: "image/png" });
          var data = { title: "Suresh Bafana · Visiting Card", text: shareText + " " + url, files: [f] };
          if (navigator.canShare(data)) return navigator.share(data);
          return navigator.share({ title: "Suresh Bafana · Visiting Card", text: shareText, url: url });
        }).catch(function () {});
      } else openSheet(url);
    });
  }

  /* ---- contact: compose email / WhatsApp ---- */
  var cf = $("#composeForm");
  if (cf) {
    $$(".chip", cf).forEach(function (c) {
      c.addEventListener("click", function () { c.setAttribute("aria-pressed", c.getAttribute("aria-pressed") === "true" ? "false" : "true"); });
    });
    var collect = function () {
      var name = $("#fName").value.trim(), brand = $("#fBrand").value.trim(), msg = $("#fMsg").value.trim();
      var needs = $$('.chip[aria-pressed="true"]', cf).map(function (c) { return c.textContent.trim(); });
      return {
        subject: "Collab: " + (brand || "Brand") + (needs.length ? " – " + needs.join(", ") : ""),
        body: "Hi Suresh,\n\n" + (msg || "I'd like to work with you.") + "\n\nName: " + (name || "-") + "\nBrand: " + (brand || "-") + "\nLooking for: " + (needs.join(", ") || "-") + "\n"
      };
    };
    $("#composeBtn").addEventListener("click", function () {
      var m = collect();
      location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent(m.subject) + "&body=" + encodeURIComponent(m.body);
    });
    $("#composeWa").addEventListener("click", function () {
      var m = collect();
      w.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(m.body), "_blank", "noopener");
    });
  }

  $$("[data-year]").forEach(function (y) { y.textContent = new Date().getFullYear(); });
})();
