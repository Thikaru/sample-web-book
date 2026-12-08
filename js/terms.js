/* =========================================================
 * 用語データ(Web開発の用語集)
 * ---------------------------------------------------------
 * 新しい用語を追加するときは、TERMS 配列の末尾にオブジェクトを
 * 追加するだけでOK。一覧・詳細・本日の用語に自動で反映される。
 *
 *   id          : URLに使う一意な英数字(ケバブケース)
 *   term        : 用語の名前
 *   reading     : よみ・正式名称(検索にも使う)
 *   category    : TERM_CATEGORIES のどれか
 *   difficulty  : 難易度 1(やさしい)〜3(むずかしい)
 *   level       : "基礎" | "応用"(difficulty を書かないときの目安)
 *   date        : 追加日 YYYY-MM-DD
 *   summary     : 一言でいうと(1〜2文)
 *   description : しっかりした説明
 *   points      : おさえたいポイントの配列
 *   example     : コードや具体例(省略可)
 *   related     : 関連する用語の id の配列(省略可)
 *   samples     : 関連する見本(js/data.js)の id の配列(省略可)
 *
 * 文章はすべて文字としてそのまま表示される(HTMLタグは効かない)。
 * ========================================================= */

const TERM_CATEGORIES = [
  "Webの基本",
  "フロントエンド",
  "バックエンド",
  "セキュリティ",
  "開発ツール",
  "公開・運用",
];

