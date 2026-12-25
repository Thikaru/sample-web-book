/* =========================================================
 * ことばの説明(全ページ共通の小さな辞書)
 * ---------------------------------------------------------
 * 解説の中に出てくる専門的な言葉に、自動で説明を付ける。
 * 言葉を押すと短い説明が開き、くわしいページがあればリンクも出る。
 *
 *   [言葉(別の書き方は | で区切る), 短い説明, くわしいページ(省略可)]
 * ========================================================= */

const GLOSSARY = [
  ["HTTPS|HTTP", "ブラウザとサーバーが会話するときの約束ごと。HTTPS は会話を暗号化したもの。", "term.html?id=http-https"],
  ["ステータスコード", "リクエストの結果を表す3桁の番号。404 は「見つからない」。", "term.html?id=status-code"],
  ["DNS", "ドメイン名から、接続先の IP アドレスを調べる仕組み。", "term.html?id=dns"],
  ["ドメイン", "「example.com」のような、インターネット上の名前。", "term.html?id=dns"],
  ["IP アドレス|IPアドレス", "インターネット上の機器を区別する番号。住所のようなもの。", "term.html?id=dns"],
  ["DOM", "ブラウザが HTML から作る「要素の木」。JavaScript はこれを操作する。", "term.html?id=dom"],
  ["レスポンシブデザイン|レスポンシブ", "画面の幅に合わせて、並び方や大きさを変える作り方。", "term.html?id=responsive-design"],
  ["フレームワーク", "開発の流れごと用意された骨組み。", "term.html?id=framework-library"],
  ["ライブラリ", "よく使う処理をまとめた、必要なときに使う道具。", "term.html?id=framework-library"],
  ["API", "ほかのソフトやサービスの機能を使うための、呼び出し方の取り決めと呼び出し口。Web、OS、Unity などにある。", "term.html?id=api"],
  ["データベース", "データを整理して保存し、すばやく探せるようにする仕組み。", "term.html?id=database"],
  ["SQL", "データベースに命令するための言語。", "term.html?id=database"],
  ["XSS", "他人のスクリプトが、見た人のブラウザで動いてしまう弱点。", "term.html?id=xss"],
  ["GitHub", "Git の履歴をネット上で保管・共有するサービス。", "term.html?id=git-github"],
  ["Git", "ファイルの変更の履歴を記録する道具。", "term.html?id=git-github"],
  ["commit", "変更を、手元の履歴に記録すること。", "term.html?id=git-github"],
  ["push", "手元の記録を GitHub などへ送ること。JavaScript の配列では、最後に要素を足す命令。"],
  ["npm", "JavaScript の部品を集めて管理する道具。", "term.html?id=package-manager"],
  ["デプロイ", "作ったものをサーバーに置いて、使える状態にすること。", "term.html?id=deploy"],
  ["サーバー", "リクエスト(要求)を受け取り、ページやデータを返すプログラム。それを動かすコンピューターも指す。", "guide.html?id=page-load"],
  ["リクエスト", "クライアント(ブラウザなど)からサーバーへ送る要求。", "guide.html?id=page-load"],
  ["レスポンス", "サーバーがリクエストに対して返す応答。", "guide.html?id=page-load"],
  ["ブラウザ", "Chrome や Safari など、Web ページを見るためのソフト。", "guide.html?id=browser-rendering"],
  ["CSSOM", "ブラウザが CSS を読んで作る、見た目の指定の一覧。", "guide.html?id=browser-rendering"],
  ["レンダーツリー", "画面に表示する要素と、その見た目をまとめたもの。", "guide.html?id=browser-rendering"],
  ["フロントエンド", "画面など、使う人の目に見える側。", "guide.html?id=web-roles"],
  ["バックエンド", "データの保存や計算など、裏で支える側。", "guide.html?id=web-roles"],
  ["localStorage", "ブラウザの中にデータを残せる場所。閉じても消えない。", "guide.html?id=web-roles"],
  ["sessionStorage", "タブを閉じるまでデータを残せる場所。", "guide.html?id=web-roles"],
  ["Cookie", "ブラウザに残す小さなデータ。条件に合う通信に自動で付く。", "guide.html?id=web-roles"],
  ["キャッシュ", "一度受け取ったものを取っておき、次から速く使う仕組み。"],
  ["URL", "ページや画像などの場所を表す、インターネット上の住所。"],
  ["TTL", "キャッシュを使ってよい時間の長さ。"],
  ["TLS", "通信を暗号化し、相手が正しいかも確かめる仕組み。", "term.html?id=http-https"],
  ["暗号化", "決まった相手だけが読めるように、データを変えること。"],
  ["証明書", "そのドメインの正しいサーバーだと示す、身分証のようなデータ。", "term.html?id=http-https"],
  ["JSON", "データを { \"name\": \"さくら\" } のように書き表す形式。"],
  ["CSP", "ページで動かしてよいスクリプトなどを、サイト側が限定する設定。", "term.html?id=xss"],
  ["サニタイズ", "入力から、危険なタグなどを取りのぞいて無害にすること。", "term.html?id=xss"],
  ["エスケープ", "特別な意味を持つ文字を、ただの文字として扱えるように書き換えること。"],
  ["脆弱性", "悪用されるおそれのある、プログラムや設定の弱点。"],
  ["CI/CD", "テストや公開の作業を自動にする仕組み。", "term.html?id=deploy"],
  ["ビルド", "書いたコードを、公開用や実行用の形に変える作業。"],
  ["リポジトリ", "ファイルとその変更履歴をまとめた保管場所。", "term.html?id=git-github"],
  ["メソッド", "オブジェクトが持つ命令(関数)。HTTP では GET や POST など、操作の種類。"],
  ["要素", "<p>…</p> のような、HTML の部品ひとつ。配列では、中に入っている値ひとつ。"],
  ["属性", "タグに付ける追加の情報。<a href=\"…\"> の href など。"],
  ["タグ", "<p> や </p> のように、HTML の部品の始まりと終わりを示す印。"],
  ["セレクタ", "CSS で「どの要素に効かせるか」を指定する書き方。"],
  ["プロパティ", "CSS では color などの設定項目。JavaScript ではオブジェクトが持つ値。"],
  ["疑似要素", "::before など、HTML に書かずに作る飾り用の部分。"],
  ["疑似クラス", ":hover など、要素の状態を表す書き方。"],
  ["詳細度", "同じ要素に複数の CSS が当たったとき、どれを優先するかを決める点数。"],
  ["カスケード", "複数の CSS の中から、決まった順番で1つを選ぶ仕組み。"],
  ["メディアクエリ", "画面の幅などの条件で CSS を切り替える書き方。", "sample.html?id=css-media-query-basics"],
  ["ビューポート|viewport", "ページが表示されている範囲。スマホなら画面の見えている部分。"],
  ["Flexbox", "要素を横や縦の1列に並べる CSS。", "sample.html?id=css-flexbox-center"],
  ["グリッド|CSS Grid", "行と列のマス目で要素を並べる CSS。", "sample.html?id=css-grid-gallery"],
  ["Baseline", "主要なブラウザで使えるようになった Web の機能に付く目印。"],
  ["関数", "処理をひとまとめにして、名前などで呼び出せるようにしたもの。"],
  ["変数", "値を入れておく、名前つきの箱。"],
  ["配列", "複数の値を順番に並べて、ひとつにまとめたもの。"],
  ["オブジェクト", "名前と値の組をまとめたもの。{ name: \"さくら\" } のように書く。"],
  ["引数", "関数に渡す値。"],
  ["戻り値|返り値", "関数が返す結果の値。"],
  ["イベント", "クリックや入力など、ページで起きたできごと。"],
  ["コールバック", "後で呼び出してもらうために渡しておく関数。"],
  ["非同期", "終わるのを待たずに、先の処理へ進むこと。"],
  ["Promise", "「後で結果が出る」処理を表す JavaScript のオブジェクト。", "sample.html?id=js-promise-combinators"],
  ["スコープ", "変数を使える範囲。"],
  ["クロージャ", "作られた場所の変数を、関数が覚えている仕組み。", "sample.html?id=js-closure"],
  ["null", "「値がない」ことを表す特別な値。"],
  ["undefined", "まだ値が入っていないことを表す特別な値。"],
  ["スクリーンリーダー", "画面の内容を声で読み上げるソフト。"],
  ["アクセシビリティ", "見え方や操作方法がちがっても、だれもが使えるようにすること。"],
  ["セマンティック", "見た目ではなく、意味に合ったタグを使うこと。", "sample.html?id=html-semantic"],
  ["フォーカス", "キー入力などの操作を受け取る状態。", "sample.html?id=css-focus-visible"],
  ["Shadow DOM", "外の CSS などの影響を受けにくい、要素の中の独立した DOM。", "sample.html?id=html-declarative-shadow-dom"],
  ["iframe", "ページの中に、別のページを埋め込む要素。", "sample.html?id=html-iframe-sandbox"],
  ["ポップオーバー", "ページの上に重ねて出す、小さな表示。", "sample.html?id=html-popover"],
  ["開発者ツール|DevTools", "ブラウザに付いている、ページの中身を調べる道具。F12 などで開く。"],
  ["ターミナル", "文字で命令を入力して、PC を操作する画面。"],
  ["コンソール", "JavaScript の実行結果やエラーが表示される、開発者ツールの画面。"],
  ["静的サイト", "用意したファイルを、そのまま配るサイト。"],
  ["Clipboard API", "ボタンを押して文字をコピーするなど、コピーと貼り付けの機能を使うための窓口。", "sample.html?id=js-clipboard-copy"],
  ["Service Worker", "ページの裏で動くプログラム。電波がなくてもページを開けるようにしたり、お知らせを受け取ったりできる。"],
  ["Canvas API|Canvas", "JavaScript で、線や図形などの絵を描く機能。", "sample.html?id=js-canvas-draw"],
  ["localhost", "自分が今使っているパソコン自身を指す名前。作っているサイトを試すときに使う。"],
  ["JavaScript|JS", "ページに動きを付けるプログラミング言語。", "guide.html?id=web-roles"],
  ["HTML", "見出しや文章など、ページの骨組みを書く言語。", "guide.html?id=web-roles"],
  ["CSS", "色や大きさ、並び方など、ページの見た目を決める言語。", "guide.html?id=web-roles"],
  ["UI", "ボタンやメニューなど、人が見たり操作したりする部分。"],
  ["MDN", "ブラウザを作る会社なども協力している、Web 技術の説明書サイト。"],
  ["レイアウト", "文字や画像の並べ方。"],
  ["フォールバック", "新しい機能が使えないときに、代わりに使うもの。"],
  ["モーダル", "閉じるまで後ろの画面を操作できない、上に重なる窓。", "sample.html?id=html-dialog-modal"],
  ["ダイアログ", "確認やお知らせのために、画面の上に出る小さな窓。", "sample.html?id=html-dialog-modal"],
  ["アコーディオン", "見出しを押すと、中身が開いたり閉じたりする表示。", "sample.html?id=html-details-accordion"],
  ["カルーセル", "写真などを横に送って見せる表示。", "sample.html?id=css-scroll-snap"],
  ["ツールチップ", "さわったときに出る、小さな補足説明。"],
  ["スライダー", "つまみを動かして値を選ぶ部品。", "sample.html?id=html-range-slider"],
  ["プログレスバー", "作業の進み具合を見せる棒。", "sample.html?id=html-progress-meter"],
  ["コンテナクエリ", "置かれた場所の幅によって、見た目を変える CSS。", "sample.html?id=css-container-query"],
  ["コンテナ", "ほかの部品を中に入れる、外側の箱。"],
  ["カスタムプロパティ", "CSS で、色や大きさに名前を付けて使い回す仕組み。", "sample.html?id=css-custom-properties"],
  ["デザイントークン", "色や余白などのデザインの値に、名前を付けたもの。"],
  ["デザインシステム", "色や部品の使い方をまとめた、デザインの決まりごと。"],
  ["コンポーネント", "ボタンやカードなど、使い回せる部品。"],
  ["ブレークポイント", "画面の幅によって、見た目を切り替える境目。"],
  ["ベンダープレフィックス", "特定のブラウザ向けに、CSS の名前の前に付ける目印。-webkit- など。"],
  ["レイアウトシフト", "読み込みの途中で、文字やボタンの位置が急にずれること。"],
  ["キーフレーム|@keyframes", "アニメーションの途中の姿を決める指定。", "sample.html?id=css-keyframes-animation"],
  ["グラデーション", "色が少しずつ変わる塗り方。"],
  ["コントラスト", "文字と背景の、明るさの差。"],
  ["ダークモード", "暗い背景に明るい文字を使う表示。", "sample.html?id=css-dark-mode"],
  ["タイポグラフィ", "文字を読みやすく、美しく見せる工夫。"],
  ["インライン", "文章の中に、文字と同じように並ぶこと。または、その場に直接書くこと。"],
  ["GPU", "画面の絵を速く描くための部品。"],
  ["メインスレッド", "ページの処理を順番にこなす、中心の流れ。"],
  ["メモリリーク", "使い終わった記憶の場所が片づかず、たまり続ける不具合。"],
  ["パフォーマンス", "動きや表示の速さ。"],
  ["ARIA", "読み上げソフトなどに、部品の役割や状態を伝えるための属性。", "sample.html?id=html-aria-live-region"],
  ["ランドマーク", "「ここがメニュー」など、ページの区画を示す目印。"],
  ["SEO", "検索で見つけてもらいやすくする工夫。"],
  ["SPA", "ページを丸ごと読み直さずに、画面を切り替えるサイト。"],
  ["MPA", "リンクを押すたびに、新しいページを読み込むサイト。"],
  ["CORS", "別のオリジンのデータを、ページの JavaScript が読んでよいかを、サーバーがヘッダーで伝え、ブラウザが守る仕組み。", "term.html?id=cors"],
  ["オリジン", "「https://example.com」のような、サイトの出どころ。プロトコル・名前・ポート番号の組。"],
  ["POST", "データを送って処理してもらう HTTP メソッド。"],
  ["GET", "ページやデータを取得する HTTP メソッド。"],
  ["HttpOnly", "Cookie を JavaScript から読めなくする設定。"],
  ["IndexedDB", "ブラウザの中に、たくさんのデータを保存できる場所。"],
  ["SVG", "拡大してもぼやけない、線や図形の情報でできた画像。"],
  ["ピクセル|px", "画面の大きさを表す、小さな点の単位。"],
  ["WebP", "写真などを小さな容量で保存できる画像の形式。"],
  ["AVIF", "WebP よりさらに小さくできることが多い、新しい画像の形式。"],
  ["IntersectionObserver", "要素が画面に入ったかどうかを見張る機能。", "sample.html?id=js-intersection-reveal"],
  ["ResizeObserver", "要素の大きさが変わったことを知らせる機能。", "sample.html?id=js-resize-observer"],
  ["MutationObserver", "DOM が変わったことを知らせる機能。", "sample.html?id=js-mutation-observer"],
  ["AbortController", "通信などを途中でやめるための機能。", "sample.html?id=js-abort-fetch"],
  ["イベントデリゲーション|イベント委任", "親の要素1つで、子どもたちのクリックなどをまとめて受け取る方法。", "sample.html?id=js-event-delegation"],
  ["リスナー", "クリックなどが起きたときに動く関数。"],
  ["コンストラクタ", "新しいオブジェクトを作るときに、最初に動く関数。"],
  ["イミュータブル", "元の値を書き換えないこと。"],
  ["NaN", "数の計算に失敗したことを表す値。「数ではない」という意味。"],
  ["ECMAScript", "JavaScript の、正式なルールの名前。"],
  ["キャメルケース", "backgroundColor のように、言葉の区切りを大文字にする書き方。"],
  ["ケバブケース", "background-color のように、言葉を - でつなぐ書き方。"],
  ["バリデーション", "入力された内容が正しいかを確かめること。", "sample.html?id=js-form-validation"],
  ["Sass", "CSS を書きやすくする道具。"],
  ["スクリプト", "命令を書いた、短いプログラム。"],
  ["ヘッダー", "ページの上の部分。通信では、中身といっしょに送る追加の情報。"],
  ["Node.js", "ブラウザの外でも JavaScript を動かせるソフト。"],
  ["インデックス", "データの場所を示す番号や索引。"],
  ["アルゴリズム", "問題を解くための手順。"],
  ["バージョン", "ソフトなどの、何番目の版かを表すもの。"],
  ["プレースホルダー", "SQL で、後から値を安全に入れるための場所。入力欄では、薄い文字の記入例。"],
  ["ステージング環境", "公開する前に、本番と似た状態で試す場所。", "term.html?id=deploy"],
  ["main", "Git では、中心になる branch の名前。HTML では、ページの主な内容を表すタグ。"],
  ["branch", "本流に影響を与えずに試せる、変更の枝分かれ。", "term.html?id=git-github"],
  ["SQL インジェクション", "入力欄などから SQL の命令を書き換え、データを盗んだり壊したりする攻撃。", "term.html?id=sql-injection"],
  ["IPv4", "昔から使われている IP アドレスの形。192.0.2.10 のように書く。"],
  ["IPv6", "数が足りなくなった IPv4 に代わる、新しい IP アドレスの形。"],
  ["innerHTML", "文字を HTML として読み込み、要素の中身にする命令。"],
  ["textContent", "要素の中の文字を読んだり、ただの文字として入れたりする命令。"],
  ["Mixed Content", "安全な HTTPS のページに、安全でない HTTP の部品が混ざること。"],
  ["リダイレクト", "開いたページから、別のページへ自動で移動させること。"],
  ["トランザクション", "全部成功するか、全部なかったことにするか、まとめて扱う処理。"],
  ["コンフリクト", "同じところが別々に変えられ、自動で合わせられない状態。"],
  ["CDN", "世界中に置いたコピーから、近い場所のものを配る仕組み。"],
  ["ライセンス", "ソフトなどを使ってよい条件の決まり。"],
  ["監視", "サイトが正しく動いているかを、自動で見張ること。"],
  ["SSH", "離れた場所にあるサーバーへ、暗号化した通信で安全に入り、操作するための仕組み。", "term.html?id=ssh"],
  ["シェルスクリプト", "コマンドを並べて、まとめて実行できるようにしたファイル。", "term.html?id=shell"],
  ["シェル", "文字で命令(コマンド)を打って PC を動かすとき、その命令を通訳してくれるプログラム。", "term.html?id=shell"],
  ["コマンド", "文字で打つ、PC への命令。", "term.html?id=shell"],
  ["Linux", "サーバーでよく使われる OS(PC を動かす土台のソフト)。", "term.html?id=linux-commands"],
  ["パーミッション", "ファイルごとに「誰が、読む・書く・実行できるか」を決める設定。chmod は、それを変える命令。", "term.html?id=file-permission"],
  ["CSRF", "ログイン中の人にわなのページを開かせて、本物のサイトで勝手に操作をさせる攻撃。", "term.html?id=csrf"],
  ["多要素認証", "パスワードとスマホなど、種類のちがう方法を重ねる本人確認。", "term.html?id=authentication"],
  ["環境変数", "プログラムの外から渡す設定の値。", "term.html?id=secrets"],
  ["API キー|APIキー", "API を使うための合言葉。人に見せない。", "term.html?id=secrets"],
  [".htaccess", "Apache(アパッチ。サイトを配るソフト)に、フォルダごとの動きを指示する設定ファイル。", "term.html?id=htaccess"],
  ["CNAME", "「この名前は、あちらの名前の別名」という DNS の登録。", "term.html?id=dns-records"],
  ["レンタルサーバー", "設定ずみのサーバーを借りるサービス。", "term.html?id=hosting"],
  ["VPS", "1台のサーバーを区切って、専用のように使えるサービス。", "term.html?id=hosting"],
  ["クラウド", "コンピューターや保管場所を自分で買わず、インターネット越しに必要な分だけ借りる仕組み。", "term.html?id=cloud"],
  ["AWS", "アマゾンのクラウドサービス。", "term.html?id=aws"],
  ["サーバーレス", "サーバーの世話をサービスに任せ、必要なときだけプログラムを動かす方法。", "term.html?id=serverless"],
  ["CMS", "HTML を書かなくても、管理画面から文章や写真を入れてサイトを更新できる仕組み。", "term.html?id=cms"],
  ["WordPress", "世界でいちばん多く使われている CMS。", "term.html?id=wordpress"],
  ["プラグイン", "ソフトに機能を足す部品。", "term.html?id=wordpress"],
  ["Webhook", "何かが起きたとき、別のサーバーへ自動で知らせる仕組み。", "term.html?id=payment"],
  ["Apache", "サイトを配るためのソフトの一つ。", "term.html?id=htaccess"],
  ["Nginx", "サイトを配るためのソフトの一つ。エンジンエックスと読む。"],
  ["PHP", "サーバーで動くプログラミング言語。WordPress に使われている。", "term.html?id=wordpress"],
  ["ログ", "いつ何が起きたかの記録。", "term.html?id=linux-commands"],
  ["OS", "Windows や macOS など、PC やスマホを動かす土台のソフト。"],
  ["robots.txt", "検索ロボットへの案内を書いたファイル。", "term.html?id=public-files"],
  ["pull request", "変更を取り込んでもらうための、GitHub でのお願い。", "term.html?id=git-github"],
  ["クライアント", "リクエストを送る側のプログラム。ブラウザやスマホアプリなど。"],
  ["カーネル", "OS の中心部分。プロセスやメモリ、機器を管理する。", "term.html?id=docker"],
  ["プロセス", "実行中のプログラム。", "term.html?id=docker"],
  ["仮想マシン|VM", "ソフトウェアで作った、独立したコンピューター。自分専用の OS を持つ。", "term.html?id=docker"],
  ["ハイパーバイザー", "仮想マシンを作って動かす仕組み。", "term.html?id=docker"],
  ["Docker", "アプリを、必要なライブラリなどと一緒にコンテナとして動かす道具。", "term.html?id=docker"],
  ["WSL 2", "Windows で Linux を動かす機能。軽量な仮想マシンの中で、本物の Linux カーネルが動く。", "term.html?id=docker"],
  ["ステージングエリア", "次のコミットに入れる変更を置いておく場所。", "term.html?id=git-github"],
  ["Web API", "HTTP を使い、ネットワーク越しに呼び出す API。ブラウザの機能を使う API を指すこともある。", "term.html?id=api"],
  ["SDK", "API を使うためのライブラリ・道具・説明書などをまとめた開発キット。", "term.html?id=api"],
  ["API レベル", "Android の OS のバージョンに対応する番号。使える API の世代を表す。", "term.html?id=api"],
  ["ネイティブプラグイン", "iOS や Android などの OS 専用に書いた部品。Unity などから呼び出して使う。", "term.html?id=api"],
  ["Unity", "ゲームや 3D アプリを作るための開発ソフト(ゲームエンジン)。"],
  ["Jetpack", "Google が提供する、Android アプリ開発用のライブラリ集。"],
  ["非推奨", "まだ使えることもあるが、今後はやめて別の方法に変えるよう勧められている状態。"],
  ["IME", "日本語などを変換して入力するためのソフト。"],
  ["同一オリジンポリシー", "ページの JavaScript は、同じオリジンのデータしか読めないという、ブラウザの基本のルール。", "term.html?id=cors"],
  ["プリフライトリクエスト|プリフライト", "本番の通信の前に、ブラウザが OPTIONS で「送ってよいか」をサーバーに確かめる通信。", "term.html?id=cors"],
  ["イージング関数|イージング", "動きの速さの変化(ゆっくり始まる・弾むなど)を決める関数。", "sample.html?id=css-linear-easing"],
  ["prefers-reduced-motion", "動きを減らす設定にしている人かどうかを調べる、CSS のメディア特性。"],
  ["View Transition API|ビュー遷移", "画面の切り替えに、アニメーションを付ける Web の機能。", "sample.html?id=js-view-transition"],
  ["at-rule", "@media や @keyframes のように、@ で始まる CSS の特別な命令。"],
  ["ゼロデイ", "直す更新が出る前に、悪用されたり公表されたりした脆弱性。", "topic.html?id=outlook-ntlm-zero-day-2026-11"],
  ["NTLM", "Windows で古くから使われている、ログインの方式のひとつ。", "topic.html?id=outlook-ntlm-zero-day-2026-11"],
  ["ハッシュ", "元のデータから、決まった計算で作る短い値。元に戻すのはとてもむずかしい。"],
  ["CVE", "公開された脆弱性につける、世界共通の番号(例: CVE-2026-124194)。"],
  ["CVSS", "脆弱性の深刻さを 0〜10 の点数で表す、共通の物差し。"],
  ["LTS", "Long Term Support の略。長い期間、安全のための修正が続く版。"],
  ["アルファ版", "新しい機能を早めに試してもらうための、作りかけの版。本番では使わない。"],
  ["V8", "Chrome や Node.js の中で、JavaScript を動かしているエンジン。"],
  ["フィッシング", "本物そっくりのメールやページでだまし、パスワードなどを盗む攻撃。"],
  ["URP", "Universal Render Pipeline。スマホから PC まで幅広く使われる、Unity の描画のしくみ。", "topic.html?id=unity-6-7-lts"],
  ["グローバルイルミネーション", "光が物に当たって跳ね返り、まわりを照らす様子を表す技術。", "topic.html?id=unity-6-7-lts"],
  ["ライトマップ", "光や影の計算結果を、前もって画像に焼き付けておいたもの。"],
  ["CoreCLR", "いまの .NET で、C# などのプログラムを動かす実行環境。Unity 7 で使われる予定。", "topic.html?id=unity-6-7-lts"],
  ["Page Visibility API", "ページが今、人に見えているか(ほかのタブの後ろにないか)を教えてくれるブラウザの機能。", "sample.html?id=js-page-visibility"],
  ["visibilitychange", "ページが見えるようになったり、見えなくなったりしたときに起きるイベント。", "sample.html?id=js-page-visibility"],
  ["sendBeacon", "ページを閉じるときでも届くように、少しのデータをサーバーへ送っておく機能。"],
  ["grep", "ファイルやコマンドの結果から、探したい文字を含む行だけを取り出すコマンド。", "term.html?id=grep"],
  ["正規表現", "「数字が3つ続く」のような、文字の並びの形を表す書き方。検索や入力チェックに使う。", "term.html?id=grep"],
  ["パイプ", "| の記号で、左のコマンドの結果を、右のコマンドに渡す仕組み。", "term.html?id=linux-commands"],
  ["標準入力|標準出力", "コマンドが文字を受け取る入り口と、結果を出す出口。ふつうはキーボードと画面につながっている。", "term.html?id=grep"],
  ["終了ステータス", "コマンドが終わったときに返す番号。ふつうは 0 が成功。", "term.html?id=grep"],
  ["マイグレーション", "データベースの表の形やデータを、決めた手順で書き換えること。"],
  ["コピーオンライト", "コピーした直後は元のデータを共有し、書き換えた部分だけを新しく保存するやり方。"],
  ["データマスキング|マスキング", "名前やメールアドレスなどを、見えない形に置きかえて見せる仕組み。"],
  ["AI エージェント", "人の代わりに、自分で考えて作業を進める AI のプログラム。"],
  ["Aurora", "AWS のデータベースのサービス。MySQL や PostgreSQL と同じように使える。", "topic.html?id=aurora-postgresql-database-branching"],
  ["PostgreSQL", "広く使われている、オープンソースのデータベース。"],
  ["IAM", "AWS で「だれが何をしてよいか」を決める仕組み。"],
  ["viewBox", "SVG の絵を描いた座標の範囲。これがあると、表示の大きさを変えても絵がつぶれない。", "sample.html?id=html-svg-icon-sprite"],
  ["currentColor", "「いまの文字の色(color)」を表す CSS の言葉。SVG の塗りや線に使うと、文字と同じ色になる。", "sample.html?id=html-svg-icon-sprite"],
  ["スプライト", "たくさんのアイコンなどを1つのファイルにまとめておき、必要なものだけを取り出して使うやり方。", "sample.html?id=html-svg-icon-sprite"],
  ["aria-hidden", "スクリーンリーダーなどに、その部分を読ませないようにする属性。飾りのアイコンに付ける。"],
  ["aria-label", "画面には文字が無い部品に、読み上げ用の名前を付ける属性。"],
  ["GitHub Actions", "GitHub で、push などをきっかけに、テストや公開などの作業を自動で動かすしくみ。", "term.html?id=github-actions"],
  ["ワークフロー", "GitHub Actions で、「いつ・何をするか」を書いた設定ファイル。", "term.html?id=github-actions"],
  ["ランナー", "GitHub Actions のジョブを、実際に動かすコンピューター。", "term.html?id=github-actions"],
  ["YAML", "字下げで階層を表す、設定ファイルの書き方。"],
  ["cron", "「毎日9時」のような、くり返しの時刻を5つの値で表す書き方。もとは決まった時刻に動かす Linux のしくみ。"],
  ["UTC", "世界の基準になる時刻。日本時間は UTC より9時間進んでいる。"],
  ["システムカラー", "ブラウザや OS の色を表す、CSS の決まった色の名前。Canvas や AccentColor など。", "topic.html?id=chrome-159-stable"],
  ["accent-color", "チェックボックスやラジオボタンなど、フォーム部品の色を決める CSS。", "sample.html?id=css-accent-color"],
  ["スクロールスナップ", "スクロールを止めたとき、決まった位置にぴたっと合わせる CSS の機能。", "sample.html?id=css-scroll-snap"],
  ["フィンガープリンティング", "ブラウザや端末の細かい特徴を集めて、使っている人を見分けようとすること。"],
  ["バッファオーバーフロー", "用意したメモリの入れ物より大きなデータを書きこみ、となりのメモリまで書きかえてしまう欠陥。"],
  ["WebGL", "ブラウザで 3D の絵を描くための、Web の機能。"],
  ["WebGPU", "ブラウザから GPU を使って、3D の絵や計算を速く行うための、新しい Web の機能。"],
  ["ANGLE", "WebGL の命令を、それぞれの OS のグラフィックスの命令に置きかえる、ブラウザの部品。", "topic.html?id=chrome-159-stable"],
  ["Dawn", "Chrome の中で WebGPU を動かす部品。", "topic.html?id=chrome-159-stable"],
  ["安定版", "テストを終えて、ふだん多くの人が使うための版。"],
  ["相対単位", "文字の大きさや画面の幅など、ほかのものを基準にする CSS の単位。em・rem・vw など。", "sample.html?id=css-length-units"],
  ["絶対単位", "ほかの何にも合わせない CSS の単位。画面ではほぼ px だけを使う。", "sample.html?id=css-length-units"],
  ["CSS ピクセル", "CSS の 1px。1インチの96分の1と決められていて、画面の点1つとは限らない。", "sample.html?id=css-length-units"],
  ["ルート要素", "HTML のいちばん外側の要素。ふつうは <html>。"],
  ["MonoBehaviour", "Unity で動きを書くスクリプトの、土台になるクラス。", "term.html?id=unity-monobehaviour-lifecycle"],
  ["イベント関数", "Unity で、決まった名前で書いておくと、Unity が決まったタイミングで呼んでくれる関数。Awake や Update など。", "term.html?id=unity-monobehaviour-lifecycle"],
  ["ゲームオブジェクト", "Unity のシーンに置く、キャラクターやカメラなどの「もの」。部品(コンポーネント)を取り付けて使う。", "term.html?id=unity-monobehaviour-lifecycle"],
  ["C#", "Unity などで使われるプログラミング言語。"],
  ["固定タイムステップ", "Unity の物理の計算を進める、決まった時間の間かく。", "term.html?id=unity-monobehaviour-lifecycle"],
  ["ソースマップ", "圧縮・変換されたコードと、人が書いた元のコードの場所を結びつけるファイル。", "topic.html?id=chrome-devtools-source-map-scopes"],
  ["ミニファイ", "空白を消したり名前を短くしたりして、コードのファイルを小さくすること。"],
  ["スタックトレース", "エラーが起きたところまでに、どの関数を通ってきたかの一覧。"],
  ["ECMA-426", "ソースマップの形を決めた標準。", "topic.html?id=chrome-devtools-source-map-scopes"],
  ["TC39", "JavaScript やソースマップの標準を話し合って決める、Ecma International のグループ。"],
  ["Promise.withResolvers|withResolvers", "Promise と、それを決着させる resolve・reject の関数を、まとめて作る JavaScript の機能。", "sample.html?id=js-promise-with-resolvers"],
  ["executor", "new Promise() に渡す関数。すぐに呼ばれて、resolve と reject を受け取る。", "sample.html?id=js-promise-with-resolvers"],
  ["ストリーム", "データを一度にではなく、少しずつ順番に受け取ったり送ったりする流れ。"],
  ["キュー", "先に入れたものから順に取り出す、順番待ちの列。"],
  ["ファジング", "わざと変なデータや予想外のデータを大量に入れて、プログラムがこわれないかを試す方法。", "topic.html?id=mozilla-firefox-ai-agent-bug-hunting"],
  ["パッチギャップ", "修正がコードに入ってから、多くの人の手元に届くまでの間。この間は、古い版を使う人が狙われやすい。", "topic.html?id=mozilla-firefox-ai-agent-bug-hunting"],
  ["パッチ", "プログラムの不具合を直すための、変更の差分。"],
  ["脅威モデル", "だれが、どこから、どのように攻めてくるかを整理して、守る優先順位を決めるための考え方や資料。"],
  ["リグレッション", "ある所を直したせいで、前は動いていた別の所がこわれること。デグレとも言う。"],
  ["メモリ安全性", "メモリ(作業用の記憶場所)を、決められた範囲の外まで読み書きするようなまちがいが起きにくいこと。"],
  ["Pwn2Own", "ブラウザや OS などの弱点を見つけて攻略する腕を競う、有名なセキュリティの大会。"],
  ["作業ツリー|working tree", "Git で、いま編集しているファイルが置かれている場所。", "term.html?id=git-stash"],
  ["git stash|スタッシュ", "まだコミットしていない変更を、一時的にしまっておく Git のコマンド。", "term.html?id=git-stash"],
  ["reflog", "Git で、ブランチなどの参照が、これまでどのコミットを指してきたかの記録。"],
  ["追跡していないファイル", "Git で、まだ一度も git add していない新しいファイル。Git は変更を記録していない。", "term.html?id=git-stash"],
  ["offset-path|モーションパス", "要素を、決めた道すじ(線や曲線)にそって動かすための CSS のしくみ。", "sample.html?id=css-offset-path"],
  ["offset-distance", "offset-path の道の上で、要素がどこにいるかを決める CSS のプロパティ。0% がはじめ、100% がおわり。", "sample.html?id=css-offset-path"],
  ["offset-rotate", "offset-path の道の上で、要素がどちらを向くかを決める CSS のプロパティ。初期値の auto は道の向きに合わせる。", "sample.html?id=css-offset-path"],
  ["ベジェ曲線", "はじめと終わりの点と、引っぱる向きを決める「制御点」で形を決める、なめらかな曲線。"],
  ["TypeScript", "JavaScript に「型」(値の種類)を書けるようにした言語。動かす前にまちがいを見つけやすい。", "topic.html?id=typescript-7-1-rc"],
  ["型チェック", "数字を入れる所に文字を入れた、のような値の種類の食いちがいを、プログラムを動かす前に調べること。"],
  ["コンパイラ", "人が書いたプログラムを調べて、コンピューターやブラウザが動かせる別の形に変換するプログラム。"],
  ["Go 言語|Go言語", "Google が作ったプログラミング言語。速く動き、同時にいくつもの作業をするプログラムを書きやすい。"],
  ["マルチスレッド", "1つのプログラムの中で、いくつもの作業の流れ(スレッド)を同時に進めること。"],
  ["リリース候補", "正式版の一歩手前の版。RC(Release Candidate)とも言う。大きな問題が見つからなければ、ほぼそのまま正式版になる。"],
  ["WebAssembly|Wasm", "ブラウザなどで速く動かせる、機械語に近い形式のプログラム。C や Rust などで書いたプログラムを変換して作る。"],
  ["tsconfig.json", "TypeScript の設定ファイル。どのファイルをチェックするか、どの JavaScript の版に変換するかなどを書く。"],
  ["コンテンツマッパー", "TypeScript 7.1 で入った差しこみ口。.vue などのファイルを、TypeScript が型チェックできる形に変換してもらう。", "topic.html?id=typescript-7-1-rc"],
  ["VS Code|Visual Studio Code", "Microsoft が作っている、無料のコードエディター。"],
  ["WebSocket", "ブラウザとサーバーが接続をつなぎっぱなしにして、どちらからでも好きなときにメッセージを送れる通信のしくみ。", "term.html?id=websocket"],
  ["ハンドシェイク", "通信を始める前に、おたがいに決まった手順であいさつをして、通信のしかたを確かめ合うこと。"],
  ["ポーリング", "新しい知らせが無いかを、決まった間かくで何度も問い合わせに行くこと。"],
  ["TCP", "インターネットで、データを順番どおり、欠けずに届けるための通信の約束ごと。"],
  ["SHA-1", "データから、決まった長さの「ハッシュ」を作る計算の方法の1つ。"],
  ["Base64", "画像などのデータを、英数字と一部の記号だけの文字にして表す方法。"],
  ["bfcache", "戻る・進むボタンで、前のページを一瞬で表示するために、ページをまるごと覚えておくブラウザのしくみ。"],
  ["バックプレッシャー", "受け取る側の処理が追いつかないときに、送る側にゆっくり送ってもらうしくみ。"],
  ["WebTransport", "WebSocket より細かい制御ができる、ブラウザとサーバーの新しい通信の API。対応しているブラウザはまだ少ない。"],
  ["wbr|<wbr>", "長い URL や英単語の中に「ここで折り返してもよい」場所を作る HTML の要素。折り返してもハイフンは出ない。", "sample.html?id=html-wbr-soft-hyphen"],
  ["ソフトハイフン|&shy;", "ふだんは見えず、そこで単語を折り返したときだけハイフン(-)が出る文字。", "sample.html?id=html-wbr-soft-hyphen"],
  ["overflow-wrap", "長い単語や URL が箱からはみ出しそうなとき、途中で折り返してよいかを決める CSS のプロパティ。"],
  ["Amazon S3|S3", "AWS の、ファイルを「オブジェクト」として預けて、名前で出し入れする保管庫のサービス。", "term.html?id=amazon-s3"],
  ["オブジェクトストレージ", "ファイルを、フォルダの木ではなく「名前(キー)を付けたオブジェクト」として預ける保管のしくみ。", "term.html?id=amazon-s3"],
  ["バケット", "Amazon S3 などで、オブジェクト(ファイル)を入れておく入れ物。", "term.html?id=amazon-s3"],
  ["プレフィックス", "名前の先頭の共通部分。S3 では、キーの先頭の photos/ のような部分が、フォルダのように見える。", "term.html?id=amazon-s3"],
  ["リージョン", "クラウドで、データやサーバーを置く地域。東京や米国西部(オレゴン)など。"],
  ["ストレージクラス", "Amazon S3 で、保管のしかたと料金の種類。よく使うデータ用、長く保管する用などがある。", "term.html?id=amazon-s3"],
  ["バケットポリシー", "S3 のバケットに付ける、だれに何をしてよいかを書いた決まり。"],
  ["Block Public Access", "S3 のバケットが外に公開されてしまうのを防ぐ、安全装置のような設定。初期設定で有効。", "term.html?id=amazon-s3"],
  ["バージョニング", "同じ名前のファイルを書きかえても、前の版を残しておくしくみ。"],
  ["BIG-IP", "F5 社の、会社のネットワークの入り口に置いて、通信を受け止めて振り分けたり守ったりする機械とソフトウェア。", "topic.html?id=f5-big-ip-apm-zero-day-2026-12"],
  ["VDI", "社内のサーバーの上で動くパソコンの画面を、手元の端末から使うしくみ(仮想デスクトップ)。"],
  ["SSRF", "サーバーをだまして、ふつうは外から届かない内側のネットワークへリクエストを送らせる攻撃。"],
  ["KEV", "アメリカの CISA が公開している、実際に悪用されたことが確かめられた脆弱性の一覧。", "topic.html?id=f5-big-ip-apm-zero-day-2026-12"],
  ["IoC", "攻撃を受けたことを見つけるための手がかり(あやしいファイルや通信先など)。"],
  ["データプレーン|コントロールプレーン", "データプレーンは利用者の通信を実際に流してさばく部分。コントロールプレーンは、管理する人が設定を変えるための部分。"],
  ["ロードバランサー", "届いた通信を、うしろにある複数のサーバーへ振り分ける機械やサービス。"],
  ["WAF", "Web サイトへの攻撃に見える通信を見分けて止めるしくみ。"],
  ["VPN", "インターネットの上に、社内などとつながる暗号化された専用の通り道を作るしくみ。"],
  ["シリアライズ|直列化", "データを、保存したり送ったりできる決まった形の文字(や並び)に直すこと。JSON にするのはその一例。", "sample.html?id=js-json-stringify-parse"],
  ["循環参照", "オブジェクトの中から、たどっていくと自分自身にもどってくるつながり。JSON にはできない。"],
  ["SyntaxError", "書き方が決まりに合っていないときに出るエラー。まちがった JSON を JSON.parse() したときにも出る。"],
  ["Set-Cookie", "サーバーがブラウザに Cookie を預けるときに、レスポンスに付けるヘッダー。", "term.html?id=cookie-security"],
  ["SameSite", "Cookie を、ほかのサイトから始まったリクエストにも付けるかを決める属性。Strict・Lax・None がある。", "term.html?id=cookie-security"],
  ["Secure 属性", "Cookie を HTTPS のリクエストでだけ送るようにする属性。", "term.html?id=cookie-security"],
  ["セッション Cookie", "有効期限を書かない Cookie。ブラウザがセッションの終わりと判断したときに消える。"],
  ["Cookie プレフィックス|__Host-", "Cookie の名前の先頭に付ける決まった文字。__Host- なら、Secure・Path=/ があり Domain がない Cookie だけが受け付けられる。", "term.html?id=cookie-security"],
  ["セッション固定", "攻撃者が用意したログインの ID を相手に使わせ、ログインしたあとにその ID で乗っ取る攻撃。"],
  ["クロスサイト", "ほかのサイトのページから始まった、という意味。ほかのサイトのフォームから送られたリクエストなど。"],
  ["Vite", "Web サイトを作るときの開発サーバーと、公開用のファイルを作る機能をもつ道具。", "topic.html?id=vite-8-4"],
  ["開発サーバー", "作っている途中のサイトを、自分のパソコンでブラウザから確かめるために動かすサーバー。"],
  ["動的インポート|import()", "必要になったときに、あとから JavaScript のファイルを読みこむしくみ。"],
  ["ブロックリスト|許可リスト", "ブロックリストは「だめなもの」を書き並べて止める方式。許可リストは「よいもの」だけを通す方式で、書き忘れても安全な側にたおれる。"],
  ["チャンク", "公開用に作られた JavaScript などの、分けられた1つ1つのかたまり。"],
  ["PID", "パソコンの中で動いているプログラム(プロセス)1つ1つに付く番号。"],
  ["DNS リバインディング", "ドメイン名の行き先をとちゅうで切りかえて、ブラウザに、手元の機械など別の相手へ話しかけさせる攻撃。"],
  ["カラーストップ", "グラデーションで使う、色と、その色を置く位置の組。", "sample.html?id=css-gradients-basic"],
  ["SLI", "サービスのよさを表す、実際に測った数字。成功したリクエストの割合など。", "term.html?id=sla-slo-sli"],
  ["SLO", "SLI をどこまで保つかという、自分たちで決めた目標。", "term.html?id=sla-slo-sli"],
  ["SLA", "お客さんとの約束(契約)。守れなかったときの返金などの決まりも入る。", "term.html?id=sla-slo-sli"],
  ["エラーバジェット", "100% から SLO を引いた、失敗してもよい量。「失敗の予算」。", "term.html?id=sla-slo-sli"],
  ["SRE", "Site Reliability Engineering。ソフトウェアを作る技術で、サービスを安定して動かしつづける仕事や考え方。"],
  ["稼働率|可用性", "サービスが使える状態だった割合。リクエストのうち成功した割合で測ることも多い。"],
  ["レイテンシ", "お願い(リクエスト)をしてから、返事がくるまでの時間。"],
  ["パーセンタイル", "小さい順に並べたとき、下から何%の位置にあたるかを表す数。99パーセンタイルが 900ms なら、99%が 900ms 以内。"],
  ["Godot", "無料で使える、オープンソースのゲームエンジン。", "topic.html?id=godot-4-8"],
  ["オープンソース", "プログラムのもとの文(ソースコード)が公開され、決まりの範囲でだれでも使ったり直したりできること。"],
  ["VRAM", "GPU が使う、画像などを置いておくためのメモリ。"],
  ["テクスチャ", "3D の形の表面にはる画像。", "topic.html?id=godot-4-8"],
  ["ミップマップ", "1枚のテクスチャから作っておく、半分、そのまた半分……と小さくした画像の組。遠くのものには小さい画像を使う。", "topic.html?id=godot-4-8"],
  ["テクスチャストリーミング", "見え方に合わせて、必要な細かさのミップマップだけを VRAM に出し入れするしくみ。", "topic.html?id=godot-4-8"],
  ["レンダラー", "3D の場面などを、画面に出す絵に計算して描く部分。"],
  ["GDScript", "Godot のためのプログラミング言語。"],
  ["OpenXR", "VR や AR の機器を、同じ書き方で使えるようにするための共通の決まり。"],
  ["closedby", "dialog を、ユーザーのどんな操作で閉じてよいかを決める属性。any・closerequest・none がある。", "sample.html?id=html-dialog-closedby"],
  ["light dismiss|ライトディスミス", "外側をクリックやタップしただけで閉じる動き。", "sample.html?id=html-dialog-closedby"],
  ["EC2", "AWS で、コンピューター(サーバー)を必要な分だけ借りるサービス。", "term.html?id=aws"],
  ["EBS", "AWS で、EC2 のサーバーにつないで使うディスクのサービス。", "topic.html?id=aws-ebs-multi-az-volumes"],
  ["アベイラビリティーゾーン|AZ", "リージョンの中で、電源やネットワークを分けて作られたデータセンターのまとまり。", "topic.html?id=aws-ebs-multi-az-volumes"],
  ["データセンター", "たくさんのサーバーを置いて動かすための建物。"],
  ["レプリケーション", "同じデータを、別の場所にも写して持っておくこと。"],
  ["フェイルオーバー", "こわれたり止まったりした側から、待っている側に役目を切りかえること。"],
  ["RPO", "障害のとき、どのくらい前の時点までのデータをなくしてもよいかの目標。0 なら、記録が終わったデータはなくさない。"],
  ["スナップショット", "ある時点のデータの写し。あとで、その時点の状態を作り直せる。"],
  ["IOPS", "ディスクが1秒間にこなせる読み書きの回数。"],
  ["クローラー", "ページを自動で見て回り、情報を集めるプログラム。", "term.html?id=robots-txt-noindex"],
  ["クロール", "クローラーが、ページを見て回って集めること。", "term.html?id=robots-txt-noindex"],
  ["noindex", "検索エンジンに「このページを検索結果にのせないで」と伝える指定。", "term.html?id=robots-txt-noindex"],
  ["X-Robots-Tag", "noindex などのお願いを、HTTP のヘッダーで伝える書き方。PDF や画像にも使える。", "term.html?id=robots-txt-noindex"],
  ["requestAnimationFrame", "次に画面を描きかえる前に、関数を1回呼んでもらう命令。", "sample.html?id=js-request-animation-frame"],
  ["cancelAnimationFrame", "requestAnimationFrame の予約を取り消す命令。", "sample.html?id=js-request-animation-frame"],
  ["リフレッシュレート", "画面が1秒間に描きかわる回数。60Hz なら60回。", "sample.html?id=js-request-animation-frame"],
  ["timestamp", "ある時点の時刻を表す値。requestAnimationFrame では、ミリ秒の数でわたされる。", "sample.html?id=js-request-animation-frame"],
  ["Temporal", "JavaScript の新しい日付と時刻の道具。日付だけ・時刻だけ・場所つきの時刻などを、別々の種類として扱う。", "topic.html?id=safari-27-3-temporal"],
  ["タイムゾーン", "同じ時刻を使う地域のまとまり。日本は Asia/Tokyo。"],
  ["夏時間", "夏の間だけ、時計を進める制度。アメリカの多くの地域などで使われている。"],
  ["ポリフィル", "新しい機能がないブラウザでも使えるように、同じ働きを補うプログラム。"],
  ["curl", "URL を指定して、サーバーとデータをやりとりするコマンド。", "term.html?id=curl"],
  ["Location ヘッダー", "リダイレクトのとき、移動先の URL を伝えるヘッダー。", "term.html?id=curl"],
  [":user-invalid|:user-valid", "使う人がさわったあとで、入力の条件に合わない(:user-valid は合う)欄を選ぶ、CSS の疑似クラス。", "sample.html?id=css-user-invalid"],
  [":invalid", "入力の条件に合わない欄を選ぶ、CSS の疑似クラス。まだ何も入れていない欄にも、すぐ当てはまる。", "sample.html?id=css-user-invalid"],
  ["制約検証", "required や type などで決めた条件に、入力が合っているかを、ブラウザが自動で確かめるしくみ。", "sample.html?id=css-user-invalid"],
  ["use-after-free|ユースアフターフリー", "もう返したはずのメモリを、まだ使ってしまう誤り。データがこわれたり、乗っ取りに使われたりする。"],
  ["サービス拒否|DoS", "サーバーを落としたり重くしたりして、サービスを使えなくする攻撃。"],
  ["リモートコード実行|RCE", "外から送ったデータだけで、相手のコンピューターに好きな命令を動かせてしまうこと。"],
  ["リバースプロキシ", "サーバーの手前で通信を受け取り、中のサーバーへ取り次ぐサーバー。nginx などがよく使われる。"],
  ["ミドルウェア", "OS とアプリの間や、届いたリクエストとアプリの処理の間に入って、共通の仕事を受け持つソフト。"],
  ["ヘッドレス CMS", "見た目を作らず、記事などの中身だけを API で配る CMS。", "term.html?id=headless-cms"],
  ["REST API", "URL ごとにデータを用意し、GET や POST などの決まった方法で読み書きする API の作り方。", "term.html?id=headless-cms"],
  ["GraphQL", "ほしい項目を、お願いの中で指定してデータを受け取れる API のしくみ。", "term.html?id=headless-cms"],
  ["tabindex", "Tab キーでフォーカスが止まるかどうかと、その順番を決める HTML の属性。0 と -1 だけを使うのが基本。", "sample.html?id=html-tabindex"],
  ["アクセシビリティツリー", "ブラウザがページから作り、スクリーンリーダーなどにわたす「部品の名前と役割の一覧」。"],
  ["focusin", "要素にフォーカスが入ったときに起きるイベント。focus とちがい、親の要素へ伝わる。"],
  ["UDP", "接続を作らずにデータをすぐ送る通信の約束ごと。届いたかは確かめない。", "term.html?id=tcp-udp"],
  ["ポート番号", "1台の機械の中で、どのアプリあての通信かを表す番号。HTTPS は 443 番がよく使われる。", "term.html?id=tcp-udp"],
  ["スリーウェイハンドシェイク", "TCP で、SYN・SYN+ACK・ACK の3つのやりとりをして接続を作る手順。", "term.html?id=tcp-udp"],
  ["ACK", "TCP で「ここまで受け取りました」と相手に知らせる合図。", "term.html?id=tcp-udp"],
  ["再送", "届いたことが確かめられなかったデータを、もう一度送ること。", "term.html?id=tcp-udp"],
  ["パケット", "ネットワークで運ぶために、小さく分けたデータのひとかたまり。"],
  ["QUIC", "UDP の上で、確かめや再送、暗号化を自分で行う通信の約束ごと。HTTP/3 で使われる。", "term.html?id=tcp-udp"],
  ["HTTP/3", "QUIC の上で動く、新しい版の HTTP。", "term.html?id=tcp-udp"],
  ["コンピューター操作|computer use", "AI が画面を見て、クリックや入力をしてパソコンを操作する機能。", "topic.html?id=openai-skydive-computer-use"],
  ["画面収録", "Mac で、アプリが画面の内容を見たり記録したりするための許可。"],
  ["OSWorld", "AI がパソコンの作業をどれだけこなせるかを測るテスト(ベンチマーク)。"],
  ["FormData", "フォームの中身を、name と値の組の一覧として取り出す JavaScript のしくみ。", "sample.html?id=js-formdata"],
  ["multipart/form-data", "文字やファイルを、区切りの印で分けてまとめて送る、フォームの送り方の形。", "sample.html?id=js-formdata"],
  ["URLSearchParams", "「name=値&…」の形の、URL の ? のあとの部分をあつかう JavaScript のしくみ。", "sample.html?id=js-url-searchparams"],
  ["Content-Security-Policy-Report-Only|Content-Security-Policy", "CSP のルールをブラウザに伝えるレスポンスヘッダー。Report-Only は止めずに報告だけする。", "term.html?id=csp"],
  ["nonce|ノンス", "返事のたびに作り直す、使い捨てのでたらめな値。CSP で「サイトが書いたスクリプト」の印に使う。", "term.html?id=csp"],
  ["strict CSP", "許可するサイトを並べるかわりに、nonce か hash でスクリプトを許す、厳しい CSP の書き方。", "term.html?id=csp"],
  ["クリックジャッキング", "見えない枠に別のページを重ね、知らないうちにボタンを押させる攻撃。", "term.html?id=csp"],
  ["HSTS", "「このサイトは必ず https で開いて」とブラウザに覚えてもらうしくみ。"],
  ["PWA|Progressive Web App", "インストールすると、ふつうのアプリのように自分のウィンドウで開ける Web サイト。", "topic.html?id=web-install-api-chrome-edge-158"],
  ["Web アプリマニフェスト", "Web アプリの名前・アイコン・最初に開く URL などを書いた JSON のファイル。", "topic.html?id=web-install-api-chrome-edge-158"],
  ["Web Install API", "ページのボタンや JavaScript から、Web アプリをインストールしてもらうしくみ。", "topic.html?id=web-install-api-chrome-edge-158"],
  ["ユーザーアクティベーション", "使う人がクリックやキー入力をした直後の状態。強い機能はこのときだけ使える。"],
  ["Chromium|クロミウム", "Chrome や Edge の土台になっている、オープンソースのブラウザ。"],
  ["@scope|スコープルート|スコープリミット|ドーナツスコープ", "CSS のルールが効く範囲を「この要素の中だけ」「ここから、ここまで」と区切る at ルール。", "sample.html?id=css-scope"],
  ["スコーピングプロキシミティ", "@scope のルールがぶつかったとき、スコープルートが近いほうを勝たせる決まり。", "sample.html?id=css-scope"],
  ["at ルール", "@media や @scope のように、@ で始まる、CSS への特別な指示。"],
  ["BEM", "「.card__title」のように、クラス名に部品の名前を入れて、CSS がぶつからないようにする名前の付け方。"],
  ["コミット", "Git で、ファイルの変更を1つの記録として残すこと。また、その記録。", "term.html?id=git-github"],
  ["git log", "Git のコミットの歴史を、新しい順に表示するコマンド。", "term.html?id=git-log-blame"],
  ["git blame", "ファイルの各行が、どのコミットで今の形になったかを表示する Git のコマンド。", "term.html?id=git-log-blame"],
  ["pickaxe", "git log -S のように、ある文字が増えたり消えたりしたコミットを探す、Git の調べ方。", "term.html?id=git-log-blame"],
  ["ハッシュ関数|ハッシュ値", "データから、決まった長さの値(ハッシュ値)を作る計算。中身が少しでもちがえば、まったくちがう値になる。"],
  ["SHA-256", "データから、256ビット(16進数で64文字)のハッシュ値を作る計算の方法。SHA-1 より強い。", "topic.html?id=github-sha256-repositories"],
  ["コリジョン", "ハッシュ関数で、ちがうデータなのに同じハッシュ値になってしまうこと。"],
  ["SHAttered", "2017年に発表された、SHA-1 の衝突を実際に作れることを示した研究。"],
  ["NIST", "アメリカの国立標準技術研究所。暗号などの標準を決めている機関。"],
  ["フォーク", "GitHub などで、ほかの人のリポジトリを、自分用にまるごと写したもの。"],
  ["パブリックプレビュー", "正式に公開する前に、だれでも試せるようにした段階。内容が変わることがある。"],
  ["フォージ", "GitHub や GitLab のような、Git のリポジトリを預かって共有するサービス。"],
  ["相互運用性", "ちがうしくみや製品どうしが、いっしょに使えること。"],
  ["ページャー", "長い出力を、1画面ずつ区切って見せる道具。q を押すと終わることが多い。"],
];

