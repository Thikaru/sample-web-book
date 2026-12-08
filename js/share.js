/* =========================================================
 * がんばりカード(成長ページの共有画像)
 * ---------------------------------------------------------
 * まなびの森の絵に、名前や学んだ数を重ねて1枚の画像にする。
 * 項目ごとに「画像に入れる」「投稿文に入れる」を選べて、
 * 画像の中の位置はテンプレートから選び、ドラッグで調整できる。
 *
 * 保存先: localStorage の sws-share(名前・ひとこと・設定)
 * 画像はブラウザの中だけで作り、利用者が共有したときだけ外に出る。
 * ========================================================= */

function createShareCard(root, growth) {
  const SHARE_KEY = "sws-share";
  const SITE_URL = "https://thikaru.github.io/sample-web-book/";
  const FONT = '"Zen Maru Gothic", "Hiragino Maru Gothic ProN", "Yu Gothic UI", sans-serif';
  const INK = "#4a3f5e";

  /* view は森の絵のどこを映すか。free は、木にかからない空の範囲(0〜1) */
  const SIZES = {
    wide: { label: "よこ長(X向き)", w: 1200, h: 675, view: "227 0 1173 660", free: [0.03, 0.06, 0.36, 0.9], cols: 1 },
    square: { label: "正方形(Instagram向き)", w: 1080, h: 1080, view: "500 -240 900 900", free: [0.04, 0.04, 0.92, 0.35], cols: 3 },
    tall: { label: "たて長(ストーリーズ向き)", w: 1080, h: 1920, view: "620 -513 660 1173", free: [0.06, 0.12, 0.88, 0.36], cols: 2 },
  };

  const TEMPLATES = { neat: "すっきり", bottom: "下にならべる", bigName: "名前を大きく" };

  const medals = getMedals(growth);
  const gotCount = medals.filter((m) => m.got).length;
  const stage = TREE_STAGES[growth.stage];

  /* card: 画像に入れる言葉 / post: 投稿文に入れる言葉 */
  const ITEMS = {
    name: { label: "名前", card: () => state.name && `${state.name} の まなびの森`, post: () => state.name && `${state.name}のまなびの森` },
    streak: { label: "連続日数", card: () => `${growth.streak}日 連続`, post: () => `${growth.streak}日連続` },
    visits: { label: "来た日数", card: () => `${growth.visits}日め`, post: () => `通算${growth.visits}日` },
    samples: { label: "学んだ見本", card: () => `見本 ${growth.samples}こ`, post: () => `見本${growth.samples}こ` },
    terms: { label: "おぼえた用語", card: () => `用語 ${growth.terms}こ`, post: () => `用語${growth.terms}こ` },
    stage: { label: "木の成長", card: () => `木は「${stage.name}」`, post: () => `木は「${stage.name}」` },
    medals: { label: "がんばりの証", card: () => `がんばりの証 ${gotCount}こ`, post: () => `がんばりの証${gotCount}こ` },
    message: { label: "ひとこと", card: () => state.message, post: () => state.message },
    site: { label: "サイト名・URL", card: () => "Web Stack Lab", post: () => SITE_URL },
  };

  const DEFAULTS = {
    name: "", message: "", size: "wide", template: "neat",
    card: ["name", "streak", "samples", "terms", "medals", "message", "site"],
    post: ["streak", "samples", "terms", "message", "site"],
    moved: {}, // 手で動かした項目 { "wide/neat/name": { x, y, scale } }
  };
  const saved = readStore(SHARE_KEY, {});
  const state = { ...DEFAULTS, ...saved };
  if (!SIZES[state.size]) state.size = "wide";
  if (!TEMPLATES[state.template]) state.template = "neat";

  function saveState() {
    try {
      localStorage.setItem(SHARE_KEY, JSON.stringify(state));
    } catch {
      // 保存できなくても、カードは作れる
    }
  }

  /* ---------- 画面 ---------- */

  const options = (list, now) => Object.entries(list).map(([key, v]) => `<option value="${key}"${key === now ? " selected" : ""}>${v.label || v}</option>`).join("");
  const check = (kind, key) => `<td><input type="checkbox" data-kind="${kind}" data-item="${key}" aria-label="${ITEMS[key].label}を${kind === "card" ? "画像" : "投稿文"}に入れる"${state[kind].includes(key) ? " checked" : ""}></td>`;

  root.innerHTML = `
    <div class="share-stage">
      <canvas class="share-canvas" tabindex="0" role="img" aria-label="がんばりカードの画像。矢印キーで、選んだ文字を動かせます"></canvas>
      <p class="calendar-note">文字はドラッグで動かせます。</p>
      <div class="share-move">
        <label>動かす文字 <select data-field="selected"></select></label>
        <span class="share-arrows">
          <button type="button" data-move="-1,0" aria-label="左へ">←</button><button type="button" data-move="0,-1" aria-label="上へ">↑</button><button type="button" data-move="0,1" aria-label="下へ">↓</button><button type="button" data-move="1,0" aria-label="右へ">→</button>
        </span>
        <label>大きさ <input type="range" data-field="scale" min="0.6" max="2" step="0.05"></label>
        <button type="button" class="control-btn" data-do="reset">配置をもどす</button>
      </div>
    </div>

    <div class="share-form">
      <label>画像の形 <select data-field="size">${options(SIZES, state.size)}</select></label>
      <label>ならべ方 <select data-field="template">${options(TEMPLATES, state.template)}</select></label>
      <label>名前(ニックネーム) <input type="text" data-field="name" maxlength="16" autocomplete="nickname" placeholder="例:Pika"></label>
      <label>ひとこと <input type="text" data-field="message" maxlength="40" placeholder="例:今日は DNS をおぼえた!"></label>
      <table class="share-items">
        <thead><tr><th scope="col">のせるもの</th><th scope="col">画像</th><th scope="col">投稿文</th></tr></thead>
        <tbody>${Object.keys(ITEMS).map((key) => `<tr><th scope="row">${ITEMS[key].label}</th>${check("card", key)}${check("post", key)}</tr>`).join("")}</tbody>
      </table>
    </div>

    <div class="share-send">
      <label for="shareText">投稿文(自由に書き直せます)</label>
      <textarea id="shareText" rows="6"></textarea>
      <p class="share-count"><span></span> <button type="button" data-do="rewrite">文を作り直す</button></p>
      <div class="share-buttons">
        <button type="button" class="btn btn-primary" data-do="save">${icon("save")} 画像を保存</button>
        <button type="button" class="btn btn-secondary" data-do="x">X に投稿</button>
        <button type="button" class="btn btn-secondary" data-do="instagram">Instagram に投稿</button>
        <button type="button" class="btn btn-secondary" data-do="share">ほかのアプリで共有</button>
        <button type="button" class="btn btn-secondary" data-do="copy">投稿文をコピー</button>
      </div>
      <p class="share-status" role="status"></p>
    </div>`;

  const $ = (selector) => root.querySelector(selector);
  const field = (name) => $(`[data-field="${name}"]`);
  const canvas = $("canvas");
  const ctx = canvas.getContext("2d");
  const textarea = $("textarea");
  const status = $(".share-status");
  field("name").value = state.name;
  field("message").value = state.message;

  // スマホでは共有メニューから、画像と文をまとめてアプリへ渡せる
  const isPhone = matchMedia("(pointer: coarse)").matches;
  const canShareFile = (file) => Boolean(file && navigator.canShare?.({ files: [file] }));
  if (!navigator.share) $('[data-do="share"]').hidden = true;

  /* ---------- 配置 ---------- */

  const shown = () => Object.keys(ITEMS).filter((key) => state.card.includes(key) && ITEMS[key].card());
  const moveKey = (key) => `${state.size}/${state.template}/${key}`;

  // テンプレートどおりの位置(0〜1)と大きさ
  function templateLayout() {
    const { free: [fx, fy, fw, fh], cols: baseCols } = SIZES[state.size];
    const wide = state.size === "wide";
    const stats = shown().filter((key) => !["name", "message", "site"].includes(key));
    const layout = {};
    const grid = (keys, x, y, w, cols, gap, scale) => keys.forEach((key, i) => {
      const row = Math.floor(i / cols);
      const inRow = Math.min(cols, keys.length - row * cols);
      layout[key] = { x: x + (w / inRow) * ((i % cols) + 0.5), y: y + row * gap, scale };
    });

    const big = state.template === "bigName";
    const center = fx + fw / 2;
    const tall = state.size === "tall";
    const nameScale = (wide ? 1 : tall ? 1.7 : 1.35) * (big ? 1.35 : 1);
    layout.name = { x: center, y: fy + (big && wide ? 0.1 : 0.05), scale: nameScale };
    if (wide && big) layout.name.x = center + 0.02;

    if (state.template === "bottom") {
      const perRow = wide ? 6 : 4;
      const rows = Math.ceil(stats.length / perRow);
      const gap = wide ? 0.1 : tall ? 0.034 : 0.06;
      grid(stats, 0.02, (tall ? 0.97 : 0.955) - (rows - 1) * gap, 0.96, perRow, gap, wide ? 0.78 : 0.72);
      layout.message = { x: center, y: fy + (wide ? 0.2 : fh * 0.5), scale: tall ? 1.5 : 1.1 };
      layout.site = { x: center, y: fy + (wide ? 0.34 : fh * 0.82), scale: tall ? 1.2 : 0.85 };
    } else {
      const cols = big && wide ? 2 : baseCols;
      const gap = wide ? (cols === 2 ? 0.11 : 0.105) : tall ? 0.058 : 0.078;
      const top = fy + (wide ? (big ? 0.26 : 0.18) : tall ? fh * 0.36 : big ? 0.155 : 0.135);
      grid(stats, fx, top, fw, cols, gap, cols === 2 && wide ? 0.72 : wide ? 0.95 : tall ? 1.4 : 1.05);
      const after = top + Math.ceil(stats.length / cols) * gap;
      layout.message = { x: center, y: Math.min(after + (wide ? 0.02 : 0), 0.86), scale: wide ? 0.85 : tall ? 1.3 : 1 };
      layout.site = wide ? { x: center, y: 0.94, scale: 0.8 } : { x: 0.5, y: tall ? 0.965 : 0.95, scale: tall ? 1.2 : 0.9 };
    }
    return layout;
  }

  function placeOf(key) {
    return state.moved[moveKey(key)] || templateLayout()[key];
  }

  /* ---------- 描画 ---------- */

  let picture = null; // 森の絵
  let boxes = {}; // 描いた文字の範囲(ドラッグの判定に使う)
  let selected = "";
  let file = null; // できあがった画像

  function loadPicture() {
    const { w, h, view } = SIZES[state.size];
    const svg = forestSvg(growth, view).replace("<svg ", `<svg width="${w}" height="${h}" `);
    const img = new Image();
    img.onload = () => {
      picture = img;
      canvas.width = w;
      canvas.height = h;
      draw();
    };
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  function wrap(text, max) {
    const chars = [...text];
    return Array.from({ length: Math.ceil(chars.length / max) }, (_, i) => chars.slice(i * max, (i + 1) * max).join(""));
  }

  function drawLabel(key, target) {
    const { w, h } = SIZES[state.size];
    const place = placeOf(key);
    const size = 34 * place.scale;
    const lines = key === "message" ? wrap(ITEMS[key].card(), 14) : [ITEMS[key].card()];
    const star = key === "medals" ? size * 1.1 : 0;

    target.font = `900 ${size}px ${FONT}`;
    let textWidth = Math.max(...lines.map((line) => target.measureText(line).width));
    let squeeze = 1;
    const limit = w * 0.94 - size * 1.3 - star;
    if (textWidth > limit) {
      squeeze = limit / textWidth;
      textWidth = limit;
    }
    const bw = textWidth + size * 1.3 + star;
    const bh = lines.length * size * 1.3 + size * 0.6;
    // どこへ動かしても、画像からはみ出さない
    const cx = Math.min(w - bw / 2 - 8, Math.max(bw / 2 + 8, place.x * w));
    const cy = Math.min(h - bh / 2 - 8, Math.max(bh / 2 + 8, place.y * h));

    target.beginPath();
    target.roundRect(cx - bw / 2, cy - bh / 2, bw, bh, Math.min(bh / 2, size * 0.95));
    target.fillStyle = key === "name" ? "#ffe27a" : key === "site" ? "#8464e8" : "rgba(255, 255, 255, 0.96)";
    target.fill();
    target.lineWidth = Math.max(4, size * 0.12);
    target.strokeStyle = INK;
    target.stroke();

    if (star) {
      const sx = cx - bw / 2 + size * 1.05;
      target.beginPath();
      for (let i = 0; i < 10; i++) {
        const r = size * (i % 2 ? 0.26 : 0.56);
        const turn = (Math.PI / 5) * i - Math.PI / 2;
        target.lineTo(sx + Math.cos(turn) * r, cy + Math.sin(turn) * r);
      }
      target.closePath();
      target.fillStyle = "#ffd43b";
      target.lineWidth = size * 0.1;
      target.lineJoin = "round";
      target.fill();
      target.stroke();
    }

    target.fillStyle = key === "site" ? "#fff" : INK;
    target.textAlign = "center";
    target.textBaseline = "middle";
    lines.forEach((line, i) => target.fillText(line, cx + star / 2, cy + (i - (lines.length - 1) / 2) * size * 1.3 + size * 0.04, textWidth / squeeze > textWidth ? textWidth : undefined));
    return { x: cx - bw / 2, y: cy - bh / 2, w: bw, h: bh };
  }

  let fileTimer = 0;

  function draw() {
    if (!picture) return;
    ctx.drawImage(picture, 0, 0, canvas.width, canvas.height);
    boxes = {};
    shown().forEach((key) => (boxes[key] = drawLabel(key, ctx)));

    // 共有ボタンを押した瞬間に渡せるよう、画像を先に作っておく
    file = null;
    clearTimeout(fileTimer);
    fileTimer = setTimeout(() => {
      const turn = fileTimer;
      canvas.toBlob((blob) => {
        if (blob && turn === fileTimer) file = new File([blob], `web-stack-lab-${dateKey()}.png`, { type: "image/png" });
      }, "image/png");
    }, 150);
  }

  function paintTools() {
    const keys = shown();
    if (!keys.includes(selected)) selected = keys[0] || "";
    field("selected").innerHTML = keys.map((key) => `<option value="${key}"${key === selected ? " selected" : ""}>${ITEMS[key].label}</option>`).join("");
    if (selected) field("scale").value = placeOf(selected).scale;
  }

  function refresh() {
    paintTools();
    draw();
    saveState();
  }

  /* ---------- 動かす ---------- */

  function change(key, next) {
    const now = placeOf(key);
    const limit = (n) => Math.min(1, Math.max(0, n));
    const place = { ...now, ...next };
    state.moved[moveKey(key)] = { x: limit(place.x), y: limit(place.y), scale: place.scale };
    refresh();
  }

  function nudge(dx, dy) {
    if (selected) change(selected, { x: placeOf(selected).x + dx * 0.015, y: placeOf(selected).y + dy * 0.015 });
  }

  function pointOf(e) {
    const rect = canvas.getBoundingClientRect();
    return { x: ((e.clientX - rect.left) / rect.width) * canvas.width, y: ((e.clientY - rect.top) / rect.height) * canvas.height };
  }

  function hit({ x, y }) {
    return Object.keys(boxes).reverse().find((key) => {
      const box = boxes[key];
      return x >= box.x && x <= box.x + box.w && y >= box.y && y <= box.y + box.h;
    });
  }

  let drag = null;
  canvas.addEventListener("pointerdown", (e) => {
    const point = pointOf(e);
    const key = hit(point);
    if (!key) return;
    selected = key;
    const box = boxes[key];
    drag = { dx: box.x + box.w / 2 - point.x, dy: box.y + box.h / 2 - point.y };
    canvas.setPointerCapture(e.pointerId);
    paintTools();
  });
  canvas.addEventListener("pointermove", (e) => {
    const point = pointOf(e);
    if (drag) change(selected, { x: (point.x + drag.dx) / canvas.width, y: (point.y + drag.dy) / canvas.height });
    else canvas.style.cursor = hit(point) ? "grab" : "";
  });
  ["pointerup", "pointercancel"].forEach((type) => canvas.addEventListener(type, () => (drag = null)));
  // 文字の上ではページを動かさず、それ以外ではふつうにスクロールできるようにする
  canvas.addEventListener("touchstart", (e) => hit(pointOf(e.touches[0])) && e.preventDefault(), { passive: false });
  canvas.addEventListener("keydown", (e) => {
    const move = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (!move) return;
    e.preventDefault();
    nudge(...move);
  });

  /* ---------- 投稿文 ---------- */

  let edited = false;

  function writeText() {
    if (edited) return;
    const has = (key) => state.post.includes(key) && ITEMS[key].post();
    const stats = ["streak", "visits", "samples", "terms", "stage", "medals"].filter(has).map((key) => ITEMS[key].post());
    textarea.value = [
      has("name") || "Web Stack Lab で学習中!",
      stats.join("・"),
      has("message"),
      "#WebStackLab #Web制作",
      has("site"),
    ].filter(Boolean).join("\n");
    countText();
  }

  // X の数え方の目安: 全角は2、半角は1、URL は23。上限は280
  function countText() {
    const text = textarea.value.replace(/https?:\/\/\S+/g, "x".repeat(23));
    const count = [...text].reduce((sum, char) => sum + (char.codePointAt(0) > 0x10ff ? 2 : 1), 0);
    $(".share-count span").textContent = `X の文字数の目安 ${Math.ceil(count / 2)} / 140`;
    $(".share-count").classList.toggle("is-over", count > 280);
  }

  textarea.addEventListener("input", () => {
    edited = true;
    countText();
  });

  /* ---------- 保存と共有 ---------- */

  const say = (text) => (status.textContent = text);

  function saveImage() {
    const link = document.createElement("a");
    link.href = URL.createObjectURL(file);
    link.download = file.name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 10000);
  }

  async function copyText() {
    try {
      await navigator.clipboard.writeText(textarea.value);
      return true;
    } catch {
      textarea.select();
      return document.execCommand("copy");
    }
  }

  async function openShare(done) {
    const data = canShareFile(file) ? { files: [file], text: textarea.value } : { text: textarea.value };
    try {
      await navigator.share(data);
      say(done);
    } catch (error) {
      if (error.name !== "AbortError") say("共有できませんでした。「画像を保存」から投稿してください。");
    }
  }

  const actions = {
    save() {
      saveImage();
      say("画像を保存しました。");
    },
    async copy() {
      say((await copyText()) ? "投稿文をコピーしました。" : "コピーできませんでした。文を選んでコピーしてください。");
    },
    share() {
      openShare("共有しました。");
    },
    x() {
      if (isPhone && canShareFile(file)) {
        say("共有メニューで X を選んでください。");
        openShare("おつかれさま。よくがんばったのう!");
        return;
      }
      // Web から X へ画像は渡せないので、画像は保存し、文だけ入れて開く
      saveImage();
      window.open("https://x.com/intent/post?text=" + encodeURIComponent(textarea.value), "_blank", "noopener");
      say("画像を保存し、X の投稿画面を開きました。保存した画像を添えて投稿してください。");
    },
    instagram() {
      // Instagram は投稿文を受け取れないことが多いので、文はコピーしておく
      const copied = copyText();
      if (isPhone && canShareFile(file)) {
        openShare("文は Instagram の投稿画面で貼り付けてください。");
      } else {
        saveImage();
        window.open("https://www.instagram.com/", "_blank", "noopener");
      }
      copied.then((ok) => say(ok ? "投稿文をコピーしました。Instagram で画像を選び、文を貼り付けてください。" : "Instagram で画像を選び、投稿文は下の欄からコピーしてください。"));
    },
    reset() {
      Object.keys(state.moved).filter((key) => key.startsWith(`${state.size}/${state.template}/`)).forEach((key) => delete state.moved[key]);
      refresh();
    },
    rewrite() {
      edited = false;
      writeText();
    },
  };

  root.addEventListener("click", (e) => {
    const button = e.target.closest("button");
    if (!button) return;
    if (button.dataset.move) nudge(...button.dataset.move.split(",").map(Number));
    const act = button.dataset.do;
    if (!act) return;
    if (["save", "share", "x", "instagram"].includes(act) && !file) {
      say("画像を準備しています。少し待って、もう一度押してください。");
      return;
    }
    actions[act]();
  });

  root.addEventListener("input", (e) => {
    const { field: name, kind, item } = e.target.dataset;
    if (kind) {
      state[kind] = Object.keys(ITEMS).filter((key) => (key === item ? e.target.checked : state[kind].includes(key)));
    } else if (name === "selected") {
      selected = e.target.value;
    } else if (name === "scale") {
      if (selected) change(selected, { scale: Number(e.target.value) });
      return;
    } else if (name) {
      state[name] = name === "name" || name === "message" ? e.target.value.trim() : e.target.value;
    } else {
      return;
    }
    if (name === "size") loadPicture();
    refresh();
    writeText();
  });

  paintTools();
  writeText();
  loadPicture();
  // サイトのフォントが届いたら描き直す
  document.fonts?.load(`900 34px "Zen Maru Gothic"`, "まなびの森").then(draw, () => {});
}
