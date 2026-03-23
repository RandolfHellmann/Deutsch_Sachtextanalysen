function Home(p) {
  var cards = [
    { id: "typen", icon: "📊", title: "Argumenttypen erkennen", desc: "Lerne die 6 Argumenttypen zu unterscheiden. Mit Übersicht und Quiz (bis 100 Fragen).", grad: "linear-gradient(135deg, #E8590C, #D6336C)" },
    { id: "gewichten", icon: "⚖️", title: "Argumente gewichten", desc: "Trainiere, die Stärke von Argumenten einzuschätzen und sie nach Überzeugungskraft zu sortieren.", grad: "linear-gradient(135deg, #7048E8, #1098AD)" }
  ];
  return e("div", { style: { padding: "20px 0" } },
    e("div", { style: { textAlign: "center", marginBottom: 36 } },
      e("div", { style: { fontSize: 40, marginBottom: 12 } }, "📝"),
      e("div", { style: { fontFamily: "Georgia,serif", fontSize: 28, fontWeight: 700, color: "#1a1a2e", marginBottom: 8 } }, "Klausur-Trainer"),
      e("div", { style: { fontSize: 14, color: "#888" } }, "Sachtextanalyse — Deutsch")),
    e("div", { style: { display: "flex", flexDirection: "column", gap: 16 } },
      cards.map(function (c) {
        return e("div", {
          key: c.id, onClick: function () { p.go(c.id) },
          style: { cursor: "pointer", borderRadius: 16, overflow: "hidden", border: "1px solid #e0e0e0", background: "#fff" }
        },
          e("div", { style: { background: c.grad, padding: "20px 22px", color: "#fff" } },
            e("div", { style: { display: "flex", alignItems: "center", gap: 12 } },
              e("span", { style: { fontSize: 30 } }, c.icon),
              e("div", { style: { fontWeight: 700, fontSize: 18 } }, c.title))),
          e("div", { style: { padding: "14px 22px" } },
            e("div", { style: { fontSize: 13, color: "#555", lineHeight: 1.5 } }, c.desc),
            e("div", { style: { fontSize: 13, color: "#E8590C", fontWeight: 600, marginTop: 8 } }, "Starten →")))
      })))
}

function TCard(p) {
  var ty = p.type, fl = p.flipped;
  return e("div", {
    onClick: p.onFlip,
    style: {
      cursor: "pointer",
      background: fl ? "linear-gradient(135deg," + ty.color + "18," + ty.color + "08)" : "linear-gradient(135deg," + ty.color + "10,transparent)",
      border: "2px solid " + (fl ? ty.color : ty.color + "40"),
      borderRadius: 14, padding: "16px 18px", transition: "all .3s"
    }
  },
    e("div", { style: { display: "flex", alignItems: "center", gap: 10, marginBottom: fl ? 12 : 0 } },
      e("span", { style: { fontSize: 24 } }, ty.icon),
      e("div", null,
        e("div", { style: { fontWeight: 700, fontSize: 16, color: ty.color } }, ty.name),
        e("div", { style: { fontSize: 10, color: ty.color + "99", fontFamily: "monospace", letterSpacing: 1 } }, ty.short))),
    fl ? e("div", null,
      e("p", { style: { fontSize: 13, lineHeight: 1.6, color: "#2d2d2d", margin: "0 0 10px" } }, ty.def),
      e("div", {
        style: { background: ty.color + "12", borderLeft: "3px solid " + ty.color, padding: "8px 12px", borderRadius: "0 8px 8px 0", marginBottom: 8 }
      },
        e("div", { style: { fontSize: 9, textTransform: "uppercase", letterSpacing: 1.5, color: ty.color, marginBottom: 3, fontWeight: 600 } }, "Beispiel"),
        e("p", { style: { fontSize: 12, fontStyle: "italic", color: "#444", margin: 0, lineHeight: 1.5 } }, ty.bsp)),
      e("div", { style: { fontSize: 11, color: "#666" } },
        e("strong", { style: { color: ty.color } }, "Signalwörter: "), ty.sig))
      : e("div", { style: { fontSize: 10, color: "#999", marginTop: 4, marginLeft: 34 } }, "Antippen zum Aufklappen"))
}

