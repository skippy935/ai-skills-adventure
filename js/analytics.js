(function () {
  "use strict";

  var C = window.COURSE;
  var STORE = "aiSkillsAdventure.v1";
  var root = document.getElementById("report");
  var GRADED = ["choice", "place"];
  var ACTIVITY = ["choice", "place", "repeat", "skillmaker", "skilltest"];
  var HARD_TRIES = 2;
  var SKIM_MS = 5000;
  var LONG_LESSON_MS = 25 * 60 * 1000;
  var IDLE_DAYS = 5;

  // Follow-up questions for each teach-back key idea, in the same order as C.teachBack.cards[].keys.
  var FOLLOW_UPS = {
    t1: ["\"Is Claude a person? What is it then?\"", "\"What do we call the message you send to the AI?\"", "\"Why did 'Write something.' get a poem about the sea?\""],
    t2: ["\"What everyday thing is a skill like?\" (recipe card)", "\"What's actually written inside a skill?\"", "\"How does the AI know when to pick one up?\""],
    t3: ["\"With a skill, how often do you write the instructions?\"", "\"What would you have to do in every new chat without skills?\"", "\"Remember the babysitter: what was the fridge note for?\""],
    t4: ["\"Who made Superpowers?\"", "\"Does Superpowers give the AI jobs or habits?\"", "\"Name one habit, like what it does before building, or with a bug.\"", "\"Do you call its skills, or do they switch on by themselves?\""],
    t5: ["\"Who made gstack?\"", "\"gstack makes the AI act like a sports… what?\"", "\"Name one team member and say what it does.\"", "\"How do you call a team member?\""],
    t6: ["\"What do the two have in common?\"", "\"Which one is habits and which one is a team?\"", "\"Which one switches on by itself, and which one do you call?\""]
  };

  function en(v) { return v == null ? "" : typeof v === "string" ? v : v.en; }

  function h(tag, attrs, children) {
    var el = document.createElement(tag);
    for (var k in attrs || {}) {
      var v = attrs[k];
      if (v == null || v === false) continue;
      if (k === "class") el.className = v;
      else if (k === "text") el.textContent = v;
      else if (k.indexOf("on") === 0) el.addEventListener(k.slice(2), v);
      else if (k === "style") el.style.cssText = v;
      else el.setAttribute(k, v);
    }
    (children || []).forEach(function (c) {
      if (c == null || c === false) return;
      el.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return el;
  }

  function fmtTime(ms) {
    var m = Math.round(ms / 60000);
    if (ms < 60000) return Math.round(ms / 1000) + " s";
    if (m < 60) return m + " min";
    return Math.floor(m / 60) + " h " + (m % 60) + " min";
  }

  function fmtDate(ts) {
    return ts ? new Date(ts).toLocaleString(undefined, { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "never";
  }

  function pct(a, b) { return b ? Math.round((a / b) * 100) : 0; }

  // ---------------------------------------------------------------- loading data

  function decode(code) {
    var b64 = code.replace(/-/g, "+").replace(/_/g, "/");
    while (b64.length % 4) b64 += "=";
    var bin = atob(b64);
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return JSON.parse(new TextDecoder().decode(bytes));
  }

  function codeFrom(text) {
    var m = String(text).match(/#r=([A-Za-z0-9_-]+)/);
    return m ? m[1] : String(text).trim();
  }

  function load() {
    var m = location.hash.match(/r=([A-Za-z0-9_-]+)/);
    if (m) {
      try { return { data: decode(m[1]), source: "link" }; } catch (e) { return { error: true }; }
    }
    try {
      var local = JSON.parse(localStorage.getItem(STORE) || "null");
      if (local && (local.stats || Object.keys(local.done || {}).length)) return { data: local, source: "device" };
    } catch (e) {}
    return { data: null };
  }

  // ---------------------------------------------------------------- analysis

  function teachCoverage(card, text) {
    var low = (text || "").toLowerCase();
    var found = [], missing = [];
    card.keys.forEach(function (k, i) {
      (k.words.some(function (w) { return low.indexOf(w) !== -1; }) ? found : missing).push(i);
    });
    var words = low.trim() ? low.trim().split(/\s+/).length : 0;
    return { found: found, missing: missing, words: words };
  }

  function mistakeLabel(screen, id) {
    if (id === "nomatch") return "a request that didn't match her \"use me when\" line";
    if (screen.type === "choice") {
      if (screen.options === "SKILLBOX") return "the \"" + en(C.skillBox[id].name) + "\" card";
      return "\"" + en(screen.options[id].text).replace(/^"|"$/g, "") + "\"";
    }
    if (screen.type === "place") {
      var parts = String(id).split(">");
      var chip = screen.chips[+parts[0]];
      var target = screen.targets.filter(function (tg) { return tg.id === parts[1]; })[0];
      return chip && target ? "putting \"" + en(chip.text) + "\" under " + en(target.label) : String(id);
    }
    return String(id);
  }

  function screenLabel(screen) {
    return en(screen.question) || en(screen.request) || en(screen.title);
  }

  function analyse(d) {
    var stats = d.stats || { screens: {}, lessons: {}, read: {}, checks: {}, days: [] };
    var S = stats.screens || {};
    var lessons = C.lessons.map(function (lesson, li) {
      var r = { lesson: lesson, li: li, time: 0, graded: 0, firstTry: 0, mistakes: 0, visited: 0, infoMs: 0, infoVisits: 0, hard: [], placeMistakes: 0 };
      lesson.screens.forEach(function (screen, si) {
        var st = S[lesson.id + ":" + si];
        if (!st) return;
        r.visited++;
        r.time += st.t || 0;
        if (screen.type === "info" || screen.type === "roles" || screen.type === "compare") {
          r.infoMs += st.t || 0;
          r.infoVisits += st.v || 0;
        }
        if (GRADED.indexOf(screen.type) !== -1 && st.wb != null) {
          r.graded++;
          if (st.wb === 0) r.firstTry++;
          r.mistakes += st.wb;
          if (screen.type === "place") r.placeMistakes += st.wb;
        }
        var tries = st.wb != null ? st.wb : st.w;
        if (ACTIVITY.indexOf(screen.type) !== -1 && tries >= HARD_TRIES) {
          var counts = {};
          (st.m || []).forEach(function (id) { counts[id] = (counts[id] || 0) + 1; });
          var top = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; }).slice(0, 2);
          r.hard.push({ si: si, screen: screen, tries: tries, solved: st.wb != null, wrong: top.map(function (id) { return mistakeLabel(screen, isNaN(+id) || screen.type === "place" ? id : +id); }) });
        }
      });
      r.status = d.done && d.done[lesson.id] ? "done" : r.visited ? "in progress" : "not started";
      r.accuracy = r.graded ? pct(r.firstTry, r.graded) : null;
      r.avgInfo = r.infoVisits ? r.infoMs / r.infoVisits : null;
      return r;
    });

    var teach = C.teachBack.cards.map(function (card, i) {
      var text = (d.teach || {})[card.id] || "";
      var cov = teachCoverage(card, text);
      return { card: card, i: i, text: text, cov: cov, checks: (stats.checks || {})[card.id] || 0 };
    });

    var totals = lessons.reduce(function (a, r) {
      a.time += r.time; a.graded += r.graded; a.firstTry += r.firstTry; a.mistakes += r.mistakes;
      return a;
    }, { time: ((S.teach || {}).t || 0), graded: 0, firstTry: 0, mistakes: 0 });

    var reads = 0;
    for (var k in stats.read || {}) reads += stats.read[k];

    return {
      d: d, stats: stats, lessons: lessons, teach: teach, totals: totals, reads: reads,
      lessonsDone: lessons.filter(function (r) { return r.status === "done"; }).length,
      teachDone: !!(d.done && d.done.teach),
      teachStarted: teach.some(function (x) { return x.text.trim(); })
    };
  }

  // ---------------------------------------------------------------- suggestions

  function suggest(A) {
    var out = [];
    var mainLessons = A.lessons.filter(function (r) { return !r.lesson.bonus; });
    var started = A.lessons.some(function (r) { return r.visited; });
    var now = Date.now();

    function add(priority, title, noticed, todo, why, link) {
      out.push({ priority: priority, title: title, noticed: noticed, todo: todo, why: why, link: link });
    }

    if (!started) {
      add(1, "Start Lesson 1 together",
        "She hasn't opened a lesson yet.",
        "Sit next to her for the first 10–15 minutes of Lesson 1, then let her carry on alone. Keep the first session short.",
        "A good first session builds motivation. Short sessions spread over several days are remembered better than one long one.");
      return out;
    }

    if (A.stats.last && !A.teachDone) {
      var idle = Math.floor((now - A.stats.last) / 86400000);
      if (idle >= IDLE_DAYS) {
        add(1, "Pick it back up with a quick review",
          "Her last activity was " + idle + " days ago, and she hasn't finished yet.",
          "Before the next new lesson, spend 5 minutes asking her to explain the last lesson she finished, from memory. Then continue.",
          "Recalling something after a break (instead of rereading it) is one of the strongest ways to make it stick, and it stops the earlier lessons from fading.");
      }
    }

    A.lessons.forEach(function (r) {
      var hardest = r.hard.slice().sort(function (a, b) { return b.tries - a.tries; })[0];
      if (hardest) {
        var hd = hardest;
        var wrong = hd.wrong.length ? " Most common wrong pick: " + hd.wrong.join(", and ") + "." : "";
        add(1, "Clear up a mix-up in " + lessonName(r),
          "She made " + hd.tries + " wrong tries on \"" + screenLabel(hd.screen) + "\"" + (hd.solved ? " before solving it." : " and hasn't solved it yet.") + wrong,
          "Open the screen together. Point at her wrong pick and ask: \"Why doesn't that fit?\" Let her explain, then ask why the right answer does fit. Then let her redo the screen.",
          "Talking through why a wrong answer is wrong fixes the underlying mix-up. Otherwise she may only remember which button to press.",
          "index.html#/lesson/" + r.li + "/" + hd.si);
      }
    });

    mainLessons.forEach(function (r) {
      if (r.graded >= 3 && r.accuracy < 60) {
        add(2, "Repeat " + lessonName(r) + " in a few days",
          "She got " + r.firstTry + " of " + r.graded + " activities right on the first try (" + r.accuracy + "%).",
          "In 2–3 days, let her do the lesson again (her progress stays, she can just open it from the map). Only the activities matter; she can skip quickly through the reading screens.",
          "Coming back after a gap and answering again (spaced practice) works better than repeating straight away. The gap is what makes it stick.",
          "index.html#/lesson/" + r.li + "/0");
      }
      if (r.avgInfo != null && r.infoVisits >= 4 && r.avgInfo < SKIM_MS && (r.accuracy == null || r.accuracy < 80)) {
        add(2, "She may be clicking through the reading in " + lessonName(r),
          "She spent only about " + Math.max(1, Math.round(r.avgInfo / 1000)) + " s on each reading screen, and made mistakes in the activities afterwards.",
          "Suggest the 🔊 Read aloud button, or read the screens together. After each one, ask \"What was that screen about?\"",
          "If the reading is skimmed, the quiz becomes guessing. Hearing it, or saying it back in one sentence, makes her process each idea.");
      }
      if (r.time > LONG_LESSON_MS) {
        add(3, "Split long sessions",
          lessonName(r) + " took " + fmtTime(r.time) + " of active time.",
          "Agree on one lesson per session (about 10–15 minutes) and stop at a sticker.",
          "Attention drops in long sessions. Several short sessions on different days lead to better memory than one long one.");
      }
    });

    var l6 = A.lessons[5];
    if (l6 && l6.placeMistakes >= 3) {
      add(2, "Compare Superpowers and gstack on paper",
        "She made " + l6.placeMistakes + " mistakes sorting sentences into Superpowers / Both / gstack.",
        "Draw two columns together: Superpowers and gstack. Fill in two rows: \"habits or team?\" and \"switches on by itself or you call it?\". Then let her redo the sort.",
        "Putting two similar things side by side and naming the exact differences helps tell them apart. Mixing them up is normal until the differences are explicit.",
        "index.html#/lesson/5/4");
    }

    var bonus = A.lessons.filter(function (r) { return r.lesson.bonus; })[0];
    if (bonus) {
      var testIdx = bonus.lesson.screens.map(function (s) { return s.type; }).indexOf("skilltest");
      var st = (A.stats.screens || {})["bonus:" + testIdx];
      if (st && st.w >= 3) {
        add(3, "Help her sharpen her \"use me when\" line",
          "Her own skill didn't get picked " + st.w + " times when she tested it.",
          "Look at her card together and ask: \"What words would someone use when they need this?\" Put those words in the \"use me when\" line.",
          "This is exactly how real AI skills get chosen. The description decides when the skill is used, so this teaches the core idea by doing.",
          "index.html#/lesson/" + bonus.li + "/" + bonus.lesson.screens.map(function (s) { return s.type; }).indexOf("skillmaker"));
      }
    }

    if (A.lessonsDone >= mainLessons.length && !A.teachStarted) {
      add(1, "Do \"Teach it back\" out loud, with you as the audience",
        "She finished the lessons but hasn't started \"Teach it back\".",
        "Open \"Teach it back\" in \"Practise out loud\" mode and let her explain each card to you. Ask one \"why?\" per card. Then she can write it down.",
        "Explaining to someone else is your real goal, and it's also one of the best ways to learn. It forces her to organise the ideas in her own words.",
        "index.html#/teach");
    }

    A.teach.forEach(function (x) {
      if (!x.text.trim()) return;
      if (x.cov.words < 15) {
        add(2, "Get a fuller answer for \"" + en(x.card.title) + "\"",
          "Her written explanation has only " + x.cov.words + " words.",
          "Ask her to say it out loud to you first, using the comparison from the lesson, then write down what she said.",
          "Speaking is easier than writing at 12. Saying it first gets the ideas out, and writing it afterwards locks them in.");
      } else if (x.cov.missing.length) {
        var labels = x.cov.missing.map(function (i) { return en(x.card.keys[i].label); });
        var qs = x.cov.missing.map(function (i) { return FOLLOW_UPS[x.card.id][i]; }).filter(Boolean);
        add(x.cov.missing.length >= 2 ? 2 : 3, "Fill a gap in \"" + en(x.card.title) + "\"",
          "Her explanation doesn't mention: " + labels.join(", ") + ".",
          "Don't tell her. Ask " + qs.slice(0, 2).join(" or ") + " and let her add it in her own words.",
          "Finding the missing piece herself, with a nudge, sticks far better than being told the answer.");
      }
    });

    var allGood = A.teachDone && A.lessonsDone >= mainLessons.length &&
      (A.totals.graded ? pct(A.totals.firstTry, A.totals.graded) : 0) >= 80 &&
      out.filter(function (s) { return s.priority <= 2; }).length === 0;
    if (allGood) {
      add(3, "Stretch: teach it to someone new",
        "She finished everything with a high first-try score and covered the key ideas.",
        "Ask her to explain AI skills to a friend or a grandparent without the site. Or let her write a second skill card for a real need, like homework planning.",
        "Using an idea in a new situation (a new listener, a new problem) is the best proof she really understands it, and it deepens the understanding further.");
    }

    return out.sort(function (a, b) { return a.priority - b.priority; });
  }

  function lessonName(r) {
    return (r.lesson.bonus ? "the bonus lesson" : "Lesson " + (r.li + 1)) + " (" + en(r.lesson.title) + ")";
  }

  // ---------------------------------------------------------------- rendering

  function render() {
    root.innerHTML = "";
    var loaded = load();
    var wrap = h("div", { class: "report" });
    root.appendChild(wrap);

    wrap.appendChild(h("header", { class: "report-head" }, [
      h("a", { class: "btn small ghost", href: "index.html" }, ["← Back to the lessons"]),
      h("h1", { text: "📊 Learning report" + (loaded.data && loaded.data.name ? ": " + loaded.data.name : "") }),
      h("p", { class: "subtitle", text: "How she's doing in AI Skills Adventure, and what could help her learn." })
    ]));

    if (loaded.error) wrap.appendChild(h("div", { class: "card notice", text: "That report link looks broken. Ask her to send it again." }));

    if (!loaded.data) {
      wrap.appendChild(h("div", { class: "card" }, [
        h("h2", { text: "No learning data here yet" }),
        h("p", { class: "lead", text: "Her progress is stored only in her own browser. Two ways to see it:" }),
        h("ul", { class: "icon-list" }, [
          h("li", {}, ["📱 ", "Open this page on her device (the link \"For grown-ups: progress report\" at the bottom of the lesson map)."]),
          h("li", {}, ["📤 ", "Or ask her to tap \"Send my progress\" at the bottom of the map and send you the link."])
        ])
      ]));
      wrap.appendChild(pasteBox());
      return;
    }

    var A = analyse(loaded.data);
    var sourceText = loaded.source === "link"
      ? "From a report link she sent on " + fmtDate(loaded.data.at) + "."
      : "From this device.";
    wrap.appendChild(h("p", { class: "hint source", text: "ℹ️ " + sourceText + " Last activity: " + fmtDate(A.stats.last) + ". Nothing is uploaded anywhere." }));

    var acc = A.totals.graded ? pct(A.totals.firstTry, A.totals.graded) : null;
    wrap.appendChild(h("div", { class: "kpis" }, [
      kpi("📚", A.lessonsDone + " / " + C.lessons.length, "lessons finished"),
      kpi("🎯", acc == null ? "–" : acc + "%", "right on the first try"),
      kpi("⏱️", fmtTime(A.totals.time), "active learning time"),
      kpi("📅", String((A.stats.days || []).length), "days she practised"),
      kpi("🎓", A.teachDone ? "done" : A.teach.filter(function (x) { return x.text.trim(); }).length + " / 6", "teach-back cards")
    ]));

    var sugg = suggest(A);
    var sWrap = h("section", { class: "card" }, [h("h2", { text: "💡 Suggested adjustments" })]);
    if (!sugg.length) sWrap.appendChild(h("p", { class: "lead", text: "Nothing to change right now. She's on track. Check back after her next session." }));
    sugg.forEach(function (s) { sWrap.appendChild(suggestionCard(s)); });
    wrap.appendChild(sWrap);

    wrap.appendChild(lessonTable(A));
    wrap.appendChild(hardList(A));
    wrap.appendChild(teachSection(A));
    if (loaded.data.mySkill && loaded.data.mySkill.name) wrap.appendChild(skillSection(loaded.data.mySkill));
    wrap.appendChild(pasteBox());
  }

  function kpi(icon, value, label) {
    return h("div", { class: "kpi" }, [
      h("div", { class: "kpi-value", text: icon + " " + value }),
      h("div", { class: "kpi-label", text: label })
    ]);
  }

  var PRIORITY = { 1: ["Do first", "p1"], 2: ["Worth doing", "p2"], 3: ["Nice to have", "p3"] };

  function suggestionCard(s) {
    return h("article", { class: "suggestion " + PRIORITY[s.priority][1] }, [
      h("div", { class: "s-head" }, [
        h("span", { class: "s-badge", text: PRIORITY[s.priority][0] }),
        h("h3", { text: s.title })
      ]),
      h("p", {}, [h("strong", { text: "What I noticed: " }), s.noticed]),
      h("p", {}, [h("strong", { text: "What to do: " }), s.todo]),
      h("p", { class: "s-why" }, [h("strong", { text: "Why it should help: " }), s.why]),
      s.link ? h("a", { class: "btn small ghost", href: s.link }, ["Open this in the lessons →"]) : null
    ]);
  }

  function lessonTable(A) {
    var rows = A.lessons.map(function (r) {
      return h("tr", {}, [
        h("td", {}, [r.lesson.sticker + " " + en(r.lesson.title)]),
        h("td", {}, [h("span", { class: "status " + r.status.replace(" ", "-"), text: r.status })]),
        h("td", { text: r.time ? fmtTime(r.time) : "–" }),
        h("td", {}, [r.accuracy == null ? "–" : h("div", { class: "mini" }, [
          h("div", { class: "progress" }, [h("div", { class: "progress-fill", style: "width:" + r.accuracy + "%;background:" + barColor(r.accuracy) })]),
          h("span", { text: r.firstTry + "/" + r.graded })
        ])]),
        h("td", { text: String(r.mistakes) }),
        h("td", { text: String((A.stats.read || {})[r.lesson.id] || 0) })
      ]);
    });
    return h("section", { class: "card" }, [
      h("h2", { text: "📚 Lesson by lesson" }),
      h("div", { class: "table-wrap" }, [h("table", { class: "report-table" }, [
        h("thead", {}, [h("tr", {}, ["Lesson", "Status", "Time", "Right first try", "Mistakes", "🔊 Read aloud"].map(function (x) { return h("th", { text: x }); }))]),
        h("tbody", {}, rows)
      ])]),
      h("p", { class: "hint", text: "\"Right first try\" counts quizzes and drag-and-drop activities she solved without a wrong answer. \"Mistakes\" are wrong answers before she found the right one." })
    ]);
  }

  function barColor(p) { return p >= 80 ? "#22A55B" : p >= 60 ? "#F5A300" : "#E8590C"; }

  function hardList(A) {
    var items = [];
    A.lessons.forEach(function (r) { r.hard.forEach(function (hd) { items.push({ r: r, hd: hd }); }); });
    items.sort(function (a, b) { return b.hd.tries - a.hd.tries; });
    var sec = h("section", { class: "card" }, [h("h2", { text: "🧩 Trickiest moments" })]);
    if (!items.length) {
      sec.appendChild(h("p", { class: "lead", text: "No activity needed more than one wrong try. 🎉" }));
      return sec;
    }
    sec.appendChild(h("ul", { class: "hard-list" }, items.slice(0, 8).map(function (x) {
      return h("li", {}, [
        h("div", { class: "hard-q", text: lessonName(x.r) + ": \"" + screenLabel(x.hd.screen) + "\"" }),
        h("div", { class: "hint", text: x.hd.tries + " wrong tries" + (x.hd.solved ? ", then solved" : ", not solved yet") + (x.hd.wrong.length ? ". Picked: " + x.hd.wrong.join("; ") : "") })
      ]);
    })));
    return sec;
  }

  function teachSection(A) {
    var sec = h("section", { class: "card" }, [h("h2", { text: "🎓 Her own explanations (Teach it back)" })]);
    A.teach.forEach(function (x) {
      var lesson = C.lessons[x.i];
      var keys = x.card.keys.map(function (k, i) {
        var ok = x.cov.found.indexOf(i) !== -1;
        return h("span", { class: "key " + (ok ? "ok" : "miss"), text: (ok ? "✓ " : "○ ") + en(k.label) });
      });
      sec.appendChild(h("div", { class: "teach-row", style: "--accent:" + lesson.color }, [
        h("h3", { text: lesson.sticker + " " + en(x.card.title) }),
        x.text.trim()
          ? h("blockquote", { text: x.text })
          : h("p", { class: "hint", text: "Not written yet." }),
        x.text.trim() ? h("div", { class: "keys" }, keys) : null
      ]));
    });
    return sec;
  }

  function skillSection(s) {
    return h("section", { class: "card" }, [
      h("h2", { text: "🛠️ The skill she made" }),
      h("div", { class: "my-card" }, [
        h("div", { class: "my-card-name", text: "📛 " + s.name }),
        h("div", { class: "my-card-when", text: "🔔 Use me when… " + (s.when || "") }),
        h("ol", { class: "my-card-steps" }, (s.steps || []).filter(function (x) { return x && x.trim(); }).map(function (x) { return h("li", { text: x }); }))
      ])
    ]);
  }

  function pasteBox() {
    var input = h("input", { type: "text", class: "text-input", placeholder: "Paste the link she sent you", "aria-label": "Report link" });
    var form = h("form", { class: "test-row" }, [input, h("button", { class: "btn primary", type: "submit", text: "Show report" })]);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var code = codeFrom(input.value);
      if (code) location.hash = "r=" + code;
    });
    return h("section", { class: "card" }, [h("h2", { text: "📥 Load a report she sent" }), form]);
  }

  window.addEventListener("hashchange", render);
  render();
})();
