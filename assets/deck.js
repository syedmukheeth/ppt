/* ==========================================================================
   CollegeOS deck runtime — no dependencies, works from file:// or http://
   ========================================================================== */
(function () {
  "use strict";

  var CFG = Object.assign({
    collegeName: "YOUR COLLEGE",
    collegeDomain: "college.ac.in",
    collegeAccent: "#6C8CFF",
    demoUrl: "https://college-os-web.vercel.app",
    showCommercials: true,
    cohortSize: 10,
    price: "₹30,000",
    pricePeriod: "/ year",
    presenterName: "",
    talkMinutes: 22
  }, window.DECK || {});

  var SECTION_LABEL = {
    problem: "PROBLEM",
    product: "PRODUCT",
    demo: "LIVE DEMO",
    microsoft: "MICROSOFT",
    offer: "THE OFFER"
  };

  var stage = document.getElementById("stage");
  var bar = document.getElementById("bar");
  var hudSec = document.getElementById("hud-sec");
  var hudTitle = document.getElementById("hud-title");
  var hudCount = document.getElementById("hud-count");
  var hudTimer = document.getElementById("hud-timer");
  var notesEl = document.getElementById("notes");
  var notesBody = document.getElementById("notes-body");
  var overview = document.getElementById("overview");
  var overviewGrid = document.getElementById("overview-grid");
  var jumpEl = document.getElementById("jump");
  var helpEl = document.getElementById("help");
  var dotsEl = document.getElementById("dots");

  var slides = [];
  var index = 0;
  var step = 0;
  var jumpBuf = "";

  /* ---------- config: accent + token substitution ------------------------ */

  document.documentElement.style.setProperty("--accent", CFG.collegeAccent);

  function tokens(str) {
    return str
      .replace(/\{\{collegeName\}\}/g, CFG.collegeName)
      .replace(/\{\{collegeDomain\}\}/g, CFG.collegeDomain)
      .replace(/\{\{cohortSize\}\}/g, CFG.cohortSize)
      .replace(/\{\{price\}\}/g, CFG.price)
      .replace(/\{\{pricePeriod\}\}/g, CFG.pricePeriod)
      .replace(/\{\{presenterName\}\}/g, CFG.presenterName);
  }

  function substituteTokens(root) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var node, hits = [];
    while ((node = walker.nextNode())) {
      if (node.nodeValue.indexOf("{{") !== -1) hits.push(node);
    }
    hits.forEach(function (n) { n.nodeValue = tokens(n.nodeValue); });
  }

  /* ---------- build slide list ------------------------------------------- */

  function build() {
    var all = Array.prototype.slice.call(stage.querySelectorAll(".slide"));

    all.forEach(function (s) {
      if (s.dataset.commercial === "1" && !CFG.showCommercials) {
        s.remove();
        return;
      }
      slides.push(s);
    });

    substituteTokens(stage);

    slides.forEach(function (s, i) {
      s.dataset.index = i;
      if (s.dataset.demo) prepareDemo(s);
    });

    buildOverview();
    buildDots();
  }

  function buildDots() {
    if (!dotsEl) return;
    dotsEl.innerHTML = "";
    slides.forEach(function () { dotsEl.appendChild(document.createElement("i")); });
  }

  function markDots() {
    if (!dotsEl) return;
    var kids = dotsEl.children;
    for (var i = 0; i < kids.length; i++) {
      kids[i].className = i === index ? "cur" : (i < index ? "done" : "");
    }
  }

  /* ---------- demo slides ------------------------------------------------- */

  function demoUrlFor(slide) {
    var base = String(CFG.demoUrl).replace(/\/+$/, "");
    var path = slide.dataset.demo || "/";
    if (path.charAt(0) !== "/") path = "/" + path;
    return base + path;
  }

  function prepareDemo(slide) {
    var url = demoUrlFor(slide);
    var frame = slide.querySelector(".frame");
    var chrome = slide.querySelector(".chrome");

    if (chrome) {
      var urlTag = document.createElement("span");
      urlTag.className = "url";
      urlTag.textContent = url;
      chrome.appendChild(urlTag);

      var btn = document.createElement("a");
      btn.className = "btn";
      btn.href = url;
      btn.target = "_blank";
      btn.rel = "noopener";
      btn.textContent = "Open in new tab";
      chrome.appendChild(btn);
    }

    if (!frame) return;

    var fb = document.createElement("div");
    fb.className = "fallback";
    fb.innerHTML =
      '<p class="big">The live site did not load in the frame.</p>' +
      '<p class="lede">Open it in the browser and keep presenting from there.</p>';
    var fbBtn = document.createElement("a");
    fbBtn.className = "btn";
    fbBtn.href = url;
    fbBtn.target = "_blank";
    fbBtn.rel = "noopener";
    fbBtn.textContent = "Open " + url;
    fb.appendChild(fbBtn);
    frame.appendChild(fb);

    var iframe = document.createElement("iframe");
    iframe.title = slide.dataset.title || "CollegeOS live";
    iframe.setAttribute("allow", "clipboard-write; fullscreen");
    iframe.setAttribute("referrerpolicy", "no-referrer-when-downgrade");
    iframe.dataset.src = url;
    frame.insertBefore(iframe, fb);
  }

  function loadFrame(slide) {
    var frame = slide.querySelector(".frame");
    if (!frame) return;
    var iframe = frame.querySelector("iframe");
    if (!iframe || iframe.src) return;

    var watchdog = setTimeout(function () { frame.classList.add("failed"); }, 9000);
    iframe.addEventListener("load", function () {
      clearTimeout(watchdog);
      frame.classList.remove("failed");
    }, { once: true });
    iframe.addEventListener("error", function () {
      clearTimeout(watchdog);
      frame.classList.add("failed");
    }, { once: true });

    iframe.src = iframe.dataset.src;
  }

  function unloadFrame(slide) {
    var iframe = slide.querySelector(".frame iframe");
    if (iframe && iframe.src) {
      iframe.removeAttribute("src");
      slide.querySelector(".frame").classList.remove("failed");
    }
  }

  function manageFrames() {
    slides.forEach(function (s, i) {
      if (!s.dataset.demo) return;
      var d = Math.abs(i - index);
      if (d <= 1) loadFrame(s);
      else if (d > 2) unloadFrame(s);
    });
  }

  /* ---------- navigation --------------------------------------------------- */

  function stepsOf(slide) {
    return Array.prototype.slice.call(slide.querySelectorAll("[data-step]"));
  }

  function render(back) {
    slides.forEach(function (s) { s.classList.remove("is-active", "back"); });
    var cur = slides[index];
    cur.classList.add("is-active");
    if (back) cur.classList.add("back");

    var st = stepsOf(cur);
    st.forEach(function (el, i) { el.classList.toggle("shown", i < step); });

    hudSec.textContent = SECTION_LABEL[cur.dataset.sec] || "";
    hudTitle.textContent = cur.dataset.title || "";
    hudCount.textContent = (index + 1) + " / " + slides.length;
    bar.style.width = ((index + 1) / slides.length * 100) + "%";

    var tpl = cur.querySelector("template.notes");
    notesBody.innerHTML = tpl ? tokens(tpl.innerHTML) : '<p class="dimtext">No notes for this slide.</p>';

    if (location.hash !== "#/" + (index + 1)) {
      history.replaceState(null, "", "#/" + (index + 1));
    }

    markOverview();
    markDots();
    manageFrames();
  }

  function next() {
    var st = stepsOf(slides[index]);
    if (step < st.length) { step++; render(false); return; }
    if (index < slides.length - 1) { index++; step = 0; render(false); }
  }

  function prev() {
    if (step > 0) { step--; render(true); return; }
    if (index > 0) {
      index--;
      step = stepsOf(slides[index]).length;
      render(true);
    }
  }

  function goto(i, showAllSteps) {
    index = Math.max(0, Math.min(slides.length - 1, i));
    step = showAllSteps ? stepsOf(slides[index]).length : 0;
    render(false);
  }

  /* ---------- overview ------------------------------------------------------ */

  function buildOverview() {
    overviewGrid.innerHTML = "";
    slides.forEach(function (s, i) {
      var b = document.createElement("button");
      if (s.dataset.demo) b.classList.add("demo");
      b.innerHTML =
        '<span class="n">' + String(i + 1).padStart(2, "0") + "</span>" +
        '<span class="t"></span>' +
        '<span class="sec">' + (SECTION_LABEL[s.dataset.sec] || "") + "</span>";
      b.querySelector(".t").textContent = tokens(s.dataset.title || "");
      b.addEventListener("click", function () {
        toggleOverview(false);
        goto(i, false);
      });
      overviewGrid.appendChild(b);
    });
  }

  function markOverview() {
    var kids = overviewGrid.children;
    for (var i = 0; i < kids.length; i++) {
      kids[i].classList.toggle("cur", i === index);
    }
  }

  function toggleOverview(force) {
    var on = typeof force === "boolean" ? force : !overview.classList.contains("on");
    overview.classList.toggle("on", on);
  }

  /* ---------- timer ---------------------------------------------------------- */

  var timerStart = null, timerTick = null;

  function paintTimer() {
    if (!timerStart) return;
    var sec = Math.floor((Date.now() - timerStart) / 1000);
    var m = Math.floor(sec / 60), s = sec % 60;
    hudTimer.textContent = String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
    hudTimer.classList.toggle("over", m >= CFG.talkMinutes);
  }

  function toggleTimer() {
    if (timerStart) {
      clearInterval(timerTick);
      timerStart = null; timerTick = null;
      hudTimer.classList.remove("run");
      return;
    }
    timerStart = Date.now();
    hudTimer.classList.add("run");
    paintTimer();
    timerTick = setInterval(paintTimer, 1000);
  }

  /* ---------- keys ------------------------------------------------------------ */

  function inFrameOrField(e) {
    var t = e.target;
    return t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable);
  }

  document.addEventListener("keydown", function (e) {
    if (inFrameOrField(e)) return;
    var k = e.key;

    if (k >= "0" && k <= "9") {
      jumpBuf += k;
      jumpEl.textContent = jumpBuf;
      jumpEl.classList.add("on");
      return;
    }
    if (k === "Enter" && jumpBuf) {
      goto(parseInt(jumpBuf, 10) - 1, false);
      jumpBuf = ""; jumpEl.classList.remove("on");
      return;
    }
    if (jumpBuf && k === "Escape") {
      jumpBuf = ""; jumpEl.classList.remove("on");
      return;
    }

    switch (k) {
      case "ArrowRight": case " ": case "PageDown": case "Spacebar":
        e.preventDefault(); next(); break;
      case "ArrowLeft": case "PageUp":
        e.preventDefault(); prev(); break;
      case "ArrowDown":
        e.preventDefault(); goto(index + 1, false); break;
      case "ArrowUp":
        e.preventDefault(); goto(index - 1, false); break;
      case "Home": goto(0, false); break;
      case "End": goto(slides.length - 1, true); break;
      case "o": case "O": toggleOverview(); break;
      case "?": case "/": helpEl.classList.toggle("on"); break;
      case "Escape":
        if (helpEl.classList.contains("on")) helpEl.classList.remove("on");
        else if (overview.classList.contains("on")) toggleOverview(false);
        else if (document.body.classList.contains("is-blackout")) document.body.classList.remove("is-blackout");
        else toggleOverview(true);
        break;
      case "s": case "S": notesEl.classList.toggle("on"); break;
      case "t": case "T": toggleTimer(); break;
      case "b": case "B": document.body.classList.toggle("is-blackout"); break;
      case "f": case "F":
        if (document.fullscreenElement) document.exitFullscreen();
        else document.documentElement.requestFullscreen();
        break;
    }
  });

  /* click / swipe on non-demo slides */
  stage.addEventListener("click", function (e) {
    var slide = slides[index];
    if (slide.dataset.demo) return;                 // never steal clicks from the live product
    if (e.target.closest("a,button")) return;
    next();
  });

  helpEl.addEventListener("click", function () { helpEl.classList.remove("on"); });

  var touchX = null;
  stage.addEventListener("touchstart", function (e) { touchX = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener("touchend", function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 60) (dx < 0 ? next : prev)();
    touchX = null;
  }, { passive: true });

  window.addEventListener("hashchange", function () {
    var n = parseInt((location.hash || "").replace("#/", ""), 10);
    if (n && n - 1 !== index) goto(n - 1, false);
  });

  /* ---------- boot -------------------------------------------------------------- */

  build();

  var startAt = parseInt((location.hash || "").replace("#/", ""), 10);
  goto(startAt ? startAt - 1 : 0, false);

  console.log("CollegeOS deck — " + slides.length + " slides. Keys: ← → O S T B F, digits+Enter to jump.");
})();