const glossaryWords = GLOSSARY.flatMap(([words, text, href]) => words.split("|").map((word) => ({ word, text, href }))).sort(
  (a, b) => b.word.length - a.word.length
);

// 長い言葉の一部(「サーバーサイド」の「サーバー」など)には反応しない
const glossaryPattern = new RegExp(
  glossaryWords
    .map(({ word }) => {
      const safe = word.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
      const edge = /^[\x20-\x7e]+$/.test(word) ? "[A-Za-z0-9_\\-]" : /^[ァ-ヶー]+$/.test(word) ? "[ァ-ヶー]" : "";
      return edge ? `(?<!${edge})${safe}(?!${edge})` : safe;
    })
    .join("|"),
  "g"
);

/** 文の中に出てくる、辞書にある言葉の一覧 */
function findWords(text) {
  return [...new Set(text.match(glossaryPattern) || [])].map((word) => glossaryWords.find((x) => x.word === word));
}

/** root の中の言葉に説明を付ける。同じ言葉は、root の中で最初の1回だけ */
function explainWords(root) {
  const here = location.pathname.split("/").pop() + location.search;
  const done = new Set();
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, (node) =>
    node.parentElement.closest("a, button, code, pre, h1, h2, h3, h4, figcaption, textarea, select, .badge")
      ? NodeFilter.FILTER_REJECT
      : NodeFilter.FILTER_ACCEPT
  );
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);

  nodes.forEach((node) => {
    const parts = document.createDocumentFragment();
    let from = 0;
    for (const match of node.data.matchAll(glossaryPattern)) {
      const item = glossaryWords.find((x) => x.word === match[0]);
      // 今見ているページで説明している言葉には付けない
      if (done.has(item.text) || item.href === here) continue;
      done.add(item.text);
      const button = document.createElement("button");
      button.type = "button";
      button.className = "word";
      button.textContent = match[0];
      button.setAttribute("aria-expanded", "false");
      parts.append(node.data.slice(from, match.index), button);
      from = match.index + match[0].length;
    }
    if (!from) return;
    parts.append(node.data.slice(from));
    node.replaceWith(parts);
  });
}

