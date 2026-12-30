/* =========================================================
 * 図解データ(Webのしくみを図で説明するページ)
 * ---------------------------------------------------------
 * GUIDES の末尾にオブジェクトを追加すると guide.html に増える。
 *
 *   id       : URLに使う一意な英数字(ケバブケース)
 *   category : js/terms.js の TERM_CATEGORIES のどれか
 *   difficulty : 難易度 1〜3
 *   date     : 追加日 YYYY-MM-DD
 *   icon     : アイコン名(img/icon/ の中のファイル名)
 *   title    : タイトル
 *   summary  : 一覧カードに出す短い説明
 *   short    : ひとことで言うと(詳細ページの最初に出す)
 *   handson  : 自分でたしかめる手順 { title, steps }
 *   sections : 章の配列
 *     heading : 見出し
 *     image   : 図のファイル名(img/guide/ の中)
 *     alt     : 図の内容を言葉にしたもの
 *     text    : 説明文(段落の配列)
 *     points  : まとめ(省略可)
 *   terms    : 関連する用語(js/terms.js)の id(省略可)
 * ========================================================= */

const GUIDES = [
  {
    id: "page-load",
    category: "Webの基本",
    difficulty: 1,
    date: "2026-12-08",
    short: "ブラウザが DNS で IP アドレス(接続先の番号)を調べ、Web サーバーにリクエスト(要求)を送り、HTML を受け取っています。",
    handson: { title: "本物のやりとりを見てみよう(PC)", steps: ["好きなサイトを Chrome で開き、F12(Mac は ⌘ + Option + I)を押す", "「Network(ネットワーク)」を選び、ページを再読み込みする", "たくさんの行が出たら、それがブラウザのお願いした数"] },
    icon: "globe",
    title: "URLを開いてからページが届くまで",
    summary: "リンクを押したあと、ブラウザは誰と何を話しているの? 一瞬のあいだの会話を図で追いかけます。",
    sections: [
      {
        heading: "まずは全体の流れ",
        image: "page-load-flow.svg",
        alt: "DNSリゾルバーにIPアドレスを問い合わせ、WebサーバーとTCP・TLSで接続し、HTTPリクエストを送ってHTMLを受け取る流れ",
        text: [
          "URL の「example.com」という名前だけでは、ブラウザは接続先が分かりません。そこで、まず DNS リゾルバー(名前から IP アドレスを調べてくれるサーバー)に問い合わせます。",
          "IP アドレスが分かったら、TCP(データを確実に届ける約束ごと)で Web サーバーに接続し、https:// のページなら TLS(暗号化)の準備もします。その後に HTTP リクエストを送り、HTML を受け取ります。新しい HTTP/3 では、TCP の代わりに QUIC という方式を使います。",
        ],
        points: ["DNS の答えはしばらく記憶(キャッシュ)されるので、毎回たずねるわけではない"],
      },
      {
        heading: "リクエスト(要求)とレスポンス(応答)",
        image: "request-response.svg",
        alt: "ブラウザがGETリクエストを送り、サーバーが200 OKとHTMLを返す様子",
        text: [
          "クライアント(ブラウザなど)が送る要求を「リクエスト」、サーバーが返す応答を「レスポンス」と呼びます。このやりとりの決まりが HTTP です。",
          "返事には結果を表す番号が付きます。200 は成功、404 は「見つかりません」という意味です。",
        ],
        points: ["開発者ツールの Network タブを開いて再読み込みすると、本物の会話が見られる"],
      },
      {
        heading: "1ページは、たくさんのファイルでできている",
        image: "page-files.svg",
        alt: "最初にHTMLが届き、そこに書かれたCSS、JavaScript、画像を追加で取りに行く様子",
        text: [
          "最初に届くのは HTML です。ブラウザは HTML を読みながら、そこに書かれた CSS・JavaScript・画像を見つけて、追加で取りに行きます。",
          "だから、大きな画像や多すぎるファイルは、ページの表示が遅くなる原因になります。",
        ],
      },
    ],
    terms: ["dns", "http-https", "status-code"],
  },
  {
    id: "browser-rendering",
    category: "フロントエンド",
    difficulty: 2,
    date: "2026-12-08",
    short: "文字で書かれた設計図を読み、場所を決めて、色をぬり、重ねて画面に出しています。",
    handson: { title: "描き直しを体験しよう(PC)", steps: ["好きな文字を右クリックして「検証」を選ぶ", "Styles の element.style に color: red と書き足す", "文字の色が変わったら、ブラウザが描き直した証拠"] },
    icon: "palette",
    title: "ブラウザが画面を描くしくみ",
    summary: "ただの文字だった HTML と CSS が、色や形のある画面に変わるまでの工程をのぞいてみます。",
    sections: [
      {
        heading: "文字の HTML を「要素の木」に変える",
        image: "html-to-dom.svg",
        alt: "HTMLが、Document、html、head、body、h1、ul、li、テキストノードの木になる様子",
        text: [
          "届いた HTML はただの文字です。ブラウザはタグの入れ子を読み取り、親子関係のある木の形に組み立てます。これが DOM です。",
          "JavaScript で画面を変えるときに触っているのは、HTML ファイルではなく、この DOM です。",
        ],
      },
      {
        heading: "木から画面へ — 描画の工程",
        image: "render-pipeline.svg",
        alt: "DOMとCSSOMからレンダーツリーを作り、レイアウト、ペイント、合成の順に進む工程",
        text: [
          "CSS も同じように CSSOM という形に整理されます。DOM と CSSOM を合わせると「何を、どんな見た目で表示するか」が決まります。",
          "そのあと、位置と大きさを計算し(レイアウト)、文字や色を描き(ペイント)、重ね合わせて(合成)画面に出します。",
        ],
        points: ["display: none の要素は、レンダーツリーに入らないので場所も取らない"],
      },
      {
        heading: "変更の種類で、やり直す量が変わる",
        image: "rerender-cost.svg",
        alt: "widthの変更はレイアウトから、colorはペイントから、transformは合成だけをやり直すことを示す表",
        text: [
          "大きさを変えると、まわりの位置も計算し直しです。一方、transform や opacity のアニメーションは、多くの場合、最後の合成だけで済みます。",
          "「動かすなら left や width より transform」とよく言われるのは、このためです。",
        ],
        points: ["図は基本の目安。実際の処理は、ブラウザや要素の状態によって変わる"],
      },
    ],
    terms: ["dom"],
  },
  {
    id: "web-roles",
    category: "Webの基本",
    difficulty: 1,
    date: "2026-12-08",
    short: "HTML は骨組み、CSS は見た目、JavaScript は動き。大事なデータは、見えないところにあるサーバーが守ります。",
    handson: { title: "ブラウザに残ったデータを見よう(PC)", steps: ["このサイトを Chrome で開き、F12(Mac は ⌘ + Option + I)を押す", "「Application(アプリケーション)」の Local storage を開く", "sws-growth という名前で、あなたの来た日が残っていることを確かめる"] },
    icon: "puzzle",
    title: "HTML・CSS・JS とサーバーの役割分担",
    summary: "それぞれ何の係? データはどこに残る? Web を作る部品の担当を図で整理します。",
    sections: [
      {
        heading: "骨組み・見た目・動き",
        image: "three-roles.svg",
        alt: "HTMLだけのボタンにCSSで見た目を付け、JavaScriptで押すと数が増えるようにする3段階",
        text: [
          "HTML は「ここにボタンがある」という骨組み、CSS は色や形などの見た目、JavaScript は「押したら増える」といった動きを担当します。",
          "迷ったら HTML から順に考えるのがおすすめです。HTML や CSS だけでできることに、JavaScript は必要ありません。",
        ],
      },
      {
        heading: "フロントエンドとバックエンド",
        image: "front-back.svg",
        alt: "フロントエンドのブラウザが、バックエンドのサーバーとデータベースにつながっている様子",
        text: [
          "目に見えて操作できる側がフロントエンド、裏で処理やデータの保管をする側がバックエンドです。",
          "ブラウザに届いたコードは誰でも見たり変えたりできます。そのため、ログインの確認や料金の計算のような大事な判断は、サーバー側で行います。",
        ],
        points: ["このサイトはファイルを配るだけの「静的サイト」なので、データベースは使っていない"],
      },
      {
        heading: "ブラウザにもデータを残せる",
        image: "browser-storage.svg",
        alt: "ブラウザの中にlocalStorage、sessionStorage、Cookieがあり、Cookieだけがサーバーへ送られる様子",
        text: [
          "localStorage に入れたデータは、ブラウザを閉じても残ります。右下の「メモ」も、このしくみで保存しています。",
          "サーバーには自動で送られないので、別の PC やスマホからは見られません。ブラウザの閲覧データを消すと、メモも一緒に消えます。",
        ],
        points: ["Cookie は条件に合うリクエストに自動で付くため、ログイン状態の管理などに使われる"],
      },
    ],
    terms: ["framework-library", "api", "database"],
  },
];
