/* =========================================================
 * ホットトピック(最近の出来事を、しくみから説明する記事)
 * ---------------------------------------------------------
 * 新しい記事は、TOPICS 配列の末尾にオブジェクトを1つ足すだけでOK。
 * 一覧(topics.html)・記事(topic.html?id=...)・トップに自動で出る。
 * 書き方の決まりは docs/daily-learning-instructions.md の「ホットトピック」。
 *
 *   id          : URLに使う一意な英数字(ケバブケース)
 *   title       : 記事のタイトル
 *   category    : TOPIC_CATEGORIES のどれか
 *   difficulty  : 難易度 1(やさしい)〜3(むずかしい)
 *   date        : 記事を足した日 YYYY-MM-DD
 *   happened    : 出来事が起きた・発表された日(わかる範囲で YYYY-MM-DD か YYYY-MM)
 *   summary     : ひとことで言うと(1〜2文)
 *   lead        : 何が起きたのか(最初に読む説明)
 *   sections    : [["見出し", "段落", "段落", ...], ...]
 *                 原因 → 何ができる(できてしまう)のか → 使われている技術・悪用の手口 →
 *                 しくみをくわしく → 私たちにできること、の順に、やさしい所からくわしい所へ
 *   points      : おさえたいポイントの配列
 *   sources     : 実際に読んだ情報源 [{ title, url, kind: "公式" | "報道" | "解説" }]
 *                 公式資料があれば必ず入れる。無いときは信頼できる情報源を2つ以上
 *   checked     : 情報源を読んで確かめた日 YYYY-MM-DD
 *   terms       : 関連する用語(js/terms.js)の id の配列(省略可)
 *   samples     : 関連する見本(js/data.js)の id の配列(省略可)
 *
 * 文章はすべて文字としてそのまま表示される(HTMLタグは効かない)。
 * ========================================================= */

const TOPIC_CATEGORIES = [
  "Web・ブラウザ",
  "Web言語",
  "セキュリティ",
  "Unity・ゲーム",
  "AI",
  "開発ツール",
  "クラウド・運用",
];

const TOPICS = [
];

function findTopic(id) {
  return TOPICS.find((t) => t.id === id);
}

/* 「読んだ!」の記録(このブラウザの localStorage にだけ保存) */
const READ_TOPICS_KEY = "sws-read-topics";

function getReadTopicIds() {
  try {
    return JSON.parse(localStorage.getItem(READ_TOPICS_KEY)) || [];
  } catch {
    return [];
  }
}

function toggleReadTopic(id) {
  const ids = getReadTopicIds();
  const next = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
  localStorage.setItem(READ_TOPICS_KEY, JSON.stringify(next));
  return next.includes(id);
}