function TQuiz(p) {
  var cnt = p.count || 30, init = function () { return sh(AQ).slice(0, cnt) };
  var _q = us(init), qs = _q[0], sQs = _q[1];
  var _c = us(0), cur = _c[0], sC = _c[1];
  var _s = us(null), sel = _s[0], sS = _s[1];
  var _r = us(false), show = _r[0], sR = _r[1];
  var _h = us([]), hist = _h[0], sH = _h[1];
  var _d = us(false), done = _d[0], sD = _d[1];

  var score = hist.filter(function (h) { return h.ok }).length;
  if (!qs.length) return null;
  var q = qs[cur], tot = qs.length, ok = sel === q.a;

  function pick(i) {
    if (show) return;
    sS(i); sR(true);
    sH(function (p) { return p.concat([{ a: q.a, s: i, ok: i === q.a }]) });
  }

  function next() {
    if (cur + 1 >= tot) sD(true);
    else { sC(function (c) { return c + 1 }); sS(null); sR(false) }
  }

  function restart() {
    sQs(init()); sC(0); sS(null); sR(false); sH([]); sD(false);
  }

  if (done) {
    var c2 = hist.filter(function (h) { return h.ok }).length, pct = Math.round(c2 / tot * 100);
    var ts = TYPES.map(function (t, i) {
      var r = hist.filter(function (h) { return h.a === i }), ri = r.filter(function (h) { return h.ok }).length;
      return { type: t, tot: r.length, ok: ri, pct: r.length ? Math.round(ri / r.length * 100) : -1 }
    });
    ts.sort(function (a, b) { return a.pct - b.pct });
    var weak = ts.filter(function (s) { return s.pct >= 0 && s.pct < 100 });
    var perf = ts.filter(function (s) { return s.pct === 100 });
    var emo = pct === 100 ? "🏆" : pct >= 80 ? "💪" : pct >= 60 ? "📚" : "🔄";

    return e("div", null,
      e("div", { style: { textAlign: "center", marginBottom: 24 } },
        e("div", { style: { fontSize: 48, marginBottom: 8 } }, emo),
        e("div", { style: { fontSize: 28, fontWeight: 700, color: "#1a1a2e", fontFamily: "Georgia,serif" } }, c2 + "/" + tot),
        e("div", { style: { fontSize: 14, color: "#888", marginTop: 4 } }, pct + "% richtig")),
      e("div", { style: { display: "flex", flexDirection: "column", gap: 6, marginBottom: 16 } },
        ts.map(function (s, i) {
          if (s.pct < 0) return null;
          var bc = s.pct === 100 ? "#37B24D" : s.pct >= 60 ? "#F59F00" : "#E8590C";
          return e("div", { key: i, style: { background: "#fafafa", borderRadius: 10, padding: "10px 12px", border: "1px solid #eee" } },
            e("div", { style: { display: "flex", justifyContent: "space-between", marginBottom: 4 } },
              e("span", { style: { fontSize: 12, fontWeight: 600 } }, s.type.icon + " " + s.type.name),
              e("span", { style: { fontSize: 11, fontWeight: 700, color: bc, fontFamily: "monospace" } }, s.ok + "/" + s.tot)),
            e("div", { style: { width: "100%", height: 5, background: "#eee", borderRadius: 3, overflow: "hidden" } },
              e("div", { style: { width: s.pct + "%", height: "100%", background: bc, borderRadius: 3, minWidth: 4 } })))
        })),
      weak.length > 0 && e("div", { style: { background: "#FFF4E6", border: "1px solid #F59F0040", borderRadius: 10, padding: "12px 14px", marginBottom: 12 } },
        e("div", { style: { fontSize: 12, fontWeight: 700, color: "#E8590C", marginBottom: 4 } }, "Nochmal anschauen:"),
        weak.slice(0, 3).map(function (w, i) {
          return e("div", { key: i, style: { fontSize: 11, color: "#555", marginBottom: 4 } },
            w.type.icon + " ", e("strong", null, w.type.name), " (" + w.pct + "%) — " + w.type.sig)
        })),
      perf.length > 0 && e("div", { style: { background: "#EBFBEE", border: "1px solid #37B24D40", borderRadius: 10, padding: "12px 14px", marginBottom: 12 } },
        e("div", { style: { fontSize: 12, fontWeight: 700, color: "#37B24D" } },
          "Sitzen gut: " + perf.map(function (p) { return p.type.icon + " " + p.type.name }).join(", "))),
      e("div", { style: { display: "flex", gap: 10 } },
        e("button", { onClick: restart, style: { flex: 1, padding: "12px", borderRadius: 10, border: "none", background: "linear-gradient(135deg,#E8590C,#D6336C)", color: "#fff", fontWeight: 600, fontSize: 13, cursor: "pointer" } }, "Nochmal"),
        e("button", { onClick: p.onBack, style: { flex: 1, padding: "12px", borderRadius: 10, border: "2px solid #ddd", background: "transparent", color: "#666", fontWeight: 600, fontSize: 13, cursor: "pointer" } }, "Zurück")))
  }

  var df = show && !ok && sel !== null ? (DIFF[q.a + "-" + sel] || "") : "";

  return e("div", null,
    e("div", { style: { display: "flex", justifyContent: "space-between", marginBottom: 12 } },
      e("span", { style: { fontSize: 11, color: "#888", fontFamily: "monospace" } }, cur + 1 + "/" + tot),
      e("span", { style: { fontSize: 11, color: "#37B24D", fontWeight: 600 } }, score + " richtig")),
    e("div", { style: { width: "100%", height: 4, background: "#f0f0f0", borderRadius: 2, marginBottom: 18, overflow: "hidden" } },
      e("div", { style: { width: ((cur + (show ? 1 : 0)) / tot) * 100 + "%", height: "100%", background: "linear-gradient(90deg,#E8590C,#D6336C)", borderRadius: 2, transition: "width .4s" } })),
    e("div", { style: { background: "#fafafa", borderRadius: 12, padding: "18px 20px", border: "1px solid #eee", marginBottom: 14 } },
      e("div", { style: { fontSize: 9, textTransform: "uppercase", letterSpacing: 1.5, color: "#aaa", marginBottom: 8, fontWeight: 600 } }, "Welcher Argumenttyp?"),
      e("p", { style: { fontSize: 14, lineHeight: 1.6, color: "#2d2d2d", margin: 0, fontStyle: "italic" } }, q.t)),
    e("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 14 } },
      TYPES.map(function (t, i) {
        var bg = "white", bc = "#e0e0e0", tc = "#333";
        if (show) {
          if (i === q.a) { bg = "#37B24D18"; bc = "#37B24D"; tc = "#37B24D" }
          else if (i === sel && !ok) { bg = "#E8590C18"; bc = "#E8590C"; tc = "#E8590C" }
          else { bg = "#f8f8f8"; bc = "#eee"; tc = "#bbb" }
        }
        return e("button", {
          key: i, onClick: function () { pick(i) },
          style: { padding: "12px 10px", borderRadius: 10, border: "2px solid " + bc, background: bg, cursor: show ? "default" : "pointer", display: "flex", alignItems: "center", gap: 6, textAlign: "left", transition: "all .2s" }
        },
          e("span", { style: { fontSize: 16 } }, t.icon),
          e("span", { style: { fontSize: 12, fontWeight: 600, color: tc } }, t.name))
      })),
    show && e("div", {
      style: { background: ok ? "#37B24D12" : "#E8590C12", border: "1px solid " + (ok ? "#37B24D40" : "#E8590C40"), borderRadius: 10, padding: "12px 14px", marginBottom: 12 }
    },
      ok ? e("div", null,
        e("div", { style: { fontSize: 12, fontWeight: 700, color: "#37B24D", marginBottom: 4 } }, "Richtig! ✓"),
        e("div", { style: { fontSize: 11, color: "#555", lineHeight: 1.4 } }, q.x))
        : e("div", null,
          e("div", { style: { fontSize: 12, fontWeight: 700, color: "#E8590C", marginBottom: 6 } }, "Kein " + TYPES[sel].name + "!"),
          df && e("div", { style: { fontSize: 11, color: "#E8590C", lineHeight: 1.4, marginBottom: 8, padding: "8px 10px", background: "#E8590C08", borderRadius: 6, borderLeft: "3px solid #E8590C40" } }, df),
          e("div", { style: { fontSize: 12, fontWeight: 700, color: "#37B24D", marginBottom: 3 } }, "Richtig: " + TYPES[q.a].icon + " " + TYPES[q.a].name),
          e("div", { style: { fontSize: 11, color: "#555", lineHeight: 1.4 } }, q.x))),
    show && e("button", {
      onClick: next,
      style: { width: "100%", padding: "12px", borderRadius: 10, border: "none", background: "linear-gradient(135deg,#1a1a2e,#2d2d44)", color: "#fff", fontWeight: 600, fontSize: 13, cursor: "pointer" }
    }, cur + 1 >= tot ? "Auswertung" : "Weiter →"))
}

