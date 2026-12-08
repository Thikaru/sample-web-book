/* 全ページ共通の小さな部品 */

/** サイト独自のアイコン(img/icon/ の中のファイル名を渡す) */
function icon(name) {
  return `<img class="icon" src="img/icon/${name}.svg" alt="">`;
}

/** レベルの表示(アイコンつき) */
function levelLabel(level) {
  return level === "応用" ? icon("rocket") + "応用" : icon("sprout") + "基礎";
}

/** 文字をHTMLに安全に埋め込む */
function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
