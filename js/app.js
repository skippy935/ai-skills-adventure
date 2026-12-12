(function () {
  "use strict";

  var C = window.COURSE;
  var STORE = "aiSkillsAdventure.v1";
  var app = document.getElementById("app");

  var state = loadState();

  function loadState() {
    var base = { lang: null, name: null, done: {}, solved: {}, teach: {}, mySkill: null };
    try {
      var saved = JSON.parse(localStorage.getItem(STORE) || "{}");
      for (var k in saved) base[k] = saved[k];
    } catch (e) {}
    if (base.lang !== "en" && base.lang !== "de") {
      base.lang = (navigator.language || "en").toLowerCase().indexOf("de") === 0 ? "de" : "en";
    }
    return base;
  }

  function save() {
    try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) {}
  }

  // ---------------------------------------------------------------- learning stats (read by analytics.html)

  var MAX_VISIT_MS = 5 * 60 * 1000;
  var timer = null;

  function stats() {
    if (!state.stats) state.stats = { screens: {}, lessons: {}, read: {}, checks: {}, days: [] };
    return state.stats;
  }

  function screenStat(key) {
    var all = stats().screens;
    return all[key] || (all[key] = { t: 0, v: 0, w: 0, wb: null, m: [] });
  }

  function logMistake(key, id) {
    var st = screenStat(key);
    st.w++;
    if (st.m.length < 30) st.m.push(id);
    save();
  }

  function logSolve(key) {
    var st = screenStat(key);
    if (st.wb == null) st.wb = st.w;
  }

  function stopTimer() {
    if (!timer || timer.start === null) { timer = null; return; }
    var spent = Math.min(Date.now() - timer.start, MAX_VISIT_MS);
    screenStat(timer.key).t += spent;
    timer = null;
    save();
  }

  function startTimer(key) {
    stopTimer();
    var s = stats();
    var today = new Date().toISOString().slice(0, 10);
    if (s.days.indexOf(today) === -1) s.days.push(today);
    s.last = Date.now();
    screenStat(key).v++;
    timer = { key: key, start: Date.now() };
  }

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      var key = timer && timer.key;
      stopTimer();
      if (key) timer = { key: key, start: null };
    } else if (timer && timer.start === null) {
      timer.start = Date.now();
    }
  });

  function t(v) {
    if (v == null) return "";
    if (typeof v === "string") return v;
    return v[state.lang] != null ? v[state.lang] : v.en;
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function h(tag, attrs, children) {
    var el = document.createElement(tag);
    if (attrs) {
      for (var k in attrs) {
        var v = attrs[k];
        if (v == null || v === false) continue;
        if (k === "class") el.className = v;
        else if (k === "text") el.textContent = v;
        else if (k === "html") el.innerHTML = v;
        else if (k.indexOf("on") === 0) el.addEventListener(k.slice(2), v);
        else if (k === "style") el.style.cssText = v;
        else el.setAttribute(k, v === true ? "" : v);
      }
    }
    (children || []).forEach(function (c) {
      if (c == null || c === false) return;
      el.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return el;
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  // ---------------------------------------------------------------- routing

  function go(hash) {
    if (location.hash === hash) render();
    else location.hash = hash;
  }

  window.addEventListener("hashchange", render);

  function render() {
    window.onbeforeprint = null;
    stopSpeaking();
    stopTimer();
    document.documentElement.lang = state.lang;
    document.title = t(C.ui.siteTitle);
    var parts = location.hash.replace(/^#\/?/, "").split("/");
    app.innerHTML = "";
    if (parts[0] === "lesson") {
      var li = parseInt(parts[1], 10);
      var si = parseInt(parts[2] || "0", 10);
      if (C.lessons[li]) return renderLesson(li, isNaN(si) ? 0 : si);
    }
    if (parts[0] === "teach") return renderTeach();
    renderHome();
  }

  // ---------------------------------------------------------------- shared UI

  function langToggle() {
    return h("div", { class: "lang", role: "group", "aria-label": "Language / Sprache" }, ["en", "de"].map(function (l) {
      return h("button", {
        class: "lang-btn" + (state.lang === l ? " active" : ""),
        "aria-pressed": state.lang === l ? "true" : "false",
        text: l.toUpperCase(),
        onclick: function () { state.lang = l; save(); render(); }
      });
    }));
  }

  function progressBar(value, max, label) {
    var pct = max ? Math.round((value / max) * 100) : 0;
    return h("div", { class: "progress", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": String(max), "aria-valuenow": String(value), "aria-label": label }, [
      h("div", { class: "progress-fill", style: "width:" + pct + "%" })
    ]);
  }

  function wordBox(word) {
    return h("aside", { class: "word" }, [
      h("div", { class: "word-label", text: "📖 " + t(C.ui.newWord) }),
      h("div", { class: "word-term", text: t(word.term) }),
      h("div", { class: "word-def", text: t(word.def) })
    ]);
  }

  function feedbackBox() {
    return h("div", { class: "feedback", role: "status", "aria-live": "polite" });
  }

  function showFeedback(box, kind, text) {
    box.className = "feedback show " + kind;
    box.textContent = "";
    box.appendChild(h("span", { class: "fb-icon", text: kind === "good" ? "🎉" : "💡" }));
    box.appendChild(h("span", { text: text }));
  }

  // ---------------------------------------------------------------- read aloud

  var speaking = false;
  var READ_SELECTOR = "h2, .lead, .question, .icon-list li, .word-term, .word-def, .role-name, .role p, .side, .request .bubble, .option, .target-label";

  function speechSupported() {
    return "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined";
  }

  function stopSpeaking() {
    if (speechSupported()) window.speechSynthesis.cancel();
    speaking = false;
  }

  function readAloudButton(root, onUse) {
    if (!speechSupported()) return null;
    var btn = h("button", { class: "btn small ghost read-btn", type: "button" });
    function label() { btn.textContent = speaking ? "⏹ " + t(C.ui.stopReading) : "🔊 " + t(C.ui.readAloud); }
    label();
    btn.addEventListener("click", function () {
      if (speaking) { stopSpeaking(); label(); return; }
      onUse();
      var text = Array.prototype.map.call(root.querySelectorAll(READ_SELECTOR), function (n) {
        return n.textContent.replace(/[\u2190-\u21FF]/g, "").trim();
      }).filter(Boolean).join(". ");
      var u = new SpeechSynthesisUtterance(text);
      u.lang = state.lang === "de" ? "de-DE" : "en-GB";
      u.rate = 0.95;
      u.onend = u.onerror = function () { speaking = false; label(); };
      window.speechSynthesis.cancel();
      speaking = true;
      label();
      window.speechSynthesis.speak(u);
    });
    return btn;
  }

  // ---------------------------------------------------------------- name

  function withName(str) {
    return str.replace("{name}", state.name || "");
  }

  function nameCard() {
    var input = h("input", { type: "text", class: "name-input", maxlength: "30", placeholder: t(C.ui.namePlaceholder), "aria-label": t(C.ui.namePlaceholder), autocomplete: "off" });
    input.value = state.name || "";
    function saveName(name) {
      state.name = name;
      save();
      render();
    }
    var form = h("form", { class: "name-card" }, [
      h("label", { class: "name-label", text: "👋 " + t(C.ui.askName) }),
      h("p", { class: "hint", text: t(C.ui.askNameWhy) }),
      h("div", { class: "name-row" }, [
        input,
        h("button", { class: "btn primary", type: "submit", text: t(C.ui.nameSave) }),
        h("button", { class: "btn ghost", type: "button", text: t(C.ui.nameSkip), onclick: function () { saveName(""); } })
      ])
    ]);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      saveName(input.value.trim());
    });
    setTimeout(function () { input.focus(); }, 0);
    return form;
  }

  // ---------------------------------------------------------------- home

  function renderHome() {
    var lessons = C.lessons;
    var doneCount = lessons.filter(function (l) { return state.done[l.id]; }).length + (state.done.teach ? 1 : 0);
    var total = lessons.length + 1;
    var firstOpen = -1;
    for (var i = 0; i < lessons.length; i++) { if (!state.done[lessons[i].id]) { firstOpen = i; break; } }

    var header = h("header", { class: "home-head" }, [
      h("div", { class: "home-top" }, [h("span", { class: "logo", "aria-hidden": "true", text: "🧠✨" }), langToggle()]),
      h("h1", { text: t(C.ui.siteTitle) }),
      state.name ? h("p", { class: "hi-name" }, [
        withName(t(C.ui.hiName)) + " ",
        h("button", { class: "link-btn", type: "button", text: t(C.ui.changeName), onclick: function () { state.name = null; save(); render(); } })
      ]) : null,
      h("p", { class: "subtitle", text: t(C.ui.siteSubtitle) }),
      state.name == null ? nameCard() : null,
      h("div", { class: "home-progress" }, [
        h("div", { class: "home-progress-label" }, [
          h("span", { text: t(C.ui.yourProgress) }),
          h("span", { class: "stickers", "aria-hidden": "true", text: lessons.map(function (l) { return state.done[l.id] ? l.sticker : "◌"; }).join(" ") + " " + (state.done.teach ? "🎓" : "◌") })
        ]),
        progressBar(doneCount, total, t(C.ui.yourProgress))
      ])
    ]);

    var tiles = lessons.map(function (l, idx) {
      var done = !!state.done[l.id];
      return h("a", {
        class: "tile" + (done ? " done" : "") + (idx === firstOpen ? " next-up" : ""),
        href: "#/lesson/" + idx + "/0",
        style: "--accent:" + l.color
      }, [
        h("div", { class: "tile-num", text: lessonLabel(idx) }),
        h("div", { class: "tile-emoji", "aria-hidden": "true", text: l.sticker }),
        h("div", { class: "tile-title", text: t(l.title) }),
        h("div", { class: "tile-idea", text: t(l.idea) }),
        done ? h("div", { class: "tile-badge", text: "✓ " + t(C.ui.stickerEarned) }) : null,
        idx === firstOpen ? h("div", { class: "tile-badge start", text: "👉 " + t(C.ui.startHere) }) : null
      ]);
    });

    var allLessonsDone = firstOpen === -1;
    tiles.push(h("a", {
      class: "tile teach" + (state.done.teach ? " done" : "") + (allLessonsDone && !state.done.teach ? " next-up" : ""),
      href: "#/teach",
      style: "--accent:#22A55B"
    }, [
      h("div", { class: "tile-num", text: "★" }),
      h("div", { class: "tile-emoji", "aria-hidden": "true", text: "🎓" }),
      h("div", { class: "tile-title", text: t(C.ui.teachBackTitle) }),
      h("div", { class: "tile-idea", text: t(C.ui.teachBackLine) }),
      state.done.teach ? h("div", { class: "tile-badge", text: "✓ " + t(C.ui.stickerEarned) }) : null,
      allLessonsDone && !state.done.teach ? h("div", { class: "tile-badge start", text: "👉 " + t(C.ui.startHere) }) : null
    ]));

    var footer = h("footer", { class: "home-foot" }, [
      h("p", {}, [
        t(C.factsChecked) + " · " + t(C.ui.sources) + ": ",
        h("a", { href: "https://github.com/obra/superpowers", target: "_blank", rel: "noopener", text: "obra/superpowers" }),
        ", ",
        h("a", { href: "https://github.com/garrytan/gstack", target: "_blank", rel: "noopener", text: "garrytan/gstack" })
      ]),
      h("button", {
        class: "link-btn",
        text: t(C.ui.resetProgress),
        onclick: function () {
          if (confirm(t(C.ui.resetConfirm))) {
            state.done = {}; state.solved = {}; state.teach = {}; state.mySkill = null; state.name = null; state.stats = null;
            save(); render();
          }
        }
      }),
      h("p", { class: "share-row" }, [shareButton(), " ", h("a", { class: "link-btn", href: "analytics.html", text: t(C.ui.parentLink) })])
    ]);

    app.appendChild(h("div", { class: "home" }, [header, h("main", { class: "tiles" }, tiles), footer]));
  }

  function reportLink() {
    var report = {
      v: 1, at: Date.now(), name: state.name, lang: state.lang,
      done: state.done, teach: state.teach, mySkill: state.mySkill, stats: stats()
    };
    var bytes = new TextEncoder().encode(JSON.stringify(report));
    var bin = "";
    bytes.forEach(function (b) { bin += String.fromCharCode(b); });
    var code = btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    return new URL("analytics.html#r=" + code, location.href).href;
  }

  function shareButton() {
    var btn = h("button", { class: "btn small ghost", type: "button", text: "📤 " + t(C.ui.shareProgress) });
    btn.addEventListener("click", function () {
      var url = reportLink();
      var copied = function () {
        btn.textContent = "✓ " + t(C.ui.shareCopied);
        setTimeout(function () { btn.textContent = "📤 " + t(C.ui.shareProgress); }, 2500);
      };
      if (navigator.share) {
        navigator.share({ title: t(C.ui.siteTitle), url: url }).catch(function () {});
      } else if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(copied, function () { fallbackCopy(url); copied(); });
      } else {
        fallbackCopy(url);
        copied();
      }
    });
    return btn;
  }

  // ---------------------------------------------------------------- lesson

  function lessonLabel(li) {
    return C.lessons[li].bonus ? "⭐ " + t(C.ui.bonus) : t(C.ui.lesson) + " " + (li + 1);
  }

  function renderLesson(li, si) {
    var lesson = C.lessons[li];
    var total = lesson.screens.length + 1;
    if (si >= total) si = total - 1;
    if (si < 0) si = 0;
    var isReward = si === lesson.screens.length;
    var screen = lesson.screens[si];
    var key = lesson.id + ":" + si;

    var nextBtn = h("button", { class: "btn primary", type: "button" }, [t(C.ui.next) + " →"]);
    var backBtn = h("button", { class: "btn ghost", type: "button" }, ["← " + t(C.ui.back)]);
    var hint = h("div", { class: "nav-hint", "aria-live": "polite" });

    var needsWork = !isReward && ["info", "roles", "compare", "skillfile"].indexOf(screen.type) === -1;
    function setUnlocked(on) {
      nextBtn.disabled = !on;
      hint.textContent = on ? "" : t(C.ui.finishFirst);
    }
    function complete() {
      state.solved[key] = true;
      logSolve(key);
      save();
      setUnlocked(true);
    }
    setUnlocked(!needsWork || !!state.solved[key]);

    if (!stats().lessons[lesson.id]) stats().lessons[lesson.id] = { start: Date.now() };
    if (isReward) {
      if (!stats().lessons[lesson.id].end) stats().lessons[lesson.id].end = Date.now();
    } else {
      startTimer(key);
    }

    backBtn.addEventListener("click", function () {
      go(si === 0 ? "#/" : "#/lesson/" + li + "/" + (si - 1));
    });
    nextBtn.addEventListener("click", function () {
      if (!nextBtn.disabled) go("#/lesson/" + li + "/" + (si + 1));
    });

    var top = h("header", { class: "topbar" }, [
      h("a", { class: "btn small ghost", href: "#/" }, ["🗺️ " + t(C.ui.map)]),
      h("div", { class: "topbar-mid" }, [
        h("div", { class: "topbar-title", text: lessonLabel(li) + ": " + t(lesson.title) }),
        progressBar(si + 1, total, lessonLabel(li))
      ]),
      langToggle()
    ]);

    var main = h("main", { class: "screen", tabindex: "-1" });
    var body;
    if (isReward) {
      body = renderReward(lesson, li);
    } else {
      var renderer = {
        info: renderInfo, choice: renderChoice, place: renderPlace,
        repeat: renderRepeat, roles: renderRoles, compare: renderCompare,
        skillmaker: renderSkillMaker, skilltest: renderSkillTest, skillfile: renderSkillFile
      }[screen.type];
      body = renderer(screen, complete, function (id) { logMistake(key, id); });
    }
    main.appendChild(body);

    if (!isReward) {
      var rb = readAloudButton(main, function () {
        stats().read[lesson.id] = (stats().read[lesson.id] || 0) + 1;
        save();
      });
      if (rb) body.insertBefore(h("div", { class: "read-row" }, [rb]), body.firstChild);
    }

    var nav = isReward ? null : h("nav", { class: "navbar" }, [backBtn, hint, nextBtn]);

    app.appendChild(h("div", { class: "lesson", style: "--accent:" + lesson.color }, [top, main, nav]));
    main.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  function screenHead(screen) {
    return [
      screen.emoji ? h("div", { class: "big-emoji", "aria-hidden": "true", text: screen.emoji }) : null,
      h("h2", { text: t(screen.title) })
    ];
  }

  function renderInfo(screen) {
    var kids = screenHead(screen);
    (screen.body || []).forEach(function (p) { kids.push(h("p", { class: "lead", text: t(p) })); });
    if (screen.list) {
      kids.push(h("ul", { class: "icon-list" }, screen.list.map(function (item) {
        return h("li", {}, [h("span", { class: "li-icon", "aria-hidden": "true", text: item.icon }), h("span", { text: t(item.text) })]);
      })));
    }
    if (screen.word) kids.push(wordBox(screen.word));
    return h("div", { class: "card" }, kids);
  }

  function renderRoles(screen) {
    var kids = screenHead(screen);
    kids.push(h("div", { class: "roles" }, screen.roles.map(function (r) {
      return h("div", { class: "role" }, [
        h("div", { class: "role-icon", "aria-hidden": "true", text: r.icon }),
        h("div", {}, [
          h("div", { class: "role-name", text: t(r.role) }),
          h("code", { class: "cmd", text: r.cmd }),
          h("p", { text: t(r.text) })
        ])
      ]);
    })));
    return h("div", { class: "card" }, kids);
  }

  function renderCompare(screen) {
    var kids = screenHead(screen);
    kids.push(h("div", { class: "compare" }, [
      h("div", { class: "side sp" }, [h("div", { class: "side-name", text: "⚡ Superpowers" }), h("p", { text: t(screen.left) })]),
      h("div", { class: "side gs" }, [h("div", { class: "side-name", text: "🏆 gstack" }), h("p", { text: t(screen.right) })])
    ]));
    return h("div", { class: "card" }, kids);
  }

  // ---------------------------------------------------------------- choice

  function renderChoice(screen, complete, mistake) {
    var kids = screenHead(screen);
    var fb = feedbackBox();
    var options;
    var isCards = screen.options === "SKILLBOX";

    if (isCards) {
      kids.push(h("div", { class: "request" }, [
        h("div", { class: "request-label", text: t(C.skillBoxRequestLabel) }),
        h("div", { class: "bubble user", text: t(screen.request) })
      ]));
      kids.push(h("div", { class: "box-label", text: "🗃️ " + t(C.skillBoxLabel) }));
      options = C.skillBox.map(function (s) {
        var right = s.id === screen.answer;
        var why = {};
        ["en", "de"].forEach(function (l) {
          why[l] = C.skillBoxWrong[l].replace("{name}", s.name[l]).replace("{when}", s.when[l]);
        });
        return { card: s, correct: right, fb: right ? null : why };
      });
    } else {
      kids.push(h("p", { class: "question", text: t(screen.question) }));
      options = screen.options;
    }

    var chatArea = screen.chat ? h("div", { class: "chat", "aria-live": "polite" }) : null;
    var successArea = h("div", { class: "success-area" });
    var finished = false;

    var list = h("div", { class: isCards ? "options cards" : "options" });
    options.forEach(function (opt, optIndex) {
      var content;
      if (opt.card) {
        content = [
          h("span", { class: "sk-icon", "aria-hidden": "true", text: opt.card.icon }),
          h("span", { class: "sk-name", text: t(opt.card.name) }),
          h("span", { class: "sk-when", text: t(opt.card.when) })
        ];
      } else {
        content = [h("span", { text: t(opt.text) })];
      }
      var btn = h("button", { class: "option", type: "button" }, content);
      btn.addEventListener("click", function () {
        if (finished) return;
        if (chatArea) {
          chatArea.innerHTML = "";
          chatArea.appendChild(h("div", { class: "bubble user", text: opt.card ? "" : t(opt.text) }));
          chatArea.appendChild(h("div", { class: "bubble ai" + (opt.correct ? "" : " meh") }, [h("span", { class: "ai-tag", text: "🤖 AI" }), document.createTextNode(t(opt.reply))]));
        }
        if (opt.correct) {
          finished = true;
          btn.classList.add("right");
          Array.prototype.forEach.call(list.children, function (b) { if (b !== btn) b.disabled = true; });
          showFeedback(fb, "good", opt.fb ? t(opt.fb) : t(C.ui.yes));
          if (screen.success) showSuccess(successArea, screen.success, opt.card);
          complete();
        } else {
          btn.classList.add("wrong");
          btn.disabled = true;
          mistake(optIndex);
          showFeedback(fb, "kind", (opt.card ? "" : t(C.ui.notQuite) + " ") + t(opt.fb));
          if (navigator.vibrate) navigator.vibrate(60);
        }
      });
      list.appendChild(btn);
    });

    kids.push(list);
    if (chatArea) kids.push(chatArea);
    kids.push(fb);
    kids.push(successArea);
    return h("div", { class: "card" }, kids);
  }

  function showSuccess(area, s, card) {
    area.innerHTML = "";
    area.appendChild(h("div", { class: "opened-card" }, [
      card ? h("div", { class: "opened-title", text: card.icon + " " + t(card.name) }) : null,
      h("p", { text: "📝 " + t(s.steps) })
    ]));
    area.appendChild(h("div", { class: "bubble ai" }, [h("span", { class: "ai-tag", text: "🤖 AI" }), document.createTextNode(t(s.reply))]));
  }

  // ---------------------------------------------------------------- place (drag and drop)

  function renderPlace(screen, complete, mistake) {
    var kids = screenHead(screen);
    kids.push(h("p", { class: "lead", text: t(screen.intro) }));
    kids.push(h("p", { class: "hint", text: "👆 " + t(C.ui.dragHint) }));

    var fb = feedbackBox();
    var selected = null;
    var mouseDrag = null;
    var fadeTimer = null;
    var remaining = screen.chips.length;
    var zones = {};

    var pool = h("div", { class: "pool", "aria-label": "Cards" });

    function makeTarget(tg) {
      var zone = h("div", { class: "zone-items" });
      var el = h("button", { class: "target layout-" + screen.layout, type: "button", "data-drop": tg.id }, [
        h("div", { class: "target-label", text: t(tg.label) }),
        zone
      ]);
      el.addEventListener("click", function () {
        if (selected) tryPlace(selected, tg.id);
      });
      el.addEventListener("dragover", function (e) {
        if (!mouseDrag) return;
        e.preventDefault();
        el.classList.add("over");
      });
      el.addEventListener("dragleave", function () { el.classList.remove("over"); });
      el.addEventListener("drop", function (e) {
        e.preventDefault();
        el.classList.remove("over");
        if (mouseDrag) tryPlace(mouseDrag, tg.id);
      });
      zones[tg.id] = { el: el, zone: zone, def: tg };
      return el;
    }

    var targetsWrap;
    var targetEls = screen.targets.map(makeTarget);
    if (screen.layout === "card") {
      targetsWrap = h("div", { class: "recipe" }, [h("div", { class: "recipe-title", text: "📇 " + t(screen.cardTitle) })].concat(targetEls));
    } else {
      targetsWrap = h("div", { class: "targets layout-" + screen.layout }, targetEls);
    }

    function select(chip) {
      if (selected) selected.el.classList.remove("selected");
      selected = selected === chip ? null : chip;
      if (selected) selected.el.classList.add("selected");
      Object.keys(zones).forEach(function (id) { zones[id].el.classList.toggle("armed", !!selected); });
    }

    function tryPlace(chip, targetId) {
      var z = zones[targetId];
      clearTimeout(fadeTimer);
      if (chip.def.target === targetId) {
        chip.el.classList.remove("selected", "dragging");
        z.el.classList.remove("shake");
        chip.el.classList.add("locked");
        chip.el.disabled = true;
        z.zone.appendChild(chip.el);
        z.el.classList.add("got");
        selected = null;
        Object.keys(zones).forEach(function (id) { zones[id].el.classList.remove("armed"); });
        remaining--;
        if (remaining === 0) {
          showFeedback(fb, "good", t(C.ui.allPlaced));
          complete();
        } else {
          showFeedback(fb, "good", t(C.ui.yes) + " " + t(chip.def.why));
          fadeTimer = setTimeout(function () { fb.className = "feedback"; }, 3500);
        }
      } else {
        z.el.classList.remove("shake");
        void z.el.offsetWidth;
        z.el.classList.add("shake");
        chip.el.classList.remove("dragging");
        mistake(screen.chips.indexOf(chip.def) + ">" + targetId);
        var msg = t(C.ui.notQuite) + " " + t(chip.def.why);
        if (z.def.hint) msg += " " + t(z.def.hint);
        showFeedback(fb, "kind", msg);
        if (navigator.vibrate) navigator.vibrate(60);
        select(null);
      }
    }

    shuffle(screen.chips).forEach(function (def) {
      var el = h("button", { class: "chip", type: "button", draggable: "true", text: t(def.text) });
      var chip = { el: el, def: def };
      el.addEventListener("dragstart", function (e) {
        if (el.disabled) { e.preventDefault(); return; }
        mouseDrag = chip;
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", t(def.text));
        el.classList.add("dragging");
      });
      el.addEventListener("dragend", function () {
        mouseDrag = null;
        el.classList.remove("dragging");
      });
      enableTouchDrag(el, function () { select(chip); }, function (targetId) { tryPlace(chip, targetId); });
      pool.appendChild(el);
    });

    kids.push(pool, targetsWrap, fb);
    return h("div", { class: "card wide" }, kids);
  }

  // A mouse uses native drag and drop (see renderPlace). Touch and pen use this
  // pointer-based drag, because native drag and drop is unreliable on tablets.
  // A plain click (or keyboard Enter/Space) selects instead.
  function enableTouchDrag(el, onTap, onDrop) {
    var dragged = false;
    el.addEventListener("click", function (e) {
      if (dragged) { dragged = false; e.preventDefault(); return; }
      onTap();
    });
    el.addEventListener("pointerdown", function (e) {
      if (el.disabled || e.pointerType === "mouse") return;
      var sx = e.clientX, sy = e.clientY, ghost = null, over = null;
      dragged = false;
      try { el.setPointerCapture(e.pointerId); } catch (err) {}

      function move(ev) {
        if (!ghost) {
          if (Math.abs(ev.clientX - sx) + Math.abs(ev.clientY - sy) < 10) return;
          var r = el.getBoundingClientRect();
          ghost = el.cloneNode(true);
          ghost.classList.add("ghost");
          ghost.style.width = r.width + "px";
          document.body.appendChild(ghost);
          el.classList.add("dragging");
        }
        ev.preventDefault();
        ghost.style.left = ev.clientX + "px";
        ghost.style.top = ev.clientY + "px";
        if (ev.clientY > window.innerHeight - 110) window.scrollBy(0, 14);
        else if (ev.clientY < 110) window.scrollBy(0, -14);
        var under = document.elementFromPoint(ev.clientX, ev.clientY);
        var tgt = under && under.closest("[data-drop]");
        if (tgt !== over) {
          if (over) over.classList.remove("over");
          over = tgt;
          if (over) over.classList.add("over");
        }
      }
      function end(ev) {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerup", end);
        el.removeEventListener("pointercancel", end);
        if (!ghost) return;
        dragged = true;
        ghost.remove();
        el.classList.remove("dragging");
        if (over) over.classList.remove("over");
        if (ev.type === "pointerup" && over) onDrop(over.getAttribute("data-drop"));
        setTimeout(function () { dragged = false; }, 50);
      }
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerup", end);
      el.addEventListener("pointercancel", end);
    });
  }

  // ---------------------------------------------------------------- repeat simulation (lesson 3)

  function renderRepeat(screen, complete) {
    var u = screen.ui;
    var kids = screenHead(screen);
    kids.push(h("p", { class: "lead", text: t(screen.intro) }));

    var rulesText = t(screen.rules);
    var ruleWords = rulesText.split(/\s+/).length;
    var typedWithout = 0, typedWith = 0;
    var phase = "without", day = 0, busy = false;

    var phaseLabel = h("div", { class: "phase-label" });
    var counter = h("div", { class: "counter" });
    var typing = h("div", { class: "typing", "aria-hidden": "true" });
    var log = h("div", { class: "chat" });
    var action = h("button", { class: "btn primary big", type: "button" });
    var info = h("div", { class: "skill-saved" });
    var fb = feedbackBox();

    function updateUI() {
      phaseLabel.textContent = (phase === "without" ? "😓 " + t(u.without) : "😎 " + t(u.with)) + " · " + t(u.night) + " " + (day + 1) + "/3";
      counter.innerHTML = "";
      counter.appendChild(h("span", { text: t(u.counter) + " " }));
      counter.appendChild(h("strong", { text: String(phase === "without" ? typedWithout : typedWith) }));
      var d = screen.days[day];
      var label = phase === "with" ? u.sendOnly : day === 0 ? u.typeRules : u.typeRulesAgain;
      action.textContent = t(label) + ": " + t(d.ask);
    }

    function addExchange(d, withRules) {
      log.appendChild(h("div", { class: "bubble user" }, [t(d.ask) + (withRules ? " " + rulesText : "")]));
      log.appendChild(h("div", { class: "bubble ai" }, [h("span", { class: "ai-tag", text: "🤖 AI" }), document.createTextNode(t(d.story))]));
      while (log.children.length > 4) log.removeChild(log.firstChild);
    }

    function finishNight() {
      day++;
      if (day < 3) { updateUI(); busy = false; action.disabled = false; return; }
      if (phase === "without") {
        phase = "with"; day = 0;
        log.innerHTML = "";
        info.textContent = "📇 " + t(u.skillSaved);
        info.classList.add("show");
        updateUI(); busy = false; action.disabled = false;
      } else {
        action.hidden = true;
        showFeedback(fb, "good", t(u.result).replace("{a}", typedWithout).replace("{b}", typedWith));
        complete();
      }
    }

    action.addEventListener("click", function () {
      if (busy) return;
      busy = true; action.disabled = true;
      var d = screen.days[day];
      if (phase === "without") {
        var i = 0;
        typing.textContent = "";
        typing.classList.add("show");
        if (day > 0) showFeedback(fb, "kind", t(u.tired));
        var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        var timer = setInterval(function () {
          i += reduce ? rulesText.length : 2;
          typing.textContent = "⌨️ " + rulesText.slice(0, i);
          if (i >= rulesText.length) {
            clearInterval(timer);
            typedWithout += ruleWords;
            setTimeout(function () {
              typing.classList.remove("show");
              addExchange(d, true);
              finishNight();
            }, 300);
          }
        }, 30);
      } else {
        fb.className = "feedback";
        addExchange(d, false);
        setTimeout(finishNight, 250);
      }
    });

    updateUI();
    kids.push(h("div", { class: "sim" }, [phaseLabel, counter, info, typing, log, action, fb]));
    return h("div", { class: "card wide" }, kids);
  }

  // ---------------------------------------------------------------- bonus: make your own skill

  function mySkill() {
    var s = state.mySkill || {};
    return { name: s.name || "", when: s.when || "", steps: (s.steps || ["", "", ""]).slice(0, 3) };
  }

  function skillReady(s) {
    return s.name.trim() && s.when.trim() && s.steps.some(function (x) { return x.trim(); });
  }

  function skillCardView(s, ui) {
    var steps = s.steps.filter(function (x) { return x.trim(); });
    return h("div", { class: "my-card" }, [
      h("div", { class: "my-card-name", text: "📛 " + (s.name.trim() || t(ui.empty)) }),
      h("div", { class: "my-card-when", text: t(C.ui.useMeWhen) + " " + (s.when.trim() || t(ui.empty)) }),
      steps.length
        ? h("ol", { class: "my-card-steps" }, steps.map(function (x) { return h("li", { text: x }); }))
        : h("div", { class: "my-card-when", text: "📝 " + t(ui.empty) })
    ]);
  }

  function renderSkillMaker(screen, complete) {
    var ui = screen.ui;
    var s = mySkill();
    var kids = screenHead(screen);
    kids.push(h("p", { class: "lead", text: t(screen.intro) }));

    var preview = h("div", { class: "preview" });
    var status = h("div", { class: "feedback", role: "status", "aria-live": "polite" });

    function update() {
      state.mySkill = s;
      save();
      preview.innerHTML = "";
      preview.appendChild(h("div", { class: "starters-label", text: t(ui.preview) }));
      preview.appendChild(skillCardView(s, ui));
      if (skillReady(s)) {
        showFeedback(status, "good", t(ui.ready));
        complete();
      } else {
        showFeedback(status, "kind", t(ui.need));
      }
    }

    function field(label, value, ph, onInput) {
      var input = h("input", { type: "text", class: "text-input", maxlength: "90", placeholder: t(ph) });
      input.value = value;
      input.addEventListener("input", function () { onInput(input.value); update(); });
      return h("label", { class: "field" }, [h("span", { class: "field-label", text: t(label) }), input]);
    }

    var form = h("div", { class: "maker" }, [
      field(ui.name, s.name, ui.namePh, function (v) { s.name = v; }),
      field(ui.when, s.when, ui.whenPh, function (v) { s.when = v; }),
      h("div", { class: "field" }, [h("span", { class: "field-label", text: t(ui.steps) })].concat(s.steps.map(function (val, i) {
        var input = h("input", { type: "text", class: "text-input", maxlength: "90", placeholder: t(ui.stepPh) + " " + (i + 1), "aria-label": t(ui.stepPh) + " " + (i + 1) });
        input.value = val;
        input.addEventListener("input", function () { s.steps[i] = input.value; update(); });
        return input;
      })))
    ]);

    kids.push(h("div", { class: "maker-wrap" }, [form, preview]), status);
    update();
    return h("div", { class: "card wide" }, kids);
  }

  function keyWords(text) {
    var stop = C.stopWords;
    var words = text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ß/g, "ss").match(/[a-z]+/g) || [];
    return words.filter(function (w) { return w.length >= 4 && stop.indexOf(w) === -1; }).map(function (w) { return w.slice(0, 5); });
  }

  function renderSkillTest(screen, complete, mistake) {
    var ui = screen.ui;
    var s = mySkill();
    var kids = screenHead(screen);

    if (!skillReady(s)) {
      kids.push(h("p", { class: "lead", text: t(ui.noCard) }));
      return h("div", { class: "card" }, kids);
    }

    kids.push(h("p", { class: "lead", text: t(screen.intro) }));
    kids.push(h("div", { class: "box-label", text: "🗃️ " + t(C.skillBoxLabel) }));
    kids.push(skillCardView(s, { empty: { en: "", de: "" } }));
    kids.push(h("p", { class: "hint", text: "💡 " + t(ui.tip) }));

    var input = h("input", { type: "text", class: "text-input", maxlength: "140", placeholder: t(ui.ph), "aria-label": t(ui.ph) });
    var chat = h("div", { class: "chat", "aria-live": "polite" });
    var fb = feedbackBox();
    var busy = false;

    function send(text) {
      text = text.trim();
      if (!text || busy) return;
      busy = true;
      chat.innerHTML = "";
      fb.className = "feedback";
      chat.appendChild(h("div", { class: "bubble user", text: text }));
      var thinking = h("div", { class: "bubble ai" }, [h("span", { class: "ai-tag", text: "🤖 AI" }), document.createTextNode("🔍 " + t(ui.checking))]);
      chat.appendChild(thinking);
      setTimeout(function () {
        busy = false;
        thinking.remove();
        var wanted = keyWords(s.when);
        var hit = keyWords(text).some(function (w) { return wanted.indexOf(w) !== -1; });
        if (hit) {
          var steps = s.steps.filter(function (x) { return x.trim(); });
          chat.appendChild(h("div", { class: "bubble ai" }, [
            h("span", { class: "ai-tag", text: "🤖 AI" }),
            h("div", { text: "📇 " + s.name }),
            h("ol", { class: "my-card-steps" }, steps.map(function (x) { return h("li", { text: x }); }))
          ]));
          showFeedback(fb, "good", t(ui.match));
          complete();
        } else {
          if (text !== t(ui.offTopic)) mistake("nomatch");
          chat.appendChild(h("div", { class: "bubble ai meh" }, [h("span", { class: "ai-tag", text: "🤖 AI" }), document.createTextNode("🤔 …")]));
          showFeedback(fb, "kind", t(ui.noMatch));
        }
      }, 900);
    }

    var form = h("form", { class: "test-row" }, [input, h("button", { class: "btn primary", type: "submit", text: t(ui.send) })]);
    form.addEventListener("submit", function (e) { e.preventDefault(); send(input.value); });

    kids.push(form);
    kids.push(h("div", { class: "off-row" }, [
      h("span", { class: "hint", text: t(ui.tryOff) + " " }),
      h("button", { class: "starter", type: "button", text: t(ui.offTopic), onclick: function () { input.value = t(ui.offTopic); send(input.value); } })
    ]));
    kids.push(chat, fb);
    return h("div", { class: "card wide" }, kids);
  }

  function slugify(text) {
    return text.toLowerCase()
      .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss")
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "my-skill";
  }

  function renderSkillFile(screen) {
    var ui = screen.ui;
    var s = mySkill();
    var card = renderInfo(screen);
    var steps = s.steps.filter(function (x) { return x.trim(); });
    var file = [
      "---",
      "name: " + slugify(s.name),
      "description: " + t(ui.descPrefix) + s.when.trim(),
      "---",
      "",
      "# " + s.name.trim(),
      ""
    ].concat(steps.map(function (x, i) { return (i + 1) + ". " + x.trim(); })).join("\n");

    var copyBtn = h("button", { class: "btn ghost", type: "button", text: t(ui.copy) });
    copyBtn.addEventListener("click", function () {
      var done = function () { copyBtn.textContent = t(ui.copied); setTimeout(function () { copyBtn.textContent = t(ui.copy); }, 1500); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(file).then(done, function () { fallbackCopy(file); done(); });
      else { fallbackCopy(file); done(); }
    });

    card.appendChild(h("div", { class: "file-name", text: "📄 SKILL.md" }));
    card.appendChild(h("pre", { class: "skill-file", text: file }));
    card.appendChild(h("div", { class: "reward-actions" }, [copyBtn]));
    return card;
  }

  // ---------------------------------------------------------------- reward

  function renderReward(lesson, li) {
    var firstTime = !state.done[lesson.id];
    state.done[lesson.id] = true;
    save();
    setTimeout(confetti, 150);

    var nextIdx = li + 1;
    var nextBtn = nextIdx < C.lessons.length
      ? h("a", { class: "btn primary big", href: "#/lesson/" + nextIdx + "/0" }, [t(C.ui.nextLesson) + " →"])
      : h("a", { class: "btn primary big", href: "#/teach" }, ["🎓 " + t(C.ui.teachBackTitle) + " →"]);

    return h("div", { class: "card reward" }, [
      h("div", { class: "sticker pop" + (firstTime ? " new" : ""), "aria-hidden": "true", text: lesson.sticker }),
      h("h2", { text: state.name ? withName(t(C.ui.lessonDoneName)) : t(C.ui.lessonDone) }),
      h("p", { class: "lead", text: t(C.ui.youEarned) + " " + lesson.sticker }),
      h("div", { class: "reward-actions" }, [
        nextBtn,
        h("a", { class: "btn ghost", href: "#/" }, ["🗺️ " + t(C.ui.backToMap)])
      ])
    ]);
  }

  function confetti() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var canvas = h("canvas", { class: "confetti", "aria-hidden": "true" });
    document.body.appendChild(canvas);
    var ctx = canvas.getContext("2d");
    var W = canvas.width = window.innerWidth;
    var H = canvas.height = window.innerHeight;
    var colors = ["#FF7A59", "#F5A300", "#14B8A6", "#7C5CFF", "#1E88E5", "#E84393", "#22A55B"];
    var bits = [];
    for (var i = 0; i < 140; i++) {
      bits.push({
        x: W / 2 + (Math.random() - 0.5) * W * 0.3, y: H * 0.35,
        vx: (Math.random() - 0.5) * 14, vy: -Math.random() * 14 - 4,
        s: 6 + Math.random() * 8, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4,
        c: colors[i % colors.length]
      });
    }
    var start = performance.now();
    (function frame(now) {
      var elapsed = now - start;
      ctx.clearRect(0, 0, W, H);
      bits.forEach(function (b) {
        b.vy += 0.35; b.vx *= 0.99; b.x += b.vx; b.y += b.vy; b.r += b.vr;
        ctx.save();
        ctx.globalAlpha = Math.max(0, 1 - elapsed / 2600);
        ctx.translate(b.x, b.y); ctx.rotate(b.r);
        ctx.fillStyle = b.c;
        ctx.fillRect(-b.s / 2, -b.s / 4, b.s, b.s / 2);
        ctx.restore();
      });
      if (elapsed < 2600) requestAnimationFrame(frame);
      else canvas.remove();
    })(start);
  }

  // ---------------------------------------------------------------- teach it back

  var teachMode = "write";
  var teachIndex = 0;

  function renderTeach() {
    var T = C.teachBack;
    var cards = T.cards;
    var answered = cards.filter(function (c) { return (state.teach[c.id] || "").trim().length > 0; }).length;

    var top = h("header", { class: "topbar" }, [
      h("a", { class: "btn small ghost", href: "#/" }, ["🗺️ " + t(C.ui.map)]),
      h("div", { class: "topbar-mid" }, [
        h("div", { class: "topbar-title", text: "🎓 " + t(C.ui.teachBackTitle) }),
        progressBar(answered, cards.length, t(C.ui.teachBackTitle))
      ]),
      langToggle()
    ]);

    startTimer("teach");
    var main = h("main", { class: "screen teach-screen", tabindex: "-1" });
    var intro = h("div", { class: "card" }, [
      h("div", { class: "big-emoji", "aria-hidden": "true", text: "🎓" }),
      h("h2", { text: t(C.ui.teachBackTitle) })
    ].concat(T.intro.map(function (p) { return h("p", { class: "lead", text: t(p) }); })).concat([
      h("p", { class: "hint", text: "🌱 " + t(T.noGrade) }),
      h("div", { class: "mode-toggle", role: "group" }, [
        h("button", { class: "btn" + (teachMode === "write" ? " primary" : " ghost"), type: "button", "aria-pressed": String(teachMode === "write"), text: t(T.modeWrite), onclick: function () { teachMode = "write"; render(); } }),
        h("button", { class: "btn" + (teachMode === "speak" ? " primary" : " ghost"), type: "button", "aria-pressed": String(teachMode === "speak"), text: t(T.modeSpeak), onclick: function () { teachMode = "speak"; render(); } })
      ])
    ]));
    main.appendChild(intro);

    if (teachIndex >= cards.length) teachIndex = 0;
    main.appendChild(h("div", { class: "teach-tabs", role: "group" }, cards.map(function (c, idx) {
      return h("button", {
        class: "teach-tab" + (idx === teachIndex ? " current" : ""),
        type: "button",
        "data-card": c.id,
        "aria-current": idx === teachIndex ? "step" : null,
        "aria-label": t(T.card) + " " + (idx + 1) + ": " + t(c.title),
        style: "--accent:" + C.lessons[idx].color,
        text: (idx + 1) + " " + C.lessons[idx].sticker,
        onclick: function () { teachIndex = idx; render(); }
      });
    })));

    var cardNav = h("div", { class: "navbar inline" }, [
      h("button", { class: "btn ghost", type: "button", disabled: teachIndex === 0, text: "← " + t(C.ui.back), onclick: function () { teachIndex--; render(); } }),
      h("span", { class: "nav-hint", text: t(T.card) + " " + (teachIndex + 1) + " " + t(T.of) + " " + cards.length }),
      h("button", { class: "btn primary", type: "button", disabled: teachIndex === cards.length - 1, text: t(C.ui.next) + " →", onclick: function () { teachIndex++; render(); } })
    ]);

    var printSheet = h("div", { class: "print-only" });
    window.onbeforeprint = function () {
      printSheet.innerHTML = "";
      printSheet.appendChild(h("h1", { text: "🎓 " + t(C.ui.teachBackTitle) }));
      cards.forEach(function (c, idx) {
        printSheet.appendChild(h("h2", { text: C.lessons[idx].sticker + " " + (idx + 1) + ". " + t(c.title) }));
        printSheet.appendChild(h("p", { text: state.teach[c.id] || "" }));
      });
    };
    main.appendChild(printSheet);

    if (teachMode === "write") {
      var tc = teachCard(cards[teachIndex], teachIndex);
      tc.appendChild(cardNav);
      main.appendChild(tc);

      var finishHint = h("p", { class: "nav-hint" });
      var finishBtn = h("button", { class: "btn primary big", type: "button", text: t(T.finish) });
      function refreshFinish() {
        var n = 0;
        cards.forEach(function (c) {
          var has = (state.teach[c.id] || "").trim().length > 0;
          if (has) n++;
          var tab = main.querySelector('[data-card="' + c.id + '"]');
          if (tab) tab.classList.toggle("filled", has);
        });
        finishBtn.disabled = n < cards.length;
        finishHint.textContent = n < cards.length ? t(T.finishNeed) : "";
        var pb = top.querySelector(".progress-fill");
        if (pb) pb.style.width = Math.round((n / cards.length) * 100) + "%";
      }
      main.addEventListener("input", refreshFinish);
      finishBtn.addEventListener("click", function () {
        state.done.teach = true; save();
        showCertificate(main);
      });
      refreshFinish();

      var copyBtn = h("button", { class: "btn ghost", type: "button", text: t(T.copy) });
      copyBtn.addEventListener("click", function () {
        var text = cards.map(function (c) { return t(c.title) + ":\n" + (state.teach[c.id] || "") + "\n"; }).join("\n");
        var done = function () { copyBtn.textContent = t(T.copied); setTimeout(function () { copyBtn.textContent = t(T.copy); }, 1500); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text); done(); });
        else { fallbackCopy(text); done(); }
      });

      main.appendChild(h("div", { class: "card finish-row" }, [
        h("div", { class: "reward-actions" }, [
          finishBtn,
          h("button", { class: "btn ghost", type: "button", text: t(T.print), onclick: function () { window.print(); } }),
          copyBtn
        ]),
        finishHint
      ]));
    } else {
      var sc = speakCard(cards);
      sc.appendChild(cardNav);
      main.appendChild(sc);
    }

    app.appendChild(h("div", { class: "lesson teach-page", style: "--accent:#22A55B" }, [top, main]));
    window.scrollTo(0, 0);
  }

  function teachCard(c, idx) {
    var T = C.teachBack;
    var lesson = C.lessons[idx];
    var area = h("textarea", {
      rows: "4",
      placeholder: t(T.placeholder),
      "aria-label": t(c.title)
    });
    area.value = state.teach[c.id] || "";
    area.addEventListener("input", function () { state.teach[c.id] = area.value; save(); });

    var result = h("div", { class: "check-result", "aria-live": "polite" });
    var checkBtn = h("button", { class: "btn small", type: "button", text: "🔍 " + t(T.check) });
    checkBtn.addEventListener("click", function () {
      stats().checks[c.id] = (stats().checks[c.id] || 0) + 1;
      save();
      showCheck(c, area.value, result);
    });

    return h("section", { class: "card teach-card", style: "--accent:" + lesson.color }, [
      h("div", { class: "teach-head" }, [
        h("span", { class: "teach-sticker", "aria-hidden": "true", text: lesson.sticker }),
        h("h3", { text: (idx + 1) + ". " + t(c.title) })
      ]),
      h("div", { class: "starters" }, [
        h("div", { class: "starters-label", text: t(T.starters) })
      ].concat(c.starters.map(function (s) {
        return h("button", {
          class: "starter", type: "button", text: t(s),
          onclick: function () {
            var add = t(s).replace(/…$/, "").replace(/\s+$/, "") + " ";
            area.value = (area.value && !/\s$/.test(area.value) ? area.value + " " : area.value) + add;
            state.teach[c.id] = area.value; save();
            area.focus();
            area.setSelectionRange(area.value.length, area.value.length);
            area.dispatchEvent(new Event("input", { bubbles: true }));
          }
        });
      }))),
      area,
      h("div", { class: "check-row" }, [checkBtn]),
      result
    ]);
  }

  function showCheck(c, text, result) {
    var T = C.teachBack;
    var low = (text || "").toLowerCase();
    result.innerHTML = "";
    if (low.trim().split(/\s+/).filter(Boolean).length < 6) {
      result.appendChild(h("p", { class: "kind", text: "💡 " + t(T.tooShort) }));
      return;
    }
    var found = [], missing = [];
    c.keys.forEach(function (k) {
      var hit = k.words.some(function (w) { return low.indexOf(w) !== -1; });
      (hit ? found : missing).push(t(k.label));
    });
    if (found.length) {
      result.appendChild(h("p", {}, [h("strong", { text: "✅ " + t(T.found) + " " }), found.join(", ")]));
    }
    if (missing.length) {
      result.appendChild(h("p", { class: "kind" }, [h("strong", { text: "💡 " + t(T.maybeAdd) + " " }), missing.join(", ")]));
    } else {
      result.appendChild(h("p", { class: "good", text: "🌟 " + t(T.allFound) }));
    }
  }

  function speakCard(cards) {
    var T = C.teachBack;
    var c = cards[teachIndex];
    var lesson = C.lessons[teachIndex];
    var mine = (state.teach[c.id] || "").trim();

    return h("section", { class: "card speak-card", style: "--accent:" + lesson.color }, [
      h("div", { class: "big-emoji", "aria-hidden": "true", text: lesson.sticker }),
      h("h2", { text: t(c.title) }),
      h("ul", { class: "speak-starters" }, c.starters.map(function (s) { return h("li", { text: t(s) }); })),
      h("div", { class: "speak-mine" }, [
        h("div", { class: "starters-label", text: t(T.yourWords) }),
        h("p", { text: mine || t(T.nothingYet) })
      ]),
      h("ul", { class: "speak-tips" }, T.speakTips.map(function (tip) { return h("li", { text: "💬 " + t(tip) }); }))
    ]);
  }

  function showCertificate(main) {
    var T = C.teachBack;
    var cert = h("div", { class: "card reward cert" }, [
      h("div", { class: "sticker pop new", "aria-hidden": "true", text: "🎓" }),
      state.name ? h("div", { class: "cert-name", text: state.name }) : null,
      h("h2", { text: t(T.certTitle) }),
      h("p", { class: "cert-stickers", "aria-hidden": "true", text: C.lessons.map(function (l) { return l.sticker; }).join(" ") + " 🎓" }),
      h("p", { class: "lead", text: t(T.certText) }),
      h("div", { class: "reward-actions" }, [h("a", { class: "btn primary big", href: "#/" }, ["🗺️ " + t(C.ui.backToMap)])])
    ]);
    main.appendChild(cert);
    cert.scrollIntoView({ behavior: "smooth", block: "center" });
    confetti();
  }

  function fallbackCopy(text) {
    var ta = h("textarea", { style: "position:fixed;left:-9999px" });
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    ta.remove();
  }

  render();
})();
