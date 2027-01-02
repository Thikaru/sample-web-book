/* =========================================================
 * 見本データ
 * ---------------------------------------------------------
 * 新しい見本を追加するときは、この配列の末尾にオブジェクトを
 * 追加するだけでOK。一覧・詳細・本日の見本・遊び場に自動で反映される。
 *
 *   id       : URLに使う一意な英数字(ケバブケース)
 *   title    : 見本のタイトル
 *   category : "HTML" | "CSS" | "JS" (メインで学ぶ技術)
 *   level    : "基礎" | "応用"
 *   modern   : true にすると「✨最新技術」バッジがつく(省略可)
 *   date     : 追加した日 (YYYY-MM-DD)
 *   summary  : カード一覧に表示する短い説明(1〜2文)
 *   description : 詳細ページに表示する技術の説明
 *   points   : 学びのポイント(箇条書き)
 *   html/css/js : エディタの初期コード
 *
 * 注意: コードはバッククォート(`)で囲むので、コード内で ` や ${ を
 * 使う場合は \` \${ とエスケープすること。
 * ========================================================= */

const SAMPLES = [
  /* =====================================================
   * HTML — 基礎
   * =================================================== */
  {
    id: "html-basic-structure",
    title: "見出しと段落 — HTMLの基本構造",
    category: "HTML",
    level: "基礎",
    date: "2026-06-08",
    summary: "h1〜h3の見出しとp・ul・aタグで、文書の骨組みを作る最初の一歩。",
    description:
      "HTMLは「文書の構造」を表現する言語です。見出し(h1〜h6)は文書の階層を表し、p は段落、ul/li は箇条書き、a はリンクを表します。見た目のためではなく「意味」でタグを選ぶことが、読みやすくアクセシブルなページへの第一歩です。",
    points: [
      "h1 はページに1つ。h2, h3 と階層を飛ばさずに使う",
      "ul(順不同リスト)と ol(順序付きリスト)の使い分け",
      "a タグの href 属性でリンク先を指定する",
    ],
    html: `<h1>はじめてのHTML</h1>
<p>HTMLは文書の<strong>構造</strong>を表す言語です。</p>

<h2>今日学ぶこと</h2>
<ul>
  <li>見出しタグ (h1〜h6)</li>
  <li>段落タグ (p)</li>
  <li>リストタグ (ul / li)</li>
</ul>

<h2>参考リンク</h2>
<p><a href="https://developer.mozilla.org/ja/" target="_blank">MDN Web Docs</a> がおすすめです。</p>`,
    css: `body {
  font-family: sans-serif;
  line-height: 1.8;
  padding: 16px;
}
h1 {
  border-bottom: 3px solid #ff7ab6;
  padding-bottom: 8px;
}`,
    js: ``,
  },

  {
    id: "html-form-parts",
    title: "フォーム部品カタログ — input・select・textarea",
    category: "HTML",
    level: "基礎",
    date: "2026-06-10",
    summary: "テキスト・色・範囲・選択肢…。HTMLだけで使える入力部品を総ざらい。",
    description:
      "フォームはユーザーから情報を受け取る玄関口です。input はtype属性を変えるだけで、テキスト・メール・日付・色・スライダーなど何役もこなします。label の for と input の id を対応させると、ラベルをクリックしても入力欄にフォーカスでき、支援技術にも意味が伝わります。",
    points: [
      "input は type 属性で姿が変わる(text / email / date / color / range など)",
      "label の for 属性と input の id を対応させる",
      "placeholder は「例」を示すもの。ラベルの代わりにしない",
    ],
    html: `<form>
  <p>
    <label for="name">おなまえ</label><br>
    <input type="text" id="name" placeholder="例: ぴかまる">
  </p>
  <p>
    <label for="birthday">たんじょうび</label><br>
    <input type="date" id="birthday">
  </p>
  <p>
    <label for="color">すきな色</label>
    <input type="color" id="color" value="#ff7ab6">
  </p>
  <p>
    <label for="genki">今日の元気度</label><br>
    <input type="range" id="genki" min="0" max="100">
  </p>
  <p>
    <label for="animal">すきな動物</label><br>
    <select id="animal">
      <option>ねこ</option>
      <option>いぬ</option>
      <option>カピバラ</option>
    </select>
  </p>
  <p>
    <label for="memo">ひとこと</label><br>
    <textarea id="memo" rows="3" placeholder="自由に書いてね"></textarea>
  </p>
  <button type="button">そうしん(ダミー)</button>
</form>`,
    css: `body {
  font-family: sans-serif;
  padding: 16px;
}
input, select, textarea {
  font-size: 15px;
  padding: 6px 10px;
  border: 2px solid #f0cfe0;
  border-radius: 8px;
}
label {
  font-weight: bold;
  color: #b05585;
}
button {
  padding: 8px 24px;
  border: none;
  border-radius: 999px;
  background: #ff7ab6;
  color: white;
  font-size: 15px;
  cursor: pointer;
}`,
    js: ``,
  },

  {
    id: "html-table",
    title: "表(テーブル)の正しい作り方",
    category: "HTML",
    level: "基礎",
    date: "2026-06-11",
    summary: "table・thead・tbody・th・tdの役割分担と、しましま模様のスタイリング。",
    description:
      "表は table タグで作りますが、ただ td を並べるのではなく、見出し行は thead + th、データ行は tbody + td と役割で分けるのがポイントです。CSSの border-collapse: collapse で枠線を一本化し、:nth-child(even) で偶数行だけ色を変えると、読みやすい「しましま表」になります。",
    points: [
      "th は「見出しセル」。太字になるだけでなく意味を持つ",
      "border-collapse: collapse で二重線を防ぐ",
      ":nth-child(even) で偶数行だけ選んで色を変えられる",
    ],
    html: `<h1>すきな飲み物ランキング</h1>
<table>
  <thead>
    <tr>
      <th>順位</th>
      <th>飲み物</th>
      <th>票数</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>1位</td><td>いちごみるく</td><td>42票</td></tr>
    <tr><td>2位</td><td>ミルクティー</td><td>35票</td></tr>
    <tr><td>3位</td><td>ラムネ</td><td>28票</td></tr>
    <tr><td>4位</td><td>抹茶ラテ</td><td>21票</td></tr>
  </tbody>
</table>`,
    css: `body {
  font-family: sans-serif;
  padding: 16px;
}
h1 { font-size: 20px; }

table {
  border-collapse: collapse;
  width: 100%;
}
th, td {
  border: 2px solid #ffd3e6;
  padding: 10px 14px;
  text-align: left;
}
thead th {
  background: #ff7ab6;
  color: white;
}
/* 偶数行だけ色を変えて「しましま」に */
tbody tr:nth-child(even) {
  background: #fff0f7;
}`,
    js: ``,
  },

  {
    id: "html-semantic",
    title: "セマンティックHTML — 意味のあるタグで組む",
    category: "HTML",
    level: "基礎",
    date: "2026-06-12",
    summary: "header・nav・main・article・footer。divだらけを卒業してページに意味を与える。",
    description:
      "divでも見た目は作れますが、header(頭)、nav(メニュー)、main(本文)、article(独立した記事)、aside(補足)、footer(足元)という「意味を持つタグ」を使うと、検索エンジンやスクリーンリーダーがページの構造を理解できるようになります。現代のWeb制作では必須の考え方です。",
    points: [
      "main はページに1つだけ",
      "article は「単体で成立するまとまり」に使う",
      "見た目はCSSの仕事、意味はHTMLの仕事、と分業する",
    ],
    html: `<header>
  <strong>🍰 スイーツブログ</strong>
  <nav>
    <a href="#">ホーム</a>
    <a href="#">レシピ</a>
    <a href="#">お店めぐり</a>
  </nav>
</header>

<main>
  <article>
    <h1>いちご大福を作ってみた</h1>
    <p>もちもちの皮に甘酸っぱいいちご。意外とかんたんでした!</p>
  </article>
  <aside>
    <h2>人気の記事</h2>
    <p>プリンの黄金比を探る旅</p>
  </aside>
</main>

<footer>© 2026 スイーツブログ</footer>`,
    css: `body {
  font-family: sans-serif;
  margin: 0;
}
/* 各エリアに色をつけて「構造」を見えるようにする */
header {
  background: #ffe0ef;
  padding: 12px 16px;
  display: flex;
  justify-content: space-between;
}
nav a {
  margin-left: 10px;
  color: #d14d8b;
}
main {
  display: flex;
  gap: 12px;
  padding: 16px;
}
article {
  flex: 2;
  background: #fff7ee;
  border-radius: 12px;
  padding: 16px;
}
aside {
  flex: 1;
  background: #eefaf5;
  border-radius: 12px;
  padding: 16px;
}
footer {
  background: #f3edff;
  text-align: center;
  padding: 10px;
}
h1 { font-size: 20px; margin-top: 0; }
h2 { font-size: 15px; margin-top: 0; }`,
    js: ``,
  },

  /* =====================================================
   * HTML — 応用
   * =================================================== */
  {
    id: "html-details-accordion",
    title: "JSゼロのアコーディオン — details / summary",
    category: "HTML",
    level: "応用",
    date: "2026-06-18",
    summary: "クリックで開閉するQ&AをHTMLだけで。name属性を揃えると1つだけ開く排他式にも。",
    description:
      "details と summary を使うと、JavaScriptを1行も書かずに開閉できるアコーディオンが作れます。さらに複数の details に同じ name 属性をつけると「1つ開くと他が閉じる」排他式アコーディオンになります(この name 属性は2024年に全主要ブラウザ対応になった比較的新しい機能です)。",
    points: [
      "summary が「クリックする見出し」、それ以外が開閉される中身",
      "open 属性をつけると最初から開いた状態になる",
      "同じ name をつけると1つしか開かない排他式になる(2024年〜)",
    ],
    html: `<h1>よくある質問</h1>

<details name="faq" open>
  <summary>Q. このサイトは無料ですか?</summary>
  <p>A. はい、ぜんぶ無料です!</p>
</details>

<details name="faq">
  <summary>Q. JavaScriptを使っていますか?</summary>
  <p>A. いいえ、この開閉はHTMLだけで動いています。</p>
</details>

<details name="faq">
  <summary>Q. 1つ開くと他が閉じるのはなぜ?</summary>
  <p>A. 同じ name 属性をつけているからです。</p>
</details>`,
    css: `body {
  font-family: sans-serif;
  padding: 16px;
}
h1 { font-size: 20px; }

details {
  border: 2px solid #ffd3e6;
  border-radius: 12px;
  margin-bottom: 10px;
  overflow: hidden;
}
summary {
  cursor: pointer;
  padding: 12px 16px;
  background: #fff0f7;
  font-weight: bold;
  color: #c2447e;
}
details[open] summary {
  background: #ff7ab6;
  color: white;
}
details p {
  margin: 0;
  padding: 12px 16px;
}`,
    js: ``,
  },

  {
    id: "html-dialog-modal",
    title: "dialogタグで本格モーダル",
    category: "HTML",
    level: "応用",
    date: "2026-06-19",
    summary: "showModal()を呼ぶだけで、フォーカス管理もEscキーも背景も面倒を見てくれる。",
    description:
      "昔はモーダル(画面に重なるダイアログ)を作るのに大量のJSが必要でしたが、今は dialog タグに任せられます。showModal() で開くと、背景の操作をブロックし、Escキーで閉じ、フォーカスも閉じ込めてくれます。背景の暗幕は ::backdrop 疑似要素でスタイリングできます。dialogは2022年から全主要ブラウザで使えます。",
    points: [
      "dialog.showModal() でモーダルとして開く(show()は非モーダル)",
      "::backdrop で背景の暗幕をデザインできる",
      "form method=\"dialog\" のボタンで閉じられる(JS不要)",
    ],
    html: `<h1>dialogタグのデモ</h1>
<button id="openBtn">📮 メッセージを開く</button>

<dialog id="myDialog">
  <h2>こんにちは!</h2>
  <p>これは dialog タグで作ったモーダルです。<br>
  Escキーでも閉じられます。</p>
  <form method="dialog">
    <button>とじる</button>
  </form>
</dialog>`,
    css: `body {
  font-family: sans-serif;
  padding: 16px;
}
button {
  font-size: 15px;
  padding: 10px 24px;
  border: none;
  border-radius: 999px;
  background: #9a7bff;
  color: white;
  cursor: pointer;
}
dialog {
  border: none;
  border-radius: 16px;
  padding: 24px 32px;
  box-shadow: 0 20px 50px rgba(0,0,0,0.25);
}
/* モーダルの後ろの暗幕 */
dialog::backdrop {
  background: rgba(154, 123, 255, 0.35);
  backdrop-filter: blur(3px);
}`,
    js: `const dialog = document.querySelector("#myDialog");
const openBtn = document.querySelector("#openBtn");

openBtn.addEventListener("click", () => {
  dialog.showModal(); // モーダルとして開く
});`,
  },

  {
    id: "html-popover",
    title: "popover属性 — JSゼロでポップアップ",
    category: "HTML",
    level: "応用",
    modern: true,
    date: "2026-07-04",
    summary: "属性を2つ書くだけでポップオーバー完成。2024年4月から主要ブラウザで使える注目機能。",
    description:
      "要素に popover 属性、ボタンに popovertarget 属性を書くだけで、開閉・外側クリックで閉じる・Escで閉じる・最前面表示を全部ブラウザがやってくれます。MDN では Baseline の「Widely available」とされ、2024年4月から主要ブラウザで使えるようになった、いま注目のHTML機能です。",
    points: [
      "popover 属性 + popovertarget 属性のペアで動く(JS不要)",
      "外側クリックやEscキーで自動的に閉じる(light dismiss)",
      "MDN では、2024年4月から主要ブラウザで使える Baseline の「Widely available」とされている",
    ],
    html: `<h1>Popover APIのデモ</h1>

<button popovertarget="menu">🍔 メニューをひらく</button>

<div id="menu" popover>
  <strong>きょうのメニュー</strong>
  <ul>
    <li>🍓 いちごパフェ</li>
    <li>🍮 とろけるプリン</li>
    <li>🧋 タピオカミルクティー</li>
  </ul>
  <p>外側をクリックすると閉じるよ</p>
</div>`,
    css: `body {
  font-family: sans-serif;
  padding: 16px;
}
button {
  font-size: 15px;
  padding: 10px 24px;
  border: none;
  border-radius: 999px;
  background: #ff7ab6;
  color: white;
  cursor: pointer;
}
/* popover本体のデザイン */
[popover] {
  border: 3px solid #ffd3e6;
  border-radius: 16px;
  padding: 18px 24px;
  box-shadow: 0 16px 40px rgba(255, 122, 182, 0.3);
}
[popover] p {
  color: #b08db5;
  font-size: 12px;
  margin-bottom: 0;
}
ul { padding-left: 20px; }`,
    js: ``,
  },

  /* =====================================================
   * CSS — 基礎
   * =================================================== */
  {
    id: "css-flexbox-center",
    title: "Flexboxで上下左右中央寄せ",
    category: "CSS",
    level: "基礎",
    date: "2026-06-09",
    summary: "たった3行のCSSで要素をど真ん中に。レイアウトの定番テクニック。",
    description:
      "display: flex を親要素に指定すると、子要素の並べ方を柔軟にコントロールできます。justify-content は主軸(横)方向、align-items は交差軸(縦)方向の揃え方を決めます。この2つを center にするだけで、長年CSSの難問だった「上下左右の中央寄せ」が一瞬で実現できます。",
    points: [
      "display: flex は「親」に指定する",
      "justify-content: center → 横方向の中央寄せ",
      "align-items: center → 縦方向の中央寄せ",
    ],
    html: `<div class="container">
  <div class="box">ど真ん中!</div>
</div>`,
    css: `.container {
  display: flex;
  justify-content: center; /* 横方向 */
  align-items: center;     /* 縦方向 */
  height: 240px;
  background: #fff0f7;
  border: 2px dashed #ff7ab6;
  border-radius: 12px;
}

.box {
  background: #ff7ab6;
  color: white;
  padding: 20px 32px;
  border-radius: 8px;
  font-size: 20px;
  font-family: sans-serif;
}`,
    js: ``,
  },

  {
    id: "css-button-hover",
    title: "ホバーで変化するボタン",
    category: "CSS",
    level: "基礎",
    date: "2026-06-13",
    summary: ":hover と transition で、マウスを乗せるとふわっと反応するボタンを作る。",
    description:
      ":hover はマウスが乗ったときだけ適用される疑似クラスです。色や位置をいきなり切り替えると不自然なので、transition を組み合わせて「変化にかかる時間」を指定します。transform: translateY() で少し浮き上がらせ、box-shadow で影を強くすると、押したくなるボタンになります。",
    points: [
      "transition は「変化前」の状態(通常時)に書く",
      "transform は再描画コストが低く、アニメーションに最適",
      "cursor: pointer でクリックできることを伝える",
    ],
    html: `<div class="stage">
  <button class="btn">ホバーしてみて!</button>
</div>`,
    css: `.stage {
  display: flex;
  justify-content: center;
  padding: 60px 0;
}

.btn {
  font-size: 18px;
  padding: 14px 36px;
  border: none;
  border-radius: 999px;
  color: white;
  background: linear-gradient(135deg, #ff7ab6, #9a7bff);
  box-shadow: 0 4px 12px rgba(255, 122, 182, 0.4);
  cursor: pointer;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.btn:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 24px rgba(255, 122, 182, 0.5);
}

.btn:active {
  transform: translateY(-1px);
}`,
    js: ``,
  },

  {
    id: "css-card-design",
    title: "影と角丸で作るカードUI",
    category: "CSS",
    level: "基礎",
    date: "2026-06-14",
    summary: "border-radius と box-shadow で、今どきのカードデザインを作る。",
    description:
      "カードUIは現代のWebデザインの基本パーツです。border-radius で角を丸め、box-shadow でふんわりした影をつけると「浮いている」ように見えます。影は「濃く小さく」より「薄く大きく」のほうが自然です。overflow: hidden を使うと、画像などの子要素も角丸に収まります。",
    points: [
      "box-shadow: x移動 y移動 ぼかし 色 の順で指定",
      "影の色は真っ黒ではなく rgba() で透明度を下げる",
      "overflow: hidden で子要素を角丸内に収める",
    ],
    html: `<div class="card">
  <div class="card-image"></div>
  <div class="card-body">
    <h2>カードタイトル</h2>
    <p>影と角丸だけで、ぐっと今どきの見た目になります。</p>
    <span class="tag">CSS</span>
  </div>
</div>`,
    css: `body {
  display: flex;
  justify-content: center;
  padding: 32px;
  background: #fff7ee;
  font-family: sans-serif;
}

.card {
  width: 280px;
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 8px 24px rgba(74, 63, 94, 0.15);
}

.card-image {
  height: 120px;
  background: linear-gradient(135deg, #ffd43b, #ff7ab6);
}

.card-body {
  padding: 20px;
}

.card-body h2 {
  margin: 0 0 8px;
  font-size: 18px;
}

.card-body p {
  margin: 0 0 12px;
  color: #8a7f9e;
  font-size: 14px;
  line-height: 1.6;
}

.tag {
  display: inline-block;
  background: #fff0f7;
  color: #ff7ab6;
  font-size: 12px;
  padding: 4px 10px;
  border-radius: 999px;
}`,
    js: ``,
  },

  {
    id: "css-grid-gallery",
    title: "CSS Gridでギャラリーレイアウト",
    category: "CSS",
    level: "基礎",
    date: "2026-06-15",
    summary: "行と列を同時に扱えるGridで、タイルが敷き詰められたギャラリーを作る。",
    description:
      "Flexboxが「1方向の並び」を得意とするのに対し、Gridは「行と列の2次元」を一度に設計できます。grid-template-columns: repeat(3, 1fr) で等幅3列が完成し、gap で隙間を一括指定。さらに grid-column: span 2 のように書くと、特定のタイルだけ2列分に広げられます。",
    points: [
      "repeat(3, 1fr) = 「1frを3回」→ 等幅3列",
      "gap ひとつで縦横の隙間をまとめて指定",
      "span 2 で「2マスぶん」に広げられる",
    ],
    html: `<div class="gallery">
  <div class="tile wide">🍓</div>
  <div class="tile">🍰</div>
  <div class="tile">🧁</div>
  <div class="tile">🍩</div>
  <div class="tile wide">🍮</div>
  <div class="tile">🍪</div>
</div>`,
    css: `.gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr); /* 等幅3列 */
  gap: 12px;
  padding: 16px;
}

.tile {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100px;
  font-size: 40px;
  border-radius: 16px;
  background: linear-gradient(135deg, #fff0f7, #f3edff);
  border: 2px solid #ffd3e6;
}

/* 2列ぶんに広がるタイル */
.wide {
  grid-column: span 2;
  background: linear-gradient(135deg, #ffe8d1, #fff3c4);
  border-color: #ffd8a8;
}`,
    js: ``,
  },

  {
    id: "css-keyframes-animation",
    title: "@keyframesでぷるぷるアニメーション",
    category: "CSS",
    level: "基礎",
    date: "2026-06-16",
    summary: "はずむ・ゆれる・まわる。keyframesで動きを定義してキャラを踊らせよう。",
    description:
      "@keyframes は「アニメーションの台本」です。0%から100%までの間にどう変化するかを書き、animation プロパティで要素に割り当てます。infinite で無限ループ、animation-delay をずらせば、同じ動きでもキャラごとにタイミングの違う楽しい群舞になります。",
    points: [
      "@keyframes 名前 { 0% {...} 100% {...} } で台本を書く",
      "animation: 名前 時間 easing 回数 の順で指定",
      "animation-delay をずらすと群舞になる",
    ],
    html: `<div class="stage">
  <span class="chara">🐰</span>
  <span class="chara">🐻</span>
  <span class="chara">🐱</span>
  <span class="chara">🐼</span>
</div>`,
    css: `.stage {
  display: flex;
  justify-content: center;
  gap: 20px;
  padding: 70px 0;
}

.chara {
  font-size: 48px;
  animation: bounce 1s ease-in-out infinite;
}

/* 1匹ずつタイミングをずらす */
.chara:nth-child(2) { animation-delay: 0.15s; }
.chara:nth-child(3) { animation-delay: 0.3s; }
.chara:nth-child(4) { animation-delay: 0.45s; }

@keyframes bounce {
  0%, 100% {
    transform: translateY(0) scale(1, 1);
  }
  30% {
    transform: translateY(-30px) scale(0.95, 1.05);
  }
  60% {
    transform: translateY(0) scale(1.05, 0.9);
  }
}`,
    js: ``,
  },

  /* =====================================================
   * CSS — 応用
   * =================================================== */
  {
    id: "css-glassmorphism",
    title: "すりガラスのカード — backdrop-filter",
    category: "CSS",
    level: "応用",
    date: "2026-06-20",
    summary: "背景を曇らせる「グラスモーフィズム」。こだわり系サイトの定番演出。",
    description:
      "backdrop-filter: blur() は「要素の後ろにあるもの」をぼかすプロパティです。半透明の白背景 + blur + 細い白ボーダーを組み合わせると、すりガラス(グラスモーフィズム)の質感になります。AppleのUIをはじめ、最近のこだわったWebサイトで頻出の演出です。",
    points: [
      "backdrop-filter は「自分の後ろ」に効く(filterは自分自身)",
      "background: rgba(255,255,255,0.2) など半透明と組み合わせる",
      "境界に薄い白ボーダーを足すとガラス感が増す",
    ],
    html: `<div class="scene">
  <div class="ball ball-1"></div>
  <div class="ball ball-2"></div>
  <div class="glass">
    <h2>Glassmorphism</h2>
    <p>後ろの丸がすりガラス越しに見えます</p>
  </div>
</div>`,
    css: `.scene {
  position: relative;
  height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #ffd6ea, #d9e8ff);
  overflow: hidden;
  font-family: sans-serif;
}

.ball {
  position: absolute;
  border-radius: 50%;
}
.ball-1 {
  width: 140px; height: 140px;
  background: #ff7ab6;
  top: 20px; left: 60px;
}
.ball-2 {
  width: 100px; height: 100px;
  background: #9a7bff;
  bottom: 30px; right: 80px;
}

.glass {
  position: relative;
  padding: 24px 40px;
  border-radius: 20px;
  text-align: center;
  /* ここがすりガラスの正体 */
  background: rgba(255, 255, 255, 0.25);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.6);
  box-shadow: 0 8px 32px rgba(80, 60, 120, 0.2);
}

.glass h2 { margin: 0 0 6px; color: #4a3f5e; }
.glass p { margin: 0; color: #6d6187; font-size: 13px; }`,
    js: ``,
  },

  {
    id: "css-scroll-snap",
    title: "スクロールスナップでカルーセル",
    category: "CSS",
    level: "応用",
    date: "2026-06-21",
    summary: "スクロールが「ピタッ」と止まる。JSなしで作るスワイプカルーセル。",
    description:
      "scroll-snap-type を親に、scroll-snap-align を子に指定すると、スクロールを離したとき要素が「ピタッ」と定位置に吸い付きます。スマホのスワイプカルーセルや縦のフルページスクロールが、JavaScriptなしで実現できます。mandatory は必ず吸着、proximity は近いときだけ吸着します。",
    points: [
      "親: scroll-snap-type: x mandatory(横方向・必ず吸着)",
      "子: scroll-snap-align: center(中央に吸着)",
      "横スクロールして手を離すと吸い付くのを確かめよう",
    ],
    html: `<p class="hint">👉 横にスクロールしてみて!</p>
<div class="carousel">
  <div class="slide s1">1</div>
  <div class="slide s2">2</div>
  <div class="slide s3">3</div>
  <div class="slide s4">4</div>
</div>`,
    css: `body { font-family: sans-serif; }
.hint { text-align: center; color: #a294b8; }

.carousel {
  display: flex;
  gap: 16px;
  overflow-x: auto;
  padding: 10px 15%;
  /* スクロールを離すと吸着する */
  scroll-snap-type: x mandatory;
}

.slide {
  flex: 0 0 70%;
  height: 200px;
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 60px;
  color: white;
  /* 各スライドは中央に吸着 */
  scroll-snap-align: center;
}

.s1 { background: #ff7ab6; }
.s2 { background: #ffa94d; }
.s3 { background: #3ec6b5; }
.s4 { background: #9a7bff; }`,
    js: ``,
  },

  {
    id: "css-has-selector",
    title: ":has() — 待望の「親セレクタ」",
    category: "CSS",
    level: "応用",
    modern: true,
    date: "2026-06-24",
    summary: "「チェック済みの子を持つカード」を親ごと装飾。State of CSSで一番愛された機能。",
    description:
      "長年「CSSでは子の状態から親を選べない」のが常識でしたが、:has() がそれを覆しました。.card:has(:checked) と書けば「チェックされた入力を持つカード」を丸ごとスタイリングできます。2023年12月から全主要ブラウザで使えるBaseline機能で、State of CSS 2025調査では最も使われ、最も愛される機能に選ばれました。",
    points: [
      "A:has(B) = 「Bを含むA」を選択できる",
      "JSで付け外ししていたクラスが不要になるケース多数",
      "2023年末からBaseline(全ブラウザ)対応済み",
    ],
    html: `<h1>今日のToDo</h1>
<p>チェックすると、カードごと「完了」の見た目に!</p>

<label class="todo">
  <input type="checkbox">
  <span>牛乳を買う</span>
</label>
<label class="todo">
  <input type="checkbox">
  <span>CSSの勉強</span>
</label>
<label class="todo">
  <input type="checkbox">
  <span>部屋のそうじ</span>
</label>`,
    css: `body { font-family: sans-serif; padding: 16px; }
h1 { font-size: 20px; }
p { color: #a294b8; font-size: 13px; }

.todo {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 16px;
  margin-bottom: 10px;
  border: 2px solid #ffd3e6;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s;
}

input[type="checkbox"] {
  width: 18px;
  height: 18px;
  accent-color: #3ec6b5;
}

/* ここが主役!
   「チェック済みのinputを持つ .todo」を親ごと選ぶ */
.todo:has(:checked) {
  background: #e2f8ee;
  border-color: #3ec6b5;
  text-decoration: line-through;
  color: #2fa877;
  transform: scale(0.98);
}`,
    js: ``,
  },

  {
    id: "css-container-query",
    title: "コンテナクエリ — 置き場所で変わる部品",
    category: "CSS",
    level: "応用",
    modern: true,
    date: "2026-06-25",
    summary: "画面幅ではなく「親の幅」で切り替わるレスポンシブ。右下をつまんで実験!",
    description:
      "メディアクエリは「画面の幅」しか見られませんが、コンテナクエリ(@container)は「親要素の幅」で部品のレイアウトを切り替えられます。同じカード部品がサイドバーでは縦積み、広い場所では横並び、と置き場所に応じて自動で姿を変える——モダンな部品設計の要です。2023年2月から全主要ブラウザ対応のBaseline機能で、2026年5月にはCSS変数を条件にできるスタイルクエリもBaseline入りしました。",
    points: [
      "親に container-type: inline-size を指定して「計測対象」にする",
      "@container (min-width: 400px) { ... } で切り替え",
      "メディアクエリ=画面基準、コンテナクエリ=親基準",
    ],
    html: `<p class="hint">枠の右下をドラッグして広げてみて!</p>

<div class="container">
  <div class="profile">
    <div class="avatar">🐹</div>
    <div class="info">
      <h2>ハムたろう</h2>
      <p>ひまわりの種と回し車が好き。特技は頬袋収納。</p>
    </div>
  </div>
</div>`,
    css: `body { font-family: sans-serif; padding: 16px; }
.hint { color: #a294b8; font-size: 13px; }

.container {
  /* このコンテナの幅を基準にする */
  container-type: inline-size;
  resize: horizontal;  /* 右下をつまんで幅を変えられる */
  overflow: auto;
  width: 260px;
  min-width: 220px;
  max-width: 100%;
  border: 2px dashed #9a7bff;
  border-radius: 16px;
  padding: 12px;
}

.profile {
  display: flex;
  flex-direction: column; /* ふだんは縦積み */
  align-items: center;
  text-align: center;
  gap: 10px;
  background: #f3edff;
  border-radius: 12px;
  padding: 16px;
}

.avatar { font-size: 56px; }
.info h2 { margin: 0 0 4px; font-size: 17px; }
.info p { margin: 0; font-size: 13px; color: #7c6f96; }

/* コンテナが400pxを超えたら横並びに! */
@container (min-width: 400px) {
  .profile {
    flex-direction: row;
    text-align: left;
  }
}`,
    js: ``,
  },

  {
    id: "css-modern-colors",
    title: "oklch() と color-mix() — 新世代の色指定",
    category: "CSS",
    level: "応用",
    modern: true,
    date: "2026-06-26",
    summary: "人の目に自然な色空間oklchと、CSSだけで色を混ぜるcolor-mix。",
    description:
      "oklch() は「明度・彩度・色相」で色を指定する新しい色空間で、色相を回しても明るさが揃って見えるのが特長。デザインシステムのパレット作りに最適です。color-mix() は2色をCSSだけで混ぜられる関数で、ブランド色から「薄い版」「濃い版」を自動生成できます。どちらも2023年に全主要ブラウザ対応済みで、こだわったサイトの配色設計では定番になりつつあります。",
    points: [
      "oklch(明度 彩度 色相) — 色相を変えても明るさが揃う",
      "color-mix(in oklch, 色A, 色B 30%) で混色",
      "ブランド色 + white を混ぜて濃淡パレットを自動生成できる",
    ],
    html: `<h1>oklchで色相だけ回したパレット</h1>
<div class="row">
  <div class="chip c1">0°</div>
  <div class="chip c2">60°</div>
  <div class="chip c3">120°</div>
  <div class="chip c4">200°</div>
  <div class="chip c5">280°</div>
</div>

<h1>color-mixで作る濃淡</h1>
<div class="row">
  <div class="chip m1">+白60%</div>
  <div class="chip m2">+白30%</div>
  <div class="chip m3">もと色</div>
  <div class="chip m4">+黒20%</div>
</div>`,
    css: `body { font-family: sans-serif; padding: 16px; }
h1 { font-size: 15px; color: #7c6f96; }

.row { display: flex; gap: 8px; margin-bottom: 20px; }

.chip {
  flex: 1;
  height: 70px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 12px;
  font-weight: bold;
  text-shadow: 0 1px 2px rgba(0,0,0,0.2);
}

/* 明度と彩度は固定、色相(最後の値)だけ回す */
.c1 { background: oklch(0.72 0.17 0); }
.c2 { background: oklch(0.72 0.17 60); }
.c3 { background: oklch(0.72 0.17 120); }
.c4 { background: oklch(0.72 0.17 200); }
.c5 { background: oklch(0.72 0.17 280); }

/* ブランド色に白や黒を混ぜて濃淡を作る */
.m1 { background: color-mix(in oklch, #ff7ab6, white 60%); }
.m2 { background: color-mix(in oklch, #ff7ab6, white 30%); }
.m3 { background: #ff7ab6; }
.m4 { background: color-mix(in oklch, #ff7ab6, black 20%); }`,
    js: ``,
  },

  {
    id: "css-scroll-animation",
    title: "スクロール連動アニメ — animation-timeline",
    category: "CSS",
    level: "応用",
    modern: true,
    date: "2026-07-05",
    summary: "読了プログレスバーがJSなしで動く。Interop 2026注目の最先端CSS。",
    description:
      "animation-timeline: scroll() を使うと、アニメーションの進行を「時間」ではなく「スクロール量」に連動させられます。ページ上部の読了バーや、スクロールで現れる演出がCSSだけで書けます。Chrome・Safari に続いて、2026年10月の Firefox 159 で主要ブラウザがそろい、MDN では Baseline 2026 の「Newly available」になりました。まだ新しいので、古いブラウザでは動かないことがあります。実戦では「動かなくても困らない演出」に使うのが安全です。",
    points: [
      "animation-timeline: scroll() でスクロール量に連動",
      "従来はJSのscrollイベントが必須だった処理がCSSだけに",
      "2026年10月の Firefox 159 で Baseline(Newly available)になったばかり → 古いブラウザも考えて装飾用途にとどめるのが安全",
    ],
    html: `<div class="progress"></div>

<div class="content">
  <h1>スクロールしてみて! 📜</h1>
  <p>上のバーがスクロール量に合わせて伸びます。</p>
  <p>むかしむかし、あるところにCSSだけでスクロール演出を作れる時代が来ました。</p>
  <p>JavaScriptのscrollイベントを監視して、高さを計算して、styleを書き換えて…という作業はもう不要。</p>
  <p>animation-timeline: scroll() と書くだけで、ブラウザが勝手に同期してくれます。</p>
  <p>パフォーマンスもJSより有利。スクロール処理はブラウザの得意分野だからです。</p>
  <p>ここまで読んだら、バーは満タンのはず! 🎉</p>
</div>`,
    css: `body {
  font-family: sans-serif;
  margin: 0;
}

/* 画面上部に固定した読了バー */
.progress {
  position: fixed;
  top: 0;
  left: 0;
  height: 8px;
  width: 100%;
  background: linear-gradient(90deg, #ff7ab6, #9a7bff, #3ec6b5);
  transform-origin: left;
  transform: scaleX(0);

  /* ここが主役: 時間ではなくスクロールに連動 */
  animation: grow linear;
  animation-timeline: scroll();
}

@keyframes grow {
  to { transform: scaleX(1); }
}

.content {
  padding: 30px 24px 300px;
  line-height: 2;
}`,
    js: ``,
  },

  /* =====================================================
   * JS — 基礎
   * =================================================== */
  {
    id: "js-click-counter",
    title: "クリックカウンター — はじめてのJS",
    category: "JS",
    level: "基礎",
    date: "2026-06-10",
    summary: "ボタンを押すと数字が増える。イベントとDOM操作の最初の一歩。",
    description:
      "JavaScriptの基本は「要素を取得して、イベントに反応して、画面を書き換える」の3ステップです。document.querySelector() で要素を取得し、addEventListener('click', ...) でクリックを待ち受け、textContent で表示を書き換えます。この3つを覚えるだけで、ページが「動き」始めます。",
    points: [
      "querySelector はCSSと同じセレクタで要素を探せる",
      "addEventListener でイベント(クリック等)を待ち受ける",
      "textContent で要素内のテキストを書き換える",
    ],
    html: `<div class="counter">
  <p class="count">0</p>
  <button id="countUp">+1 する</button>
  <button id="reset">リセット</button>
</div>`,
    css: `.counter {
  text-align: center;
  font-family: sans-serif;
  padding: 24px;
}

.count {
  font-size: 64px;
  font-weight: bold;
  color: #ff7ab6;
  margin: 0 0 16px;
}

button {
  font-size: 16px;
  padding: 10px 24px;
  margin: 0 4px;
  border: 2px solid #ff7ab6;
  border-radius: 8px;
  background: white;
  color: #ff7ab6;
  cursor: pointer;
}

button:hover {
  background: #ff7ab6;
  color: white;
}`,
    js: `// 要素を取得する
const countEl = document.querySelector(".count");
const countUpBtn = document.querySelector("#countUp");
const resetBtn = document.querySelector("#reset");

let count = 0;

// クリックされたら count を増やして表示を更新
countUpBtn.addEventListener("click", () => {
  count = count + 1;
  countEl.textContent = count;
});

resetBtn.addEventListener("click", () => {
  count = 0;
  countEl.textContent = count;
});`,
  },

  {
    id: "js-color-changer",
    title: "背景色チェンジャー",
    category: "JS",
    level: "基礎",
    date: "2026-06-11",
    summary: "クリックするたびに背景色がランダムに変わる。style操作と配列の練習。",
    description:
      "JavaScriptから要素の style プロパティを書き換えると、CSSを動的に変更できます。ここでは色の配列から Math.random() でランダムに1色選び、body の背景色に設定しています。Math.floor(Math.random() * 配列.length) は「配列からランダムに選ぶ」定番パターンなので丸ごと覚えると便利です。",
    points: [
      "要素.style.プロパティ名 = 値 でCSSを動的に変更",
      "Math.random() は 0以上1未満のランダムな数を返す",
      "配列[Math.floor(Math.random() * 配列.length)] でランダム選択",
    ],
    html: `<div class="stage">
  <p id="colorName">ボタンを押してみて!</p>
  <button id="changeBtn">色を変える 🎨</button>
</div>`,
    css: `body {
  margin: 0;
  transition: background-color 0.4s ease;
}

.stage {
  text-align: center;
  padding: 60px 20px;
  font-family: sans-serif;
}

#colorName {
  font-size: 24px;
  font-weight: bold;
}

button {
  font-size: 18px;
  padding: 12px 28px;
  border: none;
  border-radius: 8px;
  background: #4a3f5e;
  color: white;
  cursor: pointer;
}`,
    js: `const colors = [
  "#fecaca", "#fed7aa", "#fef08a",
  "#bbf7d0", "#bae6fd", "#ddd6fe", "#fbcfe8",
];

const btn = document.querySelector("#changeBtn");
const label = document.querySelector("#colorName");

btn.addEventListener("click", () => {
  // 配列からランダムに1色選ぶ
  const color = colors[Math.floor(Math.random() * colors.length)];
  document.body.style.backgroundColor = color;
  label.textContent = "今の色: " + color;
});`,
  },

  {
    id: "js-input-mirror",
    title: "入力と連動する画面 — inputイベント",
    category: "JS",
    level: "基礎",
    date: "2026-06-15",
    summary: "名札メーカーで学ぶ、タイプするたびに画面が変わるリアルタイム連動。",
    description:
      "input イベントは、入力欄の内容が変わるたびに発火します。event.target.value(またはinput要素の .value)で今の入力内容を取得し、画面の別の場所に反映すれば「タイプと同時に変わるUI」が作れます。文字数カウンターや検索のリアルタイム絞り込みなど、応用範囲がとても広い基本パターンです。",
    points: [
      "change は確定時、input は1文字ごとに発火する",
      "入力内容は input要素.value で取れる",
      "value.length で文字数も数えられる",
    ],
    html: `<div class="maker">
  <label for="nameInput">名前を入力してね</label><br>
  <input type="text" id="nameInput" maxlength="10" placeholder="10文字まで">
  <p class="counter" id="counter">0 / 10文字</p>

  <div class="plate">
    <span class="plate-name" id="plateName">???</span>
    <span class="plate-sub">の名札</span>
  </div>
</div>`,
    css: `.maker {
  font-family: sans-serif;
  text-align: center;
  padding: 24px;
}

input {
  font-size: 18px;
  padding: 10px 14px;
  border: 2px solid #ffd3e6;
  border-radius: 10px;
  margin-top: 8px;
  text-align: center;
}

.counter {
  font-size: 12px;
  color: #a294b8;
}

.plate {
  display: inline-block;
  margin-top: 12px;
  padding: 24px 48px;
  background: linear-gradient(135deg, #fff0f7, #f3edff);
  border: 3px solid #ff7ab6;
  border-radius: 16px;
}

.plate-name {
  font-size: 32px;
  font-weight: bold;
  color: #ff7ab6;
}

.plate-sub {
  color: #a294b8;
}`,
    js: `const input = document.querySelector("#nameInput");
const plateName = document.querySelector("#plateName");
const counter = document.querySelector("#counter");

// 1文字入力(削除)されるたびに実行される
input.addEventListener("input", () => {
  const text = input.value;

  // 空のときは ??? を表示
  plateName.textContent = text === "" ? "???" : text;
  counter.textContent = text.length + " / 10文字";
});`,
  },

  {
    id: "js-clock-timer",
    title: "動く時計 — setIntervalで繰り返す",
    category: "JS",
    level: "基礎",
    date: "2026-06-16",
    summary: "1秒ごとに現在時刻を描き直すデジタル時計。DateとsetIntervalの入門。",
    description:
      "setInterval(関数, 1000) は「1000ミリ秒ごとに関数を実行し続けて」という命令です。new Date() で現在時刻を取得し、getHours() などで時・分・秒を取り出して毎秒表示し直せば時計になります。padStart(2, \"0\") で「7」を「07」にするのは時刻表示の定番テクニックです。",
    points: [
      "setInterval(fn, ミリ秒) で繰り返し実行",
      "new Date() → getHours() / getMinutes() / getSeconds()",
      "String(n).padStart(2, \"0\") でゼロ埋め2桁に",
    ],
    html: `<div class="clock-box">
  <p class="clock" id="clock">--:--:--</p>
  <p class="greet" id="greet"></p>
</div>`,
    css: `.clock-box {
  font-family: sans-serif;
  text-align: center;
  padding: 50px 20px;
}

.clock {
  font-size: 56px;
  font-weight: bold;
  letter-spacing: 4px;
  color: #4a3f5e;
  margin: 0;
  font-variant-numeric: tabular-nums;
}

.greet {
  font-size: 18px;
  color: #a294b8;
}`,
    js: `const clockEl = document.querySelector("#clock");
const greetEl = document.querySelector("#greet");

function update() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, "0");
  const m = String(now.getMinutes()).padStart(2, "0");
  const s = String(now.getSeconds()).padStart(2, "0");

  clockEl.textContent = h + ":" + m + ":" + s;

  // 時間帯であいさつを変える
  const hour = now.getHours();
  if (hour < 5)       greetEl.textContent = "🌙 よふかしさん?";
  else if (hour < 11) greetEl.textContent = "☀️ おはよう!";
  else if (hour < 18) greetEl.textContent = "🍵 こんにちは!";
  else                greetEl.textContent = "🌆 こんばんは!";
}

update();                 // まず1回すぐ実行
setInterval(update, 1000); // その後は1秒ごと`,
  },

  /* =====================================================
   * JS — 応用
   * =================================================== */
  {
    id: "js-intersection-reveal",
    title: "スクロールでふわっと出現 — IntersectionObserver",
    category: "JS",
    level: "応用",
    date: "2026-06-27",
    summary: "画面に入った要素だけをふわっと表示。こだわり系サイトの必修スクロール演出。",
    description:
      "IntersectionObserver は「要素が画面内に入ったか」を効率よく監視できるAPIです。scrollイベントで毎回位置計算する古い方法と違い、ブラウザが最適なタイミングで教えてくれるので軽量です。画面に入ったら .show クラスをつけ、CSSのtransitionでふわっと表示——モダンなサイトの定番演出です。",
    points: [
      "new IntersectionObserver(callback) で監視役を作る",
      "observer.observe(要素) で監視スタート",
      "entry.isIntersecting が true = 画面に入った合図",
    ],
    html: `<h1>下にスクロールしてね 👇</h1>
<div class="item">🌸 はるのおもいで</div>
<div class="item">🌻 なつのぼうけん</div>
<div class="item">🍁 あきのさんぽ</div>
<div class="item">⛄ ふゆのまほう</div>
<div class="item">🌈 そしてまた、はる</div>`,
    css: `body {
  font-family: sans-serif;
  padding: 20px;
}

h1 {
  font-size: 18px;
  text-align: center;
  color: #a294b8;
  margin-bottom: 260px;
}

.item {
  background: linear-gradient(135deg, #fff0f7, #f3edff);
  border: 2px solid #ffd3e6;
  border-radius: 16px;
  padding: 40px;
  margin-bottom: 180px;
  text-align: center;
  font-size: 22px;

  /* 出現前: 透明で少し下にいる */
  opacity: 0;
  transform: translateY(40px);
  transition: opacity 0.8s ease, transform 0.8s ease;
}

/* 出現後 */
.item.show {
  opacity: 1;
  transform: translateY(0);
}`,
    js: `// 「画面に入ったかどうか」を見張る監視員を作る
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      // 画面に入ったら .show をつける(CSSがふわっとさせる)
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.2 }); // 2割見えたら発火

// すべての .item を監視対象にする
document.querySelectorAll(".item").forEach((item) => {
  observer.observe(item);
});`,
  },

  {
    id: "js-drag-card",
    title: "ドラッグで動かせるカード — Pointer Events",
    category: "JS",
    level: "応用",
    date: "2026-06-28",
    summary: "つかんで、動かして、離す。マウスもタッチも1本のコードで扱える。",
    description:
      "pointerdown(つかむ)→ pointermove(動かす)→ pointerup(離す)の3イベントで、要素のドラッグ移動が作れます。Pointer Events はマウス・タッチ・ペンをまとめて扱える現代的なAPIで、setPointerCapture() を使うと素早いドラッグでポインタがカードの外に出ても追跡が途切れません。",
    points: [
      "pointerdown / pointermove / pointerup の3点セット",
      "setPointerCapture で速いドラッグでも取り逃さない",
      "CSSに touch-action: none を忘れずに(スマホのスクロールと衝突防止)",
    ],
    html: `<p class="hint">🖐 カードをつかんで動かしてみて!</p>
<div class="sticker" id="sticker">🐣</div>`,
    css: `body {
  font-family: sans-serif;
  height: 100vh;
  margin: 0;
  overflow: hidden;
  background: #fdf3e7;
}

.hint {
  text-align: center;
  color: #b3a08f;
}

.sticker {
  position: absolute;
  top: 100px;
  left: 60px;
  width: 110px;
  height: 110px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 56px;
  background: white;
  border-radius: 20px;
  box-shadow: 0 10px 24px rgba(150, 110, 60, 0.25);
  cursor: grab;
  touch-action: none; /* スマホでのスクロールと衝突させない */
}

.sticker.dragging {
  cursor: grabbing;
  transform: scale(1.1) rotate(-5deg);
  box-shadow: 0 20px 40px rgba(150, 110, 60, 0.35);
}`,
    js: `const sticker = document.querySelector("#sticker");
let offsetX = 0;
let offsetY = 0;
let dragging = false;

sticker.addEventListener("pointerdown", (e) => {
  dragging = true;
  // つかんだ位置とカード左上のズレを覚えておく
  offsetX = e.clientX - sticker.offsetLeft;
  offsetY = e.clientY - sticker.offsetTop;
  sticker.setPointerCapture(e.pointerId);
  sticker.classList.add("dragging");
});

sticker.addEventListener("pointermove", (e) => {
  if (!dragging) return;
  sticker.style.left = (e.clientX - offsetX) + "px";
  sticker.style.top = (e.clientY - offsetY) + "px";
});

sticker.addEventListener("pointerup", () => {
  dragging = false;
  sticker.classList.remove("dragging");
});`,
  },

  {
    id: "js-view-transition",
    title: "View Transition API — ぬるっと画面切替",
    category: "JS",
    level: "応用",
    modern: true,
    date: "2026-07-06",
    summary: "startViewTransitionで囲むだけでシャッフルがアニメに。2025年Baseline入りの新星。",
    description:
      "View Transition API を使うと、DOMの書き換えを document.startViewTransition(() => {...}) で包むだけで、変更前後をブラウザが自動でアニメーション補間してくれます。各要素に view-transition-name をつければ、シャッフルしたカードがスーッと移動する演出も数行で完成。同一ページ内のView Transitionは2025年10月にBaseline入りした、いま最も勢いのある新APIのひとつです。",
    points: [
      "document.startViewTransition(DOM更新関数) で包むだけ",
      "view-transition-name が同じ要素同士が補間される",
      "未対応ブラウザにはそのまま実行するフォールバックを書く",
    ],
    html: `<div class="stage">
  <button id="shuffleBtn">🔀 シャッフル!</button>
  <div class="grid" id="grid"></div>
</div>`,
    css: `.stage {
  font-family: sans-serif;
  text-align: center;
  padding: 20px;
}

button {
  font-size: 16px;
  padding: 10px 28px;
  border: none;
  border-radius: 999px;
  background: #9a7bff;
  color: white;
  cursor: pointer;
  margin-bottom: 20px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(3, 90px);
  gap: 12px;
  justify-content: center;
}

.tile {
  height: 90px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 44px;
  background: #fff0f7;
  border: 2px solid #ffd3e6;
  border-radius: 16px;
}

/* 移動アニメの時間を調整 */
::view-transition-group(*) {
  animation-duration: 0.5s;
}`,
    js: `const grid = document.querySelector("#grid");
let tiles = ["🍓", "🍋", "🍇", "🍑", "🥝", "🫐"];

function render() {
  grid.innerHTML = "";
  tiles.forEach(function (emoji) {
    const div = document.createElement("div");
    div.className = "tile";
    div.textContent = emoji;
    // 同じ名前の要素同士が移動アニメで結ばれる
    div.style.viewTransitionName = "tile-" + emoji.codePointAt(0);
    grid.appendChild(div);
  });
}

function shuffle() {
  tiles = tiles.slice().sort(function () {
    return Math.random() - 0.5;
  });

  if (document.startViewTransition) {
    // 対応ブラウザ: 差分をアニメーションしてくれる
    document.startViewTransition(render);
  } else {
    // 未対応ブラウザ: そのまま描き直す
    render();
  }
}

document.querySelector("#shuffleBtn").addEventListener("click", shuffle);
render();`,
  },

  {
    id: "js-xray-card",
    title: "まほうの透けるカード — 動かすと後ろの世界が見える",
    category: "JS",
    level: "応用",
    modern: true,
    date: "2026-07-08",
    summary: "ドラッグで動かせるカードが「のぞき窓」に。カードの部分だけ隠れた絵が透けて見える!",
    description:
      "ドラッグできるカードの部分だけ、カバーの後ろに隠れた絵が見える「のぞき窓」エフェクトです。タネは background-attachment: fixed——背景画像を「要素」ではなく「画面」に固定するプロパティで、カードがどこへ動いても絵は画面に張り付いたまま。だからカードが『絵に穴を開けてのぞいている』ように見えるのです。ドラッグ移動はPointer Eventsで実装しています。",
    points: [
      "background-attachment: fixed = 背景を画面に固定する",
      "カードと同じ絵を画面全体サイズで敷けば「のぞき窓」が完成",
      "iOS の Safari では fixed が効かない(MDN の対応表では、値は受けつけるが効果がない「部分対応」)",
    ],
    html: `<div class="cover">
  <p class="hint">🔍 カードをドラッグしてみて!<br>
  カードの部分だけ、隠れた世界が透けて見えるよ</p>
  <div class="xray-card" id="card">
    <span class="card-label">まほうのカード</span>
  </div>
</div>`,
    css: `body {
  margin: 0;
  font-family: sans-serif;
}

/* 手前のカバー(水玉模様) */
.cover {
  position: relative;
  height: 100vh;
  overflow: hidden;
  background-color: #ffe9f2;
  background-image: radial-gradient(#ffc9df 3px, transparent 3px);
  background-size: 26px 26px;
}

.hint {
  text-align: center;
  padding-top: 30px;
  color: #c2447e;
  font-weight: bold;
  line-height: 1.8;
}

/* のぞき窓カード:
   後ろに隠れている「世界の絵」をグラデーションで描き、
   background-attachment: fixed で"画面に"固定する。
   カードが動いても絵は動かない → 透けて見える! */
.xray-card {
  position: absolute;
  top: 130px;
  left: 40px;
  width: 200px;
  height: 140px;
  border: 5px solid white;
  border-radius: 18px;
  box-shadow: 0 14px 34px rgba(190, 80, 130, 0.35);
  cursor: grab;
  touch-action: none;

  background-image:
    /* 太陽 */
    radial-gradient(circle at 78% 16%,
      #ffd43b 0 34px, rgba(255, 212, 59, 0.4) 46px, transparent 60px),
    /* 雲 */
    radial-gradient(circle at 20% 26%, white 0 16px, transparent 17px),
    radial-gradient(circle at 27% 29%, white 0 21px, transparent 22px),
    radial-gradient(circle at 35% 26%, white 0 14px, transparent 15px),
    /* 丘 */
    radial-gradient(130% 90% at 15% 118%, #7ed491 0 46%, transparent 47%),
    radial-gradient(140% 100% at 90% 122%, #56bd74 0 46%, transparent 47%),
    /* 空 */
    linear-gradient(#7cc7f2, #d5f1ff 75%);
  background-size: 100vw 100vh;
  background-attachment: fixed; /* ← これが魔法の正体 */
}

.xray-card.dragging {
  cursor: grabbing;
  box-shadow: 0 24px 50px rgba(190, 80, 130, 0.45);
}

.card-label {
  position: absolute;
  bottom: -14px;
  left: 50%;
  transform: translateX(-50%);
  background: white;
  color: #c2447e;
  font-size: 11px;
  font-weight: bold;
  padding: 3px 12px;
  border-radius: 999px;
  box-shadow: 0 3px 8px rgba(190, 80, 130, 0.25);
  white-space: nowrap;
}`,
    js: `const card = document.querySelector("#card");
let offsetX = 0;
let offsetY = 0;
let dragging = false;

card.addEventListener("pointerdown", (e) => {
  dragging = true;
  offsetX = e.clientX - card.offsetLeft;
  offsetY = e.clientY - card.offsetTop;
  card.setPointerCapture(e.pointerId);
  card.classList.add("dragging");
});

card.addEventListener("pointermove", (e) => {
  if (!dragging) return;
  card.style.left = (e.clientX - offsetX) + "px";
  card.style.top = (e.clientY - offsetY) + "px";
});

card.addEventListener("pointerup", () => {
  dragging = false;
  card.classList.remove("dragging");
});`,
  },

  /* =====================================================
   * 追加分: HTML基礎の増強
   * =================================================== */
  {
    id: "html-images-figure",
    title: "画像の貼り方 — img・alt・figure",
    category: "HTML",
    level: "基礎",
    date: "2026-06-13",
    summary: "imgタグの正しい使い方と、altテキストが大切な理由。キャプションはfigureで。",
    description:
      "画像は img タグで表示します。src が画像の場所、alt は「画像が見られない人・状況」のための説明文です。alt は読み込み失敗時に表示されるだけでなく、スクリーンリーダーが読み上げ、検索エンジンも参照する超重要属性。キャプション付きの画像は figure と figcaption でセットにすると意味が伝わります。",
    points: [
      "alt は「画像の代わりになる説明文」を書く(飾り画像なら空でOK)",
      "width / height を書くと読み込み中のガタつき(レイアウトシフト)を防げる",
      "figure + figcaption でキャプション付き画像に",
    ],
    html: `<h1>画像の貼り方</h1>

<figure>
  <img
    src="https://picsum.photos/id/237/320/200"
    alt="こちらを見上げる黒い子犬"
    width="320" height="200">
  <figcaption>figcaptionで書いたキャプション🐶</figcaption>
</figure>

<h2>altテキストの働き</h2>
<p>わざと存在しない画像を指定すると…</p>
<img src="nai-gazou.png" alt="altに書いた説明文がここに表示されます">`,
    css: `body {
  font-family: sans-serif;
  padding: 16px;
}
h1 { font-size: 20px; }
h2 { font-size: 16px; margin-top: 24px; }

figure {
  margin: 0;
  display: inline-block;
}

img {
  border-radius: 12px;
  border: 3px solid #ffd3e6;
}

figcaption {
  text-align: center;
  font-size: 13px;
  color: #a294b8;
  margin-top: 6px;
}`,
    js: ``,
  },

  {
    id: "html-class-id",
    title: "classとid — CSSとJSへの橋渡し",
    category: "HTML",
    level: "基礎",
    date: "2026-06-14",
    summary: "「何度でも使えるclass」と「1つだけのid」。命名がすべての土台になる。",
    description:
      "class は要素に「種類の名前」をつける属性で、同じclassを何個でも使えます。id は「固有の名前」で、ページ内に1つだけ。CSSからは .クラス名 / #id名 で選択でき、JSからも querySelector で同じ書き方で取得できます。「見た目のグループ化はclass、唯一の要素の特定はid」と覚えましょう。",
    points: [
      "class = 何度でも使える種類名(半角スペース区切りで複数もOK)",
      "id = ページに1つだけの固有名",
      "CSSでは .class と #id、JSでも同じセレクタで使える",
    ],
    html: `<h1>クラスとidの使い分け</h1>

<!-- 同じ class は何度でも使える -->
<p class="tag">HTML</p>
<p class="tag">CSS</p>
<p class="tag important">JS (2つのclassを併用)</p>

<!-- id はページに1つだけ -->
<p id="special">idを持つ、唯一の特別な要素</p>`,
    css: `body {
  font-family: sans-serif;
  padding: 16px;
}
h1 { font-size: 20px; }

/* .名前 → classを選ぶ */
.tag {
  display: inline-block;
  background: #d9f2ff;
  color: #2f9dc9;
  padding: 6px 16px;
  border-radius: 999px;
  margin-right: 6px;
}

/* classは重ねがけできる */
.important {
  background: #fff3c4;
  color: #c99a06;
  font-weight: bold;
}

/* #名前 → idを選ぶ */
#special {
  border: 3px dashed #ff7ab6;
  border-radius: 12px;
  padding: 12px 16px;
  color: #c2447e;
}`,
    js: ``,
  },

  /* =====================================================
   * 追加分: CSS基礎の増強
   * =================================================== */
  {
    id: "css-selectors-basic",
    title: "CSSセレクタ入門大全",
    category: "CSS",
    level: "基礎",
    date: "2026-06-17",
    summary: "タグ・class・id・子孫・疑似クラス。要素を「狙い撃ち」する基本文法を一気に。",
    description:
      "CSSは「どれに(セレクタ)」「何を(プロパティ)」の2つでできています。タグ名そのまま、.class、#id に加えて、「AとBの間にスペース」で子孫選択、:hover や :nth-child() などの疑似クラスまで、セレクタの基本を1画面にまとめました。セレクタを制する者はCSSを制します。",
    points: [
      "p / .box / #main — 基本3種をまず完璧に",
      "A B(スペース)= Aの中のB、A > B = 直接の子だけ",
      ":nth-child(odd) や :first-child で「何番目」も選べる",
    ],
    html: `<div class="list">
  <p>タグ名セレクタ(p)で全部の段落が茶色</p>
  <p class="pink">.pink で選ばれた段落</p>
  <p id="unique">#unique で選ばれた唯一の段落</p>
</div>

<ul>
  <li>リスト1(奇数行に色)</li>
  <li>リスト2</li>
  <li>リスト3(奇数行に色)</li>
  <li>リスト4</li>
</ul>

<p>ホバーで色が変わる → <a href="#">このリンク</a></p>`,
    css: `body { font-family: sans-serif; padding: 16px; }

/* ① タグ名: すべての p が対象 */
p { color: #8a6d5c; }

/* ② class: .pink を持つ要素だけ */
.pink { color: #ff5fa2; font-weight: bold; }

/* ③ id: #unique の1つだけ */
#unique {
  background: #f3edff;
  padding: 8px 12px;
  border-radius: 8px;
}

/* ④ 子孫セレクタ: ul の中の li */
ul li { list-style: "🍬 "; }

/* ⑤ 疑似クラス: 奇数番目のli */
li:nth-child(odd) { background: #fff0f7; }

/* ⑥ 疑似クラス: マウスが乗った時 */
a { color: #9a7bff; }
a:hover { color: #ff5fa2; background: #fff3c4; }`,
    js: ``,
  },

  {
    id: "css-box-model",
    title: "ボックスモデル — margin・padding・border",
    category: "CSS",
    level: "基礎",
    date: "2026-06-18",
    summary: "全要素は「箱」でできている。内側の余白と外側の余白、境界線の関係を目で見る。",
    description:
      "CSSではすべての要素が「中身 → padding(内側の余白)→ border(枠線)→ margin(外側の余白)」の層でできた箱です。この見本では各層に色をつけて構造を可視化しました。box-sizing: border-box を指定すると「widthはborderまで込みの幅」になり、レイアウト計算が直感的になるため、現代のCSSではほぼ必須の設定です。",
    points: [
      "内側から 中身 → padding → border → margin の4層",
      "margin は透明(親の背景が見える)、padding は自分の背景色が付く",
      "box-sizing: border-box を全要素に指定するのが現代の定番",
    ],
    html: `<div class="outer">
  <span class="label">← ピンク地帯 = margin(外側の余白)</span>
  <div class="box">
    この白い部分が「中身」。
    そのまわりの黄色が padding、
    紫の線が border です。
  </div>
</div>`,
    css: `/* 現代の定番おまじない:
   widthを「border込みの幅」として扱う */
* { box-sizing: border-box; }

body {
  font-family: sans-serif;
  margin: 0;
  padding: 16px;
}

.outer {
  background: #ffd6ea; /* ここが見える範囲 = margin */
  border-radius: 12px;
}

.label {
  font-size: 12px;
  color: #c2447e;
  padding: 6px;
  display: inline-block;
}

.box {
  margin: 28px;             /* 外側の余白 */
  padding: 24px;            /* 内側の余白 */
  border: 6px solid #9a7bff; /* 枠線 */
  background: #fff3c4;      /* paddingに色が付くのが分かる */
  border-radius: 12px;
  line-height: 1.8;
}`,
    js: ``,
  },

  {
    id: "css-position",
    title: "positionの4兄弟 — relative・absolute・sticky・fixed",
    category: "CSS",
    level: "基礎",
    date: "2026-06-19",
    summary: "通知バッジもピタッと付いてくる見出しも、全部positionの仕業。",
    description:
      "position は要素の配置ルールを変えるプロパティです。relative は「本来の位置から少しずらす+絶対配置の基準になる」、absolute は「基準(直近のrelative等)から座標指定」、sticky は「スクロールで画面端に到達したら貼り付く」、fixed は「画面に完全固定」。特に『親にrelative、子にabsolute』はバッジやアイコン重ねの黄金パターンです。",
    points: [
      "親 relative + 子 absolute が重ね配置の黄金パターン",
      "sticky は「スクロールで端に付いたら貼り付く」",
      "top / right / bottom / left とセットで使う",
    ],
    html: `<h1>通知バッジ(relative + absolute)</h1>
<div class="bell">
  🔔
  <span class="badge">3</span>
</div>

<h1>貼り付く見出し(sticky)</h1>
<div class="scroll-area">
  <h2 class="sticky-head">🍰 スイーツの章</h2>
  <p>スクロールしても見出しが上に貼り付きます。</p>
  <p>プリン、ケーキ、シュークリーム…</p>
  <p>まだまだ続く…</p>
  <h2 class="sticky-head">🍹 ドリンクの章</h2>
  <p>次の見出しが来ると入れ替わるのも見どころ。</p>
  <p>ラムネ、ミルクティー、ソーダ…</p>
  <p>おしまい!</p>
</div>`,
    css: `body { font-family: sans-serif; padding: 16px; }
h1 { font-size: 16px; color: #7c6f96; }

/* --- バッジ --- */
.bell {
  position: relative;  /* ← 子のabsoluteの基準になる */
  display: inline-block;
  font-size: 44px;
}
.badge {
  position: absolute;  /* 基準(=bell)からの座標指定 */
  top: -4px;
  right: -10px;
  background: #ff5fa2;
  color: white;
  font-size: 13px;
  font-weight: bold;
  padding: 2px 8px;
  border-radius: 999px;
}

/* --- sticky --- */
.scroll-area {
  height: 190px;
  overflow-y: scroll;
  border: 2px dashed #ffd3e6;
  border-radius: 12px;
  padding: 0 14px;
}
.sticky-head {
  position: sticky; /* スクロールで上端に貼り付く */
  top: 0;
  background: #fff0f7;
  padding: 8px 12px;
  border-radius: 8px;
  font-size: 15px;
  color: #c2447e;
}
p { line-height: 2.2; }`,
    js: ``,
  },

  {
    id: "css-transition-basics",
    title: "transition徹底入門 — 動きの速度曲線レース",
    category: "CSS",
    level: "基礎",
    date: "2026-06-22",
    summary: "ease? linear? ease-in-out? 4匹のレースで速度曲線の違いを体感する。",
    description:
      "transition は「プロパティが変化するときの時間」を指定します。書式は transition: 対象 時間 速度曲線 遅延。速度曲線(timing-function)はease(緩急あり)、linear(一定)、ease-in(加速)、ease-out(減速)で印象が大きく変わります。この見本ではステージにホバーすると4匹が同時にスタートし、曲線ごとの走り方の違いが一目で分かります。",
    points: [
      "transition: 対象 時間 曲線 遅延 の順で指定",
      "ease-out は「素早く始まりゆっくり終わる」= UIで一番人気",
      "ホバーを外した時も逆再生でアニメする",
    ],
    html: `<p class="hint">🏁 下のステージにマウスを乗せるとレース開始!</p>
<div class="stage">
  <div class="runner r1">🐢 linear</div>
  <div class="runner r2">🐇 ease</div>
  <div class="runner r3">🐕 ease-in</div>
  <div class="runner r4">🐈 ease-out</div>
</div>`,
    css: `body { font-family: sans-serif; padding: 16px; }
.hint { color: #a294b8; font-size: 13px; }

.stage {
  border: 2px dashed #ffd3e6;
  border-radius: 12px;
  padding: 14px;
  background:
    linear-gradient(90deg, transparent 0 88%, #fff0f7 88%);
}

.runner {
  width: 120px;
  padding: 8px 10px;
  margin-bottom: 10px;
  background: white;
  border: 2px solid #ffd3e6;
  border-radius: 10px;
  font-size: 13px;
}

/* 同じ2秒でも、速度曲線で走り方が変わる */
.r1 { transition: transform 2s linear; }
.r2 { transition: transform 2s ease; }
.r3 { transition: transform 2s ease-in; }
.r4 { transition: transform 2s ease-out; }

.stage:hover .runner {
  transform: translateX(calc(100% + 140px));
}`,
    js: ``,
  },

  /* =====================================================
   * 追加分: CSSアニメーション
   * =================================================== */
  {
    id: "css-loading-spinner",
    title: "ローディングアニメ詰め合わせ",
    category: "CSS",
    level: "応用",
    date: "2026-06-29",
    summary: "くるくるスピナー・ぴょこぴょこドット・波紋。読み込み演出3種盛り。",
    description:
      "「読み込み中」の演出は、待ち時間のストレスを和らげる大切なUIです。定番のスピナーは『borderの一辺だけ色を変えた円をrotateで回す』だけ。ドットは同じアニメをanimation-delayでずらし、波紋はscaleとopacityを同時に変化させます。どれも@keyframes+transformの組み合わせで、GPUで処理されるためとても軽量です。",
    points: [
      "スピナー = border 1辺だけ着色した円 + rotate",
      "ドット = 同じ動きを animation-delay でずらすだけ",
      "transform / opacity のアニメはGPU処理で軽い",
    ],
    html: `<div class="row">
  <div class="demo">
    <div class="spinner"></div>
    <p>スピナー</p>
  </div>
  <div class="demo">
    <div class="dots">
      <span></span><span></span><span></span>
    </div>
    <p>ドット</p>
  </div>
  <div class="demo">
    <div class="ripple"></div>
    <p>波紋</p>
  </div>
</div>`,
    css: `body { font-family: sans-serif; }
.row {
  display: flex;
  justify-content: center;
  gap: 40px;
  padding: 40px 0;
}
.demo { text-align: center; }
.demo p { color: #a294b8; font-size: 13px; }

/* ① スピナー: 上辺だけ色を変えて回す */
.spinner {
  width: 48px;
  height: 48px;
  border: 6px solid #ffd3e6;
  border-top-color: #ff5fa2;
  border-radius: 50%;
  animation: spin 0.9s linear infinite;
}
@keyframes spin {
  to { transform: rotate(360deg); }
}

/* ② ドット: delayをずらして波にする */
.dots {
  display: flex;
  gap: 8px;
  height: 48px;
  align-items: center;
}
.dots span {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #9a7bff;
  animation: hop 0.6s ease-in-out infinite alternate;
}
.dots span:nth-child(2) { animation-delay: 0.15s; }
.dots span:nth-child(3) { animation-delay: 0.3s; }
@keyframes hop {
  to { transform: translateY(-16px); }
}

/* ③ 波紋: 広がりながら消える */
.ripple {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: #3ec6b5;
  animation: ripple 1.2s ease-out infinite;
}
@keyframes ripple {
  from { transform: scale(0.4); opacity: 1; }
  to   { transform: scale(1.4); opacity: 0; }
}`,
    js: ``,
  },

  {
    id: "css-text-wave",
    title: "文字が波打つテキストアニメーション",
    category: "CSS",
    level: "応用",
    date: "2026-06-30",
    summary: "1文字ずつspanで包んでdelayをずらす、ロゴやタイトルの定番演出。",
    description:
      "文字全体ではなく「1文字ずつ」動かすには、各文字を span で包み、同じ@keyframesアニメを animation-delay を少しずつずらして適用します。するとメキシカンウェーブのような波が生まれます。ここではさらに色相も1文字ずつずらして虹色に。文字数が多い場合はJSでspan分割を自動化するのが実務の定番です。",
    points: [
      "インライン要素に transform を効かせるには display: inline-block",
      "nth-child で1文字ごとに animation-delay をずらす",
      "文字数が多いときはJSでspan分割を自動化する",
    ],
    html: `<h1 class="wave">
  <span>W</span><span>e</span><span>l</span><span>c</span><span>o</span><span>m</span><span>e</span><span>!</span>
</h1>
<p class="sub">ようこそ、波打つ文字の世界へ</p>`,
    css: `body {
  font-family: sans-serif;
  text-align: center;
  padding-top: 60px;
  background: #fff7ee;
}

.wave span {
  /* インライン要素はtransformが効かないので変換 */
  display: inline-block;
  font-size: 56px;
  animation: wave 1.4s ease-in-out infinite;
}

/* 1文字ずつ遅らせて「波」を作る */
.wave span:nth-child(1) { animation-delay: 0s;    color: #ff5fa2; }
.wave span:nth-child(2) { animation-delay: 0.08s; color: #ffa94d; }
.wave span:nth-child(3) { animation-delay: 0.16s; color: #ffd43b; }
.wave span:nth-child(4) { animation-delay: 0.24s; color: #3ec6b5; }
.wave span:nth-child(5) { animation-delay: 0.32s; color: #38bdf8; }
.wave span:nth-child(6) { animation-delay: 0.4s;  color: #9a7bff; }
.wave span:nth-child(7) { animation-delay: 0.48s; color: #ff5fa2; }
.wave span:nth-child(8) { animation-delay: 0.56s; color: #ffa94d; }

@keyframes wave {
  0%, 60%, 100% { transform: translateY(0); }
  30% { transform: translateY(-22px) rotate(-6deg); }
}

.sub { color: #a294b8; }`,
    js: ``,
  },

  {
    id: "css-infinite-marquee",
    title: "無限ループのロゴマーキー",
    category: "CSS",
    level: "応用",
    date: "2026-07-05",
    summary: "「導入企業ロゴがす〜っと流れ続ける」あの演出。タネは全体を2セット並べること。",
    description:
      "ランディングページの定番、ロゴが延々と流れる無限マーキー。タネは『同じ内容を2セット並べて、ちょうど半分(-50%)まで動かしてループする』こと。1セット目が流れきった瞬間に2セット目が同じ見た目になるので、つなぎ目が見えません。hoverでanimation-play-state: pausedにして一時停止できるのもお約束です。",
    points: [
      "中身を2セット並べて translateX(-50%) でループ",
      "width: max-content で中身の幅ぴったりに",
      "hover時は animation-play-state: paused で一時停止",
    ],
    html: `<p class="hint">🖱 マウスを乗せると一時停止するよ</p>
<div class="marquee">
  <div class="track">
    <!-- 1セット目 -->
    <span>🍓 いちご社</span><span>🧁 カップケーキ商事</span><span>🍩 ドーナツ堂</span><span>🍰 ショートケーキ屋</span>
    <!-- 2セット目(まったく同じ内容) -->
    <span>🍓 いちご社</span><span>🧁 カップケーキ商事</span><span>🍩 ドーナツ堂</span><span>🍰 ショートケーキ屋</span>
  </div>
</div>`,
    css: `body { font-family: sans-serif; }
.hint { text-align: center; color: #a294b8; font-size: 13px; }

.marquee {
  overflow: hidden;  /* はみ出しを隠す */
  border-top: 2px dashed #ffd3e6;
  border-bottom: 2px dashed #ffd3e6;
  padding: 18px 0;
}

.track {
  display: flex;
  gap: 32px;
  width: max-content; /* 中身ぴったりの幅に */
  animation: scroll 10s linear infinite;
}

/* ちょうど半分動かすと1セット目と2セット目が重なる */
@keyframes scroll {
  to { transform: translateX(-50%); }
}

.marquee:hover .track {
  animation-play-state: paused;
}

.track span {
  font-size: 20px;
  font-weight: bold;
  color: #7c6f96;
  background: #fff;
  border: 2px solid #f0e4ff;
  border-radius: 999px;
  padding: 8px 22px;
  white-space: nowrap;
}`,
    js: ``,
  },

  /* =====================================================
   * 追加分: 最近のWebでよく使われる技術
   * =================================================== */
  {
    id: "css-gradient-text",
    title: "グラデーション文字 — background-clip: text",
    category: "CSS",
    level: "応用",
    date: "2026-07-01",
    summary: "このサイトのロゴにも使われている、文字をグラデで塗るテクニック。",
    description:
      "文字そのものをグラデーションで塗るには、①背景にグラデーションを敷き、②background-clip: text で「背景を文字の形で切り抜き」、③color: transparent で文字色を透明にします。背景が文字の形にだけ見える、という発想の転換です。background-position をアニメさせれば、キラッと流れる輝きも作れます。実はこのWeb Stack Labのロゴもこの技術です。",
    points: [
      "背景グラデ + background-clip: text + 透明文字 の3点セット",
      "-webkit- 接頭辞も併記すると安心",
      "background-position を動かすとキラキラ流れる",
    ],
    html: `<h1 class="gradient">グラデ文字!</h1>
<h1 class="shiny">キラッと流れる文字</h1>`,
    css: `body {
  font-family: sans-serif;
  text-align: center;
  padding-top: 40px;
}

h1 { font-size: 44px; margin: 20px 0; }

.gradient {
  background: linear-gradient(120deg, #ff5fa2, #9a7bff, #3ec6b5);
  -webkit-background-clip: text;
  background-clip: text;   /* 背景を文字の形で切り抜く */
  color: transparent;      /* 文字自体は透明に */
}

.shiny {
  background: linear-gradient(
    120deg,
    #b8a8d8 30%, #fff 50%, #b8a8d8 70%
  );
  background-size: 200% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: shine 2.5s linear infinite;
}

@keyframes shine {
  from { background-position: 200% 0; }
  to   { background-position: -200% 0; }
}`,
    js: ``,
  },

  {
    id: "css-clamp-fluid",
    title: "clamp()で流体タイポグラフィ",
    category: "CSS",
    level: "応用",
    date: "2026-07-02",
    summary: "「最小・おすすめ・最大」の3点指定で、画面幅に滑らかに追従する文字サイズ。",
    description:
      "clamp(最小値, 推奨値, 最大値) は「推奨値を使うけど、最小〜最大の範囲は出ない」という関数です。推奨値に vw(画面幅の%)やcqi(コンテナ幅の%)を使うと、幅に合わせて文字が滑らかに伸び縮みする『流体タイポグラフィ』になり、メディアクエリの段差ガタつきから解放されます。モダンなサイトの見出しはほぼこれです。枠の右下をつまんで動きを確かめてください。",
    points: [
      "clamp(下限, 可変値, 上限) の3点セット",
      "実ページでは 5vw など画面幅基準が定番",
      "この見本は cqi(コンテナ幅基準)でその場で体験できる",
    ],
    html: `<p class="hint">↘ 枠の右下をドラッグして広げたり縮めたりしてみて!</p>

<div class="resizable">
  <h1 class="fluid-title">のびちぢみ見出し</h1>
  <p class="fluid-text">この文字たちは clamp() で「最小〜最大」の間を、枠の幅に合わせてなめらかに変化します。</p>
</div>`,
    css: `body { font-family: sans-serif; padding: 16px; }
.hint { color: #a294b8; font-size: 13px; }

.resizable {
  container-type: inline-size; /* cqi の基準にする */
  resize: horizontal;
  overflow: auto;
  width: 300px;
  min-width: 200px;
  max-width: 100%;
  border: 2px dashed #9a7bff;
  border-radius: 16px;
  padding: 20px;
  background: #fdf6ff;
}

/* 最小18px 〜 幅の9% 〜 最大44px */
.fluid-title {
  font-size: clamp(18px, 9cqi, 44px);
  margin: 0 0 8px;
  color: #8464e8;
}

/* 本文もゆるやかに追従 */
.fluid-text {
  font-size: clamp(12px, 4cqi, 17px);
  margin: 0;
  color: #7c6f96;
  line-height: 1.8;
}`,
    js: ``,
  },

  {
    id: "css-dark-mode",
    title: "ダークモード対応 — CSS変数と:has()で作る",
    category: "CSS",
    level: "応用",
    date: "2026-07-03",
    summary: "色をCSS変数に集約すれば、変数の値を差し替えるだけで一瞬で夜モードに。",
    description:
      "ダークモード対応のコツは「色を直書きせず、CSS変数(--名前)に集約する」こと。切り替えは変数の値を差し替えるだけで済みます。この見本ではトグルのcheckboxを :has() で検知して body 全体の変数を上書きしています。実際のサイトではさらに @media (prefers-color-scheme: dark) でOSの設定に合わせる+ユーザー切り替えを組み合わせるのが定番です。",
    points: [
      "色は :root の CSS変数に集約 → var(--名前) で使う",
      "body:has(#toggle:checked) で変数を丸ごと差し替え",
      "OS設定に従うなら @media (prefers-color-scheme: dark)",
    ],
    html: `<label class="switch">
  <input type="checkbox" id="darkToggle">
  🌙 ダークモード
</label>

<div class="card">
  <h1>こんばんは対応カード</h1>
  <p>色をぜんぶCSS変数にしておけば、差し替えは一瞬。</p>
  <button>ボタンも一緒に変わる</button>
</div>`,
    css: `/* ① 色はぜんぶ変数に集約(昼の値) */
body {
  --bg: #fff7ee;
  --card: #ffffff;
  --text: #4a3f5e;
  --accent: #ff5fa2;

  background: var(--bg);
  color: var(--text);
  font-family: sans-serif;
  padding: 20px;
  min-height: 100vh;
  margin: 0;
  transition: background 0.5s, color 0.5s;
}

/* ② チェックされたら夜の値に差し替え */
body:has(#darkToggle:checked) {
  --bg: #1e1b2e;
  --card: #2a2640;
  --text: #efeaff;
  --accent: #b79bff;
}

/* ③ 部品は変数を参照するだけ */
.switch {
  display: inline-block;
  cursor: pointer;
  border: 2px solid var(--accent);
  color: var(--accent);
  border-radius: 999px;
  padding: 8px 18px;
  margin-bottom: 16px;
}

.card {
  background: var(--card);
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.12);
  transition: background 0.5s;
}

h1 { font-size: 20px; margin-top: 0; }

button {
  background: var(--accent);
  color: var(--bg);
  border: none;
  border-radius: 999px;
  padding: 10px 24px;
  font-size: 14px;
  cursor: pointer;
}

/* OSの設定に合わせたい場合はこちらを使う:
@media (prefers-color-scheme: dark) {
  body { --bg: #1e1b2e; ... }
}
*/`,
    js: ``,
  },

  {
    id: "css-nesting",
    title: "CSSネスト — Sassみたいに入れ子で書く",
    category: "CSS",
    level: "応用",
    modern: true,
    date: "2026-07-07",
    summary: "ツール無しでCSSを入れ子に書ける時代が来た。&で:hoverもまとめられる。",
    description:
      "かつてはSassなどのツールが必要だった「セレクタの入れ子(ネスト)」が、素のCSSで書けるようになりました。.card { h2 {...} &:hover {...} } のように、関連するスタイルを親の中にまとめられるので、構造が一目瞭然になります。& は「親セレクタ自身」を表します。CSSネストは2023年末までに全主要ブラウザへ載り、要素セレクタを&なしで直接書ける緩和構文も、2023年12月の Chrome 120・Safari 17.2 で揃いました(Firefox は最初の 117 から対応)。",
    points: [
      "親 { 子セレクタ {...} } と入れ子で書ける",
      "& は親自身 → &:hover で擬似クラスもまとめられる",
      "ネストは2〜3段まで。深くしすぎると逆に読みにくい",
    ],
    html: `<div class="card">
  <h2>ネストで書いたカード</h2>
  <p>このカードのCSSは、ぜんぶ .card の中に入れ子で書かれています。CSSタブを見てみて!</p>
  <a href="#">ホバーしてみてね →</a>
</div>`,
    css: `body {
  font-family: sans-serif;
  display: flex;
  justify-content: center;
  padding: 40px 16px;
  background: #fff7ee;
}

/* .card に関するスタイルが1か所にまとまる! */
.card {
  width: 300px;
  background: white;
  border: 2px solid #ffd3e6;
  border-radius: 16px;
  padding: 24px;
  transition: transform 0.25s, box-shadow 0.25s;

  /* 子要素をネストで書く */
  h2 {
    margin: 0 0 8px;
    font-size: 18px;
    color: #c2447e;
  }

  p {
    color: #8a7f9e;
    font-size: 14px;
    line-height: 1.7;
  }

  a {
    color: #9a7bff;
    font-weight: bold;
    text-decoration: none;

    /* さらにネスト: & は「親自身」 */
    &:hover {
      color: #ff5fa2;
    }
  }

  /* カード自身のhoverも中に書ける */
  &:hover {
    transform: translateY(-6px) rotate(-1deg);
    box-shadow: 0 14px 30px rgba(255, 122, 182, 0.25);
  }
}`,
    js: ``,
  },

  {
    id: "js-typewriter",
    title: "タイプライター演出 — 1文字ずつ現れる",
    category: "JS",
    level: "応用",
    date: "2026-07-04",
    summary: "ヒーローコピーが打ち込まれていくあの演出。slice()とsetIntervalで作る。",
    description:
      "AIチャットやランディングページの定番、文字が1文字ずつ打ち込まれる演出です。仕組みは「文字数カウンタを増やしながら text.slice(0, i) を表示し続ける」だけ。点滅カーソルはCSSアニメーションで作ります。複数の文章を順番に打っては消す無限ループにすると、ヒーローセクションの主役になれます。",
    points: [
      "text.slice(0, i) で「先頭からi文字だけ」取り出す",
      "カーソルの点滅はCSSの@keyframesに任せる",
      "打ち終わったら少し待って次の文へ、が心地よい",
    ],
    html: `<div class="stage">
  <p class="type">
    <span id="text"></span><span class="cursor"></span>
  </p>
</div>`,
    css: `.stage {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
  background: #2d2450;
  font-family: monospace;
}

.type {
  font-size: 22px;
  color: #f4f0ff;
}

/* 点滅カーソルはCSSにおまかせ */
.cursor {
  display: inline-block;
  width: 3px;
  height: 1.2em;
  background: #ff5fa2;
  vertical-align: text-bottom;
  animation: blink 0.8s steps(1) infinite;
}

@keyframes blink {
  50% { opacity: 0; }
}`,
    js: `const textEl = document.querySelector("#text");

// 順番に表示する文章たち
const lines = [
  "こんにちは、Web Stack Labへようこそ。",
  "コードは、書いて動かして覚えよう。",
  "今日もひとつ、新しい技を。",
];

let lineIndex = 0; // 何文目か
let charIndex = 0; // 何文字目か
let deleting = false;

function tick() {
  const line = lines[lineIndex];

  if (!deleting) {
    charIndex++;
    // 打ち終わったら1秒待って消しはじめる
    if (charIndex === line.length) {
      deleting = true;
      setTimeout(tick, 1000);
      textEl.textContent = line;
      return;
    }
  } else {
    charIndex--;
    // 消し終わったら次の文へ
    if (charIndex === 0) {
      deleting = false;
      lineIndex = (lineIndex + 1) % lines.length;
    }
  }

  // 先頭から charIndex 文字だけ表示
  textEl.textContent = line.slice(0, charIndex);
  setTimeout(tick, deleting ? 40 : 90);
}

tick();`,
  },

  /* =====================================================
   * 追加分: JS応用の増強
   * =================================================== */
  {
    id: "js-fetch-api",
    title: "fetch API — サーバーからデータを取ってくる",
    category: "JS",
    level: "応用",
    date: "2026-07-06",
    summary: "ボタンを押すたびにきつね画像APIを呼び出す。async/awaitとエラー処理の実戦入門。",
    description:
      "fetch() は「URLにリクエストを送って応答をもらう」ためのAPIで、モダンなWebアプリの心臓部です。await fetch(url) で応答を待ち、await res.json() でJSONを取り出す——この2段階のawaitが基本形。通信は失敗がつきものなので、try/catch で包み、res.ok でHTTPエラーも確認します。この見本は実在の公開API(randomfox.ca)を呼ぶので、ネット接続時に本物の通信を体験できます。",
    points: [
      "await fetch(url) → await res.json() の2段階",
      "404などはエラー扱いされない → res.ok の確認が必須",
      "通信処理は try/catch で必ず失敗に備える",
    ],
    html: `<div class="app">
  <h1>🦊 きつねガチャ</h1>
  <button id="fetchBtn">写真をもらう!</button>
  <p id="status">ボタンを押すと、きつね画像APIを呼び出します</p>
  <img id="foxImg" alt="ランダムなきつねの写真" hidden>
</div>`,
    css: `.app {
  font-family: sans-serif;
  text-align: center;
  padding: 24px;
}

h1 { font-size: 22px; }

button {
  font-size: 16px;
  padding: 12px 32px;
  border: none;
  border-radius: 999px;
  background: #ffa94d;
  color: white;
  cursor: pointer;
}
button:disabled {
  opacity: 0.5;
}

#status {
  color: #a294b8;
  font-size: 13px;
  min-height: 1.5em;
}

#foxImg {
  max-width: 90%;
  max-height: 260px;
  border-radius: 16px;
  border: 4px solid #ffe8d1;
  box-shadow: 0 10px 24px rgba(150, 110, 60, 0.2);
}`,
    js: `const btn = document.querySelector("#fetchBtn");
const img = document.querySelector("#foxImg");
const status = document.querySelector("#status");

// async を付けた関数の中でだけ await が使える
async function loadFox() {
  btn.disabled = true;
  status.textContent = "🛰 よびだし中…";

  try {
    // ① リクエストを送って応答を待つ
    const res = await fetch("https://randomfox.ca/floof/");

    // ② 404や500はcatchに行かないので自分で確認
    if (!res.ok) {
      throw new Error("HTTPエラー: " + res.status);
    }

    // ③ 応答の本文をJSONとして取り出す(これもawait)
    const data = await res.json();

    img.src = data.image; // 画像URLが入っている
    img.hidden = false;
    status.textContent = "とどいた! 🎉";
  } catch (err) {
    // 通信失敗・オフライン・HTTPエラーはここに来る
    status.textContent = "😢 失敗: " + err.message;
  }

  btn.disabled = false;
}

btn.addEventListener("click", loadFox);`,
  },

  {
    id: "js-web-animations",
    title: "Web Animations API — JSからアニメを操縦する",
    category: "JS",
    level: "応用",
    date: "2026-07-06",
    summary: "element.animate()で作ったアニメを、再生・一時停止・倍速・逆再生で自在に操る。",
    description:
      "Web Animations API(WAAPI)は、CSSの@keyframes相当を element.animate(キーフレーム配列, オプション) としてJSから直接作れるAPIです。CSSアニメとの最大の違いは「作った後に操縦できる」こと。返ってくるAnimationオブジェクトの pause() / play() / reverse() や playbackRate で、再生状態を自由にコントロールできます。ユーザー操作に反応するアニメや、値が動的に決まるアニメはWAAPIの出番です。",
    points: [
      "element.animate([...], {...}) はCSSの@keyframes+animationのJS版",
      "戻り値のAnimationで pause / play / reverse / 倍速が操れる",
      "動的な値・操作に反応するアニメはCSSよりWAAPIが得意",
    ],
    html: `<div class="stage">
  <div class="ufo" id="ufo">🛸</div>
</div>

<div class="controls">
  <button id="toggleBtn">⏸ 一時停止</button>
  <button id="reverseBtn">🔁 逆再生</button>
  <label>
    速さ
    <input type="range" id="speed" min="0.2" max="3" step="0.1" value="1">
  </label>
</div>`,
    css: `body { font-family: sans-serif; }

.stage {
  height: 140px;
  margin: 16px;
  border: 2px dashed #d9c8ff;
  border-radius: 16px;
  display: flex;
  align-items: center;
  padding: 0 20px;
  overflow: hidden;
}

.ufo { font-size: 48px; }

.controls {
  display: flex;
  gap: 10px;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
}

button {
  font-size: 14px;
  padding: 8px 18px;
  border: 2px solid #9a7bff;
  border-radius: 999px;
  background: white;
  color: #9a7bff;
  cursor: pointer;
}

label {
  font-size: 13px;
  color: #7c6f96;
}`,
    js: `const ufo = document.querySelector("#ufo");

// CSSの@keyframes相当をJSで作る。戻り値が「操縦かん」
const anim = ufo.animate(
  [
    { transform: "translateX(0) rotate(-8deg)" },
    { transform: "translateX(60vw) rotate(8deg)" },
  ],
  {
    duration: 2000,
    iterations: Infinity,   // 無限ループ
    direction: "alternate", // 行って戻る
    easing: "ease-in-out",
  }
);

// 一時停止 / 再開
const toggleBtn = document.querySelector("#toggleBtn");
toggleBtn.addEventListener("click", () => {
  if (anim.playState === "running") {
    anim.pause();
    toggleBtn.textContent = "▶ 再生";
  } else {
    anim.play();
    toggleBtn.textContent = "⏸ 一時停止";
  }
});

// その場で進行方向を反転
document.querySelector("#reverseBtn").addEventListener("click", () => {
  anim.reverse();
});

// スライダーで倍速(0.2倍〜3倍)
document.querySelector("#speed").addEventListener("input", (e) => {
  anim.playbackRate = Number(e.target.value);
});`,
  },

  {
    id: "js-localstorage-memo",
    title: "localStorage — 消えないメモ帳を作る",
    category: "JS",
    level: "応用",
    date: "2026-07-07",
    summary: "リロードしても残るメモ帳。JSON.stringify/parseとセットで覚えるブラウザ保存。",
    description:
      "localStorage はブラウザに「キーと値」を保存できる小さな倉庫で、リロードしてもブラウザを閉じても残ります。保存できるのは文字列だけなので、配列やオブジェクトは JSON.stringify() で文字列化して保存し、JSON.parse() で復元します。この「状態が変わるたび保存、起動時に復元」というパターンは、このサイトの『学んだ!』記録や遊び場の自動保存でも使われている実戦技です。",
    points: [
      "setItem / getItem / removeItem の3つが基本",
      "文字列しか入らない → JSON.stringify / parse とセットで",
      "起動時に復元 → 変更のたび保存、が定番パターン",
    ],
    html: `<div class="memo-app">
  <h1>🗒 消えないメモ帳</h1>
  <p class="hint">追加してからリロードしてみて。ちゃんと残ってるよ!</p>
  <form id="form">
    <input id="input" placeholder="メモを書く…" maxlength="30">
    <button>追加</button>
  </form>
  <ul id="list"></ul>
</div>`,
    css: `.memo-app {
  font-family: sans-serif;
  max-width: 340px;
  margin: 20px auto;
}

h1 { font-size: 20px; text-align: center; }
.hint { font-size: 12px; color: #a294b8; text-align: center; }

form { display: flex; gap: 8px; }

input {
  flex: 1;
  font-size: 15px;
  padding: 10px 14px;
  border: 2px solid #ffd3e6;
  border-radius: 10px;
}

button {
  border: none;
  border-radius: 10px;
  background: #ff7ab6;
  color: white;
  padding: 0 18px;
  font-size: 14px;
  cursor: pointer;
}

ul { list-style: none; padding: 0; }

li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #fff0f7;
  border-radius: 10px;
  padding: 10px 14px;
  margin-top: 8px;
}

li button {
  background: transparent;
  color: #c2447e;
  font-size: 16px;
}`,
    js: `const form = document.querySelector("#form");
const input = document.querySelector("#input");
const list = document.querySelector("#list");

const KEY = "memo-app";

// ① 起動時: 保存されていたメモを復元(無ければ空の配列)
// サイトのプレビューの枠のように、保存が許されていない場所では localStorage が使えない
let memos = [];
let canSave = true;
try {
  memos = JSON.parse(localStorage.getItem(KEY)) || [];
} catch (error) {
  canSave = false;
  form.insertAdjacentHTML("afterend", "<p>⚠️ ここでは保存できないので、リロードすると消えます。コードを HTML ファイルにして、自分のパソコンのブラウザで開くと保存できます。</p>");
}

// ② 変更のたびに保存して描き直す
function save() {
  if (canSave) localStorage.setItem(KEY, JSON.stringify(memos));
  render();
}

function render() {
  list.innerHTML = "";
  memos.forEach((memo, index) => {
    const li = document.createElement("li");

    const text = document.createElement("span");
    text.textContent = memo;

    const del = document.createElement("button");
    del.textContent = "🗑";
    del.addEventListener("click", () => {
      memos.splice(index, 1); // index番目を1つ削除
      save();
    });

    li.append(text, del);
    list.appendChild(li);
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault(); // ページ再読み込みを止める
  if (input.value.trim() === "") return;
  memos.push(input.value.trim());
  input.value = "";
  save();
});

render();`,
  },

  {
    id: "js-canvas-draw",
    title: "Canvasお絵かきアプリ",
    category: "JS",
    level: "応用",
    date: "2026-07-07",
    summary: "ドット単位で自由に描けるcanvas。ペイントアプリを40行で作る。",
    description:
      "canvas はJSから自由に絵を描ける「デジタル画用紙」です。getContext('2d') で描画ペン(コンテキスト)を取得し、beginPath → moveTo → lineTo → stroke の流れで線を引きます。Pointer Eventsと組み合わせれば、マウスでも指でも描けるお絵かきアプリに。ゲーム、グラフ、画像加工など、HTMLのタグでは表現できない自由描画はぜんぶcanvasの領分です。",
    points: [
      "getContext(\"2d\") で描画用のペンを手に入れる",
      "beginPath → moveTo → lineTo → stroke が線描きの基本",
      "描く座標は getBoundingClientRect() でcanvas基準に変換",
    ],
    html: `<div class="paint">
  <div class="toolbar">
    <button class="color is-active" data-color="#4a3f5e" style="background:#4a3f5e"></button>
    <button class="color" data-color="#ff5fa2" style="background:#ff5fa2"></button>
    <button class="color" data-color="#3ec6b5" style="background:#3ec6b5"></button>
    <button class="color" data-color="#ffa94d" style="background:#ffa94d"></button>
    <button id="clearBtn">🧽 ぜんぶ消す</button>
  </div>
  <canvas id="canvas" width="460" height="280"></canvas>
</div>`,
    css: `.paint {
  font-family: sans-serif;
  text-align: center;
  padding: 12px;
}

.toolbar {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-bottom: 10px;
}

.color {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 3px solid white;
  box-shadow: 0 0 0 2px #e8ddd0;
  cursor: pointer;
}

.color.is-active {
  box-shadow: 0 0 0 3px #ff5fa2;
}

#clearBtn {
  border: 2px solid #e8ddd0;
  background: white;
  border-radius: 999px;
  padding: 4px 14px;
  cursor: pointer;
}

canvas {
  background: white;
  border: 3px solid #ffd3e6;
  border-radius: 16px;
  touch-action: none; /* 指描きとスクロールの衝突防止 */
  max-width: 100%;
}`,
    js: `const canvas = document.querySelector("#canvas");
const ctx = canvas.getContext("2d"); // 描画用の「ペン」

ctx.lineWidth = 4;
ctx.lineCap = "round";  // 線の端を丸く
ctx.lineJoin = "round"; // 角も丸く

let drawing = false;

// 画面上の座標を「canvasの中の座標」に変換する
function getPos(e) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (e.clientX - rect.left) * (canvas.width / rect.width),
    y: (e.clientY - rect.top) * (canvas.height / rect.height),
  };
}

canvas.addEventListener("pointerdown", (e) => {
  drawing = true;
  const pos = getPos(e);
  ctx.beginPath();      // 新しい線を開始
  ctx.moveTo(pos.x, pos.y);
  canvas.setPointerCapture(e.pointerId);
});

canvas.addEventListener("pointermove", (e) => {
  if (!drawing) return;
  const pos = getPos(e);
  ctx.lineTo(pos.x, pos.y); // 前回の点から線を引く
  ctx.stroke();
});

canvas.addEventListener("pointerup", () => {
  drawing = false;
});

// 色の切り替え
document.querySelectorAll(".color").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelector(".color.is-active").classList.remove("is-active");
    btn.classList.add("is-active");
    ctx.strokeStyle = btn.dataset.color;
  });
});

// 全消去
document.querySelector("#clearBtn").addEventListener("click", () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
});`,
  },

  /* =====================================================
   * 追加分: HTML応用の増強
   * =================================================== */
  {
    id: "html-inert-attribute",
    title: "inert属性 — 背後をまるごと操作不能にする",
    category: "HTML",
    level: "応用",
    modern: true,
    date: "2026-07-12",
    summary: "パネルを開いている間、背後のコンテンツを inert 属性で丸ごと無効化。クリックもTab移動も読み上げも届かなくなる。",
    description:
      "inert は要素とその子孫を「画面には見えているが操作はできない」状態にするHTMLのグローバル属性です。inert を付けた範囲の中身はクリックしてもイベントが発火せず、Tabキーでのフォーカス移動の対象からも外れ、スクリーンリーダーからも読み上げられなくなります。従来はモーダルやパネルを開いたときに、背景側の要素へ個別に tabindex=\"-1\" を設定したり pointer-events: none を当てたりして擬似的に操作を止めていましたが、inert 属性(JSからは要素の .inert プロパティ)を使えば1行で同じことが実現できます。2023年4月に主要ブラウザでBaseline入りしており、現在は広く利用できる機能です。ただし見た目上の変化(グレーアウトなど)は自動では付かないため、[inert] セレクタなどで意図的にスタイルを当てる必要があります。",
    points: [
      "inert を true にすると、要素内の全てがクリック・Tabフォーカス・読み上げの対象外になる",
      "モーダルやパネル表示時に背景を「操作不能」にする定番テクニックが1行で書ける(tabindex操作やpointer-events: noneの個別指定が不要)",
      "見た目は自動で変わらないので、[inert] セレクタで opacity など任意のスタイルを当てる",
    ],
    html: `<div class="demo-wrap">
  <div id="mainContent" class="panel">
    <h3>メインコンテンツ</h3>
    <p>ボタンやリンクが並ぶ、ふだんの画面を想定したエリアです。</p>
    <button type="button">押せるボタン</button>
    <a href="#" onclick="return false;">押せるリンク</a>
  </div>

  <button id="openBtn" type="button">⚙ 設定パネルを開く</button>

  <div id="settingsPanel" class="settings-panel" hidden>
    <h3>設定パネル</h3>
    <p>このパネルが開いている間、背後の「メインコンテンツ」は inert 属性でクリックもTab移動も無効化されます。</p>
    <label><input type="checkbox" /> 通知を受け取る</label>
    <br /><br />
    <button id="closeBtn" type="button">閉じる</button>
  </div>
</div>`,
    css: `body {
  font-family: sans-serif;
  padding: 16px;
}
.demo-wrap {
  max-width: 360px;
}
.panel {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 16px;
  transition: opacity 0.2s ease;
}
/* inertが付いた要素を見た目にも分かるようにする(自動では変化しない) */
.panel[inert] {
  opacity: 0.35;
  filter: grayscale(0.4);
}
#openBtn {
  margin-top: 12px;
  padding: 8px 16px;
  border: none;
  border-radius: 999px;
  background: #6366f1;
  color: white;
  cursor: pointer;
}
.settings-panel {
  margin-top: 12px;
  border: 2px solid #6366f1;
  border-radius: 8px;
  padding: 16px;
  background: #eef2ff;
}`,
    js: `const mainContent = document.getElementById("mainContent");
const settingsPanel = document.getElementById("settingsPanel");
const openBtn = document.getElementById("openBtn");
const closeBtn = document.getElementById("closeBtn");

openBtn.addEventListener("click", () => {
  settingsPanel.hidden = false;
  mainContent.inert = true; // 背後の操作をまるごと無効化
  closeBtn.focus();
});

closeBtn.addEventListener("click", () => {
  settingsPanel.hidden = true;
  mainContent.inert = false; // 操作を元に戻す
  openBtn.focus();
});`,
  },

  /* =====================================================
   * 追加分: HTML基礎の増強
   * =================================================== */
  {
    id: "html-responsive-images",
    title: "レスポンシブ画像 — srcset と picture要素",
    category: "HTML",
    level: "基礎",
    date: "2026-07-13",
    summary: "画面の幅や解像度に合わせて、ブラウザが最適な画像を自動で選んでくれる仕組み。",
    description:
      "img タグに src を1つ書くだけだと、スマホでもPCの巨大モニタでも同じサイズの画像が読み込まれてしまい、小さい画面では通信量の無駄になります。srcset 属性に「画像URLと横幅(例: 800w)」の候補を並べ、sizes 属性で「表示幅の目安」を伝えると、ブラウザが画面サイズや解像度に応じて最適な1枚を自動で選んで読み込みます。もう一つの手段が picture タグです。中に複数の source を並べ、media 属性で条件(画面幅など)ごとに違う画像URLを指定できます。srcset が「同じ構図で解像度違いを選ぶ」ためのものなのに対し、picture + source は「画面幅によって構図そのものを変える(アートディレクション)」場合に向いています。どちらの方法でも、最後に通常の img タグを書いておくと、条件に合う source が無い古いブラウザ向けのフォールバックになります。srcset・sizes・picture はいずれも主要ブラウザで長く使われている安定した機能です。",
    points: [
      "srcset + sizes:同じ構図のまま解像度違いの画像からブラウザが最適な1枚を選ぶ(パフォーマンス向上)",
      "picture + source:media 属性の条件ごとに構図が違う画像へ丸ごと切り替える(アートディレクション)",
      "picture の中の img タグは省略できない。source が1つも条件に合わないときのフォールバックになる",
    ],
    html: `<h1>レスポンシブ画像</h1>

<h2>① srcset + sizes(解像度に応じて自動選択)</h2>
<img
  src="https://picsum.photos/id/1015/400/300"
  srcset="
    https://picsum.photos/id/1015/400/300 400w,
    https://picsum.photos/id/1015/800/600 800w,
    https://picsum.photos/id/1015/1200/900 1200w"
  sizes="(max-width: 600px) 100vw, 400px"
  alt="山と湖の風景写真"
  width="400" height="300">

<h2>② picture + source(画面幅で構図ごと切り替え)</h2>
<picture>
  <source media="(max-width: 480px)" srcset="https://picsum.photos/id/1025/300/400">
  <source media="(min-width: 481px)" srcset="https://picsum.photos/id/1025/600/300">
  <img src="https://picsum.photos/id/1025/600/300" alt="犬の写真(画面幅によって構図が変わります)">
</picture>

<p class="hint">プレビュー枠の横幅を変えて、画像が選び直されるか確認してみよう</p>`,
    css: `body {
  font-family: sans-serif;
  padding: 16px;
}
h1 { font-size: 20px; }
h2 { font-size: 15px; margin-top: 24px; }

img {
  max-width: 100%;
  height: auto;
  border-radius: 12px;
  border: 3px solid #cfe0ff;
  display: block;
}

.hint {
  margin-top: 12px;
  font-size: 13px;
  color: #6b7a99;
}`,
    js: ``,
  },

  /* =====================================================
   * 追加分: JS基礎の増強
   * =================================================== */
  {
    id: "js-array-methods",
    title: "配列メソッドで一覧を操作する — map / filter / reduce",
    category: "JS",
    level: "基礎",
    date: "2026-07-14",
    summary:
      "配列のmap・filter・reduceを使って、買い物リストの未購入分と合計金額をリアルタイムに計算する見本。",
    description:
      "JavaScriptの配列には、要素をひとつずつ処理するための便利なメソッドが用意されています。map() は配列の各要素を変換して同じ長さの新しい配列を作り、filter() は条件に合う要素だけを取り出した新しい配列を作り、reduce() は配列全体をひとつの値(合計や個数など)にまとめます。いずれも元の配列そのものは書き換えずに新しい値を返す点が共通しており、for文でカウンタ変数を管理しながら書くよりも「配列に対して何をしたいか」がコードから読み取りやすくなります。map・filter・reduceはES5(2009年)から存在する古くからの標準機能で、モダンブラウザはもちろん非常に広い範囲の環境で問題なく使えます。この見本では、買い物リストのチェック状態から filter で未購入分だけを絞り込み、reduce でその合計金額を計算し、map で一覧表示用のHTML文字列を組み立てています。",
    points: [
      "map():配列の各要素を変換し、同じ長さの新しい配列を作る(例: 一覧のHTML生成)",
      "filter():条件に合う要素だけを取り出した新しい配列を作る(例: 未購入だけ絞り込む)",
      "reduce():配列全体をひとつの値にまとめる(例: 合計金額の計算)",
    ],
    html: `<h1>買い物リスト</h1>
<p class="lead">チェックを入れると「未購入」から外れます。合計金額も自動で再計算されます。</p>
<ul id="list"></ul>
<div id="summary" class="summary"></div>`,
    css: `body {
  font-family: sans-serif;
  padding: 16px;
}
h1 { font-size: 20px; }
.lead { font-size: 13px; color: #6b7a99; }

#list {
  list-style: none;
  padding: 0;
  margin: 16px 0;
}
#list li {
  border-bottom: 1px solid #e2e8f5;
  padding: 8px 0;
}
#list label {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}
#list .done {
  text-decoration: line-through;
  color: #9aa5c0;
}
.price {
  margin-left: auto;
  font-variant-numeric: tabular-nums;
}
.summary {
  background: #eef3ff;
  border-radius: 10px;
  padding: 12px 16px;
  font-size: 14px;
}
.summary strong {
  color: #2451ff;
}`,
    js: `const products = [
  { name: "りんご", price: 120, checked: false },
  { name: "牛乳", price: 200, checked: false },
  { name: "食パン", price: 150, checked: false },
  { name: "卵(6個入り)", price: 248, checked: false },
  { name: "コーヒー豆", price: 680, checked: false },
];

const listEl = document.getElementById("list");
const summaryEl = document.getElementById("summary");

function render() {
  listEl.innerHTML = products
    .map((item, i) => \`
    <li>
      <label>
        <input type="checkbox" data-index="\${i}" \${item.checked ? "checked" : ""}>
        <span class="\${item.checked ? "done" : ""}">\${item.name}</span>
        <span class="price">¥\${item.price}</span>
      </label>
    </li>\`)
    .join("");

  const remaining = products.filter((item) => !item.checked);
  const total = remaining.reduce((sum, item) => sum + item.price, 0);
  const names = remaining.map((item) => item.name);

  summaryEl.innerHTML = \`
    <p>未購入: \${remaining.length}点(\${names.length ? names.join("、") : "なし"})</p>
    <p>残りの合計金額: <strong>¥\${total.toLocaleString()}</strong></p>
  \`;
}

listEl.addEventListener("change", (e) => {
  const idx = e.target.dataset.index;
  if (idx === undefined) return;
  products[Number(idx)].checked = e.target.checked;
  render();
});

render();`,
  },

  /* =====================================================
   * 追加分: JS基礎の増強
   * =================================================== */
  {
    id: "js-form-validation",
    title: "フォーム入力チェック — Constraint Validation API",
    category: "JS",
    level: "基礎",
    date: "2026-07-15",
    summary:
      "required・pattern などのHTML属性と、JavaScriptのvalidityプロパティを組み合わせて、送信前に入力ミスをその場で伝える見本。",
    description:
      "フォームの入力チェックは、HTML属性だけである程度まで実現できます。required は「未入力なら送信させない」、pattern は「正規表現に合わない値を弾く」、type=\"email\" は「メール形式かどうか」をブラウザ自身が判定してくれます。これらの検証結果は、各input要素の validity プロパティ(ValidityStateオブジェクト)から読み取れます。valueMissing は未入力、patternMismatch は正規表現不一致、typeMismatch は型不一致など、どこが問題なのかを個別に判定できるため、「必須項目です」「〇〇の形式で入力してください」のように項目ごとに違うメッセージを出し分けられます。さらに setCustomValidity() を使うと、ブラウザ標準では判定できない独自ルール(例: パスワード確認欄の一致チェック)もこの仕組みに乗せて、統一的にエラー表示できます。input要素のrequired・pattern属性やValidityStateは長く使われてきた安定した標準機能で、主要ブラウザで広くサポートされています。",
    points: [
      "required・pattern・type=\"email\" などの属性でブラウザ自身に基本チェックをさせる",
      "input.validity(ValidityState)で valueMissing・patternMismatch・typeMismatch を個別に判定",
      "setCustomValidity() で独自ルール(パスワード確認の一致など)もエラー表示に統合できる",
    ],
    html: `<form id="signupForm" novalidate>
  <h1>会員登録フォーム</h1>

  <label>
    お名前(必須)
    <input type="text" id="name" name="name" required minlength="2">
    <small class="msg" data-for="name"></small>
  </label>

  <label>
    メールアドレス(必須)
    <input type="email" id="email" name="email" required>
    <small class="msg" data-for="email"></small>
  </label>

  <label>
    パスワード(8文字以上・英数字混在)
    <input type="password" id="password" name="password" required
      pattern="(?=.*[a-zA-Z])(?=.*[0-9]).{8,}">
    <small class="msg" data-for="password"></small>
  </label>

  <label>
    パスワード(確認)
    <input type="password" id="passwordConfirm" name="passwordConfirm" required>
    <small class="msg" data-for="passwordConfirm"></small>
  </label>

  <button type="submit">登録する</button>
  <p id="result" class="result"></p>
</form>`,
    css: `body {
  font-family: sans-serif;
  padding: 16px;
}
h1 { font-size: 18px; margin-bottom: 16px; }

label {
  display: block;
  margin-bottom: 14px;
  font-size: 13px;
  color: #445;
}

input {
  display: block;
  width: 100%;
  box-sizing: border-box;
  margin-top: 4px;
  padding: 8px 10px;
  font-size: 14px;
  border: 2px solid #cfd6e6;
  border-radius: 8px;
}

input:focus {
  outline: none;
  border-color: #2451ff;
}

input.is-invalid {
  border-color: #ff5470;
  background: #fff3f5;
}

.msg {
  display: block;
  min-height: 16px;
  margin-top: 4px;
  color: #ff5470;
  font-size: 12px;
}

button {
  font-size: 14px;
  padding: 10px 22px;
  border: none;
  border-radius: 8px;
  background: #2451ff;
  color: white;
  cursor: pointer;
}
button:hover { background: #1739c9; }

.result {
  margin-top: 12px;
  font-size: 13px;
  font-weight: bold;
}
.result.ok { color: #16a34a; }`,
    js: `const form = document.getElementById("signupForm");
const password = document.getElementById("password");
const passwordConfirm = document.getElementById("passwordConfirm");
const resultEl = document.getElementById("result");

// 項目ごとのエラーメッセージ(validityの種類に応じて出し分け)
function messageFor(input) {
  const v = input.validity;
  if (v.valueMissing) return "この項目は必須です。";
  if (input.id === "email" && v.typeMismatch) return "メール形式で入力してください(例: name@example.com)。";
  if (input.id === "password" && v.patternMismatch) return "8文字以上、英字と数字を両方含めてください。";
  if (input.id === "name" && v.tooShort) return "2文字以上で入力してください。";
  if (v.customError) return input.validationMessage;
  return "";
}

function validateField(input) {
  // パスワード確認欄は「一致しているか」を独自ルールとしてsetCustomValidityに乗せる
  if (input === passwordConfirm) {
    input.setCustomValidity(
      passwordConfirm.value !== password.value ? "パスワードが一致しません。" : ""
    );
  }

  const ok = input.checkValidity();
  input.classList.toggle("is-invalid", !ok);
  const msgEl = form.querySelector(\`.msg[data-for="\${input.id}"]\`);
  if (msgEl) msgEl.textContent = ok ? "" : messageFor(input);
  return ok;
}

form.querySelectorAll("input").forEach((input) => {
  input.addEventListener("input", () => validateField(input));
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const inputs = [...form.querySelectorAll("input")];
  const allOk = inputs.map(validateField).every(Boolean);

  resultEl.textContent = allOk
    ? "✅ 入力内容はすべて有効です(実際の送信は行われません)"
    : "❌ 入力内容を確認してください";
  resultEl.className = "result" + (allOk ? " ok" : "");
});`,
  },

  /* =====================================================
   * 追加分: HTML応用の増強
   * =================================================== */
  {
    id: "html-template-element",
    title: "templateタグ — 使うまで描画されない雛形",
    category: "HTML",
    level: "応用",
    date: "2026-07-16",
    summary: "テンプレートをHTMLの中に書いておき、JSで複製して使い回す。文字列結合よりも安全で速い一覧の作り方。",
    description:
      "innerHTML にテンプレート文字列を連結して一覧を作る方法はよく使われますが、ユーザー入力をそのまま埋め込むとXSS(スクリプト注入)の危険があり、要素数が増えるほど文字列の組み立てコストもかさみます。template タグを使うと、この問題を避けつつ同じことができます。template タグの中身はページ読み込み時にDOMへ描画されず、img の読み込みや script の実行も行われない「不活性な雛形」として保持されます。JavaScriptから template要素の .content プロパティ(DocumentFragment)を .cloneNode(true) で複製し、複製した中の要素だけを textContent で書き換えてから appendChild すれば、文字列を一切組み立てずに安全に要素を増やせます。同じ雛形を何度でも複製できるため、一覧やカードを繰り返し追加するUIと相性が良い機能です。template要素はHTML Standardの一部として長く全主要ブラウザでサポートされている安定した機能です。",
    points: [
      "template タグの中身は読み込み時に描画されない(img・scriptも動かない「不活性」な雛形)",
      "tpl.content.cloneNode(true) で複製すると、雛形そのものは汚さずに何度でも使い回せる",
      "textContent での書き換え + cloneNode は innerHTML の文字列連結よりXSSに強く、一覧生成にも向く",
    ],
    html: `<h1>名刺リスト</h1>
<p class="lead">ボタンを押すたびに、templateタグの雛形を複製してカードを1枚追加します。</p>

<button id="addBtn" type="button">名刺を1枚追加</button>
<ul id="list" class="list"></ul>

<!-- ここは読み込み時には描画されない「雛形」。id や画像も今は動かない -->
<template id="cardTemplate">
  <li class="card">
    <div class="avatar"></div>
    <div class="info">
      <p class="name"></p>
      <p class="role"></p>
    </div>
    <button class="removeBtn" type="button">削除</button>
  </li>
</template>`,
    css: `body {
  font-family: sans-serif;
  padding: 16px;
}
h1 { font-size: 20px; }
.lead { font-size: 13px; color: #6b7a99; margin-bottom: 12px; }

#addBtn {
  font-size: 14px;
  padding: 8px 18px;
  border: none;
  border-radius: 8px;
  background: #2451ff;
  color: white;
  cursor: pointer;
}
#addBtn:hover { background: #1739c9; }

.list {
  list-style: none;
  margin: 16px 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  border: 2px solid #dbe3f5;
  border-radius: 10px;
  background: #f8faff;
}

.avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: linear-gradient(135deg, #7aa2ff, #2451ff);
  flex-shrink: 0;
}

.info { flex: 1; }
.name { font-size: 14px; font-weight: bold; margin: 0; }
.role { font-size: 12px; color: #6b7a99; margin: 2px 0 0; }

.removeBtn {
  font-size: 12px;
  padding: 4px 10px;
  border: 1px solid #ff5470;
  border-radius: 6px;
  background: white;
  color: #ff5470;
  cursor: pointer;
}
.removeBtn:hover { background: #fff0f2; }`,
    js: `const addBtn = document.getElementById("addBtn");
const list = document.getElementById("list");
const template = document.getElementById("cardTemplate");

// 名刺のサンプルデータ(追加のたびに順番に使う)
const people = [
  { name: "佐藤 あかり", role: "フロントエンドエンジニア" },
  { name: "鈴木 はると", role: "デザイナー" },
  { name: "高橋 ゆい", role: "バックエンドエンジニア" },
  { name: "田中 そら", role: "プロジェクトマネージャー" },
];
let count = 0;

addBtn.addEventListener("click", () => {
  const person = people[count % people.length];
  count++;

  // template.content(DocumentFragment)を複製。雛形そのものは変化しない
  const clone = template.content.cloneNode(true);

  // 複製の中の要素だけをtextContentで書き換える(innerHTMLの文字列連結を使わない)
  clone.querySelector(".name").textContent = person.name;
  clone.querySelector(".role").textContent = person.role;

  const li = clone.querySelector(".card");
  clone.querySelector(".removeBtn").addEventListener("click", () => {
    li.remove();
  });

  list.appendChild(clone);
});`,
  },

  /* =====================================================
   * 追加分: JS基礎の増強
   * =================================================== */
  {
    id: "js-string-methods",
    title: "文字列メソッド見本帳 — trim・includes・replace・padStart",
    category: "JS",
    level: "基礎",
    date: "2026-07-19",
    summary:
      "入力欄の文字にtrim・toUpperCase・includes・replace・padStartを次々に試して、コードと結果をその場で見比べる見本。",
    description:
      "JavaScriptの文字列(string)には、値を書き換えずに新しい文字列を作るためのメソッドがたくさん用意されています。trim() は前後の空白を取り除き、toUpperCase() は大文字に変換し、includes() は指定した文字列が含まれるかを true/false で返し、replace() は最初に見つかった一致箇所を別の文字列に置き換えます。padStart() は文字列が指定した長さに満たないとき、先頭を指定した文字で埋めて長さをそろえるメソッドで、0埋めした番号表示などによく使われます。ここで挙げた中では includes()(ECMAScript 2015)と padStart()(ECMAScript 2017)が比較的新しく追加されたメソッドで、trim()・toUpperCase()・replace() はそれよりも前から存在する古株です。いずれのメソッドも呼び出し元の文字列そのものを変更しない点が共通しています(includes() は true/false を、ほかは新しい文字列を返します)。この見本では、入力欄の値に対してボタンを押すたびに1つのメソッドを適用し、実際に呼び出したコードと結果を並べて表示することで、それぞれの挙動の違いを確認できるようにしています。",
    points: [
      "文字列メソッドは元の文字列を書き換えない(イミュータブル)。includes() は true/false を、trim()・replace() などは新しい文字列を返す",
      "trim() は前後の空白除去、includes() は部分一致の判定、replace() は最初の一致箇所の置換に使う",
      "padStart(長さ, 埋め文字) は桁を揃えたい表示(例: 0埋めの番号)に便利",
    ],
    html: `<h1>文字列メソッド見本帳</h1>
<p class="lead">入力欄の文字を書き換えて、下のボタンでいろいろな文字列メソッドを試してみよう。</p>

<input type="text" id="textInput" value="  Web Stack Lab  ">

<div class="buttons">
  <button data-method="trim" type="button">trim()</button>
  <button data-method="upper" type="button">toUpperCase()</button>
  <button data-method="includes" type="button">includes("Lab")</button>
  <button data-method="replace" type="button">replace("Lab", "ラボ")</button>
  <button data-method="padStart" type="button">padStart(20, "*")</button>
</div>

<div id="output" class="output">ボタンを押すと、ここに実行したコードと結果が表示されます。</div>`,
    css: `body {
  font-family: sans-serif;
  padding: 16px;
}
h1 { font-size: 20px; }
.lead { font-size: 13px; color: #6b7a99; margin-bottom: 12px; }

#textInput {
  width: 100%;
  box-sizing: border-box;
  font-size: 14px;
  padding: 8px 10px;
  border: 1px solid #cbd5f5;
  border-radius: 8px;
  margin-bottom: 12px;
}

.buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
}
.buttons button {
  font-size: 13px;
  padding: 7px 12px;
  border: none;
  border-radius: 8px;
  background: #2451ff;
  color: white;
  cursor: pointer;
}
.buttons button:hover { background: #1739c9; }

.output {
  background: #eef3ff;
  border-radius: 10px;
  padding: 12px 16px;
  font-size: 14px;
  line-height: 1.6;
  word-break: break-all;
}
.output code {
  background: #dbe3f5;
  padding: 2px 6px;
  border-radius: 4px;
  font-family: monospace;
}`,
    js: `const input = document.getElementById("textInput");
const output = document.getElementById("output");

document.querySelectorAll("[data-method]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const text = input.value;
    let code = "";
    let result;

    switch (btn.dataset.method) {
      case "trim":
        code = '"' + text + '".trim()';
        result = text.trim();
        break;
      case "upper":
        code = '"' + text + '".toUpperCase()';
        result = text.toUpperCase();
        break;
      case "includes":
        code = '"' + text + '".includes("Lab")';
        result = text.includes("Lab");
        break;
      case "replace":
        code = '"' + text + '".replace("Lab", "ラボ")';
        result = text.replace("Lab", "ラボ");
        break;
      case "padStart":
        code = '"' + text + '".padStart(20, "*")';
        result = text.padStart(20, "*");
        break;
      default:
        return;
    }

    output.innerHTML =
      "<code>" + code + "</code><br>→ <strong>" + JSON.stringify(result) + "</strong>";
  });
});`,
  },

  /* =====================================================
   * 追加分: HTML基礎の増強
   * =================================================== */
  {
    id: "html-datalist-autocomplete",
    title: "datalist要素 — 入力欄に候補リストを添える",
    category: "HTML",
    level: "基礎",
    date: "2026-07-20",
    summary:
      "input に list属性で datalist をひも付けると、JavaScriptなしで「候補から選べる」入力欄になる。",
    description:
      "datalist は、input 要素に「入力候補のリスト」を渡すための要素です。datalist に id を振り、input 側に同じ値を list 属性として指定すると、入力欄にフォーカスしたときや文字を打ち込んだときに、ブラウザが候補一覧を出してくれます。select と違って自由入力も残したまま候補を出せるのが特徴で、県名や検索キーワードのように「候補はあるけど一覧に無い値も許したい」場面に向いています。text型の input ではパソコンの Chrome・Firefox・Edge・Safari や、スマホの Chrome・Safari で利用でき(Android 版 Firefox では候補が出ないため、Baseline にはまだ入っていません)、フォームの一部として広く使われてきた機能です。一方で、range型・color型・date型など特殊なinput typeと組み合わせたときの見た目や挙動はブラウザによって差があるため、それらと組み合わせる場合は各ブラウザでの動作確認が必要です。この見本では、都道府県名のdatalistをtext型inputにひも付け、さらに「候補を追加」ボタンでJavaScriptからoption要素を動的に増やせることも確認できるようにしています。",
    points: [
      "input の list属性と datalist の id を対応させると、候補付きの自由入力欄になる(selectと違い一覧に無い値も入力できる)",
      "text型inputでの候補表示は多くのブラウザで動く(Android 版 Firefox は未対応)が、range・color・date型などは対応がブラウザごとに異なる",
      "datalist内のoption要素はJavaScriptから自由に追加・削除でき、候補リストを動的に更新できる",
    ],
    html: `<h1>datalist見本 — 候補から選べる入力欄</h1>
<p class="lead">「県」の欄に文字を打つと候補が出るよ。一覧に無い県名を自由入力することもできる。</p>

<label for="pref">お住まいの都道府県</label><br>
<input type="text" id="pref" list="prefList" placeholder="例: 東京都">

<datalist id="prefList">
  <option value="北海道"></option>
  <option value="東京都"></option>
  <option value="大阪府"></option>
  <option value="京都府"></option>
  <option value="沖縄県"></option>
</datalist>

<div class="add-row">
  <input type="text" id="newPref" placeholder="候補に追加したい県名">
  <button type="button" id="addBtn">候補を追加</button>
</div>

<p id="msg" class="msg"></p>`,
    css: `body {
  font-family: sans-serif;
  padding: 16px;
}
h1 { font-size: 20px; }
.lead { font-size: 13px; color: #6b7a99; margin-bottom: 14px; }

label { font-size: 13px; font-weight: bold; }

input[type="text"] {
  display: block;
  width: 100%;
  box-sizing: border-box;
  font-size: 14px;
  padding: 8px 10px;
  border: 1px solid #cbd5f5;
  border-radius: 8px;
  margin-top: 4px;
}

.add-row {
  display: flex;
  gap: 8px;
  margin-top: 20px;
}
.add-row input { flex: 1; }
.add-row button {
  font-size: 13px;
  padding: 8px 14px;
  border: none;
  border-radius: 8px;
  background: #2451ff;
  color: white;
  cursor: pointer;
  white-space: nowrap;
}
.add-row button:hover { background: #1739c9; }

.msg {
  font-size: 13px;
  color: #1a8f4c;
  min-height: 1.4em;
  margin-top: 8px;
}`,
    js: `const prefList = document.getElementById("prefList");
const newPref = document.getElementById("newPref");
const addBtn = document.getElementById("addBtn");
const msg = document.getElementById("msg");

addBtn.addEventListener("click", () => {
  const value = newPref.value.trim();
  if (!value) {
    msg.textContent = "県名を入力してください";
    return;
  }

  const already = [...prefList.options].some((opt) => opt.value === value);
  if (already) {
    msg.textContent = \`「\${value}」はすでに候補にあります\`;
    return;
  }

  const option = document.createElement("option");
  option.value = value;
  prefList.appendChild(option);

  msg.textContent = \`「\${value}」を候補に追加しました\`;
  newPref.value = "";
});`,
  },

  {
    id: "html-search-landmark",
    title: "search要素 — 検索フォームに専用の意味を与える",
    category: "HTML",
    level: "応用",
    modern: true,
    date: "2026-07-21",
    summary:
      "検索・絞り込みフォームを<search>で囲むだけで、暗黙のランドマーク(role=\"search\")になる。",
    description:
      "search は2023年にHTML仕様へ追加された、比較的新しい「意味づけ」専用の要素です。中に入れたフォームが「検索のための領域」であることをブラウザやスクリーンリーダーに伝える、暗黙の role=\"search\" を持つランドマークとして働きます。header・main・nav と同じ仲間ですが、見た目には一切影響しないので、追加してもレイアウトが壊れる心配はありません。Chrome・Edge は 118(2023年10月)、Firefox は 118(2023年9月)、Safari は 17.0(2023年9月)から対応しており、2026年現在では主要ブラウザで問題なく使えるBaseline機能になっています。main がページに1つしか置けないのに対し、search はサイト内検索・商品の絞り込みなど、同じページの複数箇所に置いてよいのも特徴です。",
    points: [
      "search は「検索の入り口」であることを伝えるランドマーク要素(暗黙の role=\"search\")",
      "main は1ページに1つだけだが、search はサイト内検索・絞り込みなど複数置いてよい",
      "見た目はdivと同じで何も変わらない。中の動作(絞り込みJSなど)は自分で実装する必要がある",
    ],
    html: `<h1>🍓 フルーツショップ</h1>

<search aria-label="サイト内検索">
  <form onsubmit="return false">
    <label for="siteSearch">サイト内を検索</label><br>
    <input type="search" id="siteSearch" placeholder="例: 送料について">
  </form>
</search>

<search aria-label="商品をしぼりこむ">
  <label for="filterInput">商品名でしぼりこむ</label><br>
  <input type="search" id="filterInput" placeholder="くだものの名前を入力">
</search>

<ul id="fruitList">
  <li>🍓 いちご</li>
  <li>🍊 みかん</li>
  <li>🍇 ぶどう</li>
  <li>🍑 もも</li>
  <li>🍍 パイナップル</li>
  <li>🍌 バナナ</li>
</ul>

<p class="hint">👆 下の「商品名でしぼりこむ」に入力すると一覧がリアルタイムで絞り込まれるよ(上の検索欄はダミー)</p>`,
    css: `body {
  font-family: sans-serif;
  padding: 16px;
}
h1 { font-size: 20px; }

/* search要素は素のdivと見た目が同じなので、箱としてスタイルする */
search {
  display: block;
  background: #fff7ee;
  border: 1px solid #ffe1b3;
  border-radius: 10px;
  padding: 10px 14px;
  margin-bottom: 10px;
}

label {
  font-size: 13px;
  font-weight: bold;
  color: #b5762f;
}

input[type="search"] {
  display: block;
  width: 100%;
  box-sizing: border-box;
  font-size: 14px;
  padding: 8px 10px;
  margin-top: 4px;
  border: 1px solid #ffd08a;
  border-radius: 8px;
}

#fruitList {
  list-style: none;
  padding: 0;
  margin-top: 16px;
}
#fruitList li {
  padding: 8px 12px;
  border-bottom: 1px solid #f0e6d6;
}
#fruitList li.hidden {
  display: none;
}

.hint {
  font-size: 12px;
  color: #a08f6f;
}`,
    js: `const filterInput = document.getElementById("filterInput");
const items = document.querySelectorAll("#fruitList li");

filterInput.addEventListener("input", () => {
  const keyword = filterInput.value.trim();

  items.forEach((li) => {
    const matches = keyword === "" || li.textContent.includes(keyword);
    li.classList.toggle("hidden", !matches);
  });
});`,
  },

  {
    id: "html-progress-meter",
    title: "progressとmeter — 「進み具合」と「量」を専用タグで見せる",
    category: "HTML",
    level: "基礎",
    date: "2026-07-23",
    summary:
      "作業の進み具合はprogress、決まった範囲内の量はmeter。div+CSSで自作しなくてもブラウザ標準のバーが使える。",
    description:
      "progress と meter は見た目が似ているためよく混同されますが、意味はまったく違います。progress は「これから終わる作業がどこまで進んだか」を表す要素で、value を省略すると値が定まらない状態(不確定)を示し、多くのブラウザではバーの中が動き続ける表示になります(見た目はブラウザによって違います)。ダウンロードやアップロード、ファイル処理の途中経過にぴったりです。一方 meter は「決まった範囲の中の、今の量」を表す要素で、ディスクの使用量や電池残量、得点のように、そもそも0%から始まって100%で完了するような『進行』ではない数値に使います。meter には low・high・optimum という属性があり、値がどの範囲にあるかによって対応ブラウザではバーの色が自動で変わる仕組みも持っています。どちらもdivと違ってブラウザが意味を理解できるため、スクリーンリーダーが読み上げに使ったり、開発者ツールが値を認識したりできます。",
    points: [
      "progress は「作業の進み具合」。value を省略すると不確定(進み具合が分からない)状態になる",
      "meter は「決まった範囲内の今の量」。0%から進んでいく作業には使わない",
      "meter の low・high・optimum で「その値が良いか悪いか」を示せる(対応ブラウザでは色が変わる)",
    ],
    html: `<h2>📥 ダウンロードの進み具合</h2>
<progress id="dlProgress" value="0" max="100"></progress>
<p id="dlLabel">0%</p>
<button id="dlBtn">10%すすめる</button>
<button id="dlIndeterminate">不確定状態にする</button>

<h2>🔋 ストレージの使用量</h2>
<meter id="storageMeter" min="0" max="100" value="55" low="60" high="85" optimum="0"></meter>
<p>55GB / 100GB使用中(空きが少なくなるほどバーの色が変わるよ)</p>`,
    css: `body {
  font-family: sans-serif;
  padding: 16px;
}
h2 {
  font-size: 16px;
  margin: 20px 0 8px;
}
progress,
meter {
  width: 100%;
  max-width: 320px;
  height: 18px;
}
#dlLabel {
  font-size: 13px;
  color: #555;
  margin: 6px 0;
}
button {
  padding: 6px 14px;
  margin-right: 8px;
  border: none;
  border-radius: 999px;
  background: #4a7dfc;
  color: white;
  font-size: 13px;
  cursor: pointer;
}
button:disabled {
  background: #b7c6f2;
  cursor: default;
}`,
    js: `const dlProgress = document.getElementById("dlProgress");
const dlLabel = document.getElementById("dlLabel");
const dlBtn = document.getElementById("dlBtn");
const dlIndeterminate = document.getElementById("dlIndeterminate");

// ボタンを押すたびに10ずつ進める(maxが100なので最大10回で完了)
dlBtn.addEventListener("click", () => {
  const next = Math.min(dlProgress.value + 10, 100);
  dlProgress.value = next;
  dlLabel.textContent = next + "%" + (next === 100 ? "(完了!)" : "");
  if (next === 100) dlBtn.disabled = true;
});

// value属性を外すと「不確定」状態になり、進み具合が分からない表示に変わる
dlIndeterminate.addEventListener("click", () => {
  dlProgress.removeAttribute("value");
  dlLabel.textContent = "進み具合が不明な処理中…";
  dlBtn.disabled = true;
});`,
  },

  {
    id: "css-aspect-ratio",
    title: "aspect-ratio — 縦横比を固定してガタつきをなくす",
    category: "CSS",
    level: "基礎",
    date: "2026-07-24",
    summary:
      "widthとheightを個別に計算しなくても、aspect-ratioひとつで「縦横比」を指定できる。画像・動画枠のガタつき(レイアウトシフト)防止に定番。",
    description:
      "aspect-ratio は要素の「幅に対する高さの比率」を直接指定できるCSSプロパティです。以前は padding-top のパーセント指定(いわゆる paddingハック)で無理やり縦横比を固定していましたが、aspect-ratio: 16 / 9 のように書くだけで同じことができます。特に効果的なのが img や video、iframe の埋め込み枠です。画像が読み込まれる前は本来サイズが分からずレイアウトが後からガクッとズレがちですが、あらかじめ aspect-ratio を指定しておけば読み込み前から場所を確保でき、ガタつき(レイアウトシフト)を防げます。width: 100% と組み合わせて「横幅は親に合わせつつ、高さは比率で自動計算」という使い方が定番で、object-fit: cover と併用すると比率固定の枠に画像をきれいに収められます。2021年9月までに主要ブラウザで実装が完了しており、Baseline Widely Availableな機能です。",
    points: [
      "aspect-ratio: 16 / 9 のように「幅 / 高さ」の比率で指定する",
      "widthだけ決めればheightは比率から自動計算されるので、レイアウトシフト防止になる",
      "img・videoにはobject-fit: coverを組み合わせると、はみ出た部分をきれいにトリミングできる",
    ],
    html: `<h2>🖼 aspect-ratioで縦横比を固定</h2>
<div class="gallery">
  <div class="box ratio-16-9">
    <img src="https://picsum.photos/seed/a/400/400" alt="サンプル画像1" />
    <span class="label">16 / 9</span>
  </div>
  <div class="box ratio-1-1">
    <img src="https://picsum.photos/seed/b/400/400" alt="サンプル画像2" />
    <span class="label">1 / 1</span>
  </div>
  <div class="box ratio-4-3">
    <img src="https://picsum.photos/seed/c/400/400" alt="サンプル画像3" />
    <span class="label">4 / 3</span>
  </div>
</div>
<p class="hint">元画像はすべて正方形(400×400)。box側のaspect-ratioが違うだけで枠の形が変わり、object-fit: coverで自動トリミングされる。</p>`,
    css: `body {
  font-family: sans-serif;
  padding: 16px;
}
.gallery {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}
.box {
  position: relative;
  width: 160px;
  overflow: hidden;
  border-radius: 8px;
  background: #eee;
}
/* ここがポイント: widthだけ決めて、heightはaspect-ratioに任せる */
.ratio-16-9 {
  aspect-ratio: 16 / 9;
}
.ratio-1-1 {
  aspect-ratio: 1 / 1;
}
.ratio-4-3 {
  aspect-ratio: 4 / 3;
}
.box img {
  width: 100%;
  height: 100%;
  /* 枠の比率に合わせてはみ出た部分をトリミング */
  object-fit: cover;
  display: block;
}
.label {
  position: absolute;
  right: 4px;
  bottom: 4px;
  padding: 2px 6px;
  font-size: 11px;
  color: white;
  background: rgba(0, 0, 0, 0.55);
  border-radius: 4px;
}
.hint {
  margin-top: 10px;
  font-size: 12px;
  color: #777;
}`,
    js: ``,
  },

  {
    id: "html-details-exclusive-accordion",
    title: "details の name属性 — JSなしで排他的アコーディオン",
    category: "HTML",
    level: "応用",
    modern: true,
    date: "2026-07-25",
    summary:
      "複数のdetailsに同じname属性を付けるだけで「1つ開くと他が自動で閉じる」排他的アコーディオンになる。JS不要でFAQなどに便利。",
    description:
      "details要素はもともと1つずつ独立して開閉するもので、複数並べても全部同時に開いたままにできてしまいます。「1つ開いたら他は自動で閉じる」いわゆる排他的アコーディオン(exclusive accordion)を作るには、以前はJavaScriptで自前管理する必要がありました。そこに追加されたのがdetailsのname属性です。同じname値を持つdetails同士を1つのグループとして扱い、そのうちどれか1つを開くと、同じグループの他のdetailsをブラウザが自動的に閉じてくれます。グループ内の要素は兄弟要素である必要はなく、離れた場所にあってもname値さえ揃っていれば正しく連動します。この機能はChrome 120、Safari 17.2、Firefox 130(2024年後半に安定版で有効化)で対応が進み、主要ブラウザで広く使えるようになっています。ただし対応前の古いブラウザでは通常のdetailsとして(排他にならず)動作するだけなので、致命的な壊れ方はしません。",
    points: [
      "同じname属性を持つdetails同士は1グループになり、1つ開くと他が自動で閉じる",
      "JSでのopen/closeの手動管理が不要になり、HTMLだけでFAQやアコーディオンメニューが作れる",
      "グループ内の要素は兄弟である必要はない(name値だけで紐づく)。未対応環境でも通常のdetailsとして壊れずに動く",
    ],
    html: `<h2>❓ よくある質問(排他的アコーディオン)</h2>
<details name="faq">
  <summary>送料はいくらですか?</summary>
  <p>全国一律 500円です。5,000円以上のご注文で送料無料になります。</p>
</details>
<details name="faq">
  <summary>返品はできますか?</summary>
  <p>商品到着後30日以内であれば返品を受け付けています。</p>
</details>
<details name="faq">
  <summary>支払い方法は何がありますか?</summary>
  <p>クレジットカード・銀行振込・代金引換に対応しています。</p>
</details>
<p class="hint">同じ name="faq" を持つ3つのdetailsのうち、開けるのは常に1つだけ。試しに複数クリックしてみて。</p>`,
    css: `body {
  font-family: sans-serif;
  padding: 16px;
}
details {
  border: 2px solid #f0cfe0;
  border-radius: 8px;
  margin-bottom: 8px;
  overflow: hidden;
}
summary {
  padding: 10px 14px;
  cursor: pointer;
  font-weight: bold;
  color: #b05585;
  background: #fff6fa;
}
details[open] summary {
  background: #ffe3f0;
}
details p {
  margin: 0;
  padding: 10px 14px;
  color: #555;
}
.hint {
  margin-top: 10px;
  font-size: 12px;
  color: #777;
}`,
    js: ``,
  },

  {
    id: "js-classlist-toggle",
    title: "classList — クラスの出し入れでUIを操る",
    category: "JS",
    level: "基礎",
    date: "2026-07-27",
    summary:
      "タスクをクリックして完了クラスをtoggle、ボタンでまとめてadd/removeして、classListの基本メソッド(add/remove/toggle/contains)を体で覚える見本。",
    description:
      "要素が持つクラスをJavaScriptから操作したいとき、element.className = \"foo bar\" のように文字列を直接書き換える方法もありますが、これでは既存のクラスをうっかり消してしまったり、スペースの有無でtypoが起きたりしがちです。classListプロパティを使うと、要素が持つクラスの集合をDOMTokenListという専用の形で安全に操作できます。add(name)で追加、remove(name)で削除、toggle(name)で「あれば外す・なければ付ける」を1回の呼び出しで切り替え、contains(name)で今そのクラスを持っているかどうかをtrue/falseで判定できます。toggle()は第2引数に真偽値を渡すと、その値に応じて明示的にon/offを指定することもできます(例: list.classList.toggle(\"done\", isDone))。見た目の変化そのものはCSS側で「.doneクラスがついた要素はこう見せる」という形であらかじめ定義しておき、JS側は『クラスを付けるか外すか』という状態の管理だけに専念するのが定石です。こうしておくと見た目(CSS)とロジック(JS)の役割がはっきり分かれ、あとから見た目だけ変えたいときもCSSを直すだけで済みます。classListはモダンブラウザはもちろん、かなり昔のブラウザからも使える、非常に安定した基礎的なAPIです。",
    points: [
      "add(name) / remove(name) / toggle(name) / contains(name) の4つを覚えれば、クラスの出し入れのほとんどをカバーできる",
      "toggle(name, force) のように第2引数へ真偽値を渡すと、条件に応じて明示的にon/offを指定できる",
      "見た目の変化はCSS側で「クラスが付いた状態」を定義し、JSは付け外しの判断だけに専念すると役割がすっきり分かれる",
    ],
    html: `<h1>classList — クラスの出し入れでUIを操る</h1>
<p class="lead">タスクをクリックすると完了/未完了を切り替えます。見た目を直接書き換えず、「done」というクラスの有無で表現しています。</p>

<ul id="taskList" class="task-list">
  <li class="task">牛乳を買う</li>
  <li class="task">HTMLの見本を1つ追加する</li>
  <li class="task">部屋を片付ける</li>
  <li class="task">本を10ページ読む</li>
</ul>

<div class="buttons">
  <button id="markAllBtn" type="button">全部完了にする</button>
  <button id="resetBtn" type="button">全部リセット</button>
</div>

<p id="status" class="status">完了: 0 / 4</p>`,
    css: `body {
  font-family: sans-serif;
  padding: 16px;
}
h1 { font-size: 20px; }
.lead { font-size: 13px; color: #6b7a99; margin-bottom: 14px; }

.task-list {
  list-style: none;
  padding: 0;
  margin: 0 0 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.task {
  padding: 10px 14px;
  background: #f3f6ff;
  border: 1px solid #d7e0fb;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.15s, color 0.15s;
  user-select: none;
}
.task:hover { background: #e8edff; }
.task.done {
  background: #eef7ee;
  border-color: #cfe8cf;
  color: #7c8b7c;
  text-decoration: line-through;
}

.buttons {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
}
.buttons button {
  font-size: 13px;
  padding: 7px 12px;
  border: none;
  border-radius: 8px;
  background: #2c9e6b;
  color: white;
  cursor: pointer;
}
.buttons button:hover { background: #227d55; }
#resetBtn { background: #9aa5b1; }
#resetBtn:hover { background: #7c8794; }

.status { font-size: 14px; font-weight: bold; color: #2c9e6b; }`,
    js: `const taskList = document.getElementById("taskList");
const status = document.getElementById("status");
const markAllBtn = document.getElementById("markAllBtn");
const resetBtn = document.getElementById("resetBtn");

function updateStatus() {
  const tasks = taskList.querySelectorAll(".task");
  const doneCount = [...tasks].filter((task) => task.classList.contains("done")).length;
  status.textContent = \`完了: \${doneCount} / \${tasks.length}\`;
}

taskList.addEventListener("click", (event) => {
  const task = event.target.closest(".task");
  if (!task) return;
  // toggleは「あれば外す・なければ付ける」を1回で行う。第2引数に真偽値を渡せば明示的にon/offもできる
  task.classList.toggle("done");
  updateStatus();
});

markAllBtn.addEventListener("click", () => {
  taskList.querySelectorAll(".task").forEach((task) => task.classList.add("done"));
  updateStatus();
});

resetBtn.addEventListener("click", () => {
  taskList.querySelectorAll(".task").forEach((task) => task.classList.remove("done"));
  updateStatus();
});

updateStatus();`,
  },

  {
    id: "html-drag-and-drop",
    title: "HTML Drag and Drop API — draggable属性で並べ替え",
    category: "HTML",
    level: "応用",
    date: "2026-07-30",
    summary:
      "要素にdraggable属性を付けてdragstart/dragover/dropイベントを組み合わせるだけで、マウスで自由に並べ替えられるリストが作れる見本。",
    description:
      "HTML Drag and Drop APIは、要素に draggable=\"true\" を付けて dragstart・dragover・drop などのイベントを組み合わせることで、マウス操作によるドラッグ&ドロップをブラウザ標準の仕組みだけで実現できるAPIです。ドラッグされている要素の情報はDataTransferオブジェクトに載せて運び、dragstart側で event.dataTransfer.setData(\"text/plain\", id) のように保存し、drop側で event.dataTransfer.getData(\"text/plain\") として取り出します。ドロップを受け付ける側の要素では、既定動作(ドロップを許可しない)を dragover イベントで event.preventDefault() することで初めて drop イベントが発火するようになる点に注意が必要です。マウス・トラックパッド操作については主要デスクトップブラウザで長らく安定して使えています。スマホでは事情がブラウザごとに違い、iPhone の Safari は iOS 15 から、Android の Chrome は長押ししてから指を動かすと、ドラッグ&ドロップが動くようになりました。一方、Android 版 Firefox では、指でのドラッグは今も動きません。また、指で動かすときは長押しが必要なので、マウスと同じ使い心地にはなりません。そのためスマホでも同じように並べ替えを提供したい場合は、Pointer Eventsを使った自前実装(このサイトのjs-drag-cardのような方式)や、タッチ対応のドラッグライブラリを別途組み合わせる必要があります。",
    points: [
      "draggable=\"true\" を付けた要素はdragstart / dragend、受け皿側はdragover / drop などのイベントを持つ",
      "運ぶデータはevent.dataTransferにsetData/getDataで出し入れする。drop側はdragoverでpreventDefault()しないと発火しない",
      "デスクトップのマウス操作では広く安定して使える。スマホの指では、iPhone の Safari(iOS 15〜)や Android の Chrome は長押しで動くが、Android 版 Firefox では動かないため、どのスマホでも同じに動かしたいなら Pointer Events での代替実装を考える",
    ],
    html: `<h1>タスクをドラッグして並べ替え</h1>
<p class="lead">カードをつかんで上下にドラッグすると順番を入れ替えられます(マウス・トラックパッド向け)。</p>

<ul id="taskList" class="drag-list">
  <li class="drag-item" draggable="true" data-id="1">📄 企画書をまとめる</li>
  <li class="drag-item" draggable="true" data-id="2">📞 クライアントに連絡</li>
  <li class="drag-item" draggable="true" data-id="3">🎨 デザイン案を確認</li>
  <li class="drag-item" draggable="true" data-id="4">🚀 リリース準備</li>
</ul>

<p id="status" class="status">並べ替えの回数: 0</p>`,
    css: `body {
  font-family: sans-serif;
  padding: 16px;
}
h1 { font-size: 20px; }
.lead { font-size: 13px; color: #6b7a99; margin-bottom: 14px; }

.drag-list {
  list-style: none;
  padding: 0;
  margin: 0 0 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.drag-item {
  padding: 12px 14px;
  background: #fff8ec;
  border: 2px solid #f0d9a6;
  border-radius: 8px;
  cursor: grab;
  user-select: none;
  transition: background 0.15s, opacity 0.15s, border-color 0.15s;
}
.drag-item:active { cursor: grabbing; }
.drag-item.dragging {
  opacity: 0.4;
}
.drag-item.drag-over {
  border-color: #d98c2b;
  background: #ffedcf;
}

.status { font-size: 13px; color: #b5772c; font-weight: bold; }`,
    js: `const taskList = document.getElementById("taskList");
const status = document.getElementById("status");
let dragCount = 0;
let draggedItem = null;

taskList.addEventListener("dragstart", (event) => {
  const item = event.target.closest(".drag-item");
  if (!item) return;
  draggedItem = item;
  // ドラッグ中の要素のidをDataTransferに載せて運ぶ
  event.dataTransfer.setData("text/plain", item.dataset.id);
  event.dataTransfer.effectAllowed = "move";
  item.classList.add("dragging");
});

taskList.addEventListener("dragend", (event) => {
  const item = event.target.closest(".drag-item");
  if (item) item.classList.remove("dragging");
  taskList.querySelectorAll(".drag-over").forEach((el) => el.classList.remove("drag-over"));
});

taskList.addEventListener("dragover", (event) => {
  const item = event.target.closest(".drag-item");
  if (!item || item === draggedItem) return;
  // dropイベントを発火させるには既定動作をキャンセルする必要がある
  event.preventDefault();
  item.classList.add("drag-over");
});

taskList.addEventListener("dragleave", (event) => {
  const item = event.target.closest(".drag-item");
  if (item) item.classList.remove("drag-over");
});

taskList.addEventListener("drop", (event) => {
  event.preventDefault();
  const target = event.target.closest(".drag-item");
  if (!target || !draggedItem || target === draggedItem) return;
  target.classList.remove("drag-over");

  // targetの直前に挿入するか直後に挿入するかをDOM順で判定する
  const items = [...taskList.children];
  const draggedIndex = items.indexOf(draggedItem);
  const targetIndex = items.indexOf(target);
  if (draggedIndex < targetIndex) {
    target.after(draggedItem);
  } else {
    target.before(draggedItem);
  }

  dragCount++;
  status.textContent = \`並べ替えの回数: \${dragCount}\`;
});`,
  },

  {
    id: "js-optional-chaining",
    title: "オプショナルチェーン(?.)とNull合体演算子(??)",
    category: "JS",
    level: "基礎",
    date: "2026-08-01",
    summary:
      "ネストしたプロパティが存在するかわからないときに ?. で安全にたどり、?? で「値がない時だけ」既定値に切り替える書き方の見本。",
    description:
      "オプショナルチェーン(?.)は、プロパティアクセスやメソッド呼び出しの途中でオブジェクトがnullまたはundefinedだった場合に、エラーを投げずにundefinedを返す演算子です。従来はuser && user.address && user.address.cityのように何段階もnullチェックを重ねる必要がありましたが、user?.address?.cityと書くだけで同じ安全性を得られます。プロパティアクセス(?.)だけでなく、関数呼び出し(?.())や計算プロパティアクセス(?.[])にも使えます。合わせてよく使われるのがNull合体演算子(??)で、左辺がnullまたはundefinedのときだけ右辺の既定値に置き換わります。よく似た||との違いは、||が0や空文字列、falseなどすべてのfalsy値を置き換えてしまうのに対し、??はnull/undefinedだけを対象にする点です。年齢0や空文字列のニックネームのように「値として意図的に設定されたfalsy値」を残したい場面では??を使うのが安全です。どちらもECMAScript 2020(ES2020)で標準化された構文で、MDNのBaseline判定では、?. は2020年7月から全主要ブラウザで使えるようになり(その約2年半後に Widely Available)、?? もいまは Widely Available となっており、主要ブラウザで長く安定して使えます。",
    points: [
      "user.address?.city のように ?. をつなげると、途中のaddressがnull/undefinedでもエラーにならずundefinedを返す(&&を重ねるnullチェックが不要になる)",
      "?? は左辺がnullまたはundefinedのときだけ右辺の既定値を使う。0や空文字列など「値としては存在するfalsy値」はそのまま残るのが||との決定的な違い",
      "?.() で関数呼び出し、?.[] で計算プロパティアクセスも安全にできる。ES2020で標準化され、?. は2020年7月から全主要ブラウザで使える(いまは Baseline Widely Available)"
    ],
    html: `<h1>ユーザープロフィールカード</h1>
<p class="lead">存在するかわからないネストしたプロパティを、?.(オプショナルチェーン)と??(Null合体演算子)で安全に読み取る見本です。ボタンでユーザーを切り替えてみてください。</p>

<div class="controls">
  <button class="active">田中さん</button>
  <button>鈴木さん</button>
  <button>佐藤さん</button>
</div>

<div id="card" class="card"></div>`,
    css: `body {
  font-family: sans-serif;
  padding: 16px;
}
h1 { font-size: 20px; }
.lead { font-size: 13px; color: #6b7a99; margin-bottom: 14px; }

.controls {
  display: flex;
  gap: 8px;
  margin-bottom: 14px;
}
.controls button {
  padding: 8px 14px;
  border: 2px solid #d8e0f0;
  border-radius: 999px;
  background: #fff;
  cursor: pointer;
  font-size: 13px;
}
.controls button.active {
  background: #3a6df0;
  border-color: #3a6df0;
  color: #fff;
}

.card {
  border: 1px solid #e2e8f5;
  border-radius: 10px;
  padding: 16px 18px;
  background: #f8faff;
}
.card h2 { margin: 0 0 10px; font-size: 17px; }
.card dl {
  margin: 0;
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 6px 12px;
}
.card dt { color: #6b7a99; font-size: 12px; }
.card dd { margin: 0; font-size: 13px; font-weight: bold; }`,
    js: `const users = [
  { name: "田中", age: 28, nickname: "たなたな", address: { city: "東京都" }, social: { twitter: "@tanaka_dev" } },
  { name: "鈴木", age: 0, nickname: "", address: { city: "" }, social: null },
  { name: "佐藤", age: null },
];

const card = document.getElementById("card");
const buttons = document.querySelectorAll(".controls button");

function render(index) {
  const user = users[index];

  // ?. で存在しないかもしれないネストのプロパティを安全にたどる(途中がnull/undefinedならundefinedを返す)
  const city = user.address?.city;
  const twitter = user.social?.twitter;

  // ?? は左辺がnull/undefinedのときだけ右辺に切り替わる(0や""は「値がある」として残る)
  const ageText = user.age ?? "非公開";
  const nicknameNullish = user.nickname ?? "(未設定)";
  const nicknameOr = user.nickname || "(未設定)"; // 比較用:||だと""や0も置き換わってしまう

  const rows = [
    ["年齢 (?? 使用)", String(ageText)],
    ["市区町村", city ?? "登録なし"],
    ["Twitter", twitter ?? "登録なし"],
    ["ニックネーム (?? 使用)", '"' + nicknameNullish + '"'],
    ["ニックネーム (|| 使用・比較用)", '"' + nicknameOr + '"'],
  ];

  card.textContent = "";

  const h2 = document.createElement("h2");
  h2.textContent = user.name;
  card.appendChild(h2);

  const dl = document.createElement("dl");
  rows.forEach(([label, value]) => {
    const dt = document.createElement("dt");
    dt.textContent = label;
    const dd = document.createElement("dd");
    dd.textContent = value;
    dl.appendChild(dt);
    dl.appendChild(dd);
  });
  card.appendChild(dl);

  buttons.forEach((b, i) => b.classList.toggle("active", i === index));
}

buttons.forEach((btn, i) => {
  btn.addEventListener("click", () => render(i));
});

render(0);`,
  },

  {
    id: "html-fieldset-output",
    title: "fieldset・legend・outputで作る割り勘計算フォーム",
    category: "HTML",
    level: "基礎",
    date: "2026-08-02",
    summary:
      "関連する入力をfieldsetでひとまとめにし、計算結果をoutput要素で表示する、フォームの基本の型。",
    description:
      "フォームが長くなってくると、「どの入力とどの入力が関連しているか」が見た目だけではわかりにくくなります。fieldsetは関連する入力欄をひとまとまりに囲むための要素で、中に置いたlegendがそのグループの見出しになります。ブラウザは既定でfieldsetの周りに枠線を描き、legendを枠線に重ねて表示します。スクリーンリーダーでもlegendはグループ名として読み上げられるため、「このinputは何についての入力か」が伝わりやすくなります。もう一つの主役がoutput要素で、input・selectなど何らかの計算や操作の「結果」を表示するために使います。for属性に計算のもとになった入力欄のid(スペース区切りで複数可)を書いておくと、「どの入力から導かれた結果か」という関連づけができます。output自体に計算機能があるわけではないので、値の更新はJavaScriptで行う必要がありますが、fieldset全体にinputイベントを1つ仕込むだけで、中の複数の入力すべての変更をまとめて拾えます(イベントデリゲーション)。fieldset・legend・outputはいずれもHTMLの基本的なフォーム要素として長年安定して使えます。",
    points: [
      "fieldsetは関連する入力をグループ化し、legendがその見出しになる(スクリーンリーダーでもグループ名として読み上げられる)",
      "outputは計算・操作の結果を表示するための要素。for属性で「どの入力から計算したか」をid参照で紐づけられる",
      "fieldset(またはform)にinputイベントを1つ仕込めば、中のすべての入力欄の変更をイベントデリゲーションでまとめて拾える",
    ],
    html: `<form>
  <fieldset>
    <legend>割り勘計算</legend>
    <p>
      <label for="total">合計金額(円)</label><br>
      <input type="number" id="total" value="12000" min="0" step="100">
    </p>
    <p>
      <label for="people">人数</label><br>
      <input type="number" id="people" value="4" min="1" step="1">
    </p>
    <p class="result">
      ひとり <output for="total people" id="perPerson">0</output> 円
    </p>
  </fieldset>
</form>`,
    css: `body {
  font-family: sans-serif;
  padding: 16px;
}
fieldset {
  border: 2px solid #cfe0ff;
  border-radius: 12px;
  padding: 16px 18px;
  max-width: 320px;
}
legend {
  padding: 0 8px;
  font-weight: bold;
  color: #3a6df0;
}
label {
  font-size: 13px;
  color: #4a5568;
}
input[type="number"] {
  font-size: 15px;
  padding: 6px 10px;
  border: 2px solid #e2e8f5;
  border-radius: 8px;
  width: 140px;
  margin-top: 4px;
}
.result {
  margin-top: 14px;
  font-size: 15px;
}
output {
  font-size: 22px;
  font-weight: bold;
  color: #3a6df0;
}`,
    js: `const form = document.querySelector("form");
const total = document.getElementById("total");
const people = document.getElementById("people");
const output = document.getElementById("perPerson");

function calc() {
  // valueAsNumberは数値のinputを直接数値として読める(parseIntの手間が要らない)
  const t = total.valueAsNumber || 0;
  const p = people.valueAsNumber || 1;
  const perPerson = Math.ceil(t / p);
  output.textContent = perPerson.toLocaleString();
}

// fieldsetの中の入力ならどれが変わってもここに1つのリスナーで拾える(イベントデリゲーション)
form.addEventListener("input", calc);

calc();`,
  },

  {
    id: "html-custom-element",
    title: "カスタム要素をつくる — customElements.define",
    category: "HTML",
    level: "応用",
    date: "2026-08-03",
    summary:
      "class extends HTMLElementとcustomElements.defineで、<like-button>のような独自タグを自作。Shadow DOMでスタイルも閉じ込める。",
    description:
      "カスタム要素(Custom Elements)は、独自のHTMLタグをJavaScriptで定義できる仕組みです。class extends HTMLElement でクラスを作り、customElements.define(\"タグ名\", クラス) で登録すると、<like-button> のようにまるで標準タグかのように書くだけで使える再利用部品になります。タグ名には必ずハイフンを含める必要があり(将来ブラウザが追加する標準タグ名との衝突を避けるため)、これによってブラウザは「これは独自タグだ」と判別します。attachShadow({ mode: \"open\" }) でShadow DOMを作ると、要素の中のHTML構造とCSSがページ本体から隔離され、外側のスタイルに影響されたり影響を与えたりしない、閉じた部品になります。HTMLElementを継承して作るこの方式(オートノマスなカスタム要素)とShadow DOMは、2020年1月時点で全主要ブラウザがBaseline対応済みの安定した機能で、Web Componentsという仕組みの中核をなしています。なお、既存のHTMLタグ(buttonなど)を拡張する「Customized Built-in Elements」という別方式は、SafariがサポートしないためBaseline未達である点に注意してください。",
    points: [
      "class extends HTMLElement { ... } と customElements.define(\"タグ名\", クラス) で独自タグを定義できる(タグ名は必ずハイフンを含む)",
      "connectedCallback() は要素が実際にDOMへ挿入された瞬間に呼ばれる。属性を読むならconstructorより安全",
      "attachShadow({ mode: \"open\" }) でShadow DOMを作ると、中のCSSがページ本体のスタイルと衝突しない",
    ],
    html: `<h1>カスタム要素 — &lt;like-button&gt;</h1>
<p class="lead">JSで定義した独自タグを、標準タグと同じように書くだけで使える。</p>

<like-button count="3"></like-button>
<like-button count="12" label="ナイス"></like-button>
<like-button></like-button>`,
    css: `body {
  font-family: sans-serif;
  padding: 16px;
}
h1 { font-size: 20px; }
.lead { color: #a294b8; font-size: 13px; margin-bottom: 16px; }

/* like-button自体はカスタム要素。ここでは並び方だけ外側から整える */
like-button {
  display: inline-block;
  margin: 4px 8px 4px 0;
}`,
    js: `// HTMLElementを継承して、独自のふるまいを持つクラスを作る
class LikeButton extends HTMLElement {
  connectedCallback() {
    // ページに実際に配置された瞬間に呼ばれる(属性がまだ無いconstructor内より安全)
    const initial = Number(this.getAttribute("count")) || 0;
    const label = this.getAttribute("label") || "Like";
    let liked = false;

    // Shadow DOMを作ると、中のHTML構造とCSSがページ本体から隔離される
    const shadow = this.attachShadow({ mode: "open" });

    const style = document.createElement("style");
    style.textContent =
      "button { display: inline-flex; align-items: center; gap: 6px; " +
      "padding: 8px 16px; border: 2px solid #ff7ab6; border-radius: 999px; " +
      "background: white; color: #ff7ab6; font-size: 15px; font-family: sans-serif; cursor: pointer; } " +
      "button.liked { background: #ff7ab6; color: white; }";

    const button = document.createElement("button");
    button.type = "button";
    button.innerHTML =
      '<span class="heart">🤍</span> <span class="label"></span> <span class="num"></span>';

    shadow.append(style, button);

    const heart = button.querySelector(".heart");
    const labelEl = button.querySelector(".label");
    const num = button.querySelector(".num");

    labelEl.textContent = label;
    num.textContent = initial;

    button.addEventListener("click", () => {
      liked = !liked;
      heart.textContent = liked ? "❤️" : "🤍";
      num.textContent = initial + (liked ? 1 : 0);
      button.classList.toggle("liked", liked);
    });
  }
}

// タグ名とクラスを結びつける(タグ名は必ずハイフンを含む)
customElements.define("like-button", LikeButton);`,
  },

  {
    id: "js-set-collection",
    title: "Set — 重複のないコレクションでタグを管理する",
    category: "JS",
    level: "基礎",
    date: "2026-08-07",
    summary:
      "タグ入力フォームをSetだけで実装。同じタグを何度追加しても増えない「重複しない集合」の性質を体で覚える見本。",
    description:
      "Set は「重複しない値の集まり」を表すビルトインオブジェクトで、配列と並んでよく使うデータ構造の1つです。new Set() で空のSetを作り、add(value) で値を追加しますが、すでに同じ値が入っていれば何も起きません(エラーにもならず、静かに無視されます)。この「同じ値かどうか」の判定は === とほぼ同じですが、NaN 同士は同じ値として扱われる点だけ異なります(SameValueZeroというアルゴリズム)。has(value) で存在確認、delete(value) で削除、size プロパティで件数を取得でき、配列の length のようにインデックスで要素へアクセスすることはできません。代わりに for...of やスプレッド構文 [...set] で挿入順のまま反復・配列化できるため、「配列からダブりを消す」用途では [...new Set(array)] という1行がよく使われます。存在確認(has)は配列の includes よりも高速に働くよう設計されているため、大量のデータに対して「入っているかどうか」だけを繰り返し調べたい場面(タグ・選択状態・訪問済みIDの管理など)に向いています。",
    points: [
      "add(value) は同じ値を渡しても増えない。has(value) で存在確認、delete(value) で削除、size で件数を取得する",
      "配列と違いインデックスはないが、for...of や [...set] で挿入順のまま反復・配列化できる",
      "[...new Set(array)] は配列から重複を取り除く定番の書き方",
    ],
    html: `<div class="app">
  <h1>🏷️ タグマネージャー</h1>
  <p class="lead">同じタグを追加しようとすると、Setが自動ではじきます。</p>

  <div class="input-row">
    <input id="tagInput" type="text" placeholder="タグを入力(例: 旅行)">
    <button id="addBtn" type="button">追加</button>
  </div>

  <p id="status" class="status">タグ: 0件</p>
  <ul id="tagList" class="tag-list"></ul>
</div>`,
    css: `body {
  font-family: sans-serif;
  padding: 16px;
}
h1 { font-size: 20px; margin-bottom: 4px; }
.lead { font-size: 13px; color: #6b7a99; margin-bottom: 14px; }

.input-row {
  display: flex;
  gap: 8px;
  margin-bottom: 10px;
}
#tagInput {
  flex: 1;
  padding: 8px 10px;
  border: 1px solid #cfd6e6;
  border-radius: 8px;
  font-size: 14px;
}
#addBtn {
  padding: 8px 16px;
  border: none;
  border-radius: 8px;
  background: #7c5cff;
  color: white;
  font-size: 14px;
  cursor: pointer;
}
#addBtn:hover { background: #6544e0; }

.status { font-size: 13px; color: #7c5cff; font-weight: bold; margin-bottom: 10px; }

.tag-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.tag {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 8px 6px 12px;
  background: #f1ecff;
  border: 1px solid #ddd0ff;
  border-radius: 999px;
  font-size: 13px;
  color: #4a3b8f;
}
.tag button {
  border: none;
  background: transparent;
  color: #8a7cc7;
  cursor: pointer;
  font-size: 14px;
  line-height: 1;
  padding: 2px 4px;
}
.tag button:hover { color: #4a3b8f; }`,
    js: `const tagInput = document.getElementById("tagInput");
const addBtn = document.getElementById("addBtn");
const status = document.getElementById("status");
const tagList = document.getElementById("tagList");

// Setは「重複しない値の集まり」。同じ値を何度addしても1つにまとまる
const tags = new Set();

function render() {
  tagList.innerHTML = "";

  // for...ofやスプレッド構文で、挿入した順のまま反復・配列化できる
  for (const tag of tags) {
    const li = document.createElement("li");
    li.className = "tag";
    li.innerHTML = \`<span>\${tag}</span><button type="button" aria-label="\${tag}を削除">×</button>\`;
    li.querySelector("button").addEventListener("click", () => {
      tags.delete(tag);
      render();
    });
    tagList.appendChild(li);
  }

  status.textContent = \`タグ: \${tags.size}件\`;
}

function addTag() {
  const value = tagInput.value.trim();
  if (!value) return;

  // has()で先に確認しなくても、addは同じ値なら実質何もしない。ここではメッセージを出すために確認している
  if (tags.has(value)) {
    status.textContent = \`「\${value}」はすでに追加済みです\`;
    tagInput.value = "";
    return;
  }

  tags.add(value);
  tagInput.value = "";
  render();
}

addBtn.addEventListener("click", addTag);
tagInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") addTag();
});

render();`,
  },

  {
    id: "js-resize-observer",
    title: "ResizeObserverで要素のサイズ変化を監視する",
    category: "JS",
    level: "応用",
    date: "2026-08-09",
    summary: "要素の幅や高さが変わった瞬間をJSで検知。レスポンシブなカード内レイアウトの切り替えなどに使える。",
    description:
      "ResizeObserver は「監視している要素の実際の表示サイズが変わったとき」に呼び出されるAPIです。window の resize イベントは画面全体のサイズ変化しか拾えませんが、ResizeObserver は個々の要素(サイドバーの開閉やコンテナクエリが効かない古いブラウザ向けの代替など)のサイズ変化をピンポイントに検知できます。2020年7月ごろから主要ブラウザで使えるようになった、幅広く利用可能な(Baseline Widely available)APIです。ここではCSSの resize:both で手動リサイズできる箱を用意し、サイズに応じて表示ラベルを切り替えます。",
    points: [
      "new ResizeObserver(callback) で監視役を作り、observer.observe(要素) で監視開始",
      "callbackの引数 entries から entry.contentRect.width / height でサイズが取れる",
      "window の resize イベントと違い、特定の要素だけのサイズ変化を軽量に検知できる",
    ],
    html: `<div class="box" id="box">
  <p>右下の角をドラッグしてサイズを変えてみて 🖱️</p>
  <p class="size" id="sizeLabel">--- x ---</p>
  <p class="mode" id="modeLabel">サイズ: ふつう</p>
</div>`,
    css: `body {
  font-family: sans-serif;
  padding: 20px;
}

.box {
  resize: both;
  overflow: auto;
  width: 260px;
  height: 160px;
  min-width: 160px;
  min-height: 100px;
  max-width: 90vw;
  padding: 16px;
  border: 2px solid #b8a8ff;
  border-radius: 12px;
  background: #f6f3ff;
  box-sizing: border-box;
}

.size {
  font-weight: bold;
  color: #4a3b8f;
}

.mode {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 999px;
  background: #e4dcff;
  color: #4a3b8f;
  font-size: 13px;
}

.mode.wide {
  background: #d3f5e0;
  color: #1f7a4d;
}`,
    js: `const box = document.getElementById("box");
const sizeLabel = document.getElementById("sizeLabel");
const modeLabel = document.getElementById("modeLabel");

// 「この要素のサイズが変わったら教えて」という監視員を作る
const observer = new ResizeObserver((entries) => {
  for (const entry of entries) {
    // contentRect にpadding分を除いた実際のコンテンツサイズが入っている
    const width = Math.round(entry.contentRect.width);
    const height = Math.round(entry.contentRect.height);

    sizeLabel.textContent = \`\${width} x \${height}\`;

    if (width >= 320) {
      modeLabel.textContent = "サイズ: ワイド";
      modeLabel.classList.add("wide");
    } else {
      modeLabel.textContent = "サイズ: ふつう";
      modeLabel.classList.remove("wide");
    }
  }
});

// 監視スタート。以降はリサイズのたびに自動でcallbackが呼ばれる
observer.observe(box);`,
  },

  {
    id: "html-video-audio",
    title: "video・audio要素 — ブラウザ標準のメディアプレイヤー",
    category: "HTML",
    level: "応用",
    date: "2026-08-10",
    summary: "controls属性だけで再生UIが手に入る。source要素で形式違いに備え、track要素で字幕もつけられる。",
    description:
      "video タグと audio タグは、プラグイン不要でブラウザに動画・音声を再生させるHTML5からの標準機能です。controls 属性を1つ書くだけで、再生/一時停止・シークバー・音量・全画面といった操作UIをブラウザが用意してくれます。中に複数の source 要素を並べておくと、ブラウザは対応している形式を上から順に探して読み込むため、形式違いによる再生できないトラブルを防げます(全ての source が使えない場合に備え、最後にフォールバック用のテキストも入れておきます)。さらに track 要素(kind=\"captions\")を使うと、WebVTTという字幕専用フォーマットのテキストを字幕として表示できます。この見本では、その場でJavaScriptからWebVTTのテキストを組み立ててBlobにし、URL.createObjectURL()でtrackのsrcに渡しています。サーバーに.vttファイルを置かなくても、字幕の仕組みを手元で試せる小技です。",
    points: [
      "controls属性だけで再生・音量・全画面などのUIがまるごと手に入る",
      "source要素を複数並べると、ブラウザが対応形式を自動で選んでくれる(フォールバック)",
      "track要素(kind=\"captions\")+WebVTT形式で字幕をつけられる。Blob URLでその場生成も可能",
    ],
    html: `<h1>video要素 — 動画プレイヤー</h1>
<p class="hint">右下の「CC」ボタンで字幕のON/OFFを切り替えられます</p>

<video id="myVideo" controls width="480" poster="https://picsum.photos/id/1043/480/270">
  <source src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4" type="video/mp4">
  <track id="captionTrack" kind="captions" srclang="ja" label="日本語字幕" default>
  お使いのブラウザは video タグに対応していません。
</video>

<h2>audio要素 — 音声プレイヤー</h2>
<audio controls>
  <source src="https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3" type="audio/mpeg">
  お使いのブラウザは audio タグに対応していません。
</audio>`,
    css: `body {
  font-family: sans-serif;
  padding: 16px;
}
h1 { font-size: 20px; }
h2 { font-size: 16px; margin-top: 28px; }

.hint {
  font-size: 13px;
  color: #a294b8;
}

video, audio {
  max-width: 100%;
  border-radius: 12px;
}

video {
  border: 3px solid #ffd3e6;
}`,
    js: `// WebVTT形式の字幕テキストをその場で組み立てる
// (本来は .vtt ファイルをサーバーに置いて track の src に指定する)
const vtt = \`WEBVTT

00:00:00.000 --> 00:00:03.000
🌸 お花畑の映像です

00:00:03.000 --> 00:00:07.000
(この動画に音声はありません)\`;

// テキストをBlob(ファイルのようなデータ)に変換し、
// それを指すURLを作ってtrack要素のsrcに渡す
const blob = new Blob([vtt], { type: "text/vtt" });
const captionTrack = document.querySelector("#captionTrack");
captionTrack.src = URL.createObjectURL(blob);`,
  },

  {
    id: "js-map-inventory",
    title: "Map — キーと値のペアで在庫を数える",
    category: "JS",
    level: "基礎",
    date: "2026-08-11",
    summary:
      "果物ボタンを押すたびにMapで個数をカウントする在庫アプリ。set・get・has・delete・sizeをひと通り体験できる見本。",
    description:
      "Map は「キーと値のペア」を順序を保ったまま管理できるビルトインオブジェクトです。オブジェクト({})でも似たことはできますが、Map には次のような違いがあります。まず、キーに文字列以外(数値・オブジェクト・関数など)をそのまま使え、勝手に文字列へ変換されません。次に、size プロパティで件数を即座に取得できます(オブジェクトだと Object.keys(obj).length のような一手間が必要)。さらに for...of や map.entries() / map.keys() / map.values() で挿入した順のまま反復できるため、「あとから追加した順に表示したい」場面で扱いやすいのも特徴です。基本操作は set(key, value) で追加・更新、get(key) で取得、has(key) で存在確認、delete(key) で削除の4つだけなので、Set(重複しない値の集合)と対で覚えると整理しやすくなります。この見本では商品名をキー、個数を値にした在庫管理アプリで、追加のたびに get(key) ?? 0 に1を足して set(key, ...) し直すという、カウンター的な使い方を試せます。",
    points: [
      "set(key, value)で追加・更新、get(key)で取得、has(key)で存在確認、delete(key)で削除",
      "キーに文字列以外(数値・オブジェクトなど)もそのまま使える。sizeで件数を即取得できる",
      "for...ofやmap.entries()で挿入順のまま反復できる。Setと対で覚えると整理しやすい",
    ],
    html: `<div class="app">
  <h1>📦 在庫カウンター</h1>
  <p class="lead">ボタンを押すたびにMapで個数を+1します。</p>

  <div class="btn-row">
    <button type="button" data-item="🍎 りんご">🍎 りんご</button>
    <button type="button" data-item="🍌 バナナ">🍌 バナナ</button>
    <button type="button" data-item="🍇 ぶどう">🍇 ぶどう</button>
    <button type="button" data-item="🍊 みかん">🍊 みかん</button>
  </div>

  <p id="status" class="status">種類: 0件 / 合計: 0個</p>
  <ul id="stockList" class="stock-list"></ul>
</div>`,
    css: `body {
  font-family: sans-serif;
  padding: 16px;
}
h1 { font-size: 20px; margin-bottom: 4px; }
.lead { font-size: 13px; color: #8a7256; margin-bottom: 14px; }

.btn-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
}
.btn-row button {
  padding: 8px 14px;
  border: 1px solid #f3c88a;
  border-radius: 8px;
  background: #fff6e9;
  font-size: 14px;
  cursor: pointer;
}
.btn-row button:hover { background: #ffe9c2; }

.status { font-size: 13px; color: #d97706; font-weight: bold; margin-bottom: 10px; }

.stock-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.stock-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  background: #fff8ee;
  border: 1px solid #f3dfb8;
  border-radius: 8px;
  font-size: 14px;
}
.stock-item .count { font-weight: bold; color: #b45309; }
.stock-item button {
  border: none;
  background: transparent;
  color: #c08a4f;
  cursor: pointer;
  font-size: 13px;
}
.stock-item button:hover { color: #7c4a12; }`,
    js: `const buttons = document.querySelectorAll(".btn-row button");
const status = document.getElementById("status");
const stockList = document.getElementById("stockList");

// Mapは「キーと値のペア」を挿入順のまま保持できるコレクション
// キー: 商品名(文字列), 値: 個数(数値)
const stock = new Map();

function render() {
  stockList.innerHTML = "";

  // for...ofで [キー, 値] のペアを挿入順のまま取り出せる
  for (const [name, count] of stock) {
    const li = document.createElement("li");
    li.className = "stock-item";
    li.innerHTML = \`<span>\${name} <span class="count">×\${count}</span></span><button type="button" aria-label="\${name}を削除">削除</button>\`;
    li.querySelector("button").addEventListener("click", () => {
      stock.delete(name);
      render();
    });
    stockList.appendChild(li);
  }

  // sizeでキーの種類数、valuesを合計して総個数を出す
  const total = [...stock.values()].reduce((sum, n) => sum + n, 0);
  status.textContent = \`種類: \${stock.size}件 / 合計: \${total}個\`;
}

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const name = btn.dataset.item;
    // get(key)は無ければundefinedを返すので、?? 0で初期値を補ってから+1する
    const current = stock.get(name) ?? 0;
    stock.set(name, current + 1);
    render();
  });
});

render();`,
  },

  {
    id: "css-custom-properties",
    title: "CSSカスタムプロパティ(CSS変数)入門",
    category: "CSS",
    level: "基礎",
    date: "2026-08-12",
    summary:
      "「--accent」のようなCSS変数をvar()で使う基本を、カラーピッカーで色を書き換えながら体験する見本。",
    description:
      "CSSカスタムプロパティ(通称CSS変数)は、\`--名前: 値;\` という形で値を保存し、\`var(--名前)\` で参照できる仕組みです。Sassなどのプリプロセッサにある「変数」と似ていますが、決定的に違うのは解決されるタイミングです。プリプロセッサの変数はビルド時に文字列として置き換わって終わりですが、CSSカスタムプロパティはブラウザが実行中ずっと値を保持しているため、JavaScriptから動的に書き換えたり、要素ごとに異なる値を持たせたりできます。:root に定義した変数はページ全体で使える「グローバル変数」のように働きますが、実体は通常のCSSプロパティと同じくカスケード・継承のルールに従っているだけです。そのため、特定の要素の内側で同じ名前を再定義すれば、その要素とその子孫だけ値が上書きされます(外側やきょうだい要素には影響しません)。この性質を利用すると、テーマカラーの一括切り替えや、コンポーネント単位での見た目の上書きが驚くほど簡単に書けます。",
    points: [
      "「--変数名: 値;」で定義し、var(--変数名) で使う。:rootに置くとページ全体で共有できる",
      "通常のCSSプロパティと同じようにカスケード・継承する。特定の要素の中で再定義すれば、その内側だけ値が変わる",
      "element.style.setProperty() / getPropertyValue() でJavaScriptからも読み書きできるので、テーマ切り替えなどに使える",
    ],
    html: `<div class="panel">
  <h3>テーマカラーを変えてみよう</h3>
  <label class="picker-label">
    アクセントカラー:
    <input type="color" id="colorPicker" value="#6366f1" />
  </label>

  <div class="cards">
    <div class="card">
      <h4>カード A</h4>
      <p>共通の <code>--accent</code> をそのまま使っています。</p>
      <button class="btn">ボタン</button>
    </div>
    <div class="card card--override">
      <h4>カード B</h4>
      <p>このカードだけ <code>--accent</code> を内部で上書きしています。</p>
      <button class="btn">ボタン</button>
    </div>
  </div>
</div>`,
    css: `:root {
  --accent: #6366f1;
}

.panel {
  padding: 20px;
  font-family: system-ui, sans-serif;
}

.picker-label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
}

.cards {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.card {
  width: 200px;
  padding: 16px;
  border: 2px solid var(--accent);
  border-radius: 12px;
}

/* このカードの内側だけ --accent を上書きする */
.card--override {
  --accent: #f97316;
}

.btn {
  border: none;
  padding: 8px 16px;
  border-radius: 8px;
  font-weight: bold;
  color: white;
  cursor: pointer;
  /* var(第2引数) でフォールバック値も指定できる */
  background: var(--accent, #6366f1);
}

code {
  background: #f3f4f6;
  padding: 2px 6px;
  border-radius: 4px;
}`,
    js: `const picker = document.querySelector("#colorPicker");

picker.addEventListener("input", (e) => {
  // documentElement(html要素)の --accent を書き換えると、
  // :root で定義した値が上書きされ、上書きしていない要素すべてに伝わる
  document.documentElement.style.setProperty("--accent", e.target.value);
});`,
  },

  {
    id: "html-file-input-preview",
    title: "input type=\"file\" — 選んだ画像をその場でプレビュー",
    category: "HTML",
    level: "基礎",
    date: "2026-08-15",
    summary:
      "ファイル選択ダイアログやドラッグ&ドロップで受け取った画像を、サーバーに送らずブラウザ内だけでプレビュー表示する見本。",
    description:
      "input type=\"file\" はファイル選択ダイアログを開くための標準的な部品です。accept属性で「image/*」のように許可するファイル形式を絞り込め、multiple属性を付けると複数ファイルを一度に選べます。選んだファイルはinput.filesにFileList(Fileオブジェクトの一覧)として入ります。ブラウザ内で画像をプレビューする定番の方法は主に2つあります。ひとつはFileReaderでファイルの中身をBase64のdata URLとして読み込む方法、もうひとつはURL.createObjectURL()でファイルを指す一時的なURL(blob:から始まる)を作る方法です。後者はファイルの中身を丸ごと読み込まずメモリ上の参照を作るだけなので軽量で、画像サイズが大きい場合にも向いています。作ったURLは使い終わったらURL.revokeObjectURL()で明示的に解放するのがマナーです(ページを閉じれば自動的に解放されますが、SPAなど長く動き続けるページではURLが溜まり続けてしまうため)。また、ドラッグ&ドロップで画像を受け取りたい場合は、任意の要素にdragoverとdropのイベントを設定し、e.preventDefault()でブラウザの既定動作(画像を別タブで開こうとする挙動)を止めたうえで、e.dataTransfer.filesからFileListを取り出せば、input要素を経由せずに同じ処理を再利用できます。",
    points: [
      "input要素はtype=\"file\"でファイル選択ダイアログを開ける。accept属性で選べる形式を絞り込み、multiple属性で複数選択を許可できる",
      "URL.createObjectURL(file)でファイルを指す一時URLを作り、img.srcに渡すだけでプレビューできる。使い終わったらrevokeObjectURL()で解放する",
      "dragover/dropイベントとe.preventDefault()、e.dataTransfer.filesを組み合わせると、input要素以外の場所でもファイルのドロップを受け取れる",
    ],
    html: `<div class="uploader">
  <label class="drop-zone" for="fileInput" id="dropZone">
    <span>ここに画像をドラッグ&ドロップ、<br />またはクリックして選択</span>
    <input type="file" id="fileInput" accept="image/*" multiple />
  </label>
  <div id="previewList" class="preview-list"></div>
</div>`,
    css: `.uploader {
  font-family: system-ui, sans-serif;
}

.drop-zone {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  min-height: 100px;
  padding: 16px;
  border: 2px dashed #94a3b8;
  border-radius: 12px;
  color: #475569;
  cursor: pointer;
  transition: 0.15s;
}

.drop-zone.dragover {
  border-color: #6366f1;
  background: #eef2ff;
  color: #4338ca;
}

/* input自体は隠し、labelクリックで開かせる */
.drop-zone input[type="file"] {
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
  overflow: hidden;
}

.preview-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
}

.preview-list img {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
}`,
    js: `const fileInput = document.querySelector("#fileInput");
const previewList = document.querySelector("#previewList");
const dropZone = document.querySelector("#dropZone");

function showPreviews(files) {
  [...files].forEach((file) => {
    if (!file.type.startsWith("image/")) return;

    // ファイルを指す一時URLを作ってそのままimgに渡す
    const url = URL.createObjectURL(file);
    const img = document.createElement("img");
    img.src = url;
    img.alt = file.name;

    // 表示し終わったらメモリ上のURLを解放する
    img.addEventListener("load", () => URL.revokeObjectURL(url));

    previewList.appendChild(img);
  });
}

// ダイアログで選んだ場合
fileInput.addEventListener("change", (e) => {
  showPreviews(e.target.files);
});

// ドラッグ&ドロップで受け取る場合
["dragover", "drop"].forEach((eventName) => {
  dropZone.addEventListener(eventName, (e) => e.preventDefault());
});
dropZone.addEventListener("dragover", () => dropZone.classList.add("dragover"));
dropZone.addEventListener("dragleave", () => dropZone.classList.remove("dragover"));
dropZone.addEventListener("drop", (e) => {
  dropZone.classList.remove("dragover");
  showPreviews(e.dataTransfer.files);
});`,
  },

  {
    id: "js-custom-event",
    title: "CustomEventで作る「疎結合」なコンポーネント間通信",
    category: "JS",
    level: "応用",
    date: "2026-08-16",
    summary:
      "商品カードが「カートに追加」ボタンでCustomEventを発信し、離れた場所のカート表示がそれを受け取って更新するミニショップの見本。発信側と受信側がお互いの実装を知らずに連携できる仕組みを体験する。",
    description:
      "CustomEvent は、ブラウザが用意している click や submit のような「標準イベント」とは別に、自分だけのオリジナルイベントを作れるコンストラクタです。new CustomEvent(\"任意のイベント名\", { detail: 任意のデータ }) で作成し、要素.dispatchEvent(イベント) で発信します。detail プロパティには文字列や数値だけでなくオブジェクトも自由に積め、受け取る側は addEventListener で登録したハンドラの引数(event.detail)からそのデータを読み取れます。この仕組みが便利なのは、発信する側と受け取る側がお互いの実装を知らなくてもよい点です。ボタンを押した商品カードは「カートがどこにあるか」を知らず、ただ cart:add という名前のイベントを投げるだけ。カート側も「どのボタンが押されたか」ではなく「cart:add が来たらこう処理する」というルールだけを知っていればよく、両者は直接関数を呼び合う必要がありません。さらに bubbles: true を付けて発信すると、イベントは通常のDOMイベントと同じようにクリックした要素から祖先要素へと伝播していくため、document やコンテナ要素にリスナーを1つ置くだけで、あとから動的に追加されたカードのイベントも自動的に拾えます(クリックイベントを1箇所で受け止める「イベント委任」と同じ考え方です)。detail プロパティ自体は2015年7月ごろから主要ブラウザに実装され、現在はすべてのモダンブラウザで問題なく使える安定した機能です。",
    points: [
      "new CustomEvent(名前, { detail }) でオリジナルイベントを作り、要素.dispatchEvent() で発信する",
      "detail プロパティに任意のデータ(オブジェクトも可)を積め、受け取り側は event.detail から読み取る",
      "bubbles: true を付ければイベントは祖先要素へ伝播するため、documentなど1箇所にリスナーを置くだけで済む(イベント委任と同じ考え方)",
    ],
    html: `<div class="shop">
  <h1>🛒 ミニショップ</h1>
  <p class="lead">「カートに追加」を押すと、商品カードがCustomEventを発信します。離れた場所にあるカートはイベントを受け取るだけで更新されます。</p>

  <div class="products" id="products">
    <article class="product" data-name="コーヒー豆" data-price="800">
      <h2>コーヒー豆</h2>
      <p class="price">¥800</p>
      <button type="button" class="add-btn">カートに追加</button>
    </article>
    <article class="product" data-name="マグカップ" data-price="1200">
      <h2>マグカップ</h2>
      <p class="price">¥1,200</p>
      <button type="button" class="add-btn">カートに追加</button>
    </article>
    <article class="product" data-name="ドリッパー" data-price="2400">
      <h2>ドリッパー</h2>
      <p class="price">¥2,400</p>
      <button type="button" class="add-btn">カートに追加</button>
    </article>
  </div>

  <aside class="cart">
    <h2>カート <span id="cartCount">0</span>点</h2>
    <p class="total">合計: <strong id="cartTotal">¥0</strong></p>
    <ul id="cartLog" class="cart-log"></ul>
  </aside>
</div>`,
    css: `.shop {
  font-family: system-ui, sans-serif;
}
h1 { font-size: 20px; margin-bottom: 4px; }
.lead { font-size: 13px; color: #6b7a99; margin-bottom: 14px; }

.products {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 10px;
  margin-bottom: 16px;
}
.product {
  padding: 12px;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  text-align: center;
}
.product h2 { font-size: 14px; margin: 0 0 4px; }
.product .price { font-size: 13px; color: #475569; margin: 0 0 8px; }
.add-btn {
  padding: 6px 10px;
  border: none;
  border-radius: 8px;
  background: #0ea5a5;
  color: white;
  font-size: 12px;
  cursor: pointer;
}
.add-btn:hover { background: #0c8a8a; }

.cart {
  padding: 12px 14px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
}
.cart h2 { font-size: 15px; margin: 0 0 4px; }
.cart .total { font-size: 13px; margin: 0 0 8px; }
.cart-log {
  list-style: none;
  padding: 0;
  margin: 0;
  font-size: 12px;
  color: #475569;
  max-height: 120px;
  overflow-y: auto;
}
.cart-log li {
  padding: 4px 0;
  border-bottom: 1px dashed #e2e8f0;
}`,
    js: `const productsEl = document.getElementById("products");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const cartLog = document.getElementById("cartLog");

let count = 0;
let total = 0;

// 商品カード側:クリックされたらCustomEventを発信するだけで、
// 「カートがどこにあるか」「カートが何をするか」は一切知らない
productsEl.addEventListener("click", (event) => {
  const btn = event.target.closest(".add-btn");
  if (!btn) return;

  const card = btn.closest(".product");
  const detail = {
    name: card.dataset.name,
    price: Number(card.dataset.price),
  };

  // detailに任意のデータを積んで発信。bubbles:trueで祖先要素まで伝播させる
  const addEvent = new CustomEvent("cart:add", {
    detail,
    bubbles: true,
  });
  card.dispatchEvent(addEvent);
});

// カート側:イベント名を知っているだけで、発信元のボタンやカードの構造は一切知らない
document.addEventListener("cart:add", (event) => {
  const { name, price } = event.detail;

  count += 1;
  total += price;
  cartCount.textContent = count;
  cartTotal.textContent = \`¥\${total.toLocaleString()}\`;

  const li = document.createElement("li");
  li.textContent = \`\${name} を追加(¥\${price.toLocaleString()})\`;
  cartLog.prepend(li);
});`,
  },

  {
    id: "html-ruby-furigana",
    title: "ruby要素 — ふりがなを構造化して付ける",
    category: "HTML",
    level: "応用",
    date: "2026-08-17",
    summary: "見た目を小さくしただけの文字ではなく、「読み方」として意味を持たせるふりがなタグ。",
    description:
      "ruby要素は、漢字などの上や下に「ふりがな(ルビ)」を意味的に付けるためのタグです。ruby の中に本文を置き、rt要素で読み方を、rp要素で ruby 非対応ブラウザ向けのフォールバック(丸カッコなど)を指定します。CSSで文字を小さくしただけの表現と違い、読み方であることが構造として伝わるため、スクリーンリーダーや検索エンジンにも正しく認識されます。ふりがなを上に出すか下に出すかは CSS の ruby-position プロパティ(over / under)で制御でき、このプロパティは2024年12月に全主要ブラウザで使えるBaseline機能になりました。",
    points: [
      "ruby > rt(読み方) + rp(非対応ブラウザ向けの丸カッコ) という3点セットで組む",
      "<span>を小さくするのと違い、読み方という「意味」が構造として伝わる",
      "ruby-position: over / under でふりがなの表示位置を切り替えられる(2024年12月Baseline)",
    ],
    html: `<h1>ふりがなを ruby で付ける</h1>

<p class="passage">
  <ruby>日本語<rp>(</rp><rt>にほんご</rt><rp>)</rp></ruby>の
  <ruby>読<rp>(</rp><rt>よ</rt><rp>)</rp></ruby>み
  <ruby>方<rp>(</rp><rt>かた</rt><rp>)</rp></ruby>を、
  <ruby>構造化<rp>(</rp><rt>こうぞうか</rt><rp>)</rp></ruby>して
  <ruby>表現<rp>(</rp><rt>ひょうげん</rt><rp>)</rp></ruby>できます。
</p>

<button id="toggleBtn">ふりがなの位置を切り替え(上⇄下)</button>`,
    css: `body {
  font-family: sans-serif;
  padding: 16px;
}
h1 { font-size: 20px; }

.passage {
  font-size: 22px;
  line-height: 2.6;
}

/* rt(読み方)を目立たせる */
rt {
  color: #ff7ab6;
  font-weight: bold;
}

/* ruby-position でふりがなの位置を制御(2024年12月Baseline) */
.passage.under {
  ruby-position: under;
}

button {
  margin-top: 16px;
  font-size: 14px;
  padding: 8px 20px;
  border: none;
  border-radius: 999px;
  background: #9a7bff;
  color: white;
  cursor: pointer;
}`,
    js: `const passage = document.querySelector(".passage");
const toggleBtn = document.querySelector("#toggleBtn");

toggleBtn.addEventListener("click", () => {
  // ruby-position: under を付け外しして、ふりがなの位置を切り替える
  passage.classList.toggle("under");
});`,
  },

  {
    id: "html-time-element",
    title: "time要素 — 見た目と「機械可読な日時」を分ける",
    category: "HTML",
    level: "基礎",
    date: "2026-08-24",
    summary: "「2026年8月24日」という表記の裏に、機械が読み取れる正式な日時をdatetime属性で持たせる。",
    description:
      "time要素は、日付・時刻・期間を表すためのタグです。画面には「2026年8月24日」のように好きな形式で表示しつつ、datetime属性にはYYYY-MM-DDのような規格化された値を書いておけます。この2つを分けられるおかげで、見た目は自由なまま、ブラウザや検索エンジン、スクリーンリーダーは正確な日時を読み取れます。datetime属性にはPT1H30M(1時間30分)のような「期間」も書けるため、記事の公開日だけでなく所要時間や上映時間の表現にも使えます。ずっと以前からHTML5仕様に含まれる古参のタグで、対応状況を気にせず使えます。",
    points: [
      "表示用の文字列と、datetime属性の機械可読な値は別々に書ける",
      "datetime には日付だけでなく PT1H30M のような「期間」も指定できる",
      "検索エンジンやカレンダーアプリ、スクリーンリーダーが日時を正しく認識できる",
    ],
    html: `<article>
  <h1>夏祭りレポート</h1>
  <p class="meta">
    公開: <time datetime="2026-08-20">2026年8月20日</time>
    ・更新: <time datetime="2026-08-24">2026年8月24日</time>
  </p>
  <p>
    今年の夏祭りは、去年よりも屋台の数が増えていました。
    かき氷を食べながら花火を見て、とても良い夜でした。
  </p>
  <p class="meta">
    レポート動画の長さ: <time datetime="PT1H30M">1時間30分</time>
  </p>
</article>`,
    css: `body {
  font-family: sans-serif;
  padding: 16px;
}
article {
  max-width: 420px;
  background: #fff7ee;
  border-radius: 12px;
  padding: 20px;
}
h1 {
  font-size: 20px;
  margin-top: 0;
}
.meta {
  color: #b08a5a;
  font-size: 13px;
}
/* time要素そのものに特別な見た目はないので、目印として下線を付けてみる */
time {
  border-bottom: 1px dashed #ff7ab6;
}`,
    js: ``,
  },

  {
    id: "js-clipboard-copy",
    title: "Clipboard API — ボタン1つでコピー機能",
    category: "JS",
    level: "基礎",
    date: "2026-08-29",
    summary: "navigator.clipboard.writeText() で、コードやリンクを「コピーしました」ボタン付きで共有する。",
    description:
      "以前はコピー機能を作るのに、非表示の<textarea>に値を入れてdocument.execCommand(\"copy\")を呼ぶ、という少し無理やりな方法が必要でした。Clipboard APIのnavigator.clipboard.writeText()を使うと、文字列を渡すだけでクリップボードにコピーできます。戻り値はPromiseなので、コピーが終わった後に「コピーしました」という表示をしたり、失敗時にエラー処理をしたりできます。2020年3月から全主要ブラウザでBaseline対応済みの安定した機能ですが、HTTPS(またはlocalhost)などの安全なコンテキストでのみ動作し、ボタンクリックのようなユーザー操作の直後に呼び出す必要がある点に注意してください。",
    points: [
      "navigator.clipboard.writeText(文字列) はコピー完了時に解決するPromiseを返す",
      "HTTPS(安全なコンテキスト)+ ユーザー操作(クリックなど)の直後に呼ぶのが条件",
      "try/catchで失敗時(権限拒否など)のフォールバック表示もできる",
    ],
    html: `<div class="snippet-card">
  <div class="snippet-head">
    <span>install.sh</span>
    <button id="copyBtn">コピー</button>
  </div>
  <pre id="codeBlock">npm install sample-web-stack</pre>
</div>`,
    css: `body {
  font-family: sans-serif;
  padding: 16px;
  background: #1e1e2e;
}
.snippet-card {
  max-width: 380px;
  border-radius: 10px;
  overflow: hidden;
  background: #282a3a;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}
.snippet-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 14px;
  background: #33354a;
  color: #cfd2e3;
  font-size: 13px;
}
#copyBtn {
  font-size: 12px;
  padding: 5px 12px;
  border: none;
  border-radius: 999px;
  background: #9a7bff;
  color: white;
  cursor: pointer;
}
#copyBtn.copied {
  background: #4ade80;
  color: #08341c;
}
#codeBlock {
  margin: 0;
  padding: 14px;
  color: #ff7ab6;
  font-size: 14px;
  overflow-x: auto;
}`,
    js: `const copyBtn = document.querySelector("#copyBtn");
const codeBlock = document.querySelector("#codeBlock");

copyBtn.addEventListener("click", async () => {
  const text = codeBlock.textContent;

  try {
    // クリック(ユーザー操作)の直後に呼ぶのがポイント
    await navigator.clipboard.writeText(text);
    copyBtn.textContent = "コピーしました!";
    copyBtn.classList.add("copied");
  } catch (err) {
    // 権限が無い/対応していない環境向けのフォールバック表示
    copyBtn.textContent = "コピーできませんでした";
    console.error("clipboard error:", err);
  }

  setTimeout(() => {
    copyBtn.textContent = "コピー";
    copyBtn.classList.remove("copied");
  }, 1500);
});`,
  },

  {
    id: "css-media-query-basics",
    title: "メディアクエリ — 画面の幅に合わせてレイアウトを切り替える",
    category: "CSS",
    level: "基礎",
    date: "2026-09-01",
    summary: "@media (min-width: ...) で、画面(表示エリア)の幅に応じてCSSを出し分ける。レスポンシブデザインの土台になる仕組み。",
    description:
      "メディアクエリは「今の画面(や表示エリア)の幅・高さなどの条件」を書いて、条件を満たすときだけCSSを適用できる仕組みです。@media (min-width: 600px) { ... } と書くと、幅が600px以上のときだけ中のスタイルが有効になります。スマホ向けの1カラムレイアウトを基本のCSSとして書き、画面が広がったときだけ@media (min-width: ...)で2カラムや余白の調整を上書きしていく進め方は「モバイルファースト」と呼ばれ、現在の主流の考え方です。古くからある min-width / max-width を使う書き方はIE9の時代から使えるほど互換性が高く、今でも定番です。近年は @media (width >= 600px) のように比較演算子で範囲を書ける新しい構文も登場し、2023年時点で主要ブラウザ(Safariは16.4)がそろって対応してBaseline入りしていますが、対応幅の広さでは従来のmin-width/max-width表記がまだ無難な選択です。この見本ではブラウザの幅を実際に変えて(またはこのページの横幅を伸び縮みさせて)、レイアウトが切り替わる瞬間を確かめてみてください。",
    points: [
      "@media (min-width: 600px) { ... } は「幅600px以上のときだけ」CSSを適用する",
      "スマホ向けを基本にして、画面が広がるごとに@media (min-width: ...)で上書きする『モバイルファースト』",
      "比較演算子で書ける新しい範囲構文 (width >= 600px) は2023年からBaseline対応済み",
    ],
    html: `<div class="mq-status" id="mqStatus">現在: モバイル表示(幅 600px 未満)</div>
<ul class="mq-cards">
  <li class="mq-card">
    <h3>🍞 パン</h3>
    <p>毎朝焼きたてを店頭に並べます。</p>
  </li>
  <li class="mq-card">
    <h3>☕ コーヒー</h3>
    <p>豆は週替わりで自家焙煎。</p>
  </li>
  <li class="mq-card">
    <h3>🥐 クロワッサン</h3>
    <p>バターの香りが自慢の一品。</p>
  </li>
</ul>`,
    css: `body {
  font-family: sans-serif;
  padding: 16px;
  background: #fef6ee;
}

/* ベース(モバイル)は1カラムの縦並び */
.mq-status {
  margin-bottom: 12px;
  padding: 8px 12px;
  border-radius: 8px;
  background: #ffd9a0;
  color: #7a4a12;
  font-size: 13px;
  font-weight: bold;
  text-align: center;
}
.mq-cards {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
  list-style: none;
  margin: 0;
  padding: 0;
}
.mq-card {
  padding: 16px;
  border-radius: 10px;
  background: white;
  box-shadow: 0 2px 8px rgba(122, 74, 18, 0.15);
}
.mq-card h3 {
  margin: 0 0 6px;
  font-size: 16px;
}
.mq-card p {
  margin: 0;
  font-size: 13px;
  color: #7a6a5a;
}

/* 幅が600px以上のときだけ、ここから下が上書きされる */
@media (min-width: 600px) {
  .mq-cards {
    grid-template-columns: repeat(3, 1fr);
  }
  .mq-card {
    padding: 20px;
  }
  .mq-status {
    background: #a0d9c4;
    color: #10453a;
  }
}`,
    js: `const statusEl = document.querySelector("#mqStatus");
// CSSの @media (min-width: 600px) と同じ条件をJS側でも監視する
const mql = window.matchMedia("(min-width: 600px)");

function updateStatus(e) {
  statusEl.textContent = e.matches
    ? "現在: デスクトップ表示(幅 600px 以上)"
    : "現在: モバイル表示(幅 600px 未満)";
}

updateStatus(mql);
// 条件の真偽が切り替わった瞬間に呼ばれる(リサイズのたびではない)
mql.addEventListener("change", updateStatus);`,
  },

  {
    id: "js-mutation-observer",
    title: "MutationObserverでDOMの変化を自動検知する",
    category: "JS",
    level: "応用",
    date: "2026-09-02",
    summary: "誰か(自分のコードでも他のスクリプトでも)がDOMを書き換えた瞬間を、ポーリングせずにJSで検知する。",
    description:
      "MutationObserver は「監視している要素の中で、子要素の追加/削除や属性の変更が起きたとき」に呼び出されるAPIです。IntersectionObserverが『画面に入ったか』、ResizeObserverが『サイズが変わったか』を監視するのに対し、MutationObserverは『DOMの構造や属性そのものが書き換わったか』を監視します。setInterval で定期的にDOMを見に行く(ポーリング)方法と違い、実際に変化が起きたときだけコールバックが呼ばれるため無駄がありません。ライブラリが後からDOMに要素を差し込んでくる場合や、自分の管理外のコードが属性を書き換える場合など、『変更元のコードを直接いじれない』状況で特に役立ちます。observer.observe(対象, オプション) の第2引数で childList(子要素の増減)・attributes(属性変更)・subtree(孫要素以下も含める)などを組み合わせて指定します。主要ブラウザで長年サポートされている、安定したAPIです。",
    points: [
      "new MutationObserver(callback) → observer.observe(要素, {childList:true, attributes:true, subtree:true}) で監視開始",
      "callbackの引数 mutationsList には『何が起きたか』のリストが入り、mutation.type で childList/attributes を判別できる",
      "setIntervalによるポーリングと違い、実際にDOMが変化した瞬間だけ呼ばれるので無駄がない",
    ],
    html: `<div class="app">
  <h1>🔍 MutationObserver ログ</h1>
  <div class="watched" id="watched">
    <p>この枠の中身が監視対象です</p>
    <ul id="itemList">
      <li>最初からある項目</li>
    </ul>
  </div>
  <div class="buttons">
    <button id="addBtn">項目を追加</button>
    <button id="toggleBtn">枠の色を切り替え</button>
  </div>
  <h2>検知ログ</h2>
  <ul id="log" class="log"></ul>
</div>`,
    css: `.app {
  font-family: sans-serif;
  padding: 20px;
  max-width: 480px;
}
h1 { font-size: 20px; }
h2 { font-size: 14px; margin-top: 20px; color: #555; }

.watched {
  border: 3px dashed #8ab4ff;
  border-radius: 12px;
  padding: 14px;
  background: #f2f6ff;
  transition: background 0.3s, border-color 0.3s;
}
.watched.alert {
  background: #fff2e8;
  border-color: #ffab66;
}

.watched p {
  margin: 0 0 8px;
  font-size: 13px;
  color: #556;
}

#itemList {
  margin: 0;
  padding-left: 20px;
}

.buttons {
  margin-top: 12px;
  display: flex;
  gap: 8px;
}

button {
  font-size: 13px;
  padding: 8px 14px;
  border: none;
  border-radius: 8px;
  background: #4a6cf7;
  color: white;
  cursor: pointer;
}
button:last-child {
  background: #ff9f43;
}

.log {
  list-style: none;
  margin: 8px 0 0;
  padding: 0;
  font-size: 12px;
  font-family: monospace;
  color: #2d6a4f;
  max-height: 160px;
  overflow-y: auto;
}
.log li {
  padding: 4px 8px;
  border-bottom: 1px solid #e5e5e5;
}`,
    js: `const watched = document.getElementById("watched");
const itemList = document.getElementById("itemList");
const addBtn = document.getElementById("addBtn");
const toggleBtn = document.getElementById("toggleBtn");
const log = document.getElementById("log");

function addLog(text) {
  const li = document.createElement("li");
  li.textContent = text;
  log.prepend(li);
}

// 「watched の中で何が変わったか」を教えてくれる監視員を作る
const observer = new MutationObserver((mutationsList) => {
  for (const mutation of mutationsList) {
    if (mutation.type === "childList" && mutation.addedNodes.length > 0) {
      addLog(\`➕ 子要素が \${mutation.addedNodes.length} 個追加されました\`);
    } else if (mutation.type === "attributes") {
      addLog(\`🎨 属性 "\${mutation.attributeName}" が変わりました\`);
    }
  }
});

// childList: 子要素の増減 / attributes: 属性変更 / subtree: 孫要素以下も対象
observer.observe(watched, {
  childList: true,
  attributes: true,
  subtree: true,
});

let count = 1;
addBtn.addEventListener("click", () => {
  count++;
  const li = document.createElement("li");
  li.textContent = \`追加された項目 #\${count}\`;
  itemList.appendChild(li); // これがMutationObserverに検知される
});

toggleBtn.addEventListener("click", () => {
  watched.classList.toggle("alert"); // class属性の変更もattributesとして検知される
});`,
  },

  {
    id: "css-logical-properties",
    title: "論理プロパティ — inline-start/endで書字方向に強いCSSを書く",
    category: "CSS",
    level: "基礎",
    date: "2026-09-03",
    summary: "margin-left/rightのような「物理プロパティ」の代わりにmargin-inline-startなどの「論理プロパティ」を使い、書字方向が変わっても崩れないCSSを書く。",
    description:
      "CSSの margin-left や padding-right のような「物理プロパティ」は、常に画面上の絶対的な方向(左・右・上・下)を指定します。しかし英語や日本語の横書きは左→右に文字が流れるのに対し、アラビア語やヘブライ語は右→左というように、言語によって文字の流れる方向(inline方向)は異なります。「論理プロパティ」は margin-inline-start のように「書字方向における開始側・終了側」で指定するため、要素に dir=\"rtl\" を設定するだけで、余白や配置が自動的に正しい側へ切り替わります。inline(インライン)方向は文字が並ぶ方向、block(ブロック)方向は行が積み重なる方向を指し、margin/padding/border/insetそれぞれに inline-start・inline-end・block-start・block-end などの論理版が用意されています。margin-inline-start や padding-inline のようなプロパティはSafariを含む主要ブラウザで長年広くサポートされており、実務でも安心して使えます。多言語対応サイトを作る予定がなくても「開始・終了」という考え方に慣れておくと、Flexbox/Gridの justify-content: start/end などとも概念が揃い、CSS全体の理解が深まります。",
    points: [
      "margin-left/rightの代わりにmargin-inline-start/endを使うと、dir=\"rtl\"(右→左言語)でも自動的に正しい側に余白がつく",
      "inline方向は「文字が並ぶ方向」、block方向は「行が積み重なる方向」。横書きならinline=横、block=縦",
      "margin-inline・padding-block・border-inline-start・inset-inlineなど、ボックスモデルの主要プロパティに論理版が用意されている",
    ],
    html: `<div class="app">
  <h1>🔤 論理プロパティ実験室</h1>
  <p>書字方向を切り替えて、物理プロパティ(left/right)と論理プロパティ(inline-start/end)の違いを見てみよう。</p>
  <button id="dirBtn">方向を切り替え(現在: 左→右)</button>
  <div class="demo" id="demo">
    <div class="box physical">
      <p class="label">物理プロパティ<br><code>margin-left</code></p>
    </div>
    <div class="box logical">
      <p class="label">論理プロパティ<br><code>margin-inline-start</code></p>
    </div>
  </div>
</div>`,
    css: `.app {
  font-family: sans-serif;
  padding: 20px;
  max-width: 480px;
}
h1 { font-size: 20px; }
p { font-size: 13px; color: #556; line-height: 1.6; }

button {
  font-size: 13px;
  padding: 8px 14px;
  border: none;
  border-radius: 8px;
  background: #4a6cf7;
  color: white;
  cursor: pointer;
  margin-bottom: 16px;
}

.demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
  border: 2px dashed #ccc;
  border-radius: 12px;
  padding: 16px;
}

.box {
  background: #f2f6ff;
  border-radius: 8px;
  padding: 10px;
  border: 2px solid #8ab4ff;
}

.box .label {
  margin: 0;
  font-size: 12px;
  color: #234;
}

/* 物理プロパティ: 常に画面の「左」に固定される。dirを変えても動かない */
.physical {
  margin-left: 40px;
}

/* 論理プロパティ: 書字方向の「開始側」に追従する。dir="rtl"にすると右側へ移動する */
.logical {
  margin-inline-start: 40px;
}`,
    js: `const demo = document.getElementById("demo");
const btn = document.getElementById("dirBtn");
let isRtl = false;

btn.addEventListener("click", () => {
  isRtl = !isRtl;
  // dir属性を切り替えると、論理プロパティの「開始側」が反転する
  demo.dir = isRtl ? "rtl" : "ltr";
  btn.textContent = \`方向を切り替え(現在: \${isRtl ? "右→左" : "左→右"})\`;
});`,
  },

  {
    id: "html-range-slider",
    title: "input type=\"range\" — スライダーで数値を選ぶ",
    category: "HTML",
    level: "基礎",
    date: "2026-09-04",
    summary:
      "つまみをドラッグして数値を選べるスライダー。min・max・stepと、inputイベントでのリアルタイム反映を学ぶ。",
    description:
      "input要素の type=\"range\" を使うと、指定した範囲の中から数値を選べるスライダーUIをJSなしで作れます。範囲は min(最小値)・max(最大値)・step(刻み幅)・value(初期値)属性で決まり、選ばれた値はテキスト入力などと同じく input.value で取得できます。値が変わるたびに何かを反映したい場合は input イベントを使うと、ドラッグ中も連続して発火するため滑らかに反応させられます(change イベントはつまみを離した瞬間の1回だけ)。見た目については、つまみやバーの色は accent-color プロパティ1つでブラウザ標準の見た目を保ったまま簡単に変更でき、凝った独自デザインにしたい場合だけ ::-webkit-slider-thumb や ::-moz-range-thumb のようなブラウザ別の疑似要素でトラック・つまみを個別にスタイルします。",
    points: [
      "min・max・step・value属性でスライダーの範囲と刻み幅を指定",
      "input イベントはドラッグ中に連続発火、change はつまみを離した時だけ発火",
      "accent-color でベンダープレフィックスなしにつまみ・バーの色を変えられる",
    ],
    html: `<div class="stage">
  <label for="sizeRange">
    文字サイズ: <output id="sizeValue">24</output>px
  </label>
  <input
    type="range"
    id="sizeRange"
    min="12"
    max="64"
    step="1"
    value="24"
  />
  <p id="preview">こんにちは、Web Stack Lab!</p>
</div>`,
    css: `.stage {
  padding: 32px 20px;
  text-align: center;
  font-family: sans-serif;
}

label {
  display: block;
  margin-bottom: 12px;
  font-weight: bold;
}

output {
  color: #6d28d9;
}

input[type="range"] {
  width: 100%;
  max-width: 320px;
  /* つまみとバーの色をまとめて変更(ベンダープレフィックス不要) */
  accent-color: #6d28d9;
}

#preview {
  margin-top: 24px;
  transition: font-size 0.05s linear;
}`,
    js: `const range = document.querySelector("#sizeRange");
const output = document.querySelector("#sizeValue");
const preview = document.querySelector("#preview");

// ドラッグ中も連続して発火するので、なめらかに追従する
range.addEventListener("input", () => {
  output.textContent = range.value;
  preview.style.fontSize = \`\${range.value}px\`;
});`,
  },

  {
    id: "html-contenteditable",
    title: "contenteditable属性 — どんな要素も編集可能にする",
    category: "HTML",
    level: "応用",
    date: "2026-09-05",
    summary:
      "div や p に contenteditable=\"true\" を付けるだけで、その場で書き換えられるテキスト領域になる。inputやtextareaと違い自由な中身を持てる。",
    description:
      "contenteditable 属性は、要素に付けるだけでその中身をユーザーが直接クリックして書き換えられるようにするグローバル属性です。input や textarea が「1種類のプレーンテキストしか持てない部品」なのに対し、contenteditable な要素は太字や画像、リストなど任意のHTMLをそのまま中身として持てるため、簡易的なリッチテキスト編集(メモ帳やコメント欄、簡易CMSなど)によく使われます。編集内容の変更を検知するには input イベントを使うのが今の標準的なやり方で、かつてよく使われた document.execCommand は仕様上非推奨(廃止方向)なので新規実装では避け、選択範囲を扱いたい場合は Selection / Range API を直接操作します。また、contenteditable な要素はそのままではスクリーンリーダーに「編集可能なテキスト入力」だと伝わらないため、role=\"textbox\" や aria-label、複数行なら aria-multiline=\"true\" を補ってアクセシブルにする必要があります。加えて、他サイトからのコピー&ペーストでは書式付きHTMLがそのまま紛れ込みやすく、意図しないスタイルが混入したりXSSの温床になり得るため、実務では paste イベントでプレーンテキストへ変換してから挿入するのが定石です。",
    points: [
      "contenteditable=\"true\" を付けるだけで、divやpが太字・画像なども保持できる編集可能領域になる",
      "変更検知は input イベントで。document.execCommand は非推奨なので新規実装では使わず、Selection/Range APIで操作する",
      "role・aria-label・aria-multilineなどのARIA属性の補完と、貼り付け時のプレーンテキスト化(書式・XSS対策)が実務では必須",
    ],
    html: `<div class="note-app">
  <h3>📝 編集できる付箋</h3>
  <div
    id="note"
    class="note"
    contenteditable="true"
    role="textbox"
    aria-multiline="true"
    aria-label="メモ"
    spellcheck="false"
  >ここをクリックして自由に書き換えてみて。<strong>太字</strong>もそのまま残るよ。</div>
  <p class="count">文字数: <span id="charCount">0</span></p>
  <p class="hint">💡 他のサイトの文章をコピーして貼り付けてみて。書式が混ざらず、プレーンテキストだけが入ることを確認してみよう。</p>
</div>`,
    css: `.note-app {
  font-family: sans-serif;
  padding: 20px;
  max-width: 360px;
}

h3 {
  margin: 0 0 12px;
  font-size: 16px;
}

.note {
  min-height: 100px;
  padding: 16px;
  background: #fff8d6;
  border: 1px solid #e8dfa0;
  border-radius: 6px;
  box-shadow: 2px 3px 6px rgba(0, 0, 0, 0.08);
  line-height: 1.6;
  outline: none;
}

.note:focus {
  border-color: #d4af00;
  box-shadow: 0 0 0 3px rgba(212, 175, 0, 0.25);
}

.count {
  margin: 10px 0 4px;
  font-size: 13px;
  color: #555;
}

.hint {
  font-size: 12px;
  color: #888;
}`,
    js: `const note = document.getElementById("note");
const charCount = document.getElementById("charCount");

function updateCount() {
  // innerHTMLだとタグまで数えてしまうので、見た目通りの文字数はinnerTextで数える
  charCount.textContent = note.innerText.length;
}

// 変更検知は input イベントで行う(document.execCommandは非推奨なので使わない)
note.addEventListener("input", updateCount);

// 外部からのペーストは書式付きHTMLが混ざりやすいので、プレーンテキストに変換してから挿入する
note.addEventListener("paste", (e) => {
  e.preventDefault();
  const text = e.clipboardData.getData("text/plain");
  insertPlainText(text);
});

function insertPlainText(text) {
  const selection = window.getSelection();
  if (!selection.rangeCount) return;
  selection.deleteFromDocument();
  const range = selection.getRangeAt(0);
  range.insertNode(document.createTextNode(text));
  selection.collapseToEnd();
  updateCount();
}

updateCount();`,
  },

  {
    id: "js-structured-clone",
    title: "structuredClone() — オブジェクトを丸ごと複製する",
    category: "JS",
    level: "基礎",
    modern: true,
    date: "2026-09-06",
    summary:
      "ネストしたオブジェクトや配列を、参照を共有しない「本当のコピー」として複製できる標準API。JSON変換にありがちな落とし穴も回避できる見本。",
    description:
      "JavaScriptでオブジェクトを複製するとき、ネストした階層まで含めて完全に独立したコピー(ディープコピー)を作りたい場面は多くあります。従来は JSON.parse(JSON.stringify(obj)) という書き方がよく使われてきましたが、この方法にはいくつも落とし穴があります。Date型は文字列に変わってしまい、Map・Setは正しく複製できず空のオブジェクトになり、undefinedのプロパティは消え、循環参照があるオブジェクトを渡すとエラーになります。structuredClone() は、こうした問題を解決するためにブラウザ標準として用意されたグローバル関数で、ブラウザ内部で使われている「構造化複製アルゴリズム」をJavaScriptから直接呼び出せるようにしたものです。Date・RegExp・Map・Set・ArrayBuffer・循環参照を持つオブジェクトなどを正しく複製でき、外部ライブラリ(lodashのcloneDeepなど)を使わずにディープコピーができます。ただし万能ではなく、関数やDOMノード、Errorオブジェクトの一部など「複製できない値」を含むオブジェクトを渡すとDataCloneErrorが発生する点には注意が必要です。structuredClone()は2022年3月から主要ブラウザで使えるようになり、MDN では Baseline の「Widely available」とされている、主要ブラウザで長く安定して使える機能です。",
    points: [
      "structuredClone(obj) と書くだけで、ネストしたオブジェクトも含めて参照を共有しない独立したコピーが作れる(複製側を変更しても元データは影響を受けない)",
      "JSON.parse(JSON.stringify())と違い、Date・Map・Set・循環参照のあるオブジェクトも正しく複製できる。一方で関数やDOMノードは複製できずDataCloneErrorになる",
      "ブラウザ標準のグローバル関数なのでライブラリ不要。2022年3月から主要ブラウザで使える(MDN では Baseline Widely available)",
    ],
    html: `<div class="wrap">
  <h1>structuredClone() で安全にディープコピー</h1>
  <p class="lead">Date・Setを含むネストしたオブジェクトを複製し、複製側だけを変更しても元データ(original)が影響を受けないことを確認する見本です。</p>

  <div class="actions">
    <button id="cloneBtn">① structuredCloneで複製する</button>
    <button id="mutateBtn">② 複製側だけ変更する</button>
    <button id="jsonBtn">JSON方式だとどうなる?</button>
    <button id="resetBtn" class="ghost">リセット</button>
  </div>

  <div class="panels">
    <div class="panel">
      <h2>元データ (original)</h2>
      <pre id="original"></pre>
    </div>
    <div class="panel">
      <h2>複製データ (clone)</h2>
      <pre id="clone"></pre>
    </div>
  </div>

  <p id="log" class="log"></p>
</div>`,
    css: `body {
  font-family: sans-serif;
  padding: 16px;
}
h1 { font-size: 20px; margin: 0 0 6px; }
.lead { font-size: 13px; color: #6b7a99; margin: 0 0 14px; }

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
}
.actions button {
  padding: 8px 14px;
  border: none;
  border-radius: 8px;
  background: #3a6df0;
  color: #fff;
  font-size: 13px;
  cursor: pointer;
}
.actions button.ghost {
  background: #fff;
  color: #3a6df0;
  border: 1px solid #3a6df0;
}

.panels {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 12px;
}
.panel {
  flex: 1;
  min-width: 220px;
  border: 1px solid #e2e8f5;
  border-radius: 10px;
  padding: 12px 14px;
  background: #f8faff;
}
.panel h2 { margin: 0 0 8px; font-size: 14px; }
.panel pre {
  margin: 0;
  font-size: 12px;
  white-space: pre-wrap;
  line-height: 1.6;
  color: #26324a;
}

.log {
  min-height: 20px;
  font-size: 12px;
  color: #3a6df0;
  background: #eef3ff;
  border-radius: 8px;
  padding: 8px 12px;
}`,
    js: `const original = {
  name: "田中 花子",
  createdAt: new Date("2026-01-15T09:00:00"),
  tags: new Set(["JavaScript", "初心者"]),
  address: { city: "東京都", zip: "100-0001" },
};

let clone = null;

const originalEl = document.getElementById("original");
const cloneEl = document.getElementById("clone");
const logEl = document.getElementById("log");

function formatValue(obj) {
  return \`名前: \${obj.name}
作成日: \${obj.createdAt.toLocaleString("ja-JP")} (Dateインスタンス: \${obj.createdAt instanceof Date})
タグ: \${[...obj.tags].join("、")} (Setインスタンス: \${obj.tags instanceof Set})
住所: \${obj.address.city} \${obj.address.zip}\`;
}

function render() {
  originalEl.textContent = formatValue(original);
  cloneEl.textContent = clone ? formatValue(clone) : "(まだ複製していません)";
}

function log(message) {
  logEl.textContent = message;
}

document.getElementById("cloneBtn").addEventListener("click", () => {
  clone = structuredClone(original);
  log("structuredClone() で複製しました。中身は同じですが、参照は別のオブジェクトです。");
  render();
});

document.getElementById("mutateBtn").addEventListener("click", () => {
  if (!clone) {
    log("先に「① structuredCloneで複製する」を押してください。");
    return;
  }
  clone.address.city = "大阪府";
  clone.tags.add("上級者");
  log("複製側の住所とタグだけを変更しました。元データ(original)は変わっていないはずです。");
  render();
});

document.getElementById("jsonBtn").addEventListener("click", () => {
  const jsonCopy = JSON.parse(JSON.stringify(original));
  log(
    \`JSON.parse(JSON.stringify())方式だと、createdAtは\${typeof jsonCopy.createdAt}型になり(Dateが文字列に変わってしまう)、tagsは\${JSON.stringify(jsonCopy.tags)}になります(Setの中身が消えてただの空オブジェクトに)。\`
  );
});

document.getElementById("resetBtn").addEventListener("click", () => {
  clone = null;
  logEl.textContent = "";
  render();
});

render();`,
  },

  {
    id: "js-abort-fetch",
    title: "AbortController — 非同期処理を途中でキャンセルする",
    category: "JS",
    level: "応用",
    date: "2026-09-08",
    summary:
      "検索ボックスに入力するたびに走る非同期リクエストを、AbortControllerで安全に中断する見本。前の結果が後から画面を上書きしてしまう「競合状態」を防ぐ定番パターン。",
    description:
      "fetch() などの非同期処理は、開始すると基本的に最後まで実行されてしまいます。しかし検索ボックスのように「入力のたびに新しいリクエストを送る」場面では、古いリクエストの結果が新しいリクエストより後に返ってきて、画面が古い結果で上書きされてしまう「競合状態(レースコンディション)」が起こりがちです。AbortControllerは、こうした非同期処理を途中で中断するための標準APIです。new AbortController() でコントローラーを作り、そのsignalプロパティをfetch(url, { signal })のように処理側へ渡しておくと、controller.abort() を呼んだ瞬間に処理が中断され、AbortError(DOMExceptionの一種)がthrowされます。この見本では実際のネットワーク通信の代わりに setTimeout で「1.2秒かかる模擬検索API」を作り、signalのabortイベントを監視して中断を再現しています。新しい入力があるたびに前のリクエストのcontroller.abort()を呼んでから次のリクエストを始めることで、古い結果が画面に反映されるのを防いでいます。AbortController.abort()はMDNの記載によれば2019年3月時点で主要ブラウザに実装済みで、長く安定して使えるAPIです。",
    points: [
      "new AbortController()のsignalをfetchなど非同期処理に渡しておき、controller.abort()を呼ぶと処理側にAbortErrorが伝わって中断できる",
      "検索ボックスの入力のように連続してリクエストが発生する場面では、新しいリクエストを送る前に前のリクエストをabort()しておくと、古い結果が後から画面を上書きする競合状態を防げる",
      "abort()によるエラーはname: \\\"AbortError\\\"のDOMExceptionとして届くので、catchの中で他のエラーと区別して扱える",
    ],
    html: `<div class="wrap">
  <h1>AbortControllerで非同期処理をキャンセルする</h1>
  <p class="lead">検索ボックスに文字を入力するたびに模擬APIを呼び出します。入力が続くと、直前のリクエストをAbortControllerで中断し、古い結果が後から画面を上書きしないようにします。</p>

  <div class="search-box">
    <input type="text" id="queryInput" placeholder="検索したいキーワードを入力(例: ねこ)" autocomplete="off" />
    <button id="manualAbortBtn" class="ghost">今のリクエストを手動で中断</button>
  </div>

  <p id="status" class="status">まだ何も検索していません</p>

  <ul id="log" class="log"></ul>
</div>`,
    css: `body {
  font-family: sans-serif;
  padding: 16px;
  color: #26324a;
}
h1 { font-size: 20px; margin: 0 0 6px; }
.lead { font-size: 13px; color: #6b7a99; margin: 0 0 14px; }

.search-box {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 12px;
}
.search-box input {
  flex: 1;
  min-width: 200px;
  padding: 8px 12px;
  font-size: 14px;
  border: 1px solid #cbd5f0;
  border-radius: 8px;
}
.search-box button.ghost {
  padding: 8px 14px;
  border: 1px solid #3a6df0;
  border-radius: 8px;
  background: #fff;
  color: #3a6df0;
  font-size: 13px;
  cursor: pointer;
}

.status {
  min-height: 20px;
  font-size: 13px;
  color: #3a6df0;
  background: #eef3ff;
  border-radius: 8px;
  padding: 8px 12px;
  margin: 0 0 12px;
}

.log {
  list-style: none;
  margin: 0;
  padding: 0;
  max-height: 220px;
  overflow-y: auto;
  border: 1px solid #e2e8f5;
  border-radius: 10px;
}
.log li {
  padding: 6px 12px;
  font-size: 12px;
  border-bottom: 1px solid #f0f3fb;
  color: #445;
}
.log li:last-child { border-bottom: none; }`,
    js: `const input = document.getElementById("queryInput");
const statusEl = document.getElementById("status");
const logEl = document.getElementById("log");
const manualAbortBtn = document.getElementById("manualAbortBtn");

let currentController = null;
let debounceTimer = null;

function addLog(text) {
  const li = document.createElement("li");
  const time = new Date().toLocaleTimeString("ja-JP");
  li.textContent = \`[\${time}] \${text}\`;
  logEl.prepend(li);
}

// 模擬API: 1.2秒後に検索結果を返す。途中でsignalがabortされたらAbortErrorを投げる
function fakeSearchAPI(keyword, signal) {
  return new Promise((resolve, reject) => {
    const timerId = setTimeout(() => {
      resolve(\`「\${keyword}」の検索結果: \${keyword.length * 3}件見つかりました\`);
    }, 1200);

    signal.addEventListener("abort", () => {
      clearTimeout(timerId);
      reject(new DOMException("中断されました", "AbortError"));
    });
  });
}

async function runSearch(keyword) {
  if (currentController) {
    currentController.abort(); // 前のリクエストを中断してから次を始める
  }
  const controller = new AbortController();
  currentController = controller;

  statusEl.textContent = \`「\${keyword}」を検索中...\`;
  addLog(\`リクエスト開始: 「\${keyword}」\`);

  try {
    const result = await fakeSearchAPI(keyword, controller.signal);
    statusEl.textContent = result;
    addLog(\`受信成功: \${result}\`);
  } catch (err) {
    if (err.name === "AbortError") {
      addLog(\`中断されました: 「\${keyword}」のリクエストはキャンセル済み\`);
    } else {
      addLog(\`エラー: \${err.message}\`);
    }
  } finally {
    // このリクエストがまだ「現在進行中」として記録されている場合だけクリアする
    // (すでに次のリクエストに置き換わっている場合は上書きしない)
    if (currentController === controller) {
      currentController = null;
    }
  }
}

input.addEventListener("input", () => {
  const keyword = input.value.trim();
  clearTimeout(debounceTimer);

  if (!keyword) {
    if (currentController) currentController.abort();
    statusEl.textContent = "まだ何も検索していません";
    return;
  }

  debounceTimer = setTimeout(() => runSearch(keyword), 300);
});

manualAbortBtn.addEventListener("click", () => {
  if (currentController) {
    currentController.abort();
    addLog("手動で中断ボタンが押されました");
  } else {
    addLog("中断できるリクエストはありません");
  }
});`,
  },
  {
    id: "html-aria-live-region",
    title: "aria-live リージョン — 動的な変更をスクリーンリーダーに伝える",
    category: "HTML",
    level: "応用",
    date: "2026-09-10",
    summary:
      "JavaScriptで書き換えた文字を、スクリーンリーダーにも自動で読み上げさせる仕組み。aria-live属性で「静かに」「即座に」を使い分ける。",
    description:
      "ページの一部をJavaScriptで書き換えても、その変化は目で見ている人にしか伝わりません。スクリーンリーダーはフォーカスが当たっている要素しか読み上げないため、フォーカスの外で更新された文字数カウンターや検索結果、通知メッセージなどは、見た目には表示されていても読み上げられずに素通りされてしまいます。aria-live属性は、この「フォーカスの外で起きる変化」を読み上げ対象として登録するためのWAI-ARIA属性です。aria-live=\"polite\"を付けた要素は、ユーザーの操作が一段落したタイミングで変化が読み上げられ、既存の読み上げを遮りません。文字数カウンターのように頻繁に変わるが緊急性の低い情報に向いています。一方aria-live=\"assertive\"は、今読み上げている内容を中断してでも即座に伝える設定で、エラーメッセージや在庫切れ通知のように「今すぐ気づいてほしい」情報に使います。role=\"status\"はpolite、role=\"alert\"はassertiveと同じ効果を持つショートハンドとしてよく使われ、role名自体が意味を表すぶん可読性が高くなります。aria-live系の属性はHTML5以前からあるWAI-ARIA仕様の一部で、主要ブラウザ・主要スクリーンリーダーで長年安定してサポートされています。",
    points: [
      "aria-live=\"polite\"は操作の切れ目でそっと読み上げ、\"assertive\"(role=\"alert\"相当)は今の読み上げを遮ってでも即座に知らせる",
      "role=\"status\"はaria-live=\"polite\"、role=\"alert\"はaria-live=\"assertive\"とほぼ同じ効果を持つ意味的なショートハンド",
      "多くのスクリーンリーダーは、最初からDOMにある要素のaria-live属性しか監視しないため、要素ごとJavaScriptで後から追加すると読み上げられないことがある(空の状態で先に置いておくのが安全)",
    ],
    html: `<div class="demo">
  <h3>1. 文字数カウンター(polite)</h3>
  <label for="msg">ひとこと(最大60文字)</label><br />
  <textarea id="msg" maxlength="60" rows="3" placeholder="ここに入力..."></textarea>
  <p id="counter" aria-live="polite" class="counter">残り 60 文字</p>

  <h3>2. 在庫チェック(role="alert" = assertive相当)</h3>
  <button id="checkBtn" type="button">在庫を確認する</button>
  <p id="stockResult" role="alert" class="result"></p>
</div>`,
    css: `.demo {
  font-family: system-ui, sans-serif;
  max-width: 420px;
  color: #26324a;
}
.demo h3 {
  font-size: 0.95rem;
  margin: 1.2em 0 0.4em;
}
.demo textarea {
  width: 100%;
  box-sizing: border-box;
  padding: 0.5em;
  font: inherit;
  border: 1px solid #cbd5f0;
  border-radius: 6px;
}
.counter {
  margin: 0.3em 0 0;
  font-size: 0.85rem;
  color: #666;
}
.counter.warn {
  color: #d9534f;
  font-weight: bold;
}
.demo button {
  padding: 0.5em 1em;
  border: 1px solid #3a6df0;
  border-radius: 8px;
  background: #fff;
  color: #3a6df0;
  cursor: pointer;
}
.demo button:disabled {
  opacity: 0.6;
  cursor: default;
}
.result {
  min-height: 1.4em;
  margin: 0.5em 0 0;
  font-weight: bold;
}
.result.ok { color: #2e7d32; }
.result.ng { color: #c62828; }`,
    js: `const textarea = document.getElementById("msg");
const counter = document.getElementById("counter");
const MAX = 60;

function updateCounter() {
  const remaining = MAX - textarea.value.length;
  counter.textContent = "残り " + remaining + " 文字";
  counter.classList.toggle("warn", remaining <= 10);
}

textarea.addEventListener("input", updateCounter);
updateCounter();

const checkBtn = document.getElementById("checkBtn");
const stockResult = document.getElementById("stockResult");

checkBtn.addEventListener("click", () => {
  stockResult.textContent = "";
  stockResult.className = "result";
  checkBtn.disabled = true;
  checkBtn.textContent = "確認中...";

  setTimeout(() => {
    const inStock = Math.random() > 0.5;
    stockResult.textContent = inStock
      ? "在庫があります(3個)"
      : "在庫切れです";
    stockResult.className = "result " + (inStock ? "ok" : "ng");
    checkBtn.disabled = false;
    checkBtn.textContent = "在庫を確認する";
  }, 800);
});`,
  },
  {
    id: "js-intl-format",
    title: "Intl.NumberFormat / Intl.DateTimeFormat — 数値と日付を「その地域らしく」整形する",
    category: "JS",
    level: "応用",
    date: "2026-09-11",
    summary:
      "同じ金額・同じ日付でも、地域によって桁区切りや通貨記号、曜日の書き方は変わる。ブラウザ標準のIntl APIでロケールに応じた整形を行う見本。",
    description:
      "金額や日付を画面に表示するとき、「12,800円」なのか「¥12,800」なのか、「2026/9/11」なのか「September 11, 2026」なのかといった書式は、地域(ロケール)によって大きく変わります。これを自前でif文やテンプレート文字列で組み立てようとすると、桁区切りのカンマ位置、通貨記号の前後、曜日や月名の表記など、無数の例外に振り回されがちです。Intl.NumberFormatとIntl.DateTimeFormatは、この「ロケールに応じた整形」をブラウザ標準機能として提供するAPIです。どちらもコンストラクタにロケール文字列(例: \"ja-JP\"、\"en-US\")とオプションを渡してformatterを作り、format()メソッドに値を渡すだけで、その地域の慣習に沿った文字列に変換してくれます。Intl.NumberFormatはstyle: \"currency\"を指定すると通貨記号込みの金額表示に、Intl.DateTimeFormatはdateStyle(short/medium/long/full)を指定すると曜日や月名を含む日付表示に、それぞれ切り替えられます。どちらも2017年9月から主要ブラウザで使えるようになり(2020年3月にBaseline Widely Availableになりました)、追加のライブラリなしで安心して使えます。ただし、この見本で使う dateStyle の指定は少しあとに入ったもので、主要ブラウザで使えるようになったのは2021年4月、Widely available になったのは2023年10月です。",
    points: [
      "new Intl.NumberFormat(locale, { style: \"currency\", currency }) だけで、地域ごとの桁区切り・通貨記号の位置まで自動で整形される",
      "new Intl.DateTimeFormat(locale, { dateStyle }) を使うと、同じDateオブジェクトでも地域ごとに曜日・月名・区切り文字の異なる表記に変換できる",
      "toLocaleString()と同じ結果を得られるが、formatterを一度作って使い回せるため、一覧表示など同じ書式で何度も整形する場面で無駄な再生成を避けられる",
    ],
    html: `<div class="wrap">
  <h1>Intl.NumberFormat / Intl.DateTimeFormat</h1>
  <p class="lead">同じ金額・同じ日付を、地域(ロケール)ごとの書式で表示してみます。</p>

  <section class="block">
    <h2>💰 金額をその地域らしく表示する</h2>
    <div class="row">
      <label>金額
        <input type="number" id="amount" value="12800" />
      </label>
      <label>地域・通貨
        <select id="localeSelect">
          <option value="ja-JP|JPY">日本語(円)</option>
          <option value="en-US|USD">英語 米国(ドル)</option>
          <option value="de-DE|EUR">ドイツ語(ユーロ)</option>
          <option value="ar-EG|EGP">アラビア語 エジプト(ポンド)</option>
        </select>
      </label>
    </div>
    <p class="result" id="numberResult"></p>
  </section>

  <section class="block">
    <h2>📅 今日の日付をその地域らしく表示する</h2>
    <div class="row">
      <label>表示スタイル(dateStyle)
        <select id="dateStyleSelect">
          <option value="short">short</option>
          <option value="medium" selected>medium</option>
          <option value="long">long</option>
          <option value="full">full</option>
        </select>
      </label>
    </div>
    <ul class="date-list" id="dateList"></ul>
  </section>
</div>`,
    css: `body {
  font-family: sans-serif;
  padding: 16px;
  color: #26324a;
}
h1 { font-size: 20px; margin: 0 0 6px; }
.lead { font-size: 13px; color: #6b7a99; margin: 0 0 16px; }

.block {
  border: 1px solid #e2e8f5;
  border-radius: 10px;
  padding: 14px 16px;
  background: #f8faff;
  margin-bottom: 14px;
}
.block h2 { font-size: 15px; margin: 0 0 10px; }

.row {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-bottom: 10px;
}
.row label {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 12px;
  color: #6b7a99;
}
.row input,
.row select {
  padding: 6px 8px;
  border: 1px solid #cbd5f0;
  border-radius: 6px;
  font-size: 14px;
  font-family: inherit;
}

.result {
  font-size: 22px;
  font-weight: bold;
  color: #3a6df0;
  margin: 6px 0 0;
}

.date-list {
  margin: 0;
  padding-left: 1.2em;
  font-size: 13px;
  line-height: 1.9;
}
.date-list li {
  font-variant-numeric: tabular-nums;
}`,
    js: `const amountInput = document.getElementById("amount");
const localeSelect = document.getElementById("localeSelect");
const numberResult = document.getElementById("numberResult");

function updateNumber() {
  const [locale, currency] = localeSelect.value.split("|");
  const value = Number(amountInput.value) || 0;
  const formatter = new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
  });
  numberResult.textContent = formatter.format(value);
}

amountInput.addEventListener("input", updateNumber);
localeSelect.addEventListener("change", updateNumber);
updateNumber();

const dateStyleSelect = document.getElementById("dateStyleSelect");
const dateList = document.getElementById("dateList");
const DATE_LOCALES = ["ja-JP", "en-US", "de-DE", "ar-EG"];

function updateDates() {
  const now = new Date();
  dateList.innerHTML = "";
  DATE_LOCALES.forEach((locale) => {
    const formatter = new Intl.DateTimeFormat(locale, {
      dateStyle: dateStyleSelect.value,
    });
    const li = document.createElement("li");
    li.textContent = locale + " → " + formatter.format(now);
    dateList.appendChild(li);
  });
}

dateStyleSelect.addEventListener("change", updateDates);
updateDates();`,
  },
  {
    id: "html-description-list",
    title: "dl / dt / dd — 用語と説明をペアで構造化する",
    category: "HTML",
    level: "基礎",
    date: "2026-09-12",
    summary:
      "「用語→説明」「質問→回答」のような対応関係を、見た目ではなく意味として組む description list の使い方。",
    description:
      "dl(description list)は、ul/olのような「ただの並び」とは違い、dt(用語・項目名)とdd(その説明・値)という2種類の子要素をペアで扱うためのタグです。用語集、FAQ、プロフィールの項目(名前・所属・連絡先など)、商品のスペック表のように「見出しと中身が1対1、あるいは1対多で対応する」データはdl/dt/ddで組むのが最も意味的に正確です。見た目だけを整えたいなら divやCSS Gridでも似たレイアウトは作れますが、dl/dt/ddで組んでおくと、スクリーンリーダーは「これは用語とその説明の一覧である」ことを利用者に伝えられます。1つのdtに対してddは複数書いてよく(例: 1つの用語に複数の意味がある場合)、逆に複数のdtに対して1つのddをまとめて対応させることも仕様上認められています。dl/dt/ddはHTMLの初期から存在するタグで、ブラウザ間の対応状況を気にする必要がないほど古くから安定して使えます。",
    points: [
      "dt(用語)とdd(説明)は必ずペアで使い、dl要素の直下に並べる(divで包む場合はHTML5.1以降の仕様でdt/ddの組をdivでグループ化することも認められている)",
      "「ただの箇条書き」はul、「順序に意味がある一覧」はol、「用語⇄説明などの対応関係」はdl、と目的で使い分けるのが基本",
      "dtクリックでddの表示/非表示を切り替えるような開閉UIは、CSSのdisplay切り替えとJavaScriptのclassList操作だけで実装でき、アコーディオンの学習にもつながる",
    ],
    html: `<div class="glossary">
  <h3>Web用語ミニ辞典</h3>
  <p class="hint">用語をクリックすると説明が開きます。</p>
  <dl id="glossary">
    <dt>API</dt>
    <dd>あるソフトウェアが、別のソフトウェアに機能やデータを使わせてあげるための「窓口」の取り決め。</dd>

    <dt>DOM</dt>
    <dd>ブラウザがHTMLを読み込んで作る、JavaScriptから操作できる木構造のデータ。</dd>

    <dt>レスポンシブ</dt>
    <dd>画面の幅や向きに応じて、レイアウトが自動的に変わるように作られたデザインのこと。</dd>

    <dt>セマンティック</dt>
    <dd>見た目の装飾ではなく「意味」に基づいてタグを選ぶ考え方。</dd>
    <dd>例: 太字にしたいだけならCSS、重要という意味を持たせたいならstrongタグ。</dd>
  </dl>
</div>`,
    css: `.glossary {
  font-family: system-ui, sans-serif;
  max-width: 440px;
  color: #2f3a4f;
}
.glossary h3 {
  margin: 0 0 0.2em;
}
.glossary .hint {
  margin: 0 0 1em;
  font-size: 0.85rem;
  color: #6b7690;
}
#glossary {
  margin: 0;
  border-top: 1px solid #e2e8f5;
}
#glossary dt {
  cursor: pointer;
  user-select: none;
  padding: 0.7em 0.4em;
  font-weight: 700;
  border-bottom: 1px solid #e2e8f5;
  display: flex;
  align-items: center;
  gap: 0.5em;
  background: #f7f9ff;
  transition: background 0.15s ease;
}
#glossary dt:hover {
  background: #ecf1ff;
}
#glossary dt .arrow {
  display: inline-block;
  transition: transform 0.2s ease;
  color: #7b8bd6;
}
#glossary dt.open .arrow {
  transform: rotate(90deg);
}
#glossary dd {
  margin: 0;
  padding: 0 0.4em;
  max-height: 0;
  overflow: hidden;
  color: #4a5570;
  line-height: 1.6;
  border-bottom: 1px solid #e2e8f5;
  transition: max-height 0.25s ease, padding 0.25s ease;
}
#glossary dd.open {
  padding: 0.6em 0.4em;
  max-height: 200px;
}`,
    js: `const glossary = document.getElementById("glossary");

// dtだけを集めて、クリックで対応するddをまとめて開閉する
const terms = glossary.querySelectorAll("dt");

terms.forEach((dt) => {
  // 見た目用の矢印アイコンを先頭に追加
  const arrow = document.createElement("span");
  arrow.className = "arrow";
  arrow.textContent = "▸";
  dt.prepend(arrow);

  dt.addEventListener("click", () => {
    const willOpen = !dt.classList.contains("open");
    dt.classList.toggle("open", willOpen);

    // このdtの直後から、次のdtが出てくる直前までのddを全部トグル対象にする
    let node = dt.nextElementSibling;
    while (node && node.tagName === "DD") {
      node.classList.toggle("open", willOpen);
      node = node.nextElementSibling;
    }
  });
});`,
  },
  {
    id: "css-text-wrap-balance",
    title: "見出しの行の長さを揃える — text-wrap: balance",
    category: "CSS",
    level: "基礎",
    modern: true,
    date: "2026-09-13",
    summary:
      "見出しが「1行目は長いのに2行目は1単語だけ」のようにガタガタに折り返されるのを、ブラウザに自動で整えてもらうCSSプロパティ。",
    description:
      "複数行になる見出しをそのままにしておくと、ウィンドウ幅によっては「1行目にほとんどの文字が入り、最後の行に単語が1つだけポツンと残る」ような不格好な折り返しになることがあります。今までは手動で改行を入れたり文言を調整したりして対処していましたが、text-wrap: balance をその要素に指定するだけで、ブラウザが行数はそのままに各行の文字数をできるだけ均等になるよう自動で折り返し位置を計算し直してくれます。text-wrap: balance は2024年半ばまでにChrome・Edge・Firefox・Safariの最新版がそろって対応し、Baseline(主要ブラウザで広く使える状態)入りした機能です。ただし実装上の制限として、Chromium系ブラウザでは対象要素の行数がある程度(目安として6行程度)を超えると自動的に通常の折り返しに戻る仕様になっており、見出しのような短いテキスト向けの最適化であることがわかります。似た値に text-wrap: pretty(行末に単語が1つだけ残る「孤立行」を減らす目的)もありますが、2026年現在はFirefoxが未対応のため、balanceほど気軽には使えません。",
    points: [
      "text-wrap: balance を見出しなどに指定すると、行数は変えずに各行の文字数がなるべく均等になるようブラウザが自動調整する",
      "2024年半ばにChrome・Edge・Firefox・Safariがそろって対応し、Baseline入りした比較的新しいCSSプロパティ",
      "Chromium系では対象要素がおよそ6行を超えると通常の折り返しに戻る制限があり、主に短い見出し向けの機能",
    ],
    html: `<div class="wrap-demo">
  <label class="toggle">
    <input type="checkbox" id="balanceToggle" checked>
    text-wrap: balance を使う
  </label>

  <div class="cards">
    <article class="card">
      <h3 class="headline">通常の折り返し(参考用に固定)</h3>
      <p class="fixed-normal">
        猫はなぜ箱に入りたがるのか調べてみた結果
      </p>
    </article>

    <article class="card">
      <h3 class="headline">balanceの効果を確認</h3>
      <p class="target">
        猫はなぜ箱に入りたがるのか調べてみた結果
      </p>
    </article>
  </div>

  <p class="hint">
    カードの幅をブラウザの表示エリアで狭めたり、チェックを外したりして
    右側の見出しの折り返され方を見比べてみましょう。
  </p>
</div>`,
    css: `.wrap-demo {
  font-family: system-ui, sans-serif;
  max-width: 520px;
  margin: 0 auto;
}

.toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.5em;
  margin-bottom: 16px;
  font-size: 0.95rem;
  cursor: pointer;
}

.cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.card {
  border: 1px solid #ddd;
  border-radius: 10px;
  padding: 14px;
  background: #fafafa;
}

.card h3.headline {
  font-size: 0.75rem;
  color: #888;
  margin: 0 0 10px;
  font-weight: 600;
}

.fixed-normal,
.target {
  font-size: 1.3rem;
  font-weight: 700;
  line-height: 1.3;
  margin: 0;
  color: #222;
}

/* 左側は常に通常の折り返し(比較用) */
.fixed-normal {
  text-wrap: wrap;
}

/* 右側だけJSでクラスを切り替えて balance のON/OFFを試す */
.target.balanced {
  text-wrap: balance;
}

.hint {
  margin-top: 14px;
  font-size: 0.85rem;
  color: #666;
}

@media (max-width: 480px) {
  .cards {
    grid-template-columns: 1fr;
  }
}`,
    js: `const toggle = document.getElementById("balanceToggle");
const target = document.querySelector(".target");

function applyState() {
  target.classList.toggle("balanced", toggle.checked);
}

toggle.addEventListener("change", applyState);
applyState();`,
  },

  {
    id: "js-event-delegation",
    title: "イベント委任 — 親要素1つで子要素の増減に対応する",
    category: "JS",
    level: "基礎",
    date: "2026-09-14",
    summary:
      "タスクリストの親要素にクリックイベントを1つだけ設定し、event.targetを調べることで、あとから追加したタスクの削除ボタンにも自動で対応する「イベント委任」の見本。",
    description:
      "クリックなどのDOMイベントは、発生した要素からその祖先要素へと自動的に伝わっていきます。これを「バブリング」と呼びます。イベント委任(イベントデリゲーション)は、このバブリングの性質を利用して、子要素の1つ1つにイベントリスナーを付ける代わりに、共通の親要素にリスナーを1つだけ設定しておくテクニックです。クリックされた瞬間のevent.targetを調べれば、実際にどの子要素がクリックされたのかを判定できます。この方法には大きく2つの利点があります。1つは要素の数が多いときにリスナーの総数を1つに減らせること。もう1つは、あとからJavaScriptで動的に追加した要素にも、個別にaddEventListenerをし直さなくても最初から反応することです。この見本では、タスクを追加するたびに新しい<li>と削除ボタンをJSで生成していますが、削除ボタン自体には一切イベントリスナーを付けていません。親の<ul>に置いた1つのクリックリスナーが、event.target.closest(\".del\")でクリックされた要素が削除ボタンかどうかを判定し、該当する<li>を取り除いています。イベントバブリングやaddEventListenerの仕組み自体はDOM Level 2 Events(2000年ごろ)から存在する古くからの標準機能で、closest()メソッドも含めて現在はすべてのモダンブラウザで長年安定して使えます。",
    points: [
      "クリックイベントは発生した要素から祖先要素へ伝わっていく(バブリング)。イベント委任はこの性質を利用する",
      "共通の親要素に1つだけリスナーを置き、event.target.closest()でクリックされた子要素を特定する",
      "あとから動的に追加した要素にも、個別にリスナーを付け直さずに最初から対応できる",
    ],
    html: `<div class="delegation-demo">
  <div class="add-row">
    <input type="text" id="newItemText" placeholder="タスクを入力してEnterか追加" />
    <button id="addBtn" type="button">追加</button>
  </div>

  <ul id="taskList">
    <li>牛乳を買う<button class="del" type="button" aria-label="削除">×</button></li>
    <li>レポートを書く<button class="del" type="button" aria-label="削除">×</button></li>
    <li>部屋を片付ける<button class="del" type="button" aria-label="削除">×</button></li>
  </ul>

  <p class="hint">
    「追加」で増えたタスクの×ボタンも、ちゃんと削除できます。
    &lt;ul&gt;に置いたクリックリスナーは、実は1つだけです。
  </p>
</div>`,
    css: `.delegation-demo {
  font-family: system-ui, sans-serif;
  max-width: 420px;
  margin: 0 auto;
}

.add-row {
  display: flex;
  gap: 8px;
  margin-bottom: 14px;
}

.add-row input {
  flex: 1;
  padding: 8px 10px;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 0.95rem;
}

.add-row button {
  padding: 8px 14px;
  border: none;
  border-radius: 6px;
  background: #6366f1;
  color: #fff;
  font-weight: 600;
  cursor: pointer;
}

#taskList {
  list-style: none;
  margin: 0 0 14px;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

#taskList li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px;
  background: #f4f4f8;
  border-radius: 8px;
  font-size: 0.95rem;
}

.del {
  border: none;
  background: transparent;
  color: #999;
  font-size: 1.1rem;
  line-height: 1;
  cursor: pointer;
  padding: 2px 6px;
  border-radius: 4px;
}

.del:hover {
  background: #fee2e2;
  color: #dc2626;
}

.hint {
  font-size: 0.85rem;
  color: #666;
}`,
    js: `const taskList = document.getElementById("taskList");
const addBtn = document.getElementById("addBtn");
const newItemText = document.getElementById("newItemText");

// 新しいタスクを追加する。ここで作るli/削除ボタンには
// 一切イベントリスナーを付けていない点に注目
function addTask() {
  const text = newItemText.value.trim();
  if (!text) return;

  const li = document.createElement("li");
  li.textContent = text;

  const delBtn = document.createElement("button");
  delBtn.type = "button";
  delBtn.className = "del";
  delBtn.setAttribute("aria-label", "削除");
  delBtn.textContent = "×";

  li.appendChild(delBtn);
  taskList.appendChild(li);
  newItemText.value = "";
  newItemText.focus();
}

addBtn.addEventListener("click", addTask);
newItemText.addEventListener("keydown", (event) => {
  if (event.key === "Enter") addTask();
});

// イベント委任:削除ボタンのクリックは、
// ulに置いたこの1つのリスナーだけですべて処理する
taskList.addEventListener("click", (event) => {
  const delBtn = event.target.closest(".del");
  if (!delBtn) return; // 削除ボタン以外がクリックされたときは何もしない

  const li = delBtn.closest("li");
  li.remove();
});`,
  },

  {
    id: "css-at-property",
    title: "@property — 型つきカスタムプロパティで滑らかにアニメーション",
    category: "CSS",
    level: "応用",
    modern: true,
    date: "2026-09-15",
    summary:
      "普通のCSS変数は「ただの文字列」なのでアニメーションできない。@propertyで型を教えてあげると、角度も色もなめらかに変化するようになる見本。",
    description:
      "通常のCSSカスタムプロパティ(--foo: red; のような変数)は、ブラウザから見ると中身がただの文字列で、途中の値を計算する方法が分からないため、transitionやanimationで指定してもなめらかに変化させることができません(色から色へ変えようとしても、瞬間的にパッと切り替わってしまいます)。@propertyルールを使うと、カスタムプロパティに syntax(型)・inherits(継承するかどうか)・initial-value(初期値)をあらかじめ登録でき、ブラウザはその型に応じて値と値のあいだを補間できるようになります。たとえば syntax: \"<angle>\" と登録した角度のカスタムプロパティは 0deg から 360deg までなめらかに回転できますし、syntax: \"<color>\" と登録した色のカスタムプロパティは色から色へなめらかにクロスフェードします。@propertyは2024年7月に主要ブラウザが出そろって対応した比較的新しい機能で、Baselineの区分では「Newly available」に入った段階です(2026年9月現在、主要ブラウザには行き渡っていますが、Baselineのルール上「Widely available」表示になるのは対応から30か月後、2027年1月ごろの見込みです)。",
    points: [
      "@property --angle { syntax: \"<angle>\"; inherits: false; initial-value: 0deg; } のように型・継承・初期値を登録すると、そのカスタムプロパティはアニメーション可能になる",
      "syntax には \"<color>\" \"<length>\" \"<percentage>\" \"<number>\" などが指定できる。型に合わない値が来たときは initial-value にフォールバックする",
      "未登録の--変数はただの文字列扱いなのでtransition/animationで補間できないが、@propertyで登録すれば普通のCSSプロパティのようになめらかに変化させられる",
    ],
    html: `<div class="at-property-demo">
  <section class="demo-block">
    <h2>① 回転するグラデーションリング</h2>
    <div class="ring" aria-hidden="true"></div>
    <p class="caption">--angle を &lt;angle&gt; 型として登録しているので、0deg→360degがなめらかに回転します。</p>
  </section>

  <section class="demo-block">
    <h2>② ホバーで色がクロスフェードするボックス</h2>
    <div class="color-box" tabindex="0">Hover / Focus</div>
    <p class="caption">--box-color を &lt;color&gt; 型として登録しているので、色から色へなめらかに変化します。</p>
  </section>
</div>`,
    css: `@property --angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}

@property --box-color {
  syntax: "<color>";
  inherits: false;
  initial-value: #6c8cff;
}

body {
  font-family: system-ui, sans-serif;
  padding: 16px;
}

.at-property-demo {
  display: flex;
  flex-wrap: wrap;
  gap: 28px;
}

.demo-block {
  max-width: 240px;
}

h2 { font-size: 15px; margin: 0 0 10px; }

.ring {
  width: 96px;
  height: 96px;
  border-radius: 50%;
  background: conic-gradient(from var(--angle), #6c8cff, #ff8a8a, #ffd76c, #6c8cff);
  animation: spin 3s linear infinite;
}

@keyframes spin {
  to { --angle: 360deg; }
}

.color-box {
  width: 100%;
  height: 96px;
  border-radius: 12px;
  background: var(--box-color);
  color: #fff;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: --box-color 0.6s ease;
}

.color-box:hover,
.color-box:focus-visible {
  --box-color: #ff5f7e;
  outline: none;
}

.caption {
  margin-top: 10px;
  font-size: 12.5px;
  color: #666;
}`,
    js: ``,
  },

  {
    id: "html-hidden-until-found",
    title: "hidden=\"until-found\" と beforematch — ページ内検索でも見つかるアコーディオン",
    category: "HTML",
    level: "応用",
    modern: true,
    date: "2026-09-17",
    summary:
      "hidden属性に\"until-found\"を指定すると、見た目は非表示のまま、ブラウザの「ページ内検索(Ctrl/Cmd+F)」やURLフラグメントで一致したときだけ自動的に表示される。閉じたアコーディオンの中身も検索対象にできる見本。",
    description:
      "通常のhidden属性(真偽値として指定するもの)を付けた要素は、display: noneと同じ扱いになり、ブラウザの「ページ内検索」でも一切ヒットしません。よくあるアコーディオンやタブ切り替えのUIでは、閉じている項目の文章がまるごと検索から漏れてしまうのが弱点でした。hidden=\"until-found\"は、この属性に特別な文字列\"until-found\"を値として渡す新しい書き方で、要素を見た目上は非表示にしつつも、ブラウザのページ内検索や#フラグメントでのジャンプがその要素の中身にマッチしたときだけ、ブラウザが自動的にhidden属性を取り除いて表示してくれます。表示される直前には対象要素でbeforematchイベントが発火するので、JS側でaria-expandedを更新したり、開いた項目をハイライトしたりといった後処理を挟めます。beforematchイベント自体は2025年12月にBaseline入り(Newly available)しましたが、hidden=\"until-found\"属性を含めた機能全体は、Safari では一致した文字までスクロールしない不具合が残っているため対応とみなされず、2026年12月時点で Baseline にもなっていません(Limited availability)。使う際はhidden属性自体が古いブラウザでも安全にフォールバックする(単なる非表示として振る舞う)性質を活かし、対応状況に依存しすぎない設計にするのがおすすめです。",
    points: [
      "hidden=\"until-found\" を指定した要素はページ内検索/フラグメント一致時に自動でhidden属性が外れて表示される。通常のhidden(真偽値)は検索対象にすらならない",
      "表示される直前にbeforematchイベントが要素上で発火するので、aria-expandedの更新など見た目の後処理をここで行える",
      "beforematchイベント自体は2025年12月にBaseline入りしたが、hidden=\"until-found\"を含む機能全体は、Safari が部分対応(スクロールの不具合)のため、2026年12月時点で Baseline ではない(Limited availability)。非対応環境では単なる非表示として安全に振る舞う",
    ],
    html: `<div class="faq">
  <h2>よくある質問(ページ内検索でも見つかります)</h2>

  <section class="faq-item">
    <button class="faq-toggle" aria-expanded="false" aria-controls="answer1" type="button">
      Q. hidden="until-found" とは何ですか?
    </button>
    <div id="answer1" class="faq-answer" hidden="until-found">
      A. 通常のhidden属性と違い、ブラウザの「ページ内検索(Ctrl+F / Cmd+F)」やURLの#フラグメントで一致した瞬間に、ブラウザが自動的に表示してくれる特別な値です。
    </div>
  </section>

  <section class="faq-item">
    <button class="faq-toggle" aria-expanded="false" aria-controls="answer2" type="button">
      Q. 検索で開いたあと、また自動で閉じますか?
    </button>
    <div id="answer2" class="faq-answer" hidden="until-found">
      A. いいえ。一度表示されるとhidden属性そのものが取り除かれます。閉じたい場合は、このトグルボタンのようにJS側であらためて hidden="until-found" を付け直す必要があります。
    </div>
  </section>

  <p class="hint">💡 ブラウザの検索(Ctrl+F / Cmd+F)で「フラグメント」と入力してみてください。閉じたままの回答が自動的に開きます。</p>
</div>`,
    css: `.faq {
  font-family: system-ui, sans-serif;
  max-width: 480px;
}

.faq h2 {
  font-size: 16px;
  margin: 0 0 14px;
}

.faq-item {
  border: 1px solid #ddd;
  border-radius: 10px;
  margin-bottom: 10px;
  overflow: hidden;
}

.faq-toggle {
  width: 100%;
  text-align: left;
  padding: 12px 14px;
  border: none;
  background: #f6f7fb;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  position: relative;
}

.faq-toggle::after {
  content: "▸";
  position: absolute;
  right: 14px;
  transition: transform 0.2s ease;
}

.faq-toggle[aria-expanded="true"]::after {
  transform: rotate(90deg);
}

.faq-toggle.found-by-search {
  background: #fff3cd;
}

.faq-answer {
  padding: 12px 14px;
  font-size: 13.5px;
  line-height: 1.6;
  color: #333;
  border-top: 1px solid #eee;
}

.hint {
  margin-top: 14px;
  font-size: 12.5px;
  color: #666;
}`,
    js: `document.querySelectorAll(".faq-answer").forEach((answer) => {
  const toggle = document.querySelector(\`[aria-controls="\${answer.id}"]\`);

  // クリックでも開閉できるようにする(hidden="until-found" を付け外しする)
  toggle.addEventListener("click", () => {
    const isHidden = answer.hasAttribute("hidden");
    if (isHidden) {
      answer.removeAttribute("hidden");
    } else {
      answer.setAttribute("hidden", "until-found");
    }
    toggle.setAttribute("aria-expanded", String(isHidden));
  });

  // ページ内検索/フラグメントで見つかり、表示される直前に発火する
  answer.addEventListener("beforematch", () => {
    toggle.setAttribute("aria-expanded", "true");
    toggle.classList.add("found-by-search");
  });
});`,
  },
  {
    id: "js-array-copy-methods",
    title: "配列を書き換えない新メソッド — toSorted / toReversed / with() / toSpliced",
    category: "JS",
    level: "応用",
    modern: true,
    date: "2026-09-21",
    summary:
      "sort()やreverse()やsplice()は元の配列そのものを書き換えてしまうが、toSorted()・toReversed()・with()・toSpliced()は元の配列に一切手を触れず、変更後の新しい配列だけを返す。プレイリストの並び替えを通して、ボタンを押すたびに「元の配列」が変わらないことを確認できる見本。",
    description:
      "JavaScriptの配列メソッドには、昔から2つの系統があります。sort()・reverse()・splice()のように呼び出した配列そのものを直接書き換える「破壊的(mutating)」なメソッドと、map()・filter()・concat()のように元の配列はそのままに新しい配列を作って返す「非破壊的(copying)」なメソッドです。長らく、並び替えや削除・挿入といった操作は破壊的なメソッドしか用意されておらず、元の配列を保持しておきたい場合はslice()などで手動コピーしてから操作する必要がありました。ES2023(2023年)で追加されたtoSorted()・toReversed()・toSpliced()・with()は、それぞれsort()・reverse()・splice()・インデックスへの直接代入に対応する「コピー版」で、呼び出し元の配列を変更せずに結果だけを新しい配列として返します。toSorted(比較関数)は並び替え済みの新しい配列を、toReversed()は逆順の新しい配列を、with(インデックス, 新しい値)は指定位置だけを差し替えた新しい配列を、toSpliced(開始位置, 削除件数, ...追加要素)は要素の削除・挿入を行った新しい配列を返します。これら4つのメソッドは2023年7月には主要ブラウザ全てで動くようになっており、2026年9月時点でBaseline「Widely available(十分に普及)」の対応状況です。Reactなど「状態を直接書き換えない」設計を前提にしたUIフレームワークと特に相性がよく、うっかり元の配列を書き換えて再描画が起きない、といった副作用によるバグを防ぎやすくなります。",
    points: [
      "toSorted() / toReversed() / toSpliced() / with() は、それぞれ sort() / reverse() / splice() / 直接代入の「コピー版」。元の配列は書き換えず、結果を新しい配列として返す",
      "ES2023で追加され、2023年7月には主要ブラウザ全てで動作。2026年9月時点でBaseline「Widely available」の対応状況(非常に古い環境ではポリフィルが必要)",
      "元の配列を保持したまま新しい状態を作れるため、Reactなど「状態を直接書き換えない」設計のフレームワークと相性がよく、意図しない副作用によるバグを防ぎやすい",
    ],
    html: `<div class="copy-demo">
  <h2>🎵 プレイリストを書き換えずに並び替える</h2>

  <div class="list-box">
    <p class="box-label">元の配列(originalPlaylist)</p>
    <ol id="originalList" class="track-list"></ol>
  </div>

  <div class="buttons">
    <button data-action="sorted" type="button">toSorted() で曲名順に</button>
    <button data-action="reversed" type="button">toReversed() で逆順に</button>
    <button data-action="with" type="button">with(0, "深夜のドライブ")</button>
    <button data-action="spliced" type="button">toSpliced(1, 2, "新曲A")</button>
  </div>

  <div class="list-box result-box">
    <p class="box-label">結果(新しく作られた配列)</p>
    <ol id="resultList" class="track-list result"></ol>
    <p id="checkMsg" class="check-msg">ボタンを押すと、ここに新しい配列が表示されます。</p>
  </div>
</div>`,
    css: `.copy-demo {
  font-family: system-ui, sans-serif;
  max-width: 460px;
  margin: 0 auto;
}

.copy-demo h2 {
  font-size: 16px;
  margin: 0 0 14px;
}

.box-label {
  font-size: 0.8rem;
  font-weight: 600;
  color: #6366f1;
  margin: 0 0 6px;
}

.list-box {
  background: #f4f4f8;
  border-radius: 10px;
  padding: 10px 14px;
  margin-bottom: 14px;
}

.result-box {
  background: #eef9f0;
}

.track-list {
  margin: 0;
  padding-left: 20px;
  font-size: 0.9rem;
  line-height: 1.7;
}

.buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
}

.buttons button {
  padding: 8px 12px;
  border: none;
  border-radius: 6px;
  background: #6366f1;
  color: #fff;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
}

.buttons button:hover {
  background: #4f46e5;
}

.check-msg {
  margin: 10px 0 0;
  font-size: 0.82rem;
  color: #16803c;
}`,
    js: `const originalPlaylist = [
  "朝焼けのメロディ",
  "真夜中のワルツ",
  "雨音のバラード",
  "夏の終わりに",
  "静かな決意",
];

function renderList(listId, tracks) {
  const el = document.getElementById(listId);
  el.innerHTML = tracks.map((track) => "<li>" + track + "</li>").join("");
}

function renderOriginal() {
  renderList("originalList", originalPlaylist);
}

renderOriginal();

document.querySelectorAll("[data-action]").forEach((btn) => {
  btn.addEventListener("click", () => {
    let result;
    let note;

    switch (btn.dataset.action) {
      case "sorted":
        // 元のoriginalPlaylistは変えず、曲名順に並べた新しい配列を作る
        result = originalPlaylist.toSorted((a, b) => a.localeCompare(b, "ja"));
        note = "toSorted() は新しい配列を返すだけで、元の並び順はそのまま。";
        break;
      case "reversed":
        result = originalPlaylist.toReversed();
        note = "toReversed() も同じく、逆順にした新しい配列を作って返す。";
        break;
      case "with":
        // インデックス0だけを差し替えた新しい配列を作る
        result = originalPlaylist.with(0, "深夜のドライブ");
        note = 'with(0, "...") はインデックス0だけを差し替えた新しい配列を作る。';
        break;
      case "spliced":
        // インデックス1から2件を取り除き、そこに"新曲A"を挿入した新しい配列を作る
        result = originalPlaylist.toSpliced(1, 2, "新曲A");
        note = "toSpliced(1, 2, ...) は2件取り除いて新曲を挿入した新しい配列を作る。";
        break;
    }

    renderList("resultList", result);
    renderOriginal(); // 元の配列を再表示し、本当に変わっていないことを見せる
    document.getElementById("checkMsg").textContent =
      "✅ " + note + "(元の配列.length: " + originalPlaylist.length + " → 変化なし)";
  });
});`,
  },
  {
    id: "css-focus-visible",
    title: ":focus-visible — マウスクリックではなく、キーボード操作のときだけフォーカスリングを出す",
    category: "CSS",
    level: "基礎",
    date: "2026-09-22",
    summary:
      "マウスでボタンをクリックしたときは目立つ枠(フォーカスリング)を出さず、キーボードのTabキーで移動したときだけ出す:focus-visibleの使い方。実際にクリックとTab移動を試して違いを体感できる見本。",
    description:
      "フォーカスリング(要素に色付きの枠線が表示される、あの見た目)は、キーボードのTabキーでページを移動している人にとって「今どの要素にいるか」を示す重要な手がかりです。しかし従来の:focusは、マウスでボタンをクリックしただけでも同じように枠が出てしまうため、見た目を気にして outline: none で一律に消してしまうサイトがよくありました。これはキーボード操作者にとって「どこにフォーカスがあるか分からなくなる」致命的なアクセシビリティの低下につながります。:focus-visibleは、ブラウザ自身が「今回のフォーカスは視覚的に示すべきか」をヒューリスティックで判断し、その結果に応じてマッチする擬似クラスです。典型的にはTabキーなどキーボードでの移動時にマッチし、マウスクリックでの移動時にはマッチしません(要素の種類や状況によってブラウザの判断は変わることがあります)。MDNによれば:focus-visibleは2022年3月時点で主要ブラウザすべてで安定して動作するようになっており、2026年9月現在は広く使える機能です。outline: noneで一律に消すのではなく、:focus-visibleにだけスタイルを当てることで「マウス操作ではすっきり見せつつ、キーボード操作では確実に見せる」という両立ができます。",
    points: [
      ":focus はフォーカスが当たった要素に常にマッチするが、:focus-visible はブラウザが「視覚的に示すべき」と判断したときだけマッチする",
      "典型的にはTabキーでの移動時にマッチし、マウスクリックでの移動時にはマッチしない(要素や状況によってブラウザの判断は変わりうる)",
      "outline: none で一律に消すとキーボード操作者のアクセシビリティを損なう。:focus-visible にだけスタイルを当てれば見た目とアクセシビリティを両立できる",
    ],
    html: `<div class="demo-wrap">
  <h2>🎯 :focus-visible 体験</h2>
  <p class="lead">各ボタンをまず<strong>マウスでクリック</strong>し、次に<kbd>Tab</kbd>キーで移動してみてください。</p>

  <section>
    <h3>グループA: :focus(クリックでも常に枠が出る)</h3>
    <div class="row">
      <button class="btn focus-always" type="button">ボタン1</button>
      <button class="btn focus-always" type="button">ボタン2</button>
    </div>
  </section>

  <section>
    <h3>グループB: :focus-visible(キーボード操作時だけ枠が出る)</h3>
    <div class="row">
      <button class="btn focus-smart" type="button">ボタン1</button>
      <button class="btn focus-smart" type="button">ボタン2</button>
    </div>
  </section>

  <p id="log" class="log">ボタンを操作すると、ここに判定結果が表示されます。</p>
</div>`,
    css: `.demo-wrap {
  font-family: sans-serif;
  padding: 20px;
  max-width: 520px;
}
h2 { font-size: 20px; margin: 0 0 4px; }
h3 { font-size: 14px; margin: 18px 0 8px; color: #334; }
.lead { font-size: 13px; color: #556; line-height: 1.6; }
kbd {
  background: #eee;
  border: 1px solid #ccc;
  border-radius: 4px;
  padding: 1px 6px;
  font-family: monospace;
}

.row { display: flex; gap: 10px; }
.btn {
  font-size: 14px;
  padding: 10px 16px;
  border-radius: 8px;
  border: 1px solid #ccc;
  background: #fff;
  cursor: pointer;
}

/* グループA: :focus は常にマッチする。マウスでクリックしただけでも枠が出る */
.focus-always:focus {
  outline: 3px solid #f97316;
  outline-offset: 2px;
}

/* グループB: :focus-visible はブラウザが「見せるべき」と判断したときだけマッチする。
   Tabキーでの移動時には出るが、マウスクリックでは基本的に出ない */
.focus-smart:focus-visible {
  outline: 3px solid #4a6cf7;
  outline-offset: 2px;
}
/* .focus-smart:focus には何も指定しない → マウスクリック時は枠が出ない */

.log {
  margin-top: 16px;
  padding: 10px 12px;
  background: #f4f6fb;
  border-radius: 8px;
  font-size: 12.5px;
  color: #334;
  min-height: 20px;
}`,
    js: `document.querySelectorAll(".btn").forEach((btn) => {
  btn.addEventListener("focus", () => {
    // matches(":focus-visible") で、今回のフォーカスがブラウザの目に
    // 「視覚的に示すべき」と映っているかどうかを直接確認できる
    const visible = btn.matches(":focus-visible");
    const log = document.getElementById("log");
    log.textContent = \`「\${btn.textContent}」にフォーカス → :focus-visible は \${
      visible ? "◯ マッチした(枠が出ます)" : "✕ マッチしなかった(枠は出ません)"
    }\`;
  });
});`,
  },
  {
    id: "js-template-literals",
    title: "テンプレートリテラル — バッククォートと ${ } で文字列を読みやすく組み立てる",
    category: "JS",
    level: "基礎",
    date: "2026-09-29",
    summary:
      "「+」で文字列をつなぐ代わりに、バッククォートで囲んで ${変数} や ${式} を直接埋め込めるテンプレートリテラルの入門。複数行の文字列やHTML生成、エスケープの注意点まで、入力欄を触りながら確認できる見本。",
    description:
      "テンプレートリテラルは、ダブルクォートやシングルクォートの代わりにバッククォート(`)で文字列を囲む書き方です。文字列の途中に ${ } を書くと、その中の変数や式(計算、関数呼び出し、三項演算子など)が評価され、結果が文字列として埋め込まれます。従来の「'こんにちは、' + name + 'さん'」のような連結より読みやすく、引用符や+の付け忘れも減ります。また、バッククォートで囲んだ文字列は改行をそのまま含められるため、複数行のテキストやHTMLの断片も自然に書けます。ES2015(ES6)で導入された機能で、現在のブラウザでは問題なく使えます。一方で注意点もあります。ユーザーが入力した文字列をテンプレートリテラルでHTMLに組み立てて innerHTML に入れると、そのまま埋め込まれるためXSS(スクリプト注入)の原因になります。入力値は textContent で表示するか、エスケープしてから埋め込みましょう。また、バッククォート自体や ${ を文字として書きたいときは、バックスラッシュでエスケープします。",
    points: [
      "バッククォート(`)で囲むと、${ } の中に変数や式を直接書ける(計算・関数呼び出し・三項演算子もOK)",
      "改行がそのまま文字列に含まれるので、複数行のテキストやHTMLの断片を読みやすく書ける",
      "ユーザー入力を innerHTML に埋め込むときはエスケープが必須。バッククォートや ${ を文字として使うときは \\ でエスケープする",
    ],
    html: `<div class="wrap">
  <h2>🧩 テンプレートリテラル体験</h2>
  <label>名前 <input id="name" value="ひかる"></label>
  <label>数量 <input id="qty" type="number" min="0" value="3"></label>
  <label>単価(円) <input id="price" type="number" min="0" value="480"></label>

  <h3>① 従来の「+」連結</h3>
  <pre id="old"></pre>
  <h3>② テンプレートリテラル(バッククォート)</h3>
  <pre id="new"></pre>
  <h3>③ 式の埋め込み・複数行・HTML生成</h3>
  <div id="card" class="card"></div>
</div>`,
    css: `body { font-family: sans-serif; padding: 16px; background: #f6f8fb; color: #223; }
.wrap { max-width: 520px; margin: 0 auto; }
label { display: block; margin: 6px 0; }
input { padding: 4px 8px; border: 1px solid #99a; border-radius: 6px; }
pre { background: #fff; border: 1px solid #ccd; border-radius: 8px; padding: 10px; white-space: pre-wrap; }
.card { background: #fff; border-left: 6px solid #4f7cff; border-radius: 8px; padding: 10px 14px; }
.card .total { font-weight: bold; color: #c2410c; }`,
    js: `const $ = (id) => document.getElementById(id);
const escapeHtml = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function render() {
  const name = $("name").value;
  const qty = Number($("qty").value);
  const price = Number($("price").value);

  // ① 従来の書き方:「+」と引用符だらけで読みにくい
  $("old").textContent =
    name + "さん、" + qty + "個で合計" + (qty * price).toLocaleString() + "円です。";

  // ② テンプレートリテラル:\${ } の中に変数や式をそのまま書ける
  $("new").textContent =
    \`\${name}さん、\${qty}個で合計\${(qty * price).toLocaleString()}円です。\`;

  // ③ 複数行の文字列もそのまま書ける。式の中では三項演算子も使える
  //    ユーザー入力をHTMLに入れるときは必ずエスケープする
  $("card").innerHTML = \`
    <p>お客様: <strong>\${escapeHtml(name)}</strong></p>
    <p>\${qty}個 × \${price.toLocaleString()}円</p>
    <p class="total">合計: \${(qty * price).toLocaleString()}円
      \${qty >= 5 ? "(まとめ買い割引の対象です!)" : ""}</p>
  \`;
}

document.querySelectorAll("input").forEach((el) => el.addEventListener("input", render));
render();`,
  },
  {
    id: "css-is-where-selectors",
    title: ":is() と :where() — 複数のセレクタをすっきりまとめる",
    category: "CSS",
    level: "基礎",
    date: "2026-10-04",
    summary:
      "article h2, section h2, aside h2 のような繰り返しを :is(article, section, aside) h2 の1行にまとめられる擬似クラス。詳細度が「最大のものを引き継ぐ :is()」と「常に0の :where()」の違いを、ボタンで切り替えて体験できる見本。",
    description:
      ":is() と :where() は、カンマ区切りで複数のセレクタを渡し、そのどれかにマッチする要素を選べる擬似クラスです。たとえば「article・section・aside の中の h2」を選びたいとき、従来は article h2, section h2, aside h2 と親ごとに書き直す必要がありましたが、:is(article, section, aside) h2 と1行で書けます。2つの違いは詳細度(スタイルの強さ)の扱いです。:is() は引数の中でいちばん詳細度の高いセレクタの値をそのまま引き継ぎますが、:where() は何を書いても詳細度が常に0になります。そのため、あとから別のルールで簡単に上書きできる「土台のスタイル」には :where()、しっかり効かせたいスタイルには :is() を使い分けると、詳細度の競合に悩まされにくくなります。なお、引数のリストに無効なセレクタが混ざっていても、その部分だけが無視されて残りは有効なままになる(寛容なセレクタリスト)のも特徴です。この見本では、:where() で書いた土台のスタイルが、単純なクラスセレクタ1つで上書きできることを確認できます。",
    points: [
      ":is(a, b, c) x で「a・b・c のいずれかの中の x」を1行で書ける。ネストした見た目の繰り返しが減る",
      ":is() は引数のうち最大の詳細度を引き継ぎ、:where() は常に詳細度0。上書きされたくないなら :is()、上書き前提の土台なら :where()",
      "引数リストは寛容に解釈され、未対応や無効なセレクタが混ざってもルール全体が無効にならない",
    ],
    html: `<div class="wrap">
  <h2>🎯 :is() と :where() の違い</h2>
  <p>チェックを入れると、段落(p)だけ赤くなり、見出し(h3)は青のまま。詳細度の差を観察しましょう。</p>
  <label><input type="checkbox" id="override"> 後ろに書いた単純な上書きルール <code>h3, p { color: red }</code>(詳細度 0,0,1)を有効にする</label>

  <div class="boxes">
    <article class="note"><h3>article の見出し</h3><p>:is() も :where() も効く</p></article>
    <section class="note"><h3>section の見出し</h3><p>同じスタイルが当たる</p></section>
    <aside class="note"><h3>aside の見出し</h3><p>1行でまとめて指定</p></aside>
  </div>

  <ul class="legend">
    <li><span class="dot is"></span><code>:is(article, section, aside) h3</code> → 青(詳細度 0,0,2)</li>
    <li><span class="dot where"></span><code>:where(article, section, aside) p</code> → 緑(詳細度 0,0,1。常に最弱)</li>
  </ul>
</div>`,
    css: `body { font-family: sans-serif; padding: 16px; background: #f6f8fb; color: #223; }
.wrap { max-width: 560px; margin: 0 auto; }
.boxes { display: grid; gap: 10px; margin: 14px 0; }
.note { background: #fff; border: 1px solid #ccd; border-radius: 8px; padding: 8px 14px; margin: 0; }

/* :is() は引数のうち最大の詳細度(ここでは要素セレクタ+要素セレクタ)を引き継ぐ */
:is(article, section, aside) h3 { color: #2563eb; }

/* :where() は引数ぶんの詳細度が0(p 1つ分の (0,0,1) だけ) */
:where(article, section, aside) p { color: #15803d; }

.legend { list-style: none; padding: 0; font-size: 14px; }
.dot { display: inline-block; width: 12px; height: 12px; border-radius: 50%; margin-right: 6px; }
.dot.is { background: #2563eb; }
.dot.where { background: #15803d; }`,
    js: `const checkbox = document.getElementById("override");

// 「後ろに書いた単純な上書きルール」を <style> として末尾に追加/削除する
// 要素セレクタだけなので詳細度は (0,0,1)。同じ詳細度なら後ろが勝つ
const extra = document.createElement("style");
extra.textContent = "h3, p { color: #dc2626; }";

checkbox.addEventListener("change", () => {
  if (checkbox.checked) {
    document.head.append(extra);
  } else {
    extra.remove();
  }
});`,
  },
  {
    id: "css-starting-style",
    title: "@starting-style — display:none からふわっと登場するアニメーション",
    category: "CSS",
    level: "応用",
    modern: true,
    date: "2026-10-06",
    summary:
      "要素が表示された「最初の1フレーム」の見た目を @starting-style で指定すると、JSなしで登場アニメーション(フェードイン等)がCSSだけで書けます。",
    description:
      "これまでCSSトランジションは「すでに表示されている要素の値の変化」にしか効かず、display:none から表示される要素や、DOMに追加された直後の要素は、変化前の状態が存在しないためアニメーションしませんでした。@starting-style を使うと、要素が最初にスタイルを受け取る瞬間の「開始値」を明示できるため、通常のトランジションがそこから本来の値へ動いてくれます。さらに、display や overlay のような離散的(補間できない)プロパティを transition-behavior: allow-discrete でトランジション対象にすれば、閉じるときの退場アニメーションが終わるまで display:none を遅らせることもできます。これらは2024年に主要ブラウザで利用可能になりBaselineに入った機能ですが、ご自身の対象ブラウザでの対応は MDN や web.dev の最新情報で確認してください。",
    points: [
      "@starting-style { ... } に「登場直前の見た目」(例: opacity:0)を書くと、通常の transition がそこから動く",
      "display:none ⇄ 表示の切り替えは transition-behavior: allow-discrete(または transition の中に display を書く)で退場アニメーションも可能",
      "[popover] や <dialog> の open 状態と組み合わせると、JSなしでふわっと開くUIが作れる",
    ],
    html: `<div class="wrap">
  <h2>✨ @starting-style の見本</h2>
  <p>ボタンでカードの表示/非表示を切り替えます。表示するたびに、ふわっと下から登場します。</p>
  <button id="toggle">カードを切り替える</button>
  <div id="card" class="card">
    <strong>こんにちは!</strong>
    <p>display:none から表示された瞬間でも、CSSだけでアニメーションしています。</p>
  </div>
  <p class="note">※ 非対応ブラウザでは、アニメーションなしで普通に表示/非表示されます。</p>
</div>`,
    css: `.wrap { font-family: sans-serif; padding: 16px; }
button { padding: 8px 14px; border: none; border-radius: 8px; background: #6366f1; color: #fff; cursor: pointer; }
.card {
  margin-top: 16px;
  padding: 16px;
  border-radius: 12px;
  background: #eef2ff;
  border: 1px solid #c7d2fe;
  /* 表示中の「ゴール」の見た目 */
  opacity: 1;
  transform: translateY(0);
  transition:
    opacity 0.5s ease,
    transform 0.5s ease,
    display 0.5s allow-discrete; /* display もトランジション対象にする */
}
/* 表示された最初のフレームの見た目(ここから上の値へ動く) */
@starting-style {
  .card {
    opacity: 0;
    transform: translateY(24px);
  }
}
/* 非表示状態:退場アニメーションが終わるまで display:none を待たせる */
.card.hidden {
  display: none;
  opacity: 0;
  transform: translateY(-24px);
}
.note { font-size: 12px; color: #666; }`,
    js: `const card = document.getElementById("card");
document.getElementById("toggle").addEventListener("click", () => {
  card.classList.toggle("hidden");
});`,
  },
  {
    id: "js-destructuring-spread",
    title: "分割代入とスプレッド構文 — オブジェクトや配列を一行で取り出す・コピーする",
    category: "JS",
    level: "基礎",
    date: "2026-10-09",
    summary:
      "const { name, age } = user; のように、オブジェクトや配列から必要な値だけを取り出す「分割代入」と、... で中身を展開・コピーする「スプレッド構文」の基本を触って学びます。",
    description:
      "分割代入(destructuring)は、オブジェクトや配列の中身を、変数へ一度にまとめて取り出す構文です。オブジェクトでは波かっこ { } でプロパティ名を指定し、配列では角かっこ [ ] で順番に取り出します。「別名をつける」「デフォルト値を指定する」「残りをまとめて受け取る(...rest)」といった書き方もできます。スプレッド構文(...)は、配列やオブジェクトの中身をその場に展開する構文で、コピーや結合、一部のプロパティだけを上書きした新しいオブジェクトを作る場面でよく使われます。どちらもES2015(ES6)で導入された基本構文で、関数の引数の受け取り方や、状態を書き換えずに更新する書き方など、現代のJavaScriptのあちこちで登場します。ただしスプレッドによるコピーは「浅いコピー」で、ネストしたオブジェクトは同じ参照を共有する点に注意しましょう。",
    points: [
      "オブジェクトの分割代入は { name, age } = user のようにプロパティ名で取り出し、{ name: userName } で別名、{ role = \"guest\" } でデフォルト値を指定できる",
      "配列の分割代入は [first, second] = list のように順番で取り出し、[a, , c] で要素を飛ばしたり、[head, ...rest] で残りをまとめて受け取れる",
      "スプレッド構文 { ...user, age: 21 } は元のオブジェクトを変えずに新しいオブジェクトを作れるが、コピーは浅い(ネストした中身は共有される)ので注意",
    ],
    html: `<div class="wrap">
  <h2>🎁 分割代入 &amp; スプレッド</h2>
  <p>名前・年齢・ロールを入力して「実行」を押すと、コードの結果が下に出ます。</p>
  <div class="row">
    <input id="name" value="ひかる" placeholder="名前" />
    <input id="age" type="number" value="20" placeholder="年齢" />
    <input id="role" placeholder="ロール(空ならデフォルト)" />
  </div>
  <button id="run">実行</button>
  <pre id="out"></pre>
</div>`,
    css: `.wrap { font-family: sans-serif; padding: 16px; }
.row { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 10px; }
input { padding: 8px; border: 1px solid #cbd5e1; border-radius: 6px; }
button { padding: 8px 16px; border: none; border-radius: 8px; background: #f59e0b; color: #fff; cursor: pointer; }
pre { margin-top: 12px; padding: 12px; background: #fffbeb; border: 1px solid #fde68a; border-radius: 8px; white-space: pre-wrap; line-height: 1.6; }`,
    js: `document.getElementById("run").addEventListener("click", () => {
  const user = {
    name: document.getElementById("name").value,
    age: Number(document.getElementById("age").value),
    role: document.getElementById("role").value || undefined,
    tags: ["html", "css"],
  };

  // ① オブジェクトの分割代入(別名・デフォルト値つき)
  const { name: userName, age, role = "guest" } = user;

  // ② 配列の分割代入 + 残りをまとめる
  const [firstTag, ...otherTags] = ["html", "css", "js", "web"];

  // ③ スプレッドで「年齢だけ上書きした新しいオブジェクト」を作る
  const older = { ...user, age: age + 1 };

  // ④ 浅いコピーの注意: tags は同じ配列を共有している
  older.tags.push("js");

  document.getElementById("out").textContent =
    "① userName = " + userName + ", age = " + age + ", role = " + role + "\\n" +
    "② firstTag = " + firstTag + ", otherTags = " + JSON.stringify(otherTags) + "\\n" +
    "③ older.age = " + older.age + " / 元のuser.age = " + user.age + "\\n" +
    "④ 元のuser.tags も変わった → " + JSON.stringify(user.tags);
});`,
  },
  {
    id: "html-inline-text-semantics",
    title: "文章の中身に意味をつけるタグ — mark / abbr / kbd / q / sub / sup / del / ins",
    category: "HTML",
    level: "基礎",
    date: "2026-10-13",
    summary:
      "太字や斜体の見た目ではなく「この語句は何なのか」を伝えるインライン要素(mark・abbr・kbd・q・cite・sub・sup・del・ins)を、実際に表示を見ながら使い分けて学びます。",
    description:
      "HTMLには、文章の途中にある語句に「意味」を与えるための要素がたくさんあります。たとえば <mark> は「その場面で関連があるので、印を付けて目立たせた(ハイライトした)語句」(検索した言葉の印など。大事さを表すときは <strong> を使います)、<abbr title=\"...\"> は略語や頭字語とその正式名称、<kbd> はキーボードから入力するキー、<q> は短い引用、<cite> は作品などのタイトル、<sub>・<sup> は下付き・上付き文字、<del>・<ins> は削除された内容と追加された内容を表します。ブラウザは既定でこれらに見た目(黄色い背景、等幅フォント、斜体、取り消し線など)をつけますが、本来の目的は見た目ではなく意味を伝えることです。意味を持ったタグを使うことで、スクリーンリーダーや検索エンジンなどが内容を正しく理解しやすくなります。見た目だけを変えたいときはCSSを使い、意味があるときにこれらの要素を選ぶ、という使い分けがポイントです。",
    points: [
      "<b>や<i>(いまの HTML では、それぞれ決まった意味を持つが、使いどころがせまい)を見た目のためだけに使うのではなく、<mark>・<abbr>・<kbd>・<q>のように「その語句が何か」を表す要素を選ぶ",
      "<abbr title=\"HyperText Markup Language\">HTML</abbr> のようにtitle属性で正式名称を添えると、マウスを重ねたときに表示される",
      "<del>と<ins>は編集の差分を、<sub>と<sup>は化学式(H₂O)や累乗(m²)などの下付き・上付きを表す。見た目はCSSで自由に変えられる",
    ],
    html: `<div class="wrap">
  <h2>🔤 インライン要素で意味をつけよう</h2>
  <label class="toggle"><input type="checkbox" id="showTags" /> タグの種類をラベルで表示する</label>

  <p>
    <abbr title="HyperText Markup Language">HTML</abbr>は、ウェブページの
    <mark>構造</mark>を表す言語です。
  </p>
  <p>
    保存するには <kbd>Ctrl</kbd> + <kbd>S</kbd> を押します。
  </p>
  <p>
    先生は<q>まずは動かしてみよう</q>と言いました。出典:<cite>はじめてのWeb制作</cite>
  </p>
  <p>
    水の化学式は H<sub>2</sub>O、面積の単位は m<sup>2</sup> です。
  </p>
  <p>
    参加費は <del>1,000円</del> <ins>800円</ins> になりました。
  </p>
</div>`,
    css: `.wrap {
  font-family: sans-serif;
  padding: 20px;
  max-width: 520px;
  line-height: 1.9;
}
h2 { font-size: 20px; margin: 0 0 8px; }
.toggle { font-size: 13px; color: #556; display: block; margin-bottom: 12px; }
p { margin: 8px 0; }
mark { background: #fff3a3; padding: 0 3px; border-radius: 3px; }
abbr { text-decoration: underline dotted; cursor: help; }
kbd {
  background: #f1f3f5;
  border: 1px solid #ccd;
  border-bottom-width: 2px;
  border-radius: 4px;
  padding: 1px 6px;
  font-size: 0.9em;
}
q { color: #0b6b4d; }
cite { color: #6a4bb5; }
del { color: #c0392b; }
ins { color: #1b7f3b; text-decoration: none; background: #e6f6ea; }

/* チェックを入れるとタグ名のラベルを表示 */
.show-tags :is(mark, abbr, kbd, q, cite, sub, sup, del, ins)::after {
  content: " <" attr(data-tag) ">";
  font-size: 10px;
  color: #888;
  font-family: monospace;
  vertical-align: super;
}`,
    js: `// 各要素に自分のタグ名を data-tag として持たせ、CSSのラベル表示に使う
document.querySelectorAll("mark, abbr, kbd, q, cite, sub, sup, del, ins").forEach((el) => {
  el.dataset.tag = el.tagName.toLowerCase();
});

const wrap = document.querySelector(".wrap");
document.getElementById("showTags").addEventListener("change", (e) => {
  wrap.classList.toggle("show-tags", e.target.checked);
});`,
  },
  {
    id: "html-inputmode-autocomplete",
    title: "inputmode / enterkeyhint / autocomplete — スマホの入力をラクにする属性",
    category: "HTML",
    level: "応用",
    date: "2026-10-14",
    summary:
      "type属性だけでは決まらない「スマホのキーボードの種類」「Enterキーの表示」「ブラウザの自動入力」を、inputmode・enterkeyhint・autocompleteで指定する方法。属性を切り替えて、書き換えながら試せる見本。",
    description:
      "フォームの使いやすさは、入力欄の type だけでは決まりません。たとえば電話番号や郵便番号は数字だけ打てれば十分ですが、type=\"number\" にすると先頭の0が消えたり、スピンボタンが付いたりして不向きです。そこで、見た目や検証の仕様は type=\"text\" のままにして、スマホに出すキーボードだけを変えられるのが inputmode 属性です(numeric / tel / email / url / decimal / search など)。enterkeyhint はソフトウェアキーボードのEnterキーのラベル(search / send / next / done / go など)を指定する属性で、ユーザーに「押すと何が起こるか」を伝えられます。さらに autocomplete は、ブラウザやパスワードマネージャーが住所・氏名・メールアドレス・ワンタイムコードなどを自動入力するための手がかりを与える属性で、email、tel、postal-code、one-time-code、current-password、new-password のような決まった値を使います。これらは正しく付けるだけでユーザーの入力の手間が大きく減り、アクセシビリティの面でも有益です。なお、キーボードの表示はOSや端末、ブラウザによって異なるため、PCでは見た目が変わらないことがあります。対応状況の詳細はMDNなどで確認してください。",
    points: [
      "inputmode は「どのキーボードを出すか」のヒント。type=\"text\" のままでも、数字キーボードなどを出せる(先頭の0が消える type=\"number\" を避けられる)",
      "enterkeyhint はEnterキーの表示(search / send / next / done など)を指定する。何が起こるかをユーザーに伝えられる",
      "autocomplete に email・tel・postal-code・one-time-code など決まった値を入れると、ブラウザが正しく自動入力できる。キーボードの表示はOS・端末によって異なる",
    ],
    html: `<div class="wrap">
  <h2>📱 スマホの入力をラクにする属性</h2>
  <p class="lead">スマホで開くと、欄ごとにキーボードが変わります。PCでは右の「属性」表示で確認できます。</p>

  <form id="demoForm" autocomplete="on">
    <label>
      郵便番号
      <input type="text" name="zip" inputmode="numeric" autocomplete="postal-code" enterkeyhint="next" placeholder="例: 1000001" />
      <small>inputmode="numeric" / autocomplete="postal-code"</small>
    </label>

    <label>
      電話番号
      <input type="text" name="tel" inputmode="tel" autocomplete="tel" enterkeyhint="next" placeholder="例: 09012345678" />
      <small>inputmode="tel" / autocomplete="tel"</small>
    </label>

    <label>
      メールアドレス
      <input type="text" name="mail" inputmode="email" autocomplete="email" enterkeyhint="next" placeholder="you@example.com" />
      <small>inputmode="email" / autocomplete="email"</small>
    </label>

    <label>
      認証コード(6けた)
      <input type="text" name="otp" inputmode="numeric" autocomplete="one-time-code" enterkeyhint="done" maxlength="6" placeholder="123456" />
      <small>autocomplete="one-time-code" / enterkeyhint="done"</small>
    </label>

    <label>
      検索
      <input type="text" name="q" inputmode="search" enterkeyhint="search" placeholder="キーワード" />
      <small>enterkeyhint="search"</small>
    </label>
  </form>

  <button type="button" id="showAttrs">各欄の属性を一覧表示</button>
  <pre id="out" class="out">ボタンを押すと、属性の一覧が表示されます。</pre>
</div>`,
    css: `.wrap {
  font-family: sans-serif;
  max-width: 480px;
  padding: 20px;
}
h2 { font-size: 20px; margin: 0 0 4px; }
.lead { font-size: 13px; color: #556; line-height: 1.6; }
label {
  display: block;
  margin: 14px 0;
  font-size: 14px;
  font-weight: bold;
}
input {
  display: block;
  width: 100%;
  box-sizing: border-box;
  margin-top: 4px;
  padding: 10px;
  border: 1px solid #aab;
  border-radius: 8px;
  font-size: 16px; /* 16px未満だとiOSで拡大されやすい */
}
input:focus-visible {
  outline: 3px solid #6c8cff;
  outline-offset: 1px;
}
small {
  display: block;
  margin-top: 3px;
  font-weight: normal;
  color: #778;
  font-family: monospace;
  font-size: 11px;
}
button {
  padding: 8px 16px;
  border: none;
  border-radius: 8px;
  background: #4b6bfb;
  color: #fff;
  font-size: 14px;
  cursor: pointer;
}
.out {
  margin-top: 12px;
  padding: 12px;
  background: #f4f5fa;
  border-radius: 8px;
  font-size: 12px;
  white-space: pre-wrap;
}`,
    js: `// 各入力欄に付いている属性を読み取って一覧にする
document.getElementById("showAttrs").addEventListener("click", () => {
  const lines = [...document.querySelectorAll("#demoForm input")].map((input) => {
    const mode = input.getAttribute("inputmode") || "-";
    const hint = input.getAttribute("enterkeyhint") || "-";
    const auto = input.getAttribute("autocomplete") || "-";
    return input.name + "  inputmode=" + mode + "  enterkeyhint=" + hint + "  autocomplete=" + auto;
  });
  document.getElementById("out").textContent = lines.join("\\n");
});`,
  },
  {
    id: "css-pseudo-elements",
    title: "::before / ::after / ::marker / ::selection — HTMLを増やさず飾る疑似要素",
    category: "CSS",
    level: "基礎",
    date: "2026-10-15",
    summary:
      "HTMLに要素を足さなくても、CSSだけで「前後の飾り」「リストの印」「選択範囲の色」を作れる疑似要素の入門見本。::before・::after・::marker・::selection・::first-letter を並べて体験できる。",
    description:
      "疑似要素(pseudo-element)は、要素の「一部分」や「仮想的な位置」にスタイルを当てるための仕組みで、セレクタの後ろに「::」を付けて書きます。::before と ::after は、要素の中身の前後に仮想の子要素を作ります。content プロパティを書いたときだけ表示されるのがポイントで、バッジ、装飾の線、引用符、アイコンなどをHTMLを汚さずに足せます。::marker はリスト項目の先頭の印(・や数字)の色や大きさを変え、::selection はユーザーがマウスでなぞって選択した範囲の見た目を変え、::first-letter は段落の最初の1文字だけを装飾します。なお、疑似要素の content で入れた文字は意味のある内容ではなく装飾として扱うのが基本です。大事な情報は必ずHTML側に書き、疑似要素は見た目の補助に使いましょう。また、疑似クラス(:hover など、コロン1つ)と疑似要素(コロン2つ)は別物なので、混同しないようにしましょう。",
    points: [
      "::before / ::after は content を書かないと何も表示されない(空文字 \"\" でもOK)",
      "疑似要素の文字は装飾用。大事な情報はHTMLに書く",
      "::marker でリストの印、::selection で選択範囲、::first-letter で頭文字を装飾できる",
      "コロン1つは疑似クラス(:hover)、コロン2つは疑似要素(::before)",
    ],
    html: `<h3 class="title">疑似要素ツアー</h3>

<p class="lead">この段落の頭文字は大きく飾られています。マウスでなぞって文字を選択してみてください。選択範囲の色が変わります。</p>

<ul class="list">
  <li>::marker でリストの印を変える</li>
  <li>::before でバッジを足す</li>
  <li>::after で矢印を足す</li>
</ul>

<a class="link" href="#">リンクの後ろに矢印が付く</a>`,
    css: `body {
  font-family: sans-serif;
  padding: 16px;
  line-height: 1.8;
}

/* ::before / ::after でタイトルの両側を飾る */
.title::before,
.title::after {
  content: "";
  display: inline-block;
  width: 24px;
  height: 3px;
  background: #3b82f6;
  vertical-align: middle;
  margin: 0 10px;
}

/* ::first-letter で最初の1文字だけ装飾 */
.lead::first-letter {
  font-size: 2em;
  font-weight: bold;
  color: #e11d48;
}

/* ::selection で選択範囲の色を変える */
.lead::selection {
  background: #fde047;
  color: #1e293b;
}

/* ::marker でリストの印を変える */
.list li::marker {
  color: #16a34a;
  font-size: 1.2em;
}

/* ::before でバッジを足す(HTMLは変えない) */
.list li:nth-child(2)::before {
  content: "NEW";
  background: #e11d48;
  color: #fff;
  font-size: 11px;
  padding: 1px 6px;
  border-radius: 999px;
  margin-right: 6px;
}

/* ::after で矢印を足し、ホバーで動かす */
.link::after {
  content: "→";
  display: inline-block;
  margin-left: 4px;
  transition: transform 0.2s;
}

.link:hover::after {
  transform: translateX(6px);
}`,
    js: ``,
  },
  {
    id: "js-promise-combinators",
    title: "Promise.all / allSettled / race — 複数の非同期処理をまとめて待つ",
    category: "JS",
    level: "応用",
    date: "2026-10-18",
    summary:
      "複数の非同期処理を「全部成功したら」「成功も失敗も全部知りたい」「一番早いものだけ欲しい」と目的別にまとめて扱える Promise のコンビネータ。3つの違いをボタンで見比べられる見本。",
    description:
      "Promise には、複数の Promise をひとつにまとめる静的メソッドがあります。Promise.all は全部成功すると結果の配列を返し、1つでも失敗した時点で即座に失敗します。Promise.allSettled は成功・失敗にかかわらず全部が終わるのを待ち、それぞれの結果を {status, value / reason} という形で返すので、失敗が混ざっても残りの結果を使いたい場面に向いています。Promise.race は最初に決着した(成功でも失敗でも)ものの結果だけを採用し、タイムアウト処理に便利です。Promise.any は最初に「成功」したものを採用します。順番に await するより並列で待てるため、独立した複数のAPI呼び出しをまとめるときに全体の待ち時間を短縮できます。どれを選ぶかは「失敗をどう扱いたいか」で決まります。",
    points: [
      "Promise.all は全部成功で配列、1つ失敗で即失敗(Fail-fast)",
      "Promise.allSettled は全部の結果を status 付きで受け取れる",
      "Promise.race は最初に決着したもの1つだけ。タイムアウト実装に使える",
      "独立した処理は1つずつ await せず、まとめて並列に待つと速い",
    ],
    html: `<h3 class="title">Promiseコンビネータ</h3>
<p class="lead">3つのタスク(A:0.5秒 / B:1秒 / C:1.5秒で失敗)を同時に走らせます。</p>
<div class="btns">
  <button data-mode="all">Promise.all</button>
  <button data-mode="allSettled">Promise.allSettled</button>
  <button data-mode="race">Promise.race</button>
</div>
<pre id="log" class="log">ボタンを押してください</pre>`,
    css: `body { font-family: system-ui, sans-serif; padding: 16px; color: #1e293b; }
.lead { color: #475569; }
.btns { display: flex; gap: 8px; flex-wrap: wrap; margin: 12px 0; }
button {
  padding: 8px 12px; border: 0; border-radius: 8px;
  background: #4f46e5; color: #fff; cursor: pointer;
}
button:hover { background: #4338ca; }
.log {
  background: #0f172a; color: #e2e8f0; padding: 12px;
  border-radius: 8px; min-height: 120px; white-space: pre-wrap;
}`,
    js: `const log = document.getElementById("log");

// ms ミリ秒後に成功 / 失敗する Promise を作る
function task(name, ms, fail = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      fail ? reject(new Error(name + " が失敗")) : resolve(name + " 完了");
    }, ms);
  });
}

function tasks() {
  return [task("A", 500), task("B", 1000), task("C", 1500, true)];
}

async function run(mode) {
  log.textContent = mode + " を実行中...";
  const start = performance.now();
  try {
    const result = await Promise[mode](tasks());
    log.textContent = mode + " の結果:\\n" + JSON.stringify(result, (k, v) => (v instanceof Error ? v.message : v), 2);
  } catch (err) {
    log.textContent = mode + " は失敗: " + err.message;
  }
  const sec = ((performance.now() - start) / 1000).toFixed(1);
  log.textContent += "\\n\\n経過時間: " + sec + "秒";
}

document.querySelectorAll("button[data-mode]").forEach((btn) => {
  btn.addEventListener("click", () => run(btn.dataset.mode));
});`,
  },
  {
    id: "css-object-fit",
    title: "object-fit / object-position — 画像を枠にきれいに収める",
    category: "CSS",
    level: "基礎",
    date: "2026-10-21",
    summary:
      "縦横比が違う画像を固定サイズの枠に入れると、そのままでは引き伸ばされてしまいます。object-fit の5つの値と object-position で、トリミングや余白の出し方を自在に切り替える見本です。",
    description:
      "img や video は、width と height を両方指定して元の縦横比と違う枠に入れると、既定ではぐにゃっと引き伸ばされます。object-fit は、こうした「置換要素」の中身を枠の中でどうフィットさせるかを決めるプロパティです。fill(既定:枠いっぱいに引き伸ばす)、contain(縦横比を保ったまま全体が収まる最大サイズ。余白が出る)、cover(縦横比を保ったまま枠を埋める。はみ出した部分はトリミングされる)、none(元のサイズのまま)、scale-down(none と contain のうち小さくなるほう)の5つがあります。カード型UIのサムネイルのように、写真の比率がバラバラでも枠をそろえたいときは cover が定番です。さらに object-position で、トリミングするときにどこを基準に見せるか(例: 顔が上のほうにある写真なら center top)を指定できます。背景画像の background-size / background-position と似た考え方ですが、img 要素のまま使えるので alt テキストなどの意味情報を保てるのが利点です。object-fit は古くから主要ブラウザで使われている実績のあるプロパティですが、対応状況を確認したいときは MDN や Can I use で最新情報を見てください。",
    points: [
      "object-fit は img / video など置換要素の中身を枠にどう収めるかを決める。既定値は fill(引き伸ばし)",
      "cover は枠を埋めてはみ出し部分をトリミング、contain は全体を見せて余白が出る。サムネイルでは cover が定番",
      "cover でトリミングされるとき、object-position で見せたい位置(center top など)を指定できる",
    ],
    html: `<div class="wrap">
  <h2>🖼️ object-fit を比べよう</h2>
  <p class="lead">同じ画像(横長 300×150)を、同じ 140×140 の枠に入れています。</p>

  <div class="grid" id="grid">
    <figure><img class="demo" src="" alt="サンプル画像" /><figcaption>fill</figcaption></figure>
    <figure><img class="demo" src="" alt="サンプル画像" /><figcaption>contain</figcaption></figure>
    <figure><img class="demo" src="" alt="サンプル画像" /><figcaption>cover</figcaption></figure>
    <figure><img class="demo" src="" alt="サンプル画像" /><figcaption>none</figcaption></figure>
    <figure><img class="demo" src="" alt="サンプル画像" /><figcaption>scale-down</figcaption></figure>
  </div>

  <h3>cover + object-position</h3>
  <label>位置:
    <select id="pos">
      <option>center</option>
      <option>left</option>
      <option>right</option>
    </select>
  </label>
  <img class="demo big" id="posImg" src="" alt="サンプル画像" />
</div>`,
    css: `.wrap { font-family: sans-serif; padding: 16px; }
h2 { font-size: 18px; margin: 0 0 4px; }
h3 { font-size: 14px; margin: 16px 0 6px; }
.lead { font-size: 13px; color: #556; }
.grid { display: flex; flex-wrap: wrap; gap: 12px; }
figure { margin: 0; text-align: center; font-size: 12px; }
.demo {
  width: 140px;
  height: 140px;
  background: #eef2ff;
  border: 2px dashed #6366f1;
  display: block;
}
figure:nth-child(1) .demo { object-fit: fill; }
figure:nth-child(2) .demo { object-fit: contain; }
figure:nth-child(3) .demo { object-fit: cover; }
figure:nth-child(4) .demo { object-fit: none; }
figure:nth-child(5) .demo { object-fit: scale-down; }
.big { object-fit: cover; object-position: center; margin-top: 8px; }`,
    js: `// 外部画像を使わず、SVGでその場で横長画像を作る(左=赤 / 中央=緑 / 右=青)
const svg =
  '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="150">' +
  '<rect width="100" height="150" fill="#f87171"/>' +
  '<rect x="100" width="100" height="150" fill="#4ade80"/>' +
  '<rect x="200" width="100" height="150" fill="#60a5fa"/>' +
  '<text x="150" y="85" font-size="28" text-anchor="middle" fill="#fff">300x150</text>' +
  '</svg>';
const src = "data:image/svg+xml;utf8," + encodeURIComponent(svg);
document.querySelectorAll("img.demo").forEach((img) => (img.src = src));

// object-position を切り替えて、cover のトリミング位置を変える
const posImg = document.getElementById("posImg");
document.getElementById("pos").addEventListener("change", (e) => {
  posImg.style.objectPosition = e.target.value;
});`,
  },
  {
    id: "html-lazy-loading",
    title: "loading=\"lazy\" — 画面に近づくまで画像を読み込まない",
    category: "HTML",
    level: "基礎",
    date: "2026-10-22",
    summary:
      "img や iframe に loading=\"lazy\" を付けるだけで、画面外の画像の読み込みを後回しにできます。width / height とセットで使うのがコツ。",
    description:
      "ページの下のほうにある画像まで最初に全部ダウンロードすると、通信量も表示までの時間もムダになります。img 要素や iframe 要素に loading=\"lazy\" と書くと、ブラウザが「画面（ビューポート）に近づいたら読み込む」という判断を代わりにやってくれます。JavaScript のライブラリは不要です。ただしファーストビューに表示される画像（特にメインビジュアル）まで lazy にすると表示が遅れることがあるので、そこは既定値の eager（すぐ読み込む）のままにします。また、読み込み前に場所を確保するため width と height（または CSS の aspect-ratio）を必ず指定して、読み込み後にレイアウトがガタッとずれる現象を防ぎましょう。どのくらい手前から読み込みを始めるかは仕様で決まっておらず、ブラウザや通信状況で変わります。対応状況の最新情報は MDN などで確認してください。",
    points: [
      "画像は <img src=\"...\" loading=\"lazy\">、埋め込みは <iframe loading=\"lazy\"> のように属性を1つ足すだけ",
      "ファーストビューの画像は lazy にしない（既定の eager のままにして素早く表示する）",
      "width / height（または aspect-ratio）を指定して、読み込み前に場所を確保する",
      "読み込みを始める距離はブラウザ任せ。「画面に入る少し手前」で始まるのでスクロールしても待たされにくい",
    ],
    html: `<div class="bar">
  <label><input type="checkbox" id="lazy" checked> loading="lazy" を使う</label>
  <span id="status">読み込み済み: 0 / 8</span>
</div>

<p class="hint">下にスクロールすると、画像が近づいたときに読み込まれていきます。</p>

<div id="list"></div>`,
    css: `body { font-family: sans-serif; margin: 0; padding: 0 12px 24px; }

.bar {
  position: sticky;
  top: 0;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  gap: 8px;
  padding: 10px 0;
  background: #fff;
  border-bottom: 1px solid #ddd;
  font-size: 14px;
}

.hint { font-size: 13px; color: #555; }

#list img {
  display: block;
  width: 100%;
  height: auto;
  /* 読み込み前から縦横比で場所を確保（レイアウトのズレ防止） */
  aspect-ratio: 4 / 3;
  margin-bottom: 16px;
  border-radius: 8px;
  background: #eee;
}`,
    js: `const list = document.getElementById("list");
const lazy = document.getElementById("lazy");
const status = document.getElementById("status");
const COUNT = 8;
let loaded = 0;

// 番号入りのSVG画像をその場で作る（外部通信なしで動く見本にするため）
function makeImageUrl(n) {
  const hue = n * 40;
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600">' +
    '<rect width="100%" height="100%" fill="hsl(' + hue + ',70%,60%)"/>' +
    '<text x="50%" y="50%" font-size="160" font-family="sans-serif" fill="#fff" ' +
    'text-anchor="middle" dominant-baseline="middle">' + n + '</text></svg>';
  return URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
}

function render() {
  list.textContent = "";
  loaded = 0;
  status.textContent = "読み込み済み: 0 / " + COUNT;

  for (let i = 1; i <= COUNT; i++) {
    const img = document.createElement("img");
    img.width = 800;   // 元画像のサイズを伝えて場所を確保
    img.height = 600;
    img.alt = "サンプル画像 " + i;
    // loading は src より先にセットするのが確実
    img.loading = lazy.checked ? "lazy" : "eager";
    img.addEventListener("load", () => {
      loaded++;
      status.textContent = "読み込み済み: " + loaded + " / " + COUNT;
    });
    img.src = makeImageUrl(i);
    list.append(img);
  }
}

lazy.addEventListener("change", render);
render();`,
  },
  {
    id: "css-subgrid",
    title: "subgrid — 親グリッドの線を子グリッドに引き継ぐ",
    category: "CSS",
    level: "応用",
    modern: true,
    date: "2026-10-23",
    summary:
      "grid-template-rows: subgrid を使うと、カードの中身（見出し・本文・ボタン）の高さが隣のカードとぴったり揃います。",
    description:
      "CSS Grid でカードを横に並べたとき、カードごとに本文の長さが違うと、見出しの高さやボタンの位置がバラバラになりがちです。サブグリッド（subgrid）は、子要素のグリッドが親グリッドの行や列の線をそのまま共有できる仕組みです。親側で grid-template-rows: auto 1fr auto のように行を定義し、各カードに grid-row: span 3 と grid-template-rows: subgrid を指定すると、3つの行が全カードで共通になり、見出し・本文・フッターの位置が自動で揃います。通常のネストしたグリッドは親とは独立した別の格子ですが、subgrid は親の格子を「借りる」イメージです。行方向は grid-template-rows、列方向は grid-template-columns に subgrid を指定できます。親の gap は引き継がれ、子側で gap を指定すれば上書きもできます。対応ブラウザは主要ブラウザの現行版で広がっていますが、正確な対応状況は MDN や Can I use で確認してください。",
    points: [
      "親で行（または列）を定義し、子に grid-row: span N と grid-template-rows: subgrid を指定する",
      "カードの中身の高さが、隣のカードの内容に関係なく行ごとに揃う",
      "親の gap は引き継がれる。子で gap を指定すれば上書きできる",
      "行と列の両方に subgrid を指定することもできる（それぞれ別々に指定）",
    ],
    html: `<div class="controls">
  <label><input type="checkbox" id="useSubgrid" checked> subgrid を使う</label>
</div>

<div class="grid" id="grid">
  <article class="card">
    <h3>短い見出し</h3>
    <p>本文は短めです。</p>
    <a href="#" class="btn">詳しく見る</a>
  </article>
  <article class="card">
    <h3>少し長めの見出しが2行になるケース</h3>
    <p>こちらの本文は長めです。カードごとに文章の量が違っても、下のボタンの位置は揃ってほしいですよね。行の高さを親のグリッドで共有すると、それが実現できます。</p>
    <a href="#" class="btn">詳しく見る</a>
  </article>
  <article class="card">
    <h3>中くらいの見出し</h3>
    <p>ふつうの長さの本文です。ふつうの長さ。</p>
    <a href="#" class="btn">詳しく見る</a>
  </article>
</div>`,
    css: `body { font-family: sans-serif; margin: 0; padding: 16px; }

.controls { margin-bottom: 12px; font-size: 14px; }

/* 親グリッド: 3列。行は「見出し / 本文 / ボタン」の3本をカード側に借りさせる */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  grid-template-rows: auto 1fr auto; /* 見出し=内容なり、本文=余りを吸収、ボタン=内容なり */
  gap: 8px 16px;
}

.card {
  border: 1px solid #ccc;
  border-radius: 10px;
  padding: 12px;
  background: #fafafa;
}

/* subgrid ON: カードは親の行3本を共有 */
.grid.use-subgrid .card {
  display: grid;
  grid-row: span 3;
  grid-template-rows: subgrid;
  gap: 8px;
}

/* subgrid OFF: ふつうの積み重ね（ボタンの位置がバラバラになる） */
.grid:not(.use-subgrid) .card {
  display: block;
}

h3 { margin: 0; font-size: 16px; color: #1a4fa3; }
p { margin: 0; font-size: 14px; line-height: 1.6; }

.btn {
  align-self: end;
  display: inline-block;
  padding: 6px 10px;
  border-radius: 6px;
  background: #1a4fa3;
  color: #fff;
  text-decoration: none;
  font-size: 14px;
  text-align: center;
}

.grid:not(.use-subgrid) .btn { margin-top: 8px; }`,
    js: `const grid = document.getElementById("grid");
const check = document.getElementById("useSubgrid");

function update() {
  grid.classList.toggle("use-subgrid", check.checked);
}

check.addEventListener("change", update);
update();`,
  },
  {
    id: "js-nullish-coalescing",
    title: "?? と ??= — 「空っぽ」と「0・空文字」を区別する",
    category: "JS",
    level: "基礎",
    date: "2026-10-24",
    summary:
      "初期値を決めるとき || だと 0 や空文字まで置き換わってしまいます。?? なら null と undefined のときだけ置き換えられます。",
    description:
      "設定値や入力値に「未指定のときだけ初期値を使いたい」場面はよくあります。昔からの書き方である || は、左側が falsy（false・0・空文字・NaN・null・undefined など）なら右側を返すため、数量の 0 や空文字の入力まで初期値に置き換わってしまうことがあります。ES2020 で追加された Null 合体演算子（??）は、左側が null か undefined のときだけ右側を返します。0 や空文字、false は「ちゃんとした値」としてそのまま残ります。さらに ES2021 の論理代入演算子 ??= を使うと、a ??= 10 のように「a が null / undefined のときだけ代入する」と短く書けます。オプショナルチェイニング（?.）と組み合わせて user?.name ?? \"名無し\" のように使うのが定番です。なお、?? を && や || と同じ式の中で括弧なしに混ぜて書くと構文エラーになるので、括弧で順序をはっきりさせましょう。",
    points: [
      "|| は falsy 全般（0・空文字・false など）で右側に切り替わる",
      "?? は null と undefined のときだけ右側に切り替わる",
      "a ??= b は「a が null / undefined のときだけ b を代入する」短縮形",
      "?. と組み合わせて user?.name ?? \"名無し\" と書くのが定番",
      "?? と || / && を括弧なしで混ぜるとエラーになるので、括弧を付ける",
    ],
    html: `<div class="wrap">
  <p>値を選んで、<code>||</code> と <code>??</code> の結果を見比べよう（初期値は 10）</p>
  <label>
    値:
    <select id="valueSelect">
      <option value="undefined">undefined</option>
      <option value="null">null</option>
      <option value="zero">0</option>
      <option value="empty">"" (空文字)</option>
      <option value="false">false</option>
      <option value="five">5</option>
    </select>
  </label>
  <table>
    <tr><th>式</th><th>結果</th></tr>
    <tr><td><code>value || 10</code></td><td id="orResult"></td></tr>
    <tr><td><code>value ?? 10</code></td><td id="nullishResult"></td></tr>
  </table>
  <p id="note"></p>
</div>`,
    css: `body { font-family: sans-serif; margin: 0; padding: 16px; }
.wrap { max-width: 420px; }
select { font-size: 16px; padding: 4px 8px; }
table { border-collapse: collapse; margin: 12px 0; width: 100%; }
th, td { border: 1px solid #ccc; padding: 8px; text-align: left; }
th { background: #eef3fb; }
code { background: #f1f1f1; padding: 1px 4px; border-radius: 4px; }
#orResult, #nullishResult { font-weight: bold; font-size: 18px; }
#note { font-size: 14px; color: #1a4fa3; min-height: 1.5em; }`,
    js: `const values = {
  undefined: undefined,
  null: null,
  zero: 0,
  empty: "",
  false: false,
  five: 5,
};

const select = document.getElementById("valueSelect");
const orResult = document.getElementById("orResult");
const nullishResult = document.getElementById("nullishResult");
const note = document.getElementById("note");

function show(v) {
  return v === "" ? '"" (空文字)' : String(v);
}

function update() {
  const value = values[select.value];
  const a = value || 10;
  const b = value ?? 10;
  orResult.textContent = show(a);
  nullishResult.textContent = show(b);
  note.textContent =
    a !== b
      ? "|| は falsy な値を初期値に置き換えてしまいました。?? は元の値を残しています。"
      : "この値では || と ?? の結果は同じです。";
}

select.addEventListener("change", update);
update();

// 論理代入 ??= の例（コンソールで確認できます）
const config = { volume: 0, theme: null };
config.volume ??= 50;   // 0 は null/undefined ではないので変わらない
config.theme ??= "light"; // null なので "light" が入る
console.log(config);`,
  },
  {
    id: "css-smooth-scroll-target",
    title: "scroll-behavior と :target — ページ内リンクをなめらかに",
    category: "CSS",
    level: "基礎",
    date: "2026-10-25",
    summary:
      "scroll-behavior: smooth でページ内リンクの移動がなめらかに。scroll-margin-top で固定ヘッダーに隠れる問題を防ぎ、:target で移動先を強調します。",
    description:
      "ページ内リンク(href=\"#section\")は、そのままだと一瞬で目的地へジャンプします。html に scroll-behavior: smooth を指定するだけで、JavaScriptなしでなめらかなスクロールになります。ただし固定(sticky/fixed)ヘッダーがあると、移動先の見出しがヘッダーの裏に隠れがちです。そこで見出し側に scroll-margin-top を指定し、スクロール停止位置に余白を作ります。さらに :target 疑似クラスは「URLの#に一致している要素」にマッチするため、今ジャンプしてきた場所を CSS だけで強調できます。動きを苦手とする人のために、prefers-reduced-motion: reduce のときは scroll-behavior を auto に戻す配慮も合わせて覚えましょう。",
    points: [
      "scroll-behavior: smooth は html(スクロールするコンテナ)に指定する。リンクごとに書く必要はない",
      "固定ヘッダーの裏に隠れる問題は、移動先の要素に scroll-margin-top を付けて解決する",
      ":target はURLのフラグメント(#id)と一致する要素にマッチする。JSなしで「いまここ」を強調できる",
      "prefers-reduced-motion: reduce のときは scroll-behavior: auto に戻して、動きが苦手な人に配慮する",
    ],
    html: `<header class="top">
  <strong>目次</strong>
  <nav>
    <a href="#s1">1. はじめに</a>
    <a href="#s2">2. 使い方</a>
    <a href="#s3">3. まとめ</a>
  </nav>
</header>

<main>
  <section id="s1">
    <h2>1. はじめに</h2>
    <p>上のリンクをクリックすると、なめらかにスクロールします。</p>
  </section>
  <section id="s2">
    <h2>2. 使い方</h2>
    <p>見出しが固定ヘッダーに隠れず、少し余白を空けて止まります。</p>
  </section>
  <section id="s3">
    <h2>3. まとめ</h2>
    <p>移動してきたセクションは :target で色が変わります。</p>
  </section>
</main>`,
    css: `html {
  scroll-behavior: smooth; /* ページ内リンクをなめらかに */
}

/* 動きが苦手な人にはジャンプ移動に戻す */
@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
}

body {
  margin: 0;
  font-family: sans-serif;
  line-height: 1.8;
}

.top {
  position: sticky;
  top: 0;
  display: flex;
  gap: 16px;
  align-items: center;
  padding: 12px 16px;
  background: #1e293b;
  color: #fff;
}

.top a {
  color: #93c5fd;
  margin-right: 12px;
}

section {
  min-height: 80vh;
  padding: 16px;
  /* 固定ヘッダー(約48px)の分だけ余白を空けて止める */
  scroll-margin-top: 64px;
  border-bottom: 1px dashed #cbd5e1;
  transition: background 0.4s;
}

/* URLの #id と一致している要素 */
section:target {
  background: #fef9c3;
}

section:target h2 {
  color: #b45309;
}`,
    js: ``,
  },
  {
    id: "js-closure",
    title: "クロージャ — 関数が「自分の生まれた場所の変数」を覚えている仕組み",
    category: "JS",
    level: "基礎",
    date: "2026-10-26",
    summary:
      "関数は、自分が作られたときの外側の変数を覚えたまま使えます。これがクロージャ。外から触れない「private な状態」を作る定番テクニックです。",
    description:
      "クロージャとは、関数とその関数が作られた場所(レキシカルスコープ)の変数がセットになったものです。関数の中で別の関数を返すと、外側の関数がすでに終了していても、内側の関数は外側の変数にアクセスし続けられます。たとえば makeCounter() を呼ぶたびに独立した count が生まれ、返された関数を通してしか読み書きできません。グローバル変数を使わずに状態を持てるため、カウンター、設定の保持、once(1回だけ実行)、debounce などさまざまな場面で使われます。呼ぶたびに別々の変数が作られる点がポイントで、makeCounter() を2回呼べば2つのカウンターは互いに影響しません。ループ内で var を使うとクロージャが同じ変数を共有してしまう典型的な落とし穴もあるので、let を使うことで回避できる点もあわせて覚えましょう。",
    points: [
      "クロージャ = 関数 + その関数が作られた場所の変数。外側の関数が終わっても変数は生き続ける",
      "makeCounter() を呼ぶたびに独立した変数が作られるので、複数のカウンターは互いに干渉しない",
      "返された関数を通してしか変数に触れないため、外から直接書き換えられない「private な状態」になる",
      "ループ内でクロージャを作るときは var ではなく let を使う(let は反復ごとに新しい変数になる)",
    ],
    html: `<div class="wrap">
  <h2>クロージャのカウンター</h2>
  <p>A と B は別々の count を持っています。</p>
  <div class="row">
    <div class="box">
      <h3>カウンター A</h3>
      <p class="num" id="numA">0</p>
      <button id="incA">+1</button>
    </div>
    <div class="box">
      <h3>カウンター B</h3>
      <p class="num" id="numB">0</p>
      <button id="incB">+1</button>
    </div>
  </div>
  <p class="note">どちらの count もグローバル変数ではなく、関数の中に隠れています。</p>
</div>`,
    css: `.wrap {
  font-family: sans-serif;
  max-width: 420px;
  margin: 0 auto;
  padding: 16px;
}
.row {
  display: flex;
  gap: 12px;
}
.box {
  flex: 1;
  text-align: center;
  border: 1px solid #cbd5e1;
  border-radius: 12px;
  padding: 12px;
}
.box h3 {
  margin: 0 0 4px;
  font-size: 1rem;
}
.num {
  font-size: 2.2rem;
  font-weight: bold;
  margin: 4px 0 8px;
  color: #2563eb;
}
button {
  padding: 8px 20px;
  border: none;
  border-radius: 8px;
  background: #2563eb;
  color: #fff;
  font-size: 1rem;
  cursor: pointer;
}
button:hover {
  background: #1d4ed8;
}
.note {
  font-size: 0.85rem;
  color: #64748b;
}`,
    js: `// makeCounter() を呼ぶたびに、独立した count が作られる
function makeCounter() {
  let count = 0; // 外からは直接触れない

  return function () {
    count += 1;
    return count; // 外側の count を覚えている(クロージャ)
  };
}

const counterA = makeCounter();
const counterB = makeCounter();

document.getElementById("incA").addEventListener("click", () => {
  document.getElementById("numA").textContent = counterA();
});

document.getElementById("incB").addEventListener("click", () => {
  document.getElementById("numB").textContent = counterB();
});`,
  },
  {
    id: "css-accent-color",
    title: "accent-color — フォーム部品の色を1行で変える",
    category: "CSS",
    level: "基礎",
    date: "2026-10-29",
    summary:
      "チェックボックス・ラジオボタン・スライダー・progress などの標準部品の色を、accent-color の1行でサイトのブランドカラーに揃えられます。",
    description:
      "accent-color は、ブラウザ標準のフォーム部品(チェックボックス、ラジオボタン、range、progress など)の「強調色」を指定するプロパティです。以前は標準の見た目を消して appearance: none で自作するか、疑似要素で大がかりに作り直す必要がありましたが、accent-color なら標準部品の使いやすさ(キーボード操作やアクセシビリティ)を保ったまま色だけを変えられます。値には色を指定し、auto に戻すとブラウザ既定の色になります。親要素で指定すると子孫に継承されるため、:root や form に1回書くだけでサイト全体の部品を統一できます。ただし、チェックマークの色などはブラウザが背景色とのコントラストを見て自動で決めるため、細かい見た目までは制御できません。完全にデザインを作り込みたい場合は appearance: none を使った自作が必要になります。色を選ぶときは、背景とのコントラスト比が十分に取れているかも確認しましょう。",
    points: [
      "accent-color: 色; を書くだけで、チェックボックス・ラジオ・range・progress の色が変わる",
      "標準部品のままなのでキーボード操作やスクリーンリーダー対応など、アクセシビリティがそのまま保たれる",
      "親要素に指定すると継承されるので、:root や form に1回書けばサイト全体に効く",
      "チェックマークの色などはブラウザが自動調整する。細かく作り込みたいときは appearance: none で自作する",
    ],
    html: `<form class="panel">
  <h2>好きな色を選ぼう</h2>
  <label class="color-pick">
    アクセントカラー:
    <input type="color" id="picker" value="#7c3aed" />
  </label>

  <fieldset>
    <legend>好きな言語(複数可)</legend>
    <label><input type="checkbox" checked /> HTML</label>
    <label><input type="checkbox" checked /> CSS</label>
    <label><input type="checkbox" /> JavaScript</label>
  </fieldset>

  <fieldset>
    <legend>学習ペース</legend>
    <label><input type="radio" name="pace" checked /> 毎日</label>
    <label><input type="radio" name="pace" /> 週末だけ</label>
  </fieldset>

  <label class="row">
    やる気: <input type="range" min="0" max="100" value="70" />
  </label>
  <label class="row">
    進捗: <progress max="100" value="60"></progress>
  </label>
</form>`,
    css: `.panel {
  /* ここで指定した色が、中の標準部品すべてに継承される */
  accent-color: #7c3aed;
  font-family: sans-serif;
  max-width: 380px;
  margin: 0 auto;
  padding: 16px;
  border: 1px solid #cbd5e1;
  border-radius: 12px;
}
h2 {
  margin: 0 0 12px;
  font-size: 1.1rem;
}
fieldset {
  margin: 12px 0;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
}
label {
  display: inline-block;
  margin-right: 12px;
}
.row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 8px;
}
input[type="checkbox"],
input[type="radio"] {
  width: 1.1rem;
  height: 1.1rem;
}`,
    js: `const picker = document.getElementById("picker");
const panel = document.querySelector(".panel");

// 選んだ色を accent-color に反映するだけ
picker.addEventListener("input", () => {
  panel.style.accentColor = picker.value;
});`,
  },
  {
    id: "js-url-searchparams",
    title: "URL と URLSearchParams — クエリ文字列を安全に読み書きする",
    category: "JS",
    level: "基礎",
    date: "2026-10-30",
    summary:
      "URL の ?key=value 部分を文字列操作で切り刻む代わりに、URL と URLSearchParams で読み取り・追加・削除をスマートに行えます。",
    description:
      "URL の「?」以降(クエリ文字列)は、検索条件やページ番号などを受け渡すのによく使われます。これを split('&') などで自力で分解すると、日本語や記号のエンコード漏れ、同じキーが複数ある場合の扱いなどでバグの元になります。URL オブジェクトを使うと、文字列を渡すだけで protocol・hostname・pathname・searchParams などの部品に分解でき、searchParams(URLSearchParams)の get / getAll / set / append / delete / has といったメソッドで値を安全に扱えます。値の追加時には日本語や空白が自動で正しくエンコードされ、toString() や url.href で完成した URL 文字列を取り出せます。なお、get は値が無いとき null を返し、取り出した値は常に文字列である点に注意しましょう(数値として使うなら Number() で変換します)。相対パスだけを new URL() に渡すとエラーになるため、第2引数に基準となる URL を渡す必要があります。",
    points: [
      "new URL(文字列) で URL を部品(hostname / pathname / searchParams など)に分解できる",
      "searchParams.get('キー') は値が無いと null、取り出した値は常に文字列",
      "set は上書き、append は同じキーを追加、delete は削除。日本語や空白は自動でエンコードされる",
      "相対パスを渡すときは new URL('/path', 'https://example.com') のように基準 URL が必要",
    ],
    html: `<div class="box">
  <h2>URL をいじってみよう</h2>
  <p>元の URL:</p>
  <code id="original"></code>

  <div class="form">
    <input id="keyword" placeholder="検索ワード(日本語OK)" value="日本語 検索" />
    <button id="setBtn">q を set</button>
    <button id="addBtn">tag を append</button>
    <button id="delBtn">page を delete</button>
  </div>

  <p>結果の URL:</p>
  <code id="result"></code>
  <ul id="list"></ul>
</div>`,
    css: `.box {
  font-family: sans-serif;
  max-width: 480px;
  margin: 0 auto;
  padding: 16px;
  border: 1px solid #cbd5e1;
  border-radius: 12px;
}
h2 { margin: 0 0 8px; font-size: 1.1rem; }
code {
  display: block;
  padding: 8px;
  background: #f1f5f9;
  border-radius: 6px;
  word-break: break-all;
  font-size: 0.85rem;
}
.form {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 12px 0;
}
input { flex: 1 1 100%; padding: 6px; }
button {
  padding: 6px 10px;
  border: 0;
  border-radius: 6px;
  background: #4f46e5;
  color: #fff;
  cursor: pointer;
}
ul { margin: 8px 0 0; padding-left: 20px; font-size: 0.9rem; }`,
    js: `// 文字列から URL オブジェクトを作る
const url = new URL("https://example.com/search?q=html&page=2&tag=a&tag=b");

const original = document.getElementById("original");
const result = document.getElementById("result");
const list = document.getElementById("list");
const keyword = document.getElementById("keyword");

original.textContent = url.href;

// 現在の searchParams を一覧表示して、結果の URL も更新する
function render() {
  result.textContent = url.href;
  list.innerHTML = "";
  for (const [key, value] of url.searchParams) {
    const li = document.createElement("li");
    li.textContent = key + " = " + value;
    list.appendChild(li);
  }
}

document.getElementById("setBtn").addEventListener("click", () => {
  // set: 同じキーがあれば上書き。日本語は自動でエンコードされる
  url.searchParams.set("q", keyword.value);
  render();
});

document.getElementById("addBtn").addEventListener("click", () => {
  // append: 同じキーでも追加できる
  url.searchParams.append("tag", "c");
  render();
});

document.getElementById("delBtn").addEventListener("click", () => {
  url.searchParams.delete("page");
  render();
});

// 読み取りの例: 値は文字列で、無ければ null
console.log(url.hostname);                    // "example.com"
console.log(url.searchParams.get("page"));    // "2"(文字列)
console.log(url.searchParams.getAll("tag"));  // ["a", "b"]
console.log(url.searchParams.get("nothing")); // null

render();`,
  },
  {
    id: "css-cascade-layers",
    title: "@layer — カスケードレイヤーで CSS の優先順位を設計する",
    category: "CSS",
    level: "応用",
    modern: true,
    date: "2026-10-31",
    summary:
      "@layer を使うと、セレクタの強さ(詳細度)に頼らず「どのグループのCSSが勝つか」を順番で決められます。",
    description:
      "CSS が衝突したとき、通常は詳細度(セレクタの強さ)や記述順で勝敗が決まります。そのため、ライブラリのCSSを上書きするために !important やセレクタの水増しをしがちでした。@layer(カスケードレイヤー)を使うと、CSS を名前付きの層にまとめ、「@layer base, components, utilities;」のように先頭で順番を宣言できます。後ろに宣言した層ほど優先され、層の優先順位は詳細度より先に判定されるため、前の層でどれだけ強いセレクタを書いても、後ろの層の単純なセレクタが勝ちます。なお、@layer に入っていない通常のスタイルは「最も後ろの層」として扱われ、どのレイヤー内のスタイルよりも優先されます。ただし !important を付けた宣言だけは順序が逆転し、前の層ほど強くなる点に注意しましょう。@layer は2022年ごろから主要ブラウザで使えるようになった機能です(詳しい対応状況は MDN や Can I use で確認してください)。",
    points: [
      "@layer 名前1, 名前2; と先頭で宣言すると、後ろの層ほど優先される",
      "層の優先順位は詳細度より先に判定される(強いセレクタでも前の層なら負ける)",
      "@layer に入れていない通常のスタイルは、どの層よりも優先される",
      "!important だけは順序が逆転し、前の層ほど強くなる",
    ],
    html: `<div class="demo">
  <h2>@layer の優先順位</h2>
  <p class="note">ボタンを押して、スタイルの勝敗を見てみよう。</p>
  <button class="btn" id="btn">レイヤー外のスタイルを切り替え</button>
  <p>このボタンは、base 層の <code>#btn.btn</code>(詳細度が高い)と
  utilities 層の <code>.btn</code>(詳細度が低い)が衝突しています。</p>
</div>`,
    css: `/* 1. 層の順番を先に宣言(後ろほど強い) */
@layer base, components, utilities;

@layer base {
  /* 詳細度が高い(ID + クラス)けれど、前の層なので負ける */
  #btn.btn {
    background: crimson;
    color: white;
  }
}

@layer components {
  .btn {
    padding: 10px 16px;
    border: 0;
    border-radius: 8px;
    cursor: pointer;
    font-size: 1rem;
  }
}

@layer utilities {
  /* 詳細度は低いけれど、後ろの層なので勝つ → 青になる */
  .btn {
    background: royalblue;
    color: white;
  }
}

/* レイヤー外のスタイルは、どの層よりも優先される */
.btn.unlayered {
  background: seagreen;
}

.demo {
  font-family: sans-serif;
  max-width: 480px;
  margin: 0 auto;
  padding: 16px;
  border: 1px solid #cbd5e1;
  border-radius: 12px;
}
.note { color: #64748b; }
code { background: #f1f5f9; padding: 2px 4px; border-radius: 4px; }`,
    js: `const btn = document.getElementById("btn");

// クラスを付け外しして、レイヤー外のスタイルの効果を確かめる
btn.addEventListener("click", () => {
  btn.classList.toggle("unlayered");
  console.log("unlayered:", btn.classList.contains("unlayered"));
});`,
  },
  {
    id: "html-links-anchor",
    title: "リンクの基本 — <a> の href・target・rel・download を使い分ける",
    category: "HTML",
    level: "基礎",
    date: "2026-11-01",
    summary:
      "<a> タグは href の書き方ひとつで、ページ内ジャンプ・メール・電話・ファイル保存まで使い分けられます。",
    description:
      "<a>(アンカー)要素は Web の基本であるリンクを作る要素で、行き先は href 属性で指定します。href に「#id名」を書くとページ内の該当 id の要素へジャンプし、「mailto:」ならメールアプリ、「tel:」なら電話アプリを起動できます(動作は端末や設定によります)。target=\"_blank\" を付けると新しいタブで開きますが、開いた先のページから元ページを操作される恐れがあるため、rel=\"noopener\" を添えるのが定番です(最近のブラウザでは target=\"_blank\" のリンクに暗黙で効く扱いですが、明示しておくと意図が伝わります)。外部サイトに評判の保証を与えたくないときは rel=\"nofollow\" なども使われます。また download 属性を付けると、リンク先を開かずファイルとして保存するよう促せます(同一オリジンのファイルが対象です)。リンク文字は「こちら」ではなく、行き先が分かる言葉にするとスクリーンリーダーの利用者にも親切です。",
    points: [
      "href=\"#id名\" でページ内ジャンプ、mailto: / tel: でアプリ連携ができる",
      "target=\"_blank\" を使うときは rel=\"noopener\" を添えて意図を明示する",
      "download 属性はリンク先を開かず保存を促す(同一オリジンのファイルが対象)",
      "リンク文字は「こちら」ではなく、行き先が分かる言葉にする",
    ],
    html: `<nav class="toc">
  <a href="#sec-a">セクションAへ</a>
  <a href="#sec-b">セクションBへ</a>
</nav>

<ul class="links">
  <li><a href="mailto:hello@example.com">メールを送る (mailto:)</a></li>
  <li><a href="tel:+81312345678">電話をかける (tel:)</a></li>
  <li><a href="https://developer.mozilla.org/ja/" target="_blank" rel="noopener noreferrer">MDN を新しいタブで開く</a></li>
  <li><a id="dl" href="#" download="memo.txt">memo.txt を保存する (download)</a></li>
</ul>

<section id="sec-a" class="sec"><h2>セクションA</h2><p>href="#sec-a" の行き先です。</p></section>
<section id="sec-b" class="sec"><h2>セクションB</h2><p>href="#sec-b" の行き先です。</p></section>`,
    css: `body { font-family: sans-serif; line-height: 1.7; padding: 12px; }
.toc { display: flex; gap: 12px; margin-bottom: 12px; }
a { color: #0b66d0; }
a:hover { text-decoration-thickness: 2px; }
a[target="_blank"]::after { content: " ↗"; font-size: 0.8em; }
.links { padding-left: 1.2em; }
.sec { height: 160px; margin: 12px 0; padding: 8px 12px; background: #eef4ff; border-radius: 8px; }
.sec:target { background: #fff3c4; outline: 2px solid #f0a500; }`,
    js: `// download リンクに、その場で作ったテキストファイルを割り当てる
const dl = document.getElementById("dl");
const blob = new Blob(["Web Stack Lab のメモです\\n"], { type: "text/plain" });
dl.href = URL.createObjectURL(blob);

console.log("href:", dl.getAttribute("download"));`,
  },
  {
    id: "js-object-entries",
    title: "Object.entries と Object.fromEntries — オブジェクトを配列のように加工する",
    category: "JS",
    level: "基礎",
    date: "2026-11-02",
    summary:
      "Object.entries でオブジェクトを [キー, 値] の配列に変換し、map / filter で加工して Object.fromEntries で元に戻せます。",
    description:
      "オブジェクトには配列のような map や filter がありませんが、Object.entries(obj) を使うと [キー, 値] のペアの配列に変換できます(ES2017)。配列になれば map / filter / sort などの配列メソッドがそのまま使え、加工したあとは Object.fromEntries(配列)(ES2019)で再びオブジェクトに戻せます。この「entries → 加工 → fromEntries」の流れは、価格の一括変更や条件に合う項目だけの抽出などでよく使われます。for...of と分割代入を組み合わせて for (const [key, value] of Object.entries(obj)) と書くのも定番です。なお、順序は整数のようなキーが先に昇順で並び、そのあとに文字列キーが追加順で並ぶ決まりがあるため、キーの並びに頼る場合は注意しましょう。また Object.entries は自分自身の列挙可能なプロパティだけを対象にします。",
    points: [
      "Object.entries(obj) で [キー, 値] の配列に変換できる",
      "map / filter で加工したあと Object.fromEntries(配列) でオブジェクトに戻せる",
      "for (const [key, value] of Object.entries(obj)) が定番の書き方",
      "整数のようなキーは先に昇順で並ぶなど、プロパティの順序には決まりがある",
    ],
    html: `<div class="wrap">
  <h2>🛒 メニューの価格表</h2>
  <label>税込にする倍率:
    <select id="rate">
      <option value="1">そのまま (×1)</option>
      <option value="1.1" selected>10% 上乗せ (×1.1)</option>
    </select>
  </label>
  <label><input type="checkbox" id="cheapOnly"> 500円以下だけ表示</label>
  <h3>元のオブジェクト</h3>
  <pre id="before"></pre>
  <h3>加工後のオブジェクト</h3>
  <pre id="after"></pre>
</div>`,
    css: `body { font-family: sans-serif; padding: 12px; line-height: 1.6; }
.wrap { max-width: 480px; }
label { display: block; margin: 4px 0; }
pre { background: #f4f6fa; border-radius: 8px; padding: 10px; margin: 4px 0 12px; overflow: auto; }
h3 { margin: 12px 0 0; font-size: 1em; color: #555; }`,
    js: `const menu = { コーヒー: 450, 紅茶: 400, ケーキ: 620, サンド: 780 };

const rate = document.getElementById("rate");
const cheapOnly = document.getElementById("cheapOnly");
const before = document.getElementById("before");
const after = document.getElementById("after");

function render() {
  const r = Number(rate.value);

  // entries → 加工 → fromEntries
  let pairs = Object.entries(menu); // [["コーヒー", 450], ...]
  if (cheapOnly.checked) {
    pairs = pairs.filter(([name, price]) => price <= 500);
  }
  const result = Object.fromEntries(
    pairs.map(([name, price]) => [name, Math.round(price * r)])
  );

  before.textContent = JSON.stringify(menu, null, 2);
  after.textContent = JSON.stringify(result, null, 2);

  // for...of + 分割代入でも書ける
  for (const [name, price] of Object.entries(result)) {
    console.log(name + ": " + price + "円");
  }
}

rate.addEventListener("change", render);
cheapOnly.addEventListener("change", render);
render();`,
  },
  {
    id: "js-debounce-throttle",
    title: "debounce と throttle — 連続イベントの実行回数をコントロールする",
    category: "JS",
    level: "応用",
    date: "2026-11-03",
    summary:
      "入力やスクロールのように大量に発生するイベントを、debounce(落ち着くまで待つ)と throttle(一定間隔に間引く)で整理する方法です。",
    description:
      "input・scroll・resize・mousemove などのイベントは、1秒間に何十回も発生します。そのたびに重い処理(検索APIの呼び出しやレイアウト計算)を走らせると、画面がカクついたり通信が無駄に増えたりします。そこで使うのが debounce と throttle です。debounce は「最後のイベントから一定時間が経つまで実行を待つ」仕組みで、検索ボックスの入力補完のように「入力が落ち着いたら1回だけ実行したい」場面に向きます。throttle は「一定時間に最大1回だけ実行する」仕組みで、スクロール位置の追跡のように「動いている間も定期的に実行したい」場面に向きます。どちらも setTimeout と clearTimeout、そしてクロージャ(タイマーIDや前回実行時刻を関数の外に覚えておく仕組み)で実装できます。標準APIには含まれないため、自分で書くかライブラリ(Lodash の debounce / throttle など)を使います。",
    points: [
      "debounce は最後のイベントから一定時間が経ってから1回だけ実行する(検索ボックス向き)",
      "throttle は一定時間に最大1回だけ実行する(スクロール・マウス移動向き)",
      "どちらも setTimeout / clearTimeout とクロージャで実装できる",
      "待ち時間(ミリ秒)は短すぎると効果が薄く、長すぎると反応が鈍くなる",
    ],
    html: `<div class="wrap">
  <h2>⏱ debounce と throttle</h2>
  <label>ここに素早く入力してみよう
    <input id="box" type="text" placeholder="たくさん打ってみる">
  </label>
  <div class="grid">
    <div class="cell"><b>通常</b><span id="raw">0</span> 回</div>
    <div class="cell"><b>debounce (500ms)</b><span id="deb">0</span> 回</div>
    <div class="cell"><b>throttle (500ms)</b><span id="thr">0</span> 回</div>
  </div>
  <button id="reset" type="button">カウンターをリセット</button>
</div>`,
    css: `body { font-family: sans-serif; padding: 12px; line-height: 1.6; }
.wrap { max-width: 480px; }
input { display: block; width: 100%; box-sizing: border-box; padding: 8px; margin-top: 4px; font-size: 1em; }
.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 12px 0; }
.cell { background: #f4f6fa; border-radius: 8px; padding: 10px; text-align: center; }
.cell b { display: block; font-size: 0.8em; color: #555; }
.cell span { font-size: 1.6em; font-weight: bold; }
button { padding: 6px 12px; }`,
    js: `const box = document.getElementById("box");
const rawEl = document.getElementById("raw");
const debEl = document.getElementById("deb");
const thrEl = document.getElementById("thr");

// debounce: 最後の呼び出しから wait ミリ秒たったら1回だけ実行
function debounce(fn, wait) {
  let timerId; // クロージャでタイマーIDを覚えておく
  return function (...args) {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn.apply(this, args), wait);
  };
}

// throttle: wait ミリ秒に最大1回だけ実行
function throttle(fn, wait) {
  let last = 0; // 前回実行した時刻
  return function (...args) {
    const now = Date.now();
    if (now - last >= wait) {
      last = now;
      fn.apply(this, args);
    }
  };
}

let raw = 0, deb = 0, thr = 0;

box.addEventListener("input", () => {
  rawEl.textContent = ++raw;
});
box.addEventListener("input", debounce(() => {
  debEl.textContent = ++deb;
  console.log("debounce 実行:", box.value);
}, 500));
box.addEventListener("input", throttle(() => {
  thrEl.textContent = ++thr;
}, 500));

document.getElementById("reset").addEventListener("click", () => {
  raw = deb = thr = 0;
  rawEl.textContent = debEl.textContent = thrEl.textContent = 0;
});`,
  },
  {
    id: "css-line-clamp",
    title: "line-clamp — 長い文章を数行で省略して「…」を付ける",
    category: "CSS",
    level: "基礎",
    date: "2026-11-04",
    summary:
      "-webkit-line-clamp を使うと、カード内の説明文などを指定した行数で切り詰めて末尾に「…」を表示できます。",
    description:
      "1行だけの省略なら text-overflow: ellipsis で足りますが、複数行を省略したいときは line-clamp を使います。定番の書き方は display: -webkit-box、-webkit-box-orient: vertical、-webkit-line-clamp: 行数、overflow: hidden の4点セットです。接頭辞(-webkit-)付きですが、主要なブラウザで広く使われてきた書き方です。標準仕様の line-clamp プロパティも策定されているため、将来使う場合は MDN などで対応状況を確認してから使いましょう。注意点は、省略されるのは見た目だけで、HTML 上のテキストは全部残っていることです。そのため、全文を読ませたい場合は「続きを読む」ボタンで切り詰めを解除する、title 属性や詳細ページへのリンクを用意する、といった工夫が必要です。また、行数で切るので、フォントサイズや画面幅によって切れる位置が変わります。",
    points: [
      "複数行の省略は display: -webkit-box + -webkit-box-orient: vertical + -webkit-line-clamp + overflow: hidden の4点セット",
      "省略は見た目だけで、DOM のテキストは全部残っている(スクリーンリーダーは全文を読める場合がある)",
      "「続きを読む」はクラスの付け外しで -webkit-line-clamp を解除すれば実装できる",
      "1行だけなら white-space: nowrap と text-overflow: ellipsis で十分",
    ],
    html: `<div class="wrap">
  <h2>📰 ニュースカード</h2>
  <label>表示する行数:
    <select id="lines">
      <option value="2">2行</option>
      <option value="3" selected>3行</option>
      <option value="4">4行</option>
    </select>
  </label>
  <article class="card">
    <h3>CSS で文章を上手に省略する</h3>
    <p id="text" class="clamp">
      カードの説明文は長さがバラバラになりがちです。文章の長さに合わせてカードの高さが変わると、一覧がガタガタになって見づらくなります。そこで line-clamp を使い、あらかじめ決めた行数で文章を切り詰めると、どのカードも同じ高さにそろえられます。省略された部分は見た目から消えるだけで、HTML にはちゃんと残っています。
    </p>
    <button id="toggle" type="button">続きを読む</button>
  </article>
</div>`,
    css: `body { font-family: sans-serif; padding: 12px; line-height: 1.6; }
.wrap { max-width: 420px; }
label { display: block; margin-bottom: 8px; }
.card { border: 1px solid #d0d7e2; border-radius: 12px; padding: 14px 16px; background: #fff; }
.card h3 { margin: 0 0 6px; }
.card p { margin: 0 0 10px; }
button { cursor: pointer; padding: 6px 12px; border-radius: 8px; border: 1px solid #8aa; background: #f4f6fa; }

/* 複数行の省略 4点セット */
.clamp {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: var(--lines, 3);
  overflow: hidden;
}
/* 解除すると全文表示 */
.clamp.open {
  display: block;
  -webkit-line-clamp: unset;
  overflow: visible;
}`,
    js: `const text = document.getElementById("text");
const toggle = document.getElementById("toggle");
const lines = document.getElementById("lines");

// 行数は CSS 変数で切り替える
lines.addEventListener("change", () => {
  text.style.setProperty("--lines", lines.value);
  console.log("行数:", lines.value);
});

// 「続きを読む」で省略を解除
toggle.addEventListener("click", () => {
  const open = text.classList.toggle("open");
  toggle.textContent = open ? "閉じる" : "続きを読む";
  lines.disabled = open;
  console.log("全文表示:", open);
});`,
  },
  {
    id: "js-try-catch-error",
    title: "try...catch — エラーが起きてもアプリを止めない",
    category: "JS",
    level: "基礎",
    date: "2026-11-05",
    summary:
      "try...catch...finally でエラーを受け止め、画面にやさしいメッセージを出す書き方を体験します。",
    description:
      "JavaScript は実行中にエラー(例外)が起きると、その場で処理が止まってしまいます。try { ... } catch (error) { ... } を使うと、try の中で起きたエラーを catch で受け止め、アプリ全体を止めずに代わりの処理(メッセージ表示など)ができます。finally { ... } は成功しても失敗しても最後に必ず実行されるので、「読み込み中…」表示を消す後始末に便利です。自分でエラーを起こしたいときは throw new Error(\"メッセージ\") を使い、catch 側では error.name(種類)と error.message(内容)を取り出せます。JSON.parse に不正な文字列を渡すと SyntaxError が発生するため、入力チェックの練習題材としてよく使われます。なお、catch は「想定外を握りつぶす場所」ではなく、原因が分かるようにメッセージやログを残すのが基本です。",
    points: [
      "try の中でエラーが起きると、残りをスキップして catch に処理が移る",
      "catch (error) では error.name と error.message で原因を確認できる",
      "finally は成功・失敗どちらでも最後に必ず実行される(後始末向き)",
      "throw new Error(\"...\") で自分からエラーを発生させられる",
    ],
    html: `<div class="wrap">
  <h2>🧯 JSON チェッカー</h2>
  <p>JSON を入力して「チェック」を押してみましょう。</p>
  <textarea id="input" rows="4">{ "name": "Hikaru", "age": 20 }</textarea>
  <button id="check">チェック</button>
  <p id="status" class="status">待機中</p>
  <pre id="result"></pre>
</div>`,
    css: `body { font-family: sans-serif; padding: 12px; line-height: 1.6; }
.wrap { max-width: 480px; }
textarea { width: 100%; box-sizing: border-box; font-family: monospace; padding: 8px; }
button { margin-top: 6px; padding: 6px 16px; cursor: pointer; }
.status { font-weight: bold; }
.status.ok { color: #1a7f37; }
.status.ng { color: #c62828; }
pre { background: #f4f6fa; border-radius: 8px; padding: 10px; min-height: 2em; white-space: pre-wrap; }`,
    js: `const input = document.getElementById("input");
const status = document.getElementById("status");
const result = document.getElementById("result");

function check() {
  status.className = "status";
  status.textContent = "チェック中…";
  try {
    if (input.value.trim() === "") {
      throw new Error("空っぽです。JSON を入力してください");
    }
    const data = JSON.parse(input.value); // 不正だと SyntaxError
    status.textContent = "✅ 正しい JSON です";
    status.classList.add("ok");
    result.textContent = "キー: " + Object.keys(data).join(", ");
  } catch (error) {
    status.textContent = "❌ エラー (" + error.name + ")";
    status.classList.add("ng");
    result.textContent = error.message;
  } finally {
    console.log("チェック完了 (成功でも失敗でも実行されます)");
  }
}

document.getElementById("check").addEventListener("click", check);
check();`,
  },
  {
    id: "css-clip-path",
    title: "clip-path — 要素を好きな形に切り抜く",
    category: "CSS",
    level: "応用",
    date: "2026-11-06",
    summary:
      "clip-path の circle() や polygon() で、画像やボックスを円・三角形・矢印などの形に切り抜く方法を体験します。",
    description:
      "clip-path は、要素の表示領域を指定した形で切り抜くプロパティです。circle() / ellipse() / inset() / polygon() といった基本図形が使え、polygon() では頂点を「x座標 y座標」のペアで並べるだけで三角形や矢印、吹き出しのような多角形が作れます。切り抜かれた外側の部分は表示されないだけでなく、クリックなどのポインター操作の対象からも外れます。また、border や box-shadow も切り抜きの対象になるため、枠線や影を付けたい場合は親要素に filter: drop-shadow() を使うのが定番です。値は transition で補間できますが、頂点の数と種類が同じ図形どうしでなければなめらかに変化しません。画像を使わずにCSSだけで形を作れるため、アイコンの背景やセクションの区切りなどに便利です。",
    points: [
      "circle() / inset() / polygon() などの基本図形で切り抜ける",
      "polygon() は頂点を「x座標 y座標」のペアで並べて多角形を作る",
      "切り抜かれた外側は表示もクリックも対象外になる",
      "影をつけたいときは親要素に filter: drop-shadow() を使う",
      "頂点の数が同じ polygon どうしなら transition でなめらかに変形できる",
    ],
    html: `<div class="wrap">
  <h2>✂️ clip-path で切り抜こう</h2>
  <div class="row">
    <div class="shape circle">circle</div>
    <div class="shape triangle">polygon</div>
    <div class="shape arrow">arrow</div>
  </div>
  <h3>ホバーで形が変わる</h3>
  <div class="morph">マウスを乗せてね</div>
</div>`,
    css: `body { font-family: sans-serif; padding: 12px; line-height: 1.6; }
.row { display: flex; gap: 16px; flex-wrap: wrap; }
.shape {
  width: 110px;
  height: 110px;
  display: grid;
  place-items: center;
  color: #fff;
  font-weight: bold;
  background: linear-gradient(135deg, #4f8cff, #8a5cff);
}
.circle { clip-path: circle(50%); }
.triangle { clip-path: polygon(50% 0, 100% 100%, 0 100%); }
.arrow { clip-path: polygon(0 25%, 60% 25%, 60% 0, 100% 50%, 60% 100%, 60% 75%, 0 75%); }

/* 頂点の数をそろえると transition でなめらかに変形する */
.morph {
  width: 220px;
  padding: 36px 0;
  text-align: center;
  color: #fff;
  font-weight: bold;
  background: linear-gradient(135deg, #ff7a59, #ffb84d);
  clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
  transition: clip-path 0.5s ease;
}
.morph:hover {
  clip-path: polygon(15% 0, 85% 0, 100% 50%, 85% 100%, 15% 100%, 0 50%);
}`,
    js: ``,
  },
  {
    id: "html-list-basics",
    title: "リスト — ul / ol / li で項目を正しく並べる",
    category: "HTML",
    level: "基礎",
    date: "2026-11-07",
    summary:
      "順序なしリスト <ul> と順序付きリスト <ol> の使い分け、ol の start / reversed / type 属性、入れ子リストを触って確かめます。",
    description:
      "リストは「同じ種類の項目の集まり」を表すHTMLの基本要素です。順序に意味がないものは <ul>(unordered list)、手順やランキングのように順番に意味があるものは <ol>(ordered list) を使い、各項目は <li> で囲みます。見た目の整形だけが目的なら CSS の list-style を使い、HTMLでは「意味」に合った要素を選ぶのがポイントです。<ol> には start(開始番号)・reversed(降順)・type(番号の種類:1 / a / A / i / I)といった属性があり、個々の <li> には value 属性で番号を指定することもできます。また <ul> や <ol> の中に <li> を置き、その中にさらにリストを入れる「入れ子」もよく使われます。この場合、子のリストは <ul> / <ol> の直下ではなく <li> の中に書く点に注意しましょう。",
    points: [
      "順番に意味がなければ <ul>、手順や順位など順序に意味があれば <ol> を使う",
      "<ul> / <ol> の直接の子は <li> だけにする(ほかの要素を直下に置かない)",
      "<ol> の start / reversed / type 属性で番号の開始値・降順・種類を変えられる",
      "入れ子にするときは、子のリストを <li> の中に書く",
      "見た目だけ変えたいときは CSS の list-style を使う",
    ],
    html: `<div class="wrap">
  <h2>📋 リストの基本</h2>

  <h3>&lt;ul&gt; 順序なし</h3>
  <ul>
    <li>HTML</li>
    <li>CSS</li>
    <li>JavaScript</li>
  </ul>

  <h3>&lt;ol&gt; 順序あり</h3>
  <ol id="demo-ol">
    <li>材料を用意する</li>
    <li>お湯を沸かす</li>
    <li>3分待つ</li>
  </ol>

  <div class="controls">
    <label>start:
      <input id="start" type="number" value="1" min="0" style="width:4em">
    </label>
    <label>type:
      <select id="type">
        <option value="1">1 (数字)</option>
        <option value="a">a (小文字)</option>
        <option value="A">A (大文字)</option>
        <option value="i">i (ローマ小)</option>
        <option value="I">I (ローマ大)</option>
      </select>
    </label>
    <label><input id="rev" type="checkbox"> reversed</label>
  </div>

  <h3>入れ子のリスト</h3>
  <ul>
    <li>フロントエンド
      <ul>
        <li>HTML</li>
        <li>CSS</li>
      </ul>
    </li>
    <li>バックエンド</li>
  </ul>
</div>`,
    css: `body { font-family: sans-serif; padding: 12px; line-height: 1.7; }
h3 { margin: 16px 0 4px; font-size: 1rem; color: #4f6bff; }
.controls {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
  align-items: center;
  padding: 8px 12px;
  background: #f1f4ff;
  border-radius: 8px;
  margin: 8px 0;
}
li::marker { color: #ff7a59; font-weight: bold; }`,
    js: `const ol = document.getElementById("demo-ol");
const start = document.getElementById("start");
const type = document.getElementById("type");
const rev = document.getElementById("rev");

function update() {
  ol.start = Number(start.value);
  ol.type = type.value;
  ol.reversed = rev.checked;
}

[start, type, rev].forEach((el) => el.addEventListener("input", update));
update();`,
  },
  {
    id: "css-grid-template-areas",
    title: "grid-template-areas — 名前でページレイアウトを組む",
    category: "CSS",
    level: "基礎",
    date: "2026-11-08",
    summary:
      "grid-template-areas と grid-area を使い、header / sidebar / main / footer を「絵を描くように」配置します。メディアクエリ無しで並び替えも体験できます。",
    description:
      "CSS Grid の grid-template-areas は、グリッドの各マスに名前を付けて、文字列で「間取り図」を書くようにレイアウトを定義できるプロパティです。親要素に grid-template-areas で領域名を並べ、子要素には grid-area: 領域名 を指定するだけで配置が決まります。同じ名前を横・縦に連続して書くと、その領域が複数のマスにまたがります。ドット( . )を書くと空きマスになります。ただし領域は必ず長方形になる必要があり、L字型などは作れません。また、各行の列数をそろえる必要があります。レスポンシブ対応では、メディアクエリの中で grid-template-areas を書き換えるだけで、HTMLを変えずに並び順を入れ替えられるのが大きな利点です。",
    points: [
      "親に grid-template-areas、子に grid-area: 名前 を指定すると配置が決まる",
      "同じ名前を連続して書くとその領域が複数マスにまたがる(領域は長方形のみ)",
      "ドット( . )は空きマス。各行の列数は必ずそろえる",
      "メディアクエリで areas を書き換えるだけで、HTMLを変えずにレイアウトを入れ替えられる",
    ],
    html: `<div class="page" id="page">
  <header>header</header>
  <nav>sidebar</nav>
  <main>main</main>
  <footer>footer</footer>
</div>

<div class="ctrl">
  <button data-layout="a">レイアウトA(左サイドバー)</button>
  <button data-layout="b">レイアウトB(右サイドバー)</button>
  <button data-layout="c">レイアウトC(1カラム)</button>
</div>`,
    css: `.page {
  display: grid;
  gap: 8px;
  min-height: 260px;
  grid-template-columns: 120px 1fr;
  grid-template-rows: 50px 1fr 40px;
  grid-template-areas:
    "head head"
    "side main"
    "foot foot";
}
.page.b {
  grid-template-columns: 1fr 120px;
  grid-template-areas:
    "head head"
    "main side"
    "foot foot";
}
.page.c {
  grid-template-columns: 1fr;
  grid-template-areas:
    "head"
    "main"
    "side"
    "foot";
}
header { grid-area: head; background: #ffb4a2; }
nav    { grid-area: side; background: #a8dadc; }
main   { grid-area: main; background: #ffe8a3; }
footer { grid-area: foot; background: #cdb4db; }
.page > * {
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  font-weight: bold;
  color: #333;
}
.ctrl { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 12px; }
.ctrl button {
  padding: 6px 12px;
  border: 1px solid #ccc;
  border-radius: 6px;
  background: #fff;
  cursor: pointer;
}`,
    js: `const page = document.getElementById("page");
document.querySelectorAll("[data-layout]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const v = btn.dataset.layout;
    page.className = "page" + (v === "a" ? "" : " " + v);
  });
});`,
  },
  {
    id: "js-date-basics",
    title: "Date オブジェクト — 日付の作成・取得・日数計算",
    category: "JS",
    level: "基礎",
    date: "2026-11-09",
    summary:
      "new Date() で日付を作り、年月日・曜日を取り出し、2つの日付の差(日数)を計算します。月が0始まりな点も体験で確認します。",
    description:
      "JavaScript の Date オブジェクトは、日付と時刻を扱う標準の仕組みです。new Date() で現在時刻、new Date(2026, 10, 9) のように年・月・日を渡して任意の日付を作れます。ここで最大の落とし穴が「月は0始まり」で、0が1月、11が12月を表します。getFullYear() / getMonth() / getDate() / getDay() で年・月・日・曜日(0が日曜)を取り出せます。2つの Date は引き算すると差がミリ秒の数値で返るため、1日のミリ秒数(1000×60×60×24)で割れば日数の差が計算できます。ただし夏時間のある地域では1日が24時間とは限らない点に注意が必要です。表示には toLocaleDateString('ja-JP', {...}) を使うと、書式を自分で組み立てずに日本語の日付表記にできます。",
    points: [
      "new Date(年, 月, 日) の月は 0 始まり(0 = 1月、11 = 12月)",
      "getDay() は曜日を 0(日曜)〜6(土曜)で返す",
      "Date どうしを引き算するとミリ秒の差になるので、日数にするには 86400000 で割る",
      "存在しない日付(例: 2月30日)を渡すと、自動で翌月に繰り越される",
      "表示の整形は toLocaleDateString('ja-JP', オプション) が手軽",
    ],
    html: `<div class="wrap">
  <h2>📅 Date を触ってみよう</h2>
  <label>日付を選ぶ:
    <input type="date" id="pick" value="2026-12-25">
  </label>
  <ul id="out"></ul>
  <p class="note">※ 「月(getMonth)」は 0 始まりなので、表示では +1 しています。</p>
</div>`,
    css: `.wrap { font-family: sans-serif; max-width: 420px; margin: 1rem auto; padding: 1rem; border: 1px solid #ccd; border-radius: 12px; }
h2 { margin-top: 0; }
input { font-size: 1rem; padding: 4px 8px; }
ul { line-height: 1.9; padding-left: 1.2rem; }
li b { color: #3b5bdb; }
.note { font-size: 0.85rem; color: #666; }`,
    js: `const pick = document.getElementById("pick");
const out = document.getElementById("out");
const weekNames = ["日", "月", "火", "水", "木", "金", "土"];

function render() {
  if (!pick.value) { out.innerHTML = "<li>日付を選んでください</li>"; return; }
  // "YYYY-MM-DD" を分解して、ローカル時刻の Date を作る(月は -1 して 0 始まりに)
  const [y, m, d] = pick.value.split("-").map(Number);
  const target = new Date(y, m - 1, d);

  // 今日の 0 時と比べる(時刻のズレで日数がずれないように)
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  // Date 同士の引き算はミリ秒。1日 = 1000 * 60 * 60 * 24 ミリ秒
  const diff = Math.round((target - today) / 86400000);
  const label = diff === 0 ? "今日です" : diff > 0 ? "あと " + diff + " 日" : Math.abs(diff) + " 日前";

  out.innerHTML =
    "<li>年: <b>" + target.getFullYear() + "</b></li>" +
    "<li>月: <b>" + (target.getMonth() + 1) + "</b>(getMonth は " + target.getMonth() + ")</li>" +
    "<li>日: <b>" + target.getDate() + "</b></li>" +
    "<li>曜日: <b>" + weekNames[target.getDay()] + "</b>(getDay は " + target.getDay() + ")</li>" +
    "<li>今日から: <b>" + label + "</b></li>" +
    "<li>整形: <b>" + target.toLocaleDateString("ja-JP", { year: "numeric", month: "long", day: "numeric", weekday: "long" }) + "</b></li>";
}

pick.addEventListener("input", render);
render();`,
  },
  {
    id: "css-overflow",
    title: "overflow — はみ出した中身をどう扱うか決める",
    category: "CSS",
    level: "基礎",
    date: "2026-11-10",
    summary:
      "高さを決めた箱に中身が入りきらないとき、overflow の値(visible / hidden / scroll / auto / clip)で見た目がどう変わるかを切り替えて確かめます。",
    description:
      "overflow は、箱(ボックス)の中身が箱のサイズに収まらず「はみ出した」ときの扱いを決めるプロパティです。初期値の visible ははみ出した部分をそのまま外側に表示します。hidden ははみ出した部分を切り取って見えなくし、scroll は常にスクロールバーを出してスクロールできるようにします。auto は「はみ出したときだけ」スクロールバーを出すので、実務ではいちばんよく使われます。clip は hidden と似ていますが、プログラムからのスクロールも含めて一切スクロールさせない点が違います。縦横を別々に指定したいときは overflow-x / overflow-y を使います。なお、overflow を hidden・scroll・auto にすると、その要素はスクロールの基準になる箱(スクロールコンテナ)になります(はみ出しているかどうかに関係なく。clip はスクロールコンテナを作りません)。また、高さを固定していない箱は中身に合わせて縦に伸びるため、縦のはみ出しは起きません(長い URL や大きな画像で、横にはみ出すことはあります)。overflow が効くのは、height や max-height などでサイズに上限があるときだと覚えておきましょう。",
    points: [
      "overflow が効くのは、height / max-height などで箱の大きさに上限があるとき",
      "visible(初期値)は外にはみ出して表示、hidden は切り取り、scroll は常にバーを表示",
      "auto は「はみ出したときだけ」スクロールバーを出すので、ほとんどの場面でこれが無難",
      "clip は hidden と似ているが、スクロールを一切許さない",
      "縦横を別々に指定するなら overflow-x / overflow-y",
    ],
    html: `<div class="wrap">
  <h2>📦 overflow を切り替えてみよう</h2>
  <div class="ctrl" id="ctrl">
    <button data-v="visible" class="on">visible</button>
    <button data-v="hidden">hidden</button>
    <button data-v="scroll">scroll</button>
    <button data-v="auto">auto</button>
    <button data-v="clip">clip</button>
  </div>
  <p>現在の指定: <code id="now">overflow: visible;</code></p>
  <div class="box" id="box">
    <p>この箱は高さが 110px に固定されています。中身がこの高さより長いと「はみ出し」が起きます。overflow の値によって、はみ出した部分が見えたり、切られたり、スクロールできたりします。</p>
    <p>2つ目の段落です。はみ出しているのはどのあたりからでしょうか?</p>
    <p>3つ目の段落です。さらに下に続きます。</p>
  </div>
  <p class="after">▲ この文は箱のすぐ下にある文です。visible のとき、はみ出した文字がこの文に重なります。</p>
</div>`,
    css: `.wrap { font-family: sans-serif; max-width: 440px; margin: 1rem auto; padding: 1rem; border: 1px solid #ccd; border-radius: 12px; }
h2 { margin-top: 0; }
.ctrl { display: flex; flex-wrap: wrap; gap: 6px; }
.ctrl button { padding: 6px 12px; border: 1px solid #99a; border-radius: 999px; background: #fff; cursor: pointer; }
.ctrl button.on { background: #3b5bdb; color: #fff; border-color: #3b5bdb; }
code { background: #eef; padding: 2px 6px; border-radius: 4px; }
.box {
  height: 110px;
  width: 100%;
  box-sizing: border-box;
  padding: 8px 12px;
  border: 2px dashed #3b5bdb;
  background: #f4f6ff;
  overflow: visible;
}
.box p { margin: 0 0 8px; line-height: 1.6; }
.after { margin-top: 8px; color: #555; font-size: 0.9rem; }`,
    js: `const box = document.getElementById("box");
const now = document.getElementById("now");
const ctrl = document.getElementById("ctrl");

ctrl.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  // 押したボタンの値を overflow にそのまま設定する
  box.style.overflow = btn.dataset.v;
  now.textContent = "overflow: " + btn.dataset.v + ";";
  ctrl.querySelectorAll("button").forEach((b) => b.classList.toggle("on", b === btn));
});`,
  },
  {
    id: "html-data-attributes",
    title: "data-* 属性 — HTMLに独自の情報を持たせて CSS と JS から読む",
    category: "HTML",
    level: "応用",
    date: "2026-11-11",
    summary:
      "data-price や data-category のように、自分で名前を決められる data-* 属性を商品リストに付け、JS の dataset と CSS の属性セレクタ・attr() から読み取って絞り込みや表示に使います。",
    description:
      "data-* 属性(カスタムデータ属性)は、HTML の要素に「自分で決めた名前の情報」を持たせるための仕組みです。data- のあとに好きな名前を続けて、data-price=\"120\" のように書きます。名前には大文字を使えないので、単語の区切りはハイフンにします。JavaScript からは要素の dataset プロパティで読み書きでき、このとき data-item-id は dataset.itemId のように、ハイフン区切りがキャメルケースに変換されます。値はすべて文字列として取り出されるので、計算に使うときは Number() などで数値に変換します。CSS からは [data-stock=\"0\"] のような属性セレクタで見た目を切り替えたり、content: attr(data-price) で値を疑似要素に表示したりできます。「状態は data-* 属性に書き、見た目は CSS の属性セレクタに任せる」という分担にすると、JS は属性を書き換えるだけで済みます。注意点として、data-* はページを見る人なら誰でも開発者ツールで読めるので、秘密にしたい情報は置けません。また、支援技術(スクリーンリーダーなど)が読み上げるとは限らないため、ユーザーに必ず伝えたい内容は data-* だけに入れず、ふつうのテキストとしても書いておきましょう。すでに専用の要素や属性があるもの(日時なら time 要素の datetime 属性など)は、そちらを使うのが基本です。",
    points: [
      "data- のあとに自分で決めた名前を付けられる。名前は小文字とハイフンで書く",
      "JS では dataset で読み書きする。data-item-id は dataset.itemId(キャメルケース)になる",
      "dataset の値はすべて文字列。計算するときは Number() で数値に変換する",
      "CSS では [data-stock=\"0\"] のような属性セレクタと、content: attr(data-price) で利用できる",
      "誰でも読める場所なので秘密の情報は置かない。必ず伝えたい内容はテキストでも書く",
    ],
    html: `<div class="wrap">
  <h2>🏷️ data-* 属性で情報を持たせる</h2>

  <!-- ボタンにも data-filter で「絞り込む分類」を持たせる -->
  <div class="filters" id="filters">
    <button data-filter="all" class="on">すべて</button>
    <button data-filter="fruit">くだもの</button>
    <button data-filter="veggie">やさい</button>
  </div>

  <!-- 商品ごとに ID・分類・価格・在庫を data-* で持たせる -->
  <ul class="items" id="items">
    <li data-item-id="a01" data-category="fruit" data-price="120" data-stock="5">🍎 りんご</li>
    <li data-item-id="a02" data-category="fruit" data-price="98" data-stock="0">🍌 バナナ</li>
    <li data-item-id="b01" data-category="veggie" data-price="150" data-stock="3">🥕 にんじん</li>
    <li data-item-id="b02" data-category="veggie" data-price="210" data-stock="0">🥦 ブロッコリー</li>
    <li data-item-id="a03" data-category="fruit" data-price="380" data-stock="2">🍇 ぶどう</li>
  </ul>

  <p class="out" id="out">商品をクリックすると、data-* の中身を表示します。</p>
  <p class="sum">選んだ商品の合計: <strong id="total">0</strong> 円</p>
</div>`,
    css: `.wrap { font-family: sans-serif; max-width: 440px; margin: 1rem auto; padding: 1rem; border: 1px solid #ccd; border-radius: 12px; }
h2 { margin-top: 0; font-size: 1.2rem; }
.filters { display: flex; gap: 6px; }
.filters button { padding: 6px 12px; border: 1px solid #99a; border-radius: 999px; background: #fff; cursor: pointer; }
.filters button.on { background: #2f9e44; color: #fff; border-color: #2f9e44; }
.items { list-style: none; padding: 0; margin: 12px 0; display: grid; gap: 6px; }
.items li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  border: 2px solid #dde;
  border-radius: 8px;
  cursor: pointer;
}
.items li.hide { display: none; }

/* attr() で data-price の値をそのまま表示する */
.items li::after { content: attr(data-price) "円"; color: #555; font-size: 0.9rem; }

/* 属性セレクタ: 在庫が 0 の商品だけ見た目を変える */
.items li[data-stock="0"] { background: #f1f3f5; color: #868e96; cursor: not-allowed; }
.items li[data-stock="0"]::after { content: "売り切れ"; color: #e03131; }

/* JS が data-selected="true" を付けた商品だけ強調する */
.items li[data-selected="true"] { border-color: #2f9e44; background: #ebfbee; }

.out { min-height: 3em; padding: 8px 12px; background: #f8f9fa; border-radius: 8px; font-size: 0.9rem; line-height: 1.6; }
.sum { margin-bottom: 0; }`,
    js: `const filters = document.getElementById("filters");
const items = document.getElementById("items");
const out = document.getElementById("out");
const total = document.getElementById("total");

// 分類ボタン: data-filter の値と、商品の data-category を比べて絞り込む
filters.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  const filter = btn.dataset.filter;
  items.querySelectorAll("li").forEach((li) => {
    const show = filter === "all" || li.dataset.category === filter;
    li.classList.toggle("hide", !show);
  });
  filters.querySelectorAll("button").forEach((b) => b.classList.toggle("on", b === btn));
});

// 商品クリック: dataset から情報を読み取り、選択状態を data-selected に書き込む
items.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (!li) return;

  // data-item-id は dataset.itemId(キャメルケース)で読める
  const { itemId, category, price, stock } = li.dataset;

  if (stock === "0") {
    out.textContent = "ID: " + itemId + " は売り切れです(data-stock が \\"0\\")。";
    return;
  }

  // dataset に代入すると、HTML の data-selected 属性が書き換わる
  if (li.dataset.selected === "true") {
    delete li.dataset.selected; // delete で属性ごと取り除ける
  } else {
    li.dataset.selected = "true";
  }

  out.textContent =
    "ID: " + itemId + " / 分類: " + category + " / 価格: " + price + "円 / 在庫: " + stock +
    "個(price の型は " + typeof price + ")";

  // 値は文字列なので、Number() で数値に変換してから合計する
  let sum = 0;
  items.querySelectorAll('li[data-selected="true"]').forEach((el) => {
    sum += Number(el.dataset.price);
  });
  total.textContent = sum;
});`,
  },
  {
    id: "js-object-groupby",
    title: "Object.groupBy / Map.groupBy — 配列を条件ごとにグループ分けする",
    category: "JS",
    level: "応用",
    modern: true,
    date: "2026-11-13",
    summary:
      "商品リストを「分類」「価格帯」「在庫」などの条件でグループ分けします。reduce で自作していた定番処理が、Object.groupBy なら1行で書けます。",
    description:
      "Object.groupBy(配列, 関数) は、配列の要素を「関数が返した値」ごとにまとめて、{ グループ名: [要素, ...] } というオブジェクトを返す静的メソッドです。以前は reduce で「キーがまだ無ければ空配列を作って push する」処理を毎回手書きするか、ライブラリ(lodash の groupBy など)に頼るのが定番でした。Object.groupBy のキーは文字列(またはシンボル)に変換されるため、数値やオブジェクトそのものをキーにしたいときは、Map を返す Map.groupBy(配列, 関数) を使います。注意点が3つあります。(1) 元の配列は変更されませんが、グループの中身は元の要素と同じ参照です(コピーではありません)。(2) 返ってくるオブジェクトはプロトタイプを持たない(null プロトタイプ)ため、hasOwnProperty などのメソッドは直接呼べません。Object.keys / Object.entries で扱いましょう。(3) 該当する要素が1つも無いグループはキー自体が作られません。対応ブラウザは Chrome 117(2023年9月)、Firefox 119(2023年10月)、Safari 17.4(2024年3月)以降で、web-features のデータでは 2026年9月から Baseline「Widely available」の扱いになっています。古いブラウザも対象にする場合は、見本のように機能の有無を確認してから使うと安全です。",
    points: [
      "Object.groupBy(配列, 関数) は、関数の戻り値をキーにして要素を配列にまとめたオブジェクトを返す",
      "配列のメソッドではなく静的メソッド。items.groupBy(...) ではなく Object.groupBy(items, ...) と書く",
      "キーは文字列に変換される。数値やオブジェクトをそのままキーにしたいなら Map.groupBy を使う",
      "戻り値は null プロトタイプのオブジェクト。Object.entries() で [キー, 配列] のペアにして回すのが定番",
      "元の配列は変更されないが、グループ内の要素は元と同じ参照(コピーではない)",
    ],
    html: `<div class="wrap">
  <h2>🧺 商品をグループ分け</h2>
  <label>分け方:
    <select id="rule">
      <option value="type">分類ごと</option>
      <option value="price">価格帯ごと</option>
      <option value="stock">在庫のあり・なし</option>
    </select>
  </label>
  <div id="out" class="groups"></div>
  <p id="mapOut" class="note"></p>
</div>`,
    css: `.wrap { font-family: sans-serif; max-width: 460px; margin: 1rem auto; padding: 1rem; border: 1px solid #ccd; border-radius: 12px; }
h2 { margin-top: 0; }
select { font-size: 1rem; padding: 4px 8px; }
.groups { display: grid; gap: 10px; margin-top: 14px; }
.group { border: 1px solid #dde; border-radius: 10px; padding: 8px 12px; background: #f8f9ff; }
.group h3 { margin: 0 0 6px; font-size: 0.95rem; color: #3b5bdb; }
.group h3 small { color: #666; font-weight: normal; }
.group ul { margin: 0; padding-left: 1.2rem; line-height: 1.7; }
.note { font-size: 0.85rem; color: #555; line-height: 1.6; }`,
    js: `const items = [
  { name: "りんご", type: "果物", price: 180, stock: 12 },
  { name: "バナナ", type: "果物", price: 120, stock: 0 },
  { name: "メロン", type: "果物", price: 980, stock: 2 },
  { name: "にんじん", type: "野菜", price: 90, stock: 30 },
  { name: "かぼちゃ", type: "野菜", price: 320, stock: 0 },
  { name: "牛乳", type: "飲み物", price: 240, stock: 8 },
  { name: "緑茶", type: "飲み物", price: 150, stock: 5 },
];

// 「どのグループに入れるか」を返す関数を、分け方ごとに用意する
const rules = {
  type: (item) => item.type,
  price: (item) =>
    item.price < 200 ? "200円未満" : item.price < 500 ? "200〜499円" : "500円以上",
  stock: (item) => (item.stock > 0 ? "在庫あり" : "売り切れ"),
};

const ruleSelect = document.getElementById("rule");
const out = document.getElementById("out");
const mapOut = document.getElementById("mapOut");

function render() {
  // 古いブラウザでは使えないので、機能があるか確認する
  if (typeof Object.groupBy !== "function") {
    out.textContent = "このブラウザは Object.groupBy に対応していません。";
    return;
  }

  // ★ これだけでグループ分け完了。結果は { グループ名: [商品, ...] }
  const groups = Object.groupBy(items, rules[ruleSelect.value]);

  // Object.entries で [グループ名, 配列] のペアにして表示する
  out.innerHTML = Object.entries(groups)
    .map(([label, list]) =>
      '<section class="group"><h3>' + label + " <small>(" + list.length + "件)</small></h3><ul>" +
      list.map((item) => "<li>" + item.name + " — " + item.price + "円</li>").join("") +
      "</ul></section>"
    )
    .join("");

  // Map.groupBy はキーを文字列にせず、そのままの型で持てる(ここでは数値)
  const byHundred = Map.groupBy(items, (item) => Math.floor(item.price / 100) * 100);
  const parts = [];
  byHundred.forEach((list, key) => {
    parts.push(key + "円台: " + list.length + "件(キーの型は " + typeof key + ")");
  });
  mapOut.textContent = "Map.groupBy の例 → " + parts.join(" / ");
}

ruleSelect.addEventListener("change", render);
render();`,
  },
  {
    id: "css-transform-basics",
    title: "transform — 要素を動かす・回す・拡大する・傾ける",
    category: "CSS",
    level: "基礎",
    date: "2026-11-14",
    summary:
      "スライダーで translate / rotate / scale / skew を動かして、transform の効き方を体験します。transform-origin(変形の中心)や関数の順番による違いも確認できます。",
    description:
      "transform は、要素の見た目を「移動(translate)」「回転(rotate)」「拡大縮小(scale)」「傾け(skew)」で変形するプロパティです。大事なポイントは、transform は見た目だけを変えて、レイアウト上の場所(周りの要素が避けるスペース)は元のまま残るということ。margin や top を変えると周りの要素も押されて動きますが、transform で動かしても周りは動きません。そのため描画の負担が小さく、ホバー演出やアニメーションでよく使われます。transform: translate(20px, 0) rotate(30deg) のように関数を空白区切りで並べると、まとめて適用されます。このとき「書いた順番」で結果が変わる点に注意しましょう(先に回すと、その後の移動は回転した向きに進みます)。変形の中心は transform-origin で決まり、初期値は要素の中央(center)です。左上(top left)に変えると、回転や拡大の支点が角に移ります。なお、最近は transform の代わりに translate / rotate / scale を個別のプロパティとして書くこともでき、主要ブラウザで使えます。個別プロパティは「translate → rotate → scale」の決まった順番で適用され、transform と同時に指定した場合はそれらが先に、transform が最後に適用されます。",
    points: [
      "transform は見た目だけを変える。元の場所はレイアウト上そのまま残り、周りの要素は動かない",
      "translate(移動)・rotate(回転)・scale(拡大縮小)・skew(傾け)を空白区切りで組み合わせられる",
      "関数を書く順番で結果が変わる。「回してから動かす」と「動かしてから回す」は別物",
      "transform-origin で変形の中心(支点)を変えられる。初期値は center",
      "translate / rotate / scale は個別プロパティとしても書ける(適用順は translate → rotate → scale で固定)",
    ],
    html: `<div class="wrap">
  <h2>🔧 transform を動かしてみよう</h2>

  <div class="stage">
    <div class="ghost">元の位置</div>
    <div class="box" id="box">BOX</div>
    <div class="neighbor">となりの要素(動かない)</div>
  </div>

  <div class="controls">
    <label>translateX <input type="range" id="tx" min="-80" max="80" value="0"> <span></span></label>
    <label>translateY <input type="range" id="ty" min="-60" max="60" value="0"> <span></span></label>
    <label>rotate <input type="range" id="rot" min="-180" max="180" value="0"> <span></span></label>
    <label>scale <input type="range" id="sc" min="50" max="150" value="100"> <span></span></label>
    <label>skewX <input type="range" id="sk" min="-40" max="40" value="0"> <span></span></label>
    <label>transform-origin
      <select id="origin">
        <option value="center">center(中央)</option>
        <option value="top left">top left(左上)</option>
        <option value="bottom right">bottom right(右下)</option>
      </select>
    </label>
    <label class="check"><input type="checkbox" id="order"> 順番を逆にする(rotate を先に書く)</label>
  </div>

  <pre id="code"></pre>
  <button id="reset">リセット</button>
</div>`,
    css: `.wrap { font-family: sans-serif; max-width: 460px; margin: 1rem auto; padding: 1rem; border: 1px solid #ccd; border-radius: 12px; }
h2 { margin-top: 0; font-size: 1.15rem; }
.stage { position: relative; height: 170px; display: flex; align-items: center; gap: 16px; padding: 0 70px; background: repeating-linear-gradient(0deg, #f4f6ff 0 19px, #e6e9f8 19px 20px), #f4f6ff; border-radius: 10px; overflow: hidden; }
.box, .ghost { width: 80px; height: 80px; border-radius: 10px; display: grid; place-items: center; font-weight: bold; flex-shrink: 0; }
.ghost { position: absolute; left: 70px; border: 2px dashed #99a; color: #889; font-size: 0.75rem; font-weight: normal; }
.box { position: relative; background: linear-gradient(135deg, #5c7cfa, #845ef7); color: #fff; box-shadow: 0 4px 12px rgba(80, 80, 160, 0.3); transition: transform 0.2s ease; }
.neighbor { padding: 8px 10px; background: #fff3bf; border-radius: 8px; font-size: 0.8rem; }
.controls { display: grid; gap: 6px; margin-top: 12px; font-size: 0.9rem; }
.controls label { display: grid; grid-template-columns: 7.5em 1fr 3.5em; align-items: center; gap: 8px; }
.controls label.check { grid-template-columns: auto 1fr; }
.controls span { font-family: monospace; text-align: right; color: #555; }
pre { background: #1e1e2e; color: #cdd6f4; padding: 10px 12px; border-radius: 8px; font-size: 0.8rem; white-space: pre-wrap; }
button { padding: 6px 14px; border: none; border-radius: 8px; background: #5c7cfa; color: #fff; cursor: pointer; }`,
    js: `const box = document.getElementById("box");
const code = document.getElementById("code");
const origin = document.getElementById("origin");
const order = document.getElementById("order");
const ids = ["tx", "ty", "rot", "sc", "sk"];
const inputs = ids.map((id) => document.getElementById(id));

function update() {
  const [tx, ty, rot, sc, sk] = inputs.map((el) => Number(el.value));

  // それぞれの関数を文字列にする
  const move = "translate(" + tx + "px, " + ty + "px)";
  const turn = "rotate(" + rot + "deg)";
  const size = "scale(" + (sc / 100).toFixed(2) + ")";
  const lean = "skewX(" + sk + "deg)";

  // 書く順番で結果が変わる!チェックで並びを入れ替える
  const parts = order.checked ? [turn, move, size, lean] : [move, turn, size, lean];
  const value = parts.join(" ");

  box.style.transform = value;
  box.style.transformOrigin = origin.value;

  // スライダー横の数値表示
  const units = ["px", "px", "°", "%", "°"];
  inputs.forEach((el, i) => {
    el.nextElementSibling.textContent = el.value + units[i];
  });

  code.textContent =
    ".box {\\n  transform: " + value + ";\\n  transform-origin: " + origin.value + ";\\n}";
}

inputs.forEach((el) => el.addEventListener("input", update));
origin.addEventListener("change", update);
order.addEventListener("change", update);

document.getElementById("reset").addEventListener("click", () => {
  inputs.forEach((el) => (el.value = el.id === "sc" ? 100 : 0));
  origin.value = "center";
  order.checked = false;
  update();
});

update();`,
  },
  {
    id: "html-declarative-shadow-dom",
    title: "宣言型 Shadow DOM — template shadowrootmode でスタイルを閉じ込める",
    category: "HTML",
    level: "応用",
    modern: true,
    date: "2026-11-15",
    summary:
      "<template shadowrootmode=\"open\"> を書くだけで、JS なしで Shadow DOM を作ります。中のスタイルが外に漏れず、外のスタイルも入ってこない「カプセル化」と、<slot> による中身の差し込みを体験します。",
    description:
      "Shadow DOM は、要素の中に「外の世界から切り離された小さな DOM」を作る仕組みです。これまでは JS で element.attachShadow() を呼ばないと作れませんでしたが、宣言型 Shadow DOM(Declarative Shadow DOM)を使うと、HTML に <template shadowrootmode=\"open\"> を書くだけで作れます。ブラウザは HTML を読み込むときにこの template を見つけると、その中身を親要素(ホスト要素)の Shadow Root として取り付けます。Shadow Root の中に書いた <style> はその中だけに効き、ページ側の CSS(たとえば .title { color: red })も中には入ってきません。これを「スタイルのカプセル化」と呼び、部品ごとにクラス名の衝突を気にせずデザインできます。ホスト要素の普通の子要素は、Shadow Root の中の <slot> の位置に差し込まれて表示されます(slot=\"名前\" で差し込み先を選べます)。shadowrootmode=\"open\" なら JS から element.shadowRoot で中を触れ、\"closed\" なら外からは null になります。注意点として、この変換は HTML を「パース(読み込み)するとき」だけ行われるため、innerHTML で後から入れた template は Shadow Root になりません(その場合は setHTMLUnsafe() などを使います)。宣言型 Shadow DOM は 2024年2月に Firefox が対応したことで、主要ブラウザすべてで使える Baseline 機能になりました。サーバー側で HTML を生成する場合(SSR)でも、JS の読み込みを待たずに部品の見た目を表示できるのが大きな利点です。",
    points: [
      "<template shadowrootmode=\"open\"> を要素の最初の子に書くと、JS なしでその要素に Shadow Root が付く",
      "Shadow Root 内の <style> は外に漏れず、ページ側の CSS も中には効かない(スタイルのカプセル化)",
      "ホスト要素の子要素は <slot> の位置に表示される。slot=\"名前\" で差し込み先を指定できる",
      ":host でホスト要素自身、::slotted() で差し込まれた要素をスタイルできる",
      "変換は HTML パース時だけ。innerHTML で後から入れた template は Shadow Root にならない",
    ],
    html: `<div class="wrap">
  <h2>🧩 宣言型 Shadow DOM を試そう</h2>
  <p class="title">ページ側の .title(ページのCSSで赤くなる)</p>

  <profile-card>
    <template shadowrootmode="open">
      <style>
        :host {
          display: block;
          padding: 16px;
          border-radius: 14px;
          background: #f3efff;
          border: 2px solid #b9a7ff;
          margin-bottom: 12px;
        }
        /* ↓ ページ側にも .title があるけど、ここのスタイルは外に漏れない */
        .title { margin: 0 0 6px; color: #6a4cff; font-size: 1.1rem; }
        ::slotted([slot="name"]) { font-weight: bold; }
        .role { color: #777; font-size: 0.9rem; }
      </style>
      <p class="title">Shadow DOM の中の .title(紫のまま)</p>
      <div>👤 <slot name="name">名無しさん</slot></div>
      <div class="role"><slot>(自己紹介はまだありません)</slot></div>
    </template>
    <span slot="name">ひかる</span>
    Web Stack Lab で毎日1見本ずつ勉強中!
  </profile-card>

  <profile-card><template shadowrootmode="open">
      <style>
        :host { display: block; padding: 16px; border-radius: 14px;
                background: #eafaf3; border: 2px solid #7fd8b0; }
        .title { margin: 0 0 6px; color: #1f9d6b; font-size: 1.1rem; }
      </style>
      <p class="title">2枚目:中身を渡さないとき</p>
      <div>👤 <slot name="name">名無しさん</slot></div>
      <div><slot>(自己紹介はまだありません)</slot></div>
    </template></profile-card>
  <!-- ↑ <profile-card> の中に改行や空白があると、その空白が既定の slot に入って
       フォールバック表示が出なくなるので、タグ同士をくっつけています -->

  <button id="inspect">🔍 JS から shadowRoot を調べる</button>
  <pre id="log">ここに結果が出ます</pre>
</div>`,
    css: `body {
  font-family: system-ui, sans-serif;
  background: #fffaf5;
  color: #333;
  padding: 16px;
}
.wrap { max-width: 520px; margin: 0 auto; }

/* ページ側の CSS:Shadow DOM の中の .title には効かない */
.title { color: crimson; font-weight: bold; }
p { line-height: 1.6; }

button {
  margin-top: 8px;
  padding: 8px 14px;
  border: none;
  border-radius: 999px;
  background: #ff7ab6;
  color: #fff;
  font-weight: bold;
  cursor: pointer;
}
pre {
  background: #2d2a3e;
  color: #e8e6ff;
  padding: 12px;
  border-radius: 10px;
  white-space: pre-wrap;
  font-size: 0.85rem;
}`,
    js: `const log = document.getElementById("log");

document.getElementById("inspect").addEventListener("click", () => {
  const cards = document.querySelectorAll("profile-card");
  const lines = [];

  cards.forEach((card, i) => {
    const root = card.shadowRoot; // open なので取得できる(closed なら null)
    if (!root) {
      lines.push(\`\${i + 1}枚目: shadowRoot なし(未対応ブラウザ?)\`);
      return;
    }
    const title = root.querySelector(".title");
    lines.push(
      \`\${i + 1}枚目: mode=\${root.mode} / 中の .title の色=\${getComputedStyle(title).color}\`
    );
  });

  // ページ側から querySelectorAll しても、Shadow DOM の中の .title は見つからない
  const found = document.querySelectorAll(".title").length;
  lines.push(\`document から見える .title の数: \${found}個(ページ側の1個だけ)\`);

  log.textContent = lines.join("\\n");
});`,
  },
  {
    id: "html-quote-cite",
    title: "blockquote・q・cite — 「引用」を正しくマークアップする",
    category: "HTML",
    level: "基礎",
    date: "2026-11-18",
    summary:
      "長い引用は blockquote、文中の短い引用は q、作品名は cite。引用まわりの3つの要素と cite 属性の使い分けを、言語切り替えやカギかっこの変化を見ながら体験します。",
    description:
      "他の文章や発言を引用するとき、HTMLには専用の要素が用意されています。段落ごと引用するような長い引用には <blockquote> を使い、ブラウザは既定で左右に余白(インデント)を付けて表示します。文の途中に入る短い引用には <q> を使います。<q> はブラウザが自動で引用符を付けてくれるので、自分で「」や \"\" を書く必要はありません(自分でも書くと二重になります)。付く記号は CSS の quotes プロパティで決まり、lang 属性の言語に合わせて記号を変えるブラウザもあります。確実に「」にしたいときは q { quotes: \"「\" \"」\" \"『\" \"』\"; } のように明示しましょう。また、blockquote と q には cite 属性で「引用元のURL」を書けます。ただし cite 属性はブラウザの画面には表示されない(検索エンジンやスクリプト向けの情報)ため、読者に出典を見せたいときは本文側にリンクや説明を書く必要があります。<cite> 要素は少しまぎらわしく、HTML Living Standard では「作品のタイトル」(本・記事・映画・曲などの名前)を表す要素とされていて、人名そのものを囲む用途は想定されていません。blockquote に出典を添えるなら、<figure> で囲んで <figcaption> に「著者名と <cite>作品名</cite>」を書くのが仕様でも紹介されている書き方です。この見本では、JavaScript で cite 属性を読み取って出典リンクとして表示したり、lang を切り替えて q の引用符の変化を確かめたりできます。",
    points: [
      "長い・段落単位の引用は blockquote、文中の短い引用は q を使う",
      "q の引用符はブラウザが自動で付ける。記号は CSS の quotes プロパティで変えられる",
      "cite 属性は引用元のURL。画面には表示されないので、見せたいときは本文にリンクを書く",
      "cite 要素は「作品のタイトル」を表す。人名だけを囲むのには使わない",
      "出典を添えるなら figure + figcaption で blockquote とひとまとめにする",
    ],
    html: `<div class="wrap">
  <h2>📚 引用をマークアップしてみよう</h2>

  <figure class="quote-card">
    <blockquote id="bq" cite="https://www.aozora.gr.jp/cards/000148/card789.html">
      <p>吾輩は猫である。名前はまだ無い。</p>
      <p>どこで生れたかとんと見当がつかぬ。</p>
    </blockquote>
    <figcaption>— 夏目漱石『<cite>吾輩は猫である</cite>』</figcaption>
  </figure>
  <p class="source" id="source"></p>

  <p class="talk" id="talk" lang="ja">
    先生は授業の最後に <q>引用は、出典とセットで書きましょう</q> と言いました。
  </p>

  <div class="controls">
    <label>q の lang 属性
      <select id="lang">
        <option value="ja">ja(日本語)</option>
        <option value="en">en(英語)</option>
        <option value="fr">fr(フランス語)</option>
      </select>
    </label>
    <label class="check"><input type="checkbox" id="force" checked> CSS の quotes で「」を明示する</label>
    <label class="check"><input type="checkbox" id="showCite"> cite 属性を出典リンクとして表示する(JS)</label>
  </div>

  <p class="note">💡 cite 属性はふだん画面に出ません。チェックを入れると JavaScript が読み取って表示します。</p>
</div>`,
    css: `.wrap { font-family: sans-serif; max-width: 460px; margin: 1rem auto; padding: 1rem; border: 1px solid #ccd; border-radius: 12px; line-height: 1.7; }
h2 { margin-top: 0; font-size: 1.15rem; }

/* figure で blockquote と出典をひとまとめにする */
.quote-card { margin: 0; padding: 14px 16px; background: #f6f4ee; border-radius: 10px; }
blockquote { margin: 0; padding-left: 14px; border-left: 4px solid #c9a96e; font-family: serif; font-size: 1.05rem; }
blockquote p { margin: 0.2em 0; }
figcaption { margin-top: 8px; text-align: right; font-size: 0.85rem; color: #665; }
cite { font-style: normal; font-weight: bold; }

.source { min-height: 1.2em; margin: 6px 0 0; font-size: 0.8rem; }
.source a { color: #5c7cfa; word-break: break-all; }

.talk { margin: 16px 0; padding: 10px 12px; background: #eef2ff; border-radius: 8px; }
q { color: #4c6ef5; font-weight: bold; }
/* チェックが入っているときだけ、引用符を「」『』に固定する */
.talk.force-ja q { quotes: "「" "」" "『" "』"; }

.controls { display: grid; gap: 8px; font-size: 0.9rem; }
.controls label { display: flex; align-items: center; gap: 8px; }
.note { font-size: 0.8rem; color: #666; margin-bottom: 0; }`,
    js: `const bq = document.getElementById("bq");
const source = document.getElementById("source");
const talk = document.getElementById("talk");
const lang = document.getElementById("lang");
const force = document.getElementById("force");
const showCite = document.getElementById("showCite");

// lang を切り替えると、q に付く引用符が変わる(変化の仕方はブラウザによる)
lang.addEventListener("change", () => {
  talk.lang = lang.value;
});

// CSS の quotes プロパティで記号を明示するかどうか
function updateQuotes() {
  talk.classList.toggle("force-ja", force.checked);
}
force.addEventListener("change", updateQuotes);
updateQuotes();

// cite 属性は画面に出ないので、JS で読み取ってリンクとして表示する
showCite.addEventListener("change", () => {
  source.textContent = "";
  if (!showCite.checked) return;

  const url = bq.cite; // getAttribute("cite") でも読める
  const a = document.createElement("a");
  a.href = url;
  a.textContent = url;
  a.target = "_blank";
  a.rel = "noopener";
  source.append("出典: ", a);
});`,
  },
  {
    id: "js-create-element",
    title: "createElement と append — JavaScript で要素を作って追加・削除する",
    category: "JS",
    level: "基礎",
    date: "2026-11-19",
    summary:
      "document.createElement で要素を作り、append / prepend / before / after で好きな場所に差し込み、remove で消す。innerHTML の文字列連結に頼らない、安全な DOM 操作の基本を買い物リストで体験します。",
    description:
      "JavaScript で画面に新しい要素を足すとき、いちばん基本になるのが document.createElement(\"li\") のように「タグ名を指定して要素を作る」方法です。作った直後の要素はまだメモリ上にあるだけで、画面には表示されていません。textContent で中身の文字を入れ、classList や dataset で属性を整えたら、既にページにある要素に「差し込む」ことで初めて表示されます。差し込み方にはいくつか種類があり、parent.append(子) は親の中の最後に、parent.prepend(子) は親の中の最初に追加します。また el.before(新) / el.after(新) を使うと、ある要素の「直前・直後(兄弟の位置)」に挿入できます。append や prepend は一度に複数の要素や文字列を渡せる(文字列は自動でテキストとして入る)のが便利なところで、昔からある appendChild は要素を1つしか受け取れず、追加した要素を戻り値で返すという違いがあります。消したいときは el.remove() を呼ぶだけで、自分自身を親から取り外せます。似たことは innerHTML += \"<li>\" + 入力値 + \"</li>\" のように文字列を連結しても書けますが、この方法は入力値に < や > が含まれるとそれがタグとして解釈されてしまい、意図しない表示崩れやスクリプト注入(XSS)の原因になります。また innerHTML を書き換えると中身が丸ごと作り直されるため、既存の要素に付けたイベントや入力途中の状態も失われます。createElement + textContent で組み立てれば、入力値は必ず「ただの文字」として扱われるので安全です。なお、すでにページにある要素を append すると「コピー」ではなく「移動」になる点も覚えておきましょう(複製したいときは cloneNode(true) を使います)。この見本では、買い物リストに項目を末尾・先頭に追加したり、選んだ項目の前後に挿入したり、削除・並べ替えをしたりしながら、それぞれのメソッドの動きを確かめられます。",
    points: [
      "document.createElement(\"タグ名\") で作った要素は、差し込むまで画面に出ない",
      "append は最後に、prepend は最初に追加。before / after は兄弟の位置に挿入する",
      "append は複数の要素や文字列を一度に渡せる。appendChild は要素1つだけ",
      "el.remove() で自分自身を削除できる",
      "ユーザー入力は textContent で入れる。innerHTML の文字列連結は XSS の原因になる",
      "既にある要素を append すると「移動」になる。複製は cloneNode(true)",
    ],
    html: `<div class="wrap">
  <h2>🛒 買い物リストを DOM 操作で育てよう</h2>

  <div class="add-row">
    <input id="item" type="text" placeholder="例: たまご" value="牛乳">
  </div>
  <div class="buttons">
    <button id="appendBtn">append(末尾に追加)</button>
    <button id="prependBtn">prepend(先頭に追加)</button>
    <button id="beforeBtn">before(選択中の前へ)</button>
    <button id="afterBtn">after(選択中の後ろへ)</button>
  </div>

  <ul id="list">
    <li>りんご</li>
    <li>パン</li>
  </ul>

  <div class="buttons">
    <button id="removeBtn" class="danger">remove(選択中を削除)</button>
    <button id="moveBtn">選択中を先頭へ移動</button>
  </div>

  <p class="log" id="log">項目をクリックすると「選択中」になります。</p>
  <p class="note">💡 「&lt;b&gt;太字&lt;/b&gt;」と入力して追加してみよう。textContent なのでタグにならず、そのまま文字として表示されます。</p>
</div>`,
    css: `.wrap { font-family: sans-serif; max-width: 460px; margin: 1rem auto; padding: 1rem; border: 1px solid #ccd; border-radius: 12px; }
h2 { margin-top: 0; font-size: 1.15rem; }

.add-row input { width: 100%; box-sizing: border-box; padding: 8px 10px; font-size: 1rem; border: 1px solid #bbc; border-radius: 8px; }
.buttons { display: flex; flex-wrap: wrap; gap: 6px; margin: 8px 0; }
button { padding: 6px 10px; font-size: 0.8rem; border: 1px solid #5c7cfa; background: #eef2ff; color: #364fc7; border-radius: 6px; cursor: pointer; }
button:hover { background: #dbe4ff; }
button.danger { border-color: #e03131; background: #fff5f5; color: #c92a2a; }

#list { list-style: none; padding: 0; margin: 10px 0; display: grid; gap: 6px; }
#list li { padding: 8px 12px; background: #f8f9fa; border: 2px solid transparent; border-radius: 8px; cursor: pointer; }
#list li.selected { border-color: #5c7cfa; background: #edf2ff; }
/* 追加された直後だけ、ふわっと光らせる */
#list li.new { animation: pop 0.6s ease-out; }
@keyframes pop { from { background: #d3f9d8; transform: scale(1.04); } to { background: #f8f9fa; transform: scale(1); } }

.log { min-height: 1.4em; font-size: 0.85rem; color: #364fc7; margin: 8px 0 0; }
.note { font-size: 0.8rem; color: #666; margin-bottom: 0; }`,
    js: `const input = document.getElementById("item");
const list = document.getElementById("list");
const log = document.getElementById("log");
let selected = null; // いま選択中の li

// ① 要素を「作る」だけの関数。この時点ではまだ画面に出ていない
function createItem(text) {
  const li = document.createElement("li");
  li.textContent = text; // innerHTML ではなく textContent → タグとして解釈されない
  li.classList.add("new");
  li.addEventListener("animationend", () => li.classList.remove("new"));
  return li;
}

function readInput() {
  const text = input.value.trim();
  if (!text) {
    log.textContent = "⚠️ 品名を入力してください";
    return null;
  }
  input.value = "";
  input.focus();
  return text;
}

// クリックで選択(li が後から増えても動くよう、親の ul でまとめて受け取る)
list.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (!li) return;
  selected?.classList.remove("selected");
  selected = li;
  li.classList.add("selected");
  log.textContent = "選択中: " + li.textContent;
});

// ② 差し込む: append は親の最後、prepend は親の最初
document.getElementById("appendBtn").addEventListener("click", () => {
  const text = readInput();
  if (!text) return;
  list.append(createItem(text));
  log.textContent = "list.append() で末尾に追加しました";
});

document.getElementById("prependBtn").addEventListener("click", () => {
  const text = readInput();
  if (!text) return;
  list.prepend(createItem(text));
  log.textContent = "list.prepend() で先頭に追加しました";
});

// ③ before / after は「選択中の li」の兄弟として前後に入れる
function insertAround(method) {
  if (!selected) {
    log.textContent = "⚠️ 先に項目をクリックして選択してください";
    return;
  }
  const text = readInput();
  if (!text) return;
  selected[method](createItem(text)); // selected.before(...) / selected.after(...)
  log.textContent = "selected." + method + "() で挿入しました";
}
document.getElementById("beforeBtn").addEventListener("click", () => insertAround("before"));
document.getElementById("afterBtn").addEventListener("click", () => insertAround("after"));

// ④ remove は自分自身を親から取り外す
document.getElementById("removeBtn").addEventListener("click", () => {
  if (!selected) {
    log.textContent = "⚠️ 削除する項目を選択してください";
    return;
  }
  const name = selected.textContent;
  selected.remove();
  selected = null;
  log.textContent = "「" + name + "」を remove() しました";
});

// ⑤ すでにある要素を prepend すると「コピー」ではなく「移動」になる
document.getElementById("moveBtn").addEventListener("click", () => {
  if (!selected) {
    log.textContent = "⚠️ 移動する項目を選択してください";
    return;
  }
  list.prepend(selected);
  log.textContent = "既存の要素を prepend → 複製されずに先頭へ移動しました";
});

// Enter キーでも末尾に追加できるようにする
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") document.getElementById("appendBtn").click();
});`,
  },
  {
    id: "html-invoker-commands",
    title: "command / commandfor — JS なしでボタンからダイアログやポップオーバーを操作する",
    category: "HTML",
    level: "応用",
    modern: true,
    date: "2026-11-20",
    summary:
      "<button commandfor=\"対象のid\" command=\"show-modal\"> と書くだけで、JS を1行も書かずにダイアログを開閉できます。独自コマンド(--名前)で自作の動きを呼び出す方法も体験します。",
    description:
      "Invoker Commands(呼び出しコマンド)は、<button> に2つの属性を付けるだけで「どの要素に」「何をさせるか」を宣言できる仕組みです。commandfor には操作したい要素の id を、command には命令の名前を書きます。たとえば <dialog> に対しては show-modal(モーダルとして開く)・close(閉じる)・request-close(閉じてよいか確認してから閉じる)、popover 属性の付いた要素に対しては toggle-popover・show-popover・hide-popover が組み込みで用意されています。これまでは「ボタンを探して addEventListener して dialog.showModal() を呼ぶ」という定番の JS が必要でしたが、その分がまるごと HTML だけで済むようになります。さらに command の値をハイフン2つで始めると(例: --rotate)独自コマンドになり、ブラウザは対象要素に command イベントを送ります。対象側で event.command を見て処理を分ければ、「どのボタンが押されたか」を気にせず、受け取る側に動きをまとめられます(event.source で押したボタンも分かります)。ボタンが <form> の中にあっても、command を付けたボタンは送信ボタンとしては動かないのも安心ポイントです。この機能は Chrome / Edge 135、Firefox 144 に続き、2025年12月の Safari 26.2 で対応したことで、主要ブラウザすべてで使える Baseline(Newly available)になりました。古いブラウザでは属性が無視されるだけなので、大事な操作には対応チェック(\"commandForElement\" in HTMLButtonElement.prototype)と JS のフォールバックを用意すると安心です。",
    points: [
      "commandfor=\"id\" で操作対象、command=\"命令\" で何をするかを HTML だけで指定できる",
      "<dialog> には show-modal / close / request-close、popover には toggle-popover / show-popover / hide-popover が使える",
      "command=\"--名前\" のようにハイフン2つで始めると独自コマンド。対象要素に command イベントが届く",
      "command イベントでは event.command で命令名、event.source で押されたボタンが分かる",
      "対応チェックは \"commandForElement\" in HTMLButtonElement.prototype。未対応ブラウザ向けにフォールバックも考える",
    ],
    html: `<div class="wrap">
  <h2>🎛️ command / commandfor を試そう</h2>
  <p id="support" class="support"></p>

  <section class="card">
    <h3>① ダイアログ(JS なし)</h3>
    <button commandfor="myDialog" command="show-modal">ダイアログを開く</button>

    <dialog id="myDialog">
      <p>🎉 JS を書かずに開きました!</p>
      <p class="small">このボタンにも JS はありません。</p>
      <button commandfor="myDialog" command="close">閉じる</button>
    </dialog>
  </section>

  <section class="card">
    <h3>② ポップオーバー(JS なし)</h3>
    <button commandfor="myPop" command="toggle-popover">ヒントを表示 / 非表示</button>
    <div id="myPop" popover>
      💡 command="toggle-popover" で開閉しています
    </div>
  </section>

  <section class="card">
    <h3>③ 独自コマンド(--名前)</h3>
    <div class="controls">
      <button commandfor="box" command="--rotate">↻ 回す</button>
      <button commandfor="box" command="--color">🎨 色を変える</button>
      <button commandfor="box" command="--reset">リセット</button>
    </div>
    <div id="box" class="box">BOX</div>
    <p id="log" class="log">ボタンを押すと、ここに event.command が表示されます</p>
  </section>
</div>`,
    css: `body {
  font-family: system-ui, sans-serif;
  background: #f4f6fb;
  color: #222;
  margin: 0;
  padding: 16px;
}
.wrap {
  max-width: 520px;
  margin: 0 auto;
}
h2 {
  font-size: 1.2rem;
}
h3 {
  font-size: 1rem;
  margin: 0 0 10px;
}
.support {
  font-size: 0.85rem;
  padding: 8px 10px;
  border-radius: 8px;
  background: #e8f5e9;
}
.support.ng {
  background: #fdecea;
}
.card {
  background: #fff;
  border-radius: 12px;
  padding: 14px 16px;
  margin-bottom: 14px;
  box-shadow: 0 2px 8px rgb(0 0 0 / 0.06);
}
button {
  font: inherit;
  padding: 8px 14px;
  border: none;
  border-radius: 8px;
  background: #4f6bed;
  color: #fff;
  cursor: pointer;
}
button:hover {
  background: #3a55d4;
}
dialog {
  border: none;
  border-radius: 14px;
  padding: 20px 24px;
  box-shadow: 0 10px 30px rgb(0 0 0 / 0.25);
}
dialog::backdrop {
  background: rgb(20 30 60 / 0.45);
}
.small {
  font-size: 0.85rem;
  color: #666;
}
[popover] {
  border: 1px solid #c9d3f5;
  border-radius: 10px;
  padding: 12px 16px;
  background: #fffbe6;
}
.controls {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.box {
  --angle: 0deg;
  --bg: #ff8a65;
  width: 90px;
  height: 90px;
  margin: 18px auto 8px;
  display: grid;
  place-items: center;
  border-radius: 14px;
  font-weight: bold;
  color: #fff;
  background: var(--bg);
  transform: rotate(var(--angle));
  transition: transform 0.4s, background 0.4s;
}
.log {
  font-size: 0.85rem;
  text-align: center;
  color: #555;
}`,
    js: `// ①② は HTML だけで動いています。JS が必要なのは ③ の独自コマンドだけ!

const support = document.getElementById("support");
const ok = "commandForElement" in HTMLButtonElement.prototype;
support.textContent = ok
  ? "✅ このブラウザは command / commandfor に対応しています"
  : "⚠️ このブラウザは未対応です(ボタンを押しても動きません)";
if (!ok) support.classList.add("ng");

const box = document.getElementById("box");
const log = document.getElementById("log");
const colors = ["#ff8a65", "#4db6ac", "#9575cd", "#f06292"];
let angle = 0;
let colorIndex = 0;

// 対象要素に「command」イベントが届く。どのボタンかは気にしなくてよい
box.addEventListener("command", (event) => {
  if (event.command === "--rotate") {
    angle += 45;
    box.style.setProperty("--angle", angle + "deg");
  } else if (event.command === "--color") {
    colorIndex = (colorIndex + 1) % colors.length;
    box.style.setProperty("--bg", colors[colorIndex]);
  } else if (event.command === "--reset") {
    angle = 0;
    colorIndex = 0;
    box.style.setProperty("--angle", "0deg");
    box.style.setProperty("--bg", colors[0]);
  }
  log.textContent =
    "event.command = \\"" + event.command + "\\"(押したボタン: " +
    event.source.textContent.trim() + ")";
});`,
  },
  {
    id: "css-anchor-positioning",
    title: "アンカー配置 — ツールチップを「基準の要素」にくっつける",
    category: "CSS",
    level: "応用",
    modern: true,
    date: "2026-11-23",
    summary:
      "anchor-name で基準になる要素に名前を付け、position-anchor と position-area でほかの要素をその隣にくっつけます。JS で座標を計算しなくても、ツールチップや下線インジケーターが作れます。",
    description:
      "CSS アンカー配置(Anchor Positioning)は、「ある要素(アンカー)を基準にして、別の要素をその周りに置く」ための仕組みです。これまでツールチップやドロップダウンを作るときは、getBoundingClientRect() でボタンの座標を測り、スクロールやリサイズのたびに JS で位置を計算し直すのが定番でした。アンカー配置では、まず基準にしたい要素に anchor-name: --名前 を付けます(名前はカスタムプロパティのようにハイフン2つで始めます)。次に、くっつけたい側の要素を position: absolute(または fixed)にして position-anchor: --名前 を指定すれば、その要素はアンカーとひも付きます。置き場所の指定方法は2つあり、手軽なのが position-area です。アンカーを中心とした3×3のマス目をイメージして、top / bottom / left / right / top span-right のようなキーワードで「どのマスに置くか」を書くだけで済みます。もっと細かく決めたいときは top: anchor(bottom) や left: anchor(center) のように anchor() 関数を使い、「自分の上端をアンカーの下端にそろえる」といった指定ができます。さらに position-try-fallbacks: flip-block を付けておくと、置いた場所が画面(包含ブロック)からはみ出すときにブラウザが自動で上下を反転してくれます。Chrome / Edge と Safari 26 が先に対応し、2026年1月の Firefox 147 で主要ブラウザがそろったことで Baseline(Newly available)になりました。ただし対応してから日が浅く、細かな挙動にブラウザ差が残っている場合もあるので、大事な UI では各ブラウザで実際に確認しましょう。",
    points: [
      "基準の要素に anchor-name: --名前、くっつける側に position-anchor: --名前 を書いてひも付ける",
      "くっつける側は position: absolute か fixed にする",
      "position-area: top / bottom span-right などのキーワードで、アンカーの周りの3×3マスのどこに置くかを指定できる",
      "top: anchor(bottom) のように anchor() 関数を使うと、アンカーの辺に合わせて細かく位置を決められる",
      "position-try-fallbacks: flip-block, flip-inline で、はみ出すときに自動で反対側へ逃がせる",
      "対応チェックは CSS.supports(\"anchor-name: --a\")。2026年1月に Baseline(Newly available)入り",
    ],
    html: `<div class="wrap">
  <h2>⚓ アンカー配置を試そう</h2>
  <p id="support" class="support"></p>

  <section class="card">
    <h3>① ツールチップをボタンにくっつける</h3>
    <div class="controls">
      <label>横の位置
        <input id="x" type="range" min="12" max="88" value="50">
      </label>
      <label>縦の位置
        <input id="y" type="range" min="10" max="90" value="60">
      </label>
      <label>position-area
        <select id="area">
          <option value="top">top</option>
          <option value="bottom">bottom</option>
          <option value="left">left</option>
          <option value="right">right</option>
          <option value="top span-right">top span-right</option>
          <option value="bottom span-left">bottom span-left</option>
        </select>
      </label>
      <label class="check">
        <input id="fallback" type="checkbox" checked>
        はみ出したら反転(position-try-fallbacks)
      </label>
    </div>

    <div class="stage">
      <button id="anchorBtn" class="anchor-btn">⚓ アンカー</button>
      <div id="tip" class="tip">わたしはアンカーにくっついています 👋</div>
    </div>
    <p class="hint">スライダーで動かしても、ツールチップは JS で座標計算せずについてきます。ボタンを端に寄せると反転するのも見てみましょう。</p>
  </section>

  <section class="card">
    <h3>② anchor() 関数で下線インジケーター</h3>
    <nav class="tabs" id="tabs">
      <button class="tab active">ホーム</button>
      <button class="tab">ドキュメント</button>
      <button class="tab">ブログ</button>
      <button class="tab">お問い合わせ</button>
    </nav>
    <p class="hint">選ばれたタブに anchor-name を付け替えるだけ。下線の位置と幅は anchor(left) / anchor(right) で決まります。</p>
  </section>
</div>`,
    css: `body {
  font-family: system-ui, sans-serif;
  background: #f4f6fb;
  color: #222;
  margin: 0;
  padding: 16px;
}
.wrap {
  max-width: 560px;
  margin: 0 auto;
}
h2 {
  font-size: 1.2rem;
}
h3 {
  font-size: 1rem;
  margin: 0 0 10px;
}
.support {
  font-size: 0.85rem;
  padding: 8px 10px;
  border-radius: 8px;
  background: #e8f5e9;
}
.support.ng {
  background: #fdecea;
}
.card {
  background: #fff;
  border-radius: 12px;
  padding: 14px 16px;
  margin-bottom: 14px;
  box-shadow: 0 2px 8px rgb(0 0 0 / 0.06);
}
.controls {
  display: grid;
  gap: 6px;
  font-size: 0.85rem;
  margin-bottom: 10px;
}
.controls label {
  display: flex;
  align-items: center;
  gap: 8px;
}
.hint {
  font-size: 0.8rem;
  color: #666;
  margin: 8px 0 0;
}

/* ---- ① ツールチップ ---- */
.stage {
  position: relative; /* はみ出し判定の基準(包含ブロック) */
  height: 220px;
  border: 2px dashed #c9d3f5;
  border-radius: 10px;
  background: #fafbff;
  overflow: hidden;
}
.anchor-btn {
  /* ① 基準にする要素に名前を付ける */
  anchor-name: --my-anchor;

  position: absolute;
  left: 50%;
  top: 60%;
  translate: -50% -50%;
  font: inherit;
  padding: 8px 14px;
  border: none;
  border-radius: 8px;
  background: #4f6bed;
  color: #fff;
}
.tip {
  /* ② くっつける側:absolute + position-anchor */
  position: absolute;
  position-anchor: --my-anchor;

  /* ③ アンカーの「上のマス」に置く */
  position-area: top;
  margin: 8px;

  /* ④ はみ出したら上下・左右を反転して逃げる */
  position-try-fallbacks: flip-block, flip-inline;

  width: max-content;
  max-width: 180px;
  padding: 8px 12px;
  border-radius: 8px;
  background: #222;
  color: #fff;
  font-size: 0.8rem;
}
.tip.no-fallback {
  position-try-fallbacks: none;
}

/* ---- ② タブの下線 ---- */
.tabs {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  padding-bottom: 6px;
}
.tab {
  font: inherit;
  font-size: 0.9rem;
  padding: 8px 12px;
  border: none;
  border-radius: 8px;
  background: transparent;
  cursor: pointer;
}
.tab:hover {
  background: #eef1fb;
}
.tab.active {
  anchor-name: --active-tab; /* 選ばれたタブだけがアンカーになる */
  color: #4f6bed;
  font-weight: bold;
}
.tabs::after {
  content: "";
  position: absolute;
  position-anchor: --active-tab;
  /* anchor() で「アンカーのどの辺か」を指定する */
  left: anchor(left);
  right: anchor(right);
  top: anchor(bottom);
  height: 3px;
  border-radius: 3px;
  background: #4f6bed;
}`,
    js: `// ★ 位置の計算は CSS がやってくれます。JS は「入力を CSS に渡す」だけ!

const support = document.getElementById("support");
const ok = CSS.supports("anchor-name: --a");
support.textContent = ok
  ? "✅ このブラウザはアンカー配置に対応しています"
  : "⚠️ このブラウザはアンカー配置に未対応です(ツールチップの位置がずれます)";
if (!ok) support.classList.add("ng");

// ① スライダーでアンカー(ボタン)を動かす
const btn = document.getElementById("anchorBtn");
const tip = document.getElementById("tip");
const x = document.getElementById("x");
const y = document.getElementById("y");

function moveAnchor() {
  btn.style.left = x.value + "%";
  btn.style.top = y.value + "%";
}
x.addEventListener("input", moveAnchor);
y.addEventListener("input", moveAnchor);

// position-area を切り替える
document.getElementById("area").addEventListener("change", (e) => {
  tip.style.positionArea = e.target.value;
});

// フォールバック(反転)のオン・オフ
document.getElementById("fallback").addEventListener("change", (e) => {
  tip.classList.toggle("no-fallback", !e.target.checked);
});

// ② クリックされたタブに .active(= anchor-name)を付け替える
const tabs = document.querySelectorAll(".tab");
tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
  });
});`,
  },
  {
    id: "js-iterator-helpers",
    title: "イテレータヘルパー — map・filter・take を「必要な分だけ」実行する",
    category: "JS",
    level: "応用",
    modern: true,
    date: "2026-11-28",
    summary:
      "Iterator.prototype に追加された map / filter / take などを使うと、配列に変換しなくても Map・Set・ジェネレーターを直接つないで処理できます。しかも値は1つずつ「必要になった分だけ」計算されます。",
    description:
      "イテレータとは「次の値をちょうだい」と頼むたびに値を1つずつ返してくれるオブジェクトのことです。配列の values()、Map の keys() / entries()、Set の values()、そして function* で作るジェネレーターは、どれもイテレータを返します。これまでイテレータを加工したいときは、いったん [...iter] や Array.from() で配列に変換してから配列の map / filter を使うのが定番でした。イテレータヘルパーでは、イテレータそのものに map()・filter()・take()・drop()・flatMap() と、reduce()・toArray()・forEach()・some()・every()・find() が使えるようになりました。最大の違いは「遅延評価(lazy)」であることです。配列の map / filter は呼んだ瞬間に全要素を処理して新しい配列を作りますが、イテレータの map() / filter() / take() は「加工の予約」をした新しいイテレータを返すだけで、まだ何も計算しません。toArray() や for...of で値を取り出したときに、はじめて1つずつ流れていきます。そのため、終わりのない無限ジェネレーターでも take(5) を付ければ5個で止まりますし、巨大なデータの先頭だけ欲しいときにムダな計算をしなくて済みます。ただし取り出しは一度きりで、使い終わったイテレータをもう一度回しても値は出てきません。また配列専用の length や添字アクセス、sort() などはないので、必要なら最後に toArray() で配列にします。自作のイテレータ(next() を持つだけのオブジェクト)には Iterator.from() を通すとヘルパーが使えるようになります。イテレータヘルパーは 2025年3月の Safari 18.4 で主要ブラウザがそろい、Baseline(Newly available)になりました。",
    points: [
      "Map・Set・配列の values()、ジェネレーターなどが返すイテレータに map / filter / take / drop / flatMap が直接使える",
      "配列のメソッドと違い「遅延評価」。toArray() や for...of で取り出すまで1つも計算されない",
      "無限ジェネレーターも take(n) で必要な数だけ取り出して止められる",
      "結果を配列にしたいときは最後に toArray()。reduce / some / every / find / forEach も使える",
      "イテレータは使い捨て。一度回し切ったら、もう一度回しても値は出てこない",
      "next() だけ持つ自作イテレータは Iterator.from(obj) でヘルパー付きにできる。2025年3月に Baseline(Newly available)入り",
    ],
    html: `<div class="wrap">
  <h2>🔁 イテレータヘルパーを試そう</h2>
  <p id="support" class="support"></p>

  <section class="card">
    <h3>① 無限に続く数から「必要な分だけ」取り出す</h3>
    <div class="controls">
      <label>filter
        <select id="filter">
          <option value="all">すべて通す</option>
          <option value="even">偶数だけ</option>
          <option value="three">3の倍数だけ</option>
          <option value="prime">素数だけ</option>
        </select>
      </label>
      <label>map
        <select id="map">
          <option value="same">そのまま</option>
          <option value="square">2乗する</option>
          <option value="emoji">⭐ を並べる</option>
        </select>
      </label>
      <label>take
        <input id="take" type="range" min="1" max="10" value="5">
        <span id="takeVal">5</span> 個
      </label>
    </div>
    <pre class="code" id="code"></pre>
    <button id="run" class="btn">▶ toArray() で取り出す</button>
    <ul id="result" class="result"></ul>
    <p id="count" class="count"></p>
  </section>

  <section class="card">
    <h3>② Map を配列に変換せずに集計する</h3>
    <ul class="stock" id="stock"></ul>
    <p id="summary" class="summary"></p>
  </section>
</div>`,
    css: `body {
  font-family: system-ui, sans-serif;
  background: #f4f6fb;
  color: #222;
  margin: 0;
  padding: 16px;
}
.wrap {
  max-width: 560px;
  margin: 0 auto;
}
h2 {
  font-size: 1.2rem;
}
h3 {
  font-size: 1rem;
  margin: 0 0 10px;
}
.support {
  font-size: 0.85rem;
  padding: 8px 10px;
  border-radius: 8px;
  background: #e8f5e9;
}
.support.ng {
  background: #fdecea;
}
.card {
  background: #fff;
  border-radius: 12px;
  padding: 14px 16px;
  margin-bottom: 14px;
  box-shadow: 0 2px 8px rgb(0 0 0 / 0.06);
}
.controls {
  display: grid;
  gap: 6px;
  font-size: 0.85rem;
  margin-bottom: 10px;
}
.controls label {
  display: flex;
  align-items: center;
  gap: 8px;
}
.code {
  background: #1e2235;
  color: #d6e0ff;
  font-size: 0.8rem;
  padding: 10px 12px;
  border-radius: 8px;
  overflow-x: auto;
  margin: 0 0 10px;
}
.btn {
  font: inherit;
  padding: 8px 14px;
  border: none;
  border-radius: 8px;
  background: #4f6bed;
  color: #fff;
  cursor: pointer;
}
.btn:hover {
  background: #3a55d6;
}
.result {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  list-style: none;
  padding: 0;
  margin: 12px 0 6px;
}
.result li {
  background: #eef1ff;
  border-radius: 999px;
  padding: 4px 10px;
  font-size: 0.85rem;
  animation: pop 0.3s ease both;
}
@keyframes pop {
  from {
    opacity: 0;
    transform: scale(0.6);
  }
}
.count {
  font-size: 0.8rem;
  color: #555;
  margin: 0;
}
.stock {
  list-style: none;
  padding: 0;
  margin: 0 0 8px;
  font-size: 0.9rem;
}
.stock li {
  display: flex;
  justify-content: space-between;
  padding: 4px 0;
  border-bottom: 1px dashed #dde3f5;
}
.stock li.low {
  color: #c62828;
  font-weight: bold;
}
.summary {
  font-size: 0.85rem;
  background: #fff8e1;
  border-radius: 8px;
  padding: 8px 10px;
  margin: 0;
}`,
    js: `const $ = (id) => document.getElementById(id);

// 対応チェック: イテレータに map 関数があるか
const supported = typeof Iterator !== "undefined" && typeof Iterator.prototype.map === "function";
$("support").textContent = supported
  ? "✅ このブラウザはイテレータヘルパーに対応しています"
  : "⚠️ このブラウザはイテレータヘルパーに未対応です(最新ブラウザで試してください)";
if (!supported) $("support").classList.add("ng");

// ---- ① 無限ジェネレーター ----
let generated = 0; // 実際に作られた数を数える

function* naturals() {
  let n = 1;
  while (true) {        // 終わりのない無限ループ!
    generated++;
    yield n++;
  }
}

const isPrime = (n) => {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
  return true;
};

const filters = {
  all:   { fn: () => true,            code: "() => true" },
  even:  { fn: (n) => n % 2 === 0,    code: "(n) => n % 2 === 0" },
  three: { fn: (n) => n % 3 === 0,    code: "(n) => n % 3 === 0" },
  prime: { fn: isPrime,               code: "isPrime" },
};
const maps = {
  same:   { fn: (n) => n,                 code: "(n) => n" },
  square: { fn: (n) => n * n,             code: "(n) => n * n" },
  emoji:  { fn: (n) => "⭐".repeat(Math.min(n, 12)), code: "(n) => \\"⭐\\".repeat(n)" },
};

function showCode() {
  $("takeVal").textContent = $("take").value;
  $("code").textContent =
    "naturals()\\n" +
    "  .filter(" + filters[$("filter").value].code + ")\\n" +
    "  .map(" + maps[$("map").value].code + ")\\n" +
    "  .take(" + $("take").value + ")\\n" +
    "  .toArray();";
}

$("run").addEventListener("click", () => {
  if (!supported) return;
  generated = 0;

  // ここまでは「予約」だけ。まだ1つも計算されていない
  const pipeline = naturals()
    .filter(filters[$("filter").value].fn)
    .map(maps[$("map").value].fn)
    .take(Number($("take").value));

  const before = generated; // → 0
  const values = pipeline.toArray(); // ここで初めて値が流れる

  $("result").innerHTML = "";
  values.forEach((v, i) => {
    const li = document.createElement("li");
    li.textContent = v;
    li.style.animationDelay = i * 0.05 + "s";
    $("result").append(li);
  });
  $("count").textContent =
    "toArray() 前に作られた数: " + before + " 個 → 取り出し後: " + generated +
    " 個。無限ジェネレーターでも必要な分だけで止まりました。";
});

["filter", "map", "take"].forEach((id) => $(id).addEventListener("input", showCode));
showCode();

// ---- ② Map をそのまま集計 ----
const stock = new Map([
  ["りんご", 12],
  ["バナナ", 3],
  ["みかん", 25],
  ["ぶどう", 2],
  ["もも", 8],
]);

stock.forEach((qty, name) => {
  const li = document.createElement("li");
  li.innerHTML = "<span>" + name + "</span><span>" + qty + " 個</span>";
  if (qty < 5) li.classList.add("low");
  $("stock").append(li);
});

if (supported) {
  // stock.values() / entries() はイテレータ。配列に変換せず直接つなげる
  const total = stock.values().reduce((sum, qty) => sum + qty, 0);
  const lowItems = stock.entries()
    .filter(([, qty]) => qty < 5)
    .map(([name]) => name)
    .toArray();
  const hasMany = stock.values().some((qty) => qty >= 20);

  $("summary").textContent =
    "合計 " + total + " 個 / 在庫が少ない: " + lowItems.join("・") +
    " / 20個以上ある品: " + (hasMany ? "あり" : "なし");
} else {
  $("summary").textContent = "未対応ブラウザのため集計はスキップしました。";
}`,
  },
  {
    id: "css-z-index-stacking",
    title: "z-index と重ね合わせコンテキスト — 「9999 なのに前に出ない」の正体",
    category: "CSS",
    level: "基礎",
    date: "2026-11-29",
    summary:
      "要素が重なったとき、どれを手前に描くかを決めるのが z-index です。数値を大きくしても前に出ない「あるある」の原因、重ね合わせコンテキスト(stacking context)の仕組みをスライダーで体験します。",
    description:
      "要素どうしが重なったとき、ブラウザは基本的に「HTML で後に書かれた要素ほど手前」に描きます。この順番を変えるのが z-index で、数値が大きいほど手前(画面のこちら側)に来ます。ただし z-index は position が static(初期値)の要素には効きません。relative / absolute / fixed / sticky のいずれかを指定するか、Flexbox・Grid の子要素である必要があります。そして多くの人がつまずくのが「重ね合わせコンテキスト(stacking context)」です。position と z-index(auto 以外)を持つ要素や、opacity が 1 未満の要素、transform・filter を持つ要素などは、自分の中に独立した「重なりのグループ」を作ります。グループの中の子要素は、どれだけ z-index を大きくしても、そのグループの外の要素とは比べてもらえません。比べられるのはグループ同士、つまり親の z-index です。たとえば z-index: 1 の親の中にいる z-index: 9999 の子は、隣にいる z-index: 2 の要素より手前には出られません。「数字を増やしても前に出ない」ときは、まず祖先のどこかが重ね合わせコンテキストを作っていないか疑いましょう。逆に、部品の中の z-index を外に漏らしたくないときは isolation: isolate を指定すると、見た目を変えずに新しい重ね合わせコンテキストだけを作れます。",
    points: [
      "重なったときは、基本的に HTML で後に書いた要素ほど手前に描かれる",
      "z-index は position が static の要素には効かない(relative などを付けるか、Flex / Grid の子要素にする)",
      "z-index が大きいほど手前。マイナスの値を付けると、親が重ね合わせコンテキストを作っていない場合は、親の背景より奥に回り込める",
      "position + z-index、opacity < 1、transform、filter などは「重ね合わせコンテキスト」を作る",
      "子の z-index はコンテキストの中だけで比べられる。外と比べられるのは親の z-index",
      "isolation: isolate で、見た目を変えずに重ね合わせコンテキストを作って z-index を閉じ込められる",
    ],
    html: `<div class="wrap">
  <h2>🥞 z-index と重ね合わせ</h2>

  <section class="card">
    <h3>① z-index で順番を入れ替える</h3>
    <p class="note">スライダーで3枚の z-index を変えてみよう。同じ値のときは HTML で後に書いた方が手前です。</p>
    <div class="stage">
      <div class="box red" id="red">赤<br><span>z: 1</span></div>
      <div class="box green" id="green">緑<br><span>z: 1</span></div>
      <div class="box blue" id="blue">青<br><span>z: 1</span></div>
    </div>
    <div class="sliders">
      <label>赤 <input type="range" min="0" max="5" value="1" data-target="red"></label>
      <label>緑 <input type="range" min="0" max="5" value="1" data-target="green"></label>
      <label>青 <input type="range" min="0" max="5" value="1" data-target="blue"></label>
    </div>
  </section>

  <section class="card">
    <h3>② 「9999 なのに前に出ない」問題</h3>
    <p class="note">黄色のバッジは z-index: 9999。でも親の箱が z-index: 1 なので、z-index: 2 の紫の箱より奥に描かれます。</p>
    <div class="stage trap">
      <div class="parent" id="parent">
        親 (z: <b id="parentZ">1</b>)
        <div class="badge">子 z: 9999</div>
      </div>
      <div class="rival">紫 (z: 2)</div>
    </div>
    <div class="buttons">
      <button type="button" data-mode="1">親 z-index: 1</button>
      <button type="button" data-mode="3">親 z-index: 3</button>
      <button type="button" data-mode="auto">親 z-index: auto</button>
    </div>
    <p class="result" id="result"></p>
  </section>
</div>`,
    css: `.wrap {
  font-family: system-ui, sans-serif;
  max-width: 560px;
  margin: 0 auto;
  padding: 16px;
  color: #1f2937;
}
h2 { margin: 0 0 12px; }
.card {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 16px;
}
h3 { margin: 0 0 6px; font-size: 1rem; }
.note { margin: 0 0 12px; font-size: 0.85rem; color: #6b7280; }

/* ① 3枚の箱 */
.stage {
  position: relative;
  height: 170px;
  background: #f3f4f6;
  border-radius: 8px;
}
.box {
  position: absolute;      /* z-index を効かせるために position を指定 */
  z-index: 1;
  width: 110px;
  height: 110px;
  border-radius: 10px;
  color: #fff;
  font-weight: bold;
  display: grid;
  place-content: center;
  text-align: center;
  box-shadow: 0 4px 12px rgb(0 0 0 / 0.25);
  transition: transform 0.2s;
}
.box span { font-size: 0.8rem; font-weight: normal; }
.red   { background: #ef4444; left: 30px;  top: 20px; }
.green { background: #22c55e; left: 100px; top: 45px; }
.blue  { background: #3b82f6; left: 170px; top: 20px; }

.sliders { display: grid; gap: 6px; margin-top: 12px; }
.sliders label { display: flex; align-items: center; gap: 8px; font-size: 0.9rem; }
.sliders input { flex: 1; }

/* ② 重ね合わせコンテキストの罠 */
.parent {
  position: absolute;
  z-index: 1;              /* ← これが「重なりのグループ」を作る */
  left: 20px;
  top: 20px;
  width: 170px;
  height: 110px;
  padding: 8px;
  background: #fde68a;
  border-radius: 10px;
  font-size: 0.85rem;
}
.badge {
  position: absolute;
  z-index: 9999;           /* どんなに大きくても親のグループの中だけの話 */
  right: -70px;
  bottom: -20px;
  padding: 8px 12px;
  background: #facc15;
  border: 2px solid #a16207;
  border-radius: 999px;
  font-weight: bold;
  white-space: nowrap;
}
.rival {
  position: absolute;
  z-index: 2;
  left: 150px;
  top: 60px;
  width: 170px;
  height: 90px;
  background: #a855f7cc;
  color: #fff;
  border-radius: 10px;
  display: grid;
  place-content: center;
  font-weight: bold;
}
.buttons { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
.buttons button {
  padding: 6px 12px;
  border: 1px solid #d1d5db;
  border-radius: 999px;
  background: #fff;
  cursor: pointer;
}
.buttons button.active { background: #1f2937; color: #fff; }
.result { margin: 10px 0 0; font-size: 0.85rem; line-height: 1.6; }`,
    js: `// ① スライダーで z-index を書き換える
document.querySelectorAll(".sliders input").forEach((input) => {
  input.addEventListener("input", () => {
    const box = document.getElementById(input.dataset.target);
    box.style.zIndex = input.value;
    box.querySelector("span").textContent = "z: " + input.value;
  });
});

// ② 親の z-index を切り替えて、子バッジの見え方を比べる
const parent = document.getElementById("parent");
const parentZ = document.getElementById("parentZ");
const result = document.getElementById("result");
const messages = {
  "1": "親(z: 1)のグループごと、紫(z: 2)より奥。子の 9999 は親の中でしか通用しません。",
  "3": "親(z: 3)が紫(z: 2)に勝ったので、グループごと手前に出ました。",
  "auto": "z-index: auto の親はグループを作りません。子の 9999 が紫(z: 2)と直接比べられ、手前に出ます。",
};

function setMode(mode) {
  parent.style.zIndex = mode;
  parentZ.textContent = mode;
  result.textContent = messages[mode];
  document.querySelectorAll(".buttons button").forEach((b) => {
    b.classList.toggle("active", b.dataset.mode === mode);
  });
}

document.querySelectorAll(".buttons button").forEach((b) => {
  b.addEventListener("click", () => setMode(b.dataset.mode));
});
setMode("1");`,
  },
  {
    id: "html-button-type",
    title: "button の type 属性 — submit・reset・button の違い",
    category: "HTML",
    level: "基礎",
    date: "2026-12-03",
    summary:
      "フォームの中の <button> は、何も書かないと「送信ボタン」になります。type=\"submit\" / \"reset\" / \"button\" の違いと、「押しただけなのにページが再読み込みされた!」の原因をログで確かめます。",
    description:
      "<button> 要素には type 属性があり、submit(送信)・reset(リセット)・button(何もしない普通のボタン)の3種類を指定できます。ここで大事なのは、type を省略したときの既定値が submit だということです。そのため、フォームの中に「入力欄をクリアする」「パスワードを表示する」などのつもりで type なしの <button> を置くと、押した瞬間にフォームが送信され、ページが再読み込みされてしまいます。JavaScript で動かすだけのボタンには、必ず type=\"button\" を書く習慣をつけましょう。type=\"reset\" はフォーム内の入力をすべて「HTML に書かれた初期値」に戻します。空にするのではなく value 属性や checked 属性の状態に戻る点、そして誤って押すと入力が消えてしまうため、使いどころは慎重に選ぶ点に注意してください。また、入力欄で Enter キーを押すと、フォーム内の最初の送信ボタンが押されたのと同じ扱いで送信されます(暗黙の送信)。送信時には submit イベントが発生し、event.preventDefault() でページ遷移を止めて JavaScript で処理できます。どのボタンで送信されたかは event.submitter で分かるので、「下書き保存」と「公開」のように複数の送信ボタンを使い分けることもできます。なお、<input type=\"submit\"> も送信ボタンになりますが、中にアイコンや強調などの HTML を入れられる <button> の方が柔軟です。",
    points: [
      "<button> の type を省略すると submit(送信ボタン)になる",
      "JavaScript で動かすだけのボタンには type=\"button\" を必ず書く",
      "type=\"reset\" は入力を「空」ではなく HTML に書いた初期値に戻す",
      "入力欄で Enter を押すと、最初の送信ボタンで送信される(暗黙の送信)",
      "submit イベントで preventDefault() すると、ページ遷移を止めて JS で処理できる",
      "event.submitter で「どのボタンで送信されたか」が分かる",
    ],
    html: `<div class="wrap">
  <h2>🔘 button の type 属性</h2>

  <form id="form" class="card">
    <label>
      おなまえ
      <input name="name" value="ゲスト" autocomplete="off">
    </label>
    <label class="check">
      <input type="checkbox" name="news" checked>
      お知らせを受け取る
    </label>

    <div class="buttons">
      <button>type なし</button>
      <button type="submit" name="action" value="publish">submit(公開)</button>
      <button type="submit" name="action" value="draft">submit(下書き)</button>
      <button type="reset">reset</button>
      <button type="button" id="hello">button</button>
    </div>
    <p class="note">💡 入力欄で Enter キーを押しても送信されます(どのボタン扱いになるかログで確認!)。reset の後は「ゲスト」に戻るかな?</p>
  </form>

  <section class="card">
    <h3>📜 何が起きた?</h3>
    <ol id="log" class="log"></ol>
    <button type="button" id="clear" class="small">ログを消す</button>
  </section>
</div>`,
    css: `.wrap {
  font-family: system-ui, sans-serif;
  max-width: 560px;
  margin: 0 auto;
  padding: 16px;
  color: #1f2937;
}
h2 { margin: 0 0 12px; }
h3 { margin: 0 0 8px; font-size: 1rem; }
.card {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 16px;
}
label {
  display: block;
  margin-bottom: 10px;
  font-size: 0.9rem;
}
input[name="name"] {
  display: block;
  width: 100%;
  box-sizing: border-box;
  margin-top: 4px;
  padding: 8px 10px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 1rem;
}
.check { display: flex; align-items: center; gap: 6px; }
.buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
}
button {
  font: inherit;
  font-size: 0.85rem;
  padding: 8px 12px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  color: #fff;
  background: #6b7280;
}
/* 属性セレクタで type ごとに色分け */
button:not([type])     { background: #f59e0b; }
button[type="submit"]  { background: #2563eb; }
button[type="reset"]   { background: #dc2626; }
button[type="button"]  { background: #059669; }
button:hover { filter: brightness(1.1); }
button:focus-visible { outline: 3px solid #93c5fd; outline-offset: 2px; }
.note { margin: 12px 0 0; font-size: 0.8rem; color: #6b7280; }
.log {
  margin: 0 0 10px;
  padding-left: 1.4em;
  min-height: 2em;
  font-size: 0.85rem;
  line-height: 1.6;
}
.log li.submit { color: #1d4ed8; }
.log li.reset  { color: #b91c1c; }
.log li.button { color: #047857; }
.card .small { font-size: 0.75rem; padding: 4px 10px; background: #9ca3af; }`,
    js: `const form = document.getElementById("form");
const log = document.getElementById("log");

function addLog(text, kind) {
  const li = document.createElement("li");
  li.textContent = text;
  li.className = kind;
  log.append(li);
}

// Enter キーで送信されたかを覚えておく
let viaEnter = false;
form.addEventListener("keydown", (event) => {
  viaEnter = event.key === "Enter" && event.target.tagName === "INPUT";
});
form.addEventListener("pointerdown", () => { viaEnter = false; });

// ① 送信されたとき(type なし / submit / Enter キー)
form.addEventListener("submit", (event) => {
  // これがないと、ページが再読み込みされて見本がリセットされてしまう
  event.preventDefault();

  // どのボタンで送信されたか
  // (Enter キーのときは「最初の送信ボタン」が押された扱いになる)
  const btn = event.submitter;
  let who = btn ? "「" + btn.textContent.trim() + "」ボタン" : "(ボタンなし)";
  if (viaEnter) who = "Enter キー → 最初の送信ボタン" + who + "の扱い";
  viaEnter = false;

  // 送信ボタンの name / value も送信データに含まれる
  const data = new FormData(form, btn);
  const pairs = [...data].map(([k, v]) => k + "=" + v).join(", ");
  addLog("📨 送信! " + who + " → " + pairs, "submit");
});

// ② reset ボタンが押されたとき
form.addEventListener("reset", () => {
  // reset イベントは値が戻る「前」に起きるので、少し待ってから読む
  setTimeout(() => {
    addLog("🔄 リセット → name は「" + form.elements.name.value + "」に戻った", "reset");
  });
});

// ③ type="button" は何もしないので、自分で処理を書く
document.getElementById("hello").addEventListener("click", () => {
  addLog("👋 type=\\"button\\" は送信しない。JS の処理だけが動く", "button");
});

document.getElementById("clear").addEventListener("click", () => {
  log.replaceChildren();
});`,
  },
  {
    id: "html-iframe-sandbox",
    title: "iframe の sandbox 属性 — 埋め込みページの「できること」を絞る",
    category: "HTML",
    level: "応用",
    date: "2026-12-06",
    summary:
      "他人が書いた HTML や広告・ウィジェットを iframe で埋め込むとき、sandbox 属性で「スクリプト禁止」「フォーム送信禁止」などの制限をかけられます。srcdoc で中身を直接書いた iframe を作り、許可トークンを切り替えて挙動の違いを確かめます。",
    description:
      "<iframe> は別の HTML ページをページの中に埋め込む要素です。src 属性で URL を指定するほか、srcdoc 属性を使うと HTML の文字列をそのまま中身として渡せます。埋め込むページが自分の管理外のもの(ユーザーが投稿した HTML、外部のウィジェットなど)だと、中で勝手にスクリプトを動かしたり、フォームを送信したり、ページ全体を別サイトへ移動させたりされる危険があります。そこで使うのが sandbox 属性です。sandbox を値なしで付けると「スクリプト実行・フォーム送信・ポップアップ・トップページの移動」などがまとめて禁止され、さらに中身は「どこのオリジンでもない(不透明なオリジン)」扱いになるので、親ページの DOM や Cookie にも触れなくなります。そこから必要な権限だけを allow-scripts・allow-forms・allow-popups・allow-same-origin のような許可トークンをスペース区切りで足して戻していく、という「最小権限」の考え方で使います。注意点として、同じオリジンのページに allow-scripts と allow-same-origin を両方与えると、中のスクリプトが親から自分の iframe の sandbox 属性を書き換えて制限を外せてしまうため、この組み合わせは安全とは言えません。また sandbox の制限は入れ子で引き継がれ、子の iframe が親より強い権限を持つことはできません。実はこのサイトのプレビュー自体が sandbox=\"allow-scripts\" の iframe なので、この見本の中では allow-forms や allow-same-origin を付けても効きません。その様子も含めて確かめてみてください(自分のパソコンで HTML ファイルとして開くと、すべてのトークンが効きます)。sandbox と srcdoc はどちらも主要ブラウザで長く使われている機能です。",
    points: [
      "srcdoc 属性で、URL の代わりに HTML 文字列をそのまま iframe の中身にできる",
      "sandbox を値なしで付けると、スクリプト・フォーム送信・ポップアップなどがまとめて禁止される",
      "必要な権限だけ allow-scripts / allow-forms などのトークンで足していく(最小権限)",
      "sandbox された中身は別オリジン扱いになり、親の DOM に触れない(allow-same-origin で解除)",
      "同じオリジンのページに allow-scripts と allow-same-origin を両方付けると、制限を自力で外されうる",
      "制限は入れ子で引き継がれ、子が親より強い権限を持つことはできない",
    ],
    html: `<div class="wrap">
  <h2>🧱 iframe の sandbox 属性</h2>

  <section class="card">
    <h3>① 許可する権限を選ぶ</h3>
    <label class="check main">
      <input type="checkbox" id="useSandbox" checked>
      sandbox 属性を付ける
    </label>
    <div id="tokens" class="tokens">
      <label class="check"><input type="checkbox" value="allow-scripts"> allow-scripts</label>
      <label class="check"><input type="checkbox" value="allow-forms"> allow-forms</label>
      <label class="check"><input type="checkbox" value="allow-same-origin"> allow-same-origin</label>
    </div>
    <pre class="code"><code id="code"></code></pre>
  </section>

  <section class="card">
    <h3>② 埋め込まれたページ(srcdoc)</h3>
    <div id="frameBox" class="frame-box"></div>
    <p class="note">💡 中の「親に話しかける」「送信」ボタンも押してみましょう。何も起きないのも立派な結果です。</p>
  </section>

  <section class="card">
    <h3>📜 iframe から届いた報告</h3>
    <ol id="log" class="log"></ol>
  </section>
</div>

<!-- iframe の中身(srcdoc に入れる HTML)。template の中なので、ここでは表示も実行もされない -->
<template id="child">
  <style>
    body { margin: 0; padding: 12px; font: 14px system-ui, sans-serif; background: #fef3c7; color: #78350f; }
    p { margin: 0 0 8px; }
    button { font: inherit; padding: 4px 10px; cursor: pointer; }
    form { display: flex; gap: 6px; margin-top: 8px; }
  </style>
  <p id="status">💤 スクリプトは動いていません</p>
  <button type="button" id="ping">親に話しかける</button>
  <form id="f" action="about:blank">
    <input name="msg" value="こんにちは">
    <button>送信</button>
  </form>
  <script>
    // 親ページへメッセージを送る(postMessage はオリジンが違っても使える)
    const send = (text) => parent.postMessage({ from: "sandbox-child", text }, "*");

    document.getElementById("status").textContent = "⚡ スクリプトが動きました";
    send("✅ スクリプトが実行された");

    // 親の DOM に触れるか試す
    try {
      send("🔓 親の DOM に触れた(見出し: " + parent.document.querySelector("h2").textContent + ")");
    } catch (e) {
      send("🔒 親の DOM には触れない(別オリジン扱い: " + e.name + ")");
    }

    document.getElementById("ping").addEventListener("click", () => {
      send("👋 ボタンのクリックが届いた");
    });

    // フォーム送信が許可されていないと、submit イベント自体が起きない
    document.getElementById("f").addEventListener("submit", (event) => {
      event.preventDefault();
      send("📨 フォーム送信できた: msg=" + new FormData(event.target).get("msg"));
    });
  </script>
</template>`,
    css: `.wrap {
  font-family: system-ui, sans-serif;
  max-width: 560px;
  margin: 0 auto;
  padding: 16px;
  color: #1f2937;
}
h2 { margin: 0 0 12px; }
h3 { margin: 0 0 10px; font-size: 1rem; }
.card {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 16px;
}
.check {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.9rem;
  cursor: pointer;
}
.check.main { font-weight: bold; margin-bottom: 8px; }
.tokens {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 16px;
  padding: 8px 12px;
  border-left: 3px solid #a78bfa;
  font-family: ui-monospace, monospace;
}
/* sandbox を付けないときはトークンを薄く */
.tokens.is-off { opacity: 0.35; pointer-events: none; }
.code {
  margin: 12px 0 0;
  padding: 10px 12px;
  background: #1f2937;
  color: #e5e7eb;
  border-radius: 8px;
  font-size: 0.8rem;
  white-space: pre-wrap;
  word-break: break-all;
}
.frame-box iframe {
  display: block;
  width: 100%;
  height: 130px;
  border: 2px dashed #f59e0b;
  border-radius: 8px;
  box-sizing: border-box;
}
.note { margin: 8px 0 0; font-size: 0.8rem; color: #6b7280; }
.log {
  margin: 0;
  padding-left: 1.4em;
  min-height: 2em;
  font-size: 0.85rem;
  line-height: 1.7;
}
.log .info { color: #6b7280; }`,
    js: `const useSandbox = document.getElementById("useSandbox");
const tokenBoxes = document.querySelectorAll("#tokens input");
const frameBox = document.getElementById("frameBox");
const code = document.getElementById("code");
const log = document.getElementById("log");

// template の中身を文字列として取り出す(これを srcdoc に渡す)
const childHTML = document.getElementById("child").innerHTML;

let frame = null;

function addLog(text, className) {
  const li = document.createElement("li");
  li.textContent = text;
  if (className) li.className = className;
  log.append(li);
}

// 選んだ設定で iframe を作り直す
function render() {
  const tokens = [...tokenBoxes].filter((b) => b.checked).map((b) => b.value);
  document.getElementById("tokens").classList.toggle("is-off", !useSandbox.checked);

  frame = document.createElement("iframe");
  frame.title = "sandbox の見本";
  if (useSandbox.checked) {
    // 値が空文字でも「sandbox あり(全部禁止)」になる
    frame.setAttribute("sandbox", tokens.join(" "));
  }
  frame.srcdoc = childHTML;

  // 2回目以降の load は「iframe の中で別ページへ移動した」合図
  let loads = 0;
  frame.addEventListener("load", () => {
    loads++;
    if (loads > 1) addLog("🚚 iframe が別ページへ移動した(フォームが本当に送信された)");
  });

  frameBox.replaceChildren(frame);

  const attr = useSandbox.checked ? ' sandbox="' + tokens.join(" ") + '"' : "";
  code.textContent = "<iframe" + attr + ' srcdoc="…"></iframe>';

  log.replaceChildren();
  addLog("🔁 iframe を作り直しました", "info");
}

// iframe からのメッセージを受け取る
window.addEventListener("message", (event) => {
  // 自分が作った iframe 以外からのメッセージは無視する
  if (!frame || event.source !== frame.contentWindow) return;
  if (event.data && event.data.from === "sandbox-child") addLog(event.data.text);
});

useSandbox.addEventListener("change", render);
tokenBoxes.forEach((b) => b.addEventListener("change", render));
render();`,
  },
  {
    id: "css-light-dark",
    title: "light-dark() と color-scheme — 明暗2色を1行で書き分ける",
    category: "CSS",
    level: "応用",
    modern: true,
    date: "2026-12-07",
    summary:
      "light-dark(明るい時の色, 暗い時の色) と書くだけで、ダークモードの色を1行にまとめられます。切り替えスイッチは color-scheme プロパティ。ページの一部だけ暗くすることもできます。",
    description:
      "light-dark() は、「ライトモードの色」と「ダークモードの色」を2つ並べて書ける CSS 関数です。これまでのダークモード対応では、通常の色を書いたあとに @media (prefers-color-scheme: dark) の中で同じ変数をもう一度書く必要があり、2か所に分かれた色の管理が面倒でした。light-dark(#ffffff, #1c2333) なら、対になる色が同じ行に並びます。どちらの色が選ばれるかを決めるのは color-scheme プロパティです。:root に color-scheme: light dark と書くと「このページは明暗どちらにも対応しています」という宣言になり、OS やブラウザの設定に合わせて色が選ばれます。この宣言を忘れると、OS がダークモードでも1つ目の色のままなので注意しましょう。color-scheme: dark のように片方だけを書けば、OS の設定に関係なくその配色に固定できます。つまり、手動のテーマ切り替えは color-scheme の値を変えるだけで作れます。さらに color-scheme は子孫に継承され、途中の要素で上書きもできるので、「ページは明るいまま、このカードだけ暗く」も1行です。color-scheme はスクロールバーや入力欄など、ブラウザ標準の部品の配色も一緒に切り替えてくれます。色どうしの light-dark() は2024年5月に主要ブラウザの対応がそろい、2026年11月に Baseline の Widely available になりました。画像やグラデーションを渡す書き方は後から追加されたものなので、使う前に対応状況を確認してください。",
    points: [
      "light-dark(ライトの色, ダークの色) の順に、色を2つ書く",
      ":root に color-scheme: light dark を書くのが前提。忘れるといつも1つ目の色になる",
      "color-scheme: light / dark と片方だけ書くと、OS の設定に関係なく固定できる",
      "color-scheme は要素ごとに上書きできるので、ページの一部だけ暗くするのも簡単",
      "入力欄やスクロールバーなど、ブラウザ標準の部品の配色も color-scheme に合わせて変わる",
      "切り替えられるのは色(と新しめのブラウザでは画像)だけ。余白や文字サイズも変えたいときは @media (prefers-color-scheme: dark) を使う",
    ],
    html: `<main class="wrap">
  <h2>🌗 light-dark() を試そう</h2>

  <fieldset class="switch">
    <legend>ページ全体の color-scheme</legend>
    <label><input type="radio" name="scheme" value="light dark" checked> OS に合わせる</label>
    <label><input type="radio" name="scheme" value="light"> ☀️ ライト</label>
    <label><input type="radio" name="scheme" value="dark"> 🌙 ダーク</label>
  </fieldset>
  <p class="now"><code id="code"></code></p>

  <div class="cards">
    <section class="card">
      <h3>ふつうのカード</h3>
      <p>ページ全体の設定についていきます。</p>
      <input type="text" aria-label="ふつうのカードの入力欄" placeholder="入力欄の色も変わる">
      <progress value="60" max="100" aria-label="進み具合の例"></progress>
    </section>

    <section class="card always-dark">
      <h3>いつもダークなカード</h3>
      <p>color-scheme: dark を上書きしています。</p>
      <input type="text" aria-label="ダークなカードの入力欄" placeholder="ここはずっと暗い">
      <progress value="60" max="100" aria-label="進み具合の例"></progress>
    </section>
  </div>
</main>`,
    css: `/* ① 明暗どちらにも対応していると宣言する */
:root {
  color-scheme: light dark;

  /* ② 対になる色を1行に並べる(左がライト、右がダーク) */
  --bg: light-dark(#f4f6fb, #10141f);
  --surface: light-dark(#ffffff, #1c2333);
  --text: light-dark(#1f2937, #e8ecf6);
  --sub: light-dark(#566176, #a9b4ca);
  --line: light-dark(#d5dbe8, #38425a);
  --accent: light-dark(#3b5bdb, #9db2ff);
}

/* ③ 一部だけ固定したいときは color-scheme を上書き */
.always-dark {
  color-scheme: dark;
}

body {
  margin: 0;
  padding: 16px;
  font-family: system-ui, sans-serif;
  background: var(--bg);
  color: var(--text);
}
.wrap {
  max-width: 560px;
  margin: 0 auto;
}
h2 {
  margin: 0 0 12px;
  font-size: 1.3rem;
}
.switch {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 16px;
  margin: 0;
  padding: 10px 14px;
  border: 1px solid var(--line);
  border-radius: 10px;
}
.switch label {
  cursor: pointer;
}
.now {
  margin: 12px 0;
  color: var(--accent);
}
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 14px;
}
.card {
  padding: 16px;
  background: var(--surface);
  color: var(--text);
  border: 1px solid var(--line);
  border-radius: 14px;
}
.card h3 {
  margin: 0 0 6px;
  font-size: 1rem;
  color: var(--accent);
}
.card p {
  margin: 0 0 12px;
  font-size: 0.88rem;
  color: var(--sub);
}
.card input,
.card progress {
  box-sizing: border-box;
  width: 100%;
}
.card input {
  margin-bottom: 10px;
  padding: 6px 8px;
  font: inherit;
  font-size: 0.88rem;
}`,
    js: `const root = document.documentElement;
const code = document.getElementById("code");
const radios = document.querySelectorAll('input[name="scheme"]');

// JS の仕事は color-scheme の値を変えるだけ。色の計算は CSS におまかせ!
function apply(value) {
  root.style.colorScheme = value;
  code.textContent = ":root { color-scheme: " + value + "; }";
}

radios.forEach((radio) => {
  radio.addEventListener("change", () => apply(radio.value));
});

apply("light dark");`,
  },
  {
    id: "js-keyboard-events",
    title: "キーボードイベント — keydown と event.key で矢印キー・Enter に反応する",
    category: "JS",
    level: "基礎",
    date: "2026-12-08",
    summary:
      "押されたキーを event.key で調べて、矢印キーで動くキャラクターと Enter で追加できるメモを作ります。日本語入力の「変換確定 Enter」で誤送信しないコツも。",
    description:
      "キーが押されると keydown、離されると keyup イベントが発生します。どのキーかは event.key(入力される文字やキーの名前)で調べるのが基本で、キーボード上の物理的な位置を知りたいときは event.code を使います。たとえば Shift を押しながら A キーを押すと、一般的な配列では key は \"A\"、code は \"KeyA\" です。古い記事でよく見る keyCode は非推奨なので、新しいコードでは原則 key か code を選びましょう。もうひとつ、日本語のサイトで大切なのが変換中の Enter です。漢字変換を確定する Enter でも keydown は発生するため、event.isComposing を確認しないと「変換を確定しただけなのに送信された!」という事故が起きます。",
    points: [
      "event.key は「何のキーか」(\"a\"・\"Enter\"・\"ArrowUp\")、event.code は「どの位置のキーか」(\"KeyA\")。文字やショートカットの判定は key、WASD 移動のように位置が大事なゲーム操作は code が向いている",
      "矢印キーにはスクロールという標準の動作がある。自分で使うときだけ event.preventDefault() で止め、Ctrl / Alt / ⌘ との組み合わせはブラウザの操作を奪わないよう手を出さない",
      "Enter で送信する入力欄では event.isComposing が true なら何もしない。Safari では変換確定の Enter で false になることがあるため、例外的に keyCode === 229 も一緒に確認するのが定番",
      "keydown はフォーカスのある要素で発生し、親へ伝わっていく。div で受け取りたいときは tabindex=\"0\" を付けてフォーカスできるようにする",
    ],
    html: `<section class="panel">
  <h2>① 矢印キーで動かす</h2>
  <p class="hint">下の枠をクリック(または Tab で選択)してから、矢印キーを押してみよう</p>
  <div class="field" id="field" tabindex="0" role="group" aria-label="矢印キーでネコを動かす枠">
    <span class="cat" id="cat">🐱</span>
  </div>
</section>

<section class="panel">
  <h2>② Enter でメモを追加</h2>
  <label for="memo">日本語を変換して、確定の Enter では追加されないことを確認!</label>
  <input id="memo" type="text" placeholder="例:牛乳を買う" autocomplete="off">
  <ul id="list"></ul>
</section>

<section class="panel">
  <h2>最後に押したキー</h2>
  <dl class="log">
    <div><dt>key</dt><dd id="logKey">—</dd></div>
    <div><dt>code</dt><dd id="logCode">—</dd></div>
    <div><dt>isComposing</dt><dd id="logComposing">—</dd></div>
  </dl>
</section>`,
    css: `body {
  margin: 0;
  padding: 16px;
  font-family: system-ui, sans-serif;
  color: #1e293b;
  background: #f1f5f9;
}
.panel {
  max-width: 420px;
  margin: 0 auto 14px;
  padding: 14px 16px;
  border-radius: 12px;
  background: #fff;
}
h2 {
  margin: 0 0 6px;
  font-size: 1rem;
}
.hint,
label {
  display: block;
  margin: 0 0 10px;
  font-size: 0.82rem;
  color: #475569;
}
.field {
  /* 1マス 40px × 横7マス・縦4マス */
  position: relative;
  width: 280px;
  height: 160px;
  margin: 0 auto;
  border-radius: 8px;
  background: repeating-conic-gradient(#dcfce7 0 25%, #bbf7d0 0 50%) 0 0 / 80px 80px;
}
/* フォーカス中 = キー操作を受け付けている合図 */
.field:focus {
  outline: 3px solid #2563eb;
  outline-offset: 3px;
}
.cat {
  position: absolute;
  top: 0;
  left: 0;
  width: 40px;
  font-size: 26px;
  line-height: 40px;
  text-align: center;
  transition: translate 0.12s;
}
input {
  box-sizing: border-box;
  width: 100%;
  padding: 8px 10px;
  border: 1px solid #64748b;
  border-radius: 8px;
  font: inherit;
}
ul {
  margin: 10px 0 0;
  padding-left: 1.4em;
  overflow-wrap: anywhere;
}
.log {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  margin: 0;
  text-align: center;
}
.log dt {
  font-size: 0.75rem;
  color: #475569;
}
.log dd {
  margin: 4px 0 0;
  font-family: monospace;
  font-weight: bold;
}`,
    js: `// ① 矢印キーで動かす -------------------------------
const field = document.getElementById("field");
const cat = document.getElementById("cat");
const COLS = 7;
const ROWS = 4;
let x = 3;
let y = 1;

// キーの名前 → [横の移動, 縦の移動]
const moves = new Map([
  ["ArrowUp", [0, -1]],
  ["ArrowDown", [0, 1]],
  ["ArrowLeft", [-1, 0]],
  ["ArrowRight", [1, 0]],
]);

function draw() {
  cat.style.translate = x * 40 + "px " + y * 40 + "px";
}

field.addEventListener("keydown", (event) => {
  // Alt+← (戻る)など、ブラウザの操作は邪魔しない
  if (event.ctrlKey || event.altKey || event.metaKey) return;

  const move = moves.get(event.key);
  if (!move) return; // 矢印キー以外は何もしない

  event.preventDefault(); // 矢印キーでページがスクロールするのを止める
  x = Math.min(COLS - 1, Math.max(0, x + move[0]));
  y = Math.min(ROWS - 1, Math.max(0, y + move[1]));
  draw();
});

// ② Enter でメモを追加 -----------------------------
const memo = document.getElementById("memo");
const list = document.getElementById("list");

memo.addEventListener("keydown", (event) => {
  // 日本語の変換中なら無視(229 は Safari 対策)
  if (event.isComposing || event.keyCode === 229) return;
  if (event.key !== "Enter") return;

  const text = memo.value.trim();
  if (text === "") return;

  const li = document.createElement("li");
  li.textContent = text;
  list.append(li);
  memo.value = "";
});

// 押されたキーの情報を表示 -------------------------
document.addEventListener("keydown", (event) => {
  // スペースキーの key は " " なので、見えるように言いかえる
  document.getElementById("logKey").textContent =
    event.key === " " ? "(スペース)" : event.key;
  document.getElementById("logCode").textContent = event.code || "(なし)";
  document.getElementById("logComposing").textContent = event.isComposing;
});

draw();`,
  },
  {
    id: "css-linear-easing",
    title: "linear() — 弾む・バネのような動きを CSS だけで作る",
    category: "CSS",
    level: "応用",
    modern: true,
    difficulty: 3,
    date: "2026-12-10",
    summary:
      "イージング関数(動きの速さの変化を決める関数)の linear() に、通る点をいくつも並べると、ボールが弾む動きやバネの揺れを CSS だけで作れます。",
    description:
      "transition や animation の「速さの変化」は、ease や cubic-bezier() で決めます。でも cubic-bezier() は1本のなめらかな曲線なので、何度も跳ね返るバウンドや、行き過ぎて戻るのをくり返すバネの動きは作れませんでした。linear() は、進み具合(0 が始まり、1 が終わり)の点をカンマで並べ、そのあいだを直線でつなぐ関数です。点を細かく並べれば、折れ線がなめらかな曲線のように見え、どんな形の動きでも近似(近い形でまねること)できます。1 より大きい値も書けるので、「ゴールを少し通り過ぎてから戻る」動きも作れます。MDN では、linear() は 2023年12月から主要ブラウザで使える Baseline(主要なブラウザで使えるようになった目印)の「Widely available」と表示されています。",
    points: [
      "linear(0, 0.25, 1) のように、進み具合の点を2つ以上並べる。% を書かない点は、時間の上で等しい間隔に置かれる",
      "点のあとに % を書くと「その時刻に、その進み具合」と指定できる。% を2つ書く(0.5 25% 75%)と、そのあいだは止まる",
      "1 を超える値や 0 より小さい値も書ける。行き過ぎて戻る「バネ」の動きはこれで作る",
      "点の数が少ないとカクカクする。複雑な形は、関数のグラフから点を作るツール(Linear Easing Generator など)で作るのが現実的",
      "動きが苦手な人のために、prefers-reduced-motion(動きを減らす設定)のときは、弾みを止めてあげる",
    ],
    html: `<p class="hint">「スタート」を押すと、5つのボールが同じ 1.6 秒で右へ動きます。速さの変化だけがちがいます。</p>

<div class="stage" id="stage">
  <div class="row">
    <span class="name">linear</span>
    <div class="lane"><span class="ball b-linear"></span></div>
  </div>
  <div class="row">
    <span class="name">ease-out</span>
    <div class="lane"><span class="ball b-ease"></span></div>
  </div>
  <div class="row">
    <span class="name">止まって進む</span>
    <div class="lane"><span class="ball b-steps"></span></div>
  </div>
  <div class="row">
    <span class="name">バウンド</span>
    <div class="lane"><span class="ball b-bounce"></span></div>
  </div>
  <div class="row">
    <span class="name">バネ</span>
    <div class="lane"><span class="ball b-spring"></span></div>
  </div>
</div>

<button type="button" id="go">スタート</button>
<p class="support" id="support"></p>`,
    css: `/* 弾む・バネの点の並び。くり返し使うので変数にしておく */
:root {
  --bounce: linear(
    0, 0.016 4.5%, 0.063 9.1%, 0.141 13.6%, 0.25 18.2%, 0.391 22.7%,
    0.563 27.3%, 0.766 31.8%, 1 36.4%, 0.861 42.4%, 0.778 48.5%,
    0.75 54.5%, 0.778 60.6%, 0.861 66.7%, 1 72.7%, 0.953 77.3%,
    0.938 81.8%, 0.953 86.4%, 1 90.9%, 0.986 93.9%, 0.986 97%, 1
  );
  /* 1 を超える値 = ゴールを通り過ぎてから戻る */
  --spring: linear(
    0, 0.476, 1, 1.287, 1.301, 1.158, 1, 0.913, 0.909, 0.952, 1,
    1.026, 1.027, 1.014, 1, 0.992, 0.992, 0.996, 1, 1.002, 1
  );
}

body {
  margin: 0;
  padding: 16px;
  font-family: system-ui, sans-serif;
  color: #1e293b;
  background: #f8fafc;
}
.hint {
  margin: 0 0 12px;
  font-size: 0.85rem;
  color: #475569;
}
.stage {
  display: grid;
  gap: 8px;
  padding: 12px;
  border-radius: 12px;
  background: #fff;
}
.row {
  display: grid;
  grid-template-columns: 6.5em 1fr;
  align-items: center;
  gap: 8px;
}
.name {
  font-size: 0.8rem;
  font-weight: bold;
}
.lane {
  /* 中のボールが、レーンの幅を基準に動けるようにする */
  container-type: inline-size;
  height: 32px;
  border-radius: 16px;
  background: #e2e8f0;
}
.ball {
  display: block;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #6366f1;
  transition: translate 1.6s linear;
}
/* 100cqi = レーンの幅。そこからボール1つ分を引いた所がゴール */
.stage.go .ball {
  translate: calc(100cqi - 32px) 0;
}

.b-ease   { background: #0ea5e9; transition-timing-function: ease-out; }
/* 25% の時刻で半分まで → 75% まで止まる → 最後まで */
.b-steps  { background: #14b8a6; transition-timing-function: linear(0, 0.5 25% 75%, 1); }
.b-bounce { background: #f97316; transition-timing-function: var(--bounce); }
.b-spring { background: #ec4899; transition-timing-function: var(--spring); }

button {
  margin-top: 12px;
  padding: 8px 20px;
  border: 0;
  border-radius: 8px;
  background: #1e293b;
  color: #fff;
  font: inherit;
  cursor: pointer;
}
.support {
  font-size: 0.8rem;
  color: #475569;
}

/* 動きを減らす設定の人には、弾みもバネも使わない */
@media (prefers-reduced-motion: reduce) {
  .ball {
    transition-timing-function: ease-out !important;
  }
}`,
    js: `const stage = document.getElementById("stage");
const go = document.getElementById("go");

go.addEventListener("click", () => {
  // クラスを付けたり外したりして、行きと帰りをくり返す
  const moving = stage.classList.toggle("go");
  go.textContent = moving ? "もどす" : "スタート";
});

// このブラウザが linear() に対応しているかを調べて表示する
const ok = CSS.supports("transition-timing-function", "linear(0, 1)");
document.getElementById("support").textContent = ok
  ? "このブラウザは linear() に対応しています。"
  : "このブラウザは linear() に対応していないため、ふつうの動きになります。";`,
  },
  {
    id: "js-page-visibility",
    title: "Page Visibility API — タブを離れたら、スライドやタイマーを止める",
    category: "JS",
    level: "基礎",
    date: "2026-12-11",
    summary:
      "ほかのタブへ移ったり、ウィンドウをしまったりして、ページが見えなくなった瞬間を visibilitychange イベントで知り、むだな動きを止めます。",
    description:
      "Page Visibility API(ページが今、人に見えているかどうかを教えてくれるブラウザの機能)を使うと、「このページは見られているか」を JavaScript で調べられます。document.visibilityState は、見えているときは \"visible\"、ほかのタブに切り替えた・ウィンドウを最小化した・画面が消えた、などで見えないときは \"hidden\" になります。document.hidden は、見えないときに true になる、より簡単な書き方です。見え方が変わるたびに、document で visibilitychange イベントが起きます。これを使うと、見られていないあいだだけ、自動で進むスライドや、動画・音、サーバーへの定期的な問い合わせを止められます。電池や通信のむだを減らせて、戻ってきた人が「見ていないうちに進んでしまった」と困ることもなくなります。MDN では Page Visibility API は Baseline(主要なブラウザで使えるようになった目印)の「Widely available」で、2015年7月から各ブラウザで使えると表示されています。",
    points: [
      "見えているかは document.visibilityState(\"visible\" か \"hidden\")か、document.hidden(true / false)で調べる",
      "見え方が変わると、document で visibilitychange イベントが起きる。イベントには新しい状態が入っていないので、中で visibilityState を読む",
      "ほかのタブへの切り替え、ウィンドウの最小化、画面が消えたとき、別のページへ移るときやタブを閉じるときに hidden になる",
      "見えないタブでは、ブラウザが setTimeout などのタイマーをわざと遅らせることがある。時間は「回数を数える」より「時刻の差」で計る",
      "hidden になる瞬間は、ページが確実に気づける最後の機会。保存や記録はここで行う",
    ],
    html: `<p class="hint">このページを開いたまま、ほかのタブへ切り替えたり、ウィンドウをしまったりしてから戻ってきてください。</p>

<div class="panel">
  <p>いまの状態: <strong id="state">-</strong></p>
  <dl class="times">
    <div><dt>開いてからの時間</dt><dd><span id="total">0.0</span> 秒</dd></div>
    <div><dt>見ていた時間</dt><dd><span id="watched">0.0</span> 秒</dd></div>
  </dl>
</div>

<div class="slides">
  <p class="slide is-current">スライド 1 — 見ているあいだだけ進みます</p>
  <p class="slide">スライド 2 — 2秒ごとに切り替わります</p>
  <p class="slide">スライド 3 — タブを離れると止まります</p>
  <p class="slide">スライド 4 — 戻ってくると続きから</p>
</div>

<h2>できごとの記録</h2>
<ol id="log" class="log"></ol>`,
    css: `body {
  margin: 0;
  padding: 16px;
  font-family: system-ui, sans-serif;
  color: #1e293b;
  background: #f8fafc;
}
.hint {
  margin: 0 0 12px;
  font-size: 0.85rem;
  color: #475569;
}
.panel {
  padding: 12px 16px;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 1px 3px rgb(0 0 0 / 0.08);
}
.panel p {
  margin: 0 0 8px;
}
.times {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin: 0;
}
.times div {
  padding: 8px;
  border-radius: 8px;
  background: #eef2ff;
  text-align: center;
}
.times dt {
  font-size: 0.75rem;
  color: #475569;
}
.times dd {
  margin: 4px 0 0;
  font-size: 1.4rem;
  font-weight: bold;
  font-variant-numeric: tabular-nums;
}
.slides {
  margin-top: 12px;
}
.slide {
  display: none;
  margin: 0;
  padding: 20px 16px;
  border-radius: 12px;
  background: #0ea5e9;
  color: #fff;
  font-weight: bold;
}
/* いまのスライドだけを見せる */
.slide.is-current {
  display: block;
}
h2 {
  margin: 16px 0 4px;
  font-size: 0.9rem;
}
.log {
  margin: 0;
  padding-left: 1.4em;
  font-size: 0.8rem;
  color: #334155;
}`,
    js: `const stateEl = document.getElementById("state");
const totalEl = document.getElementById("total");
const watchedEl = document.getElementById("watched");
const logEl = document.getElementById("log");
const slides = document.querySelectorAll(".slide");

// 時間は「回数を数える」のではなく「時刻の差」で計る。
// 見えないタブでは、タイマーが遅らされることがあるため。
const openedAt = performance.now();
let watchedMs = 0; // これまでに見ていた時間の合計
let visibleSince = document.hidden ? null : performance.now();

function watchedNow() {
  if (visibleSince === null) return watchedMs;
  return watchedMs + (performance.now() - visibleSince);
}

setInterval(() => {
  totalEl.textContent = ((performance.now() - openedAt) / 1000).toFixed(1);
  watchedEl.textContent = (watchedNow() / 1000).toFixed(1);
}, 100);

// 自動で進むスライド
let current = 0;
let slideTimer = null;

function nextSlide() {
  slides[current].classList.remove("is-current");
  current = (current + 1) % slides.length;
  slides[current].classList.add("is-current");
}
function startSlides() {
  if (slideTimer === null) slideTimer = setInterval(nextSlide, 2000);
}
function stopSlides() {
  clearInterval(slideTimer);
  slideTimer = null;
}

function addLog(text) {
  const li = document.createElement("li");
  li.textContent = new Date().toLocaleTimeString("ja-JP") + " " + text;
  logEl.prepend(li);
}

// 見え方が変わるたびに呼ばれる
document.addEventListener("visibilitychange", () => {
  stateEl.textContent = document.visibilityState;
  if (document.hidden) {
    watchedMs = watchedNow();
    visibleSince = null;
    stopSlides();
    addLog("hidden … 見えなくなったので、スライドを止めました");
  } else {
    visibleSince = performance.now();
    startSlides();
    addLog("visible … また見えるようになったので、続きから再開しました");
  }
});

// はじめの状態
stateEl.textContent = document.visibilityState;
if (!document.hidden) startSlides();
addLog(document.visibilityState + " … ページを開きました");`,
  },
  {
    id: "html-svg-icon-sprite",
    title: "インライン SVG アイコン — symbol と use で、1回描いた絵を何度も使う",
    category: "HTML",
    level: "応用",
    date: "2026-12-12",
    summary:
      "アイコンの絵を <symbol> に1回だけ描き、<use href=\"#名前\"> で好きな所に呼び出します。色は CSS の color、大きさは width と height で、文字と同じように変えられます。",
    description:
      "SVG(点の位置や線で絵を表す画像の形式。拡大してもぼやけない)は、HTML の中に <svg> タグとして直接書けます。これをインライン SVG と呼びます。ボタンやメニューのアイコンを作るとき、現場でよく使われるのが「スプライト」と呼ばれる書き方です。ページのどこかに見えない <svg> を1つ置き、その中に <symbol id=\"icon-star\" viewBox=\"0 0 24 24\"> のようにアイコンの絵を1つずつ描いておきます。MDN によると、<symbol> は、それだけでは画面に描かれない「絵のひな形」で、<use> から呼ばれたときにだけ表示されます。使う場所には <svg><use href=\"#icon-star\"></use></svg> と書くだけです。<use> は、href で指した要素を、その場に複製したように表示します。絵の線や塗りを fill=\"currentColor\" や stroke=\"currentColor\" にしておくと、アイコンは、まわりの文字の色(CSS の color)と同じ色になります。だから、ボタンの文字色を変えるだけで、アイコンの色もいっしょに変わります。viewBox は「絵を描いた座標の範囲」で、これがあるので、width と height を変えても絵がつぶれずに拡大・縮小されます。MDN では <symbol> と <use> は Baseline(主要なブラウザで使えるようになった目印)の「Widely available」で、2015年7月から各ブラウザで使えると表示されています。",
    points: [
      "<symbol> は「絵のひな形」。それだけでは表示されず、<use href=\"#id\"> で呼んだ所にだけ描かれる",
      "viewBox=\"0 0 24 24\" は、絵を描いた座標の範囲。これがあるので、width と height を変えてもきれいに拡大・縮小できる",
      "fill や stroke を currentColor にすると、CSS の color と同じ色になる。ボタンの文字色を変えればアイコンも変わる",
      "飾りのアイコンには aria-hidden=\"true\" を付けて、スクリーンリーダーに読ませない。アイコンだけのボタンには aria-label で名前を付ける",
      "昔の書き方の xlink:href は SVG 2 で非推奨。いまは href を使う",
    ],
    html: `<!-- ① アイコンの絵を1回だけ描いておく(この svg 自体は見えない) -->
<svg class="sprite" aria-hidden="true">
  <symbol id="icon-star" viewBox="0 0 24 24">
    <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"
      fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
  </symbol>
  <symbol id="icon-heart" viewBox="0 0 24 24">
    <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"
      fill="currentColor" />
  </symbol>
  <symbol id="icon-home" viewBox="0 0 24 24">
    <path d="M4 11l8-7 8 7v9h-5v-6h-6v6H4z"
      fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
  </symbol>
</svg>

<!-- ② 使いたい所で <use> で呼び出す -->
<h2>文字といっしょに使う</h2>
<p class="row">
  <button type="button" class="btn">
    <svg class="icon" aria-hidden="true"><use href="#icon-home"></use></svg>
    ホーム
  </button>
  <button type="button" class="btn btn-pink">
    <svg class="icon" aria-hidden="true"><use href="#icon-heart"></use></svg>
    すき
  </button>
  <!-- アイコンだけのボタンには、aria-label で名前を付ける -->
  <button type="button" class="btn btn-round" id="fav" aria-label="お気に入り" aria-pressed="false">
    <svg class="icon" aria-hidden="true"><use href="#icon-star"></use></svg>
  </button>
</p>

<h2>色と大きさを変えてみる</h2>
<p class="row">
  <label>色 <input type="color" id="color" value="#7c3aed"></label>
  <label>大きさ <input type="range" id="size" min="16" max="64" value="32"></label>
</p>
<p class="big" id="big">
  <svg class="icon" aria-hidden="true"><use href="#icon-star"></use></svg>
  <svg class="icon" aria-hidden="true"><use href="#icon-heart"></use></svg>
  <svg class="icon" aria-hidden="true"><use href="#icon-home"></use></svg>
</p>
<p class="note" id="note"></p>`,
    css: `body {
  margin: 0;
  padding: 16px;
  font-family: system-ui, sans-serif;
  color: #1e293b;
  background: #f8fafc;
}
/* スプライト用の svg は場所をとらないように消しておく */
.sprite {
  position: absolute;
  width: 0;
  height: 0;
  overflow: hidden;
}
h2 {
  margin: 16px 0 8px;
  font-size: 0.95rem;
}
.row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin: 0;
}
/* アイコンの大きさは、まわりの文字の大きさ(1em)に合わせる */
.icon {
  width: 1.2em;
  height: 1.2em;
  vertical-align: -0.2em;
}
.btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border: 2px solid currentColor;
  border-radius: 999px;
  background: #fff;
  color: #0369a1;
  font: inherit;
  cursor: pointer;
  transition: color 0.2s, background 0.2s;
}
/* 文字色を変えるだけで、アイコンの色もいっしょに変わる */
.btn:hover {
  color: #fff;
  background: #0369a1;
}
.btn-pink {
  color: #db2777;
}
.btn-pink:hover {
  background: #db2777;
}
.btn-round {
  padding: 8px;
  color: #a16207;
}
/* 押されている間は、星を塗りつぶす */
.btn-round[aria-pressed="true"] {
  background: #fde047;
}
.big {
  display: flex;
  gap: 12px;
  margin: 12px 0 0;
  font-size: 32px;
  color: #7c3aed;
}
.note {
  font-size: 0.8rem;
  color: #475569;
}`,
    js: `const fav = document.getElementById("fav");
const big = document.getElementById("big");
const note = document.getElementById("note");

// お気に入りボタン: 押すたびに aria-pressed を切り替える
fav.addEventListener("click", () => {
  const on = fav.getAttribute("aria-pressed") === "true";
  fav.setAttribute("aria-pressed", String(!on));
});

// 色: CSS の color を変えるだけ。currentColor のおかげで絵の色も変わる
document.getElementById("color").addEventListener("input", (e) => {
  big.style.color = e.target.value;
  show();
});

// 大きさ: font-size を変えると、1.2em で決めたアイコンも大きくなる
document.getElementById("size").addEventListener("input", (e) => {
  big.style.fontSize = e.target.value + "px";
  show();
});

function show() {
  const uses = document.querySelectorAll("use").length;
  const symbols = document.querySelectorAll("symbol").length;
  note.textContent =
    "絵を描いたのは " + symbols + " 回だけ。<use> で " + uses + " か所に表示しています。" +
    "(color: " + getComputedStyle(big).color + " / font-size: " + getComputedStyle(big).fontSize + ")";
}
show();`,
  },
  {
    id: "css-length-units",
    title: "CSS の長さの単位 — px・%・em・rem・vw は「何を基準にするか」がちがう",
    category: "CSS",
    level: "基礎",
    date: "2026-12-13",
    summary:
      "同じ「幅 10」でも、px・%・em・rem・vw では基準がちがいます。スライダーで文字の大きさや箱の幅を変えて、どの単位がどう動くかを目で見てくらべます。",
    description:
      "CSS で大きさを書くときは、数字のあとに単位を付けます。MDN では、単位は大きく2つに分けて説明されています。1つは絶対単位(何にも合わせず、いつも同じ大きさの単位)で、画面ではほぼ px だけを使います。px は CSS ピクセルで、MDN によると 1px は 1インチの 96分の1 と決められています。高い解像度の画面では、1px が画面の点(物理ピクセル)いくつ分にもなるので、「画面の点1つ」と同じとは限りません。もう1つは相対単位(ほかの何かを基準にする単位)です。em は、その要素の文字の大きさ(font-size)が基準です。ただし font-size そのものに em を書いたときは、親の文字の大きさが基準になります。rem は、ルート要素(ふつうは <html>)の文字の大きさが基準です。MDN によると、ブラウザの初めの文字の大きさは 16px のことが多いものの、使う人の設定で変わります。vw と vh は、ビューポート(ページが表示されている範囲)の幅と高さの 1% です。% は単位ではなく割合で、たとえば width に書くと、親の幅の何 % かになります。どれを使うかは「何に合わせて大きさを変えたいか」で選びます。",
    points: [
      "px は、何にも合わせない絶対単位。1px は 1インチの 96分の1 で、画面の点1つとは限らない",
      "em は、その要素の文字の大きさが基準。font-size に書いたときだけ、親の文字の大きさが基準になる",
      "rem は、<html> の文字の大きさが基準。入れ子にしても大きさが積み重ならない",
      "% は親が基準(width なら親の幅)。vw と vh は、ビューポートの幅と高さの 1%",
      "0 のときは単位を省略して 0 と書ける",
    ],
    html: `<div class="controls">
  <label>&lt;html&gt; の文字の大きさ
    <input type="range" id="root" min="10" max="24" value="16">
    <output id="rootOut">16px</output>
  </label>
  <label>親の箱の文字の大きさ
    <input type="range" id="parentFont" min="10" max="30" value="20">
    <output id="parentFontOut">20px</output>
  </label>
  <label>親の箱の幅
    <input type="range" id="parentWidth" min="40" max="100" value="100">
    <output id="parentWidthOut">100%</output>
  </label>
</div>

<!-- 親の箱。この中の5本のバーは、どれも「幅 ○○」としか書いていない -->
<div class="parent" id="parent">
  <div class="bar px"><span>width: 160px</span></div>
  <div class="bar pct"><span>width: 50%</span></div>
  <div class="bar em"><span>width: 8em</span></div>
  <div class="bar rem"><span>width: 10rem</span></div>
  <div class="bar vw"><span>width: 40vw</span></div>
</div>

<h2>入れ子にすると…(font-size: 1.2em と 1.2rem)</h2>
<div class="nest-row">
  <ul class="nest ems">
    <li>em 1段目
      <ul><li>em 2段目
        <ul><li>em 3段目</li></ul>
      </li></ul>
    </li>
  </ul>
  <ul class="nest rems">
    <li>rem 1段目
      <ul><li>rem 2段目
        <ul><li>rem 3段目</li></ul>
      </li></ul>
    </li>
  </ul>
</div>`,
    css: `html {
  font-size: 16px; /* rem の基準。スライダーで変わる */
}
body {
  margin: 0;
  padding: 14px;
  font-family: system-ui, sans-serif;
  color: #1e293b;
  background: #f8fafc;
}
.controls {
  display: grid;
  gap: 6px;
  margin-bottom: 12px;
  font-size: 13px; /* 操作パネルは px で固定して、動かないようにする */
}
.controls label {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.controls output {
  min-width: 3.5em;
  font-weight: bold;
}

/* 親の箱: 文字の大きさと幅はスライダーで変わる */
.parent {
  width: 100%;
  font-size: 20px;
  padding: 8px;
  border: 2px dashed #94a3b8;
  border-radius: 10px;
  box-sizing: border-box;
}
.bar {
  height: 30px;
  margin: 6px 0;
  border-radius: 6px;
  color: #fff;
  overflow: hidden;
  white-space: nowrap;
}
.bar span {
  display: inline-block;
  padding: 6px 8px;
  font-size: 12px; /* ラベルの文字は固定 */
}
.px  { width: 160px; background: #64748b; }
.pct { width: 50%;   background: #0ea5e9; }
.em  { width: 8em;   background: #f97316; } /* 親の箱の文字の大きさ × 8 */
.rem { width: 10rem; background: #8b5cf6; } /* <html> の文字の大きさ × 10 */
.vw  { width: 40vw;  background: #10b981; } /* ビューポートの幅の 40% */

h2 {
  margin: 16px 0 6px;
  font-size: 15px;
}
.nest-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}
.nest {
  margin: 0;
  padding-left: 1.2em;
  font-size: 14px;
}
.nest ul {
  padding-left: 1.2em;
}
/* em は「親の文字の大きさ × 1.2」なので、段が深くなるほど大きくなる */
.ems li {
  font-size: 1.2em;
  color: #c2410c;
}
/* rem は「<html> の文字の大きさ × 1.2」なので、何段でも同じ */
.rems li {
  font-size: 1.2rem;
  color: #6d28d9;
}`,
    js: `const root = document.getElementById("root");
const parentFont = document.getElementById("parentFont");
const parentWidth = document.getElementById("parentWidth");
const parent = document.getElementById("parent");

function update() {
  document.documentElement.style.fontSize = root.value + "px";
  parent.style.fontSize = parentFont.value + "px";
  parent.style.width = parentWidth.value + "%";

  document.getElementById("rootOut").textContent = root.value + "px";
  document.getElementById("parentFontOut").textContent = parentFont.value + "px";
  document.getElementById("parentWidthOut").textContent = parentWidth.value + "%";

  // ブラウザが計算した、本当の幅(px)をラベルに書き足す
  document.querySelectorAll(".bar").forEach((bar) => {
    const label = bar.querySelector("span");
    const rule = label.dataset.rule || label.textContent;
    label.dataset.rule = rule;
    label.textContent = rule + " → " + Math.round(bar.getBoundingClientRect().width) + "px";
  });
}

[root, parentFont, parentWidth].forEach((input) => input.addEventListener("input", update));
// vw はビューポートの幅で変わるので、窓の大きさが変わったときも計算し直す
addEventListener("resize", update);
update();`,
  },
  {
    id: "js-promise-with-resolvers",
    title: "Promise.withResolvers() — 「あとで答えを出す約束」を外から決着させる",
    category: "JS",
    level: "応用",
    modern: true,
    difficulty: 3,
    date: "2026-12-14",
    summary:
      "Promise.withResolvers() を使うと、Promise と、それを決着させる resolve・reject の関数を、いっしょに受け取れます。「ボタンが押されるまで待つ」「確認ダイアログの答えを await で待つ」が、入れ子の少ないコードで書けます。",
    description:
      "Promise(あとで結果が出る処理を表す JavaScript のオブジェクト)は、ふつう new Promise((resolve, reject) => { ... }) のように作り、決着させる関数 resolve(成功で終わらせる)と reject(失敗で終わらせる)は、かっこの中でしか使えません。ところが「ボタンが押されたら終わらせたい」のように、決着させる場所が Promise を作る場所と離れていることがよくあります。そのため、let resolve; と外に変数を用意して、中で入れ替える書き方が広く使われてきました。Promise.withResolvers() は、この書き方を1行にしたものです。MDN によると、戻り値は promise・resolve・reject の3つを持つふつうのオブジェクトで、外に let を用意する書き方とまったく同じ働きをします。MDN では Baseline の「Widely available」とされ、2024年3月から主なブラウザで使えるようになっています。この見本では、<dialog> を使った確認ダイアログの答えを await で待つ関数、「次へ」が押されるまで待つ関数、時間切れで reject する関数を作ります。",
    points: [
      "const { promise, resolve, reject } = Promise.withResolvers(); で、Promise と決着させる関数をまとめて受け取れる",
      "これまでの「外に let resolve を用意して、new Promise の中で入れ替える」書き方と同じ働き。入れ子が減って読みやすくなる",
      "resolve や reject を、ボタンのクリックやタイマーなど、ほかの場所から呼べる",
      "一度決着した Promise は、そのあと resolve や reject を呼んでも変わらない(2回目以降は無視される)",
      "古いブラウザも相手にするときは、if (!Promise.withResolvers) で確かめて、これまでの書き方に切り替える",
    ],
    html: `<section class="card">
  <h2>① 確認ダイアログの答えを await で待つ</h2>
  <button type="button" id="delete">メモを消す</button>
</section>

<section class="card">
  <h2>② 「次へ」が押されるまで待つ</h2>
  <p id="step">「はじめる」を押してね</p>
  <button type="button" id="start">はじめる</button>
  <button type="button" id="next" disabled>次へ</button>
</section>

<section class="card">
  <h2>③ 3秒以内に押さないと時間切れ(reject)</h2>
  <button type="button" id="ready">よーい</button>
  <button type="button" id="hit" disabled>押す!</button>
</section>

<h2>できごとの記録</h2>
<ol id="log" reversed></ol>

<dialog id="confirm">
  <p id="message"></p>
  <div class="row">
    <button type="button" id="yes">はい</button>
    <button type="button" id="no">いいえ</button>
  </div>
</dialog>`,
    css: `body {
  margin: 0;
  padding: 14px;
  font-family: system-ui, sans-serif;
  color: #1e293b;
  background: #f8fafc;
}
h2 {
  margin: 0 0 8px;
  font-size: 15px;
}
.card {
  margin-bottom: 12px;
  padding: 12px;
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  background: #fff;
}
.card p {
  margin: 0 0 8px;
}
button {
  padding: 8px 14px;
  border: 0;
  border-radius: 8px;
  background: #6366f1;
  color: #fff;
  font: inherit;
  cursor: pointer;
}
button:disabled {
  background: #cbd5e1;
  cursor: not-allowed;
}
#log {
  margin: 0;
  padding-left: 1.6em;
  font-size: 14px;
}
dialog {
  border: 0;
  border-radius: 12px;
  padding: 16px 20px;
  box-shadow: 0 10px 30px rgb(0 0 0 / 0.25);
}
dialog::backdrop {
  background: rgb(15 23 42 / 0.45);
}
.row {
  display: flex;
  gap: 8px;
  justify-content: flex-end;
}
#no {
  background: #64748b;
}`,
    js: `const log = document.getElementById("log");
function write(text) {
  const li = document.createElement("li");
  li.textContent = text;
  log.prepend(li);
}

if (!Promise.withResolvers) {
  write("このブラウザは Promise.withResolvers() に対応していません");
}

/* ① 確認ダイアログ ---------------------------------- */
const dialog = document.getElementById("confirm");
let answer = null; // いま待っている Promise の resolve

function askConfirm(text) {
  // promise と、それを決着させる resolve を、いっしょに受け取る
  const { promise, resolve } = Promise.withResolvers();
  answer = resolve; // ボタンのクリックで呼べるように、外に取っておく
  document.getElementById("message").textContent = text;
  dialog.showModal();
  return promise;
}
document.getElementById("yes").addEventListener("click", () => {
  dialog.close();
  answer(true);
});
document.getElementById("no").addEventListener("click", () => {
  dialog.close();
  answer(false);
});
// Esc キーで閉じたときは「いいえ」あつかい
dialog.addEventListener("cancel", () => answer(false));

document.getElementById("delete").addEventListener("click", async () => {
  write("確認しています…");
  const ok = await askConfirm("メモを消しますか?"); // 答えが出るまでここで待つ
  write(ok ? "はい → メモを消しました" : "いいえ → やめました");
});

/* ② 「次へ」が押されるまで待つ ------------------------- */
function waitForClick(button) {
  const { promise, resolve } = Promise.withResolvers();
  button.addEventListener("click", resolve, { once: true });
  return promise;
}

const step = document.getElementById("step");
const start = document.getElementById("start");
const next = document.getElementById("next");
start.addEventListener("click", async () => {
  start.disabled = true;
  next.disabled = false;
  for (let i = 1; i <= 3; i++) {
    step.textContent = "ステップ " + i + " / 3:「次へ」を押してね";
    await waitForClick(next); // 押されるまで、ループがここで止まる
    write("ステップ " + i + " を終えました");
  }
  step.textContent = "おしまい!もう一度「はじめる」も押せます";
  start.disabled = false;
  next.disabled = true;
});

/* ③ 時間切れで reject する ------------------------------ */
function waitWithTimeout(button, ms) {
  const { promise, resolve, reject } = Promise.withResolvers();
  const onClick = () => {
    clearTimeout(timer);
    resolve();
  };
  const timer = setTimeout(() => {
    button.removeEventListener("click", onClick);
    reject(new Error("時間切れ"));
  }, ms);
  button.addEventListener("click", onClick, { once: true });
  return promise;
}

const ready = document.getElementById("ready");
const hit = document.getElementById("hit");
ready.addEventListener("click", async () => {
  ready.disabled = true;
  hit.disabled = false;
  write("3秒以内に「押す!」を押してね");
  try {
    await waitWithTimeout(hit, 3000);
    write("まにあった!(resolve)");
  } catch (error) {
    write(error.message + "…(reject)");
  } finally {
    ready.disabled = false;
    hit.disabled = true;
  }
});`,
  },
  {
    id: "css-offset-path",
    title: "offset-path — 決めた道すじにそって要素を走らせる(モーションパス)",
    category: "CSS",
    level: "応用",
    date: "2026-12-15",
    summary:
      "offset-path で「道すじ」を決め、offset-distance で「道の上のどこにいるか」を決めると、要素を曲線にそって動かせます。offset-rotate で、進む向きに合わせて自動で回すこともできます。",
    description:
      "ふつうのアニメーションで要素を動かすときは、transform の translate などで「右へ何px、下へ何px」と位置を指定します。この方法だと、曲線にそって動かすには、たくさんのキーフレームが必要です。CSS のモーションパス(要素を、決めた道すじにそって動かす CSS のしくみ。仕様は Motion Path Module Level 1)を使うと、まず offset-path で道すじを決め、そのうえで offset-distance で「道の上のどこにいるか」を 0%(はじめ)〜 100%(おわり)で指定できます。offset-distance を @keyframes でアニメーションさせれば、どんなに曲がった道でも、2つのキーフレームだけで走らせられます。offset-rotate の初期値は auto で、要素は道の向きに合わせて自動で回ります。MDN では offset-path は Baseline の「Widely available」で、2022年3月から主なブラウザで使えるとされています(offset-rotate は2022年9月から)。ただし、offset-path に書ける値のうち一部は、ブラウザによって対応がちがうことがあると注意書きがあります。この見本では、対応の広い path() を使い、SVG と同じ書き方で道すじを描きます。",
    points: [
      "offset-path: path(\"M 20 170 C ...\") のように、SVG の d 属性と同じ書き方で道すじを決める",
      "offset-distance は道の上の位置。0% がはじめ、100% がおわり。これを @keyframes でアニメーションさせる",
      "offset-rotate: auto(初期値)で道の向きに合わせて回る。0deg なら回らない。reverse は auto と逆向き(auto 180deg と同じ)",
      "道すじは目に見えないので、同じ d を SVG の <path> でも描くと、どこを走るかがわかりやすい",
      "動きが苦手な人のために、prefers-reduced-motion: reduce のときは自動のアニメーションを止める",
    ],
    html: `<h1>道すじにそって走る矢印</h1>
<div class="stage">
  <svg class="track" viewBox="0 0 320 200" width="320" height="200" aria-hidden="true">
    <path d="M 20 170 C 60 10, 150 10, 160 100 S 260 190, 300 30" />
  </svg>
  <div class="rider" id="rider"></div>
</div>

<fieldset>
  <legend>向き(offset-rotate)</legend>
  <label><input type="radio" name="rotate" value="auto" checked> auto(道の向きに合わせる)</label>
  <label><input type="radio" name="rotate" value="0deg"> 0deg(向きを変えない)</label>
  <label><input type="radio" name="rotate" value="reverse"> reverse(道と逆向き)</label>
</fieldset>

<label class="manual">
  <input type="checkbox" id="manual"> 自分で動かす(offset-distance)
</label>
<input type="range" id="distance" min="0" max="100" value="0" disabled>
<output id="value">0%</output>`,
    css: `body {
  font-family: system-ui, sans-serif;
  padding: 16px;
  color: #4a3f5e;
}
h1 { font-size: 18px; }

.stage {
  position: relative;
  width: 320px;
  height: 200px;
  border-radius: 16px;
  background: #faf8fd;
  border: 2px solid #e4ddf0;
  box-sizing: content-box;
}

/* 道すじを目で見えるように、同じ形を SVG でも描いておく */
.track {
  position: absolute;
  top: 0;
  left: 0;
}
.track path {
  fill: none;
  stroke: #c9bfe0;
  stroke-width: 4;
  stroke-dasharray: 8 6;
}

.rider {
  position: absolute;
  top: 0;
  left: 0;
  width: 40px;
  height: 26px;
  background: #e85d9e;
  clip-path: polygon(0 0, 100% 50%, 0 100%, 25% 50%);

  /* ① 道すじ(SVG の d と同じ書き方) */
  offset-path: path("M 20 170 C 60 10, 150 10, 160 100 S 260 190, 300 30");
  /* ② 道の向きに合わせて回す(初期値も auto) */
  offset-rotate: auto;
  /* ③ 道の上の位置 offset-distance をアニメーションさせる */
  animation: travel 4s ease-in-out infinite alternate;
}

@keyframes travel {
  from { offset-distance: 0%; }
  to   { offset-distance: 100%; }
}

/* 自分で動かすときは、アニメーションを止めてスライダーの値を使う */
.rider.is-manual {
  animation: none;
}

/* 動きを減らす設定の人には、自動で動かさない */
@media (prefers-reduced-motion: reduce) {
  .rider {
    animation: none;
    offset-distance: 50%;
  }
}

fieldset {
  margin: 16px 0 8px;
  border: 2px solid #e4ddf0;
  border-radius: 12px;
}
fieldset label { display: block; margin: 4px 0; }
.manual { display: block; margin-bottom: 4px; }
input[type="range"] { width: 240px; vertical-align: middle; }`,
    js: `const rider = document.getElementById("rider");
const manual = document.getElementById("manual");
const distance = document.getElementById("distance");
const value = document.getElementById("value");

// 向きのラジオボタン → offset-rotate を書きかえる
document.querySelectorAll('input[name="rotate"]').forEach((radio) => {
  radio.addEventListener("change", () => {
    rider.style.offsetRotate = radio.value;
  });
});

// スライダーの値(0〜100)を offset-distance(%)にする
function moveTo() {
  rider.style.offsetDistance = distance.value + "%";
  value.textContent = distance.value + "%";
}

manual.addEventListener("change", () => {
  rider.classList.toggle("is-manual", manual.checked);
  distance.disabled = !manual.checked;
  if (manual.checked) {
    moveTo();
  } else {
    rider.style.offsetDistance = ""; // アニメーションにまかせる
  }
});

distance.addEventListener("input", moveTo);`,
  },
  {
    id: "html-wbr-soft-hyphen",
    title: "<wbr> と &shy; — 長い URL や英単語に「ここで折り返してよい」を教える",
    category: "HTML",
    level: "基礎",
    date: "2026-12-16",
    summary:
      "スマホのせまい画面で、長い URL や英単語が箱からはみ出してしまうことがあります。<wbr> や &shy;(ソフトハイフン)で「ここなら折り返してよい」場所を教えると、読みやすい位置で行を変えられます。",
    description:
      "ブラウザは、英語の文章をふつう空白のところで折り返します。そのため、空白のない長い URL や英単語は1つのかたまりとして扱われ、箱がせまいと右へはみ出してしまいます(日本語は文字と文字のあいだで折り返せるので、このことはあまり起きません)。<wbr> は、MDN で「line break opportunity(行を折り返してもよい場所)」を表す要素と説明されていて、ブラウザがふだんは折り返さない場所に、折り返してよい場所を1つ作ります。幅に余裕があるときは何も起きず、せまいときだけ、そこで行が変わります。終わりのタグは書きません。MDN では、<wbr> は U+200B(幅のない空白)のようにふるまい、折り返してもハイフン(-)は付かないと説明されています。ハイフンを付けたいときは、ソフトハイフン(&shy;。ふだんは見えず、そこで折り返したときだけハイフンが出る文字)を使います。どこで折り返してもよいときは、CSS の overflow-wrap: anywhere で、はみ出しそうなときだけ好きな位置で折り返させることもできます。<wbr> は MDN で Baseline の「Widely available」(2015年7月から主なブラウザで使える)、overflow-wrap は2018年10月から使えるとされています。",
    points: [
      "<wbr> は「折り返してもよい場所」の目印。幅が足りるときは何も起きない",
      "<wbr> で折り返してもハイフンは出ない。URL やファイル名に向いている",
      "&shy;(ソフトハイフン)は、そこで折り返したときだけハイフンが出る。英単語に向いている",
      "MDN の例では、URL は . や / の「前」で折り返すように <wbr> を入れている",
      "場所を決めなくてよいなら、CSS の overflow-wrap: anywhere で、はみ出すときだけ折り返させる",
    ],
    html: `<h1>長い言葉の折り返し</h1>
<label class="ctrl">
  箱の幅 <input type="range" id="width" min="90" max="340" value="150">
  <output id="value">150px</output>
</label>

<div class="rows" id="rows">
  <section>
    <h2>① 何もしない</h2>
    <p class="box">https://example.com/documents/2026/annual-report/summary.html</p>
    <p class="box" lang="en">antidisestablishmentarianism</p>
  </section>

  <section>
    <h2>② &lt;wbr&gt; を入れる(ハイフンは出ない)</h2>
    <p class="box">https://example<wbr>.com<wbr>/documents<wbr>/2026<wbr>/annual-report<wbr>/summary<wbr>.html</p>
    <p class="box" lang="en">anti<wbr>dis<wbr>establish<wbr>ment<wbr>arian<wbr>ism</p>
  </section>

  <section>
    <h2>③ &amp;shy; を入れる(折り返したときだけ -)</h2>
    <p class="box" lang="en">anti&shy;dis&shy;establish&shy;ment&shy;arian&shy;ism</p>
  </section>

  <section>
    <h2>④ CSS の overflow-wrap: anywhere</h2>
    <p class="box anywhere">https://example.com/documents/2026/annual-report/summary.html</p>
    <p class="box anywhere" lang="en">antidisestablishmentarianism</p>
  </section>
</div>`,
    css: `body {
  font-family: system-ui, sans-serif;
  padding: 16px;
  color: #4a3f5e;
}
h1 { font-size: 18px; }
h2 { font-size: 14px; margin: 14px 0 6px; }
.ctrl { display: block; margin-bottom: 8px; }
input[type="range"] { width: 180px; vertical-align: middle; }

.rows { --w: 150px; }

.box {
  position: relative;
  width: var(--w);
  margin: 0 0 8px;
  padding: 8px 10px;
  border: 2px solid #c9bfe0;
  border-radius: 10px;
  background: #faf8fd;
  font-size: 15px;
  line-height: 1.5;
}

/* 箱からはみ出しているものに印を付ける(JS が付ける) */
.box.is-overflow {
  border-color: #e85d9e;
  background: #fff0f6;
}
.box.is-overflow::after {
  content: "はみ出し!";
  position: absolute;
  top: -10px;
  right: -6px;
  padding: 0 6px;
  border-radius: 8px;
  background: #e85d9e;
  color: #fff;
  font-size: 11px;
}

/* ④ はみ出しそうなときだけ、どこで折り返してもよい */
.anywhere {
  overflow-wrap: anywhere;
}`,
    js: `const rows = document.getElementById("rows");
const width = document.getElementById("width");
const value = document.getElementById("value");
const boxes = document.querySelectorAll(".box");

// 中身の幅(scrollWidth)が、箱の内側の幅(clientWidth)より広ければ、はみ出している
function checkOverflow() {
  boxes.forEach((box) => {
    box.classList.toggle("is-overflow", box.scrollWidth > box.clientWidth + 1);
  });
}

function update() {
  rows.style.setProperty("--w", width.value + "px");
  value.textContent = width.value + "px";
  checkOverflow();
}

width.addEventListener("input", update);
update();`,
  },
  {
    id: "js-json-stringify-parse",
    title: "JSON.stringify と JSON.parse — データを「文字」にして保存・送信し、もとにもどす",
    category: "JS",
    level: "応用",
    date: "2026-12-17",
    summary:
      "オブジェクトや配列を、保存したり送ったりできる「文字」(JSON)にするのが JSON.stringify()、文字からもどすのが JSON.parse() です。日付が文字になる・undefined が消えるなど、行って帰るとすがたが変わるものがあることを、見本で確かめます。",
    description:
      "JSON(JavaScript Object Notation)は、データを文字で表すための書き方です。{\"title\": \"買い物\", \"count\": 3} のように、JavaScript のオブジェクトによく似た形をしています。localStorage(ブラウザにデータを残しておく場所)は文字しか保存できず、サーバーとのやりとりも文字で行うので、オブジェクトをいったん JSON の文字にする必要があります。そのための道具が JSON.stringify() で、JSON の文字からオブジェクトにもどすのが JSON.parse() です。MDN によると、どちらも Baseline の「Widely available」で、2015年7月から主なブラウザで使えます。ただし、行って帰ると、すがたが変わるものがあります。MDN によると、オブジェクトの中の undefined・関数・Symbol は消え、配列の中では null になります。NaN と Infinity も null になります。Date(日付)は toJSON() というメソッドを持っていて、toISOString() の形(UTC。世界の基準の時刻で、日本の時刻より9時間おそい)の文字になります。Map や Set は {} になってしまい、中身は残りません。もどすときの JSON.parse() は、JSON の決まりに合わない文字だと SyntaxError(書き方のまちがいのエラー)を出します。文字は必ず二重引用符(\")でかこみ、最後の要素のうしろにカンマを書いてはいけません。2つめの引数の replacer(stringify で、どのデータを入れるかを選ぶ)と reviver(parse で、もどすときに値を作りかえる)を使うと、必要なものだけを入れたり、文字になった日付を Date にもどしたりできます。",
    points: [
      "JSON.stringify(値) で JSON の文字に、JSON.parse(文字) でもとのデータにもどす",
      "オブジェクトの中の undefined と関数は消える。配列の中では null になる。NaN も null になる",
      "Date は ISO 形式(UTC)の文字になる。もどしても Date ではなく、ただの文字のまま",
      "3つめの引数(space)で字下げすると、人が読みやすい形になる。数字は10まで",
      "JSON.parse() はまちがった JSON で SyntaxError を出すので、外から来た文字は try...catch でかこむ",
    ],
    html: `<h1>JSON の行き帰り</h1>

<section>
  <h2>① もとのデータ(JavaScript のオブジェクト)</h2>
  <pre class="code">const memo = {
  title: "買い物",
  count: 3,
  done: false,
  tags: ["朝", undefined, "夜"],
  createdAt: new Date(2026, 11, 17, 9, 0),
  note: undefined,
  hello: function () {},
  score: NaN,
  items: new Map([["りんご", 2]]),
};</pre>
</section>

<section>
  <h2>② JSON.stringify() で文字にする</h2>
  <label>字下げ(space)
    <select id="space">
      <option value="0">0(1行につめる)</option>
      <option value="2" selected>2</option>
    </select>
  </label>
  <label><input type="checkbox" id="pick"> replacer で title と count だけ入れる</label>
  <pre class="out" id="json"></pre>
</section>

<section>
  <h2>③ JSON.parse() でもどす</h2>
  <label><input type="checkbox" id="revive"> reviver で、日付の文字を Date にもどす</label>
  <p>もどした createdAt → <b id="type"></b></p>
</section>

<section>
  <h2>④ 自分で書いた JSON を読んでみる</h2>
  <textarea id="input" rows="3">{"name": "クロウル", "age": 100}</textarea>
  <button type="button" id="read">JSON.parse() する</button>
  <p id="result" class="result"></p>
  <p class="hint">'クロウル' のような一重引用符や、最後の「,」を書いて、エラーになるか試そう</p>
</section>`,
    css: `body {
  font-family: system-ui, sans-serif;
  padding: 16px;
  color: #4a3f5e;
}
h1 { font-size: 18px; }
h2 { font-size: 14px; margin: 18px 0 6px; }
label { display: block; margin: 4px 0; font-size: 14px; }

pre {
  margin: 6px 0;
  padding: 10px 12px;
  border-radius: 10px;
  font-size: 13px;
  line-height: 1.5;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.code { background: #f3f0f8; }
.out { background: #fff8dc; border: 2px solid #f0d77a; }

textarea {
  box-sizing: border-box;
  width: 100%;
  padding: 8px;
  border: 2px solid #c9bfe0;
  border-radius: 10px;
  font: 14px ui-monospace, monospace;
}
button {
  margin-top: 6px;
  padding: 8px 14px;
  border: 0;
  border-radius: 999px;
  background: #8464e8;
  color: #fff;
  font: inherit;
  cursor: pointer;
}
.result { font-weight: bold; }
.result.ok { color: #13786c; }
.result.ng { color: #c23a7d; }
.hint { font-size: 12px; color: #6a5f80; }`,
    js: `const memo = {
  title: "買い物",
  count: 3,
  done: false,
  tags: ["朝", undefined, "夜"],
  createdAt: new Date(2026, 11, 17, 9, 0), // 月は 0 から数えるので 11 は12月
  note: undefined,
  hello: function () {},
  score: NaN,
  items: new Map([["りんご", 2]]),
};

const space = document.getElementById("space");
const pick = document.getElementById("pick");
const revive = document.getElementById("revive");
const json = document.getElementById("json");
const type = document.getElementById("type");

// reviver: 1つ1つの値が、もどされるたびに呼ばれる
function reviveDate(key, value) {
  if (key === "createdAt" && typeof value === "string") {
    return new Date(value);
  }
  return value; // そのまま返さないと、その値は消えてしまう
}

function render() {
  // replacer に配列を渡すと、そのキーだけが入る
  const keys = pick.checked ? ["title", "count"] : null;
  const text = JSON.stringify(memo, keys, Number(space.value));
  json.textContent = text;

  const back = revive.checked ? JSON.parse(text, reviveDate) : JSON.parse(text);
  if (back.createdAt === undefined) {
    type.textContent = "ありません(replacer で外したため)";
  } else if (back.createdAt instanceof Date) {
    type.textContent = "Date(日付)… " + back.createdAt.toLocaleString("ja-JP");
  } else {
    type.textContent = typeof back.createdAt + "(ただの文字)… " + back.createdAt;
  }
}

[space, pick, revive].forEach((el) => el.addEventListener("change", render));
render();

// まちがった JSON は SyntaxError になるので、try...catch でかこむ
document.getElementById("read").addEventListener("click", () => {
  const result = document.getElementById("result");
  try {
    const data = JSON.parse(document.getElementById("input").value);
    result.textContent = "読めました(" + typeof data + "): " + JSON.stringify(data);
    result.className = "result ok";
  } catch (error) {
    result.textContent = error.name + ": " + error.message;
    result.className = "result ng";
  }
});`,
  },
  {
    id: "css-gradients-basic",
    title: "グラデーションの基本 — linear・radial・conic の3種類で、画像なしの背景を作る",
    category: "CSS",
    level: "基礎",
    date: "2026-12-18",
    summary:
      "色が少しずつ変わる背景は、CSS だけで作れます。まっすぐ変わる linear、中心から広がる radial、ぐるっと回る conic の3種類をスライダーで動かしながら、しま模様・水玉・市松模様・円グラフまで作ってみます。",
    description:
      "グラデーション(色が少しずつ変わる塗り方)は、CSS の関数で作れます。linear-gradient() はまっすぐな線にそって、radial-gradient() は中心から外へ広がるように、conic-gradient() は中心のまわりを時計の針のように回りながら、色が変わります。MDN によると、どれも色ではなく「画像」のなかまです。そのため background-color には使えず、background-image か、まとめて書く background に書きます。画像ファイルを読みこむのではなく、ブラウザがその場で描くので、拡大してもぼやけず、箱の大きさが変わってもぴったり合います。色と、その色を置く位置の組を「カラーストップ」と呼びます。位置を書かなければ、色は同じ間かくで並びます。となりあう色に同じ位置を書くと、にじまずに、くっきりした境目になります。これを使うと、しま模様や円グラフも作れます。MDN によると、linear-gradient() と radial-gradient() は2015年7月から、conic-gradient() は2020年11月から主なブラウザで使えて、どれも Baseline の「Widely available」です。",
    points: [
      "linear はまっすぐ、radial は中心から外へ、conic は中心のまわりを回って色が変わる",
      "グラデーションは色ではなく画像のなかま。background-color ではなく background に書く",
      "linear の角度は、0deg が下から上、90deg が左から右。書かなければ上から下(180deg)",
      "となりあう色に同じ位置を書くと、くっきりした境目になる。「赤 0% 50%」のように位置を2つ書くと、その間は同じ色",
      "repeating- を付けると、書いた範囲をくり返す。background-size と組み合わせても模様が作れる",
    ],
    html: `<h1>3種類のグラデーション</h1>

<div class="preview" id="preview"></div>
<pre class="code" id="code"></pre>

<div class="controls">
  <label>種類
    <select id="kind">
      <option value="linear">linear(まっすぐ)</option>
      <option value="radial">radial(中心から外へ)</option>
      <option value="conic">conic(ぐるっと回る)</option>
    </select>
  </label>
  <label>角度 <output id="angleOut"></output>
    <input type="range" id="angle" min="0" max="360" step="5" value="90">
  </label>
  <label>中心の横の位置 <output id="centerOut"></output>
    <input type="range" id="center" min="0" max="100" step="5" value="50">
  </label>
  <label><input type="checkbox" id="hard"> 境目をくっきりさせる</label>
  <label><input type="checkbox" id="repeat"> くり返す(repeating-)</label>
</div>

<h2>グラデーションだけで作った模様</h2>
<ul class="gallery">
  <li><div class="tile stripe"></div>しま模様</li>
  <li><div class="tile dots"></div>水玉</li>
  <li><div class="tile checker"></div>市松模様</li>
  <li><div class="tile shade"><span>夕やけ</span></div>文字の下だけ暗く</li>
</ul>

<h2>円グラフ</h2>
<div class="chart">
  <div class="pie"></div>
  <!-- グラデーションは読み上げられないので、数字は文字でも書く -->
  <ul class="legend">
    <li class="a">HTML … 50%</li>
    <li class="b">CSS … 30%</li>
    <li class="c">JS … 20%</li>
  </ul>
</div>`,
    css: `body {
  font-family: system-ui, sans-serif;
  padding: 16px;
  color: #4a3f5e;
}
h1 { font-size: 18px; }
h2 { font-size: 14px; margin: 22px 0 8px; }

.preview { height: 150px; border-radius: 16px; }
.code {
  padding: 10px 12px;
  border-radius: 10px;
  background: #f3f0f8;
  font-size: 12.5px;
  white-space: pre-wrap;
}
.controls { display: grid; gap: 10px; font-size: 14px; }
.controls input[type="range"] { display: block; width: 100%; }

.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 12px;
  padding: 0;
  list-style: none;
  font-size: 13px;
  text-align: center;
}
.tile { height: 90px; margin-bottom: 4px; border-radius: 12px; }

/* しま模様: 0〜10px と 10〜20px の2色を、ななめにくり返す */
.stripe {
  background: repeating-linear-gradient(45deg, #ffd76c 0 10px, #fff3c4 10px 20px);
}
/* 水玉: 小さな丸を1つ描き、background-size の大きさで並べる */
.dots {
  background: radial-gradient(circle, #ff8fb8 6px, transparent 7px) 0 0 / 24px 24px #fff0f6;
}
/* 市松模様: 4分の1ずつ色を変えた正方形を並べる */
.checker {
  background: repeating-conic-gradient(#8fdccf 0% 25%, #e6faf6 25% 50%) 0 0 / 30px 30px;
}
/* 重ねる: 先に書いたものが上になる */
.shade {
  display: flex;
  align-items: end;
  background:
    linear-gradient(to top, rgb(0 0 0 / 0.7), transparent 70%),
    linear-gradient(#ffb36c, #ff8fb8);
}
.shade span { padding: 8px 12px; color: #fff; font-weight: bold; }

.chart { display: flex; align-items: center; gap: 20px; }
.pie {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: conic-gradient(#ff8fb8 0% 50%, #6c8cff 50% 80%, #ffd76c 80%);
}
.legend { padding: 0; list-style: none; font-size: 14px; line-height: 1.9; }
.legend li::before {
  content: "";
  display: inline-block;
  width: 12px;
  height: 12px;
  margin-right: 8px;
  border-radius: 3px;
  background: var(--color);
}
.a { --color: #ff8fb8; }
.b { --color: #6c8cff; }
.c { --color: #ffd76c; }`,
    js: `const get = (id) => document.getElementById(id);
const kind = get("kind");
const angle = get("angle");
const center = get("center");
const hard = get("hard");
const repeat = get("repeat");

// 色と位置の組(カラーストップ)を作る
function colorStops() {
  if (repeat.checked) {
    return hard.checked
      ? "#ff8fb8 0% 10%, #6c8cff 10% 20%"
      : "#ff8fb8 0%, #6c8cff 10%, #ff8fb8 20%";
  }
  return hard.checked
    ? "#ff8fb8 0% 33%, #ffd76c 33% 66%, #6c8cff 66%"
    : "#ff8fb8, #ffd76c, #6c8cff";
}

function update() {
  const at = "at " + center.value + "% 50%";
  const first = {
    linear: angle.value + "deg",
    radial: "circle " + at,
    conic: "from " + angle.value + "deg " + at,
  }[kind.value];

  const name = (repeat.checked ? "repeating-" : "") + kind.value + "-gradient";
  const value = name + "(" + first + ", " + colorStops() + ")";

  get("preview").style.background = value;
  get("code").textContent = "background: " + value + ";";

  // その種類で使わないスライダーは、動かせないようにする
  angle.disabled = kind.value === "radial";
  center.disabled = kind.value === "linear";
  get("angleOut").textContent = angle.value + "deg";
  get("centerOut").textContent = center.value + "%";
}

[kind, angle, center, hard, repeat].forEach((el) => el.addEventListener("input", update));
update();`,
  },

  {
    id: "html-dialog-closedby",
    title: "dialog の closedby 属性 — 「外側を押したら閉じる」を1語で決める",
    category: "HTML",
    level: "応用",
    modern: true,
    date: "2026-12-19",
    summary:
      "ダイアログを、外側のクリックで閉じるか、Esc キーだけで閉じるか、ボタンでしか閉じないか。JS で書いていた判定を、closedby=\"any\" のような1つの属性で決められます。",
    description:
      "<dialog>(ページの上に重ねて出す小さな画面を作るタグ)は、showModal() で開くと Esc キーで閉じられますが、外側の暗いところを押しても閉じません。閉じたいときは、押された場所が外側かどうかを JS で計算する必要がありました。closedby 属性は、この「ユーザーのどんな操作で閉じてよいか」を HTML で決めるものです。値は3つで、any は外側のクリック・Esc キーなど・自分で用意したボタンのどれでも閉じます。closerequest は Esc キー(スマホでは「戻る」などの操作)とボタンで閉じます。none は自分で用意したボタンなどでしか閉じません。書かなかったときは、showModal() で開けば closerequest、それ以外の開き方なら none と同じ動きになります。お知らせのように気軽に閉じてよいものは any、うっかり閉じると困るものは closerequest や none、と内容で選び分けます。Chrome と Edge は 134、Firefox は 141、Safari は 27.3 から対応し、2026年12月に主要なブラウザの最新版すべてで使える Baseline(Newly available)になりました。",
    points: [
      "closedby=\"any\" で、外側のクリック(light dismiss)でも閉じるようになる",
      "closerequest は Esc キーなどとボタン、none は自分で用意したボタンなどだけで閉じる",
      "省略したときは、showModal() なら closerequest、それ以外の開き方なら none と同じ",
      "どの値でも、閉じるボタンは必ず用意する",
    ],
    html: `<h1>🚪 closedby で閉じ方をくらべる</h1>
<p>3つのダイアログを開いて、<b>外側のクリック</b>・<b>Esc キー</b>・<b>ボタン</b>を試そう。</p>

<div class="cards">
  <button type="button" data-open="news">📰 お知らせ<code>any</code></button>
  <button type="button" data-open="memo">📝 メモを書く<code>closerequest</code></button>
  <button type="button" data-open="rule">📜 大事な確認<code>none</code></button>
</div>

<h2>きろく</h2>
<ol id="log" aria-live="polite"></ol>

<!-- 気軽に閉じてよい: 外側・Esc・ボタンのどれでも閉じる -->
<dialog id="news" closedby="any" aria-labelledby="news-title">
  <h2 id="news-title">お知らせ</h2>
  <p>明日は森の図書館がお休みです。外側を押しても閉じます。</p>
  <button type="button" class="close" value="読んだ">閉じる</button>
</dialog>

<!-- 外側をうっかり押しても消えない: Esc・ボタンで閉じる -->
<dialog id="memo" closedby="closerequest" aria-labelledby="memo-title">
  <h2 id="memo-title">メモを書く</h2>
  <label>メモ <input type="text" placeholder="書きかけの文字"></label>
  <button type="button" class="close" value="保存">保存する</button>
  <button type="button" class="close" value="やめる">やめる</button>
</dialog>

<!-- 必ず選んでもらう: ボタンだけで閉じる -->
<dialog id="rule" closedby="none" aria-labelledby="rule-title">
  <h2 id="rule-title">どちらかを選んでください</h2>
  <p>外側を押しても、Esc キーを押しても閉じません。</p>
  <button type="button" class="close" value="はい">はい</button>
  <button type="button" class="close" value="いいえ">いいえ</button>
</dialog>`,
    css: `body {
  font-family: sans-serif;
  padding: 16px;
  color: #3d3450;
}
h1 { font-size: 20px; }
h2 { font-size: 16px; }
.cards {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
button {
  padding: 10px 16px;
  border: 2px solid #8464e8;
  border-radius: 12px;
  background: #fff;
  color: #3d3450;
  font-size: 15px;
  cursor: pointer;
}
button:hover { background: #f1ecff; }
.cards code {
  display: block;
  margin-top: 4px;
  color: #6a4fd0;
}
dialog {
  width: min(320px, 80vw);
  border: none;
  border-radius: 16px;
  padding: 20px;
  color: #3d3450;
  box-shadow: 0 16px 40px rgb(0 0 0 / 0.3);
}
dialog h2 { margin-top: 0; }
dialog input {
  width: 100%;
  box-sizing: border-box;
  margin: 6px 0 12px;
  padding: 8px;
  font-size: 16px;
}
/* ダイアログの外側(うしろの幕) */
dialog::backdrop {
  background: rgb(61 52 80 / 0.5);
}
#log { line-height: 1.8; }`,
    js: `const log = document.querySelector("#log");

function addLog(text) {
  const li = document.createElement("li");
  li.textContent = text;
  log.append(li);
}

// ボタンを押したら、data-open に書いた id のダイアログを開く
document.querySelectorAll("[data-open]").forEach((button) => {
  button.addEventListener("click", () => {
    const dialog = document.getElementById(button.dataset.open);
    dialog.returnValue = ""; // 前の答えを消しておく
    dialog.showModal();
  });
});

document.querySelectorAll("dialog").forEach((dialog) => {
  // 中のボタン: value を「答え」としてわたして閉じる
  dialog.querySelectorAll(".close").forEach((button) => {
    button.addEventListener("click", () => dialog.close(button.value));
  });

  // どんな閉じ方でも、最後に close イベントが届く
  dialog.addEventListener("close", () => {
    const how = dialog.returnValue
      ? "ボタン「" + dialog.returnValue + "」で閉じた"
      : "ボタンを使わずに閉じた(Esc か外側)";
    addLog(dialog.getAttribute("closedby") + ": " + how);
  });
});

// closedby に対応していないブラウザのための代わりの処理
if (!("closedBy" in HTMLDialogElement.prototype)) {
  addLog("このブラウザは closedby に未対応なので、JS で外側のクリックを調べます");
  document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
    dialog.addEventListener("click", (e) => {
      if (e.target !== dialog) return; // 中の部品を押したとき
      const box = dialog.getBoundingClientRect();
      const inside =
        e.clientX >= box.left && e.clientX <= box.right &&
        e.clientY >= box.top && e.clientY <= box.bottom;
      if (!inside) dialog.close();
    });
  });
}`,
  },

  {
    id: "js-request-animation-frame",
    title: "requestAnimationFrame — 画面の描きかえに合わせて、JS でなめらかに動かす",
    category: "JS",
    level: "基礎",
    difficulty: 2,
    date: "2026-12-20",
    summary:
      "「次に画面を描きかえる前に、この関数を呼んで」とブラウザに頼む命令。1回ごとに決まった px を足す動かし方と、たった時間から計算する動かし方をくらべて、どの画面でも同じ速さにするコツを学びます。",
    description:
      "アニメーションは、少しずつちがう絵を次々に見せるパラパラまんがです。requestAnimationFrame()(リクエスト・アニメーション・フレーム)は、次に画面を描きかえる直前に、わたした関数を1回だけ呼んでもらう命令です。呼ばれた関数の中で位置を少し変え、もう一度 requestAnimationFrame() を呼ぶと、動きが続きます。呼ばれる回数は、ふつう画面のリフレッシュレート(1秒間に画面を描きかえる回数)に合います。60Hz の画面が多いものの、75Hz・120Hz・144Hz の画面もあります。そのため「1回ごとに 2px 進む」と書くと、120Hz の画面では2倍の速さになってしまいます。そこで、関数にわたされる時刻(timestamp。単位はミリ秒)を使い、「前回から何ミリ秒たったか × 速さ」で進む量を決めます。見本では、わざと回数を減らして、2つの書き方の差を目で確かめられます。MDN では、2015年7月から主要なブラウザで使える機能(Baseline Widely available)とされています。",
    points: [
      "requestAnimationFrame(関数) は、次の描きかえの前に1回だけ呼ばれる。続けるには、関数の中でもう一度頼む",
      "進む量は「速さ × たった時間」で計算する。1回ごとに決まった量を足すと、画面によって速さが変わる",
      "止めるときは、返ってきた番号を cancelAnimationFrame() にわたす",
      "多くのブラウザでは、うしろのタブにいる間は呼ばれない",
    ],
    html: `<h1>🦉 2羽のフクロウの競走</h1>
<p>1秒間に動かす回数を変えて、速さがどうなるか見てみよう。</p>

<div class="lane">
  <p>A: 1回ごとに 2px 進む</p>
  <div class="track"><span class="runner" id="a">🦉</span></div>
  <p>進んだ距離 <output id="a-total">0</output> px</p>
</div>

<div class="lane">
  <p>B: 1秒で 120px 進む(時間で計算)</p>
  <div class="track"><span class="runner" id="b">🦉</span></div>
  <p>進んだ距離 <output id="b-total">0</output> px</p>
</div>

<fieldset>
  <legend>動かす回数</legend>
  <label><input type="radio" name="limit" value="0" checked> 画面のまま</label>
  <label><input type="radio" name="limit" value="30"> 1秒に約30回</label>
  <label><input type="radio" name="limit" value="10"> 1秒に約10回</label>
</fieldset>

<p>いま、1秒に <output id="fps">-</output> 回動かしています</p>
<button type="button" id="toggle">スタート</button>
<button type="button" id="reset">はじめから</button>`,
    css: `body {
  font-family: sans-serif;
  padding: 16px;
  color: #3d3450;
}
h1 { font-size: 20px; }
.lane { margin-bottom: 14px; }
.lane p { margin: 4px 0; }
.track {
  position: relative;
  height: 44px;
  overflow: hidden;
  border-radius: 12px;
  background: #e6f6ef;
}
.runner {
  position: absolute;
  left: 0;
  top: 4px;
  font-size: 28px;
  line-height: 36px;
}
output {
  font-weight: bold;
  color: #6a4fd0;
}
fieldset {
  border: 2px solid #d6cfe3;
  border-radius: 12px;
}
label { display: inline-block; margin-right: 12px; }
button {
  padding: 10px 16px;
  border: 2px solid #8464e8;
  border-radius: 12px;
  background: #fff;
  color: #3d3450;
  font-size: 15px;
  cursor: pointer;
}`,
    js: `const STEP = 2;      // A: 1回ごとに進む px
const SPEED = 120;   // B: 1秒間に進む px

const a = document.querySelector("#a");
const b = document.querySelector("#b");
const toggle = document.querySelector("#toggle");
const fps = document.querySelector("#fps");

let requestId = null; // null なら止まっている
let last = null;      // 前回動かした時刻
let totalA = 0;
let totalB = 0;
let count = 0;        // 回数を数えるため
let countFrom = null;

function place(runner, total) {
  // 右はしまで行ったら、左にもどる
  const width = runner.parentElement.clientWidth;
  runner.style.transform = "translateX(" + (total % width) + "px)";
}

function show() {
  place(a, totalA);
  place(b, totalB);
  document.querySelector("#a-total").textContent = Math.round(totalA);
  document.querySelector("#b-total").textContent = Math.round(totalB);
}

// timestamp は、ブラウザがわたしてくれる時刻(ミリ秒)
function tick(timestamp) {
  requestId = requestAnimationFrame(tick); // 次の1回も頼む

  if (last === null) { // 最初の1回は、時刻を覚えるだけ
    last = timestamp;
    countFrom = timestamp;
    return;
  }

  const elapsed = timestamp - last;
  const limit = Number(document.querySelector("[name=limit]:checked").value);
  if (limit > 0 && elapsed < 1000 / limit - 2) return; // わざと回数を減らす

  last = timestamp;
  totalA += STEP;                     // 回数で決まる
  totalB += SPEED * (elapsed / 1000); // たった時間で決まる
  show();

  count += 1;
  if (timestamp - countFrom >= 1000) {
    fps.textContent = Math.round(count / ((timestamp - countFrom) / 1000));
    count = 0;
    countFrom = timestamp;
  }
}

function start() {
  if (requestId !== null) return; // 二重に動かさない
  last = null;
  count = 0;
  requestId = requestAnimationFrame(tick);
  toggle.textContent = "ストップ";
}

function stop() {
  if (requestId !== null) cancelAnimationFrame(requestId);
  requestId = null;
  toggle.textContent = "スタート";
}

toggle.addEventListener("click", () => {
  if (requestId === null) start();
  else stop();
});

document.querySelector("#reset").addEventListener("click", () => {
  totalA = 0;
  totalB = 0;
  show();
});

// 「動きを減らす」設定の人には、自動で始めない
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
reduce.addEventListener("change", () => { if (reduce.matches) stop(); });
if (!reduce.matches) start();`,
  },
  {
    id: "css-user-invalid",
    title: ":user-invalid — さわる前から赤くしない、やさしい入力チェック",
    category: "CSS",
    level: "基礎",
    modern: true,
    difficulty: 2,
    date: "2026-12-21",
    summary:
      "入力欄が「まちがい」のときに色を付ける疑似クラス。:invalid は、まだ何も入れていない欄までページを開いたとたんに赤くしてしまいます。:user-invalid なら、使う人がさわったあとだけ赤くなります。",
    description:
      "HTML の入力欄には、required(必須)や type=\"email\"(メールアドレスの形)のように、正しい値の条件を書けます。条件に合わない欄は、CSS の :invalid(インバリッド)という疑似クラス(要素の「今の状態」で選ぶセレクター)で選べます。ところが :invalid は、ページを開いた直後の、まだ何も入れていない必須の欄にもすぐに当てはまります。そのため、:invalid で赤くすると、何もしていないのに最初からエラーだらけの画面になってしまいます。:user-invalid(ユーザー・インバリッド)は、条件に合わないことに加えて「使う人がその欄をさわった」ときだけ当てはまります。送信しようとしたときも当てはまるので、空のまま送ろうとした欄も赤くなります。反対の :user-valid は、さわったあとで正しい値になった欄に当てはまります。これまでは「この欄はもうさわった?」を JavaScript で覚えておく必要がありましたが、CSS だけで書けるようになりました。MDN では、2023年11月から主なブラウザで使える機能(Baseline Widely available)とされています。",
    points: [
      ":invalid は「今まちがっている」だけで当てはまる。開いた直後の空の必須欄も赤くなる",
      ":user-invalid は「まちがっている」+「使う人がさわった、または送信しようとした」ときだけ当てはまる",
      "正しくなったことを伝えたいときは :user-valid を使う",
      "色だけでなく、文字のメッセージもいっしょに出すと、色が見分けにくい人にも伝わる",
    ],
    html: `<h1>🦉 森の会員登録</h1>
<p>左と右は、まったく同じフォームです。ちがうのは CSS だけ。</p>

<div class="pair">
  <form class="early">
    <h2>:invalid</h2>
    <label>
      <span>名前(必須)</span>
      <input name="name" required>
      <small class="hint">名前を入れてください</small>
    </label>
    <label>
      <span>メール(必須)</span>
      <input name="email" type="email" required>
      <small class="hint">例: owl@example.com の形で</small>
    </label>
    <label>
      <span>年れい(6〜120)</span>
      <input name="age" type="number" min="6" max="120">
      <small class="hint">6 から 120 までの数で</small>
    </label>
  </form>

  <form class="late" id="late">
    <h2>:user-invalid</h2>
    <label>
      <span>名前(必須)</span>
      <input name="name" required>
      <small class="hint">名前を入れてください</small>
    </label>
    <label>
      <span>メール(必須)</span>
      <input name="email" type="email" required>
      <small class="hint">例: owl@example.com の形で</small>
    </label>
    <label>
      <span>年れい(6〜120)</span>
      <input name="age" type="number" min="6" max="120">
      <small class="hint">6 から 120 までの数で</small>
    </label>
    <button>登録する</button>
    <p id="done" role="status"></p>
  </form>
</div>

<h2>右のフォームの今の状態</h2>
<table>
  <thead>
    <tr><th>欄</th><th>:invalid</th><th>:user-invalid</th><th>:user-valid</th></tr>
  </thead>
  <tbody id="status"></tbody>
</table>`,
    css: `body {
  font-family: sans-serif;
  padding: 16px;
  color: #3d3450;
}
h1 { font-size: 20px; }
h2 { font-size: 16px; margin: 0 0 8px; }

.pair {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 12px;
}
form {
  padding: 12px;
  border: 2px solid #d6cfe3;
  border-radius: 12px;
}
label { display: block; margin-bottom: 10px; }
label span { display: block; font-size: 14px; }
input {
  width: 100%;
  box-sizing: border-box;
  padding: 8px;
  border: 2px solid #b9b0c9;
  border-radius: 8px;
  font-size: 15px;
}

/* まちがいのときに出す文字。ふだんはかくしておく */
.hint {
  display: none;
  color: #c0264b;
}

/* 左: :invalid は、開いたとたんに当てはまる */
.early input:invalid {
  border-color: #e0456b;
  background: #fff0f3;
}
.early input:invalid + .hint { display: block; }

/* 右: :user-invalid は、さわったあとだけ当てはまる */
.late input:user-invalid {
  border-color: #e0456b;
  background: #fff0f3;
}
.late input:user-invalid + .hint { display: block; }

/* さわったあとで正しくなったら、緑にする */
.late input:user-valid { border-color: #1f9e8e; }

button {
  padding: 10px 16px;
  border: 2px solid #8464e8;
  border-radius: 12px;
  background: #fff;
  color: #3d3450;
  font-size: 15px;
  cursor: pointer;
}
table { border-collapse: collapse; margin-top: 4px; }
th, td {
  padding: 4px 10px;
  border: 1px solid #d6cfe3;
  text-align: center;
}`,
    js: `const form = document.querySelector("#late");
const inputs = form.querySelectorAll("input");
const status = document.querySelector("#status");
const done = document.querySelector("#done");

// そのセレクターに当てはまるか。古いブラウザで使えないときは「?」
function check(input, selector) {
  try {
    return input.matches(selector) ? "○" : "−";
  } catch (error) {
    return "?";
  }
}

// 右のフォームの状態を、表に書き出す
function update() {
  status.replaceChildren();
  inputs.forEach((input) => {
    const row = document.createElement("tr");
    const cells = [
      input.name,
      check(input, ":invalid"),
      check(input, ":user-invalid"),
      check(input, ":user-valid"),
    ];
    cells.forEach((text) => {
      const cell = document.createElement("td");
      cell.textContent = text;
      row.append(cell);
    });
    status.append(row);
  });
}

// 打つたび・欄をはなれたとき・送信しようとしたときに、表を新しくする
form.addEventListener("input", update);
form.addEventListener("focusout", () => setTimeout(update));
form.addEventListener("invalid", () => setTimeout(update), true);

// submit は、すべての欄が正しいときだけ起きる
form.addEventListener("submit", (event) => {
  event.preventDefault(); // 見本なので、本当には送らない
  done.textContent = "🎉 すべて正しく入力できました";
  update();
});

update();`,
  },
  {
    id: "html-tabindex",
    title: "tabindex — Tab キーで止まる場所と順番を決める",
    category: "HTML",
    level: "基礎",
    difficulty: 2,
    date: "2026-12-22",
    summary:
      "tabindex 属性は、Tab キーでフォーカスが止まるかどうかを決めます。使うのは 0 と -1 だけ、正の数は使わない、が基本です。",
    description:
      "マウスを使わずにキーボードだけでページを操作する人は、Tab キーで「次のボタン」「次の入力欄」へフォーカス(いま操作の対象になっている場所)を動かします。button・input・href のある a などは、何も書かなくても Tab で止まります。tabindex は、その止まり方を変える HTML のグローバル属性(どの要素にも付けられる属性)です。tabindex=\"0\" を付けると、ふつうは止まらない要素も、HTML に書いた順番どおりに Tab で止まるようになります。tabindex=\"-1\" を付けると Tab では止まりませんが、JavaScript の focus() やクリックではフォーカスできます。エラーメッセージへ目を向けてもらいたいときなどに使います。1 以上の正の数(最大 32767)を付けると、その要素が数の小さい順に先に回ってきますが、ページ全体の順番がくずれるので、MDN は使わないように勧めています。また MDN は、div をボタンのように見せて tabindex=\"0\" を付けるだけでは、支援技術(スクリーンリーダーなど)から操作できないとも書いています。ボタンなら button を使うのが先です。MDN では Baseline の「Widely available」で、2015年7月から主なブラウザで使えるとされています。",
    points: [
      "button・input・href のある a などは、tabindex を書かなくても Tab で止まる(tabindex=\"0\" と同じあつかい)",
      "tabindex=\"0\" は「HTML の順番どおりに Tab で止まる」。tabindex=\"-1\" は「Tab では止まらないが、focus() でフォーカスできる」",
      "正の数は、ページ全体の順番を変えてしまうので使わない。順番は HTML の書く順番で整える",
      "div に tabindex=\"0\" を付けても、ボタンにはならない。押せるものは button で作る",
      "JavaScript からは element.tabIndex で値を読める",
    ],
    html: `<p class="tip">この見本の中をクリックしてから、<kbd>Tab</kbd> キーを何度か押してみよう(もどるときは <kbd>Shift</kbd> + <kbd>Tab</kbd>)。</p>

<h3>1. 0 と「書かない」</h3>
<div class="row">
  <button type="button">button(もとから止まる)</button>
  <div class="box" tabindex="0">div + tabindex="0"</div>
  <div class="box plain">div(tabindex なし)</div>
  <a href="#">a(href あり)</a>
</div>

<h3>2. -1 — Tab では止まらないが、JS で focus() できる</h3>
<button type="button" id="send">送信する(わざとエラーにする)</button>
<div id="error" class="error" tabindex="-1" hidden>メールアドレスが入っていません。</div>

<h3>3. 正の数(まねしない例)</h3>
<p class="tip">C をクリックしてから Tab を押すと、どこへ動く?</p>
<div class="row bad">
  <button type="button">A(なし)</button>
  <button type="button" tabindex="2">B(tabindex="2")</button>
  <button type="button" tabindex="1">C(tabindex="1")</button>
</div>

<p class="now">いまのフォーカス: <output id="now">(まだなし)</output></p>
<ol id="order"></ol>`,
    css: `body {
  font-family: system-ui, sans-serif;
  padding: 12px 16px;
  line-height: 1.6;
  color: #3b3350;
}
h3 { font-size: 15px; margin: 18px 0 8px; }
.tip { background: #fff3c4; padding: 8px 12px; border-radius: 10px; }
kbd {
  border: 1px solid #b9b0c9;
  border-bottom-width: 3px;
  border-radius: 6px;
  padding: 0 6px;
  font-size: 0.9em;
  background: #fff;
}
.row { display: flex; flex-wrap: wrap; gap: 8px; }
button, .box, a {
  font: inherit;
  font-size: 14px;
  padding: 8px 12px;
  border-radius: 10px;
}
button { border: 2px solid #8464e8; background: #f1ecff; cursor: pointer; }
.box { border: 2px dashed #1f9e8e; background: #e3f8f4; }
.box.plain { border-color: #b9b0c9; background: #f5f3f8; color: #7a7090; }
a { color: #c23a7d; }
.bad button { border-color: #d64545; background: #ffecec; }
.error {
  margin-top: 8px;
  padding: 10px 12px;
  border-left: 5px solid #d64545;
  background: #ffecec;
  border-radius: 6px;
}

/* キーボードでフォーカスしたときに、はっきり見せる */
:focus-visible {
  outline: 3px solid #e85d9e;
  outline-offset: 3px;
}
.error:focus { outline: 3px solid #d64545; outline-offset: 3px; }

.now { margin-top: 18px; font-weight: bold; }
#order { font-size: 13px; color: #5d5470; padding-left: 1.6em; }`,
    js: `const now = document.getElementById("now");
const order = document.getElementById("order");
const send = document.getElementById("send");
const error = document.getElementById("error");

// focusin は、ページの中のどこかにフォーカスが入るたびに起きる
document.addEventListener("focusin", (event) => {
  const el = event.target;
  const name = el.textContent.trim().slice(0, 24);
  // tabIndex プロパティで、その要素のいまの値がわかる
  now.textContent = \`\${name}(tabIndex = \${el.tabIndex})\`;

  const item = document.createElement("li");
  item.textContent = name;
  order.append(item);
  // 記録は新しい8件だけ残す
  while (order.children.length > 8) order.firstElementChild.remove();
});

// -1 の要素は、Tab では止まらないが focus() でフォーカスを移せる
send.addEventListener("click", () => {
  error.hidden = false;
  error.focus();
});

// a(href="#")を押しても、ページの先頭へ飛ばないようにする
document.querySelector("a").addEventListener("click", (event) => {
  event.preventDefault();
});`,
  },
  {
    id: "js-formdata",
    title: "FormData — フォームの中身を、name ごとにまとめて取り出す",
    category: "JS",
    level: "応用",
    difficulty: 2,
    date: "2026-12-24",
    summary:
      "new FormData(form) と書くだけで、フォームに入力された値を「name と値の組」の一覧として取り出せます。fetch() にそのまま渡して送ることもできます。",
    description:
      "お問い合わせフォームなどを JavaScript で送るとき、入力欄を1つずつ document.getElementById() で探して value を読むと、欄が増えるたびにコードも増えます。FormData は、フォームの中身を「name 属性と値の組」の一覧としてまとめて受け取るためのしくみです。new FormData(form) と書くと、そのフォームがふつうに送信されたときに送られるのと同じ組が集まります。MDN によると、入るのは name があり、disabled(使えない状態)になっていない部品だけです。チェックボックスは、チェックが入っていないと name も値も送られず、value を書いていないと値は \"on\" になります。同じ name のチェックボックスがいくつもチェックされていると、同じ name の組がその数だけ入ります。get() は最初の1つ、getAll() はすべての値を返します。for...of でそのまま1組ずつ取り出せて、fetch() の body にわたすと、フォームの enctype を multipart/form-data にしたときと同じ形で送られます。そのとき Content-Type のヘッダーは自動で付くので、自分で書く必要はありません。new URLSearchParams(data) にわたせば、GET の送信と同じ「name=値&…」の形の文字にもできます。MDN では Baseline の「Widely available」で、2015年7月から主なブラウザで使えるとされています。",
    points: [
      "new FormData(form) で、フォームの「name と値の組」がまとめて取れる",
      "name が無い部品と、disabled の部品は入らない。チェックの入っていないチェックボックスも入らない",
      "同じ name が複数あるときは、get() は最初の1つ、getAll() はすべてを配列で返す",
      "new FormData(form, event.submitter) で、押された送信ボタンの name と値も入れられる",
      "fetch() の body にそのままわたせる。Content-Type は自動で付くので、自分で書かない",
      "Object.fromEntries(data) は便利だが、同じ name の値は最後の1つしか残らない",
    ],
    html: `<form id="form">
  <label>お名前 <input name="name" value="クロウル"></label>
  <label>メール <input type="email" name="email" value="owl@example.com"></label>

  <fieldset>
    <legend>コース(radio・1つだけ)</legend>
    <label><input type="radio" name="course" value="html" checked> HTML</label>
    <label><input type="radio" name="course" value="css"> CSS</label>
    <label><input type="radio" name="course" value="js"> JS</label>
  </fieldset>

  <fieldset>
    <legend>興味のあること(checkbox・同じ name)</legend>
    <label><input type="checkbox" name="interest" value="game" checked> ゲーム</label>
    <label><input type="checkbox" name="interest" value="design" checked> デザイン</label>
    <label><input type="checkbox" name="interest" value="server"> サーバー</label>
  </fieldset>

  <label><input type="checkbox" name="news" checked> お知らせを受け取る(value なし)</label>
  <label>会員番号(disabled)<input name="member" value="A-001" disabled></label>
  <label>メモ(name なし)<input value="この値は入らない"></label>

  <div class="buttons">
    <button name="intent" value="send">送信する</button>
    <button name="intent" value="draft">下書き保存</button>
  </div>
</form>

<div class="out">
  <h3>① for...of で1組ずつ</h3>
  <ul id="pairs"></ul>
  <h3>② get() と getAll()</h3>
  <pre id="getall"></pre>
  <h3>③ Object.fromEntries()</h3>
  <pre id="object"></pre>
  <h3>④ URLSearchParams にすると</h3>
  <pre id="query"></pre>
  <p id="who" class="who">入力を変えると、すぐに上の表示が変わります。ボタンを押すと、押したボタンの組も入ります。</p>
</div>`,
    css: `body { font-family: sans-serif; display: grid; gap: 14px; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); align-items: start; }
form { display: grid; gap: 8px; padding: 12px; border: 2px solid #c4b5fd; border-radius: 12px; background: #faf7ff; }
form > label { display: grid; gap: 2px; font-size: 0.9rem; }
fieldset { border: 1px solid #ddd6fe; border-radius: 8px; font-size: 0.9rem; }
fieldset label { margin-right: 8px; }
input:not([type]), input[type="email"] { padding: 4px 6px; border: 1px solid #a78bfa; border-radius: 6px; }
input:disabled { background: #eee; color: #888; }
.buttons { display: flex; gap: 8px; }
button { padding: 6px 12px; border: none; border-radius: 8px; background: #7c3aed; color: #fff; cursor: pointer; }
button[value="draft"] { background: #9ca3af; }
.out { padding: 12px; border-radius: 12px; background: #f0fdf4; border: 2px solid #86efac; }
.out h3 { margin: 10px 0 4px; font-size: 0.9rem; color: #166534; }
.out h3:first-child { margin-top: 0; }
#pairs { margin: 0; padding-left: 18px; font-family: monospace; font-size: 0.85rem; }
pre { margin: 0; padding: 6px 8px; background: #fff; border-radius: 6px; font-size: 0.8rem; white-space: pre-wrap; word-break: break-all; }
.who { font-size: 0.8rem; color: #555; }`,
    js: `const form = document.getElementById("form");
const pairs = document.getElementById("pairs");
const getall = document.getElementById("getall");
const object = document.getElementById("object");
const query = document.getElementById("query");
const who = document.getElementById("who");

function show(submitter) {
  // フォームと、押されたボタン(無ければ null)から FormData を作る
  const data = new FormData(form, submitter);

  // ① FormData は for...of で [name, 値] の組を順に取り出せる
  pairs.innerHTML = "";
  for (const [key, value] of data) {
    const li = document.createElement("li");
    li.textContent = \`\${key} = \${value}\`;
    pairs.append(li);
  }

  // ② get() は最初の1つ、getAll() はすべて
  getall.textContent =
    'get("interest")    → ' + JSON.stringify(data.get("interest")) + "\\n" +
    'getAll("interest") → ' + JSON.stringify(data.getAll("interest")) + "\\n" +
    'has("member")      → ' + data.has("member") + "(disabled なので入らない)";

  // ③ ふつうのオブジェクトにすると、同じ name は最後の1つだけになる
  object.textContent = JSON.stringify(Object.fromEntries(data), null, 1);

  // ④ GET で送るときと同じ「name=値&...」の形
  query.textContent = new URLSearchParams(data).toString();
}

// 入力が変わるたびに表示しなおす(このときは押されたボタンが無い)
form.addEventListener("input", () => show(null));

form.addEventListener("submit", (event) => {
  // 本当に送信すると、ページが読み込みなおされてしまうので止める
  event.preventDefault();
  // event.submitter は、押された送信ボタン
  show(event.submitter);
  who.textContent = "「" + event.submitter.textContent + "」が押されたので、intent の組も入りました。";

  // 本物のサイトなら、ここでそのまま送れる(この見本では送らない)
  // fetch("/api/entry", { method: "POST", body: new FormData(form, event.submitter) });
});

show(null);`,
  },
  {
    id: "css-scope",
    title: "@scope — CSS の効く範囲を「この部品の中だけ」に区切る",
    category: "CSS",
    level: "応用",
    modern: true,
    difficulty: 3,
    date: "2026-12-25",
    summary:
      "@scope は、CSS のルールが効く範囲を「この要素の中だけ」「ここから、ここまで」と区切るしくみです。入れ子になったテーマでは、近いほうの範囲のルールが勝つので、思わぬ色の上書きが起きにくくなります。",
    description:
      "CSS は、ふつうはページ全体に効きます。たとえば .card h3 と書くと、カードの中にある h3 は、カードの中に入れた記事の本文の h3 まで、すべて選ばれてしまいます。@scope(アット・スコープ)は、ルールが効く範囲を区切る at ルール(@ で始まる、CSS への特別な指示)です。@scope (.card) { ... } と書くと、中のルールは .card の中にある要素だけに効きます。この .card を「スコープルート(範囲の根もと)」と呼びます。さらに @scope (.card) to (.card-content) { ... } のように to のあとに「スコープリミット(範囲の終わり)」を書くと、.card-content より内側には効かなくなります。真ん中に穴があいた形なので、MDN では「ドーナツスコープ」と呼ばれています。もう1つの大事な決まりが「近さ(スコーピングプロキシミティ)」です。明るいテーマの箱の中に暗いテーマの箱があり、その中にまた明るい箱がある、という入れ子のとき、ふつうのセレクターでは、あとに書いたルールが勝ってしまいます。@scope で書くと、要素からスコープルートまでの近さがくらべられ、いちばん近いテーマのルールが勝ちます。また、@scope そのものは詳細度(どのルールを優先するかを決める、セレクターの強さ)を上げません。MDN によると、@scope は Baseline 2026 の「Newly available」で、2026年3月から最新の主なブラウザで使えるようになりました。古いブラウザでは動かないことがあります。",
    points: [
      "@scope (A) { ... } の中のルールは、A とその中の要素だけに効く",
      "@scope (A) to (B) { ... } と書くと、B より内側には効かない(ドーナツスコープ)",
      "スコープの中の :scope は、スコープルート(A)そのものを指す",
      "ルールがぶつかったら、スコープルートが近いほうが勝つ。ただし詳細度・!important・カスケードレイヤーのほうが先にくらべられる",
      "区切るのは「セレクターが選ぶ範囲」だけ。color のように受けつがれる性質は、範囲の外にも受けつがれる",
    ],
    html: `<h1>🦉 @scope で、CSS の効く範囲を区切る</h1>
<p id="support" class="support"></p>

<h2>① 入れ子のテーマ — 近いほうが勝つ</h2>
<p>左と右は、同じ HTML です。いちばん内側の箱の文字を見くらべてみましょう。</p>
<div class="pair">
  <section class="plain">
    <h3>ふつうのセレクター</h3>
    <div class="light-theme box">
      <p>明るい箱の文字</p>
      <div class="dark-theme box">
        <p>暗い箱の文字</p>
        <div class="light-theme box">
          <p class="inner">いちばん内側(明るい箱)</p>
        </div>
      </div>
    </div>
    <p class="result"></p>
  </section>

  <section class="scoped">
    <h3>@scope</h3>
    <div class="light-theme box">
      <p>明るい箱の文字</p>
      <div class="dark-theme box">
        <p>暗い箱の文字</p>
        <div class="light-theme box">
          <p class="inner">いちばん内側(明るい箱)</p>
        </div>
      </div>
    </div>
    <p class="result"></p>
  </section>
</div>

<h2>② ドーナツスコープ — カードの「わく」だけに効かせる</h2>
<article class="card">
  <h3>カードの見出し</h3>
  <p>ここはカードの部品の文。@scope のルールが効く。</p>
  <div class="card-content">
    <h3>中に入れた記事の見出し</h3>
    <p>ここは、ほかの人が中身を入れる場所。to (.card-content) から内側なので、カードのルールは効かない。</p>
  </div>
</article>

<h2>③ style の中の @scope — 親の要素だけに効く</h2>
<div class="note">
  <style>
    @scope {
      :scope {
        padding: 8px 12px;
        border: 2px dashed #e0a800;
        border-radius: 12px;
        background: #fff7e0;
      }
      p { font-weight: bold; }
    }
  </style>
  <p>この p は太字。style のすぐ親の div の中だから。</p>
</div>
<p>この p は太字にならない。外にあるから。</p>`,
    css: `body {
  font-family: sans-serif;
  padding: 16px;
  color: #3d3450;
}
h1 { font-size: 20px; }
h2 { font-size: 16px; margin: 20px 0 6px; }
h3 { font-size: 15px; margin: 0 0 8px; }
.support { font-size: 14px; }

.pair {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 12px;
}
.box {
  padding: 8px 12px;
  border-radius: 10px;
}
.box p { margin: 4px 0; }
.result { font-size: 13px; }

/* 左: ふつうのセレクター。
   いちばん内側の p は、両方のルールに当てはまる。
   詳細度が同じなので、あとに書いた .dark-theme p が勝ってしまう */
.plain .light-theme { background: #f3f0fa; }
.plain .dark-theme { background: #3d3450; }
.plain .light-theme p { color: #3d3450; }
.plain .dark-theme p { color: #ffffff; }

/* 右: @scope。スコープルートが近いほうが勝つ。
   いちばん内側の p は、明るい箱まで1つ、暗い箱まで2つ。
   なので、明るい箱のルールが勝つ */
@scope (.scoped .light-theme) {
  :scope { background: #f3f0fa; }
  p { color: #3d3450; }
}
@scope (.scoped .dark-theme) {
  :scope { background: #3d3450; }
  p { color: #ffffff; }
}

/* ② .card から、.card-content の手前までに効く */
@scope (.card) to (.card-content) {
  :scope {
    padding: 12px 16px;
    border: 2px solid #8464e8;
    border-radius: 14px;
  }
  h3 {
    color: #8464e8;
    border-bottom: 2px solid #d6cfe3;
  }
  p { color: #1f9e8e; }
}
.card-content {
  padding: 8px 12px;
  border: 2px dashed #b9b0c9;
  border-radius: 10px;
}`,
    js: `const support = document.querySelector("#support");

// @scope のルールは、JavaScript では CSSScopeRule として見える
if ("CSSScopeRule" in window) {
  support.textContent = "✅ このブラウザは @scope に対応しています";
} else {
  support.textContent = "⚠️ このブラウザは @scope にまだ対応していません。右の結果も左と同じになり、②③のわくも出ません";
}

// 文字の色が、暗い色か白っぽい色かを調べる
function tone(element) {
  const [r, g, b] = getComputedStyle(element).color.match(/\\d+/g).map(Number);
  const light = (r * 299 + g * 587 + b * 114) / 1000;
  return light > 150 ? "白っぽい文字 → 明るい箱の上で読みにくい ✗" : "暗い文字 → 明るい箱の上で読みやすい ○";
}

// 左右それぞれ、いちばん内側の p の色を書き出す
document.querySelectorAll(".plain, .scoped").forEach((section) => {
  const inner = section.querySelector(".inner");
  section.querySelector(".result").textContent = "いちばん内側: " + tone(inner);
});`,
  },
  {
    id: "html-svg-animate",
    title: "SVG の <animate> — CSS も JS も使わずに、図形を HTML の中で動かす",
    category: "HTML",
    level: "応用",
    date: "2026-12-26",
    summary:
      "SVG の図形の中に <animate> などの「アニメーション要素」を書くと、CSS も JavaScript も使わずに、円を動かす・図形を回す・線にそって進ませる、といった動きが作れます。「クリックしたら始める」「前の動きが終わったら次へ」も、属性だけで書けます。",
    description:
      "SVG(拡大してもぼやけない、線や図形の情報でできた画像)には、図形を動かすための専用の要素があります。もとは SMIL(スマイル。絵や音を、時間にそって組み合わせて見せるための XML の言葉)で決められたしくみで、いまは SVG Animations Level 2 という仕様にまとめられています。使い方は、動かしたい図形のタグの中に、アニメーション要素を入れるだけです。<animate> は属性の値(円の位置 cx や、色 fill など)を時間とともに変えます。<animateTransform> は図形を回す・大きくする・ずらす動き、<animateMotion> は決めた道すじ(パス)にそって進む動き、<set> は決めた時間だけ値をパッと切りかえる動きです。どの属性を動かすかは attributeName、何から何へ変えるかは from と to(途中の値も決めたいときは values)、何秒かけるかは dur、何回くり返すかは repeatCount で書きます。いつ始めるかを決める begin がとくに便利で、\"ボタンのid.click\" と書けばクリックしたとき、\"前の動きのid.end\" と書けば前の動きが終わったときに始まります。ほかの見本との使い分けは、次のように考えるとよいでしょう。ふつうの HTML の要素を動かすなら CSS の @keyframes、どんな要素でも道すじにそって動かすなら CSS の offset-path、JavaScript で再生・停止・速さを細かく操るなら Web Animations API。SVG の <animate> は、動きを SVG の図の中だけで完結させたいとき、とくに「押したら始まり、終わったら次へ」のような順番を、絵といっしょに HTML に書いておきたいときに向いています。MDN によると、<animate>・<animateTransform>・<animateMotion> は Baseline の「Widely available」で、2020年1月から主なブラウザで使えます。<set> は 2015年7月から使えます。",
    points: [
      "動かしたい図形の中に <animate> を入れ、attributeName・from/to・dur で「どの属性を・何から何へ・何秒で」を決める",
      "回す・大きくするのは <animateTransform>、道すじにそって進むのは <animateMotion>、パッと切りかえるのは <set>",
      "begin=\"id.click\" でクリックしたとき、begin=\"id.end\" で前の動きが終わったときに始められる",
      "アニメーション要素の fill は「色」ではなく「終わったあとの姿」。freeze で最後の姿のまま止まり、何も書かない(remove)ともとにもどる",
      "values と keyTimes で途中の値と時刻を決め、calcMode で「なめらかに変わる」か「パッと飛ぶ」かを選ぶ",
      "動きが苦手な人のために、止める手段を用意する。この見本では、JS の pauseAnimations() で一時停止できるようにしている",
    ],
    html: `<h1>🦉 SVG の &lt;animate&gt; で、図形を動かす</h1>
<p id="support" class="support"></p>
<p><button id="pause" type="button">⏸ ぜんぶ一時停止</button></p>

<h2>① &lt;animate&gt; — 属性の値を、時間で変える</h2>
<svg viewBox="0 0 300 120" role="img" aria-label="左から右へ動く紫の円と、大きさと色が変わる円">
  <line x1="20" y1="30" x2="280" y2="30" stroke="#d6cfe3" stroke-width="2" stroke-dasharray="4 4" />
  <!-- cx(横の位置)を 20 から 280 へ、3秒で。ずっとくり返す -->
  <circle cx="20" cy="30" r="12" fill="#8464e8">
    <animate attributeName="cx" from="20" to="280" dur="3s" repeatCount="indefinite" />
  </circle>
  <!-- values で途中の値も決める。1つの図形に、いくつも入れられる -->
  <circle cx="150" cy="85" r="10" fill="#8464e8">
    <animate attributeName="r" values="10;24;10" dur="2s" repeatCount="indefinite" />
    <animate attributeName="fill" values="#8464e8;#1f9e8e;#e85d9e;#8464e8" dur="6s" repeatCount="indefinite" />
  </circle>
</svg>

<h2>② &lt;animateTransform&gt; — 回す・大きくする</h2>
<svg viewBox="0 0 300 110" role="img" aria-label="回る四角と、大きくなったり小さくなったりする四角">
  <!-- rotate の値は「角度 中心のx 中心のy」 -->
  <rect x="40" y="25" width="60" height="60" rx="8" fill="#1f9e8e">
    <animateTransform attributeName="transform" type="rotate"
      from="0 70 55" to="360 70 55" dur="4s" repeatCount="indefinite" />
  </rect>
  <text x="70" y="106" text-anchor="middle">rotate</text>
  <!-- scale は (0, 0) を中心に大きくなるので、g で中心を (220, 55) に動かしておく -->
  <g transform="translate(220 55)">
    <rect x="-25" y="-25" width="50" height="50" rx="8" fill="#e85d9e">
      <animateTransform attributeName="transform" type="scale"
        values="1;1.5;1" dur="1.5s" repeatCount="indefinite" />
    </rect>
  </g>
  <text x="220" y="106" text-anchor="middle">scale</text>
</svg>

<h2>③ &lt;animateMotion&gt; — 道すじにそって進む</h2>
<svg viewBox="0 0 300 130" role="img" aria-label="曲がった道すじにそって進む2つの矢印">
  <path id="route" d="M20,100 C70,0 130,0 150,60 S240,130 280,30"
    fill="none" stroke="#d6cfe3" stroke-width="2" stroke-dasharray="4 4" />
  <!-- rotate="0": 向きは変わらない -->
  <path d="M-9,-6 L10,0 -9,6 -4,0 Z" fill="#1f9e8e">
    <animateMotion dur="5s" repeatCount="indefinite" rotate="0">
      <mpath href="#route" />
    </animateMotion>
  </path>
  <!-- rotate="auto": 進む向きに合わせて回る。1秒おくれて出発 -->
  <path d="M-9,-6 L10,0 -9,6 -4,0 Z" fill="#e85d9e">
    <animateMotion dur="5s" begin="1s" repeatCount="indefinite" rotate="auto">
      <mpath href="#route" />
    </animateMotion>
  </path>
  <text x="290" y="122" text-anchor="end"><tspan fill="#1f9e8e">■ rotate="0"</tspan>  <tspan fill="#e85d9e">■ rotate="auto"</tspan></text>
</svg>

<h2>④ begin と fill — 押したら始まり、終わったら次へ</h2>
<svg viewBox="0 0 300 110" role="img" aria-label="押すと棒がのびる。のびきると色が変わり、完了と出る">
  <g id="go" class="go">
    <rect x="10" y="10" width="90" height="34" rx="17" fill="#8464e8" />
    <text x="55" y="32" text-anchor="middle" fill="#ffffff">ここを押す</text>
  </g>
  <rect x="10" y="60" width="280" height="20" rx="10" fill="#f3f0fa" />
  <rect x="10" y="60" width="0" height="20" rx="10" fill="#8464e8">
    <!-- go がクリックされたら始まる。fill="freeze" で、のびたまま止まる -->
    <animate id="grow" attributeName="width" from="0" to="280" dur="2s"
      begin="go.click" fill="freeze" />
    <!-- grow が終わったら、2秒だけ色を切りかえる(fill を書かないので、もとにもどる) -->
    <set attributeName="fill" to="#1f9e8e" begin="grow.end" dur="2s" />
  </rect>
  <text x="150" y="102" text-anchor="middle" visibility="hidden" fill="#1f9e8e">
    完了!(2秒で消える)
    <set attributeName="visibility" to="visible" begin="grow.end" dur="2s" />
  </text>
</svg>

<h2>⑤ keyTimes と calcMode — 動き方を変える</h2>
<svg viewBox="0 0 300 130" role="img" aria-label="同じ距離を、ちがう動き方で進む3つの円">
  <g class="lane">
    <text x="20" y="18">A: from/to だけ(同じ速さ)</text>
    <circle cx="30" cy="30" r="9" fill="#8464e8">
      <animate attributeName="cx" from="30" to="270" dur="4s" repeatCount="indefinite" />
    </circle>
  </g>
  <g class="lane">
    <text x="20" y="58">B: keyTimes(はじめの2割の時間で、9割進む)</text>
    <circle cx="30" cy="70" r="9" fill="#1f9e8e">
      <animate attributeName="cx" values="30;246;270" keyTimes="0;0.2;1" dur="4s" repeatCount="indefinite" />
    </circle>
  </g>
  <g class="lane">
    <text x="20" y="98">C: calcMode="discrete"(パッと飛ぶ)</text>
    <circle cx="30" cy="110" r="9" fill="#e85d9e">
      <animate attributeName="cx" values="30;90;150;210;270" keyTimes="0;0.2;0.4;0.6;0.8"
        calcMode="discrete" dur="4s" repeatCount="indefinite" />
    </circle>
  </g>
</svg>`,
    css: `body {
  font-family: sans-serif;
  padding: 16px;
  color: #3d3450;
}
h1 { font-size: 20px; }
h2 { font-size: 16px; margin: 20px 0 6px; }
.support { font-size: 14px; }

/* CSS は見た目だけ。動きは、すべて SVG の中のアニメーション要素 */
svg {
  display: block;
  width: 100%;
  max-width: 420px;
  background: #faf8ff;
  border: 1px solid #e4def0;
  border-radius: 12px;
}
svg text { font-size: 11px; }
/* fill 属性のない文字だけ、サイトの文字色にする */
svg text:not([fill]) { fill: #3d3450; }
.go { cursor: pointer; }
.go text { font-weight: bold; }

button {
  font: inherit;
  padding: 6px 14px;
  border: 2px solid #8464e8;
  border-radius: 999px;
  background: #ffffff;
  color: #8464e8;
  cursor: pointer;
}`,
    js: `// 動きそのものは、SVG のアニメーション要素だけで動いています。
// ここでは「一時停止」のボタンと、対応しているかの表示だけを作ります。
const support = document.querySelector("#support");
const pauseButton = document.querySelector("#pause");
const svgs = document.querySelectorAll("svg");

if ("SVGAnimateElement" in window) {
  support.textContent = "✅ このブラウザは SVG のアニメーション要素に対応しています";
} else {
  support.textContent = "⚠️ このブラウザは SVG のアニメーション要素に対応していないようです";
}

let paused = false;

function setPaused(value) {
  paused = value;
  // pauseAnimations() は、その <svg> の中の時計を止める。
  // <svg> ごとに時計があるので、1つずつ止める
  svgs.forEach((svg) => (paused ? svg.pauseAnimations() : svg.unpauseAnimations()));
  pauseButton.textContent = paused ? "▶ ぜんぶ再開" : "⏸ ぜんぶ一時停止";
}

pauseButton.addEventListener("click", () => setPaused(!paused));

// 「視差効果を減らす」などの設定の人には、はじめは止めておく。
// SMIL の動きは CSS の animation ではないので、CSS では止められない
if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
  setPaused(true);
  support.textContent += "(動きを減らす設定なので、止めてあります)";
}`,
  },
  {
    id: "js-math-random",
    title: "Math.random() — サイコロ・くじびき・シャッフルを作る「でたらめな数」の使い方",
    category: "JS",
    level: "基礎",
    date: "2026-12-27",
    summary:
      "Math.random() は、0 以上 1 未満のでたらめな小数を返す命令です。Math.floor() と組み合わせると「1〜6 のサイコロ」のような整数が作れ、並びかえ(シャッフル)にも使えます。ただし、パスワードのような安全が大事な値には使わず、crypto.getRandomValues() を使います。",
    description:
      "ゲームのサイコロ、くじびき、今日のおすすめをランダムに出す、といった「でたらめに選ぶ」処理は、Math.random() から始まります。MDN によると、Math.random() は、0 以上 1 未満の小数を、だいたい同じ確からしさ(一様)で返します。0 は出ることがありますが、1 は出ません。このままでは 0.7302… のような小数なので、「何倍かして、Math.floor()(小数点以下を切り捨てる命令)で整数にする」のが基本の形です。たとえば Math.floor(Math.random() * 6) は 0〜5 のどれかになり、それに 1 を足すと 1〜6 のサイコロになります。MDN は、ここで Math.round()(四捨五入)を使うと、出やすさがかたよってしまうと注意しています。この見本では、6000回ふってその差をグラフで見られます。また、配列をでたらめに並びかえるには、うしろから順に「自分より前のどれかと入れかえる」やり方(フィッシャー–イェーツのシャッフル)を使うと、どの並びも同じ確からしさになります。注意したいのは、Math.random() が作るのは、計算で作った「でたらめに見える数」(擬似乱数)で、MDN は、安全にかかわること(パスワード・合言葉・トークンなど)には使わないように、と書いていることです。そのような値には、Web Crypto API の crypto.getRandomValues() を使います。MDN によると、Math.random() と crypto.getRandomValues() は、どちらも Baseline の「Widely available」で、2015年7月から主なブラウザで使えます。",
    points: [
      "Math.random() は 0 以上 1 未満の小数を返す。0 は出ることがあるが、1 は出ない",
      "min 以上 max 以下の整数は Math.floor(Math.random() * (max - min + 1)) + min。Math.floor で切り捨てるのがポイント",
      "Math.round(四捨五入)を使うと、はしの数が出にくくなり、かたよる(MDN も注意している)",
      "配列のシャッフルは、うしろから「0〜自分の番号」のどれかと入れかえるフィッシャー–イェーツのやり方にする",
      "Math.random() は安全にかかわる値には使わない。パスワードや合言葉には crypto.getRandomValues() を使う",
      "Math.random() には、決まった並びを出すための「たね(シード)」を自分で決める方法がない(MDN)",
    ],
    html: `<h1>🎲 Math.random() で、でたらめな数を作る</h1>

<section class="box">
  <h2>① サイコロ(1〜6)</h2>
  <div class="dice-row">
    <span id="die" class="die" aria-live="polite">?</span>
    <button id="roll" type="button">ふる</button>
  </div>
  <p id="dieText" class="note">ボタンを押すと、1〜6 のどれかが出ます。</p>
</section>

<section class="box">
  <h2>② 好きな範囲の整数</h2>
  <p class="range">
    <label>最小 <input id="min" type="number" value="10"></label>
    <label>最大 <input id="max" type="number" value="20"></label>
    <button id="pick" type="button">えらぶ</button>
  </p>
  <p>結果: <strong id="picked">-</strong></p>
</section>

<section class="box">
  <h2>③ 6000回ふって、出やすさをくらべる</h2>
  <button id="many" type="button">6000回ふる</button>
  <div class="charts">
    <div>
      <h3>○ Math.floor(Math.random() * 6) + 1</h3>
      <div id="floorChart" class="chart"></div>
    </div>
    <div>
      <h3>× Math.round(Math.random() * 5) + 1</h3>
      <div id="roundChart" class="chart"></div>
    </div>
  </div>
  <p class="note">どちらも 1〜6 が出ますが、下の × のほうは 1 と 6 が出にくくなります。</p>
</section>

<section class="box">
  <h2>④ くじびきの順番(シャッフル)</h2>
  <ol id="names"></ol>
  <button id="shuffle" type="button">まぜる</button>
</section>

<section class="box">
  <h2>⑤ 安全な乱数で、合言葉を作る</h2>
  <p>合言葉: <code id="code">-</code></p>
  <button id="makeCode" type="button">作る(crypto.getRandomValues)</button>
  <p class="note">パスワードや合言葉のように、他の人に当てられては困る値には、Math.random() ではなくこちらを使います。</p>
</section>`,
    css: `body { font-family: sans-serif; padding: 12px; color: #3b3355; background: #fbfaff; }
h1 { font-size: 1.3rem; }
h2 { font-size: 1rem; margin: 0 0 8px; color: #6a4bd0; }
h3 { font-size: 0.78rem; margin: 6px 0; font-family: monospace; font-weight: normal; }
.box { margin-bottom: 14px; padding: 12px; border: 2px solid #ddd6fe; border-radius: 12px; background: #fff; }
.dice-row { display: flex; align-items: center; gap: 14px; }
.die { display: inline-grid; place-items: center; width: 64px; height: 64px; font-size: 52px; line-height: 1; border-radius: 12px; background: #f3efff; }
.die.spin { animation: spin 0.35s ease-out; }
@keyframes spin { from { transform: rotate(-200deg) scale(0.6); } to { transform: rotate(0) scale(1); } }
button { padding: 6px 14px; border: none; border-radius: 8px; background: #7c3aed; color: #fff; font-size: 0.9rem; cursor: pointer; }
button:hover { background: #6d28d9; }
.range { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
.range input { width: 70px; padding: 4px; border: 1px solid #a78bfa; border-radius: 6px; }
.note { margin: 6px 0 0; font-size: 0.82rem; color: #6b5f80; }
.charts { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px; margin-top: 8px; }
.chart { display: flex; align-items: flex-end; gap: 6px; height: 120px; padding: 4px 4px 0; border-bottom: 2px solid #c4b5fd; }
.bar { flex: 1; display: flex; flex-direction: column; justify-content: flex-end; align-items: center; height: 100%; font-size: 0.7rem; }
.bar span { display: block; width: 100%; border-radius: 4px 4px 0 0; background: #8464e8; transition: height 0.3s; }
.bar.bad span { background: #e85d9e; }
.bar b { font-weight: normal; margin-bottom: 2px; }
.bar i { font-style: normal; margin-top: 2px; }
#names { margin: 0 0 8px; padding-left: 24px; }
#names li { padding: 2px 0; }
code { padding: 2px 6px; border-radius: 6px; background: #f3efff; font-size: 1.1rem; letter-spacing: 0.08em; }`,
    js: `// min 以上 max 以下の整数を、でたらめに1つ返す(MDN の getRandomIntInclusive と同じ考え方)
function randomInt(min, max) {
  const lo = Math.ceil(min);
  const hi = Math.floor(max);
  return Math.floor(Math.random() * (hi - lo + 1)) + lo;
}

// ① サイコロ
const faces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];
const die = document.getElementById("die");
document.getElementById("roll").addEventListener("click", () => {
  const n = randomInt(1, 6);
  die.textContent = faces[n - 1];
  die.classList.remove("spin");
  void die.offsetWidth; // アニメーションを、もう一度はじめから動かすため
  die.classList.add("spin");
  document.getElementById("dieText").textContent = n + " が出ました";
});

// ② 好きな範囲の整数
document.getElementById("pick").addEventListener("click", () => {
  const min = Number(document.getElementById("min").value);
  const max = Number(document.getElementById("max").value);
  const out = document.getElementById("picked");
  if (!Number.isFinite(min) || !Number.isFinite(max) || min > max) {
    out.textContent = "最小 ≦ 最大 になるように入れてください";
    return;
  }
  out.textContent = randomInt(min, max);
});

// ③ 6000回ふって数える
const floorWay = () => Math.floor(Math.random() * 6) + 1;  // ○ 1〜6 が同じくらい
const roundWay = () => Math.round(Math.random() * 5) + 1;  // × 1 と 6 が半分くらいしか出ない

function count(times, how) {
  const counts = [0, 0, 0, 0, 0, 0];
  for (let i = 0; i < times; i++) {
    counts[how() - 1]++;
  }
  return counts;
}

function drawChart(el, counts, bad) {
  el.replaceChildren();
  const top = 2000; // 棒の高さの目もり(1000回が半分の高さ)
  counts.forEach((c, i) => {
    const bar = document.createElement("div");
    bar.className = bad ? "bar bad" : "bar";
    const num = document.createElement("b");
    num.textContent = c;
    const fill = document.createElement("span");
    fill.style.height = Math.min(100, (c / top) * 100) + "%";
    const label = document.createElement("i");
    label.textContent = i + 1;
    bar.append(num, fill, label);
    el.append(bar);
  });
}

function rollMany() {
  drawChart(document.getElementById("floorChart"), count(6000, floorWay), false);
  drawChart(document.getElementById("roundChart"), count(6000, roundWay), true);
}
document.getElementById("many").addEventListener("click", rollMany);
rollMany();

// ④ フィッシャー–イェーツのシャッフル(もとの配列は変えずに、新しい配列を返す)
function shuffle(array) {
  const a = array.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1)); // 0〜i のどれか
    [a[i], a[j]] = [a[j], a[i]];                    // i 番目と j 番目を入れかえる
  }
  return a;
}

const members = ["あおい", "かいと", "さくら", "たける", "なな", "はると"];
function showNames(list) {
  const ol = document.getElementById("names");
  ol.replaceChildren(...list.map((name) => {
    const li = document.createElement("li");
    li.textContent = name;
    return li;
  }));
}
document.getElementById("shuffle").addEventListener("click", () => showNames(shuffle(members)));
showNames(members);

// ⑤ 安全な乱数: 0 以上 max 未満の整数(かたよらないように、はみ出た値は引きなおす)
function secureInt(max) {
  const range = 4294967296;                      // Uint32 が取れる値の数(2 の 32 乗)
  const limit = range - (range % max);           // max の倍数で、いちばん大きいところまでを使う
  const buf = new Uint32Array(1);
  do {
    crypto.getRandomValues(buf);
  } while (buf[0] >= limit);
  return buf[0] % max;
}

// まちがえやすい 0 と O、1 と I を抜いた 32 文字
const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
document.getElementById("makeCode").addEventListener("click", () => {
  let code = "";
  for (let i = 0; i < 8; i++) {
    code += letters[secureInt(letters.length)];
  }
  document.getElementById("code").textContent = code;
});`,
  },
  {
    id: "css-counters",
    title: "CSS カウンター — 見出しや手順に、CSS だけで自動の番号を付ける",
    category: "CSS",
    level: "応用",
    date: "2026-12-28",
    summary:
      "CSS カウンターは、CSS の中で数を数えて、::before などに「第1章」「2.1」のような番号を表示するしくみです。見出しを足したり消したりしても、番号は自動で付け直されます。チェックした数を数えることもできます。",
    description:
      "説明書や長い記事では、「1. はじめに」「2. 準備」「2.1 道具」のように、見出しに番号を付けたくなります。HTML に番号を手で書くと、途中に見出しを1つ足しただけで、うしろの番号を全部直さなければなりません。CSS カウンター(CSS counters)を使うと、CSS が数を数えて、自動で番号を付けてくれます。MDN によると、使う道具は3つのプロパティと2つの関数です。counter-reset で数を入れる「入れもの(カウンター)」を作り(はじめは 0)、counter-increment で数を増やし(何も書かなければ 1 ずつ)、counter-set で数を好きな値にします。そして ::before や ::after(要素の前やうしろに、CSS で中身を足す疑似要素)の content に counter(名前) と書くと、その数が表示されます。counters(名前, \".\") を使うと、入れ子になったカウンターを「2.1.3」のようにつなげて表示できます。番号の書き方は、upper-roman(Ⅰ・Ⅱ…のローマ数字)や lower-alpha(a・b・c…)のように、リストの list-style-type と同じ名前で変えられます。CSS カウンターは、Baseline の「Widely available」で、web-features によると 2015年7月から主なブラウザで使え、2018年1月に「Widely available」になりました。",
    points: [
      "counter-reset でカウンターを作る(はじめは 0。counter-reset: sec 3 なら 3 から)",
      "counter-increment で増やす。何も書かなければ 1 ずつ。-1 と書けば減らせる",
      "::before などの content に counter(名前) で表示。counter(名前, upper-roman) で書き方を変えられる",
      "counters(名前, \".\") は、入れ子のカウンターを外から順に「2.1.3」のようにつなげる",
      "display: none の要素は数えられない。チェックした input だけを数える、といった使い方もできる",
      "番号は CSS が足す飾り。文書の順番として意味がある番号のリストは、まず HTML の <ol> を使う",
    ],
    html: `<h1>🔢 CSS カウンターで、自動の番号</h1>

<section class="box">
  <h2 class="demo-title">① 見出しに「第1章」「1-1」を付ける</h2>
  <article id="doc" class="doc">
    <h3>はじめに</h3>
    <h4>このページについて</h4>
    <h4>読み方</h4>
    <h3>準備</h3>
    <h4>道具をそろえる</h4>
  </article>
  <p class="buttons">
    <button id="addChapter" type="button">章を足す</button>
    <button id="addSection" type="button">節を足す</button>
    <button id="removeFirst" type="button">最初の章を消す</button>
  </p>
  <p class="note">HTML には番号を書いていません。足したり消したりすると、番号が自動で付け直されます。</p>
</section>

<section class="box">
  <h2 class="demo-title">② 入れ子の番号「2.1.3」(counters 関数)</h2>
  <ol class="nested">
    <li>材料を用意する</li>
    <li>生地を作る
      <ol>
        <li>粉をふるう</li>
        <li>卵をまぜる
          <ol>
            <li>白身を泡立てる</li>
            <li>黄身を足す</li>
          </ol>
        </li>
      </ol>
    </li>
    <li>焼く</li>
  </ol>
</section>

<section class="box">
  <h2 class="demo-title">③ チェックした数を、CSS だけで数える</h2>
  <div class="todo">
    <label><input type="checkbox" checked> 顔を洗う</label>
    <label><input type="checkbox"> 朝ごはんを食べる</label>
    <label><input type="checkbox"> 歯をみがく</label>
    <label><input type="checkbox"> 持ち物を確かめる</label>
    <p class="total"></p>
  </div>
  <p class="note">この数は JavaScript で数えていません。:checked の input だけで counter-increment しています。</p>
</section>

<section class="box">
  <h2 class="demo-title">④ 番号の書き方を変える</h2>
  <p>
    <label>書き方
      <select id="style">
        <option value="decimal">decimal(1, 2, 3)</option>
        <option value="decimal-leading-zero">decimal-leading-zero(01, 02)</option>
        <option value="upper-roman">upper-roman(I, II, III)</option>
        <option value="lower-alpha">lower-alpha(a, b, c)</option>
      </select>
    </label>
  </p>
  <ul id="styled" class="styled">
    <li>春</li>
    <li>夏</li>
    <li>秋</li>
    <li>冬</li>
  </ul>
</section>

<section class="box">
  <h2 class="demo-title">⑤ 数を減らす(カウントダウン)</h2>
  <ul class="countdown">
    <li>じゅんび</li>
    <li>よーい</li>
    <li>どん!</li>
  </ul>
  <p class="note">counter-reset: down 4 で 4 から始め、counter-increment: down -1 で 1 ずつ減らしています。</p>
</section>`,
    css: `body { font-family: sans-serif; padding: 12px; color: #3b3355; background: #fbfaff; }
h1 { font-size: 1.3rem; }
.demo-title { font-size: 1rem; margin: 0 0 8px; color: #6a4bd0; }
.box { margin-bottom: 14px; padding: 12px; border: 2px solid #ddd6fe; border-radius: 12px; background: #fff; }
.note { font-size: 0.82rem; color: #6b6480; margin: 6px 0 0; }
.buttons { display: flex; flex-wrap: wrap; gap: 6px; }
button { padding: 6px 12px; border: none; border-radius: 8px; background: #7c3aed; color: #fff; font-size: 0.85rem; cursor: pointer; }
button:hover { background: #6d28d9; }

/* ① 見出しの番号 */
.doc { counter-reset: chapter; }          /* 章のカウンターを作る(0) */
.doc h3 {
  counter-increment: chapter;             /* 章が出るたびに +1 */
  counter-reset: section;                 /* 章が変わったら、節を 0 にもどす */
  margin: 10px 0 4px; font-size: 1rem;
}
.doc h3::before {
  content: "第" counter(chapter) "章 ";
  color: #7c3aed;
}
.doc h4 { counter-increment: section; margin: 2px 0 2px 1em; font-size: 0.92rem; font-weight: normal; }
.doc h4::before {
  content: counter(chapter) "-" counter(section) " ";
  color: #e85d9e; font-weight: bold;
}

/* ② 入れ子の番号 */
.nested, .nested ol { counter-reset: step; list-style: none; padding-left: 1.2em; margin: 4px 0; }
.nested li { counter-increment: step; margin: 3px 0; }
.nested li::before {
  content: counters(step, ".") " ";      /* 外から順に . でつなぐ */
  font-weight: bold; color: #1f9e8e;
}

/* ③ チェックした数 */
.todo { counter-reset: done total; display: grid; gap: 4px; }
.todo input { counter-increment: total; }           /* すべての input を数える */
.todo input:checked { counter-increment: total done; } /* チェック済みは両方 +1 */
.todo .total { margin: 6px 0 0; font-weight: bold; }
.todo .total::after {
  content: "できた数: " counter(done) " / " counter(total);
  color: #c2185b;
}

/* ④ 書き方 */
.styled { counter-reset: season; list-style: none; padding-left: 0; display: flex; gap: 8px; }
.styled li { counter-increment: season; padding: 6px 10px; border-radius: 8px; background: #f3efff; }
.styled li::before { content: counter(season, var(--style, decimal)) ". "; font-weight: bold; color: #7c3aed; }

/* ⑤ カウントダウン */
.countdown { counter-reset: down 4; list-style: none; padding-left: 0; }
.countdown li { counter-increment: down -1; margin: 3px 0; }
.countdown li::before {
  content: counter(down);
  display: inline-grid; place-items: center; width: 1.6em; height: 1.6em; margin-right: 6px;
  border-radius: 50%; background: #1f9e8e; color: #fff; font-weight: bold;
}`,
    js: `// 番号は CSS が数えるので、JS は「見出しを足す・消す」だけ。番号の計算はしていない
const doc = document.getElementById("doc");
let added = 0;

document.getElementById("addChapter").addEventListener("click", () => {
  added++;
  const h3 = document.createElement("h3");
  h3.textContent = "足した章 " + added;
  doc.append(h3);
});

document.getElementById("addSection").addEventListener("click", () => {
  added++;
  const h4 = document.createElement("h4");
  h4.textContent = "足した節 " + added;
  doc.append(h4); // 最後の章の節として番号が付く
});

document.getElementById("removeFirst").addEventListener("click", () => {
  const first = doc.querySelector("h3");
  if (!first) return;
  // 最初の章と、その次の章までのあいだの節もいっしょに消す
  let next = first.nextElementSibling;
  while (next && next.tagName === "H4") {
    const remove = next;
    next = next.nextElementSibling;
    remove.remove();
  }
  first.remove();
});

// ④ 書き方は CSS 変数 --style で切りかえる
const select = document.getElementById("style");
const styled = document.getElementById("styled");
select.addEventListener("change", () => {
  styled.style.setProperty("--style", select.value);
});`,
  },
  {
    id: "html-headings",
    title: "見出し(h1〜h6)— 大きさではなく「文書の組み立て」を表すタグ",
    category: "HTML",
    level: "基礎",
    date: "2026-12-29",
    summary:
      "h1〜h6 は、文章の「章・節・項」のような組み立てを表すタグです。h1 がいちばん上、h6 がいちばん下。レベルをとばさずに使うと、目次を自動で作れたり、画面を読み上げる道具で見出しから見出しへ飛べたりします。",
    description:
      "本には「第1章」「1-1」「1-1-1」のような見出しがあり、どこに何が書いてあるかが一目でわかります。Web ページでこの役目をするのが、h1・h2・h3・h4・h5・h6 の6つの見出しのタグです。MDN によると、h1 がいちばん上のレベル、h6 がいちばん下のレベルで、ページにはふつう、そのページの内容を表す h1 を1つだけ置きます(<title> に近い役目です)。その下の大きなまとまりを h2、h2 の中の小さなまとまりを h3、のように、レベルをとばさずに使います。MDN は、h2 のあとにいきなり h4 を置くような「レベルをとばす」使い方をしないように書いています。理由の1つが、スクリーンリーダー(画面の文字を読み上げる道具)です。スクリーンリーダーを使う人は、見出しから見出しへ飛んで、ページの中身をざっと確かめることがよくあります。レベルがとんでいると、「この間に何か読みのがしたかな?」とまよわせてしまいます。もう1つ大事なのが、「文字を大きくしたいから h1 を使う」をしないことです。見出しのタグは文字の大きさではなく、文書の組み立て(意味)を表すものなので、大きさは CSS の font-size で変えます。h1〜h6 は、MDN では Baseline の「Widely available」で、2015年7月から主なブラウザで使えます。",
    points: [
      "h1〜h6 は、文書の組み立て(章・節・項)を表す。h1 がいちばん上、h6 がいちばん下",
      "h1 は、ページの内容を表す見出しとして、ふつう1ページに1つ",
      "レベルはとばさない。h2 の次の小さなまとまりは h3(h4 にしない)",
      "文字の大きさのために見出しのタグを選ばない。大きさは CSS の font-size で変える",
      "見出しが正しく並んでいると、目次を自動で作れ、スクリーンリーダーでも見出しから見出しへ飛べる",
      "nav や section に aria-labelledby で見出しを結びつけると、そのまとまりの名前にもなる",
    ],
    html: `<h1>📑 見出しで、文書を組み立てる</h1>

<section class="box">
  <h2 class="demo-title">① 見出しから、目次を自動で作る</h2>
  <nav class="toc" aria-labelledby="tocTitle">
    <p id="tocTitle" class="toc-title">もくじ(JS が見出しを読んで作る)</p>
    <ol id="toc"></ol>
  </nav>
  <article id="doc" class="doc">
    <h2 id="cake-tools">道具をそろえる</h2>
    <p>ボウルと泡立て器、型を用意します。</p>
    <h3 id="cake-bowl">ボウルの選び方</h3>
    <p>大きめのものが使いやすいです。</p>
    <h2 id="cake-make">生地を作る</h2>
    <p>材料を順番にまぜます。</p>
    <h3 id="cake-egg">卵をまぜる</h3>
    <p>白身と黄身を分けてから…</p>
    <h3 id="cake-flour">粉を入れる</h3>
    <p>ふるってから入れます。</p>
    <h2 id="cake-bake">焼く</h2>
    <p>170℃ で焼きます。</p>
  </article>
</section>

<section class="box">
  <h2 class="demo-title">② 見出しのレベルを調べる</h2>
  <p class="buttons">
    <button id="showBad" type="button">よくない例を見る</button>
    <button id="showGood" type="button">よい例を見る</button>
  </p>
  <div id="sample" class="sample"></div>
  <ul id="report" class="report"></ul>
</section>

<section class="box">
  <h2 class="demo-title">③ 大きさは CSS で変える</h2>
  <h3 class="small-heading">この h3 は、CSS で小さくしています</h3>
  <p class="note-strong">ここは見出しではないので p。大きく見せたいだけなら CSS を使う</p>
  <p class="note">見出しのタグは「どのレベルのまとまりか」で選び、見た目は CSS で決めます。</p>
</section>`,
    css: `body { font-family: sans-serif; padding: 12px; color: #3b3355; background: #fbfaff; }
h1 { font-size: 1.3rem; }
.demo-title { font-size: 1rem; margin: 0 0 8px; color: #6a4bd0; }
.box { margin-bottom: 14px; padding: 12px; border: 2px solid #ddd6fe; border-radius: 12px; background: #fff; }
.note { font-size: 0.82rem; color: #6b6480; margin: 6px 0 0; }
.buttons { display: flex; flex-wrap: wrap; gap: 6px; }
button { padding: 6px 12px; border: none; border-radius: 8px; background: #7c3aed; color: #fff; font-size: 0.85rem; cursor: pointer; }
button:hover { background: #6d28d9; }

/* ① 目次と本文 */
.toc { padding: 8px 12px; border-radius: 10px; background: #f3efff; margin-bottom: 8px; }
.toc-title { margin: 0 0 4px; font-weight: bold; font-size: 0.9rem; }
.toc ol { margin: 0; padding-left: 1.4em; }
.toc ol ol { padding-left: 1.2em; list-style: lower-alpha; }
.toc a { color: #6a4bd0; }
.doc h2 { font-size: 1.05rem; margin: 12px 0 4px; border-left: 5px solid #7c3aed; padding-left: 6px; }
.doc h3 { font-size: 0.95rem; margin: 8px 0 2px 1em; color: #1f9e8e; }
.doc p { margin: 2px 0 2px 1em; font-size: 0.9rem; }

/* ② 調べる */
.sample { padding: 8px; border: 2px dashed #ddd6fe; border-radius: 10px; }
.sample > * { margin: 4px 0; }
.sample [data-level]::before {
  content: "h" attr(data-level) " ";
  font-size: 0.75rem; color: #fff; background: #9a90ad; border-radius: 4px; padding: 0 4px; margin-right: 4px;
}
.report { padding-left: 1.2em; font-size: 0.88rem; }
.report .ng { color: #c2185b; font-weight: bold; }
.report .ok { color: #137a6d; font-weight: bold; }

/* ③ 大きさは CSS */
.small-heading { font-size: 0.9rem; margin: 4px 0; }
.note-strong { font-size: 1.2rem; font-weight: bold; color: #e85d9e; margin: 4px 0; }`,
    js: `// ① 本文の h2・h3 を読んで、入れ子の目次を作る
const toc = document.getElementById("toc");
let currentList = null; // いまの h2 の下に作る、h3 用のリスト

document.querySelectorAll("#doc h2, #doc h3").forEach((heading) => {
  const li = document.createElement("li");
  const a = document.createElement("a");
  a.href = "#" + heading.id;          // 見出しの id へ飛ぶリンク
  a.textContent = heading.textContent;
  li.append(a);

  if (heading.tagName === "H2") {
    toc.append(li);
    currentList = document.createElement("ol");
    li.append(currentList);
  } else if (currentList) {
    currentList.append(li);           // h3 は、直前の h2 の下に入れる
  }
});

// ② 見出しのレベルを、上から順に調べる
const bad = [
  ["h1", "ケーキの作り方"],
  ["h3", "道具をそろえる"],              // h1 の次に h3(h2 をとばしている)
  ["h2", "生地を作る"],
  ["h5", "卵をまぜる"],                  // h2 の次に h5(h3・h4 をとばしている)
  ["h1", "焼く"],                        // 2つ目の h1
];
const good = [
  ["h1", "ケーキの作り方"],
  ["h2", "道具をそろえる"],
  ["h2", "生地を作る"],
  ["h3", "卵をまぜる"],
  ["h2", "焼く"],
];

const sample = document.getElementById("sample");
const report = document.getElementById("report");

function check(list) {
  // 見本の中では、本物の h1〜h5 ではなく p で見せる(このページの見出しの並びをこわさないため)
  sample.replaceChildren(...list.map(([tag, text]) => {
    const p = document.createElement("p");
    p.dataset.level = tag.slice(1);
    p.textContent = text;
    p.style.marginLeft = (Number(tag.slice(1)) - 1) + "em";
    return p;
  }));

  const messages = [];
  let previous = 0;
  let h1Count = 0;
  for (const [tag, text] of list) {
    const level = Number(tag.slice(1));
    if (level === 1) h1Count++;
    if (previous > 0 && level > previous + 1) {
      messages.push(["ng", "「" + text + "」: h" + previous + " の次に h" + level + "。h" + (previous + 1) + " にする"]);
    }
    previous = level;
  }
  if (h1Count !== 1) messages.push(["ng", "h1 が " + h1Count + " 個あります。ふつうは1ページに1つ"]);
  if (messages.length === 0) messages.push(["ok", "レベルのとびはありません。h1 も1つです"]);

  report.replaceChildren(...messages.map(([kind, text]) => {
    const li = document.createElement("li");
    li.className = kind;
    li.textContent = text;
    return li;
  }));
}

document.getElementById("showBad").addEventListener("click", () => check(bad));
document.getElementById("showGood").addEventListener("click", () => check(good));
check(bad);`,
  },
  {
    id: "js-addeventlistener-options",
    title: "addEventListener のオプション(once・passive・signal)— リスナーを「1回だけ」「まとめて外す」",
    category: "JS",
    level: "応用",
    date: "2026-12-30",
    summary:
      "addEventListener の3つ目には、{ once: true } のようなオプションの入れ物を渡せます。once で「1回だけ動いて自動で外れる」、signal で「AbortController の abort() でまとめて外す」、passive で「preventDefault() を呼ばないと約束して、スクロールをなめらかにする」ができます。",
    description:
      "addEventListener(イベント(クリックやキーを押すなどのできごと)が起きたときに動く関数=リスナーを登録するメソッド)は、ふだん addEventListener(\"click\", 関数) のように2つの値で使います。MDN によると、3つ目に options というオブジェクトを渡すと、リスナーの動き方を細かく決められます。once を true にすると、リスナーは多くても1回だけ動き、動いたあとに自動で外れます。signal に AbortSignal(AbortController が持つ「やめて」の合図)を渡すと、その AbortController の abort() を呼んだときに、リスナーが外れます。同じ signal をいくつものリスナーに渡しておけば、abort() を1回呼ぶだけで、全部をまとめて外せます。removeEventListener を何回も書かなくてよく、無名関数(名前のない関数)で登録したリスナーも外せます。passive を true にすると、「このリスナーは preventDefault()(ブラウザのいつもの動きを止めるメソッド)を呼びません」と約束したことになります。MDN によると、ブラウザはリスナーが終わるのを待たずにスクロールなどを始められるので、動きのカクつきを防げます。約束をやぶって preventDefault() を呼んでも、何も起きません(コンソールに注意が出ることがあります)。また、wheel・mousewheel・touchstart・touchmove のイベントを Window・Document・documentElement・body に付けたときは、passive のはじめの値が true になります。capture を true にすると、イベントが下の要素にとどく前の「キャプチャの段階」で動きます。MDN では、addEventListener は Baseline の「Widely available」で、2015年7月から主なブラウザで使えます(一部の機能は、対応の時期がちがうことがあると書かれています)。",
    points: [
      "3つ目の引数に { once: true } のようなオブジェクトを渡すと、リスナーの動き方を決められる",
      "once: true … 多くても1回だけ動き、動いたあとに自動で外れる",
      "signal … AbortController の abort() を呼ぶと外れる。同じ signal を渡したリスナーを、まとめて外せる",
      "passive: true … preventDefault() を呼ばない約束。呼んでも何も起きない。スクロールがなめらかになる",
      "wheel・touchstart・touchmove を window・document・body に付けると、passive のはじめの値は true",
      "同じ関数を同じ要素・同じイベント・同じ capture で2回登録しても、1回分になる(無名関数は毎回ちがう関数なので2回分になる)",
    ],
    html: `<h1>🎧 addEventListener のオプション</h1>

<section class="box">
  <h2 class="demo-title">① once — 1回だけ受け取る</h2>
  <button id="coupon" type="button">クーポンを受け取る</button>
  <p id="couponLog" class="log">まだ押していません</p>
</section>

<section class="box">
  <h2 class="demo-title">② signal — まとめて外す</h2>
  <p class="buttons">
    <button id="start" type="button">ゲームを始める</button>
    <button id="stop" type="button" disabled>ゲームを終わる(abort)</button>
  </p>
  <div id="field" class="field" tabindex="0">ここをクリックするか、ここを選んでキーを押してね</div>
  <p id="gameLog" class="log">クリック 0 回 / キー 0 回</p>
</section>

<section class="box">
  <h2 class="demo-title">③ passive — preventDefault() を呼ばない約束</h2>
  <div class="scrolls">
    <div class="scroller" id="notPassive">
      <p class="label">passive: false</p>
      <p>ホイールでスクロールしてみてね。</p><p>preventDefault() が効くので…</p><p>動かない</p><p>4</p><p>5</p><p>6</p><p>7</p>
    </div>
    <div class="scroller" id="isPassive">
      <p class="label">passive: true</p>
      <p>ホイールでスクロールしてみてね。</p><p>preventDefault() は無視されて…</p><p>動く</p><p>4</p><p>5</p><p>6</p><p>7</p>
    </div>
  </div>
  <p id="wheelLog" class="log">ホイールを回すと、ここに結果が出ます</p>
</section>

<section class="box">
  <h2 class="demo-title">④ 同じ関数を2回登録すると?</h2>
  <p class="buttons">
    <button id="sameFn" type="button">同じ関数を2回登録したボタン</button>
    <button id="anonFn" type="button">無名関数を2回登録したボタン</button>
  </p>
  <p id="twiceLog" class="log">押すと、リスナーが何回動いたかが出ます</p>
</section>`,
    css: `body { font-family: sans-serif; padding: 12px; color: #3b3355; background: #fbfaff; }
h1 { font-size: 1.3rem; }
.demo-title { font-size: 1rem; margin: 0 0 8px; color: #6a4bd0; }
.box { margin-bottom: 14px; padding: 12px; border: 2px solid #ddd6fe; border-radius: 12px; background: #fff; }
.buttons { display: flex; flex-wrap: wrap; gap: 6px; margin: 0 0 8px; }
button { padding: 6px 12px; border: none; border-radius: 8px; background: #7c3aed; color: #fff; font-size: 0.85rem; cursor: pointer; }
button:hover { background: #6d28d9; }
button:disabled { background: #c4b5fd; cursor: not-allowed; }
.log { margin: 8px 0 0; padding: 6px 10px; border-radius: 8px; background: #f3efff; font-size: 0.88rem; }

/* ② signal */
.field { padding: 18px; border: 2px dashed #c4b5fd; border-radius: 10px; text-align: center; font-size: 0.88rem; }
.field.on { border-color: #1f9e8e; background: #e0f5f1; }
.field:focus { outline: 3px solid #8464e8; }

/* ③ passive */
.scrolls { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.scroller { height: 110px; overflow-y: auto; border: 2px solid #ddd6fe; border-radius: 10px; padding: 0 8px; font-size: 0.85rem; }
.scroller p { margin: 6px 0; }
.label { position: sticky; top: 0; background: #fff; font-weight: bold; color: #e85d9e; }`,
    js: `// ① once: true … 1回動いたら、自動で外れる
const couponLog = document.getElementById("couponLog");
document.getElementById("coupon").addEventListener("click", () => {
  couponLog.textContent = "🎉 クーポンを受け取りました(もう一度押しても、何も起きません)";
}, { once: true });

// ② signal … abort() で、同じ signal を渡したリスナーを全部まとめて外す
const field = document.getElementById("field");
const gameLog = document.getElementById("gameLog");
const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
let controller = null;
let clicks = 0;
let keys = 0;

function showGame() {
  gameLog.textContent = "クリック " + clicks + " 回 / キー " + keys + " 回" + (controller ? "(受付中)" : "(止まっています)");
}

startBtn.addEventListener("click", () => {
  controller = new AbortController();
  const { signal } = controller;
  clicks = 0;
  keys = 0;
  // 無名関数でも、signal を渡しておけばあとで外せる
  field.addEventListener("click", () => { clicks++; showGame(); }, { signal });
  field.addEventListener("keydown", () => { keys++; showGame(); }, { signal });
  // 外れたときに知らせてもらう(signal の abort イベント)
  signal.addEventListener("abort", () => field.classList.remove("on"), { once: true });
  field.classList.add("on");
  startBtn.disabled = true;
  stopBtn.disabled = false;
  showGame();
});

stopBtn.addEventListener("click", () => {
  controller.abort();   // ここで click と keydown のリスナーが両方外れる
  controller = null;
  startBtn.disabled = false;
  stopBtn.disabled = true;
  showGame();
});

// ③ passive … true だと、preventDefault() を呼んでも効かない
const wheelLog = document.getElementById("wheelLog");
function onWheel(event) {
  event.preventDefault();  // ブラウザのスクロールを止めようとする
  wheelLog.textContent = event.currentTarget.id + ": preventDefault() を呼んだ → defaultPrevented は " + event.defaultPrevented;
}
document.getElementById("notPassive").addEventListener("wheel", onWheel, { passive: false });
document.getElementById("isPassive").addEventListener("wheel", onWheel, { passive: true });

// ④ 同じ関数は1回分だけ。無名関数は、見た目が同じでも別の関数
const twiceLog = document.getElementById("twiceLog");
let count = 0;
function countUp() { count++; }

const sameBtn = document.getElementById("sameFn");
sameBtn.addEventListener("click", countUp);
sameBtn.addEventListener("click", countUp);          // 2回目は登録されない

const anonBtn = document.getElementById("anonFn");
anonBtn.addEventListener("click", () => { count++; });
anonBtn.addEventListener("click", () => { count++; }); // 別の関数なので、2つとも登録される

[sameBtn, anonBtn].forEach((btn) => {
  btn.addEventListener("click", () => {
    // このリスナーは最後に登録したので、ほかのリスナーのあとに動く
    twiceLog.textContent = btn.textContent + ": リスナーが " + count + " 回動きました";
    count = 0;
  });
});`,
  },
  {
    id: "css-relative-color",
    title: "相対色構文(rgb(from …))— 1つの色から、うすい色・こい色・半透明を作る",
    category: "CSS",
    level: "応用",
    modern: true,
    difficulty: 3,
    date: "2026-12-31",
    summary:
      "相対色構文は、oklch(from var(--brand) l c h) のように、もとの色を「from」で指定し、その明るさや色合いなどの成分を取り出して、少しだけ変えた新しい色を作る書き方です。ブランドの色を1つ決めるだけで、うすい背景・こい文字・半透明の影・反対の色を、CSS だけで作れます。",
    description:
      "これまで、ボタンの「ふだんの色」「マウスをのせたときの少しこい色」「うすい背景の色」は、1つずつ色の番号を調べて書く必要がありました。相対色構文(relative color syntax)を使うと、もとになる色(オリジンカラー)から、新しい色を計算で作れます。書き方は、rgb()・hsl()・oklch() などの色の関数の中で、はじめに from と、もとの色を書きます。MDN によると、そのあとに書く r g b や l c h のような言葉(チャンネルキーワード)は、もとの色のそれぞれの成分の値(数)になります。たとえば rgb(from red r g b / 0.5) は「赤の r・g・b はそのままで、透明度だけ 0.5」、oklch(from var(--brand) calc(l - 0.15) c h) は「ブランドの色を、明るさだけ少し下げた色」です。チャンネルキーワードはただの数になるので、calc() の中で、単位を付けずに足したり引いたりできます。MDN と web-features によると、相対色構文は Chrome と Edge 125、Firefox 128、Safari 18 で使え、2024年9月から Baseline(主なブラウザの最新版で使える)の「Newly available」です。",
    points: [
      "書き方は 色の関数(from もとの色 成分1 成分2 成分3 / 透明度)。from のあとには、色の名前・#16進数・var(--色)・currentColor なども書ける",
      "rgb() なら r g b、hsl() なら h s l、oklch() なら l c h が、もとの色の成分の値になる",
      "成分は数になるので、calc(l - 0.15) のように calc() で計算できる(単位は付けない)",
      "/ のあとを書かないと、透明度はもとの色のものが使われる",
      "明るさを変えるなら oklch() がおすすめ。人の目に感じる明るさに近い形で変わる",
      "Chrome・Edge 125、Firefox 128、Safari 18 から。古いブラウザ向けに、ふつうの色を先に書いておく",
    ],
    html: `<h1>🎨 相対色構文を試そう</h1>
<p id="support" class="support"></p>

<section class="box">
  <h2>① ブランドの色を1つ選ぶだけ</h2>
  <label class="picker">ブランドの色 <input id="brand" type="color" value="#8464e8"></label>
  <div class="preview">
    <div class="card">
      <h3>うすい背景・こい見出し</h3>
      <p>このカードの色は、ぜんぶブランドの色から計算しています。</p>
      <button type="button" class="main-button">ボタン(のせると、こくなる)</button>
    </div>
  </div>
</section>

<section class="box">
  <h2>② 明るさだけを変えて、色の段階を作る</h2>
  <div class="steps">
    <span class="step s1">l + 0.3</span>
    <span class="step s2">l + 0.15</span>
    <span class="step s3">もとの色</span>
    <span class="step s4">l − 0.15</span>
    <span class="step s5">l − 0.3</span>
  </div>
</section>

<section class="box">
  <h2>③ 透明度だけ・色合いだけを変える</h2>
  <div class="steps">
    <span class="step a1">/ 0.6</span>
    <span class="step a2">/ 0.25</span>
    <span class="step h1">h + 180(反対の色)</span>
    <span class="step h2">h + 120</span>
    <span class="step h3">h − 120</span>
  </div>
</section>

<section class="box">
  <h2>④ 計算した色の値</h2>
  <ul id="values" class="values"></ul>
</section>`,
    css: `body {
  font-family: sans-serif;
  padding: 16px;
  color: #3d3450;
}
h1 { font-size: 20px; }
h2 { font-size: 16px; margin: 0 0 10px; }
h3 { font-size: 16px; margin: 0 0 6px; }
.support { font-size: 14px; }
.box {
  border: 1px solid #e6e0f0;
  border-radius: 14px;
  padding: 12px 14px;
  margin-bottom: 14px;
}

/* もとの色(オリジンカラー)は、カスタムプロパティに1つだけ */
:root {
  --brand: #8464e8;
}

/* ① ぜんぶ --brand から作る。
   対応していないブラウザ向けに、ふつうの色を先に書いておく */
.card {
  padding: 14px 16px;
  border-radius: 14px;
  background: #f3f0fa;
  background: oklch(from var(--brand) 0.96 calc(c * 0.25) h);
  border: 2px solid oklch(from var(--brand) calc(l + 0.2) c h);
  box-shadow: 0 8px 20px rgb(from var(--brand) r g b / 0.3);
}
.card h3 {
  color: oklch(from var(--brand) calc(l - 0.25) c h);
}
.card p { margin: 0 0 10px; }
.main-button {
  font: inherit;
  color: #fff;
  background: var(--brand);
  border: none;
  border-radius: 999px;
  padding: 8px 18px;
  cursor: pointer;
}
.main-button:hover,
.main-button:focus-visible {
  /* 明るさだけ 0.1 下げる → 少しこい同じ色 */
  background: oklch(from var(--brand) calc(l - 0.1) c h);
}
.main-button:focus-visible {
  outline: 3px solid rgb(from var(--brand) r g b / 0.4);
  outline-offset: 2px;
}

.steps {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.step {
  flex: 1 1 90px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 14px 6px;
  border-radius: 10px;
  text-align: center;
  font-size: 13px;
  font-weight: bold;
  color: #fff;
  text-shadow: 0 1px 2px rgb(0 0 0 / 0.4);
  background: var(--brand);
}

/* ② oklch の l(明るさ)は 0〜1 の数。calc() で足し引きする */
.s1 { background: oklch(from var(--brand) calc(l + 0.3) c h); color: #3d3450; text-shadow: none; }
.s2 { background: oklch(from var(--brand) calc(l + 0.15) c h); }
.s3 { background: var(--brand); }
.s4 { background: oklch(from var(--brand) calc(l - 0.15) c h); }
.s5 { background: oklch(from var(--brand) calc(l - 0.3) c h); }

/* ③ 透明度だけ(/ のあと)と、色合いだけ(h)を変える */
.a1 { background: rgb(from var(--brand) r g b / 0.6); }
.a2 { background: rgb(from var(--brand) r g b / 0.25); color: #3d3450; text-shadow: none; }
.h1 { background: oklch(from var(--brand) l c calc(h + 180)); }
.h2 { background: oklch(from var(--brand) l c calc(h + 120)); }
.h3 { background: oklch(from var(--brand) l c calc(h - 120)); }

.values {
  margin: 0;
  padding-left: 1.2em;
  font-size: 13px;
  line-height: 1.8;
  overflow-wrap: anywhere;
}
.values code { background: #f3f0fa; padding: 1px 4px; border-radius: 4px; }`,
    js: `const support = document.querySelector("#support");
const picker = document.querySelector("#brand");
const list = document.querySelector("#values");

// 相対色構文に対応しているかを、CSS.supports() で調べる
// (@supports や CSS.supports の中では var() を使えないので、red で試す)
if (CSS.supports("color", "rgb(from red r g b)")) {
  support.textContent = "✅ このブラウザは相対色構文に対応しています";
} else {
  support.textContent = "⚠️ このブラウザは相対色構文にまだ対応していません。先に書いたふつうの色で表示しています";
}

// ブランドの色を変えると、--brand だけを書きかえる。ほかの色は CSS が計算しなおす
function showValues() {
  const card = getComputedStyle(document.querySelector(".card"));
  const title = getComputedStyle(document.querySelector(".card h3"));
  const dark = getComputedStyle(document.querySelector(".s4"));
  const opposite = getComputedStyle(document.querySelector(".h1"));
  const rows = [
    ["もとの色(--brand)", picker.value],
    ["カードの背景", card.backgroundColor],
    ["見出しの文字", title.color],
    ["l − 0.15 の色", dark.backgroundColor],
    ["h + 180 の色", opposite.backgroundColor],
  ];
  list.replaceChildren(
    ...rows.map(([label, value]) => {
      const li = document.createElement("li");
      li.append(label + ": ");
      const code = document.createElement("code");
      code.textContent = value;
      li.append(code);
      return li;
    })
  );
}

picker.addEventListener("input", () => {
  document.documentElement.style.setProperty("--brand", picker.value);
  showValues();
});

showValues();`,
  },
  {
    id: "html-details-animation",
    title: "details の開け閉めを、なめらかに動かす(::details-content と interpolate-size)",
    category: "HTML",
    level: "応用",
    modern: true,
    difficulty: 2,
    date: "2027-01-01",
    summary:
      "<details> は、JavaScript なしで開け閉めできる便利な要素ですが、ふつうは一瞬でぱっと開きます。CSS の ::details-content(開け閉めする中身の部分)に transition を付けると、ふわっと現れ、すっと消える動きにできます。対応しているブラウザでは、interpolate-size で高さ 0 から auto までもなめらかに動かせます。",
    description:
      "<details> と <summary> を使うと、よくある質問のような開け閉めの部品を、HTML だけで作れます(見本「details と summary でアコーディオン」)。ただ、そのままだと一瞬で開き、一瞬で閉じます。これまで、なめらかに動かすには、JavaScript で中身の高さを測って動かす必要がありました。MDN によると、::details-content は、<details> の開け閉めする中身(summary 以外の部分)を表す疑似要素で、2025年9月から Baseline(主なブラウザの最新版で使える)になりました。web-features の一覧では、Chrome・Edge 131、Firefox 143、Safari 18.4 から使えます。MDN の例では、details::details-content に opacity(透明度)と content-visibility の transition を付け、details[open]::details-content で opacity を 1 にします。閉じているときの中身は content-visibility: hidden で見えなくなっているので、これを transition-behavior: allow-discrete(とびとびの値の切りかえを、アニメーションの終わりまで待たせる指定)つきで動かすと、閉じるときにも、中身がフェードアウトし終わるまで見えたままになります。さらに、高さを 0 から auto まで動かすには、interpolate-size: allow-keywords を使います。MDN によると、これは長さ(0 など)と、auto・max-content のような中身で決まる大きさの間を、アニメーションできるようにする性質で、親から子へ受けつがれるので、:root に1回書けば、ページ全体で使えます。ただし、interpolate-size は 2026年12月時点で Chrome・Edge 129 からで、Firefox と Safari ではまだ使えません(MDN では、まだ Baseline ではない「Limited availability」)。使えないブラウザでは、高さは一気に変わり、透明度のフェードだけが動きます。開け閉めそのものはどのブラウザでもできるので、新しい機能で見た目を少しずつ良くする作り方(段階的な強化)にぴったりです。",
    points: [
      "::details-content = details の、開け閉めする中身の部分。details[open]::details-content で「開いているとき」を書く",
      "閉じるときも動かすには、content-visibility の transition に allow-discrete を付ける",
      "高さ 0 → auto を動かすには :root { interpolate-size: allow-keywords; }(2026年12月時点で Chrome・Edge だけ)",
      "高さを 0 にするときは overflow: clip で、中身がはみ出さないようにする",
      "使えないブラウザでも開け閉めはできる。動きは「おまけ」として足す",
      "動きが苦手な人のために、prefers-reduced-motion: reduce では transition を止める",
    ],
    html: `<h1>📂 details の開け閉めを、なめらかに</h1>
<p id="support" class="support"></p>

<section class="box">
  <h2>① ふつうの details(一瞬で開く)</h2>
  <details class="item">
    <summary>送料はいくらですか?</summary>
    <div class="answer">
      <p>3,000円以上のご注文で無料です。それより少ないときは、全国一律500円です。</p>
    </div>
  </details>
</section>

<section class="box">
  <h2>② なめらかに開け閉めする details</h2>
  <p class="note">同じ name なので、1つを開くと、ほかは閉じます。</p>
  <details class="item smooth" name="faq">
    <summary>送料はいくらですか?</summary>
    <div class="answer">
      <p>3,000円以上のご注文で無料です。それより少ないときは、全国一律500円です。</p>
    </div>
  </details>
  <details class="item smooth" name="faq">
    <summary>届くまで何日かかりますか?</summary>
    <div class="answer">
      <p>ふつうは、ご注文の2〜3日後にお届けします。</p>
      <p>島や一部の地域では、もう少しかかることがあります。長い中身でも、高さに合わせて動きます。</p>
    </div>
  </details>
  <details class="item smooth" name="faq">
    <summary>返品はできますか?</summary>
    <div class="answer">
      <p>届いてから30日以内なら、返品できます。</p>
    </div>
  </details>
</section>

<section class="box">
  <h2>③ 開け閉めの記録(toggle イベント)</h2>
  <ol id="log" class="log"></ol>
</section>`,
    css: `/* ページ全体で、高さ 0 ⇔ auto のアニメーションを許す(対応ブラウザだけで効く) */
:root {
  interpolate-size: allow-keywords;
}

body {
  font-family: system-ui, sans-serif;
  padding: 16px;
  color: #3d3450;
  background: #faf8ff;
}
.box {
  background: #fff;
  border-radius: 12px;
  padding: 12px 16px;
  margin-bottom: 14px;
  box-shadow: 0 2px 8px rgb(80 60 140 / 0.08);
}
h2 { font-size: 1rem; margin: 4px 0 10px; }
.note { font-size: 0.85rem; color: #6b6280; margin: 0 0 8px; }
.support { font-size: 0.85rem; background: #f3f0fa; padding: 8px 10px; border-radius: 8px; }

/* 見た目: 三角の代わりに「+」を出す */
.item {
  border: 1px solid #ddd5f3;
  border-radius: 10px;
  margin-bottom: 8px;
  background: #fff;
}
.item summary {
  list-style: none;
  cursor: pointer;
  padding: 10px 14px;
  font-weight: 700;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.item summary::-webkit-details-marker { display: none; }
.item summary::after {
  content: "+";
  font-size: 1.2rem;
  color: #8464e8;
  transition: rotate 0.3s ease;
}
.item[open] summary::after { rotate: 45deg; }
.answer { padding: 0 14px 10px; }
.answer p { margin: 6px 0; }

/* ここが主役: 開け閉めする中身(::details-content)を動かす */
.smooth::details-content {
  block-size: 0;          /* 閉じているときの高さ */
  overflow: clip;         /* 高さ 0 のとき、中身がはみ出さない */
  opacity: 0;
  transition:
    block-size 0.4s ease,
    opacity 0.4s ease,
    content-visibility 0.4s allow-discrete;  /* 閉じ終わるまで見せておく */
}
.smooth[open]::details-content {
  block-size: auto;       /* interpolate-size のおかげで、auto まで動く */
  opacity: 1;
}

/* 動きが苦手な人には、アニメーションを止める */
@media (prefers-reduced-motion: reduce) {
  .smooth::details-content,
  .item summary::after {
    transition: none;
  }
}

.log { font-size: 0.85rem; margin: 0; padding-left: 1.4em; min-height: 1.5em; }`,
    js: `// 対応状況を調べて表示する
const hasContent = CSS.supports("selector(::details-content)");
const hasInterpolate = CSS.supports("interpolate-size: allow-keywords");
document.getElementById("support").textContent =
  "このブラウザは ::details-content に" + (hasContent ? "対応しています" : "まだ対応していません") +
  "。interpolate-size に" + (hasInterpolate ? "対応しているので、高さもなめらかに動きます。" : "まだ対応していないので、高さは一気に変わり、透明度だけが動きます。");

// toggle イベントで、開け閉めを記録する
const log = document.getElementById("log");
document.querySelectorAll("details").forEach((details, i) => {
  details.addEventListener("toggle", () => {
    const li = document.createElement("li");
    const title = details.querySelector("summary").textContent;
    li.textContent = (i === 0 ? "① " : "② ") + title + " → " + (details.open ? "開いた" : "閉じた");
    log.prepend(li);
    while (log.children.length > 5) log.lastElementChild.remove();
  });
});`,
  },
  {
    id: "js-class-basics",
    title: "class の基本 — 同じ形のものを、設計図からいくつも作る(constructor・メソッド・#private・extends)",
    category: "JS",
    level: "基礎",
    difficulty: 2,
    date: "2027-01-02",
    summary:
      "ゲームのキャラクターや、ショッピングカートの商品のように、「同じ形で中身だけがちがうもの」をいくつも作りたいときは、class(クラス)で設計図を書きます。new で設計図から1つずつ作り、constructor で中身を決め、メソッドで動きを書きます。# を付けた値は、クラスの外からさわれません。",
    description:
      "JavaScript で、名前・HP・攻撃力をもつキャラクターを3人作るとき、オブジェクトを3回書くこともできます。でも、人数が増えたり、「攻撃する」「回復する」のような動きも持たせたくなったりすると、同じことを何回も書くことになります。そこで使うのが class(クラス)です。MDN の「Using classes」によると、クラスはふつう class 宣言で作り、new を付けて呼ぶと、新しいインスタンス(設計図から作った1つずつの実物)ができます。インスタンスを作るときの準備は constructor(コンストラクター)に書き、その中の this は、いま作っているインスタンスを指します。クラスの中に書いた関数(メソッド)は、すべてのインスタンスで1つを共有します。名前の前に # を付けたフィールドはプライベート(private)で、MDN によると、クラスの外から読もうとすると、コードを動かす前の構文エラー(SyntaxError)になります。クラスの中に、それを外に見せるメソッドを書かないかぎり、外から取り出す方法はまったくありません。そのため、「HP は 0 より小さくならない」のような決まりを、クラスの中のメソッドだけで守らせられます。get を付けたメソッド(ゲッター)は、プロパティのように読めるのに、じつは毎回計算される値になり、set(セッター)を書かなければ読みとり専用になります。static を付けたものは、インスタンスではなくクラスそのものに付き、インスタンスからは使えません。extends を使うと、あるクラスをもとに、機能を足した新しいクラス(子クラス)を作れます。MDN によると、子クラスの constructor では、this を使う前に必ず super() を呼ぶ必要があります。また、関数の宣言とちがい、クラスの宣言は、書いた行より前では使えません(let・const と同じように ReferenceError になります)。",
    points: [
      "class = 設計図。new クラス名(…) で、設計図からインスタンス(実物)を1つ作る",
      "constructor に、作るときの準備を書く。this は、いま作っているインスタンス",
      "メソッドは、全部のインスタンスで1つを共有する",
      "#名前 はプライベート。クラスの外から読もうとすると SyntaxError。決まりをクラスの中で守らせられる",
      "get は「読むたびに計算される値」。set を書かなければ読みとり専用",
      "static はクラスそのものに付く。extends で子クラスを作り、子の constructor では this の前に super() を呼ぶ",
    ],
    html: `<h1>⚔️ class でキャラクターを作ろう</h1>
<p class="lead">ボタンを押すと、同じ設計図(class)から作った、ちがうキャラクターが動きます。</p>

<div class="controls">
  <input id="name" value="ミナ" maxlength="8" aria-label="名前">
  <label><input type="checkbox" id="isMage"> 魔法使い(extends)にする</label>
  <button id="add">new で作る</button>
</div>

<p class="info" id="count"></p>
<div id="party" class="party"></div>

<h2>ログ</h2>
<ol id="log" class="log"></ol>`,
    css: `body {
  font-family: system-ui, sans-serif;
  padding: 16px;
  color: #3d3450;
  background: #faf8ff;
}
h1 { font-size: 1.3rem; }
h2 { font-size: 1rem; margin-top: 18px; }
.lead { font-size: 0.9rem; color: #6b6280; }
.controls { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-bottom: 8px; }
.controls input[type="text"], #name { padding: 6px 8px; border: 1px solid #cfc6ea; border-radius: 8px; width: 8em; }
button {
  padding: 6px 12px;
  border: none;
  border-radius: 8px;
  background: #8464e8;
  color: #fff;
  font-weight: 700;
  cursor: pointer;
}
button.sub { background: #fff; color: #8464e8; border: 1px solid #8464e8; }
.info { font-size: 0.85rem; background: #f3f0fa; padding: 6px 10px; border-radius: 8px; }
.party { display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 10px; }
.card {
  background: #fff;
  border-radius: 12px;
  padding: 10px 12px;
  box-shadow: 0 2px 8px rgb(80 60 140 / 0.08);
}
.card.mage { border-top: 4px solid #e85d9e; }
.card.hero { border-top: 4px solid #8464e8; }
.card h3 { margin: 0 0 4px; font-size: 1rem; }
.card .kind { font-size: 0.75rem; color: #6b6280; }
.bar { height: 8px; background: #eee9f8; border-radius: 4px; overflow: hidden; margin: 6px 0; }
.bar span { display: block; height: 100%; background: #1f9e8e; transition: width 0.3s; }
.card .btns { display: flex; gap: 6px; flex-wrap: wrap; }
.card.down { opacity: 0.55; }
.log { font-size: 0.85rem; padding-left: 1.4em; min-height: 1.5em; }`,
    js: `// ① 設計図(クラス)を書く
class Hero {
  // # を付けると、クラスの外からはさわれない(プライベート)
  #hp;
  static count = 0; // static はクラスそのものに付く(全員で1つ)

  constructor(name, maxHp = 100) {
    this.name = name;     // this = いま作っているインスタンス
    this.maxHp = maxHp;
    this.#hp = maxHp;
    Hero.count++;
  }

  // ゲッター: hero.hp のように読めるが、set がないので読みとり専用
  get hp() {
    return this.#hp;
  }

  get isDown() {
    return this.#hp === 0;
  }

  // メソッド: HP は 0〜maxHp の間だけ、という決まりをクラスの中で守る
  damage(amount) {
    this.#hp = Math.max(0, this.#hp - amount);
    return this.name + " は " + amount + " のダメージ(HP " + this.#hp + ")";
  }

  heal(amount) {
    if (this.isDown) return this.name + " はたおれているので回復できない";
    this.#hp = Math.min(this.maxHp, this.#hp + amount);
    return this.name + " は " + amount + " 回復(HP " + this.#hp + ")";
  }

  get kind() {
    return "戦士";
  }
}

// ② extends で、Hero をもとにした子クラスを作る
class Mage extends Hero {
  constructor(name) {
    super(name, 70);   // this を使う前に super() を呼ぶ決まり
    this.mp = 30;
  }

  // 子クラスだけのメソッド
  fireball(target) {
    if (this.mp < 10) return this.name + " は MP が足りない";
    this.mp -= 10;
    return this.name + " のファイアボール! " + target.damage(35);
  }

  get kind() {
    return "魔法使い(MP " + this.mp + ")";
  }
}

// ③ new で、設計図からインスタンスを作る
const party = [new Hero("アキ"), new Mage("ソラ")];

const partyEl = document.getElementById("party");
const logEl = document.getElementById("log");
const countEl = document.getElementById("count");

function log(text) {
  const li = document.createElement("li");
  li.textContent = text;
  logEl.prepend(li);
  while (logEl.children.length > 6) logEl.lastElementChild.remove();
}

function render() {
  countEl.textContent = "Hero.count(static)= " + Hero.count + " 人 ・ #hp は外から読めないので、画面は hero.hp(ゲッター)で表示しています";
  partyEl.textContent = "";
  party.forEach((hero) => {
    const card = document.createElement("div");
    card.className = "card " + (hero instanceof Mage ? "mage" : "hero") + (hero.isDown ? " down" : "");

    const h3 = document.createElement("h3");
    h3.textContent = hero.name;
    const kind = document.createElement("div");
    kind.className = "kind";
    kind.textContent = hero.kind + " ・ HP " + hero.hp + " / " + hero.maxHp;
    const bar = document.createElement("div");
    bar.className = "bar";
    const fill = document.createElement("span");
    fill.style.width = (hero.hp / hero.maxHp) * 100 + "%";
    bar.append(fill);

    const btns = document.createElement("div");
    btns.className = "btns";
    const addButton = (label, fn, sub) => {
      const b = document.createElement("button");
      b.textContent = label;
      if (sub) b.className = "sub";
      b.addEventListener("click", () => { log(fn()); render(); });
      btns.append(b);
    };
    addButton("ダメージ 20", () => hero.damage(20));
    addButton("回復 15", () => hero.heal(15), true);
    if (hero instanceof Mage) {
      addButton("ファイア", () => {
        const target = party.find((h) => h !== hero && !h.isDown);
        return target ? hero.fireball(target) : "ねらう相手がいない";
      });
    }

    card.append(h3, kind, bar, btns);
    partyEl.append(card);
  });
}

document.getElementById("add").addEventListener("click", () => {
  const name = document.getElementById("name").value.trim() || "ななし";
  const isMage = document.getElementById("isMage").checked;
  const hero = isMage ? new Mage(name) : new Hero(name);
  party.push(hero);
  log("new " + (isMage ? "Mage" : "Hero") + "(\\"" + name + "\\") で作った");
  render();
});

// プライベートの確かめ: 外から hero.#hp と書くと、動かす前に SyntaxError になる。
// hero.hp = 999 としても、セッターがないので値は変わらない
// (strict モードでは TypeError、そうでないときは何も起きずに無視される)
try {
  party[0].hp = 999;
  log("アキ.hp = 999 としても、hp は " + party[0].hp + " のまま(セッターがない)");
} catch (e) {
  log("アキ.hp = 999 は " + e.name + " になった(セッターがない)");
}

render();`,
  },
];

/* ---------------------------------------------------------
 * 共通ユーティリティ
 * ------------------------------------------------------- */

/** idから見本を探す */
function findSample(id) {
  return SAMPLES.find((s) => s.id === id);
}

/** レベルバッジ用のクラス名を返す */
function levelBadgeClass(level) {
  return level === "応用" ? "badge-level-advanced" : "badge-level";
}

/**
 * 本日の見本を返す。
 * 今日の日付(date)と一致する見本があればそれを優先し、
 * なければ日数ベースのローテーションで日替わり表示する。
 */
function getTodaysSample() {
  const now = new Date();
  const todayStr =
    now.getFullYear() +
    "-" +
    String(now.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(now.getDate()).padStart(2, "0");

  const exact = SAMPLES.find((s) => s.date === todayStr);
  if (exact) return exact;

  const days = Math.floor(now.getTime() / (1000 * 60 * 60 * 24));
  return SAMPLES[days % SAMPLES.length];
}

/* 「学んだ!」記録 (localStorage) */
const LEARNED_KEY = "sws-learned";

function getLearnedIds() {
  try {
    return JSON.parse(localStorage.getItem(LEARNED_KEY)) || [];
  } catch {
    return [];
  }
}

function toggleLearned(id) {
  const ids = getLearnedIds();
  const idx = ids.indexOf(id);
  if (idx >= 0) {
    ids.splice(idx, 1);
  } else {
    ids.push(id);
  }
  localStorage.setItem(LEARNED_KEY, JSON.stringify(ids));
  return ids.includes(id);
}
