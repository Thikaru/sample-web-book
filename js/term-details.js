/* =========================================================
 * 用語のくわしい説明(js/terms.js の id がキー)
 * ---------------------------------------------------------
 *   more    : くわしい説明 [[見出し, 段落, 段落...], ...]
 *   uses    : どんなときに使われている?(文字の配列)
 *   figure  : 図 [img/guide/ のファイル名, 図の内容を言葉にしたもの]
 *   handson : 自分でたしかめる { title, steps: [...] }(省略可)
 *   demo    : さわれる見本 { html, css, js }(省略可)
 * 文章は文字としてそのまま表示される。
 * ========================================================= */

const TERM_DETAILS = {
  "http-https": {
    more: [
      ["リクエストの中身", "リクエストには「何をしたいか(メソッド)」「どのページか(パス)」「追加の情報(ヘッダー)」が入ります。ページを見るときは GET、フォームの内容を送るときは POST というメソッドがよく使われます。"],
      ["なぜ HTTPS が必要?", "HTTP は、中身がそのまま見えるはがきのようなものです。カフェの Wi-Fi などで通信をのぞかれると、パスワードも読まれてしまいます。HTTPS では、封をした手紙のように中身を暗号化します。", "さらに「証明書」で、相手がそのドメインの正しいサーバーかも確かめます。"],
      ["HTTP は前の会話を覚えていない", "HTTP は、1回ごとのやりとりが独立しています。それでもログインしたままでいられるのは、Cookie などを使って「さっきの人です」と毎回伝えているからです。"],
    ],
    uses: ["Web ページや画像を読み込むとき", "スマホアプリがサーバーからデータを受け取るとき", "ネットショップで住所やカード番号を送るとき(HTTPS が必須)"],
    figure: ["request-response.svg", "ブラウザがGETリクエストを送り、サーバーが200 OKとHTMLを返す様子"],
    handson: { title: "本物のリクエストを見てみよう(PC)", steps: ["Chrome でこのページを開き、F12(Mac は ⌘ + Option + I)を押す", "「Network(ネットワーク)」タブを選び、ページを再読み込みする", "いちばん上の行をクリックし、「Headers(ヘッダー)」で Request Method と Status Code を見る"] },
  },
  "status-code": {
    more: [
      ["最初の1桁で、だれの問題か分かる", "4xx は「URL がちがう」「ログインしていない」など、お願いした側に原因があることが多い番号です。5xx は、サーバーのプログラムが止まったなど、答える側の原因です。"],
      ["よく見る番号", "200 は成功。301 は「ずっと別の場所に引っこしました」。304 は「前と同じなので、手元のものを使ってください」。403 は「見せられません」。404 は「見つかりません」。500 は「サーバーの中でエラーが起きました」。503 は「今は対応できません」です。"],
      ["画面の文章より番号を見る", "見た目は「見つかりません」でも、番号が 200 になっているサイトもあります。検索エンジンやプログラムは番号で判断するので、正しい番号を返すことが大切です。"],
    ],
    uses: ["ページが表示されない原因を調べるとき", "API を使うプログラムで、成功と失敗を分けるとき", "サイトの引っこしで、新しい URL へ案内するとき(301)"],
    figure: ["status-code.svg", "2xxは成功、3xxは別の場所へ案内、4xxはお願いの側の問題、5xxはサーバー側の問題"],
    handson: { title: "404 を出してみよう(PC)", steps: ["開発者ツールの「Network」タブを開く", "このサイトの URL の最後を「/nai.html」に変えて開く", "一覧の Status が 404 になっていることを確かめる"] },
    demo: {
      html: `<label>番号 <input id="code" type="number" value="404" min="100" max="599"></label>
<p id="answer"></p>`,
      css: `body { font-family: system-ui, sans-serif; padding: 20px; font-size: 18px; }
input { font: inherit; width: 5em; padding: 6px; }
#answer { padding: 16px; border-radius: 12px; background: #fff3c4; font-weight: bold; }`,
      js: `const input = document.getElementById("code");
const answer = document.getElementById("answer");

function show() {
  const first = Math.floor(Number(input.value) / 100); // 最初の1桁
  const meanings = { 1: "処理の途中", 2: "成功!", 3: "別の場所へ案内など", 4: "お願いの側に問題", 5: "サーバー側に問題" };
  answer.textContent = meanings[first] || "ステータスコードではなさそう";
}

input.addEventListener("input", show);
show();`,
    },
  },
  dns: {
    more: [
      ["住所を調べる流れ", "ブラウザに「example.com」と入れると、まず手元に前の答え(キャッシュ)がないか探します。なければ、契約している通信会社などの DNS サーバーに聞きます。", "その DNS サーバーは、必要なら「.com の担当はだれ?」「example.com の担当はだれ?」と順番に聞いて、最後に IP アドレスを教えてくれます。"],
      ["ドメインは後ろから読む", "「www.example.com」は、後ろの com がいちばん大きなまとまりです。com の中の example、その中の www、と後ろから順にしぼりこみます。"],
      ["設定を変えてもすぐ変わらない理由", "答えは、TTL という時間のあいだキャッシュされます。サーバーを引っこしても、しばらく古い住所に行く人がいるのはこのためです。"],
    ],
    uses: ["Web サイトを開くとき(毎回うらで使われている)", "独自ドメインを自分のサイトにつなぐとき", "メールの届け先のサーバーを調べるとき(MX レコード)"],
    figure: ["page-load-flow.svg", "ブラウザがDNSに場所をたずね、教わった住所のサーバーからページを受け取る流れ"],
    handson: { title: "IP アドレスを調べてみよう(PC)", steps: ["Mac は「ターミナル」、Windows は「コマンドプロンプト」を開く", "nslookup example.com と入力して Enter を押す", "Address に出た番号が、example.com の IP アドレス"] },
  },
  dom: {
    more: [
      ["木の形になっている理由", "HTML は、箱の中に箱が入る「入れ子」になっています。これを親子関係として表すと、1本の幹から枝分かれする木の形になります。", "木なので「この要素の親」「その次の子」のように、となりをたどって探せます。"],
      ["DOM を変えると画面も変わる", "JavaScript で DOM の文字を変えると、ブラウザは画面を描き直します。でも、サーバーにある HTML ファイルは変わりません。だから再読み込みすると、元に戻ります。"],
      ["script を書く場所に注意", "ブラウザは HTML を上から読みます。まだ読んでいない要素を JavaScript で探すと、見つからず null になります。script を body の最後に書くか、defer を付けると安心です。"],
    ],
    uses: ["ボタンを押して文字や色を変えるとき", "「もっと見る」で一覧を増やすとき", "入力ミスのメッセージをその場で出すとき"],
    figure: ["html-to-dom.svg", "HTMLの入れ子が、bodyの下にh1とul、ulの下にliがある木の形に変わる様子"],
    handson: { title: "好きなサイトの文字を変えてみよう(PC)", steps: ["ページの見出しを右クリックして「検証」を選ぶ", "Elements に表示された文字をダブルクリックし、書き換えて Enter を押す", "画面の文字が変わったら、再読み込みして元に戻ることを確かめる"] },
    demo: {
      html: `<h1 id="title">こんにちは</h1>
<button id="change">文字を変える</button>
<button id="add">要素を足す</button>
<ul id="list"></ul>`,
      css: `body { font-family: system-ui, sans-serif; padding: 20px; }
button { font: inherit; padding: 8px 14px; }`,
      js: `// DOM の中から要素を探す
const title = document.querySelector("#title");
const list = document.querySelector("#list");

document.querySelector("#change").addEventListener("click", () => {
  title.textContent = "DOM を書き換えた!";
});

document.querySelector("#add").addEventListener("click", () => {
  const li = document.createElement("li"); // 新しい要素を作る
  li.textContent = list.children.length + 1 + "個めの要素";
  list.append(li); // 木につなぐ
});`,
    },
  },
  "responsive-design": {
    more: [
      ["3つの基本の道具", "1つめは、伸び縮みするレイアウト。幅を px で固定せず、% や fr を使います。2つめは、はみ出さない画像。max-width: 100% を付けます。3つめは、メディアクエリ。画面の幅によって CSS を切り替えます。"],
      ["切り替える幅の決め方", "「iPhone の幅」のように機種で決めると、新しい機種が出るたびに困ります。画面を少しずつせまくして、見づらくなったところで切り替えるのがコツです。"],
      ["読みやすさと押しやすさも", "並び方だけでなく、文字の大きさ、行の長さ、ボタンの大きさも調整します。スマホでは指で押すので、ボタンは 44px 四方くらいあると押しやすくなります。"],
    ],
    uses: ["スマホでは縦1列、PC では3列に並べるとき", "PC の横メニューを、スマホでは2段にするとき", "スマホには小さい画像、PC には大きい画像を配るとき"],
    figure: ["responsive-design.svg", "同じ3つの箱が、スマホでは縦に、PCでは横に並ぶ様子"],
    handson: { title: "スマホの見え方を PC で確かめよう", steps: ["開発者ツールを開き、左上のスマホとタブレットのアイコンを押す", "上のメニューから機種を選ぶ", "画面の端をドラッグして、並びが変わる幅を探す"] },
    demo: {
      html: `<div class="cards">
  <div>1</div><div>2</div><div>3</div>
</div>`,
      css: `.cards {
  display: grid;
  gap: 12px;
}
.cards div {
  padding: 24px;
  border-radius: 12px;
  background: #d9f7f2;
  text-align: center;
  font: bold 24px sans-serif;
}

/* 幅が 400px 以上なら3列。数字を変えてみよう */
@media (min-width: 400px) {
  .cards { grid-template-columns: repeat(3, 1fr); }
}`,
      js: ``,
    },
  },
  "framework-library": {
    more: [
      ["料理でたとえると", "ライブラリは包丁やミキサーのような道具です。使うかどうか、いつ使うかは自分で決めます。フレームワークはレシピつきの料理キットです。決められた手順の中で、自分の具材を入れていきます。"],
      ["使うとよいこと", "ログインや画面の更新など、多くの人が必要とする処理を一から書かずに済みます。決まった書き方があるので、チームで作るときもそろえやすくなります。"],
      ["気をつけること", "覚えることが増え、読み込むファイルも大きくなりがちです。更新が止まった道具は、安全面の心配も出てきます。小さなページなら、HTML・CSS・JavaScript だけで十分なことも多いです。"],
    ],
    uses: ["画面の更新が多いアプリを作るとき(React、Vue など)", "サーバー側をまとめて作るとき(Ruby on Rails、Laravel、Django など)", "グラフや地図を表示したいとき(Chart.js、Leaflet など)"],
    figure: ["framework-library.svg", "ライブラリは自分のコードから使い、フレームワークは自分のコードを呼び出すという違い"],
  },
  api: {
    more: [
      ["中身を知らなくても使える", "天気アプリを作る人は、気象の計算方法を知らなくてもかまいません。「東京の天気をください」と決められた形でお願いすれば、答えが返ってきます。"],
      ["お願いの種類", "Web API では、やりたいことを HTTP のメソッドで表すことが多いです。GET は取得、POST は追加、PUT や PATCH は更新、DELETE は削除です。"],
      ["使うときの約束", "使うために API キーという合言葉が必要なことがあります。「1分に60回まで」のような回数の制限もあります。使う前に、公式の説明書(ドキュメント)を読みましょう。"],
    ],
    uses: ["地図や天気を自分のサイトに表示するとき", "「Google でログイン」のように、他のサービスの機能を使うとき", "スマホアプリと Web サイトで、同じデータを使うとき"],
    figure: ["api-window.svg", "天気アプリがAPIという窓口に東京の天気をたずね、晴れ18度という答えを受け取る様子"],
    handson: { title: "API の返事を見てみよう", steps: ["新しいタブで https://api.github.com/zen を開く", "英語のひとことが表示されたら、それが API の返事", "少し待って再読み込みすると、ちがう言葉になることもある"] },
  },
  database: {
    more: [
      ["表計算ソフトとのちがい", "見た目は表に似ていますが、たくさんの人が同時に読み書きしても壊れにくく、何百万件の中からでもすばやく探せるように作られています。"],
      ["表と表をつなぐ", "「注文」の表に、お客さんの名前や住所を毎回書くと、引っこしのたびに全部直すことになります。そこで「お客さん」の表を分け、番号(id)でつなぎます。これがリレーショナル(関係のある)という名前の意味です。"],
      ["すばやく探すしくみ", "本の索引のように、よく探す列に「インデックス」を付けておくと、全部の行を見なくても目的の行にたどり着けます。"],
    ],
    uses: ["会員の名前やメールアドレスを保存するとき", "ネットショップの商品、在庫、注文を管理するとき", "SNS の投稿やいいねを保存するとき"],
    figure: ["database-table.svg", "商品の表から、価格が1000以下の行だけを取り出す様子"],
    handson: { title: "SQL を体験しよう", steps: ["「SQLite オンライン」などで検索し、ブラウザで使える練習サイトを開く", "CREATE TABLE fruits (name TEXT, price INTEGER); を実行して表を作る", "INSERT INTO fruits VALUES ('りんご', 150), ('メロン', 2000); で2行追加する", "SELECT * FROM fruits WHERE price < 1000; で、りんごだけ出ることを確かめる"] },
  },
  xss: {
    more: [
      ["なぜ危ないのか", "仕込まれたスクリプトは、そのサイトの一部として動きます。ブラウザからは、本物のサイトの機能と区別がつきません。そのため、ログインした人になりすました操作などができてしまいます。"],
      ["入り口はいろいろ", "コメント欄や名前のように保存された文字だけでなく、URL の ? の後ろの文字を、そのまま画面に出す作りも危険です。「外から来た文字は、すべて疑う」が基本です。"],
      ["守りを重ねる", "まず、文字として表示すること。次に、Cookie に HttpOnly を付けて JavaScript から読めなくすること。さらに CSP で、動かしてよいスクリプトを限定します。1つが破られても、ほかが守ってくれます。"],
    ],
    uses: ["コメント欄や掲示板を作るとき", "検索した言葉を「〇〇の検索結果」と表示するとき", "プロフィールのように、他の人が書いた文章を表示するとき"],
    figure: ["xss-flow.svg", "悪い人が投稿したわなを、サイトがHTMLとして表示すると、見た人のブラウザで動いてしまう流れ"],
    demo: {
      html: `<label>コメント<br>
  <input id="comment" value="<b style='color:red'>太い赤文字</b>">
</label>
<h3>innerHTML(タグが効いてしまう)</h3>
<p id="danger"></p>
<h3>textContent(ただの文字になる)</h3>
<p id="safe"></p>`,
      css: `body { font-family: system-ui, sans-serif; padding: 16px; }
input { box-sizing: border-box; width: 100%; padding: 8px; font: inherit; }
h3 { margin: 16px 0 4px; font-size: 15px; }
p { margin: 0; padding: 10px; border-radius: 8px; background: #f1f5f9; overflow-wrap: anywhere; }`,
      js: `const comment = document.getElementById("comment");

function show() {
  // 入力がそのまま HTML になる。他の人の入力には使わない
  document.getElementById("danger").innerHTML = comment.value;
  // こちらなら、どんな入力でも文字のまま
  document.getElementById("safe").textContent = comment.value;
}

comment.addEventListener("input", show);
show();`,
    },
  },
  "git-github": {
    more: [
      ["ゲームのセーブのように", "commit は、ゲームのセーブポイントのようなものです。うまく動いたところで記録しておけば、失敗しても戻れます。「何をしたか」をメッセージに書いておくと、後で探しやすくなります。"],
      ["枝分かれして試す(branch)", "新しい機能を試すときは、branch という別の道を作ります。うまくいったら本流(main)に合流(merge)し、だめなら捨てるだけです。"],
      ["みんなで作る(pull request)", "GitHub では「この変更を取り込んでください」というお願いを、pull request で出します。ほかの人が確認してから合流するので、間違いに気づきやすくなります。"],
    ],
    uses: ["プログラムの変更を記録し、前の状態に戻せるようにするとき", "何人かで同じプログラムを作るとき", "このサイトのように、GitHub Pages でページを公開するとき"],
    figure: ["git-flow.svg", "作業フォルダの変更をcommitで手元の履歴に記録し、pushでGitHubへ送る流れ"],
    handson: { title: "はじめての commit(PC に Git が必要)", steps: ["ターミナルで mkdir renshu && cd renshu と入力し、練習用フォルダを作って入る", "git init で、Git の記録を始める", "echo hello > memo.txt でファイルを作る", "git add memo.txt、続けて git commit -m \"はじめての記録\" を実行する", "git log で、自分の記録が表示されれば成功。名前の設定を求められたら、画面の案内にそって設定する"] },
  },
  "package-manager": {
    more: [
      ["依存関係をまとめて解決", "ある部品を使うには別の部品が必要で、その部品にもまた別の部品が必要、ということがよくあります。このつながりを「依存関係」と呼びます。パッケージマネージャーは、必要なものを全部たどって集めます。"],
      ["バージョンの読み方", "「2.4.1」のような番号は、左から「大きな変更」「機能の追加」「不具合の修正」を表すのが一般的です。左の数字が変わる更新では、今のコードが動かなくなることがあります。"],
      ["lock ファイルの役目", "package-lock.json には、実際に入れたバージョンが記録されます。これを共有して npm ci を使うと、ほかの人の PC でも同じ組み合わせをそろえられます。"],
    ],
    uses: ["React などのライブラリを自分のプロジェクトに入れるとき", "古くなった部品や、安全でない部品を調べるとき(npm outdated、npm audit)", "npm run dev のような短い命令で、開発用のサーバーを動かすとき"],
    figure: ["package-manager.svg", "package.jsonのリストを見て、npmが必要な部品をnode_modulesに集める流れ"],
    handson: { title: "npm を使ってみよう(Node.js が必要)", steps: ["練習用のフォルダを作り、ターミナルでその中に入る", "npm init -y を実行し、package.json ができたことを確かめる", "npm install dayjs を実行する", "package.json の dependencies に dayjs が増えていれば成功"] },
  },
  deploy: {
    more: [
      ["デプロイでしていること", "静的サイトなら、HTML・CSS・画像などのファイルを公開用の場所に置くだけです。アプリの場合は、必要な部品の用意、ビルド(公開用の形に変える作業)、テスト、サーバーの起動なども行います。"],
      ["本番で急に困らないために", "手元では動くのに、公開すると動かないことがあります。ファイル名の大文字と小文字、URL の書き方、設定のちがいが、よくある原因です。公開前に、本番に近いステージング環境で確かめます。"],
      ["失敗したときの戻し方", "問題が見つかったら、ひとつ前の状態に戻す「ロールバック」をします。すぐ戻せるように、どのバージョンを公開したかを記録しておくことが大切です。"],
    ],
    uses: ["作ったサイトを、はじめて公開するとき", "公開中のサイトに、新しいページや修正を反映するとき", "push したら自動でテストし、公開まで進めるとき(CI/CD)"],
    figure: ["deploy-flow.svg", "自分のPCで作ったものをGitHubへ送り、Pagesが公開して世界から見られるようになる流れ"],
    handson: { title: "GitHub Pages で公開しよう", steps: ["GitHub で、公開(Public)のリポジトリを作る", "index.html を追加して commit する", "Settings の Pages を開き、公開する branch に main を選んで保存する", "数分待って、表示された URL を開く。だれでも見られるので、個人情報は書かない"] },
  },
};
