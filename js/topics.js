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
  {
    id: "firefox-162-cross-document-view-transitions",
    title: "Firefox 162 が「ページをまたぐビュー遷移」に対応 — ページの移動もアニメーションに",
    category: "Web・ブラウザ",
    difficulty: 2,
    date: "2026-12-10",
    happened: "2026-12-08",
    summary:
      "別のページへ移るときの切り替えを、CSS だけでアニメーションにできる「ページをまたぐビュー遷移」に Firefox 162 が対応しました。Chrome・Edge・Safari はすでに対応していて、主なブラウザの足並みがそろいました。",
    lead:
      "2026年12月8日に公開された Firefox 162 で、cross-document view transitions(ページをまたぐビュー遷移)が使えるようになりました。MDN の「Firefox 162 の開発者向けリリースノート」に載っています。同じサイトの中でリンクをたどって別のページへ移るとき、ページがパッと入れ替わるのではなく、フェードやスライドのような動きで切り替えられる機能です。両方のページの CSS に @view-transition を書くだけで使えます。Chrome と Edge は 126(2024年6月)、Safari は 18.2(2024年12月)で先に対応していました。",
    sections: [
      [
        "なぜ、いままで無かったの?",
        "スマホのアプリでは、画面が切り替わるときに動きがあるのがふつうです。いっぽう Web では、別のページへ移ると、ブラウザは前のページを捨てて新しいページを最初から表示します。前の画面と次の画面が同時に存在しないので、「前の画面から次の画面へ動かす」ことができませんでした。",
        "そこで、多くのサイトは SPA(1枚のページの中身を JavaScript で入れ替えて、画面が変わったように見せる作り方)にして動きを付けてきました。でもそのためには、たくさんの JavaScript が必要です。",
        "View Transition API(画面の切り替えにアニメーションを付ける Web の機能)は、まず「同じページの中の切り替え」から始まりました。これは Firefox 144 で主なブラウザにそろい、2025年10月に Baseline(主要なブラウザで使えるようになった目印)の「Newly available」になったと web.dev が伝えています。残っていたのが「ページをまたぐ」ほうで、今回の Firefox 162 でそれが埋まりました。",
      ],
      [
        "何ができるようになる?",
        "ブログの一覧から記事へ、商品一覧から商品ページへ、のようにふつうのリンクで移るサイトでも、切り替えに動きを付けられます。JavaScript で中身を入れ替える作りに変えなくてかまいません。",
        "一覧の小さな写真が、次のページの大きな写真へ広がっていくような動きも作れます。対応していないブラウザでは、これまでどおりパッと切り替わるだけなので、ページが壊れることはありません。",
        "ただし、資料を読んだ 2026年12月9日の時点では、MDN の @view-transition のページと、Web の機能の対応状況をまとめた web-features explorer は、まだ「Limited availability(一部のブラウザだけ)」の表示でした。Baseline の表示がどう変わるかは、これからの更新を確かめる必要があります。",
      ],
      [
        "どんな技術が使われている?",
        "使うのは CSS の @view-transition という at-rule(@ で始まる CSS の特別な命令)です。移る前のページと移った先のページの両方に @view-transition { navigation: auto; } と書くと、そのページどうしの移動が切り替えの対象になります。",
        "切り替えの動きは、ブラウザが作る ::view-transition-old(root)(前の画面)と ::view-transition-new(root)(次の画面)という疑似要素(CSS からだけ見える、仮の要素)に、ふつうの CSS アニメーションを付けて決めます。",
        "写真など特定の部品だけを動かしたいときは、前と後のページで同じ要素に、同じ view-transition-name(ページの中で重ならない名前)を付けます。ブラウザは、その名前を手がかりに「前の写真」と「次の写真」を組にして動かします。",
      ],
      [
        "しくみをもう少しくわしく",
        "Chrome の開発者向けの解説によると、ブラウザはおおまかに次の順で動きます。まず、前のページで view-transition-name の付いた部品の様子を写し取ります。次に、画面の表示を止めたまま新しいページを準備し、新しいページの部品も写し取ります。最後に、前と後の写しのあいだを CSS アニメーションでつなぎます。",
        "どんな移動でも動くわけではありません。MDN では、前後のページが同じオリジン(プロトコル・ドメイン・ポート番号の組)であること、別のオリジンへのリダイレクトをはさまないこと、移動の種類が traverse(戻る・進む)、push、replace のどれかであることが条件とされています。push と replace は、ページの中のリンクなど、使う人の操作で始まったものに限られ、アドレスバーへの入力やブックマークからの移動は対象外です。",
        "JavaScript で細かく調整したいときのために、pageswap(前のページが最後の表示をする直前)と pagereveal(新しいページが最初に表示される直前)というイベントもあります。Firefox 162 のリリースノートには、これらのイベントと、移動の種類ごとに動きを変える types の指定、さらに blocking=\"render\"(指定した要素などがそろうまで最初の表示を待たせる指定)への対応も書かれています。",
        "Chrome の解説では、移動に時間がかかりすぎると(Chrome では4秒より長いと)、切り替えのアニメーションは取りやめになるとされています。これは Chrome の場合の説明です。",
      ],
      [
        "私たち(作る人・使う人)にできること",
        "作る人は、まず両方のページの CSS に @view-transition { navigation: auto; } を足し、::view-transition-old(root) と ::view-transition-new(root) に動きを付けて試せます(MDN にスライドの例があります)。対応していないブラウザでは何も起きないだけなので、あとから少しずつ足していける機能です。",
        "動きが苦手な人もいます。@media (prefers-reduced-motion: reduce)(動きを減らす設定にしている人向けの指定)の中では、アニメーションを止めるか短くしておきましょう。",
        "blocking=\"render\" は最初の表示を遅らせるので、Chrome の解説では、表示の速さへの影響を測れるときだけ使うよう注意されています。",
        "使う人は、Firefox を 162 以降に更新すると、対応したサイトで切り替えの動きが見られるようになります。",
      ],
    ],
    points: [
      "Firefox 162(2026年12月8日)で、ページをまたぐビュー遷移が使えるようになった。Chrome・Edge は 126、Safari は 18.2 から対応している",
      "前と後の両方のページの CSS に @view-transition { navigation: auto; } を書くと、そのページどうしの移動に動きが付く",
      "同じオリジンのページどうしで、リンクや「戻る」などで移るときだけ動く。アドレスバーやブックマークからの移動は対象外",
      "対応していないブラウザでは、ふつうに切り替わるだけ。少しずつ足していける",
    ],
    sources: [
      { title: "Firefox 162 release notes for developers(MDN)", url: "https://developer.mozilla.org/en-US/docs/Mozilla/Firefox/Releases/162", kind: "公式" },
      { title: "@view-transition(MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40view-transition", kind: "公式" },
      { title: "マルチページ アプリケーションのドキュメント間のビュー遷移(Chrome for Developers)", url: "https://developer.chrome.com/docs/web-platform/view-transitions/cross-document?hl=ja", kind: "公式" },
      { title: "Same-document view transitions are now Baseline Newly available(web.dev)", url: "https://web.dev/blog/same-document-view-transitions-are-now-baseline-newly-available", kind: "公式" },
      { title: "Cross-document view transitions(web-features explorer)", url: "https://web-platform-dx.github.io/web-features-explorer/features/cross-document-view-transitions", kind: "解説" },
    ],
    checked: "2026-12-10",
    samples: ["js-view-transition", "css-keyframes-animation"],
  },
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
