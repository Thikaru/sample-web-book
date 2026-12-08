/* =========================================================
 * 説明ページの共通の型(見本・用語で使う)
 * ---------------------------------------------------------
 * 1 ひとこと → 2 くわしい説明 → 3 例とたしかめ方 → 4 さわれる見本 → 5 応用 → 6 関連
 * 3〜5 は、内容があるときだけ表示する。
 * ========================================================= */

/** 応用の中身(js/advanced.js)。無ければ空 */
function advancedHtml(data) {
  if (!data) return "";
  const pairs = (items, a, b) => items.map(([x, y]) => `<div><dt><span>${a}</span>${escapeHtml(x)}</dt><dd><span>${b}</span>${escapeHtml(y)}</dd></div>`).join("");
  return `
    ${data.whatIf ? `<h3>${icon("bulb")}こんなときは、どうなる?</h3><dl class="advanced-pairs">${pairs(data.whatIf, "Q", "A")}</dl>` : ""}
    ${data.stumbles ? `<h3>${icon("warning")}つまずきやすいところ</h3><dl class="advanced-pairs is-stumble">${pairs(data.stumbles, "困った", "直し方")}</dl>` : ""}
    ${data.combos ? `<h3>${icon("puzzle")}組み合わせると、こんなことも</h3><ul class="advanced-list">${data.combos.map(([text, href]) => `<li>${escapeHtml(text)}${href ? ` <a href="${href}">見てみる</a>` : ""}</li>`).join("")}</ul>` : ""}
    ${data.field ? `<h3>${icon("rocket")}実際の現場では</h3><ul class="advanced-list">${data.field.map((text) => `<li>${escapeHtml(text)}</li>`).join("")}</ul>` : ""}`;
}

/**
 * @param root 表示する場所
 * @param page { meta, title, sub, short, lead, more, moreHtml, points, uses, figure,
 *               example, handson, demo, advanced, related: [{ href, icon, label }], learned }
 */
function renderDetail(root, page) {
  const list = (items) => items.map((x) => `<li>${escapeHtml(x)}</li>`).join("");
  const figure = page.figure
    ? `<figure><img src="img/guide/${page.figure[0]}" alt="${escapeHtml(page.figure[1])}"><figcaption>図: ${escapeHtml(page.title)}</figcaption></figure>`
    : "";

  const parts = [
    ["more", "くわしい説明", "read", `
      <p>${escapeHtml(page.lead)}</p>
      ${figure}
      ${(page.more || []).map(([heading, ...texts]) => `<h3>${escapeHtml(heading)}</h3>${texts.map((t) => (t.image ? `<figure><img src="img/guide/${t.image}" alt="${escapeHtml(t.alt)}"><figcaption>図: ${escapeHtml(heading)}</figcaption></figure>` : `<p>${escapeHtml(t)}</p>`)).join("")}`).join("")}
      ${page.moreHtml ? `<div class="deep-dive-body">${page.moreHtml}</div>` : ""}
      <div class="detail-points"><h3>${crowlFace()}クロウル先生のポイント</h3><ul class="sample-points">${list(page.points)}</ul></div>`],
    (page.uses || page.example || page.handson) && ["uses", "例とたしかめ方", "bulb", `
      ${page.uses ? `<h3>どんなときに使われている?</h3><ul class="detail-uses">${list(page.uses)}</ul>` : ""}
      ${page.example ? `<h3>書き方の例</h3><pre class="term-example"><code>${escapeHtml(page.example)}</code></pre>` : ""}
      ${page.handson ? `<div class="handson"><h3>${icon("pencil")}${escapeHtml(page.handson.title)}</h3><ol>${list(page.handson.steps)}</ol></div>` : ""}`],
    page.demo && ["demo", "さわれる見本", "flask", `<p>コードの文字や数字を変えると、結果がすぐに変わります。</p><div class="detail-editor"></div>`],
    page.advanced && ["advanced", "応用", "rocket", advancedHtml(page.advanced)],
    page.related.length && ["related", "つぎに読むなら", "link", `
      <ul class="detail-related">${page.related.map((x) => `<li><a href="${x.href}"><img src="img/icon/${x.icon}.svg" alt="">${escapeHtml(x.label)}</a></li>`).join("")}</ul>`],
  ].filter(Boolean);

  root.innerHTML = `
    <div class="sample-head">
      <div class="card-meta">${page.meta}</div>
      <h1 class="page-title">${escapeHtml(page.title)}</h1>
      ${page.sub ? `<p class="detail-sub">${escapeHtml(page.sub)}</p>` : ""}
    </div>
    <section class="detail-short">${crowlFace({ mood: "happy" })}<div><h2>ひとことで言うと</h2><p>${escapeHtml(page.short)}</p></div></section>
    <nav class="detail-jump" aria-label="このページの内容">${parts.map(([key, label]) => `<button type="button" data-to="detail-${key}">${label}</button>`).join("")}</nav>
    ${parts.map(([key, label, name, html]) => `<section class="detail-box" id="detail-${key}"><h2>${icon(name)}${label}</h2>${html}</section>`).join("")}
    <p class="detail-done"><button type="button" class="learned-btn"></button></p>`;

  root.querySelector(".detail-jump").addEventListener("click", (e) => {
    const to = e.target.closest("button")?.dataset.to;
    if (to) document.getElementById(to).scrollIntoView({ behavior: "smooth" });
  });

  const button = root.querySelector(".learned-btn");
  const paint = (done) => {
    button.classList.toggle("is-learned", done);
    button.innerHTML = done ? icon("check") + page.learned.yes : icon("circle") + page.learned.no;
  };
  paint(page.learned.now());
  button.addEventListener("click", () => {
    const done = page.learned.toggle();
    paint(done);
    recordLearn(page.learned.kind, done);
  });

  if (page.demo) createEditor(root.querySelector(".detail-editor"), page.demo);
  root.querySelectorAll(".detail-short, .detail-box").forEach(explainWords);
  const texts = document.createElement("div");
  root.querySelectorAll(".detail-short, #detail-more, #detail-uses, #detail-advanced").forEach((x) => texts.append(x.cloneNode(true)));
  (document.getElementById("detail-related") || root.querySelector(".detail-done")).insertAdjacentHTML("beforebegin", wordList(texts));
}