function TypenSec(p) {
  var _v = us("overview"), vw = _v[0], sV = _v[1];
  var _f = us({}), fl = _f[0], sF = _f[1];
  var _k = us(0), qk = _k[0], sK = _k[1];
  var _m = us(30), qm = _m[0], sM = _m[1];

  function startQ(n) { sM(n); sK(function (k) { return k + 1 }); sV("quiz") }

  return e("div", null,
    e("div", { style: { display: "flex", gap: 8, marginBottom: 18, justifyContent: "center" } },
      e("button", {
        onClick: function () { sV("overview") },
        style: { padding: "8px 18px", borderRadius: 10, border: vw === "overview" ? "2px solid #1a1a2e" : "2px solid #e0e0e0", background: vw === "overview" ? "#1a1a2e" : "transparent", color: vw === "overview" ? "#fff" : "#666", fontWeight: 600, fontSize: 12, cursor: "pointer" }
      }, "📖 Übersicht"),
      e("button", {
        onClick: function () { startQ(qm) },
        style: { padding: "8px 18px", borderRadius: 10, border: vw === "quiz" ? "2px solid #1a1a2e" : "2px solid #e0e0e0", background: vw === "quiz" ? "#1a1a2e" : "transparent", color: vw === "quiz" ? "#fff" : "#666", fontWeight: 600, fontSize: 12, cursor: "pointer" }
      }, "🧠 Quiz")),
    vw === "overview" && e("div", { style: { display: "flex", flexDirection: "column", gap: 10 } },
      TYPES.map(function (t, i) {
        return e(TCard, {
          key: i, type: t, flipped: !!fl[i],
          onFlip: function () { sF(function (f) { var n = {}; for (var k in f) n[k] = f[k]; n[i] = !f[i]; return n }) }
        })
      }),
      e("div", { style: { textAlign: "center", marginTop: 10, padding: 14, background: "#f8f8fa", borderRadius: 12 } },
        e("div", { style: { fontSize: 11, color: "#888", marginBottom: 8 } }, "Bereit?"),
        e("div", { style: { display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" } },
          e("button", { onClick: function () { startQ(12) }, style: { padding: "8px 14px", borderRadius: 8, border: "none", background: "linear-gradient(135deg,#37B24D,#1098AD)", color: "#fff", fontWeight: 600, fontSize: 11, cursor: "pointer" } }, "Kurz (12)"),
          e("button", { onClick: function () { startQ(30) }, style: { padding: "8px 14px", borderRadius: 8, border: "none", background: "linear-gradient(135deg,#7048E8,#1098AD)", color: "#fff", fontWeight: 600, fontSize: 11, cursor: "pointer" } }, "Mittel (30)"),
          e("button", { onClick: function () { startQ(100) }, style: { padding: "8px 14px", borderRadius: 8, border: "none", background: "linear-gradient(135deg,#E8590C,#D6336C)", color: "#fff", fontWeight: 600, fontSize: 11, cursor: "pointer" } }, "Alle (100)")))),
    vw === "quiz" && e(TQuiz, { key: qk, count: qm, onBack: function () { sV("overview") } }))
}

function RankEx(p) {
  var sets = p.sets;
  var _c = us(0), cur = _c[0], sC = _c[1];
  var _o = us(function () { return sh([0, 1, 2, 3]) }), ord = _o[0], sO = _o[1];
  var _p = us([]), picks = _p[0], sP = _p[1];
  var _d = us(false), done = _d[0], sD = _d[1];
  var _sc = us([]), scores = _sc[0], sSc = _sc[1];
  var _fin = us(false), fin = _fin[0], sFin = _fin[1];

  var set = sets[cur], tot = sets.length;

  function handlePick(idx) {
    if (done || picks.indexOf(idx) >= 0) return;
    var nx = picks.concat([idx]);
    sP(nx);
    if (nx.length === 4) {
      sD(true);
      var c = 0;
      for (var i = 0; i < 4; i++) { if (ord[nx[i]] === i) c++ }
      sSc(function (s) { return s.concat([c]) })
    }
  }

  function handleNext() {
    if (cur + 1 >= tot) sFin(true);
    else { sC(function (c) { return c + 1 }); sO(sh([0, 1, 2, 3])); sP([]); sD(false) }
  }

  function restart() {
    sC(0); sO(sh([0, 1, 2, 3])); sP([]); sD(false); sSc([]); sFin(false);
  }

  if (fin) {
    var tp = 0;
    for (var i = 0; i < scores.length; i++) tp += scores[i];
    var mx = scores.length * 4, pct = Math.round(tp / mx * 100);
    var emo = pct >= 90 ? "🏆" : pct >= 70 ? "💪" : pct >= 50 ? "📚" : "🔄";

    return e("div", { style: { textAlign: "center" } },
      e("div", { style: { fontSize: 48, marginBottom: 8 } }, emo),
      e("div", { style: { fontSize: 26, fontWeight: 700, color: "#1a1a2e", fontFamily: "Georgia,serif" } }, tp + "/" + mx + " Treffer"),
      e("div", { style: { fontSize: 13, color: "#888", marginTop: 4, marginBottom: 12 } }, pct + "% richtig platziert"),
      e("div", { style: { marginBottom: 20 } },
        scores.map(function (s, i) {
          var c = s === 4 ? "#37B24D" : s >= 2 ? "#F59F00" : "#E8590C";
          return e("span", { key: i, style: { display: "inline-block", margin: 3, padding: "3px 8px", borderRadius: 6, background: c + "18", color: c, fontWeight: 600, fontSize: 11 } }, "R" + (i + 1) + ": " + s + "/4")
        })),
      e("div", { style: { display: "flex", gap: 10, justifyContent: "center" } },
        e("button", { onClick: restart, style: { padding: "10px 22px", borderRadius: 10, border: "none", background: "linear-gradient(135deg,#7048E8,#1098AD)", color: "#fff", fontWeight: 600, fontSize: 13, cursor: "pointer" } }, "Nochmal"),
        e("button", { onClick: p.onBack, style: { padding: "10px 22px", borderRadius: 10, border: "2px solid #ddd", background: "transparent", color: "#666", fontWeight: 600, fontSize: 13, cursor: "pointer" } }, "Zurück")))
  }

  var rcol = ["#37B24D", "#1098AD", "#F59F00", "#E8590C"];

  return e("div", null,
    e("div", { style: { display: "flex", justifyContent: "space-between", marginBottom: 12 } },
      e("span", { style: { fontSize: 11, color: "#888", fontFamily: "monospace" } }, "Runde " + (cur + 1) + "/" + tot),
      scores.length > 0 && e("span", { style: { fontSize: 11, color: "#37B24D", fontWeight: 600 } }, scores.reduce(function (a, b) { return a + b }, 0) + " Treffer")),
    e("div", { style: { width: "100%", height: 4, background: "#f0f0f0", borderRadius: 2, marginBottom: 16, overflow: "hidden" } },
      e("div", { style: { width: ((cur + (done ? 1 : 0)) / tot) * 100 + "%", height: "100%", background: "linear-gradient(90deg,#7048E8,#1098AD)", borderRadius: 2, transition: "width .4s" } })),
    e("div", { style: { background: "#f0f0ff", borderRadius: 10, padding: "12px 16px", marginBottom: 14, border: "1px solid #7048E820" } },
      e("div", { style: { fontSize: 9, textTransform: "uppercase", letterSpacing: 1.5, color: "#7048E8", marginBottom: 4, fontWeight: 600 } }, "These"),
      e("div", { style: { fontSize: 13, fontWeight: 600, color: "#1a1a2e", lineHeight: 1.5 } }, set.these)),
    !done && e("div", { style: { fontSize: 11, color: "#888", marginBottom: 8, textAlign: "center" } },
      "Tippe Argumente an — ", e("strong", null, "stärkstes zuerst"), ". ",
      picks.length > 0 && "(" + (4 - picks.length) + " übrig)"),
    e("div", { style: { display: "flex", flexDirection: "column", gap: 8, marginBottom: 14 } },
      ord.map(function (origIdx, dispIdx) {
        var arg = set.args[origIdx], picked = picks.indexOf(dispIdx) >= 0, pickRank = picked ? picks.indexOf(dispIdx) : -1, isRight = done && pickRank === origIdx;
        var bg = "white", bc = "#e0e0e0";
        if (done) { bg = isRight ? "#37B24D12" : "#E8590C08"; bc = isRight ? "#37B24D" : "#E8590C40" }
        else if (picked) { bg = rcol[pickRank] + "12"; bc = rcol[pickRank] }
        return e("div", {
          key: dispIdx, onClick: function () { handlePick(dispIdx) },
          style: { padding: "12px 14px", borderRadius: 10, border: "2px solid " + bc, background: bg, cursor: done || picked ? "default" : "pointer", transition: "all .2s" }
        },
          e("div", { style: { display: "flex", gap: 10, alignItems: "flex-start" } },
            picked && e("div", { style: { minWidth: 26, height: 26, borderRadius: 13, background: rcol[pickRank], color: "#fff", fontWeight: 700, fontSize: 12, display: "flex", alignItems: "center", justifyContent: "center", marginTop: 1 } }, pickRank + 1),
            e("div", { style: { flex: 1 } },
              e("div", { style: { fontSize: 12, color: "#333", lineHeight: 1.5 } }, arg.text),
              done && e("div", { style: { marginTop: 6, fontSize: 11, lineHeight: 1.4 } },
                e("span", { style: { fontWeight: 700, color: isRight ? "#37B24D" : "#E8590C" } }, isRight ? "✓ Richtig!" : "Richtig wäre: Rang " + (origIdx + 1)),
                e("span", { style: { color: "#888" } }, " — " + arg.why)))))
      })),
    !done && picks.length > 0 && e("button", {
      onClick: function () { sP([]) },
      style: { width: "100%", padding: "8px", borderRadius: 8, border: "2px solid #ddd", background: "transparent", color: "#888", fontWeight: 600, fontSize: 11, cursor: "pointer", marginBottom: 6 }
    }, "Zurücksetzen"),
    done && e("div", { style: { background: "#f0f0ff", borderRadius: 10, padding: "12px 14px", marginBottom: 10, border: "1px solid #7048E820" } },
      e("div", { style: { fontSize: 11, fontWeight: 600, color: "#7048E8", marginBottom: 3 } }, "Warum diese Reihenfolge?"),
      e("div", { style: { fontSize: 11, color: "#555", lineHeight: 1.5 } }, set.erk)),
    done && e("button", {
      onClick: handleNext,
      style: { width: "100%", padding: "12px", borderRadius: 10, border: "none", background: "linear-gradient(135deg,#1a1a2e,#2d2d44)", color: "#fff", fontWeight: 600, fontSize: 13, cursor: "pointer" }
    }, cur + 1 >= tot ? "Auswertung" : "Weiter →"))
}

function GewSec(p) {
  var _v = us("info"), vw = _v[0], sV = _v[1];
  var _k = us(0), ek = _k[0], sK = _k[1];

  var infos = [
    { title: "1. Überprüfbarkeit", text: "Je konkreter und nachprüfbarer die Belege, desto stärker. Studie mit Zahlen schlägt vage Behauptung.", color: "#E8590C", icon: "🔍" },
    { title: "2. Relevanz für die These", text: "Das Argument muss direkt zur These passen. Ein starker Beleg, der am Thema vorbeigeht, ist trotzdem schwach.", color: "#7048E8", icon: "🎯" },
    { title: "3. Logische Verknüpfung", text: "Der Schluss vom Argument zur These muss nachvollziehbar sein. Je enger die logische Verbindung, desto überzeugender.", color: "#1098AD", icon: "🔗" }
  ];

  return e("div", null,
    e("div", { style: { display: "flex", gap: 8, marginBottom: 18, justifyContent: "center" } },
      e("button", {
        onClick: function () { sV("info") },
        style: { padding: "8px 18px", borderRadius: 10, border: vw === "info" ? "2px solid #1a1a2e" : "2px solid #e0e0e0", background: vw === "info" ? "#1a1a2e" : "transparent", color: vw === "info" ? "#fff" : "#666", fontWeight: 600, fontSize: 12, cursor: "pointer" }
      }, "📖 Theorie"),
      e("button", {
        onClick: function () { sK(function (k) { return k + 1 }); sV("ex") },
        style: { padding: "8px 18px", borderRadius: 10, border: vw === "ex" ? "2px solid #1a1a2e" : "2px solid #e0e0e0", background: vw === "ex" ? "#1a1a2e" : "transparent", color: vw === "ex" ? "#fff" : "#666", fontWeight: 600, fontSize: 12, cursor: "pointer" }
      }, "🏋️ Übung")),
    vw === "info" && e("div", { style: { display: "flex", flexDirection: "column", gap: 10 } },
      e("div", { style: { background: "#f0f0ff", borderRadius: 12, padding: "14px 16px", border: "1px solid #7048E820" } },
        e("div", { style: { fontSize: 14, fontWeight: 700, color: "#1a1a2e", marginBottom: 8 } }, "Was macht ein Argument stark?"),
        e("div", { style: { fontSize: 12, color: "#444", lineHeight: 1.6 } }, "Nicht jedes Argument überzeugt gleich stark. Die Stärke hängt von drei Faktoren ab:")),
      infos.map(function (item, i) {
        return e("div", { key: i, style: { background: item.color + "08", borderRadius: 10, padding: "14px 16px", border: "1px solid " + item.color + "20" } },
          e("div", { style: { display: "flex", alignItems: "center", gap: 8, marginBottom: 4 } },
            e("span", { style: { fontSize: 18 } }, item.icon),
            e("span", { style: { fontSize: 13, fontWeight: 700, color: item.color } }, item.title)),
          e("div", { style: { fontSize: 12, color: "#555", lineHeight: 1.5 } }, item.text))
      }),
      e("div", { style: { background: "#fafafa", borderRadius: 10, padding: "14px 16px", border: "1px solid #eee" } },
        e("div", { style: { fontSize: 13, fontWeight: 700, color: "#1a1a2e", marginBottom: 4 } }, "Typische Rangfolge (Faustregel)"),
        e("div", { style: { fontSize: 12, color: "#555", lineHeight: 1.6 } }, "Faktenargumente (Daten) > Autoritätsargumente (Experten) > Normative/Indirekte > Plausibilitätsargumente. Aber: Relevanz für die These kann diese Reihenfolge durchbrechen!")),
      e("div", { style: { textAlign: "center", marginTop: 8 } },
        e("button", {
          onClick: function () { sK(function (k) { return k + 1 }); sV("ex") },
          style: { padding: "10px 24px", borderRadius: 10, border: "none", background: "linear-gradient(135deg,#7048E8,#1098AD)", color: "#fff", fontWeight: 600, fontSize: 13, cursor: "pointer" }
        }, "Jetzt üben →"))),
    vw === "ex" && e(RankEx, { key: ek, sets: RS, onBack: function () { sV("info") } }))
}