const TERMS = [
  {
    id: "http-https",
    difficulty: 1,
    term: "HTTP / HTTPS",
    reading: "エイチティーティーピー / HyperText Transfer Protocol (Secure)",
    category: "Webの基本",
    level: "基礎",
    date: "2026-12-08",
    summary: "ブラウザとサーバーが会話するときの約束ごと。HTTPS はその会話を暗号化したもの。",
    description:
      "ページを開くと、ブラウザは「このページをください」というリクエストを送り、サーバーは「どうぞ」とレスポンスを返します。このやりとりの形式を決めているのが HTTP です。HTTPS は TLS という仕組みで通信を暗号化し、途中での盗み見や書き換えを防ぎ、通信相手がそのドメインの正しいサーバーかどうかも証明書で確かめます。",
    points: [
      "1回のやりとりは「リクエスト」と「レスポンス」のセット",
      "Clipboard API(文字のコピーなどをする機能)や Service Worker(電波がなくてもページを開けるようにする、裏方のプログラム)は、基本的に HTTPS のページでしか使えない",
      "HTTPS が守るのは「通信」。サイトの運営者が信頼できるかどうかまでは保証しない",
    ],
    example: `GET /index.html HTTP/1.1      ← リクエスト
Host: example.com

HTTP/1.1 200 OK               ← レスポンス
Content-Type: text/html`,
    related: ["status-code", "dns", "api"],
    samples: ["js-fetch-api"],
  },
  {
    id: "status-code",
    difficulty: 1,
    term: "ステータスコード",
    reading: "HTTP Status Code / 404 / 500",
    category: "Webの基本",
    level: "基礎",
    date: "2026-12-08",
    summary: "リクエストの結果を表す3桁の数字。「404」もそのひとつ。",
    description:
      "サーバーはレスポンスの先頭に、結果を表す3桁の番号を付けます。最初の1桁で大まかな意味が分かり、2xx は成功、3xx は別の場所への案内など、4xx はリクエスト側の問題、5xx はサーバー側の問題です。不具合を調べるときは、まずこの番号を見ると原因の場所をしぼれます。",
    points: [
      "よく見るのは 200(成功)・301(恒久的な移転)・404(見つからない)・500(サーバー内部エラー)",
      "401 は「認証が必要」、403 は「アクセスが許可されていない」",
      "fetch は 404 や 500 でも失敗(reject)にならない。response.ok を自分で確認する",
    ],
    example: `const response = await fetch("/api/items");
if (!response.ok) {
  throw new Error("エラー: " + response.status);
}`,
    related: ["http-https", "api"],
    samples: ["js-fetch-api", "js-try-catch-error"],
  },
  {
    id: "dns",
    difficulty: 2,
    term: "ドメインと DNS",
    reading: "ディーエヌエス / Domain Name System",
    category: "Webの基本",
    level: "基礎",
    date: "2026-12-08",
    summary: "ドメインは「example.com」のような名前。DNS は名前から接続先の IP アドレスを調べる仕組み。",
    description:
      "インターネット上の機器は IP アドレスという番号で区別されていますが、人には覚えにくいものです。そこで分かりやすい名前(ドメイン)を使い、DNS が対応する IP アドレスを答えます。よく「インターネットの電話帳」にたとえられます。",
    points: [
      "A レコード(この名前の住所はここ、という登録)は IPv4 用。AAAA レコードは、新しい形の住所 IPv6 用",
      "CNAME レコード(この名前は、あちらの名前の別名です、という登録)もよく使う",
      "答えは TTL(使い回してよい時間)のあいだキャッシュ(一時的に保存)されるので、変更がすぐに行き渡らないことがある",
    ],
    example: `example.com.      A      192.0.2.10
www.example.com.  CNAME  example.com.`,
    related: ["http-https", "deploy"],
  },
  {
    id: "dom",
    difficulty: 2,
    term: "DOM",
    reading: "ドム / Document Object Model",
    category: "フロントエンド",
    level: "基礎",
    date: "2026-12-08",
    summary: "ブラウザが HTML を読み込んで作る「要素の木」。JavaScript はこれを操作して画面を変える。",
    description:
      "HTML はただの文字ですが、ブラウザはそれを読み取り、親子関係を持つオブジェクトの木として組み立てます。これが DOM です。JavaScript で要素を追加したり文字を変えたりするのは、HTML ファイルではなく、この木を書き換える作業です。",
    points: [
      "「ページのソースを表示」は元の HTML、開発者ツールの Elements は今の DOM を見せている",
      "要素を探すには querySelector、作るには createElement を使う",
      "ページを再読み込みすると、DOM は HTML から作り直される",
    ],
    example: `const title = document.querySelector("h1");
title.textContent = "こんにちは!";`,
    related: ["xss", "framework-library"],
    samples: ["js-create-element", "js-event-delegation"],
  },
  {
    id: "responsive-design",
    difficulty: 1,
    term: "レスポンシブデザイン",
    reading: "Responsive Web Design / RWD",
    category: "フロントエンド",
    level: "基礎",
    date: "2026-12-08",
    summary: "ひとつのページを、スマホでも PC でも見やすいように変化させる設計。",
    description:
      "画面サイズごとに別のサイトを作るのではなく、同じ HTML を使い、CSS で幅に合わせて並び方や大きさを変える考え方です。伸び縮みするレイアウト、はみ出さない画像、メディアクエリが基本の道具になります。",
    points: [
      "viewport の meta タグを忘れると、スマホで PC 向けの幅のまま縮小表示されやすい",
      "小さい画面のスタイルを先に書き、広い画面用を足していくのが「モバイルファースト」",
      "部品の置き場所の幅に合わせたいときは、コンテナクエリも使える",
    ],
    example: `.cards { display: grid; gap: 16px; }

@media (min-width: 768px) {
  .cards { grid-template-columns: repeat(3, 1fr); }
}`,
    related: ["dom"],
    samples: ["css-media-query-basics", "css-container-query", "html-responsive-images"],
  },
  {
    id: "framework-library",
    difficulty: 2,
    term: "フレームワークとライブラリ",
    reading: "Framework / Library",
    category: "フロントエンド",
    level: "基礎",
    date: "2026-12-08",
    summary: "ライブラリは必要なときに呼び出す「道具」。フレームワークは開発の流れごと用意された「骨組み」。",
    description:
      "どちらも、よく使う処理をまとめて再利用できるようにしたものです。違いの目安は「どちらが主導権を持つか」。ライブラリは自分のコードから呼び出し、フレームワークは決められた場所に書いた自分のコードを呼び出してくれます。",
    points: [
      "React は「UI のためのライブラリ」、Next.js は React を使った「フレームワーク」と紹介されている",
      "境界ははっきりしておらず、ライブラリでも広い意味でフレームワークと呼ばれることがある",
      "HTML・CSS・JS の基礎が分かっていると、どの道具を選んでも理解が早い",
    ],
    related: ["dom", "package-manager"],
  },
  {
    id: "api",
    difficulty: 1,
    term: "API",
    reading: "エーピーアイ / Application Programming Interface",
    category: "バックエンド",
    level: "基礎",
    date: "2026-12-08",
    summary: "プログラム同士がやりとりするための「窓口」。中の仕組みを知らなくても機能を使える。",
    description:
      "レストランで注文すれば、厨房の中を知らなくても料理が届きます。API はその注文窓口のようなもので、決められた形式で頼むと、決められた形式で結果が返ってきます。HTTP を使ってデータをやりとりするものは Web API と呼ばれ、JSON という形式がよく使われます。",
    points: [
      "「API を叩く」は、API にリクエストを送るという意味の言い回し",
      "Canvas API(絵を描く機能)や Clipboard API(コピーの機能)のように、ブラウザが用意した機能の窓口も API と呼ぶ",
      "秘密の API キーをフロントエンドのコードに書くと、誰でも見られてしまう",
    ],
    example: `// リクエスト
GET /api/users/1

// レスポンス(JSON)
{ "id": 1, "name": "さくら" }`,
    related: ["http-https", "status-code", "database"],
    samples: ["js-fetch-api"],
  },
  {
    id: "database",
    difficulty: 2,
    term: "データベース",
    reading: "DB / Database / SQL",
    category: "バックエンド",
    level: "基礎",
    date: "2026-12-08",
    summary: "データを整理して保存し、すばやく探したり更新したりするための仕組み。",
    description:
      "会員情報や投稿、注文履歴など、消えては困るデータを保管します。代表的なのは、表の形でデータを管理するリレーショナルデータベースで、SQL という言語で操作します。ふつうはブラウザから直接触らず、サーバー側のプログラムを通してやりとりします。",
    points: [
      "基本の操作は、作成・読み取り・更新・削除の4つ。頭文字をとって CRUD(クラッド)と呼ぶ",
      "MySQL・PostgreSQL・SQLite などがリレーショナル型の代表",
      "入力された文字を SQL にそのままつなげると、SQL インジェクション(命令を書き換えられる攻撃)の危険がある。プレースホルダー(値を安全に渡す場所)を使う",
    ],
    example: `SELECT name, price
FROM products
WHERE price <= 1000
ORDER BY price;`,
    related: ["api"],
  },
  {
    id: "xss",
    difficulty: 3,
    term: "XSS",
    reading: "エックスエスエス / クロスサイトスクリプティング / Cross-Site Scripting",
    category: "セキュリティ",
    level: "応用",
    date: "2026-12-08",
    summary: "他人が仕込んだスクリプトが、サイトを見た人のブラウザで動いてしまう脆弱性。",
    description:
      "コメント欄などに入力された内容を、文字ではなく HTML としてページに埋め込んでしまうと起こります。ログイン情報を盗まれたり、勝手に操作されたりする危険があります。対策の基本は、外から来た値を「ただの文字」として表示することです。",
    points: [
      "文字を表示するだけなら、innerHTML(タグが効いてしまう)ではなく textContent(ただの文字になる)を使う",
      "HTML として表示する必要があるときは、実績のあるライブラリで無害化(サニタイズ)する",
      "CSP(動かしてよいスクリプトを決める設定)は、万一のときの被害を抑える追加の守りになる",
    ],
    example: `// 危険: 入力が HTML として解釈される
comment.innerHTML = userInput;

// 安全: ただの文字として表示される
comment.textContent = userInput;`,
    related: ["dom"],
    samples: ["js-create-element", "html-iframe-sandbox"],
  },
  {
    id: "git-github",
    difficulty: 2,
    term: "Git と GitHub",
    reading: "ギット / ギットハブ / バージョン管理",
    category: "開発ツール",
    level: "基礎",
    date: "2026-12-08",
    summary: "Git は変更の履歴を記録する道具。GitHub はその履歴をネット上で保管・共有するサービス。",
    description:
      "Git を使うと「いつ・誰が・何を変えたか」を記録し、前の状態を確認したり戻したりできます。手元の履歴をインターネット上に置き、ほかの人と共同作業しやすくするのが GitHub です。名前は似ていますが別のもので、Git は GitHub なしでも使えます。",
    points: [
      "commit は手元に記録すること、push はその記録を GitHub などへ送ること",
      "branch を使うと、本流に影響を与えずに変更を試せる",
      "パスワードや API キーは commit しない。後のコミットで消しても履歴には残る",
    ],
    example: `git add index.html
git commit -m "トップページを更新"
git push origin main`,
    related: ["deploy", "package-manager"],
  },
  {
    id: "package-manager",
    difficulty: 2,
    term: "パッケージマネージャー",
    reading: "npm / Package Manager",
    category: "開発ツール",
    level: "基礎",
    date: "2026-12-08",
    summary: "ライブラリのインストールや更新、バージョン管理をまとめて引き受けてくれる道具。",
    description:
      "多くのライブラリは、さらに別のライブラリを必要とします(依存関係)。それを手作業でそろえるのは大変なので、パッケージマネージャーが必要なものを自動で集めます。JavaScript では npm のほか、pnpm や Yarn も使われます。",
    points: [
      "package.json は「使いたいもののリスト」、package-lock.json は「実際に入れたバージョンの記録」",
      "node_modules はリストから作り直せるため、ふつう Git には入れない",
      "名前のよく似た偽パッケージもある。入れる前に公式サイトで名前を確かめる",
    ],
    example: `npm init -y
npm install dayjs`,
    related: ["framework-library", "git-github"],
  },
  {
    id: "deploy",
    difficulty: 2,
    term: "デプロイ",
    reading: "Deploy / Deployment / 公開",
    category: "公開・運用",
    level: "基礎",
    date: "2026-12-08",
    summary: "作ったサイトやアプリをサーバーに配置して、使える状態にすること。",
    description:
      "手元の PC で動いているだけでは、ほかの人は見られません。ファイルを公開用のサーバーに置いて、実際に動く状態にする作業がデプロイです。このサイトは GitHub Pages で公開しています。",
    points: [
      "利用者が使う環境を「本番環境」、公開前に確認する環境を「ステージング環境」と呼ぶ",
      "テストやデプロイを自動化する仕組みは CI/CD と呼ばれる",
      "反映されないときは、デプロイの完了とブラウザのキャッシュを確認する",
    ],
    related: ["git-github", "dns"],
  },
];

/* ---------------------------------------------------------
 * 共通ユーティリティ
 * ------------------------------------------------------- */

/** idから用語を探す */
function findTerm(id) {
  return TERMS.find((t) => t.id === id);
}

/** 本日の用語。今日追加された用語を優先し、なければ日替わり */
function getTodaysTerm() {
  const now = new Date();
  const today = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");
  const days = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
  return TERMS.find((t) => t.date === today) || TERMS[days % TERMS.length];
}

/* 「おぼえた!」記録 (localStorage)。見本の記録とは別に保存する */
const LEARNED_TERMS_KEY = "sws-learned-terms";

function getLearnedTermIds() {
  try {
    return JSON.parse(localStorage.getItem(LEARNED_TERMS_KEY)) || [];
  } catch {
    return [];
  }
}

function toggleLearnedTerm(id) {
  const ids = getLearnedTermIds();
  const next = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
  localStorage.setItem(LEARNED_TERMS_KEY, JSON.stringify(next));
  return next.includes(id);
}