/** 自分で調べるときの検索ページ */
function searchUrl(word) {
  return "https://www.google.com/search?q=" + encodeURIComponent(`${word} とは Web`);
}

/** ページに出てきた専門用語の一覧 */
function wordList(root) {
  const here = location.pathname.split("/").pop() + location.search;
  const items = [...new Map(findWords(root.textContent).filter((x) => x.href !== here).map((x) => [x.text, x])).values()];
  if (!items.length) return "";
  return `
    <details class="detail-box word-list">
      <summary>${icon("glossary")}このページに出てきた専門用語(${items.length})</summary>
      <p>知らない言葉を知るのも、大切な学びじゃ。説明を読んでもわからなければ、自分で調べてみるとよいぞ。</p>
      <dl>${items.map((x) => `
        <div><dt>${escapeHtml(x.word)}</dt><dd>${escapeHtml(x.text)}<span>${x.href ? `<a href="${x.href}">くわしく見る</a>` : ""}<a href="${searchUrl(x.word)}" target="_blank" rel="noopener">自分で調べる</a></span></dd></div>`).join("")}
      </dl>
    </details>`;
}

/* 説明のふきだし(画面に1つだけ) */
{
  let bubble = null;
  let opener = null;

  const close = () => {
    bubble?.remove();
    opener?.setAttribute("aria-expanded", "false");
    bubble = opener = null;
  };

  const open = (button) => {
    const item = glossaryWords.find((x) => x.word === button.textContent);
    bubble = document.createElement("span");
    bubble.className = "word-bubble";
    bubble.setAttribute("role", "note");
    bubble.innerHTML = `<strong>${escapeHtml(item.word)}</strong><span>${escapeHtml(item.text)}</span>${
      item.href ? `<a href="${item.href}">くわしく見る →</a>` : ""
    }<a href="${searchUrl(item.word)}" target="_blank" rel="noopener">自分で調べる</a>`;
    button.after(bubble); // すぐ後ろに置くので、Tab キーでリンクへ進める
    button.setAttribute("aria-expanded", "true");
    opener = button;

    const word = button.getBoundingClientRect();
    const box = bubble.getBoundingClientRect();
    bubble.style.left = Math.max(12, Math.min(word.left, document.documentElement.clientWidth - box.width - 12)) + "px";
    bubble.style.top = (word.bottom + box.height + 12 > innerHeight ? word.top - box.height - 8 : word.bottom + 8) + "px";
  };

  document.addEventListener("click", (e) => {
    const button = e.target.closest(".word");
    const again = button && button === opener;
    if (!e.target.closest(".word-bubble")) close();
    if (button && !again) open(button);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || !opener) return;
    const button = opener;
    close();
    button.focus();
  });
  addEventListener("scroll", close, { passive: true });
}
