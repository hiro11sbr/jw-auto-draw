/* 全ページ共通のヘッダー（ロゴ＋ナビ）。ナビを変えるときは、ここの NAV だけを直す。
   トップページ（<body class="home">）では、最初は隠しておき、スクロールし始めたら上部に現れて固定する。 */
(function () {
  /* 各項目：［リンク先, 表示名, このページ名のときに「現在地」にする条件］
     「対応CAD」の行き先は、特定の1製品ではなく、トップの「対応する3D CAD」（一覧）。
     各CADの詳細ページは cad-〇〇.html という名前にして、この一覧の「子」として扱う（増えても、ナビはこのまま）。 */
  var NAV = [
    ["index.html", "トップ", function (c) { return c === "index" || c === ""; }],
    ["cad.html", "対応CAD", function (c) { return c === "cad" || c.indexOf("cad-") === 0; }],
    ["setup.html", "準備", function (c) { return c === "setup"; }],
    ["howto.html", "使い方", function (c) { return c === "howto"; }]
  ];
  /* ナビ右端のダウンロード（PC の幅だけ表示。スマホでは使えないため出さない） */
  /* ダウンロードはヘッダーだけに置く（2026-12-15）。見た目は JW AUTO DRAW の画面のボタン（細い白線の枠・光の帯が左から右へ流れる・触ると枠を引き直す・押すと白く塗る）をまねる。
     「更新」の日付は、配布の zip を差し替えたら、ここも書き換える */
  var DL = '<span class="navdlw"><a class="navdl act" href="jw-auto-draw.zip" download="jw-auto-draw.zip" data-setup="setup.html"><svg class="f" preserveAspectRatio="none" aria-hidden="true"><rect x="0" y="0" width="100%" height="100%" pathLength="100"/></svg><span class="sw"></span><span class="fill"></span><span class="lb">ダウンロード</span></a><span class="upd">更新 2026.12.10</span></span>';
  var LOGO = '<img class="logoimg" src="logo.svg" alt="Jw-AUTO DRAW">';
  /* フッターの SNS リンク（全ページ共通）。リンク先を変えるときは、ここだけを直す */
  /* 各項目：［リンク先, 名前（読み上げ・ホバー用）, ロゴ（1色。色は文字と同じ）］ */
  var SNS = [
    ["https://www.threads.com/@hiro11svr", "Threads @hiro11svr",
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z"/></svg>']
  ];
  /* フッター（全ページ共通、2026-12-16 採用）：ロゴと紹介文・SNS／サイト内の行き先／その他の行き先／商標の注記／著作権表示。
     各ページの footer の中身は、ここで差し替える。ダウンロードはヘッダーだけに置く決まりなので、ここには置かない */
  function addSns() {
    var fw = document.querySelector("body > footer .wrap");
    if (!fw || fw.querySelector(".fgrid")) return;
    var sns = SNS.map(function (s) {
      return '<a href="' + s[0] + '" target="_blank" rel="noopener" aria-label="' + s[1] + '" title="' + s[1] + '">' + s[2] + "<span>" + s[1].split(" ")[1] + "</span></a>";
    }).join("");
    var col = function (t, items) {
      return '<div class="fcol"><b>' + t + "</b>" + items.map(function (i) {
        return '<a href="' + i[0] + '"' + (i[2] ? ' target="_blank" rel="noopener"' : "") + ">" + i[1] + "</a>";
      }).join("") + "</div>";
    };
    fw.innerHTML =
      '<div class="fgrid"><div class="fbrand"><a class="flogo" href="index.html" aria-label="Jw-AUTO DRAW（トップへ）">' + LOGO + "</a>" +
      "<p>3D CAD の間取りを、Jw_cad の図面データに変換する無償のツールです。</p>" +
      '<p class="sns">' + sns + "</p></div>" +
      col("SITE", NAV.map(function (n) { return [n[0], n[1]]; })) +
      col("INFO", [["faq.html", "よくある質問"], ["story.html", "開発の経緯"], ["https://docs.google.com/forms/d/e/1FAIpQLScrF5FWi94aUM_feOngUAW4ghHIeOhbyCMBfNy5qKPG-aV4UQ/viewform", "お問い合わせ", 1]]) +
      "</div>" +
      '<p class="fnote">記載の製品名は各社の商標または登録商標です。本プログラムは各社と関係のない、個人による非公式のツールです。</p>' +
      '<p class="fcopy">© 2026 Jw-AUTO DRAW</p>';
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
  host.innerHTML = '<div class="wrap"><a class="logo" href="index.html" aria-label="Jw-AUTO DRAW（トップへ）">' + LOGO + '</a><nav aria-label="サイト内の移動">' + links + DL + "</nav></div>"
  /* スマホ：ナビは並べず、右上のメニューボタンで開く（2026-12-15） */
  var mb = document.createElement("button");
  mb.className = "menubtn"; mb.type = "button"; mb.setAttribute("aria-label", "メニュー"); mb.setAttribute("aria-expanded", "false");
  mb.innerHTML = "<span></span><span></span>";
  host.querySelector(".wrap").appendChild(mb);
  mb.addEventListener("click", function () {
    var o = host.classList.toggle("open");
    mb.setAttribute("aria-expanded", o ? "true" : "false");
  });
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

/* 白いボタン（.btn6）の枠の動き（トップと対応CAD一覧で共通） */
function initBtn6(){
/* 入手ボタン：左下から時計回りに、彗星のような光が飛ぶ（先頭が太く濃く、後ろへ細く薄く消える）。乗せると先頭は進み、後ろに線が残って黒い枠になる。離すと後ろから時計回りに消える */
(function(){
  var V=300, LEN=18, N=36, PAUSE=1800, OUT=1.6, NS="http://www.w3.org/2000/svg";
  var rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
  document.querySelectorAll(".btn6").forEach(function(btn){
    var svg=btn.querySelector("svg"), pb=svg.querySelector(".b"), pr=svg.querySelector(".r");
    var sl=[]; for(var i=0;i<N;i++){ var p=document.createElementNS(NS,"path"); p.setAttribute("class","s"); p.setAttribute("pathLength","100"); p.style.strokeDasharray="0 1000"; svg.appendChild(p); sl.push(p); }
    function shape(){
      var q=svg.getBoundingClientRect(), w=q.width, hh=q.height;   /* 枠は、描く先の SVG の実寸に合わせる（ボタンの外寸＋14 だと、右と下が約2pxずれる） */
      var d="M0.5 "+(hh-0.5)+" L0.5 0.5 L"+(w-0.5)+" 0.5 L"+(w-0.5)+" "+(hh-0.5)+" Z";
      pb.setAttribute("d",d); pr.setAttribute("d",d); sl.forEach(function(p){p.setAttribute("d",d);});
    }
    shape(); if(window.ResizeObserver) new ResizeObserver(shape).observe(btn);
    function dash(el,a,len){
      if(len<=0.02){ el.style.strokeDasharray="0 1000"; return; }
      if(len>=99.9){ el.style.strokeDasharray="none"; return; }
      el.style.strokeDasharray=len+" "+(100-len); el.style.strokeDashoffset=-(((a%100)+100)%100);
    }
    function comet(hd,lo,fade,wrap){   /* 先頭 hd、長さ LEN の彗星。lo：これより手前は描かない。fade：後ろへ薄くするか */
      for(var i=0;i<N;i++){
        var a=hd-LEN+i*LEN/N, b=a+LEN/N, el=sl[i];
        if(a<lo) a=lo; if(!wrap&&b>100) b=100;
        var t=(i+1)/N;
        el.style.opacity=fade?Math.pow(t,1.8):1; el.style.strokeWidth=(0.45+1.15*t).toFixed(2);
        dash(el,a,b-a);
      }
    }
    function spd(hd){ var p=Math.min(Math.max(hd,0)/(100+LEN),1); return 0.103+0.897*Math.exp(-5*p); }   /* バドミントンの羽のように、出た瞬間は速く、すぐ強く減衰して、最後はゆっくり */
    function hideComet(){ sl.forEach(function(el){ el.style.strokeDasharray="0 1000"; }); }
    var st="idle", head=0, tail=0, a0=0, t0=performance.now(), wait=900, hover=false;
    function tick(now){
      var dt=Math.min((now-t0)/1000,0.05); t0=now;
      if(rm){ hideComet(); dash(pr,0,hover?100:0); requestAnimationFrame(tick); return; }
      if(st==="idle"){
        dash(pr,0,0);
        if(wait>0){ wait-=dt*1000; hideComet(); }
        else{
          head+=V*spd(head)*dt; comet(head,0,true,false);
          if(head-LEN>=100){ head=0; wait=PAUSE; hideComet(); }
        }
      } else if(st==="grow"){
        head+=V*spd(head)*dt; if(head>a0+100) head=a0+100;
        dash(pr,a0,Math.max(head-LEN,0)-0); pr.style.strokeWidth="1.2";
        comet(head,a0,false,true);
        if(head>=a0+100){ hideComet(); dash(pr,0,100); }
      } else if(st==="out"){
        hideComet(); pr.style.strokeWidth="1.2";
        tail+=V*OUT*dt; if(tail>=head){ st="idle"; head=0; wait=PAUSE*0.4; dash(pr,0,0); }
        else dash(pr,tail,head-tail);
      }
      requestAnimationFrame(tick);
    }
    btn.addEventListener("pointerenter",function(){
      hover=true;
      if(st==="idle"){
        if(wait>0||head<=0){ a0=0; head=0; } else { a0=Math.max(head-LEN,0); if(head>100) head=100; }
        st="grow";
      } else if(st==="out"){ a0=tail; st="grow"; }
    });
    btn.addEventListener("pointerleave",function(){
      hover=false;
      if(st==="grow"){ tail=a0; st="out"; }
    });
    requestAnimationFrame(function(n){ t0=n; requestAnimationFrame(tick); });
  });
})();

}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initBtn6); else initBtn6();
