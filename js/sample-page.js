/* =========================================================
 * 見本の説明ページ(today.html と sample.html で使う)
 * ========================================================= */

/* 見本ごとの「例とたしかめ方」。無い見本には、下の共通の手順を出す */
const SAMPLE_GUIDES = {
  "js-promise-with-resolvers": {
    uses: ["「本当に消しますか?」の確認ダイアログを、await で答えを待てる関数にするとき", "チュートリアルやゲームで、「次へ」が押されるまで次の説明に進まないようにするとき", "WebSocket などで、送ったメッセージへの返事が届いたら終わる Promise を作るとき"],
    handson: { title: "やってみよう", steps: ["下の見本で「メモを消す」を押し、「はい」「いいえ」「Esc キー」のそれぞれで、記録がどう変わるかを確かめる", "「はじめる」を押して「次へ」を3回押し、ループが1回ずつ止まって進むことを確かめる", "「よーい」を押して何もせずに3秒待ち、「時間切れ…(reject)」と出ることを確かめる", "JS の waitWithTimeout(hit, 3000) の 3000 を 1000 に変え、時間切れが早くなることを確かめる"] },
  },
  "css-length-units": {
    uses: ["見出しや本文の文字の大きさを、使う人のブラウザの文字の設定に合わせたいとき(rem)", "ボタンの余白を、ボタンの文字の大きさに合わせて広げたいとき(em)", "スマホでも PC でも、画面の幅いっぱいの大きな見出しや画像を置きたいとき(vw・%)"],
    handson: { title: "やってみよう", steps: ["下の見本で「親の箱の文字の大きさ」を動かし、8em のバーだけが伸び縮みすることを確かめる", "「<html> の文字の大きさ」を動かし、10rem のバーと、下の rem のリストが変わることを確かめる", "「親の箱の幅」を動かし、50% のバーだけが変わることを確かめる", "CSS の .ems li の 1.2em を 1em に変え、入れ子にしても大きくならなくなることを確かめる"] },
  },
  "html-svg-icon-sprite": {
    uses: ["ヘッダーのメニューやボタンに、同じアイコンを何か所も置くとき", "マウスを乗せたときに、文字といっしょにアイコンの色も変えたいとき", "ダークモードで、アイコンの色を文字色に合わせて自動で切り替えたいとき"],
    handson: { title: "やってみよう", steps: ["下の見本で、ボタンにマウスを乗せ、文字とアイコンの色がいっしょに変わるのを見る", "「色」と「大きさ」を動かし、3つのアイコンがすべて変わることを確かめる", "HTML の icon-heart の path に書かれた fill=\"currentColor\" を fill=\"orange\" に変え、ハートだけ色が固定されることを確かめる", "HTML の <use href=\"#icon-home\"> を1つコピーしてならべ、絵を描き直さなくても増やせることを確かめる"] },
  },
  "js-page-visibility": {
    uses: ["自動で進むスライドを、見ていないあいだは止めるとき", "ほかのタブに移ったら、動画や音楽を一時停止するとき", "新しい通知を数秒ごとにサーバーへ聞きに行く処理を、見ていないあいだは休ませるとき"],
    handson: { title: "やってみよう", steps: ["下の見本を動かし、スライドが2秒ごとに進むのを見る", "ほかのタブに切り替えて10秒ほど待ってから戻り、「開いてからの時間」と「見ていた時間」の差を確かめる", "できごとの記録に hidden と visible が並んでいることを確かめる", "JS の 2000 を 1000 に変え、スライドの速さが変わることを確かめる"] },
  },
  "css-linear-easing": {
    uses: ["ボタンを押したとき、アイコンをぽよんと弾ませるとき", "通知やカードを、バネのように少し行き過ぎてから止めるとき", "ゲームの画面で、落ちてきた物を床で跳ねさせるとき"],
    handson: { title: "やってみよう", steps: ["下の見本で「スタート」を押し、5つのボールの動き方をくらべる", "CSS の .b-steps にある 0.5 25% 75% を 0.5 50% 60% に変え、止まる時間が短くなることを確かめる", "--spring の 1.287 と 1.301 を 1.6 に変え、行き過ぎる量が大きくなることを確かめる"] },
  },
  "js-keyboard-events": {
    uses: ["ゲームで、矢印キーでキャラクターを動かすとき", "チャットで、Enter を押して送信するとき", "「/」を押すと検索欄に移動するような、近道のキーを作るとき"],
    handson: { title: "やってみよう", steps: ["下の見本で、緑の枠をクリックして矢印キーを押す(スマホではメモの入力欄をためす)", "JS のコードで const COLS = 7 を const COLS = 4 に変え、動ける範囲がせまくなることを確かめる", "メモの欄で日本語を変換し、確定の Enter では追加されないことを確かめる"] },
  },
  "html-basic-structure": {
    uses: ["ブログやニュースの記事で、見出しと本文を分けるとき", "学校やお店の案内ページを作るとき"],
    handson: { title: "やってみよう", steps: ["下の見本の HTML で、見出しの文字を自分の名前に変える", "新しい行に <p>はじめまして</p> を書き足す", "結果に文章が増えたら成功"] },
  },
  "html-form-parts": {
    uses: ["お問い合わせや会員登録のページを作るとき", "アンケートで答えを選んでもらうとき"],
    handson: { title: "やってみよう", steps: ["下の見本で、全部の入力欄にさわってみる", "スマホでは、欄によってキーボードや選び方が変わることを確かめる", "HTML に <input type=\"date\"> を書き足し、日付を選べるようになることを確かめる"] },
  },
  "html-table": {
    uses: ["時間割や料金表を見せるとき", "商品の大きさや値段をくらべるとき"],
    handson: { title: "やってみよう", steps: ["下の見本の HTML で、<tr> から </tr> までを1つコピーして、すぐ下に貼り付ける", "中の文字を書き換える", "表に1行増えたら成功"] },
  },
  "css-flexbox-center": {
    uses: ["アイコンや文字を、ボタンの真ん中に置くとき", "メニューを横1列に並べるとき"],
    handson: { title: "やってみよう", steps: ["下の見本の CSS で justify-content を探す", "値を flex-start、flex-end と順番に変える", "箱が左や右に動くことを確かめる"] },
  },
  "css-box-model": {
    uses: ["カードの中の文字と枠の間に、余白を作るとき", "ボタン同士の間をあけるとき"],
    handson: { title: "やってみよう", steps: ["下の見本の CSS で padding の数字を大きくする", "次に margin の数字を大きくする", "内側の余白と外側の余白の、ちがいを見くらべる"] },
  },
  "css-offset-path": {
    uses: ["地図の上で、飛行機や車のアイコンをルートにそって動かすとき", "「手順1 → 手順2 → 手順3」の説明図で、点が線の上を進むようにして順番を見せるとき", "ロゴのまわりを、小さな星がくるくる回るような飾りのアニメーションを作るとき"],
    handson: { title: "やってみよう", steps: ["下の見本で、矢印が点線の道すじにそって行ったり来たりすることを確かめる", "向きを「0deg」「reverse」に変えて、矢印の向きがどう変わるかを見る", "「自分で動かす」にチェックを入れ、スライダーで offset-distance を 0% 〜 100% に動かす", "CSS の offset-path と、HTML の SVG の d の両方で、最後の 300 30 を 300 180 に変え、道すじのおわりが下に移ることを確かめる"] },
  },
  "html-wbr-soft-hyphen": {
    uses: ["お知らせや記事の中に、長い URL をそのまま書くとき", "スマホで見る表の、せまい列に長いファイル名や型番を入れるとき", "英語の長い単語が多い見出しを、せまい画面でもはみ出さずに見せたいとき"],
    handson: { title: "やってみよう", steps: ["下の見本で「箱の幅」を左へ動かし、①だけが「はみ出し!」になることを確かめる", "②と③で、折り返した行の終わりにハイフンが出るか出ないかをくらべる", "幅をいちばん右まで動かし、②と③の見た目が①と同じ1行にもどることを確かめる", "HTML の②の URL から <wbr> をいくつか消し、折り返す位置がどう変わるかを見る", "CSS の .anywhere の overflow-wrap を break-word に変えて、見た目がほとんど変わらないことを確かめる"] },
  },
  "js-json-stringify-parse": {
    uses: ["メモや設定を localStorage に保存し、次に開いたときに読みもどすとき", "fetch() でサーバーにデータを送るとき、本文を JSON の文字にするとき", "サーバーから届いた JSON を、画面に出せるオブジェクトにもどすとき", "オブジェクトの中身を、字下げした読みやすい形でコンソールに出して確かめるとき"],
    handson: { title: "やってみよう", steps: ["下の見本の②で、tags の2つめが null になり、note と hello が消えていることを確かめる", "字下げを「0」に変えて、1行につまった JSON になることを見る", "③の reviver にチェックを入れ、createdAt が「ただの文字」から「Date(日付)」に変わることを確かめる", "④の入力欄で \"クロウル\" を 'クロウル' に変えて押し、SyntaxError が出ることを確かめる", "JS の memo に、 price: 120 を1行足して、②の JSON に出てくることを確かめる"] },
  },
  "css-gradients-basic": {
    uses: ["ページの先頭の大きな背景や、ボタンに、画像を使わずに色の変化を付けたいとき", "写真の上にのせた文字を読みやすくするため、下のほうだけ暗くしたいとき", "しま模様・水玉・市松模様などの、くり返しの背景を作りたいとき", "かんたんな円グラフや、進み具合の輪をかざりとして見せたいとき(数字は文字でも書く)"],
    handson: { title: "やってみよう", steps: ["下の見本で角度を 0deg・90deg・180deg に変え、色の進む向きを確かめる", "種類を radial、conic と切りかえ、「中心の横の位置」を動かして、色の変わり方のちがいを見る", "「境目をくっきりさせる」にチェックを入れ、コードの色のうしろに位置(0% 33% など)が2つ付くことを確かめる", "「くり返す」にもチェックを入れ、3つの種類でそれぞれどんな模様になるかを見る", "CSS の .pie の 50% と 80% を 25% と 50% に変えて、円グラフの割合が変わることを確かめる(文字の数字も合わせて直す)"] },
  },
  "html-dialog-closedby": {
    uses: ["お知らせや画像の拡大を、外側を押すだけで気軽に閉じられるようにするとき", "入力中のフォームが、外側をうっかり押して消えないようにするとき", "「はい」か「いいえ」を必ず選んでもらいたいとき", "外側のクリックを調べていた JS を、短くしたいとき"],
    handson: { title: "やってみよう", steps: ["下の見本で「お知らせ」を開き、外側の暗いところを押して閉じることを確かめる", "「メモを書く」を開き、外側を押しても閉じず、Esc キーでは閉じることを確かめる", "「大事な確認」を開き、外側でも Esc でも閉じず、ボタンだけで閉じることを確かめる", "「きろく」を見て、ボタンで閉じたときと、そうでないときの文字のちがいを見る", "HTML の memo の closedby を any に変えて、書きかけの文字がある画面が外側のクリックで閉じてしまう困り方を体験する"] },
  },
  "js-request-animation-frame": {
    uses: ["Canvas のゲームや図を、毎回計算しながら動かすとき", "「0 から 1,000 まで」のように、数字を数え上げて見せるとき", "物がはねる、追いかけるなど、途中で行き先が変わる動きを作るとき"],
    handson: { title: "やってみよう", steps: ["下の見本を動かし、A と B の「進んだ距離」をくらべる(60Hz の画面なら、ほぼ同じになる)", "「1秒に約10回」を選び、A だけがおそくなり、B は同じ速さのままなことを確かめる", "「ストップ」を押して数秒待ってから「スタート」を押し、B が急に飛ばずに続きから動くことを確かめる", "JS の SPEED を 240 に変えて、B の速さが2倍になることを見る", "start() の中の last = null; を消してから、ストップして数秒後にスタートし、B が止まっていた時間の分だけ飛んでしまうことを確かめる"] },
  },
  "css-user-invalid": {
    uses: ["会員登録やお問い合わせのフォームで、まだ入力していない欄を最初から赤くしたくないとき", "メールアドレスの形がちがうときに、その欄の下に注意の文字を出したいとき", "正しく入力できた欄を、緑のわくで「OK」と伝えたいとき", "「この欄はさわった?」を覚える JavaScript を、CSS に置きかえたいとき"],
    handson: { title: "やってみよう", steps: ["下の見本を開いたら、左のフォームだけが最初から赤いことを確かめる", "右の「メール」に owl と打ち、表の :user-invalid がいつ ○ になるかを見る(打っている間か、欄をはなれたときか)", "owl@example.com まで打ち、わくが緑に変わることを確かめる", "右の欄をすべて空にして「登録する」を押し、さわっていない欄まで赤くなることを確かめる", "CSS の .late input:user-invalid を .late input:invalid に書きかえ、最初から赤くなることを確かめる"] },
  },
  "html-tabindex": {
    uses: ["モーダルやエラーメッセージを出したとき、そこへ focus() でフォーカスを移すために、tabindex=\"-1\" を付ける", "ボタンのように見えるのに Tab で止まらない部品を見つけたとき、div ではなく button で作り直す", "サイトをキーボードだけで操作できるか確かめるとき、Tab の順番に正の数がまぎれていないかを調べる", "古いサイトの tabindex=\"1\" などを外して、HTML の順番を見直すとき"],
    handson: { title: "やってみよう", steps: ["見本のいちばん上の文をクリックしてから Tab を何回か押し、下の記録で順番を確かめる。「div(tabindex なし)」とエラーメッセージには止まらないことを見る", "「送信する」を押し、エラーメッセージにフォーカスが移ることを確かめる", "C をクリックしてから Tab を2回押し、B → いちばん上の button の順に飛ぶことを確かめる", "HTML の B と C の tabindex を消してから同じことをし、こんどは見た目どおりに順番に進むことを確かめる", "「div(tabindex なし)」に tabindex=\"0\" を足して、止まるようになることを見る"] },
  },  "js-formdata": {
    uses: ["お問い合わせや会員登録のフォームを、ページを読みこみなおさずに fetch() で送るとき", "プロフィール画像などのファイルを、名前や説明といっしょに送るとき", "検索フォームの中身を URLSearchParams にして、URL の ? のあとに付けるとき", "「送信する」と「下書き保存」のように、送信ボタンが2つあるフォームで、どちらが押されたかをサーバーに伝えるとき"],
    handson: { title: "やってみよう", steps: ["下の見本で、①の一覧に member と「メモ」が無いことを確かめる(disabled と name なし)", "「お知らせを受け取る」のチェックを外し、news の行が消えることを見る", "「サーバー」にもチェックを入れ、②の getAll() は3つ、③の Object.fromEntries() は最後の1つだけになることをくらべる", "「下書き保存」を押し、①に intent = draft が足されることを確かめる", "HTML の「会員番号」の disabled を readonly に書きかえ、member が入るようになることを確かめる"] },
  },
  "css-scope": {
    uses: ["カードやモーダルなどの部品の CSS を、その部品の中だけに効かせたいとき", "カードの中に、記事の本文など、ほかの人が書いた HTML を入れるので、そこにはカードの CSS を効かせたくないとき(ドーナツスコープ)", "明るいテーマと暗いテーマの部品が入れ子になるページで、近いほうのテーマの色を使いたいとき", "クラス名に部品の名前を長く付けなくても、CSS がぶつからないようにしたいとき"],
    handson: { title: "やってみよう", steps: ["下の見本の①で、左のいちばん内側の文字が白くて読みにくく、右は暗い文字で読めることを確かめる", "CSS の @scope (.scoped .dark-theme) のかたまりを、@scope (.scoped .light-theme) のかたまりより上に移し、右の結果が変わらないことを確かめる(書いた順ではなく、近さで決まる)", "②の @scope (.card) to (.card-content) から「to (.card-content)」を消し、中の記事の見出しまで紫になることを見る", "②の :scope に color: #e85d9e; を足し、中の記事の文字にも色が受けつがれることを確かめる"] },
  },
};

