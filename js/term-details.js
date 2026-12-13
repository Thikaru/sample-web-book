/* =========================================================
 * 用語のくわしい説明(js/terms.js の id がキー)
 * ---------------------------------------------------------
 *   more    : くわしい説明 [[見出し, 段落, 段落...], ...]
 *             段落の代わりに { image: "図のファイル名", alt: "図の内容" } も置ける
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
      ["最初の1桁で、種類が分かる", "4xx は「URL がちがう」「ログインしていない」など、クライアント(リクエストを送った側。ブラウザなど)に原因があると、サーバーが判断したときの番号です。5xx は、サーバーのプログラムが止まったなど、答える側の原因です。"],
      ["よく見る番号", "200 は成功。301 は「ずっと別の場所に引っこしました」。304 は「前と同じなので、手元のものを使ってください」。403 は「見せられません」。404 は「見つかりません」。500 は「サーバーの中でエラーが起きました」。503 は「今は対応できません」です。"],
      ["画面の文章より番号を見る", "見た目は「見つかりません」でも、番号が 200 になっているサイトもあります。検索エンジンやプログラムは番号で判断するので、正しい番号を返すことが大切です。"],
    ],
    uses: ["ページが表示されない原因を調べるとき", "API を使うプログラムで、成功と失敗を分けるとき", "サイトの引っこしで、新しい URL へ案内するとき(301)"],
    figure: ["status-code.svg", "1xxは情報、2xxは成功、3xxはリダイレクト、4xxはクライアントエラー、5xxはサーバーエラー"],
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
  const meanings = { 1: "情報(処理を続けている)", 2: "成功", 3: "リダイレクト(別の URL へ移動するなど)", 4: "クライアントエラー(リクエスト側の問題)", 5: "サーバーエラー" };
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
    figure: ["page-load-flow.svg", "ブラウザがDNSリゾルバーでIPアドレスを調べ、Webサーバーに接続してHTMLを受け取る流れ"],
    handson: { title: "IP アドレスを調べてみよう(PC)", steps: ["Mac は「ターミナル」、Windows は「コマンドプロンプト」を開く", "nslookup example.com と入力して Enter を押す", "Address に出た番号が、example.com の IP アドレス"] },
  },
  dom: {
    more: [
      ["木の形になっている理由", "HTML は、箱の中に箱が入る「入れ子」になっています。これを親子関係として表すと、1本の幹から枝分かれする木の形になります。", "木なので「この要素の親」「その次の子」のように、となりをたどって探せます。"],
      ["DOM を変えると画面も変わる", "JavaScript で DOM の文字を変えると、ブラウザは画面を描き直します。でも、サーバーにある HTML ファイルは変わりません。だから再読み込みすると、元に戻ります。"],
      ["script を書く場所に注意", "ブラウザは HTML を上から読みます。まだ読んでいない要素を JavaScript で探すと、見つからず null になります。script を body の最後に書くか、defer を付けると安心です。"],
    ],
    uses: ["ボタンを押して文字や色を変えるとき", "「もっと見る」で一覧を増やすとき", "入力ミスのメッセージをその場で出すとき"],
    figure: ["html-to-dom.svg", "HTMLが、Document、html、head、body、h1、ul、li、テキストノードの木になる様子"],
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
      ["API の種類", { image: "api-kinds.svg", alt: "Unity、iOS、Android、ブラウザのAPIは端末の中で呼び出し、Web APIはHTTPでネットワーク越しに呼び出すという分類" }, "どの API も「決められた形で呼び出すと、中の機能を使える」という点は同じです。ちがうのは、呼び出す方法と、機能が動く場所です。", "端末の中の API でも、地図や課金のように、その先でサーバーと通信するものがあります。"],
      ["Web API", { image: "api-window.svg", alt: "天気アプリがWeb APIにGETリクエストを送り、サーバー内部のプログラムが処理してJSONを返す流れ" }, "URL に HTTP リクエスト(要求)を送り、JSON(データの書き方の一つ)などで結果を受け取ります。やりたいことは HTTP メソッドで表すことが多く、GET は取得、POST は追加、PUT や PATCH は更新、DELETE は削除です。", "ネットワークを使うので、遅れたり、失敗したりすることを前提に作ります。"],
      ["Unity の API", "Unity では、UnityEngine などに用意されたクラスやメソッドを、C# のスクリプトから呼び出します。Transform は位置や向き、Rigidbody は物理の動き、AudioSource は音を扱います。Start や Update は逆に、Unity のほうから呼び出してくれる決まった名前のメソッドです。", "Unity の説明書では「スクリプティング API」と呼ばれています。"],
      ["iOS の API", "Apple は、機能ごとにフレームワークというまとまりで API を提供しています。画面は SwiftUI や UIKit、カメラは AVFoundation、位置情報は Core Location です。Swift や Objective-C から呼び出します。", "使える API は iOS のバージョンによって変わります。新しい API は if #available で、使えるかを確かめてから呼び出します。"],
      ["Android の API", "Android では、OS の機能を Kotlin や Java から呼び出します。よく使う機能は、Jetpack というライブラリ集でも提供されます。カメラなら CameraX です。", "OS のバージョンごとに「API レベル」という番号があります。たとえば Android 14 は API レベル 34 です。ここでの API レベルは、使える API の世代を表します。"],
      ["Unity からスマホの機能を使うと", { image: "api-unity-mobile.svg", alt: "C#スクリプトがUnityのAPIからUnityエンジンを通してOSのAPIを使う道と、ネイティブプラグインからOSのAPIを使う道" }, "カメラや画面の表示など、Unity が用意した API で済むものは、エンジンが iOS や Android のちがいを引き受けてくれます。", "Unity に無い機能は、ネイティブプラグイン(iOS や Android 用に書いた部品)を作り、C# から呼び出します。このときは、Unity の API だけでなく、それぞれの OS の API も調べる必要があります。"],
      ["SDK・ライブラリ・フレームワークとのちがい", "API は「呼び出し方の取り決めと呼び出し口」です。ライブラリは、呼び出して使う処理の集まり。フレームワークは、アプリの骨組み。SDK は、それらと道具や説明書をまとめた開発キットです。", "つまり、ライブラリや SDK を使うときも、その API を通して機能を呼び出しています。"],
    ],
    uses: ["天気や地図のデータを、サーバーから受け取るとき(Web API)", "Unity で、キャラクターを動かしたり音を鳴らしたりするとき", "iOS や Android のアプリで、カメラ・通知・位置情報を使うとき", "Web ページで、ボタンを押して文字をコピーするとき(ブラウザの API)"],
    handson: { title: "Web API の応答を見てみよう", steps: ["新しいタブで https://api.github.com/zen を開く", "英語のひとことが表示されたら、それが Web API の応答", "Unity や iOS、Android の API は、公式の説明書で「Transform」「Core Location」「CameraX」などを検索すると、呼び出し方を見られる"] },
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
    figure: ["xss-flow.svg", "攻撃者が投稿したスクリプトをサイトがHTMLとして出力し、閲覧者のブラウザで実行される流れ"],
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
    figure: ["git-flow.svg", "作業ツリーからadd、ステージングエリアからcommit、ローカルリポジトリからpushでリモートへ進む流れ"],
    handson: { title: "はじめての commit(PC に Git が必要)", steps: ["ターミナルで mkdir renshu && cd renshu と入力し、練習用フォルダを作って入る", "git init で、Git の記録を始める", "echo hello > memo.txt でファイルを作る", "git add memo.txt、続けて git commit -m \"はじめての記録\" を実行する", "git log で、自分の記録が表示されれば成功。名前の設定を求められたら、画面の案内にそって設定する"] },
  },
  "package-manager": {
    more: [
      ["依存関係をまとめて解決", "ある部品を使うには別の部品が必要で、その部品にもまた別の部品が必要、ということがよくあります。このつながりを「依存関係」と呼びます。パッケージマネージャーは、必要なものを全部たどって集めます。"],
      ["バージョンの読み方", "「2.4.1」のような番号は、左から「大きな変更」「機能の追加」「不具合の修正」を表すのが一般的です。左の数字が変わる更新では、今のコードが動かなくなることがあります。"],
      ["lock ファイルの役目", "package-lock.json には、実際に入れたバージョンが記録されます。これを共有して npm ci を使うと、ほかの人の PC でも同じ組み合わせをそろえられます。"],
    ],
    uses: ["React などのライブラリを自分のプロジェクトに入れるとき", "古くなった部品や、安全でない部品を調べるとき(npm outdated、npm audit)", "npm run dev のような短い命令で、開発用のサーバーを動かすとき"],
    figure: ["package-manager.svg", "npmがpackage.jsonを読み、npmレジストリから部品をダウンロードしてnode_modulesに入れる流れ"],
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
  "shell": {
    more: [
      ["なぜ、わざわざ文字で?","同じ作業をまちがえずに繰り返せること、手順を文字で残して人に渡せること、画面のないサーバーも操作できることが理由です。"],
      ["コマンドの形","「命令 オプション 対象」の順に書きます。ls -l Documents なら、ls が命令、-l が「くわしく」というオプション、Documents が対象です。"],
    ],
    uses: ["サーバーの中を調べるとき","Git や npm を使うとき","たくさんの写真の名前を、まとめて変えるとき"],
    figure: ["shell-flow.svg","ターミナルの入力をシェルが解釈し、コマンドを起動し、コマンドがカーネルを利用する流れ"],
    handson: { title: "はじめてのコマンド(Mac)", steps: ["「ターミナル」を開く","date と打って Enter を押し、今の日時が出ることを確かめる","cal と打つと、今月のカレンダーが出る"] },
  },
  "linux-commands": {
    more: [
      ["場所の書き方","/ から始まる「絶対パス」は、どこにいても同じ場所を指します。「相対パス」は今いる場所から数えます。. は今の場所、.. は1つ上、~ は自分のホームフォルダです。"],
      ["つなげて使う","| (パイプ)は、左の結果を右へ渡す印です。ls | wc -l なら、ls の結果の行数を数えるので、ファイルのおよその数がわかります。"],
    ],
    uses: ["サーバーのログ(できごとの記録)からエラーを探すとき","ファイルをコピーしたり、整理したりするとき"],
    figure: ["linux-commands.svg","pwd、ls、cd、mkdir、cp、catなど基本コマンドの役割"],
    handson: { title: "練習用フォルダで試そう(Mac)", steps: ["mkdir ~/renshu と打ち、練習用のフォルダを作る","cd ~/renshu で中に入り、touch memo.txt で空のファイルを作る","ls と打ち、memo.txt が見えたら成功"] },
  },
  "file-permission": {
    more: [
      ["755 を読んでみよう","最初の7は 4+2+1 で、持ち主は全部できます。次の5は 4+1 で、グループは読むことと実行だけ。最後の5は、その他の人も同じです。"],
      ["フォルダの「実行」とは?","フォルダの x は「中に入れる」という意味です。x がないと、中のファイルを開けません。"],
    ],
    uses: ["サイトで 403 Forbidden(見せられません)が出たとき","自分で作ったスクリプトを実行できるようにするとき"],
    figure: ["file-permission.svg","持ち主はrw-で6、グループとその他はr--で4になる説明"],
  },
  "ssh": {
    more: [
      ["2つの鍵のしくみ","公開鍵は、配ってもよい錠前のようなもの。秘密鍵は、それを開けられるただ1つの鍵です。サーバーは「この錠前に合う鍵を持っていますか?」と確かめます。"],
      ["帰るときは exit","exit と打つと、サーバーから出て自分の PC に戻ります。今どちらにいるかは、入力欄の左の名前で確かめられます。"],
    ],
    uses: ["サーバーの設定を変えるとき","ログを見て不具合を調べるとき","GitHub とファイルをやりとりするとき"],
    figure: ["ssh-flow.svg","秘密鍵を持つ自分のPCと、公開鍵を持つサーバーが暗号化された道でつながる様子"],
  },
  "git-commands": {
    more: [
      ["add と commit が分かれている理由","引っこしで、箱に入れるのが add、ふたをしてラベルを貼るのが commit です。関係のない変更を分けて、別々の箱にできます。"],
      ["branch で安全に試す","branch は、本流に影響しない別の道です。できあがったら GitHub で pull request(取り込みのお願い)を出します。"],
    ],
    uses: ["1日の作業を記録するとき","チームの変更を受け取るとき"],
    figure: ["git-commands.svg","status、add、commit、push、pullの役割"],
    handson: { title: "状態の変化を見よう(Git が必要)", steps: ["Git で記録しているフォルダで git status を実行する","ファイルを1つ変えて、もう一度 git status を見る","git diff で、変えた行が表示されることを確かめる"] },
  },
  "git-trouble": {
    more: [
      ["こんなときは、これ","ちがう branch で編集していたら、git stash でしまい、正しい branch に移ってから git stash pop で戻します。直前の commit をなかったことにしたい(push 前)なら、git reset --soft HEAD~1 です。編集した中身は残ります。"],
      ["消したと思っても","一度 commit したものは、git reflog(移動の記録)から見つかることがあります。あわてて次の操作をせず、記録を探します。"],
    ],
    uses: ["急ぎの修正が入り、今の作業を中断するとき","公開した変更に不具合が見つかったとき"],
    figure: ["git-trouble.svg","書き間違いはamend、編集をやめるならrestore、急な別作業はstash、公開後に戻すならrevert"],
  },
  "sql-injection": {
    more: [
      ["なぜ分けると安全?","注文用紙の「お名前」の欄に何を書かれても、名前として扱うのと同じです。命令の形が先に決まっているので、入力が命令に変わることはありません。"],
    ],
    uses: ["ログインや検索など、入力を使ってデータベースを調べる機能を作るとき"],
    figure: ["sql-injection.svg","入力欄に命令を混ぜられ、弱いサイトがそのままデータベースに渡してしまう流れ"],
  },
  "csrf": {
    more: [
      ["XSS とのちがい","XSS は、サイトの中で悪いプログラムを動かす攻撃です。CSRF は、サイトの外から、本人のリクエストに見せかけて送らせる攻撃です。"],
    ],
    uses: ["会員情報の変更や、購入のボタンを作るとき"],
    figure: ["csrf-flow.svg","攻撃者のページの仕掛けで、ログイン中のブラウザが対象サイトへCookie付きのリクエストを送る流れ"],
  },
  "authentication": {
    more: [
      ["サイトはパスワードをどう保存する?","そのままでは保存せず、ハッシュ化(元に戻しにくい値に変えること)します。パスワード専用の、わざと計算に時間がかかる方法を使います。"],
    ],
    uses: ["会員サイトのログインを作るとき","社内で、見られる情報を役割ごとに分けるとき"],
    figure: ["auth-flow.svg","認証はあなたは誰か、認可は何をしてよいかを確かめるという違い"],
    handson: { title: "自分のアカウントを守ろう", steps: ["よく使うサービスの「セキュリティ」の設定を開く","2段階認証かパスキーを有効にする","予備のコードがあれば、安全な場所に保管する"] },
  },
  "secrets": {
    more: [
      ["環境ごとに値を変えられる","開発用と本番用で、ちがうデータベースを使うことがあります。コードは同じまま、外から渡す値だけを変えられるのも便利な点です。"],
    ],
    uses: ["外部の API やデータベースに接続するとき","開発用と本番用の設定を分けるとき"],
    figure: ["env-flow.svg",".envの秘密の値をアプリが読み込み、外のAPIを使う流れ"],
  },
  "htaccess": {
    more: [
      ["効く範囲","置いたフォルダと、その中のフォルダに効きます。いちばん上に置けば、サイト全体に効きます。"],
      ["サーバーによるちがい","使える命令は、サーバーの設定で決まります。会社の説明書に書き方の例があれば、それを優先します。"],
    ],
    uses: ["サイトを HTTPS にそろえるとき","ページの URL を変えたとき","公開前のサイトに、パスワードをかけるとき"],
    figure: ["htaccess-flow.svg","httpへのアクセスにApacheが301を返し、ブラウザがhttpsへアクセスし直す流れ"],
  },
  "dns-records": {
    more: [
      ["TXT は何に使う?","「このドメインの持ち主です」という証明や、SPF・DKIM・DMARC(なりすましメールを見分けるための設定)に使います。"],
    ],
    uses: ["独自ドメインを GitHub Pages などにつなぐとき","会社のメールを使えるようにするとき"],
    figure: ["dns-records.svg","A、AAAA、CNAME、MX、TXTそれぞれの役割"],
    handson: { title: "レコードを見てみよう(PC)", steps: ["Mac は「ターミナル」、Windows は「コマンドプロンプト」を開く","nslookup -type=CNAME www.github.com と打つ","canonical name(本当の名前)が表示されたら、それが CNAME の行き先"] },
  },
  "public-files": {
    more: [
      ["検索結果に出したくないときは?","robots.txt だけでは、URL が検索結果に出ることがあります。noindex(検索結果に出さないでという指定)を使います。人に見せたくないなら、ログインなどで守ります。"],
    ],
    uses: ["はじめてサイトを公開するとき","検索や SNS での見え方を整えるとき"],
    figure: ["public-files.svg","index.html、404.html、robots.txt、sitemap.xml、favicon.icoの役割"],
    handson: { title: "有名なサイトの robots.txt を見よう", steps: ["ブラウザで https://www.google.com/robots.txt を開く","User-agent と Disallow が並んでいることを確かめる"] },
  },
  "hosting": {
    more: [
      ["部屋にたとえると","静的ホスティングは展示ケース、レンタルサーバーは家具付きの部屋、VPS は家具のない部屋、クラウドは必要に応じて広さを変えられる建物です。"],
    ],
    uses: ["個人の作品サイトを公開するとき","お店や会社のサイトを始めるとき"],
    figure: ["hosting-types.svg","静的ホスティング、レンタルサーバー、VPS、クラウドの違い"],
  },
  "cloud": {
    more: [
      ["食事にたとえると","IaaS は台所を借りて自分で料理、PaaS は下ごしらえ済みの料理キット、SaaS はレストランで食べるイメージです。Gmail は SaaS の一つです。"],
    ],
    uses: ["人の増減が大きいサービスを動かすとき","写真や動画を大量に保存するとき"],
    figure: ["cloud-flow.svg","IaaS、PaaS、SaaSで、利用者と事業者が主に管理する範囲の違い"],
  },
  "aws": {
    more: [
      ["IAM で、できることをしぼる","IAM(アイアム)は、誰が何をしてよいかを決める部品です。必要な分だけ許可する「最小権限」が基本です。"],
      ["リージョンとは?","サーバーのある地域のことです。日本には東京と大阪があります。使う人に近い場所を選ぶと、速くなりやすいです。"],
    ],
    uses: ["Web サービスやスマホアプリの裏側を動かすとき","会社のデータを保管、分析するとき"],
    figure: ["aws-services.svg","EC2、S3、RDS、CloudFront、Route 53、Lambdaの役割"],
  },
  "serverless": {
    more: [
      ["お店にたとえると","いつも店員がいるのがふつうのサーバー、呼び鈴が鳴ったときだけ店員が来るのがサーバーレスです。"],
    ],
    uses: ["問い合わせフォームの送信を受け取るとき","写真が届いたら、自動で小さな画像を作るとき"],
    figure: ["serverless-flow.svg","フォーム送信をきっかけに関数が数秒だけ動いて終わる流れ"],
  },
  "cms": {
    more: [
      ["選ぶときの目安","誰が更新するか、どのくらい更新するか、公開後に誰が世話をするかで選びます。機能の多さだけで選ぶと、使いこなせないことがあります。"],
    ],
    uses: ["会社のお知らせやブログを、担当者が更新するとき","ニュースサイトで、何人もが記事を書くとき"],
    figure: ["cms-flow.svg","書く人が管理画面で入力し、CMSが組み立てて、見る人に届く流れ"],
  },
  "wordpress": {
    more: [
      ["子テーマとは?","元のテーマを残したまま、変えたいところだけを書く別のテーマです。元のテーマを直接変えると、更新で消えてしまいます。"],
    ],
    uses: ["ブログや会社のサイトを作るとき","お店のサイトを、自分たちで更新したいとき"],
    figure: ["wordpress-parts.svg","テーマとプラグイン、WordPress本体、WebサーバーとPHP、データベース、OSの構成"],
  },
  "ec-site": {
    more: [
      ["「買う」を押した後","在庫を減らし、支払いを確かめ、注文を記録し、確認メールを送り、発送の担当に知らせます。1つでも抜けると、お客さんが困ります。"],
    ],
    uses: ["手作りの品や、お店の商品を売るとき","電子書籍やチケットを売るとき"],
    figure: ["ec-flow.svg","商品を選び、カートに入れ、決済し、発送する流れ"],
  },
  "payment": {
    more: [
      ["テスト環境で練習できる","多くの決済会社には、本当のお金が動かないテスト環境があります。成功だけでなく、残高不足などの失敗も試します。"],
    ],
    uses: ["ネットショップで代金を受け取るとき","毎月の会費を、自動で受け取るとき"],
    figure: ["payment-flow.svg","お客さんのカード番号を決済会社が処理し、お店は結果だけ受け取る流れ"],
  },
  "docker": {
    more: [
      ["Linux の場合(Docker Engine)",{"image":"docker-linux.svg","alt":"Linuxカーネルの上に、通常のプロセス、dockerdとcontainerd、分離されたコンテナのプロセスが横に並ぶ構成"},"ブラウザや sshd などの通常のプロセス、Docker を管理する dockerd、コンテナの中のプロセスが、同じ Linux カーネルの上に並びます。dockerd は、コンテナの下に敷かれた層ではなく、コンテナの作成や停止を受け持つ管理役です。","VM を使わないので、余分な OS を動かさずに済みます。ただし、Docker Desktop for Linux という製品は、Linux の上でも VM を使います。"],
      ["Mac の場合(Docker Desktop)",{"image":"docker-mac.svg","alt":"macOSの上に、Macのプロセス、Docker Desktop、Linux仮想マシンが並び、仮想マシンの中のLinuxカーネル上でdockerdとコンテナが動く構成"},"macOS のカーネル(XNU)には、Linux の namespaces や cgroups がありません。そこで Docker Desktop が Linux の VM を1つ動かし、その中でコンテナを動かします。Safari などの Mac のアプリは、VM の外で、今までどおり動いています。","VM を動かす方法には、Apple Virtualization framework や、Apple シリコン用の Docker VMM があります。Mac のフォルダをコンテナと共有すると、VM との間でやりとりするため、Linux より遅くなることがあります。"],
      ["Windows の場合(WSL 2)",{"image":"docker-windows.svg","alt":"ハイパーバイザーの上に、WindowsとWSL 2の軽量な仮想マシンが並び、仮想マシンの中のLinuxカーネル上でdockerdとコンテナが動く構成"},"WSL 2(Windows で Linux を動かす機能)は、軽量な VM の中で本物の Linux カーネルを動かします。Windows 自身も、その VM も、Windows ハイパーバイザー(VM を作って動かす仕組み)の上に並んでいます。","Docker Desktop は docker-desktop という専用の環境を使います。Ubuntu などほかの WSL 2 の環境とは、Linux カーネルを共有します。WSL 2 の代わりに Hyper-V を使う設定もあります。","Windows には、Windows 用のアプリを動かす「Windows コンテナ」もあります。これは Windows カーネルを使う別の仕組みで、Linux のコンテナとは互換性がありません。"],
      ["仮想マシンとのちがい",{"image":"docker-vs-vm.svg","alt":"仮想マシンはゲストOSごとに分かれ、コンテナはホストのLinuxカーネルを共有することの比較"},"VM は OS ごと分けるので、分離が強い代わりに、起動や容量の負担が大きめです。コンテナはカーネルを共有するので軽い反面、カーネルの弱点の影響を受けることがあります。"],
    ],
    uses: ["開発メンバー全員で、同じ実行環境をそろえるとき","データベースなどを、PC に直接入れずに試すとき","同じイメージを、テスト環境と本番環境で動かすとき"],
    handson: { title: "コンテナを動かしてみよう(Docker が必要)", steps: ["ターミナルで docker run -d -p 8080:80 --name web nginx を実行する","ブラウザで http://localhost:8080 を開き、Welcome to nginx! が出ることを確かめる","docker run --rm alpine uname -s を実行し、Mac や Windows でも Linux と出ることを確かめる","docker stop web、続けて docker rm web で片づける"] },
  },
  "cors": {
    more: [
      ["同じオリジン・ちがうオリジン", "オリジンは、プロトコル(https など)・ドメイン・ポート番号の3つの組です。3つが全部同じなら「同じオリジン」です。https://example.com と http://example.com はプロトコルがちがい、https://example.com と https://api.example.com はドメインがちがうので、どちらも「ちがうオリジン」になります。", "同一オリジンポリシーがあるので、悪いサイトを開いてしまっても、そのページの JavaScript が、ほかのサイトにあるあなたの情報を勝手に読むことはできません。CORS は、このルールを「サーバーが許可した相手にだけ」ゆるめる仕組みです。"],
      ["単純リクエストと、プリフライト", {"image":"cors-flow.svg","alt":"JavaScriptがfetchを呼び、ブラウザがOPTIONSのプリフライトリクエストを送り、サーバーが204 No Contentと許可のヘッダーを返したあと、ブラウザが本番のPOSTを送り、許可付きのレスポンスを受けてJavaScriptに渡す流れ"}, "MDN によると、メソッドが GET・HEAD・POST のどれかで、自分で付けるヘッダーが Accept や Content-Type など決められたものだけで、Content-Type が application/x-www-form-urlencoded・multipart/form-data・text/plain のどれかなら「単純リクエスト」です(ほかにも細かい条件があります)。単純リクエストは、いきなり本番のリクエストを送ります。", "それ以外は、ブラウザが先に OPTIONS メソッドで「この方法とこのヘッダーで送ってもいいですか」と確かめます。これがプリフライトリクエストです。Access-Control-Request-Method で使いたいメソッドを、Access-Control-Request-Headers で使いたいヘッダーを伝えます。サーバーが Access-Control-Allow-Methods や Access-Control-Allow-Headers で許可を返したら、本番のリクエストが送られます。", "Access-Control-Max-Age を返すと、プリフライトの結果をその秒数だけ覚えておけます。MDN では、書かないときは5秒で、ブラウザごとに上限があると説明されています。"],
      ["Cookie を付けて送るとき", "ちがうオリジンへの fetch は、初めは Cookie を送りません。送るには fetch に credentials: \"include\" を指定します。このときサーバーは、Access-Control-Allow-Origin に * ではなく相手のオリジンを書き、Access-Control-Allow-Credentials: true も返す必要があります。どちらかが欠けると、ブラウザはレスポンスを JavaScript に渡しません。", "サーバーが正しく許可していても、ブラウザのサードパーティ Cookie(ほかのサイトの Cookie)の制限で、Cookie が送られないことがあります。"],
      ["CORS は「守りの壁」ではない", "CORS を決めるのはサーバー、守るのはブラウザです。curl やサーバーのプログラムのように、ブラウザでないものは CORS を気にせずリクエストを送れます。そのため、CORS の設定だけで API を守ることはできません。だれが使ってよいかは、ログインやトークンなど、別の仕組みで確かめます。", "また CORS が止めるのは、多くの場合「レスポンスを読むこと」です。単純リクエストは、許可が無くてもサーバーまで届きます。書き換えを伴う処理は、CSRF 対策もあわせて考えます。"],
    ],
    uses: ["フロントエンドとAPIを別のドメインで動かすとき(例: www.example.com と api.example.com)", "ほかの会社が公開している API を、ブラウザから直接使うとき", "@font-face で、Web フォントを別のオリジンから読み込むとき"],
    figure: ["cors-flow.svg", "プリフライトリクエストのある CORS のやりとり。単純リクエストの場合は、OPTIONS のやりとりが無い"],
    handson: { title: "CORS のエラーを見てみよう(PC)", steps: ["このサイトを開いたまま、F12(Mac は ⌘ + Option + I)で開発者ツールを開き、Console(コンソール)を選ぶ", "fetch(\"https://example.com/\").then(r => console.log(r.status)).catch(e => console.log(\"エラー:\", e.message)) と入力して Enter を押す", "コンソールに出る赤いメッセージで、Access-Control-Allow-Origin が無いことが理由になっているかを確かめる", "Network(ネットワーク)タブでは、リクエスト自体は送られていることも確かめる"] },
  },
  "grep": {
    more: [
      ["1行ずつ調べて、合った行を出す", {"image":"grep-flow.svg","alt":"app.log の4行をgrepが1行ずつ調べ、ERRORを含む2行目と4行目だけを標準出力に出す流れ"}, "grep は、入力を1行ずつ読み、パターンに合うかを調べます。合った行は、標準出力(ふつうは画面)にそのまま出します。入力はファイルでも、パイプで渡された前のコマンドの結果でもかまいません。ファイル名をいくつも書くと、それぞれの行の前にファイル名が付きます。"],
      ["パターンは正規表現", "grep のパターンは、ただの文字ではなく正規表現として読まれます。^ は「行のはじめ」、$ は「行のおわり」、. は「どんな1文字でも」という意味です。grep '^ERROR' なら、ERROR で始まる行だけが合います。", "GNU grep には、ふつうの正規表現(何も付けないとき)、拡張正規表現(-E)、ただの文字として探す(-F)などの読み方があります。記号をそのまま探したいときは -F を使うと、まちがいが減ります。"],
      ["終了ステータスで「見つかったか」がわかる", "GNU grep の説明書では、1行でも合えば 0、1行も合わなければ 1、エラーが起きたら 2 を返す、と決められています。-q を付けると何も表示せず、終了ステータスだけを返すので、シェルスクリプトの if で「見つかったら」を書くのに便利です。"],
      ["使っている grep を確かめる", "ここでの説明は GNU grep 3.11 の説明書にもとづいています。grep にはほかの実装もあり、細かいオプションがちがうことがあります。grep --version や man grep で、手元の grep を確かめましょう。"],
    ],
    uses: ["サーバーのログから、エラーの行だけを探すとき", "プロジェクトの全部のファイルから、ある関数や変数の名前が使われている場所を探すとき", "ps や ls などの結果が長いとき、パイプで必要な行だけにしぼるとき"],
    figure: ["grep-flow.svg", "grep ERROR app.log の例。grep が1行ずつ調べ、ERROR を含む行だけを標準出力に出す。終了ステータスは、合えば0、合わなければ1、エラーなら2(GNU grep の場合)"],
    handson: { title: "練習用のファイルで試そう(Mac・Linux)", steps: ["ターミナルで printf 'apple\\nbanana\\nApple pie\\n' > fruits.txt と打ち、3行のファイルを作る", "grep apple fruits.txt と打ち、1行だけ出ることを確かめる", "grep -i apple fruits.txt と打ち、大文字の Apple の行も出ることを確かめる", "grep -v -i apple fruits.txt と打ち、banana だけが出ることを確かめる"] },
  },
  "github-actions": {
    more: [
      ["イベント・ジョブ・ステップ・ランナー", {"image":"github-actions-flow.svg","alt":"mainへのpushをきっかけにワークフローが動き、buildとlintのジョブが同時に、deployのジョブがbuildの後に、それぞれ別のランナーで動く例"}, "GitHub の公式ドキュメントでは、ワークフローを次の部品で説明しています。イベントは、ワークフローを動かすきっかけ(push や pull request など)。ジョブは、同じランナーの上で動くステップのまとまり。ステップは、シェルのコマンドか、アクションのどちらか1つ。ランナーは、ジョブを1つずつ動かすサーバーです。", "1つのワークフローに、ジョブをいくつも書けます。ジョブどうしは、何も書かなければ同時に(並んで)動きます。needs: で「このジョブの後に」と書くと、順番を決められます。"],
      ["ステップは、同じランナーで順に動く", "1つのジョブのステップは、上から順に、同じランナーの上で動きます。だから、ステップ1で取ってきたファイルを、ステップ2のコマンドで使えます。いっぽう、ジョブがちがうと、ランナーもちがいます。GitHub が用意するランナーでは、実行のたびに新しく用意された仮想マシンが使われるので、前の実行のファイルは残っていません。"],
      ["アクションは、人が作った部品", "uses: actions/checkout@v4 のように書くと、ほかの人が作った「アクション」を使えます。actions/checkout は、リポジトリのファイルをランナーに取ってくるアクションです。アクションは GitHub Marketplace で探せるほか、自分で作ることもできます。@ の後ろは、使う版を表します。"],
      ["決まった時刻に動かす(schedule)", "on: の schedule に cron(分・時・日・月・曜日の5つで時刻を表す書き方)を書くと、決まった時刻に動かせます。公式ドキュメントでは、時刻はふつう UTC(世界の基準の時刻。日本時間より9時間おそい)で、もっとも短い間かくは5分ごと、とされています。また、決まった時刻の実行は、デフォルトブランチ(ふつうは main)の最新のコミットで動きます。"],
      ["GITHUB_TOKEN と permissions", "ワークフローには、そのリポジトリを操作するための GITHUB_TOKEN という鍵が自動で渡されます。permissions: で、この鍵にできることを決められます。公式ドキュメントによると、permissions: に1つでも権限を書くと、書かなかった権限はすべて none(なし)になります。必要な権限だけを書くのが安全です。"],
    ],
    uses: ["pull request が出されたら、テストと Lint(書き方のチェック)を自動で動かすとき", "main に push されたら、サイトを自動でビルドして公開するとき", "毎朝決まった時刻に、データの集計やバックアップを動かすとき"],
    figure: ["github-actions-flow.svg", "main への push をきっかけにワークフローが動く例。build と lint のジョブは同時に、deploy のジョブは needs: build なので build の後に動く。ジョブごとに別のランナーで動く(GitHub が用意するランナーの場合)"],
    handson: { title: "いちばん小さなワークフローを動かそう", steps: ["練習用のリポジトリを GitHub に作り、.github/workflows/hello.yml というファイルを作る", "name: Hello、on: [push, workflow_dispatch]、jobs: の下に runs-on: ubuntu-latest と、run: echo \"こんにちは\" のステップを1つだけ書く", "コミットして push し、リポジトリの Actions タブを開く", "実行の記録をクリックして、ステップのログに「こんにちは」と出ていることを確かめる", "Actions タブのワークフローの画面にある Run workflow のボタンで、手動でもう一度動かしてみる"] },
  },
  "unity-monobehaviour-lifecycle": {
    more: [
      ["イベント関数は「Unity が呼んでくれる」関数", {"image":"unity-lifecycle.svg","alt":"はじめにAwake、OnEnable、Startの順に呼ばれ、そのあと毎フレームFixedUpdate、物理の計算、Update、アニメーションの更新、LateUpdate、画面の描画をくり返し、無効になるとOnDisable、こわされる直前にOnDestroyが呼ばれる図"}, "ふつうのプログラムでは、関数は自分で呼ばないと動きません。Unity のイベント関数は逆で、決まった名前で書いておくと、Unity のほうが決まったタイミングで呼びます。Unity のマニュアルでは、イベント関数を「エンジンやエディターのできごとに反応するために、MonoBehaviour を土台にしたスクリプトが書ける、決まった呼び出し口」と説明しています。自分で書くのは関数の中身だけで、呼ぶのは Unity です。", "全部の一覧は、スクリプトリファレンスの MonoBehaviour のページの Messages(メッセージ)にのっています。"],
      ["Awake・OnEnable・Start のちがい", "Awake は、スクリプトのインスタンス(設計図から作った実物)ごとに1回だけ呼ばれます。スクリプトリファレンスによると、ゲームオブジェクトが有効なら、コンポーネントのチェックが外れていても Awake は呼ばれます。ゲームオブジェクトが無効のあいだは、はじめて有効になるまで待ちます。", "OnEnable は、コンポーネントが有効になるたびに呼ばれます。プレイモードに入るときは、いつも Awake の後、Start の前に呼ばれます。", "Start は、スクリプトが有効なとき、最初の Update の直前に1回だけ呼ばれます。マニュアルによると、Awake と Start はオブジェクトどうしでは決まった順番になりませんが、最初の Start が呼ばれる前に、すべての Awake が終わります。そのため「自分の準備は Awake、ほかのオブジェクトとのやりとりは Start」と分けるのが基本です。"],
      ["Update・FixedUpdate・LateUpdate のちがい", "Update は、毎フレーム(画面を1枚描くごと)に、描く前に呼ばれます。オブジェクトの位置や状態を変える、いちばん基本の場所です。", "FixedUpdate は、物理の計算の直前に呼ばれます。物理の計算は、フレームとは別の、決まった時間の間かく(固定タイムステップ)で進みます。マニュアルによると、フレームが速いときは1フレームに0回か1回、遅いときは1フレームにいくつも呼ばれて、遅れを取りもどします。力を加えるなど、物理に関わる処理はここに書きます。", "LateUpdate は、すべてのオブジェクトの Update と FixedUpdate、アニメーションの計算が終わった後に呼ばれます。マニュアルでは、目標を追いかけるカメラ(目標が動いた後で向きを合わせる)や、アニメーションの後でキャラクターの頭の向きを変える例が挙げられています。"],
      ["順番に頼りすぎない", "マニュアルによると、ちがうゲームオブジェクトどうしで、同じイベント関数がどの順番で呼ばれるかは、ふつう当てにできません。同じスクリプトを付けた2つのオブジェクトの Update も、どちらが先かは決まっていません(親と子でも同じです)。", "ちがうスクリプトどうしの順番を決めたいときは、Script execution order(スクリプトの実行順)の設定で決めます。"],
    ],
    uses: ["ゲームの開始時に、点数やプレイヤーの体力を初期化するとき(Awake・Start)", "毎フレーム、キャラクターやカメラを動かすとき(Update・LateUpdate)", "ボールに力を加えて、物理の計算で転がすとき(FixedUpdate)", "敵がこわされたときに、点数を足したりエフェクトを出したりするとき(OnDestroy)"],
    figure: ["unity-lifecycle.svg", "MonoBehaviour の主なイベント関数の順番。はじめに Awake・OnEnable・Start、毎フレーム FixedUpdate(0回以上)・物理の計算・Update・アニメーションの更新・LateUpdate・描画。物理の計算の位置は、Physics.simulationMode が FixedUpdate の場合"],
    handson: { title: "順番をログで確かめよう(Unity)", steps: ["Unity で新しいシーンを開き、空のゲームオブジェクトを1つ作る", "C# スクリプトを作り、Awake・OnEnable・Start・Update の中に Debug.Log(\"Awake\") のように名前を出す1行を書く", "スクリプトをゲームオブジェクトに付けて再生し、Console ウィンドウで Awake → OnEnable → Start → Update の順に出ることを確かめる", "再生中に Inspector でスクリプトのチェックを外し、また付けて、OnEnable がもう一度出ることを確かめる"] },
  },
};
