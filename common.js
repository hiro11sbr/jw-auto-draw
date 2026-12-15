/* 全ページ共通のヘッダー（ロゴ＋ナビ）。ナビを変えるときは、ここの NAV だけを直す。
   トップページ（<body class="home">）では、最初は隠しておき、スクロールし始めたら上部に現れて固定する。 */
(function () {
  /* 各項目：［リンク先, 表示名, このページ名のときに「現在地」にする条件］
     「対応CAD」の行き先は、特定の1製品ではなく、トップの「対応する3D CAD」（一覧）。
     各CADの詳細ページは cad-〇〇.html という名前にして、この一覧の「子」として扱う（増えても、ナビはこのまま）。 */
  var NAV = [
    ["index.html", "トップ", function (c) { return c === "index" || c === ""; }],
    ["cad.html", "対応CAD", function (c) { return c === "cad" || c.indexOf("cad-") === 0; }],
    ["howto.html", "使い方", function (c) { return c === "howto"; }],
    ["setup.html", "準備", function (c) { return c === "setup"; }]
  ];
  /* ナビ右端のダウンロード（PC の幅だけ表示。スマホでは使えないため出さない） */
  var DL = '<a class="navdl" href="jw-auto-draw.zip" download="jw-auto-draw.zip" data-setup="setup.html">ダウンロード</a>';
  var LOGO = '<img class="logoimg" src="logo.svg" alt="Jw-AUTO DRAW">';
  /* フッターの SNS リンク（全ページ共通）。リンク先を変えるときは、ここだけを直す */
  /* 各項目：［リンク先, 名前（読み上げ・ホバー用）, ロゴ（1色。色は文字と同じ）］ */
  var SNS = [
    ["https://www.threads.com/@hiro11svr", "Threads @hiro11svr",
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z"/></svg>']
  ];
  function addSns() {   /* フッターは、このスクリプトより後ろにあるので、読み込みが終わってから差し込む */
    var fw = document.querySelector("footer .wrap");
    if (!fw || fw.querySelector(".sns")) return;
    var p = document.createElement("p");
    p.className = "sns";
    p.innerHTML = SNS.map(function (s) {
      return '<a href="' + s[0] + '" target="_blank" rel="noopener" aria-label="' + s[1] + '" title="' + s[1] + '">' + s[2] + "<span>" + s[1].split(" ")[1] + "</span></a>";
    }).join("");
    fw.appendChild(p);
    var q = document.createElement("p");   /* ナビから外したページへの入口 */
    q.className = "fnav";
    q.innerHTML = '<a href="story.html">開発の経緯</a>';
    fw.insertBefore(q, p);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", addSns); else addSns();
  /* ダウンロードボタン（全ページ共通）：zip の取得を始め、回数を記録し、そのまま準備ページへ移る */
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[data-setup]");
    if (!a) return;
    try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: "download", title: "ダウンロード", event: true }); } catch (x) {}
    setTimeout(function () { location.href = a.getAttribute("data-setup"); }, 900);
  });
  /* 編集用の表示：アドレスの末尾に ?edit を付けたときだけ、画像を入れる枠（figure.ph）が見える。公開の表示では隠れている */
  if (/[?&]edit(=|&|$)/.test(location.search)) document.documentElement.classList.add("edit");
  var host = document.getElementById("sitehdr");
  if (!host) return;
  function key(p) { p = (p || "").split("/").pop().replace(/\.html$/, ""); return p || "index"; }
  var cur = key(location.pathname);
  var links = NAV.map(function (n) {
    return '<a href="' + n[0] + '"' + (n[2](cur) ? ' aria-current="page"' : "") + ">" + n[1] + "</a>";
  }).join("");
  host.innerHTML = '<div class="wrap"><a class="logo" href="index.html" aria-label="Jw-AUTO DRAW（トップへ）">' + LOGO + '</a><nav aria-label="サイト内の移動">' + links + DL + "</nav></div>";
  if (document.body.classList.contains("home")) {
    var on = false;
    function upd() {
      var s = (window.pageYOffset || document.documentElement.scrollTop || 0) > 4;
      if (s !== on) { on = s; document.body.classList.toggle("scrolled", s); }
    }
    addEventListener("scroll", upd, { passive: true });
    addEventListener("load", upd);
    upd();
  }
})();