/* どの見本でも使える、実際のサイトでのたしかめ方 */
const COMMON_HANDSON = {
  HTML: { title: "ほかのサイトでも見てみよう(PC)", steps: ["気になるサイトで、文字や画像を右クリックして「検証」を選ぶ", "開いた画面の Elements(要素)で、使われているタグを見る", "下の見本と似ているところを探す"] },
  CSS: { title: "ほかのサイトでも見てみよう(PC)", steps: ["気になるデザインを右クリックして「検証」を選ぶ", "Styles(スタイル)に並んだ CSS を見る", "数字や色を書き換えてみる。再読み込みすると元に戻る"] },
  JS: { title: "コードを変えて確かめよう", steps: ["下の見本を、まずそのまま動かす", "JS のコードで、文字や数字を1か所だけ変える", "動きがどう変わったかを見る。動かなくなったら「リセット」で戻せる"] },
};

/** 題名の似た見本を3つ選ぶ */
function similarSamples(sample) {
  const words = (s) => new Set((s.title + " " + s.id.replaceAll("-", " ")).toLowerCase().match(/[a-z]{3,}|[ァ-ヶー]{3,}/g));
  const mine = words(sample);
  const score = (s) => [...words(s)].filter((w) => mine.has(w)).length * 2 + (s.category === sample.category) + (s.level === sample.level);
  return SAMPLES.filter((s) => s.id !== sample.id).map((s) => [score(s), s]).sort((a, b) => b[0] - a[0]).slice(0, 3).map(([, s]) => s);
}

