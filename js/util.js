/* 全ページ共通の小さな部品 */

/** サイト独自のアイコン(img/icon/ の中のファイル名を渡す) */
function icon(name) {
  return `<img class="icon" src="img/icon/${name}.svg" alt="">`;
}

/* 難易度(見本・用語・図解で共通)。1 やさしい / 2 ふつう / 3 むずかしい */
const DIFFICULTIES = { 1: "やさしい", 2: "ふつう", 3: "むずかしい" };

/** difficulty があればその値、なければ 基礎=1、応用=2 */
function difficultyOf(item) {
  return item.difficulty || HARD_SAMPLES[item.id] || (item.level === "応用" ? 2 : 1);
}

/* 難易度3の見本(js/data.js に difficulty を書いていないもの) */
const HARD_SAMPLES = Object.fromEntries(
  ["js-xray-card", "js-view-transition", "js-drag-card", "html-custom-element", "html-declarative-shadow-dom", "html-drag-and-drop",
    "html-contenteditable", "js-mutation-observer", "js-abort-fetch", "js-iterator-helpers", "js-debounce-throttle", "js-promise-combinators",
    "css-anchor-positioning", "css-cascade-layers", "css-at-property", "css-scroll-animation", "css-subgrid"].map((id) => [id, 3])
);

/** 難易度の表示 */
function difficultyBadge(item) {
  const n = difficultyOf(item);
  return `<span class="badge badge-difficulty-${n}">${`<img src="img/icon/star.svg" alt="">`.repeat(n)}${DIFFICULTIES[n]}</span>`;
}

/** 文字をHTMLに安全に埋め込む */
function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/**
 * 一覧のカードなどの短い文を HTML にする。\( … \) の数式は、temml を読みこんだページでは数式として、
 * 読みこんでいないページでは中身の文字だけにして出す(生の \( \) が見えないようにする)
 */
function cardText(text) {
  const source = String(text);
  let html = "";
  let from = 0;
  for (const match of source.matchAll(/\\\[([\s\S]+?)\\\]|\\\(([\s\S]+?)\\\)/g)) {
    html += escapeHtml(source.slice(from, match.index));
    const tex = match[1] !== undefined ? match[1] : match[2];
    try {
      html += typeof temml !== "undefined" ? temml.renderToString(tex, { displayMode: false }) : escapeHtml(tex);
    } catch {
      html += escapeHtml(tex);
    }
    from = match.index + match[0].length;
  }
  return html + escapeHtml(source.slice(from));
}
