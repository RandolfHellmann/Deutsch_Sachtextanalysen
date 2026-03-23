function App() {
  var _s = us("home"), sec = _s[0], sS = _s[1];

  if (sec === "home") return e(Home, { go: sS });

  var title = sec === "typen" ? "Argumenttypen erkennen" : "Argumente gewichten";
  var grad = sec === "typen" ? "linear-gradient(135deg,#E8590C,#D6336C)" : "linear-gradient(135deg,#7048E8,#1098AD)";

  return e("div", null,
    e("button", {
      onClick: function () { sS("home") },
      style: { display: "flex", alignItems: "center", gap: 4, background: "none", border: "none", color: "#888", fontSize: 12, cursor: "pointer", padding: 0, marginBottom: 14, fontWeight: 500 }
    }, "← Zurück"),
    e("div", { style: { background: grad, borderRadius: 12, padding: "16px 20px", marginBottom: 18, color: "#fff" } },
      e("div", { style: { fontFamily: "Georgia,serif", fontSize: 20, fontWeight: 700 } }, title)),
    sec === "typen" ? e(TypenSec) : e(GewSec))
}

ReactDOM.createRoot(document.getElementById("root")).render(e(App));