function renderSamplePage(sample) {
  const root = document.getElementById("detail");
  if (!sample) {
    root.innerHTML = `
      ${crowlFace()}<h1 class="page-title">見本が見つかりませんでした</h1>
      <p class="page-lead">URLが間違っているか、削除された可能性があります。</p>
      <a class="btn btn-secondary" href="samples.html">${icon("books")} コード見本へ戻る</a>`;
    return;
  }
  document.title = sample.title + " — Web Stack Lab";

  // 用語側で紹介している見本と、文中の言葉から、関連する用語を選ぶ
  const inText = findWords([sample.summary, sample.description, ...sample.points].join(" ")).map((w) => w.href?.match(/^term\.html\?id=(.+)/)?.[1]);
  const terms = TERMS.filter((t) => t.samples?.includes(sample.id) || inText.includes(t.id)).slice(0, 3);
  const guide = SAMPLE_GUIDES[sample.id] || {};

  renderDetail(root, {
    title: sample.title,
    meta: `
      <span class="badge badge-${sample.category}">${sample.category}</span>
      ${difficultyBadge(sample)}
      ${sample.modern ? `<span class="badge badge-new">${icon("sparkle")}最新技術</span>` : ""}
      <span class="card-date">${sample.date} 追加</span>`,
    short: sample.summary,
    lead: sample.description,
    moreHtml: SAMPLE_DETAILS[sample.id],
    points: sample.points,
    uses: guide.uses,
    handson: guide.handson || COMMON_HANDSON[sample.category],
    demo: { html: sample.html, css: sample.css, js: sample.js },
    advanced: ADVANCED["sample:" + sample.id],
    related: [
      ...terms.map((t) => ({ href: "term.html?id=" + t.id, icon: "glossary", label: t.term })),
      ...similarSamples(sample).map((s) => ({ href: "sample.html?id=" + s.id, icon: "flask", label: s.title })),
    ],
    learned: { kind: "sample", yes: "学んだ!", no: "学んだらチェック", now: () => getLearnedIds().includes(sample.id), toggle: () => toggleLearned(sample.id) },
  });
}
