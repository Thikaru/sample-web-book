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
  {
    id: "outlook-ntlm-zero-day-2026-11",
    title: "Outlook のゼロデイ脆弱性 — ファイルを開くだけで「ログインの情報」が外へ漏れる",
    category: "セキュリティ",
    difficulty: 3,
    date: "2026-12-10",
    happened: "2026-11-10",
    summary:
      "2026年11月10日の Microsoft の月例の更新で、すでに攻撃に使われていた Outlook の脆弱性(CVE-2026-124194)が直されました。細工したファイルを開くと、警告なしに攻撃者のサーバーへつながり、Windows のログインに使う情報が漏れるおそれがありました。",
    lead:
      "Microsoft は月に一度、セキュリティの更新をまとめて出しています。2026年11月10日(アメリカの日付)の更新では、Outlook(Microsoft のメールソフト)の CVE-2026-124194 という脆弱性(ソフトの安全上の弱点)が、すでに攻撃に使われていた「ゼロデイ」として直されました。アメリカの CISA(サイバーセキュリティ・社会基盤安全保障庁)は同じ日に、実際に悪用された脆弱性の一覧(KEV カタログ)に加え、イギリスの NHS England も注意を呼びかけています。なお、この記事は Microsoft 自身のページではなく、公的機関の注意喚起と、複数の報道・セキュリティ企業の解説を読んで書いています。",
    sections: [
      [
        "なぜ起きたの?",
        "報道とセキュリティ企業の解説によると、原因は「危ない動きの前に、利用者へ警告しない」ことでした。Outlook には、メールやファイルが外部のサーバーから何かを読み込もうとするとき、警告を出すしくみがあります。今回の弱点では、細工したメッセージのファイルを開くと、その警告が出ないまま、攻撃者が用意したネットワーク上の場所へ接続してしまいました。",
        "このため、深刻度の分類は「なりすまし(Spoofing)」です。CVSS(脆弱性の深刻さを0〜10で表す共通の物差し)の値は、NHS England の注意喚起では 6.1、Qualys などの解説では 6.5 と、読んだ資料のあいだで食い違っていました。正確な値は Microsoft のセキュリティ更新プログラムガイドで確かめてください。",
      ],
      [
        "何ができてしまう?",
        "BleepingComputer の報道によると、接続先のサーバーに対して Windows が自動でログインの手続きを進めてしまい、その途中で NTLM(Windows で古くから使われているログインの方式)の NTLMv2 ハッシュという情報が攻撃者の手に渡るおそれがありました。",
        "攻撃者は、手に入れたハッシュから元のパスワードを、自分の手元のコンピューターで時間をかけて割り出そうとします(オフラインでの解析)。パスワードが分かれば、その人になりすまして会社のアカウントなどにログインされるおそれがあります。",
        "ただし、攻撃が成り立つには、相手がファイルを開くという操作が必要です。解説では、プレビューウィンドウ(メールの中身を一覧の横に表示する部分)は攻撃の入り口にならないとされています。",
      ],
      [
        "どんな技術で悪用されている?",
        "NTLM は、パスワードそのものを送らずに「パスワードを知っている」ことを示すための、チャレンジ・レスポンス方式のログイン手続きです。サーバーが出す問題(チャレンジ)に、パスワードから作った値で答えます(レスポンス)。この答えは、パスワードを推測する手がかりになってしまうことがあります。",
        "報道によると、Windows はネットワーク上の場所につなぐとき、NTLM で自動的にログインの手続きを進めることがあります。本来は利用者の手間を省くためのこのしくみが、接続先が「攻撃者のサーバー」だと、ログインの手がかりを渡してしまうことになります。今回の弱点は、その接続を警告なしに始めさせてしまうものでした。",
        "BleepingComputer は、同じように NTLM の情報が漏れる弱点が、悪意のある添付ファイルを使ったフィッシング(本物そっくりのメールなどでだます攻撃)に使われてきたと伝えています。",
      ],
      [
        "しくみをもう少しくわしく",
        "「ゼロデイ」とは、直す更新が出る前に、悪用されたり公表されたりした脆弱性のことです。直す側にとって準備の日数が「0日」という意味です。今回は、更新が出た時点ですでに悪用が報告されていました。",
        "11月の更新で直された脆弱性の数は、報道によって 1,235 件、1,094 件などと分かれています。BleepingComputer は、その月の初めに先に直された 108 件を数に入れていないと説明しており、数え方のちがいによるものです。どちらにしても、今回実際に悪用が報告されていたのは、この Outlook の1件でした。",
        "CISA は、アメリカの連邦政府機関に 11月24日までの対応を求めました。",
      ],
      [
        "私たち(作る人・使う人)にできること",
        "いちばん大事なのは、Office と Windows を最新の状態に更新することです。会社のパソコンなど、更新の時期を管理者が決めている場合は、修正がもう届いているかを確かめます。",
        "知らない相手から届いた、思いがけない添付ファイルは開かないようにします。会社であれば、そうした注意を社員に伝えることも勧められています。",
        "管理する人向けには、インターネットへ向かう SMB(ファイル共有の通信)や NTLM の通信を止める設定や、外部のサーバーへの NTLM の送信を制限する設定が、対策として挙げられています。",
        "長い目では、パスワードに頼るログインそのものを減らすことも大切です。パスキーなど、パスワードを使わないログインの方法が広がっています。",
      ],
    ],
    points: [
      "2026年11月10日の更新で、すでに悪用されていた Outlook の脆弱性 CVE-2026-124194 が直された",
      "細工したファイルを開くと、警告なしに攻撃者のサーバーへつながり、NTLM のログインの情報が漏れるおそれがあった",
      "漏れたハッシュからパスワードを割り出され、なりすましに使われる危険がある",
      "対策は、Office の更新・あやしい添付ファイルを開かない・外向きの SMB や NTLM の通信を制限すること",
    ],
    sources: [
      { title: "Microsoft Releases November 2026 Security Updates(NHS England Digital)", url: "https://digital.nhs.uk/cyber-alerts/2026/cc-4889", kind: "公式" },
      { title: "Microsoft November 2026 Patch Tuesday fixes 1,235 flaws, Outlook zero-day(BleepingComputer)", url: "https://www.bleepingcomputer.com/news/microsoft/microsoft-november-2026-patch-tuesday-fixes-1-235-flaws-outlook-zero-day/", kind: "報道" },
      { title: "Microsoft Patch Tuesday, November 2026 Security Update Review(Qualys)", url: "https://blog.qualys.com/vulnerabilities-threat-research/2026/11/10/microsoft-patch-tuesday-november-2026-security-update-review", kind: "解説" },
      { title: "Outlook zero-day CVE-2026-124194(SecurityOnline)", url: "https://securityonline.info/outlook-zero-day-cve-2026-124194/", kind: "報道" },
    ],
    checked: "2026-12-10",
    terms: ["authentication", "secrets"],
  },
  {
    id: "nodejs-27-alpha-yearly-release",
    title: "Node.js 27 が初の「アルファ版」で登場 — 新しい版は年1回、すべて LTS に",
    category: "Web言語",
    difficulty: 2,
    date: "2026-12-10",
    happened: "2026-10-29",
    summary:
      "Node.js が、新しい大きな版(メジャーバージョン)を年2回から年1回に減らし、すべての版を長期サポート(LTS)にする新しい決まりに移りました。その最初の版である Node.js 27 のアルファ版が、2026年10月29日に公開されました。",
    lead:
      "Node.js(ブラウザの外、たとえばサーバーで JavaScript を動かすためのソフト)は、2026年3月に発表していたリリースの決まりの変更を、いよいよ始めました。10月28日に Node.js 26 が LTS(長い期間、安全のための修正が続く版)になり、翌日の10月29日には、新しい決まりで最初の版となる Node.js 27 のアルファ版(試すための、作りかけの版)が公開されました。正式な 27.0.0 は 2027年4月の予定です。",
    sections: [
      [
        "なぜ決まりを変えたの?",
        "これまでの Node.js は、4月と10月の年2回、新しいメジャーバージョンを出していました。偶数の版(24、26 など)だけが LTS になり、奇数の版(25 など)は短い期間で終わっていました。",
        "Node.js の公式の発表では、変える理由として次のことを挙げています。この決まりは10年前に作られたものであること。奇数の版はほとんど使われず、多くの人や会社は LTS になるのを待っていること。偶数と奇数のちがいが、初めての人には分かりにくいこと。そして、4〜5本の版に同時に安全のための修正を届けるのが、ボランティア中心のチームにとって大変になっていたことです。",
      ],
      [
        "何が変わる?",
        "Node.js 27 からは、メジャーバージョンを年1回(4月)だけ出し、その年の10月に LTS にします。偶数・奇数のちがいはなくなり、すべての版が LTS になります。",
        "版の番号は、正式に出る年に合わせます。27.0.0 は 2027年、28.0.0 は 2028年です。",
        "公式の発表の予定表では、LTS の期間は 30か月、最初に出てから使えなくなる(サポート終了)までは 36か月です。Node.js 27 は 2030年4月まで、Node.js 26 は 2029年4月までの予定です。発表では、この予定はまだ変わることがあるとされています。",
        "「いつも LTS の版だけを使っている人にとっては、番号の付け方以外はほとんど変わらない」というのが、発表のまとめです。",
      ],
      [
        "どんな技術が使われている?(アルファ版とは)",
        "これまで奇数の版が担っていた「新しい変更を早めに試してもらう」役目を、新しく作ったアルファ版が受け持ちます。アルファ版は、10月から翌年3月までの約6か月間に出されます。",
        "アルファ版は、署名やテストを通した正式な配布物ですが、互換性を壊す変更(semver-major。今までのコードが動かなくなるかもしれない変更)も入ることがあり、版ごとに API が変わることもあります。本番のサービスで使うものではありません。",
        "毎晩自動で作られる Nightly(ナイトリー)版とはちがい、ちゃんと確かめてから出されます。公式の発表では、ライブラリを作る人に、アルファ版をできるだけ早く CI(コードを変えるたびに自動でテストするしくみ)に入れてほしいと呼びかけています。",
      ],
      [
        "しくみをもう少しくわしく(27 のアルファ版で変わること)",
        "Node.js 27 のアルファ版には、JavaScript を動かすエンジンの V8 の新しい版(15.6)が入りました。Node.js 26 の V8 は 14.6 です。",
        "新しい V8 では、たくさんの数を誤差少なく足す Math.sumPrecise() などが、初めから使えるようになりました。いっぽう、structuredClone()(値をまるごと複製する関数)や postMessage() でやりとりするデータの形式が変わり、古い Node.js では読めなくなる点も書かれています。",
        "ほかにも、メモリの使い方の初期値の変更、OpenSSL 3 以降が必須になること、Intel の Mac への対応が「実験的」に下がることなど、互換性を壊す変更がたくさん入っています。正式版までのあいだに、変わる可能性もあります。",
      ],
      [
        "私たち(作る人・使う人)にできること",
        "ふつうにサーバーやツールを動かすなら、これまでどおり LTS の版(今は Node.js 26 や 24 など)を使えば大丈夫です。",
        "公式の発表どおり、ライブラリやツールを作っている人は、CI でアルファ版もテストしておくと、2027年4月の正式版で困らずにすみます。",
        "Node.js の版を選ぶときは、公式サイトのリリースの一覧で、LTS の印と、サポートが終わる日を確かめましょう。",
      ],
    ],
    points: [
      "Node.js 27 から、メジャーバージョンは年1回(4月)になり、すべての版が LTS になる",
      "奇数の版の代わりに、約6か月の「アルファ版」で新しい変更を早めに試す。本番では使わない",
      "Node.js 27 のアルファ版は 2026年10月29日に公開。正式な 27.0.0 は 2027年4月の予定",
      "Node.js 26 は 2026年10月28日に LTS(コードネーム Lithium)になった",
    ],
    sources: [
      { title: "Evolving the Node.js Release Schedule(Node.js)", url: "https://nodejs.org/blog/announcements/evolving-the-nodejs-release-schedule", kind: "公式" },
      { title: "Node.js 27.0.0-alpha.0.0.0 (Alpha)(Node.js)", url: "https://nodejs.org/ja/blog/release/v27.0.0-alpha.0.0.0", kind: "公式" },
      { title: "Node.js Blog: Releases(Node.js)", url: "https://nodejs.org/blog/release", kind: "公式" },
      { title: "Node.js 26.13.0リリース、コードネーム「Lithium」として長期サポート(LTS)に移行(gihyo.jp)", url: "https://gihyo.jp/article/2026/10/node-js-26-13-0-lts", kind: "報道" },
    ],
    checked: "2026-12-10",
    terms: ["package-manager", "framework-library"],
    samples: ["js-structured-clone"],
  },
  {
    id: "unity-6-7-lts",
    title: "Unity 6.7 LTS が登場 — 焼かずに光が回り込む「Surface Cache GI」と、Unity 7 への橋わたし",
    category: "Unity・ゲーム",
    difficulty: 2,
    date: "2026-12-10",
    happened: "2026-12-04",
    summary:
      "Unity 6 の最後の版となる Unity 6.7 LTS が公開されました。光の照り返しを、前もって計算(ベイク)しなくても動きの中で表せる Surface Cache GI などが入り、2027年はじめ予定の Unity 7 へ移るための準備の版でもあります。",
    lead:
      "ゲームエンジンの Unity は、2026年12月4日に公式フォーラムで「Unity 6.7 LTS is now available」と告知しました(報道では12月10日の公開とするものもあります)。LTS(長期サポート版)は、ゲームを出したあとも長く使い続けるための、安定した版です。報道によると、Unity 6.7 は Unity 6 の最後の版で、2年間のサポートが付きます。目玉は、URP(Universal Render Pipeline。スマホから PC まで幅広く使われる、Unity の描画のしくみ)で、光の照り返しをその場で計算する Surface Cache GI です。",
    sections: [
      [
        "なぜ出たの?",
        "Unity は 2026年7月の Unite Seoul で、次の大きな版の Unity 7 を発表しました。公式ブログでは、Unity 7 は「Unity 6 の続き」で、大きな作り直しや新しい言語の学び直しはいらないと説明しています。",
        "それでも、Unity 7 では C# のプログラムを動かす土台が CoreCLR(Microsoft の最新の .NET で使われている実行環境)に変わります。そこで、Unity 6 の最後の LTS である 6.7 に、Unity 7 へ移る前の確認に使える道具や、先に試せる新しい機能を入れました。公式の告知でも、6.7 は「Unity 7 に一歩近づく」版だと書かれています。",
      ],
      [
        "何ができるようになる?",
        "いちばんの目玉は Surface Cache GI です。GI(グローバルイルミネーション)は、光が壁や床に当たって跳ね返り、まわりを明るくする様子を表す技術です。赤い壁の近くが、ほんのり赤く照らされるような表現です。",
        "これまで、こうした照り返しをきれいに出すには、ライトマップ(照り返しの結果を、前もって画像に焼き付けておくもの)を「ベイク」する作業が必要でした。ベイクには時間がかかり、時間で変わる昼と夜や、壊れる建物など、あとから変わる場面には向きませんでした。",
        "Surface Cache GI は、ベイクなしで、ゲームの動きの中で照り返しを計算します。公式の告知では、URP で光を完全に動かせるようにするための「最初の一歩」と位置づけられています。",
        "ほかにも、URP に画面の映り込み(Screen Space Reflections)や、物の隙間を自然に暗くする GTAO が加わりました。DLSS や FSR、MetalFX など、低い解像度で描いてきれいに拡大する技術を、ひとつの共通の窓口で選べるようにもなっています。",
      ],
      [
        "どんな技術が使われている?",
        "Surface Cache GI の計算のくわしい中身は、読んだ資料では説明されていませんでした。公式の告知で分かるのは、URP 向けの機能で、ベイクや複雑な準備なしに、間接光(一度跳ね返ってから届く光)の明るさをリアルタイムに出せるということです。",
        "もうひとつの大きな技術が CoreCLR です。6.7 では、PC 向けの実行ファイルや iOS 向けに、実験的な機能として CoreCLR を試せるようになりました。公式の告知では、これを「Unity 7 の土台を早めに見られるもの」と書いています。Unite Seoul の公式ブログでは、CoreCLR によって新しい .NET や C# が使えるようになり、より速いコードを書けると説明しています。",
      ],
      [
        "しくみをもう少しくわしく(Unity 7 への準備)",
        "報道によると、6.7 では Project Auditor(プロジェクトの問題を調べる道具)に新しい画面が加わり、Mono(これまでの Unity で C# を動かしてきた実行環境)に特有の動きに頼ったコードを見つけて、CoreCLR へ移るための助言を出してくれます。",
        "同じ Project Auditor は、古い描画のしくみである Built-in Render Pipeline から URP へ移るときの確認にも使えます。光の弱まり方を Built-in と同じにする Light Falloff Mode の設定も入りました。",
        "仕事の進め方の面では、プレイモードに入るのを速くする設定が新しいプロジェクトの初期値になり、ビルドやテストを命令で動かせる Unity CLI(文字で命令を入力して操作する道具)も加わりました。",
      ],
      [
        "私たち(作る人)にできること",
        "これから新しくゲームを作り始めるなら、長く使える 6.7 LTS は有力な候補です。公式の告知では、移る前にアップグレードガイドを読み、Project Auditor で問題を洗い出すことを勧めています。",
        "フォーラムでは、6.3 から移したときに問題が出たという利用者の声もあります。いま動いているゲームを移すときは、必ずバックアップや Git で元に戻せるようにしてから試しましょう。",
        "Unity 7 で CoreCLR に変わることを見すえて、Project Auditor で Mono に頼った書き方が無いかを、早めに確かめておくと安心です。",
      ],
    ],
    points: [
      "Unity 6.7 LTS は Unity 6 の最後の版。報道によると2年間のサポートがある",
      "Surface Cache GI で、ベイクなしに光の照り返しを URP で表せるようになった",
      "Unity 7(2027年はじめ予定)では、C# を動かす土台が CoreCLR に変わる。6.7 で実験的に試せる",
      "移る前に、アップグレードガイドと Project Auditor で問題を確かめる",
    ],
    sources: [
      { title: "Unity 6.7 LTS is now available(Unity Discussions)", url: "https://discussions.unity.com/t/unity-6-7-lts-is-now-available/1743329", kind: "公式" },
      { title: "Unite Seoul 2026 Keynote Recap: Announcing Unity 7(Unity Blog)", url: "https://unity.com/blog/unite-seoul-keynote-2026-recap", kind: "公式" },
      { title: "Unity 6.7 LTS is Out Now With Real-Time Bounce Lighting Without Baking(80 Level)", url: "https://80.lv/articles/unity-6-7-lts-is-out-now-with-real-time-bounce-lighting-without-baking", kind: "報道" },
      { title: "Unity Releases Unity 6.7 LTS with Two Years of Support(Inven Global)", url: "https://www.invenglobal.com/articles/29783/unity-releases-unity-67-lts-with-two-years-of-support", kind: "報道" },
    ],
    checked: "2026-12-10",
  },
  {
    id: "aurora-postgresql-database-branching",
    title: "Amazon Aurora にデータベースの「ブランチ」機能 — 本番のデータで、安全に試せる使い捨てのコピー",
    category: "クラウド・運用",
    difficulty: 2,
    date: "2026-12-11",
    happened: "2026-12-02",
    summary:
      "AWS が、Amazon Aurora PostgreSQL のデータベースから、本番と同じデータを持つ「ブランチ(枝分かれしたコピー)」をすぐ作れる機能をプレビューで公開しました。人や AI エージェントが、本番をこわさずに変更を試せます。",
    lead:
      "2026年12月2日、AWS(Amazon のクラウドサービス)は、Amazon Aurora PostgreSQL(AWS が運用を引き受けてくれるデータベースのサービス)で使える「database branching(データベースのブランチ)」をプレビュー(正式公開の前のお試し版)として発表しました。発表はラスベガスで開かれた AWS の大きなイベント re:Invent 2026 の週に行われています。ブランチは、本番のデータベースから枝分かれした、読み書きできるコピーです。中で何をしても、本番やほかのブランチには影響しません。使えるのは Aurora PostgreSQL 17 以上で、プレビューの地域は、米国東部(オハイオ)・ヨーロッパ(フランクフルト)・アジアパシフィック(ムンバイ)です。",
    sections: [
      [
        "なぜ、こんな機能が作られたの?",
        "Web サービスのプログラムを直すとき、データベースの形を変える作業がよくあります。たとえば「注文の表に、配達日の列を足す」ような変更です。この作業をマイグレーション(データベースの形やデータを、決めた手順で書き換えること)と呼びます。マイグレーションは、本番と同じくらいのデータで試さないと、思わぬところで失敗することがあります。",
        "これまでは、ステージング環境(本番に似せた、確認用の環境)を1つ用意して、みんなで順番に使うことが多くありました。でも、1つの環境をみんなで使うと、だれかの試しが、ほかの人の試しをじゃまします。",
        "AWS のブログは、AI エージェント(人の代わりに、自分で考えて作業を進める AI のプログラム)が、人と同じようにデータベースを作ったり、表の形を次々に変えたりするようになり、これまでのデータベースの使い方では追いつかなくなっている、と説明しています。AWS のエンジニアによる解説記事でも、コードを変える速さに、テストが追いついていないことが理由に挙げられています。",
      ],
      [
        "何ができるようになる?",
        "人ごと、AI エージェントごと、pull request(変更を取り込んでもらうための依頼)ごとに、自分専用のブランチを作れます。それぞれのブランチで、同時にマイグレーションを試せます。",
        "AWS のエンジニアによる解説記事では、pull request が開かれたらブランチを作り、閉じたら消す、という流れを GitHub Actions などで自動にする使い方が紹介されています。",
        "ブランチには有効期限があり、期限が来ると Aurora が自動で消します。記事では、期限は最大90日で、なくすことはできないとされています。「使ったら捨てる」ための機能だからです。消し忘れたコピーに、ずっとお金がかかり続けることを防げます。",
        "ただし、ブランチで試した変更を、本番に「合体(マージ)」させることはできません。本番への反映は、これまでどおり、レビューを受けてから、決まった手順で行います。",
      ],
      [
        "どんな技術が使われている?",
        "中心にあるのは、コピーオンライト(コピーした直後は元のデータを共有しておき、書き換えた部分だけを新しく保存するやり方)です。100GB のデータベースのブランチを作っても、すぐに100GB を複製するわけではありません。そのため、作るのが速く、保存の量も少なくてすみます。",
        "それぞれのブランチは、自分専用のサーバーレス(サーバーの世話をサービスに任せ、使った分だけ動く方式)の計算の力と、自分専用の接続先を持ちます。だれも使っていないときは、計算の力が0まで下がります。",
        "ブランチは、元のデータベースの暗号化の設定、IAM(AWS で「だれが何をしてよいか」を決める仕組み)による権限、データベースのユーザーと役割、データマスキング(名前やメールアドレスなどを、見えない形に置きかえて見せる仕組み)の設定を引きつぎます。",
        "料金について、AWS の発表では、ブランチの機能そのものに追加の料金はなく、ブランチが使った計算の力と、ブランチの中で変わったデータの分だけを、いまの Aurora のサーバーレスの料金で払う、とされています。",
      ],
      [
        "しくみをもう少しくわしく",
        "データベースは、データを「ページ」と呼ばれる小さなかたまりに分けて保存しています。ブランチを作った直後、ブランチは元のデータベースと同じページを指しているだけです。ブランチの中で行を足したり書き換えたりすると、そのページだけが、ブランチ用に新しく書かれます。元のデータベースのページは、そのまま残ります。だから、両方がおたがいに影響しないのです。",
        "Classmethod の技術ブログ(DevelopersIO)で試した例では、10万行の表を持つデータベースからブランチを作り、ブランチに1行足すと、ブランチは100001行、元は100000行のままでした。ブランチからさらに子のブランチを作り、そこで全部の行を書き換えても、親のブランチは変わりませんでした。この記事では、CLI(文字で命令する道具)から作ったブランチが、およそ100秒で使えるようになり、だれもつながないと5分ほどで計算の力が0になったと報告されています。",
        "同じ記事によると、プレビューでは1つのデータベースあたり50個までブランチを作れ、子のブランチは1段まで、作ったあとに設定は変えられません。また、ブランチは1台だけで動き、自動バックアップも、SLA(サービスの品質の約束)の対象にもなりません。",
        "Aurora には以前から、クローン(コピーオンライトで作る、ずっと使える別のデータベース)や、Blue/Green デプロイ(本番のコピーを用意して、準備ができたら切り替える方法)もあります。AWS のエンジニアによる解説記事では、ブランチは「たくさんの短いテスト」向け、クローンは開発や性能のテスト向け、Blue/Green は本番の切り替え向け、と使い分けが説明されています。",
      ],
      [
        "私たち(作る人・使う人)にできること",
        "作る人は、まず「本番のデータで試す」ことの大切さを覚えておきましょう。データが少ない手元の環境では動いたのに、本番の大きなデータでは時間がかかりすぎる、ということはよくあります。",
        "本番のデータには、お客さんの名前や住所などが入っています。AWS のエンジニアによる解説記事は、ブランチは自分で個人情報を隠してくれるわけではないので、先に本番でマスキングを設定し、AI エージェントには管理者ではないユーザーを渡すよう勧めています。AI に本番のコピーを触らせるときは、「何を見せてよいか」を先に決めることが大切です。",
        "ブランチは1台だけで動き、性能も本番とちがうことがあるので、重さを測るテスト(負荷テスト)には向かない、と記事では注意されています。",
        "いまはプレビューなので、使える地域と版が限られ、内容が変わることもあります。仕事で使う前に、AWS の公式の資料で最新の状態を確かめましょう。",
      ],
    ],
    points: [
      "2026年12月2日、Aurora PostgreSQL(17 以上)で、データベースのブランチがプレビューとして使えるようになった",
      "ブランチは本番と同じデータを持つ、読み書きできるコピー。中で何をしても本番には影響しない",
      "コピーオンライトなので、変わった部分だけを保存する。作るのが速く、料金は使った計算の力と変わったデータの分だけ",
      "有効期限が来ると自動で消える。本番へのマージはできないので、本番への反映はこれまでの手順で行う",
      "個人情報は自動では隠れない。AI エージェントに使わせるときは、マスキングと権限をしぼることが大切",
    ],
    sources: [
      { title: "Announcing database branching for Amazon Aurora PostgreSQL (Preview)(AWS What's New)", url: "https://aws.amazon.com/about-aws/whats-new/2026/12/aurora-postgresql-branching-preview/", kind: "公式" },
      { title: "AWS helps agents do more with your data(AWS News Blog)", url: "https://aws.amazon.com/blogs/aws/aws-helps-agents-do-more-with-your-data/", kind: "公式" },
      { title: "Introducing database branching for Amazon Aurora PostgreSQL(AWS Builder Center)", url: "https://builder.aws.com/content/3MISi36HkFzQjTRWcLL8kPvDAOf/introducing-database-branching-for-amazon-aurora-postgresql", kind: "解説" },
      { title: "I Tried Out Database Branching for Amazon Aurora PostgreSQL (Preview)(DevelopersIO)", url: "https://dev.classmethod.jp/en/articles/aurora-postgresql-database-branching-preview/", kind: "解説" },
      { title: "AWS re:Invent 2026: AI Agents, Infrastructure and Databases among the Highlights(InfoQ)", url: "https://www.infoq.com/news/2026/12/aws-reinvent-2026-highlights/", kind: "報道" },
    ],
    checked: "2026-12-11",
    terms: ["database", "aws", "serverless", "git-commands"],
  },
  {
    id: "chrome-159-stable",
    title: "Chrome 159 が公開 — 273件のセキュリティ修正と、accent-color に色がそろう AccentColor",
    category: "Web・ブラウザ",
    difficulty: 2,
    date: "2026-12-12",
    happened: "2026-12-08",
    summary:
      "2026年12月8日、Chrome 159 が安定版になりました。273件のセキュリティの修正に加え、CSS の AccentColor が accent-color の色に合わせて変わるなど、Web を作る人に関係する変更が入っています。",
    lead:
      "2026年12月8日(米国時間)、Google は Chrome 159 を Windows・Mac・Linux の安定版(ふだん多くの人が使う、テストを終えた版)として公開しました。Chrome Releases ブログによると、版の番号は Linux が 159.0.8154.58、Windows と Mac が 159.0.8154.58 / .59 で、数日から数週間かけて順番に配られます。この版には 273件のセキュリティの修正が入っていて、そのうちいくつかは、いちばん深刻な「Critical」と評価されています。Chrome 159 は、2026年11月12日からベータ版(公開前の試験版)として試されていました。",
    sections: [
      [
        "なぜ、こんなにたくさん直すの?",
        "ブラウザの新しい版には、新しい機能だけでなく、見つかった弱点(脆弱性。悪い人に悪用されるおそれのある、プログラムの欠陥)の修正もまとめて入ります。",
        "ブラウザは、世界中のだれが作ったかわからないページを毎日開くプログラムです。そのため、とくにねらわれやすく、Google や外部の研究者が、いつも弱点を探しては直しています。",
        "Chrome Releases ブログでは、修正の細かい内容は、多くの人が新しい版に更新するまで公開しないことがある、と書かれています。直す前に、悪い人に弱点の場所を知られないためです。",
      ],
      [
        "何が変わった?(Web を作る人向け)",
        "Chrome Platform Status のリリースノートには、Web を作る人に関係する変更がいくつも載っています。ここでは、わかりやすいものを紹介します。",
        "1つ目は、CSS の AccentColor と AccentColorText です。これはシステムカラー(ブラウザや OS の色を表す、CSS の決まった色の名前)の一種で、MDN では、AccentColor は「目立たせた部品の背景」、AccentColorText は「その上の文字」の色と説明されています。Chrome 159 からは、この2つが、その要素に効いている accent-color(チェックボックスなどフォーム部品の色を決める CSS)の色を表すようになりました。リリースノートでは、自分で作った部品の色を、フォーム部品とそろえやすくなる、と説明されています。",
        "2つ目は、スクロールスナップ(スクロールを止めたとき、決まった位置にぴたっと合わせる CSS の機能)です。横にだけスクロールする箱の中でも、縦のスナップは、縦にスクロールできる外側の箱に任せられるようになりました。",
        "3つ目は、別のサイトの iframe(ページの中に、別のページをはめこむ枠)の先読みです。ページがサーバーから Supports-Loading-Mode: prerender-cross-origin-frames というヘッダー(返事に付ける追加の情報)を返したときだけ、中の別のサイトの iframe も、前もって読み込んでおけるようになりました。自分で「使います」と書いたページだけが対象です。",
      ],
      [
        "どんな技術が関わっている?",
        "セキュリティの修正のうち、Critical と評価されたものには、ANGLE と Dawn での「バッファオーバーフロー」が含まれる、と Chrome Releases ブログに書かれています。",
        "ANGLE は、Web の 3D の絵(WebGL)の命令を、それぞれの OS のグラフィックスの命令に置きかえる部品です。Dawn は、新しい Web の 3D・計算の機能である WebGPU を、Chrome の中で動かす部品です。どちらも、GPU(画面の絵を描くのが得意な部品)とやりとりする、ブラウザの中でも複雑なところです。",
        "バッファオーバーフローは、プログラムが用意したメモリの入れ物(バッファ)より大きなデータを書きこんでしまい、となりのメモリまで書きかえてしまう欠陥です。うまく悪用されると、ブラウザが思いがけない動きをするおそれがあります。具体的な悪用の方法は公開されていませんし、ここでも書きません。",
      ],
      [
        "しくみをもう少しくわしく — AccentColor と accent-color",
        "AccentColor と AccentColorText は、Chrome 150(2026年6月30日に安定版)で使えるようになりました。そのときのリリースノートでは、使う人のパソコンで設定されたアクセントカラー(OS で選んだ、強調の色)を CSS から使えるようにする機能、と説明されています。ただし、本当にその色が出るのは、インストールした Web アプリの中など、限られた場面だけでした。",
        "MDN には、OS の色をそのまま見せると、フィンガープリンティング(ブラウザの細かい特徴を集めて、使う人を見分けること)に使われるおそれがあるため、ブラウザによっては、限られた場面以外では決まった色を返す、と書かれています。",
        "Chrome 159 では、AccentColor が、その要素の accent-color の値を表すようになりました。たとえば、ページの CSS で accent-color: hotpink; と書くと、チェックボックスがピンクになるのと同じように、AccentColor を使った自作のボタンやバッジもピンクになります。リリースノートは、これが CSS の色の仕様(CSS Color Module Level 4)に合わせた変更だと説明しています。",
        "スクロールスナップの変更は、9月に Chrome の開発者ブログで紹介された「1方向だけスクロールする箱」(single-axis scroll containers)とつながっています。これまでの CSS では、overflow-x: auto のように横だけをスクロールにしても、縦も自動でスクロールする箱になってしまいました。ブログでは、overflow: auto clip のように、もう一方を clip にすると、本当に1方向だけの箱にできると説明され、Chrome 154 のベータ版などで試せるようになったと紹介されています。Chrome 159 のスナップの変更は、こうした箱で、スナップも方向ごとに正しい箱で行うためのものです。",
      ],
      [
        "私たち(作る人・使う人)にできること",
        "使う人は、Chrome を最新の版にしましょう。新しい版は数日から数週間かけて順番に配られるので、自分の Chrome の版の番号が 159 になっているかを確かめると安心です。",
        "作る人は、Chrome 159 のリリースノートで、自分のサイトに関係する変更がないかを確かめましょう。リリースノートでは、Service Worker の静的ルーティングで取り消されたリクエストの fetch() のエラーの文が「Failed to fetch」から変わることや、CSSImportRule.styleSheet が null を返す場面が増えることも挙げられています。エラーの文で処理を分けているプログラムは、注意が必要です。",
        "AccentColor を使うときは、ほかのブラウザでも同じ色になるとは限りません。大事な色は、accent-color と同じ色を CSS の変数(カスタムプロパティ)にも入れておくなど、どのブラウザでも同じ見た目になる書き方をしておくと安心です。",
      ],
    ],
    points: [
      "2026年12月8日、Chrome 159 が Windows・Mac・Linux の安定版になった",
      "273件のセキュリティ修正。Critical のものに、ANGLE と Dawn のバッファオーバーフローが含まれる",
      "AccentColor / AccentColorText が、その要素の accent-color の色を表すようになった",
      "1方向だけスクロールする箱でも、スクロールスナップが方向ごとに正しく働くようになった",
      "使う人は Chrome を最新の版に。作る人はリリースノートで、エラーの文などの変更を確かめる",
    ],
    sources: [
      { title: "Stable Channel Update for Desktop(Chrome Releases, 2026-12-08)", url: "https://chromereleases.googleblog.com/2026/12/stable-channel-update-for-desktop_01009249016.html", kind: "公式" },
      { title: "Chrome 159 Release Notes(Chrome Platform Status)", url: "https://chromestatus.com/release-notes/159", kind: "公式" },
      { title: "Chrome 159 beta(Chrome for Developers)", url: "https://developer.chrome.com/blog/chrome-159-beta", kind: "公式" },
      { title: "Chrome 150 release notes(Chrome for Developers)", url: "https://developer.chrome.com/release-notes/150", kind: "公式" },
      { title: "Ready for developer testing: Single-axis scroll containers(Chrome for Developers)", url: "https://developer.chrome.com/blog/single-axis-scroll-containers-ready-for-testing", kind: "公式" },
      { title: "<system-color>(MDN Web Docs)", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/system-color", kind: "解説" },
    ],
    checked: "2026-12-12",
    terms: ["http-https"],
    samples: ["css-accent-color", "css-scroll-snap"],
  },
  {
    id: "chrome-devtools-source-map-scopes",
    title: "Chrome DevTools がソースマップの「スコープ」に対応 — 圧縮されたコードでも、元の変数名でデバッグ",
    category: "開発ツール",
    difficulty: 3,
    date: "2026-12-13",
    happened: "2026-11-13",
    summary:
      "2026年11月13日の「New in DevTools」で、Chrome DevTools がソースマップの scopes(スコープ)の提案に対応したことが紹介されました。圧縮されて名前が変わったコードでも、止めたところの変数を、書いたときの名前で見られるようになります。",
    lead:
      "2026年11月13日、Chrome の開発者向けブログで「New in DevTools - December 2026」が公開されました。11月に Chrome 157 と 158 の安定版に入った、DevTools(ブラウザに付いている、ページを調べる道具)の新しい機能をまとめた記事です。その中で、Sources パネルが ECMA-426(ソースマップの形を決めた標準)の scopes という提案に対応したことが紹介されました。ソースマップは、圧縮・変換されたコードと、人が書いた元のコードを結びつけるファイルです。これまでのソースマップでは「どの行のどの位置が、元のどこか」はわかっても、「その場所でどんな変数が使えて、元は何という名前だったか」までは伝えられませんでした。scopes は、それを伝えるための情報です。",
    sections: [
      [
        "なぜ、こんなものが必要なの?",
        "いまの Web のコードの多くは、書いたままの形では公開されません。TypeScript などをブラウザが読める JavaScript に変換したり、ファイルを小さくするために、空白を消して変数名を短くする「圧縮(ミニファイ)」をしたりします。web.dev のソースマップの記事でも、何行もある TypeScript が、1行の JavaScript になる例が紹介されています。",
        "圧縮されたコードは、読み込みは速くなりますが、人には読めません。エラーが起きても「1行目の 3万文字目」のような場所しかわからず、変数の名前も a や b になってしまいます。",
        "ソースマップを使うと、DevTools は圧縮されたコードの場所を、元のファイルの行と位置に戻して見せてくれます。ただ web.dev の記事は、ソースマップの対応づけは、いつも十分にそろっているわけではない、とも書いています。変換のときに変数が消されたり、名前が変わったりすると、DevTools は、止めたところの変数の値を正しく見せられないことがありました。",
      ],
      [
        "何ができるようになる?",
        "DevTools のブログによると、scopes に対応したソースマップがあれば、元の変数や関数の名前が、Scope(スコープ)の表示、スタックトレース(エラーまでに通った関数の一覧)、式の評価で使われます。",
        "具体的には、プログラムを一時停止の目印で止めたとき、Scope の欄に、書いたときのファイルのスコープの形(どの変数がどのかこみの中にあるか)が組み立て直されて表示されます。",
        "スタックトレースでは、元の関数名が出るようになり、変換のときに外に切り出された小さな関数も、もとの呼び出し元にまとめて表示されます。1行ずつ進める Step、Step over、Step out も、関数がほかの関数の中に埋めこまれていても、元のコードの流れどおりに進むようになりました。",
        "Console やウォッチ式(見張りたい式)、条件つきの一時停止の目印でも、元の変数名で式を書けて、名前の自動補完も効く、とブログは説明しています。",
      ],
      [
        "どんな技術が使われている?",
        "ソースマップは、ふつう .map という拡張子の JSON(データを文字で表す書き方)のファイルです。ECMA-426 の草案では、version・file・sources(元のファイルの一覧)・sourcesContent(元のファイルの中身)・names(元の名前の一覧)・mappings(場所の対応表)などの項目が決められています。DevTools の公式ドキュメントによると、DevTools は、公開されたファイルの中の //# sourceMappingURL というコメントを見つけて、ソースマップを読み込みます。",
        "いちばん大事な mappings は、「圧縮後のこの位置は、元のファイルのこの行・この位置」という対応を、Base64 VLQ という短い文字の形に詰めこんだものです。これで場所は戻せますが、「ここで使える変数はどれか」「その変数の値は、圧縮後のコードでは何という名前に入っているか」という情報は入っていません。",
        "scopes は、この足りない部分をおぎなう提案です。ソースマップの標準を決めている TC39 の ECMA-426 のリポジトリでは、scopes の提案はステージ3(提案の進み具合を表す段階のひとつ)と書かれています。2026年11月30日付けの ECMA-426 の草案には、まだ scopes の項目は入っていません。",
      ],
      [
        "しくみをもう少しくわしく",
        "Chrome DevTools のチームが公開している、scopes の書き方をくらべるリポジトリの説明によると、scopes には大きく3つの情報が入ります。",
        "1つ目は「元のスコープ」です。元のファイルの中で、関数やブロック(かっこで囲まれた範囲)がどこからどこまでか、その名前と種類、そこで宣言された変数の一覧を記録します。",
        "2つ目は「生成された範囲」です。圧縮後のコードのどこからどこまでが、どの元のスコープにあたるかを記録します。",
        "3つ目は「バインディング」です。元の変数1つずつについて、圧縮後のコードでは、どんな式(たとえば短い名前の変数 a)で値が取れるかを記録します。同じ変数でも、場所によって値の入れ物が変わることがあるので、範囲を細かく分けて記録することもできます。さらに、関数が呼び出し元に埋めこまれた(インライン化された)ときは、元はどこから呼ばれていたかも記録できます。",
        "DevTools は、止めた位置がどの「生成された範囲」に入っているかを調べ、それに対応する「元のスコープ」の変数を、バインディングの式で読み取って、元の名前で表示します。だから、圧縮後のコードで変数 a に入っている値を、書いたときの名前 count として見られるのです。",
      ],
      [
        "私たち(作る人・使う人)にできること",
        "この機能を使うには、ビルドの道具(コードを公開用に変換する道具)が scopes の情報を入れたソースマップを書き出す必要があります。いま使っている変換や圧縮の道具が対応しているかは、それぞれの道具の説明で確かめましょう。scopes の情報がないソースマップでも、これまでどおり場所の対応は使えます。",
        "ソースマップの基本は、今日からでも使えます。DevTools の公式ドキュメントでは、Settings の Preferences にある Sources の「JavaScript source maps」にチェックが入っていれば、ソースマップが読み込まれると説明されています。ビルドの道具の設定で、ソースマップを出力するようにしておきましょう。",
        "ソースマップと sourcesContent には、元のコードがそのまま入ることがあります。公開してよいコードかどうかを考えて、本番のサーバーに置くかを決めましょう。",
        "同じ記事では、AI エージェントから DevTools を使うための Chrome DevTools MCP サーバーの更新(パスキーのテスト用の仮想の認証器など)や、動画の読み込み中の見た目を確かめるための :buffering と :stalled の強制表示なども紹介されています。",
      ],
    ],
    points: [
      "2026年11月13日の「New in DevTools」で、Sources パネルが ECMA-426 の scopes の提案に対応したと紹介された",
      "ソースマップは、圧縮・変換されたコードと元のコードの場所を結びつけるファイル。これまでは変数の情報が足りなかった",
      "scopes は「元のスコープ」「生成された範囲」「バインディング」を記録し、変数を元の名前で見せられるようにする",
      "Scope の表示、スタックトレース、Step の動き、Console の式で、元の名前が使えるようになった",
      "scopes の提案はステージ3。使うには、ビルドの道具が scopes の情報を書き出す必要がある",
    ],
    sources: [
      { title: "New in DevTools - December 2026(Chrome for Developers, 2026-11-13)", url: "https://developer.chrome.com/blog/new-in-devtools-december-2026", kind: "公式" },
      { title: "tc39/source-map(ECMA-426 のリポジトリ。提案とステージの一覧)", url: "https://github.com/tc39/source-map", kind: "公式" },
      { title: "Draft ECMA-426(Source map format specification)", url: "https://tc39.es/ecma426/", kind: "公式" },
      { title: "ChromeDevTools/sourcemap-scopes-encoding", url: "https://github.com/ChromeDevTools/sourcemap-scopes-encoding", kind: "公式" },
      { title: "Debug your original code instead of deployed with source maps(Chrome for Developers)", url: "https://developer.chrome.com/docs/devtools/javascript/source-maps", kind: "公式" },
      { title: "What are source maps?(web.dev)", url: "https://web.dev/articles/source-maps", kind: "解説" },
    ],
    checked: "2026-12-13",
    terms: ["framework-library", "package-manager"],
    samples: ["js-try-catch-error", "js-closure"],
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
