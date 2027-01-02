/* =========================================================
 * 見本ごとの「もっとくわしい解説」
 * ---------------------------------------------------------
 * キーは data.js の見本 id。値はHTML文字列で、
 * 詳細ページのアコーディオン(details/summary)内に表示される。
 * 解説がない見本はアコーディオン自体が表示されない。
 *
 * 使えるタグ: <h4> 小見出し / <p> 段落 / <ul><li> 箇条書き /
 *            <code> コード用語
 * ========================================================= */

const SAMPLE_DETAILS = {
  /* ---------- HTML 基礎 ---------- */

  "html-basic-structure": `
<h4>なぜ「意味」でタグを選ぶのか</h4>
<p>ブラウザは h1 を見て「これがこのページの主題だ」と理解し、検索エンジンは見出しの階層から文書の構造を読み取ります。スクリーンリーダーの利用者は「見出しだけを拾い読み」して目的の場所へジャンプします。つまりタグ選びは<strong>機械と人の両方への案内表示</strong>なのです。</p>
<h4>見出し階層のルール</h4>
<ul>
<li><code>h1</code> は1ページ1つが原則(ページの主題)</li>
<li>h2 → h4 のように階層を飛ばさない(目次が壊れる)</li>
<li>「文字を大きくしたいから h2」はNG。大きさはCSSで変える</li>
</ul>
<h4>strong と b の違い</h4>
<p><code>strong</code> は「重要」という意味を持ち、<code>b</code> は単に太字にするだけ。読み上げソフトは strong を強調して読むことがあります。同様に <code>em</code>(強調・斜体)と <code>i</code>(ただの斜体)も意味の有無で使い分けます。</p>`,

  "html-form-parts": `
<h4>type属性は「最適なUI」への切符</h4>
<p><code>type="date"</code> はスマホでカレンダーを、<code>type="email"</code> は @ 付きキーボードを自動で出します。適切なtypeを選ぶだけで、入力体験とバリデーション(<code>required</code> や <code>type="email"</code> の形式チェック)がタダで手に入ります。</p>
<h4>labelを紐付ける2つの方法</h4>
<ul>
<li><code>&lt;label for="x"&gt;</code> + <code>&lt;input id="x"&gt;</code> — 離れた場所でも紐付く</li>
<li><code>&lt;label&gt;名前 &lt;input&gt;&lt;/label&gt;</code> — 包むだけでもOK</li>
</ul>
<p>紐付いていれば、ラベルをタップしても入力欄が反応します。スマホでは的が大きくなるので特に重要です。</p>
<h4>placeholderの落とし穴</h4>
<p>placeholderは入力し始めると消えるため、「何を入れる欄だったか」が分からなくなります。ラベルの代わりに使うのは避け、あくまで<strong>記入例</strong>にとどめましょう。</p>`,

  "html-table": `
<h4>theadとtbodyを分ける理由</h4>
<p>単なる飾りではなく、①CSSで「見出し行だけ」を簡単に選べる、②長い表を印刷すると各ページに見出し行が繰り返される、③スクリーンリーダーが「これは見出し」と理解できる、という実利があります。</p>
<h4>thのscope属性</h4>
<p>より丁寧にするなら <code>&lt;th scope="col"&gt;</code>(列の見出し)や <code>&lt;th scope="row"&gt;</code>(行の見出し)を付けます。読み上げ時に「どの見出しに属するセルか」が正確に伝わります。</p>
<h4>表をレイアウトに使わない</h4>
<p>昔はページ全体をtableで組む時代がありましたが、現在は<strong>表=データの表現専用</strong>。レイアウトはFlexboxやGridの仕事です。逆に「本当に表形式のデータ」をdivで組むのもNG。意味と道具を一致させましょう。</p>`,

  "html-semantic": `
<h4>ランドマークという考え方</h4>
<p>header / nav / main / footer などは「ランドマーク(目印)」としてスクリーンリーダーに認識され、利用者は見出しやランドマーク単位でページ内をジャンプできます。divだけのページではこのジャンプができません。</p>
<h4>articleとsectionの使い分け</h4>
<ul>
<li><code>article</code> — 切り取って単体で成立するもの(ブログ記事、商品カード、コメント)</li>
<li><code>section</code> — 見出しを持つ「章・節」のまとまり</li>
<li>どちらでもないただの箱 → 従来どおり <code>div</code> でOK</li>
</ul>
<h4>SEOへの効果</h4>
<p>検索エンジンは main の中身を「本文」として重視し、nav や footer の定型文と区別します。構造を正しく伝えることは、そのまま検索結果での理解されやすさにつながります。</p>`,

  "html-images-figure": `
<h4>良いaltの書き方</h4>
<p>「画像」「写真」という言葉は不要です(読み上げソフトが自動で付けるため)。<strong>その画像が伝えている内容</strong>を書きます。例:「グラフ」ではなく「売上が3月から右肩上がりのグラフ」。純粋な飾り画像は <code>alt=""</code>(空)にすると読み上げがスキップされます。</p>
<h4>width/heightとレイアウトシフト</h4>
<p>寸法を書いておくと、ブラウザは画像が届く前から場所を確保できます。書かないと読み込み完了時にページがガクッとずれる「レイアウトシフト」が起き、Googleの指標(CLS)でも減点されます。</p>
<h4>現代の画像最適化</h4>
<ul>
<li><code>loading="lazy"</code> — 画面外の画像を後回しに読み込む</li>
<li><code>srcset</code> — 画面サイズ別に最適な画像を出し分け</li>
<li>WebP / AVIF — JPEGより軽い新世代フォーマット</li>
</ul>`,

  "html-class-id": `
<h4>idの「1つだけ」ルールが大事な理由</h4>
<p><code>querySelector("#name")</code> やURLの <code>#name</code> ジャンプは「idは唯一」という前提で動きます。重複させても即エラーにはなりませんが、最初の1つしか見つからず、原因不明のバグの温床になります。</p>
<h4>classの命名のコツ</h4>
<ul>
<li>見た目ではなく役割で: <code>red-text</code> より <code>error-message</code></li>
<li>単語はハイフンで: <code>card-title</code>(ケバブケース)が主流</li>
<li>複数付与を活かす: <code>class="btn btn-large"</code> のように基本+差分で設計</li>
</ul>
<h4>CSSの優先度(詳細度)</h4>
<p>同じ要素に競合する指定があると <code>#id</code> > <code>.class</code> > タグ名 の順で勝ちます。idはこの「強さ」ゆえに上書きしづらく、<strong>スタイリングはclass、JSやページ内リンクの特定はid</strong>という分業が現代の定石です。</p>`,

  /* ---------- HTML 応用 ---------- */

  "html-details-accordion": `
<h4>ブラウザがタダでくれる機能</h4>
<p>details は開閉状態の管理・クリック/キーボード操作・支援技術への状態通知(展開/折りたたみ)をすべて標準装備しています。同じものをdivとJSで自作すると、ARIA属性やフォーカス管理まで含めて数十行必要です。</p>
<h4>name属性による排他制御</h4>
<p>同じ <code>name</code> を持つ details のうち開けるのは1つだけ、というラジオボタン的挙動が、2024年に全主要ブラウザで使えるようになりました(Chrome 120・Safari 17.2・Firefox 130)。FAQで「他を自動で閉じたい」ときのJSが丸ごと不要になります。</p>
<h4>知っておくと便利な仕様</h4>
<ul>
<li><code>open</code> 属性の有無をCSSの <code>details[open]</code> で拾える</li>
<li>JSからは <code>el.open = true</code> で開閉、<code>toggle</code> イベントで検知</li>
<li>ページ内検索(Ctrl+F)のヒットで自動的に開くブラウザもある</li>
</ul>`,

  "html-dialog-modal": `
<h4>show()とshowModal()の違い</h4>
<p><code>show()</code> は「その場に出るだけ」の非モーダル。<code>showModal()</code> は①最前面レイヤー(top layer)に表示、②背景を操作不能(inert)に、③Escで閉じる、④フォーカスをダイアログ内に閉じ込める、まで面倒を見ます。モーダルにしたいなら必ず showModal() を。</p>
<h4>閉じ方は3通り</h4>
<ul>
<li>JSから <code>dialog.close()</code></li>
<li>内部の <code>&lt;form method="dialog"&gt;</code> のボタン(JS不要)</li>
<li>Escキー(cancelイベントで阻止も可能)</li>
</ul>
<h4>top layerという概念</h4>
<p>showModal() で開いたdialogは「top layer」という特別な層に置かれ、<code>z-index</code> をいくら盛った要素よりも上に表示されます。z-index戦争からの解放も、dialogを使う大きな理由です。popoverも同じ層を使います。</p>`,

  "html-popover": `
<h4>dialogとpopoverの使い分け</h4>
<p>dialogのモーダルは「ユーザーの操作を止めて答えを求める」もの。popoverは「開いたまま他の操作もできる軽い浮遊UI」(メニュー、ツールチップ、通知)向けです。どちらもtop layerに表示されますが、popoverは背景を操作不能にしません。</p>
<h4>light dismissの気持ちよさ</h4>
<p>外側クリックやEscで自動で閉じる挙動(light dismiss)は、自作すると「外側クリックの判定」が意外と厄介です。popover(デフォルトの <code>popover="auto"</code>)はこれを標準装備。常に開いておきたい場合は <code>popover="manual"</code> にします。</p>
<h4>JSからの制御とアニメ</h4>
<ul>
<li><code>el.showPopover()</code> / <code>hidePopover()</code> / <code>togglePopover()</code></li>
<li>CSSの <code>:popover-open</code> 疑似クラスで「開いている間」のスタイルを指定</li>
<li><code>@starting-style</code> と組み合わせるとフェードイン表示も可能</li>
</ul>`,

  /* ---------- CSS 基礎 ---------- */

  "css-flexbox-center": `
<h4>主軸と交差軸というモデル</h4>
<p>Flexboxは「主軸(main axis)」に沿って子を並べます。<code>flex-direction: row</code>(初期値)なら主軸=横、<code>column</code> なら主軸=縦。<code>justify-content</code> は常に主軸方向、<code>align-items</code> は常に交差軸方向を揃えます。directionを変えると2つの役割が入れ替わる点に注意。</p>
<h4>よく使うjustify-contentの値</h4>
<ul>
<li><code>space-between</code> — 両端に寄せて等間隔(ナビの定番)</li>
<li><code>space-around</code> / <code>space-evenly</code> — 余白の配り方違い</li>
<li><code>gap</code> プロパティで子同士の間隔も指定可能(marginより簡単)</li>
</ul>
<h4>もう1つの中央寄せ</h4>
<p>単純な中央寄せなら <code>display: grid; place-items: center;</code> の2行でも書けます。子が1つならgrid、並びの制御が要るならflex、と使い分けると綺麗です。</p>`,

  "css-button-hover": `
<h4>transitionを:hover側に書かない理由</h4>
<p>:hover側に書くと「乗せたとき」は滑らかでも「外したとき」が一瞬で戻ってしまいます。通常時に書けば行きも帰りもアニメーションします。「変化の設定は平常時に」が鉄則です。</p>
<h4>transformが好まれる理由</h4>
<p><code>top</code> や <code>margin</code> を動かすとブラウザはレイアウト計算をやり直しますが、<code>transform</code> と <code>opacity</code> は合成処理だけで済み、GPUが担当するのでカクつきません。動かすならまずtransform、が性能の合言葉です。</p>
<h4>タッチ端末への配慮</h4>
<p>スマホには「ホバー」がありません。<code>@media (hover: hover)</code> で「ホバーできる端末だけ」に効果を限定すると、タップ後にホバー状態が残る違和感を防げます。重要な情報をホバーだけで出すのは避けましょう。</p>`,

  "css-card-design": `
<h4>自然な影の法則</h4>
<p>現実の影は「光源が上にある」前提なので、<code>box-shadow: 0 8px 24px</code> のようにY方向だけずらすのが自然です。色は真っ黒ではなく、背景や要素の色味を含んだ半透明(例: 紫っぽい <code>rgba(74,63,94,0.15)</code>)にすると馴染みます。</p>
<h4>多層シャドウという技</h4>
<p>box-shadowはカンマ区切りで重ねられます。「近くの濃い影 + 遠くの薄い影」の2層にすると、単層より立体感がぐっとリアルになります。有名サイトのカードはほぼ多層です。</p>
<h4>overflow: hiddenの副作用</h4>
<p>子を角丸に収める便利技ですが、はみ出させたいもの(ツールチップやバッジ)まで切れてしまいます。その場合は画像側に <code>border-radius</code> を直接付ける方法に切り替えます。</p>`,

  "css-grid-gallery": `
<h4>frという単位</h4>
<p><code>fr</code> は「余った空間の分け前(fraction)」。<code>1fr 2fr</code> なら1:2で分配されます。pxや%と混ぜても賢く計算してくれるので、「固定200px + 残り全部」は <code>200px 1fr</code> と書けます。</p>
<h4>レスポンシブの必殺技</h4>
<p><code>grid-template-columns: repeat(auto-fit, minmax(240px, 1fr))</code> — 「1列240px以上を確保できるだけ並べ、余りは均等に伸ばす」。メディアクエリ無しで列数が自動調整される、実務頻出のワンライナーです。このサイトの見本一覧もこれで組まれています。</p>
<h4>エリアに名前を付ける</h4>
<p><code>grid-template-areas</code> を使うと "header header" "side main" のように<strong>アスキーアートでレイアウトを描けます</strong>。ページ全体の骨組みはこれが直感的です。</p>`,

  "css-keyframes-animation": `
<h4>transitionとanimationの使い分け</h4>
<p>transitionは「状態Aから状態Bへの変化」専用で、hoverなどのきっかけが必要。animationは「きっかけ無しで勝手に動く」「途中経過を何段階も指定できる」「無限ループできる」。動きに台本が要るならanimationです。</p>
<h4>animationの主なオプション</h4>
<ul>
<li><code>animation-iteration-count: infinite</code> — 無限ループ</li>
<li><code>animation-direction: alternate</code> — 行って戻る往復再生</li>
<li><code>animation-fill-mode: forwards</code> — 終了後も最後の姿を維持</li>
<li><code>animation-play-state: paused</code> — 一時停止(hoverと相性◎)</li>
</ul>
<h4>気配りも忘れずに</h4>
<p>動きに酔いやすい人のために、OSの「視差効果を減らす」設定を <code>@media (prefers-reduced-motion: reduce)</code> で拾い、アニメを控えめにするのが丁寧なサイトの作法です。</p>`,

  "css-selectors-basic": `
<h4>詳細度(specificity)という点数</h4>
<p>競合したとき、ブラウザは「id の数 → class の数 → タグ名の数」の順に、左の欄から比べて勝敗を決めます(すべて同じなら後に書いた方が勝ち)。足し算の点数ではないので、class をいくつ重ねても id 1つには勝てません。<code>!important</code> は最終兵器ですが乱用すると収拾がつかなくなるので、まず詳細度の整理で解決を。</p>
<h4>組み合わせセレクタの早見表</h4>
<ul>
<li><code>A B</code>(スペース)— Aの中のB全部(孫もひ孫も)</li>
<li><code>A &gt; B</code> — 直接の子だけ</li>
<li><code>A + B</code> — Aの直後の弟1つ</li>
<li><code>A ~ B</code> — Aより後の弟すべて</li>
</ul>
<h4>nth-childの書き方いろいろ</h4>
<p><code>odd</code>/<code>even</code> のほか、<code>3n</code>(3の倍数)、<code>n+3</code>(3番目以降)、<code>-n+3</code>(最初の3つ)など数式が使えます。「最初の3つだけ大きく」のような表現がCSSだけで書けます。</p>`,

  "css-box-model": `
<h4>content-boxの罠</h4>
<p>初期値の <code>box-sizing: content-box</code> では、width:300px + padding:20px + border:5px = <strong>実際の幅350px</strong>。「指定より大きい!」というCSS初心者最大の混乱ポイントです。border-boxなら「全部込みで300px」になり直感と一致します。</p>
<h4>marginの相殺(そうさい)</h4>
<p>縦に並んだ要素同士のmarginは「足し算されず、大きい方だけ」が採用されます(margin collapse)。「余白が思ったより狭い」ときはたいていこれ。flexやgridコンテナの中では相殺が起きないことも覚えておくと混乱が減ります。</p>
<h4>paddingとmarginの使い分け</h4>
<p>「自分の内側の余裕」はpadding(背景色も広がる)、「他人との距離」はmargin。ボタンを大きくしたいならpadding、ボタン同士を離したいならmargin(または親のgap)です。</p>`,

  "css-position": `
<h4>「基準」の決まり方が肝</h4>
<p>absoluteの基準は「いちばん近い、positionがstatic以外の祖先」。どこにも無ければページ全体が基準になり、意図せぬ場所に飛んでいきます。「absoluteが変な場所に行く」ときは、親にrelativeを付け忘れていないか確認しましょう。</p>
<h4>stickyが効かないときのチェックリスト</h4>
<ul>
<li><code>top</code> などの位置指定を書いたか(必須)</li>
<li>親の高さが自分と同じでは?(貼り付く余地がない)</li>
<li>祖先に <code>overflow: hidden</code> が居ないか(stickyを殺す有名な罠)</li>
</ul>
<h4>fixedとスマホ</h4>
<p>fixedは画面に完全固定なので、ヘッダーや「トップへ戻る」ボタンの定番です。ただしスマホのキーボード表示時に挙動が乱れることがあるため、入力画面では注意が必要です。</p>`,

  "css-transition-basics": `
<h4>4つの値の正体</h4>
<p><code>transition: transform 2s ease-out 0.1s</code> は「対象プロパティ / 所要時間 / 速度曲線 / 開始までの遅延」。対象を <code>all</code> にすると全部滑らかになりますが、意図しないものまで動いて重くなるので、実務では対象を明示するのが行儀良い書き方です。</p>
<h4>cubic-bezierで自作カーブ</h4>
<p>組み込みの4種で足りなければ <code>cubic-bezier(0.34, 1.56, 0.64, 1)</code> のように自作できます。1を超える値を使うと「行き過ぎて戻る」ぷるんとしたバネ の動きに。近年は <code>linear()</code> 関数でさらに複雑な曲線も書けるようになりました。</p>
<h4>アニメできないプロパティ</h4>
<p><code>display: none → block</code> は従来アニメ不可の代表でしたが、近年 <code>transition-behavior: allow-discrete</code> と <code>@starting-style</code> の登場で「表示された瞬間からフェードイン」も素のCSSで書けるようになっています。</p>`,

  /* ---------- CSS 応用 ---------- */

  "css-glassmorphism": `
<h4>ガラスに見える3条件</h4>
<p>①半透明の背景(白なら <code>rgba(255,255,255,0.2)</code> 前後)、②<code>backdrop-filter: blur()</code>、③1px前後の明るいボーダー。この3つが揃うと脳が「ガラス」と認識します。さらに薄い影を足すと浮遊感が出ます。</p>
<h4>blur以外のbackdrop-filter</h4>
<p><code>brightness()</code> <code>saturate()</code> <code>contrast()</code> も使え、カンマではなくスペース区切りで併用できます。Appleの磨りガラスは blur + saturate(彩度アップ)の組み合わせで、後ろの色が鮮やかに透けます。</p>
<h4>パフォーマンスの注意</h4>
<p>backdrop-filterは毎フレーム背後を再計算するため、大面積・多数使用は重くなりがちです。ヘッダーやモーダルなど「ここぞ」の場所に絞り、スクロール連動で動かす場合は特に実機確認を。</p>`,

  "css-scroll-snap": `
<h4>mandatoryとproximityの使い分け</h4>
<p><code>mandatory</code> は必ずどこかに吸着(カルーセル向き)。ただし要素が画面より大きいと「見られない領域」が生まれる危険があるため、長文が混ざるページでは「近くまで来たときだけ吸着」の <code>proximity</code> が安全です。</p>
<h4>吸着位置の微調整</h4>
<ul>
<li><code>scroll-snap-align: start / center / end</code> — どこを合わせるか</li>
<li><code>scroll-padding</code>(親)— 固定ヘッダー分の余白を確保</li>
<li><code>scroll-snap-stop: always</code> — 勢いよくスクロールしても1枚ずつ止める</li>
</ul>
<h4>JSカルーセルとの合わせ技</h4>
<p>「前へ/次へ」ボタンを付けたい場合も、スクロール自体はsnapに任せてJSは <code>scrollBy()</code> を呼ぶだけにすると、慣性・タッチ対応・吸着がすべてブラウザ品質になります。ライブラリ無しでも十分戦えます。</p>`,

  "css-has-selector": `
<h4>「関係セレクタ」としての実力</h4>
<p>:has()は親選択だけではありません。<code>h2:has(+ p)</code>(直後に段落が続く見出し)、<code>form:has(input:invalid)</code>(エラーを含むフォーム)、<code>body:has(dialog[open])</code>(モーダル表示中のページ全体)など、<strong>離れた要素の状態を条件にできる</strong>のが本質です。</p>
<h4>JSが消えるパターン集</h4>
<ul>
<li>チェック状態で親の見た目を変える(この見本)</li>
<li>入力エラー時にラベルを赤くする</li>
<li>モーダルが開いている間、背景のスクロールを止める</li>
<li>子の枚数で親のレイアウトを変える <code>.grid:has(:nth-child(5))</code></li>
</ul>
<h4>注意点</h4>
<p>:has()の中に:has()は入れられません。また強力なぶんブラウザの照合コストは高めなので、<code>*:has(...)</code> のような広すぎる使い方は避けましょう。</p>`,

  "css-container-query": `
<h4>なぜ「部品の時代」に必須なのか</h4>
<p>同じカード部品が、広いメイン欄では横並び・狭いサイドバーでは縦積みになってほしい——メディアクエリは画面幅しか見ないのでこれができません。コンテナクエリなら部品が「自分の置かれた場所」に自律的に適応するので、<strong>どこに置いても壊れない部品</strong>が作れます。</p>
<h4>コンテナ専用単位</h4>
<p><code>cqw / cqh / cqi / cqb</code>(コンテナ幅・高さ等の%)という単位も使えます。「コンテナ幅の5%の文字サイズ」のような、部品内で完結する流体デザインが可能になります。</p>
<h4>スタイルクエリという進化形</h4>
<p><code>@container style(--theme: dark)</code> のように「祖先のCSS変数の値」を条件にできるスタイルクエリも、2026年5月に全主要ブラウザ対応(Baseline)になりました。寸法以外の条件分岐もCSSだけで書ける時代になりつつあります。</p>`,

  "css-modern-colors": `
<h4>oklchの3つの値</h4>
<p><code>oklch(0.72 0.17 340)</code> = 明度(0〜1)・彩度・色相(角度)。従来のHSLは「同じ明度のはずなのに黄色だけ眩しい」という人間の知覚とのズレがありましたが、OKLChは知覚的に均一。<strong>色相だけ回して統一感のあるパレットを作る</strong>のに最適です。</p>
<h4>color-mixの実務パターン</h4>
<ul>
<li>ホバー色: <code>color-mix(in oklch, var(--brand), black 15%)</code></li>
<li>淡い背景: <code>color-mix(in oklch, var(--brand), white 85%)</code></li>
<li>半透明: <code>color-mix(in srgb, var(--brand), transparent 50%)</code></li>
</ul>
<p>ブランド色を1つ決めれば、派生色がすべて自動計算——デザイントークンの管理が劇的に楽になります。</p>
<h4>さらに広い色域へ</h4>
<p>oklchはsRGBの外(Display P3など)の鮮やかな色も表現できます。近年のディスプレイの性能を引き出せる、将来性のある色指定です。</p>`,

  "css-scroll-animation": `
<h4>2種類のタイムライン</h4>
<p><code>scroll()</code> は「スクロール量そのもの」に連動(読了バー向き)。もう1つの <code>view()</code> は「対象要素が画面を横切る進行度」に連動し、IntersectionObserverで作っていた出現演出がCSSだけで書けます。<code>animation-timeline: view()</code> + <code>animation-range: entry 0% cover 40%</code> のように範囲指定も可能です。</p>
<h4>なぜJSより滑らかなのか</h4>
<p>JSのscrollイベントはメインスレッドで動くため、他の処理と競合するとカクつきます。CSSのスクロール連動はブラウザの合成スレッドで処理されるため、原理的にジャンクが起きにくいのです。</p>
<h4>2026年時点の使いどころ</h4>
<p>2026年10月の Firefox 159 で主要ブラウザがそろいましたが、まだ新しく、古いブラウザでは動かないことがあります。「動かなくても内容が伝わる装飾」に限定するのが安全です。読了バーはその代表例——無くても困らず、あれば嬉しい。<code>@supports (animation-timeline: scroll())</code> で対応ブラウザだけに適用する書き方も安全です。</p>`,

  "css-gradient-text": `
<h4>仕組みを分解する</h4>
<p>①要素の背景にグラデーションを敷く → ②<code>background-clip: text</code> で背景の表示範囲を「文字の形」に切り抜く → ③<code>color: transparent</code> で文字自体を透明にして背景を見せる。「文字に色を塗る」のではなく「文字の形の窓から背景を見る」という発想です。</p>
<h4>キラッと演出の作り方</h4>
<p><code>background-size: 200%</code> で背景を2倍幅にし、<code>background-position</code> を端から端へアニメさせると、ハイライトが文字の上を通過します。ローディング中のスケルトンUIの「シマー」も同じ原理です。</p>
<h4>実務の注意点</h4>
<ul>
<li>古いブラウザ(Chrome 119 以前など)のために <code>-webkit-background-clip: text</code> の併記を</li>
<li>透明文字はコピー選択時に見づらいことがある → <code>::selection</code> で選択色を指定すると親切</li>
<li>グラデが薄い色を含むとき、背景とのコントラスト(読みやすさ)に注意</li>
</ul>`,

  "css-clamp-fluid": `
<h4>推奨値の設計方法</h4>
<p>「画面320pxで16px、1200pxで32px にしたい」なら、その2点を通る一次関数を計算して <code>clamp(16px, 0.636rem + 1.818vw, 32px)</code> のように書きます。計算が面倒なら「Fluid Type Scale Calculator」等のジェネレータが定番ツールです。</p>
<h4>remを混ぜる理由</h4>
<p>vwだけの指定だと、ユーザーがブラウザの文字サイズ設定を大きくしても文字が大きくなりません(アクセシビリティ上の問題)。<code>0.5rem + 2vw</code> のようにremを足すと、ズーム設定にも画面幅にも反応する丁寧な実装になります。</p>
<h4>文字以外にも使える</h4>
<p>余白にも <code>padding: clamp(16px, 4vw, 48px)</code> のように使えます。セクションの上下余白を流体化すると、ブレークポイントの「余白の段差」が消えてデザインが滑らかになります。</p>`,

  "css-dark-mode": `
<h4>変数設計が9割</h4>
<p>ダークモードの本質は色の反転ではなく<strong>役割ベースの変数設計</strong>です。<code>--gray-100</code> のような「見た目の名前」ではなく <code>--bg-surface</code> <code>--text-main</code> のような「役割の名前」にしておくと、テーマ切り替えは値の差し替えだけで済みます。</p>
<h4>OS設定+手動切り替えの合わせ技</h4>
<p>実務の定番は「初期値はOSの設定(prefers-color-scheme)に従い、ユーザーが切り替えたらlocalStorageに保存して優先する」方式。<code>&lt;html data-theme="dark"&gt;</code> のような属性で管理すると、CSSは <code>[data-theme="dark"] { ... }</code> だけで済みます。</p>
<h4>ダークモードの配色のコツ</h4>
<ul>
<li>真っ黒(#000)より少し明るい紺・グレー(#121212等)が目に優しい</li>
<li>彩度の高い色は暗背景で眩しい → 少し薄める</li>
<li>影が見えなくなる → 明るめの枠線や面の色の差で階層を表現</li>
</ul>`,

  "css-nesting": `
<h4>Sassとの違い</h4>
<p>見た目はほぼSassですが、素のCSSネストは「ブラウザがそのまま解釈する」のが最大の違い(ビルド不要)。文字列連結の <code>&amp;-suffix</code>(例: &amp;__title)はできないなど、細かい仕様差はあります。</p>
<h4>&の便利パターン</h4>
<ul>
<li><code>&amp;:hover</code> / <code>&amp;.is-active</code> — 自分の状態違い</li>
<li><code>.dark &amp;</code> — 「.darkの中にいるときの自分」(親側の文脈で分岐!)</li>
<li><code>&amp; + &amp;</code> — 自分同士が並んだときの間隔</li>
</ul>
<h4>@mediaも入れ子にできる</h4>
<p>セレクタの中に <code>@media (max-width: 600px) { ... }</code> を直接書けます。「この部品のレスポンシブ対応がこの場所に全部ある」という書き方ができ、ファイル末尾のメディアクエリ地帯と往復する時代が終わりました。</p>`,

  "css-loading-spinner": `
<h4>なぜborderで円を描くのか</h4>
<p>正方形に <code>border-radius: 50%</code> で円になり、4辺のborderのうち1辺だけ色を変えると「欠けたリング」に見えます。これを回すだけ——画像もSVGも不要で、色やサイズがCSS変数で即変更できるのが強みです。</p>
<h4>steps()でコマ送りに</h4>
<p><code>animation-timing-function: steps(8)</code> にすると8コマのカクカク回転になり、レトロなOS風スピナーが作れます。滑らかさをあえて捨てる表現も引き出しに。</p>
<h4>「読み込み中」UIの使い分け</h4>
<ul>
<li>スピナー — 待ち時間が不明・短いとき</li>
<li>プログレスバー — 進捗が数値で分かるとき</li>
<li>スケルトンUI — コンテンツの形を先に見せたいとき(体感速度が最も速い)</li>
</ul>
<p>3秒を超える待ちにはスピナーより進捗表示が親切、と言われます。</p>`,

  "css-text-wave": `
<h4>display: inline-blockが必要な理由</h4>
<p>spanなどのインライン要素には transform が効きません(仕様です)。inline-blockにすると「行の中に置けるブロック」になり、transformもwidthも効くようになります。文字アニメの最初のつまずきポイントです。</p>
<h4>delayの間隔で表情が変わる</h4>
<p>0.05秒間隔ならさざ波、0.15秒なら大きなうねり。全文字の合計遅延がアニメ1周期を超えると波が途切れるので、「周期 ÷ 文字数」を目安に調整すると美しくつながります。</p>
<h4>JSでspan分割を自動化</h4>
<p>実務では文字ごとの手書きspanは現実的でないので、<code>text.split("")</code> で1文字ずつspanを生成し、<code>style.animationDelay = i * 0.08 + "s"</code> を振るのが定番です。日本語は結合文字の問題が少ないですが、絵文字を含む場合は <code>Intl.Segmenter</code> で分割すると安全です。</p>`,

  "css-infinite-marquee": `
<h4>-50%がループの鍵</h4>
<p>2セット並べた全体を「ちょうど1セット分=全体の50%」動かした瞬間、画面の見た目が開始時と完全に一致します。そこでループが先頭に戻っても、人間には切れ目が見えません。3セットなら-33.33%です。</p>
<h4>速度の決め方</h4>
<p>durationを固定すると、中身が増えるほど高速化してしまいます。「1秒あたり◯px」を保ちたいときは、JSで中身の幅を測ってdurationを計算するか、アイテム数に応じてCSS変数で調整します。</p>
<h4>丁寧な実装のポイント</h4>
<ul>
<li>2セット目には <code>aria-hidden="true"</code>(読み上げの重複防止)</li>
<li><code>prefers-reduced-motion</code> では停止か手動スクロールに</li>
<li>両端を <code>mask-image</code> のグラデーションでふわっと消すと高級感UP</li>
</ul>`,

  /* ---------- JS 基礎 ---------- */

  "js-click-counter": `
<h4>constとletの使い分け</h4>
<p>再代入しない変数(取得した要素など)は <code>const</code>、書き換わる値(countなど)は <code>let</code>。「基本const、必要なときだけlet」が現代の書き方です。<code>var</code> は古い仕様なので新しく書くコードでは使いません。</p>
<h4>アロー関数の読み方</h4>
<p><code>() =&gt; { ... }</code> は「引数なしで、この処理をする関数」。<code>addEventListener("click", 関数)</code> は「クリックされたらこの関数を呼んでね」という予約であり、その場では実行されない——この「あとで呼ばれる関数(コールバック)」の感覚がJS上達の壁その1です。</p>
<h4>textContentとinnerHTMLの違い</h4>
<p><code>textContent</code> は純粋な文字として扱い、<code>innerHTML</code> はHTMLとして解釈します。ユーザー入力を画面に出すときにinnerHTMLを使うと、悪意あるタグが実行される<strong>XSS脆弱性</strong>になります。文字を出すだけならtextContent、が安全の基本です。</p>`,

  "js-color-changer": `
<h4>ランダム選択の式を分解する</h4>
<p><code>Math.random()</code> → 0以上1未満 → 配列の長さを掛けると「0以上length未満の小数」→ <code>Math.floor()</code> で切り捨てると「0〜length-1の整数」。配列の添字がちょうど0始まりなので、これで全要素が等確率で選ばれます。</p>
<h4>style書き換えの命名規則</h4>
<p>CSSの <code>background-color</code> はJSでは <code>style.backgroundColor</code>(キャメルケース)になります。ハイフンが消えて次の単語が大文字に、という機械的な変換です。</p>
<h4>styleよりclassの付け替えが好まれる理由</h4>
<p>style直書きはCSSより優先されるため上書きが難しく、見た目の定義がJSに散らばります。実務では「CSSに .dark などのクラスを定義し、JSは <code>classList.toggle("dark")</code> で切り替えるだけ」にすると、見た目=CSS・振る舞い=JSの分業が守れます。今回のようにランダムな色そのものを計算する場合はstyle書き換えが適材です。</p>`,

  "js-input-mirror": `
<h4>inputとchangeの発火タイミング</h4>
<p><code>input</code> は1文字ごと、<code>change</code> はフォーカスが外れて値が確定したとき。リアルタイム反映はinput、確定後の検証はchange、と役割が違います。IME(日本語変換)中の途中経過も拾いたくない場合は <code>compositionend</code> イベントも組み合わせます。</p>
<h4>三項演算子を読めるようになろう</h4>
<p><code>条件 ? Aの値 : Bの値</code> は「条件が真ならA、偽ならB」を返す式。if文と違い「値を返す」ので、代入や表示の中に埋め込めます。短い分岐はこれで書くとスッキリします。</p>
<h4>この形が全ての原型</h4>
<p>「入力 → 加工 → 表示」は、検索のリアルタイム絞り込み、文字数制限付き投稿フォーム、価格計算機など、あらゆるインタラクティブUIの原型です。この30行を自力で書ければ、応用は組み合わせに過ぎません。</p>`,

  "js-clock-timer": `
<h4>setIntervalの落とし穴</h4>
<p>setIntervalは「だいたい」の間隔で、処理が重いと遅れが蓄積します。また止め忘れると裏で動き続けるため、戻り値のIDを <code>clearInterval(id)</code> で止めるのが作法です。ページを離れた要素のタイマーが動き続けるのは、SPAでよくあるメモリリークの原因です。</p>
<h4>より正確な時計にするには</h4>
<p>「毎秒+1」ではなく「毎回 new Date() で現在時刻を取り直す」のがこの見本の方式で、多少タイマーが遅れても表示は常に正確です。カウントダウンも同様に「目標時刻 - 現在時刻」を毎回計算するのが正解です。</p>
<h4>アニメにはrequestAnimationFrame</h4>
<p>滑らかな動き(60fps)を作りたいときは setInterval(fn, 16) ではなく <code>requestAnimationFrame</code> を使います。ブラウザの描画タイミングに同期し、非表示タブでは自動停止する、アニメ専用の仕組みです。</p>`,

  /* ---------- JS 応用 ---------- */

  "js-intersection-reveal": `
<h4>scrollイベント方式との違い</h4>
<p>旧来の方式は「スクロールのたびに全要素の位置を計算」するため、1秒に何十回も重い処理が走ります。IntersectionObserverはブラウザ内部の最適なタイミングで「交差した要素だけ」通知してくれるので、要素が何百あっても軽快です。</p>
<h4>オプションを使いこなす</h4>
<ul>
<li><code>threshold: 0.5</code> — 半分見えたら発火(0〜1、配列で複数指定も)</li>
<li><code>rootMargin: "0px 0px -20% 0px"</code> — 判定の枠を画面の下から20%ぶん内側に縮める(要素が少し上まで来てから発火=遅くなる)</li>
<li><code>observer.unobserve(el)</code> — 一度表示したら監視解除(再アニメ防止+省エネ)</li>
</ul>
<h4>画像の遅延読み込みにも</h4>
<p>同じ仕組みで「画面に近づいた画像だけ読み込む」遅延ロードも作れます(現在は <code>loading="lazy"</code> で足りる場面が多いですが、背景画像などでは今も現役)。「見えたら何かする」の万能スイッチとして覚えましょう。</p>`,

  "js-drag-card": `
<h4>Pointer Eventsが統一してくれたもの</h4>
<p>かつては mousedown/mousemove とtouchstart/touchmove を二重に書く必要がありました。Pointer Eventsはマウス・指・ペンを「ポインタ」として統一し、<code>e.pointerType</code> で種類も判別できます。今からドラッグを書くならこれ一択です。</p>
<h4>setPointerCaptureの魔法</h4>
<p>通常、ポインタが要素の外に出るとmoveイベントは届かなくなります。<code>setPointerCapture(pointerId)</code> は「このポインタの続報は離すまで全部この要素へ」という契約で、素早いドラッグの取り逃しが消えます。documentにリスナーを張る旧テクニックより簡潔です。</p>
<h4>touch-action: noneを忘れると</h4>
<p>スマホでは「指の移動=画面スクロール」がブラウザの既定動作なので、これを書かないとドラッグとスクロールが喧嘩してガタガタになります。ドラッグ対象にだけ指定するのがポイント(全体に指定するとスクロールできないページになってしまいます)。</p>`,

  "js-view-transition": `
<h4>ブラウザが裏でやっていること</h4>
<p>startViewTransitionが呼ばれると、①変更前の画面をスクリーンショット、②コールバックでDOM更新、③変更後との間をクロスフェード。<code>view-transition-name</code> が同じ要素同士は「同一人物」とみなされ、位置とサイズが補間されて滑らかに移動します。</p>
<h4>アニメのカスタマイズ</h4>
<p><code>::view-transition-old(名前)</code> / <code>::view-transition-new(名前)</code> という疑似要素に、普通のCSSアニメーションが書けます。フェードの時間を変える、スライドインにする、などデザインは自由自在です。</p>
<h4>ページをまたぐ遷移も</h4>
<p>同一オリジンのページ間遷移(MPA)でも <code>@view-transition { navigation: auto; }</code> を書くだけでクロスフェードできます(2026年12月の Firefox 162 で主要ブラウザがそろい、MDN では Baseline 2026 の「Newly available」。まだ新しいので古いブラウザでは動かないことがあります)。「SPAでないと滑らかな遷移ができない」時代が終わりつつあります。</p>`,

  "js-xray-card": `
<h4>fixedの座標系だけ特別</h4>
<p>background-attachmentの初期値 <code>scroll</code> では背景は要素に付いて動きますが、<code>fixed</code> だけは「ビューポート(画面)」に貼り付きます。要素がどこへ動いても背景の絵は画面座標に固定——この「要素と背景の座標系のズレ」こそが、のぞき窓に見える正体です。</p>
<h4>同じ原理の応用例</h4>
<ul>
<li>スクロールしても背景が動かないパララックス風セクション</li>
<li>文字の中に風景が固定される <code>background-clip: text</code> との合わせ技</li>
<li>複数の「窓」要素を置いて、1枚の絵をのぞかせるパズルUI</li>
</ul>
<h4>iOS Safariの回避策</h4>
<p>iOS の Safari では、fixed の背景は効きません(MDN の対応表では部分対応で、指定しても効果がないとされています)。本格対応するなら「背景用のfixed配置レイヤー + カード側は <code>clip-path</code> や <code>mask</code> で切り抜く」構成に置き換えます。効果は同じで、全環境で安定します。</p>`,

  "js-typewriter": `
<h4>状態機械として読む</h4>
<p>このコードは「打っている/消している」の2状態を <code>deleting</code> フラグで管理し、状態ごとに次の動作と速度を変える小さな状態機械(ステートマシン)です。「フラグ+分岐+次の予約」という構造は、ゲームのAIやUIの多段アニメでも同じ形が現れます。</p>
<h4>気持ちよさの調整ポイント</h4>
<ul>
<li>打つ速度(90ms)より消す速度(40ms)を速く — 実際のタイピングの感覚に合う</li>
<li>打ち終わりの「静止時間」(1000ms)が読ませ時間</li>
<li>速度に ±20ms の揺らぎを足すと人間らしさが出る</li>
</ul>
<h4>アクセシビリティの配慮</h4>
<p>読み上げソフトには1文字ずつの変化がノイズになるため、完成形のテキストを、画面には見えないが読み上げられる要素(よく visually-hidden というクラスで作る)に入れておき、アニメ部分は <code>aria-hidden="true"</code> にするのが丁寧です。p や span には aria-label を付けても使えない(名前を付けることが禁止されている)ので注意します。prefers-reduced-motion では最初から全文表示にする配慮も。</p>`,

  "js-fetch-api": `
<h4>「404はエラーじゃない」問題</h4>
<p>fetchのcatchに来るのは「通信自体の失敗」(オフライン、DNS不明など)だけ。サーバーが404や500を返しても<strong>通信は成功扱い</strong>でcatchに来ません。だから <code>res.ok</code>(ステータスが200番台か)の確認が必須——fetch最大の初見殺しです。</p>
<h4>async/awaitは.then()の読みやすい版</h4>
<p><code>fetch(url).then(res =&gt; res.json()).then(data =&gt; ...)</code> と同じ意味を、上から下に読める形にしたのが async/await です。awaitの間、他の処理は止まりません(非同期)。「awaitは"結果が届くまでこの関数だけ待つ"」と理解しましょう。</p>
<h4>CORSという門番</h4>
<p>ブラウザのfetchは、相手サーバーが「他所からのアクセス歓迎」(Access-Control-Allow-Originヘッダー)を表明していないとJSに結果を渡しません。この見本のrandomfox.caは歓迎表明済みのAPI。自分のAPIを作るときは、このヘッダーをサーバー側で設定する必要があります。</p>
<h4>実務での定番追加要素</h4>
<ul>
<li>POST送信: <code>fetch(url, { method: "POST", body: JSON.stringify(データ) })</code></li>
<li>連打防止: 通信中はボタンをdisabledに(この見本でも実施)</li>
<li>タイムアウト: <code>AbortSignal.timeout(5000)</code> を signal に渡す</li>
</ul>`,

  "js-web-animations": `
<h4>CSSアニメとWAAPIの使い分け</h4>
<p>「常に同じ動きの装飾」はCSSで十分。「ユーザー操作で止める/巻き戻す」「動く距離が実行時に決まる」「終わった瞬間に次の処理をしたい」ならWAAPIです。書式はCSSの@keyframesとほぼ1対1なので、翻訳感覚で行き来できます。</p>
<h4>Animationオブジェクトの操縦メニュー</h4>
<ul>
<li><code>pause() / play() / cancel() / finish()</code> — 再生制御</li>
<li><code>reverse()</code> — その場で進行方向を反転(playbackRateの符号反転)</li>
<li><code>currentTime</code> — 再生位置をミリ秒で読み書き(スライダー連動も可能)</li>
<li><code>anim.finished.then(...)</code> — 終了をPromiseで待てる(連続アニメが書きやすい!)</li>
</ul>
<h4>終わった姿を残すには</h4>
<p>アニメ終了後、要素は元のスタイルに戻ります。最後の状態を残すには <code>fill: "forwards"</code> を指定。ただしfillはスタイル計算を占有し続けるため、確定させたいなら <code>anim.commitStyles()</code> で実スタイルに書き込んで <code>anim.cancel()</code> するのが行儀の良い作法とされています。</p>`,

  "js-localstorage-memo": `
<h4>localStorageの性格を知る</h4>
<p>保存容量は約5MB、同期処理(呼んだ瞬間に完了)、そして<strong>オリジン(プロトコル・ドメイン・ポート番号の組)ごと</strong>に分離されます。有効期限はなく、ユーザーが消すかコードで消すまで残ります。一時的でよければ、タブを閉じると消える <code>sessionStorage</code> という兄弟も。</p>
<h4>JSONで往復するときの注意</h4>
<ul>
<li><code>JSON.parse</code> は壊れた文字列で例外を投げる → try/catchか初期値の用意を</li>
<li>DateやMap、関数はJSONにできない(文字列化で消える/化ける)</li>
<li>プライベートブラウズ等で書き込みが例外になる環境もある</li>
</ul>
<h4>どの保存手段を選ぶ?</h4>
<p>「設定・下書き・進捗」のような小さなデータはlocalStorage、サーバーに送る認証情報はCookie(HttpOnly)、大量・複雑なデータ(画像やDB的な検索)はIndexedDBが適所。localStorageに個人情報や認証トークンを置くのは、XSSで盗まれ得るため避けるのが原則です。</p>`,

  "js-canvas-draw": `
<h4>canvasとSVGの使い分け</h4>
<p>canvasは「描いたら終わりのビットマップ」——ピクセルを直接塗るので、大量の描画(パーティクル、ゲーム)に強い。SVGは「図形が要素として残るベクター」——後から個別に選択・変形・アニメでき、拡大しても粗れません。お絵かき・ゲームはcanvas、アイコン・図表はSVGが基本線です。</p>
<h4>ぼやけ対策(devicePixelRatio)</h4>
<p>高精細ディスプレイでは、canvasの内部解像度(width属性)を <code>window.devicePixelRatio</code> 倍にし、CSSで表示サイズを指定すると線がくっきりします。この見本の getPos() が「表示サイズ→内部座標」の変換をしているのは、この分離に対応するためです。</p>
<h4>ここから広がる世界</h4>
<ul>
<li><code>ctx.globalCompositeOperation = "destination-out"</code> — 消しゴムが作れる</li>
<li><code>canvas.toDataURL()</code> — 描いた絵をPNG画像として保存</li>
<li>描画履歴を配列に積めば「元に戻す」機能に</li>
<li>毎フレーム描き直す(requestAnimationFrame)とゲームの世界へ</li>
</ul>`,

  "html-time-element": `
<h4>表示用の文字列とdatetime属性は無関係(だから両方書く)</h4>
<p>ブラウザは <code>&lt;time&gt;</code> の中身(表示テキスト)を見た目としてそのまま出すだけで、日時として解釈するのは <code>datetime</code> 属性の値です。「8月20日」でも「先週の水曜日」でも、表示は好きな日本語にできますが、<code>datetime="2026-08-20"</code> のように正式な形式を書いておかないと、機械側は日時だと気づけません。</p>
<h4>日付以外にも使える</h4>
<ul>
<li>日付: <code>datetime="2026-08-24"</code></li>
<li>日時: <code>datetime="2026-08-24T18:00"</code></li>
<li>期間: <code>datetime="PT1H30M"</code>(1時間30分)、<code>datetime="P3D"</code>(3日間)</li>
</ul>
<p>この「期間」の書き方はISO 8601という国際規格の表記で、Pの後に日数(D)、Tの後に時分秒を続けます。ISO 8601 には年(Y)・月(M)の書き方もありますが、HTML の datetime の期間には年と月は使えません。</p>
<h4>どこで役に立つか</h4>
<p>検索エンジンはブログ記事の公開日をtime要素から読み取って検索結果に表示することがあり、ブラウザ拡張機能やカレンダーアプリが日時を自動認識してリマインダー登録を提案することもあります。見た目の自由さを保ちながら、機械にも親切にできる小さな一手間です。</p>`,

  "html-description-list": `
<h4>ulでもレイアウトは作れるのに、なぜdlを使うのか</h4>
<p>divやulにCSS Gridを組み合わせれば「用語」と「説明」を横に並べる見た目は再現できます。しかしそれは<strong>見た目が似ているだけ</strong>で、ブラウザやスクリーンリーダーにとっては「ただのリスト」でしかありません。dl/dt/ddを使うと、アクセシビリティツリー上で「これは説明のリストであり、この項目にはこの説明が対応している」という関係そのものが伝わります。見た目を作る前に、まず何のデータなのかを構造で表すのがHTMLの基本姿勢です。</p>
<h4>1対多・多対1もOK</h4>
<ul>
<li>1つのdtに複数のddを続けてもよい(今回の見本の「セマンティック」がこの例)</li>
<li>逆に複数のdtを並べてから1つのddで受けることも仕様上可能(例: 同じ意味を持つ複数の呼び方をまとめて説明する場合)</li>
</ul>
<h4>この見本のJavaScriptで学べること</h4>
<p>dtをクリックすると、その<code>nextElementSibling</code>を辿って「次のdtが現れるまでのdd」をすべて開閉しています。この「1つのdtに対してddが何個続くか分からない」という前提でループを書くテクニックは、dl特有の構造を扱うときによく使う形です。</p>`,

  "css-at-property": `
<h4>なぜ普通の--変数はアニメーションできないのか</h4>
<p>登録されていないカスタムプロパティは、CSSエンジンの内部では「トークン列(ただの文字の並び)」として扱われます。<code>red</code> から <code>blue</code> への「途中の色」を計算するには、まず値が「色である」と分かっている必要がありますが、未登録の--変数にはその情報がありません。だからtransition/animationに指定しても、0%地点の値からある瞬間に100%地点の値へ切り替わるだけで、中間状態が存在しないのです。</p>
<h4>@propertyがしていること</h4>
<ul>
<li><code>syntax</code> — 値の型を宣言する。<code>"&lt;angle&gt;"</code> <code>"&lt;color&gt;"</code> <code>"&lt;length&gt;"</code> <code>"&lt;percentage&gt;"</code> <code>"&lt;number&gt;"</code> のほか、<code>"small | medium | large"</code> のように取りうる値を列挙することもできる</li>
<li><code>inherits</code> — 子要素に継承させるかどうか。falseにすると、通常のCSSプロパティと同じく各要素で独立した値を持てる</li>
<li><code>initial-value</code> — その要素に一度も値を指定していないときの初期値。型に合わない値が来たときのフォールバックにもなる</li>
</ul>
<h4>JSから登録することもできる</h4>
<p><code>CSS.registerProperty({ name: "--angle", syntax: "&lt;angle&gt;", inherits: false, initialValue: "0deg" })</code> という書き方も可能で、内容は@propertyルールと同じです。ライブラリを作る場合など、条件によって登録するかどうかを分岐したい場面で使われます。</p>
<h4>実務での使いどころ</h4>
<p>グラデーションの角度や配色をなめらかに変えるボタン・ローディング表示のほか、デザインシステムでテーマカラーをJSで動的に切り替える際、切り替え瞬間の「パチッ」とした違和感をなくすのにも使われます。ただし型を厳密にする分、値の書き間違いに気づきやすくなる(=デバッグしやすくなる)という副次的な利点もあります。</p>`,

  "html-hidden-until-found": `
<h4>普通のhiddenとの違い</h4>
<p>真偽値として指定する通常の<code>hidden</code>属性は、内部的に<code>display: none</code>相当になり、要素もその中のテキストも「存在しないもの」として扱われます。ページ内検索(Ctrl+F / Cmd+F)は表示されているテキストしか探せないため、閉じたアコーディオンの中身などはヒットしません。<code>hidden="until-found"</code>はこの問題を解決するために追加された特別な値で、要素は見た目上非表示のままでも、ブラウザの検索エンジンやフラグメントナビゲーションからは「隠れているけれど検索可能な状態」として扱われます。</p>
<h4>beforematchイベントの役割</h4>
<p>検索や#フラグメントで一致した要素は、ブラウザによって自動的に<code>hidden</code>属性が取り除かれて表示されます。その「表示される直前」というタイミングで、対象の要素に対して<code>beforematch</code>イベントが1回だけ発火します。このイベントの中で、見出し側のボタンの<code>aria-expanded</code>を更新したり、開いた場所が分かるようにハイライトを付けたりする後処理を行うのが典型的な使い方です。</p>
<h4>自分でトグルするときの注意</h4>
<p>ユーザーがクリックでアコーディオンを開閉する場合、単純に<code>hidden</code>属性の有無を切り替えるだけでよく、閉じるときは<code>hidden</code>ではなく<code>hidden="until-found"</code>を指定し直す必要があります(そうしないと再度ページ内検索で見つけられなくなってしまいます)。この見本のJSでも、クリック時とbeforematch時で処理を分けてこの点を扱っています。</p>
<h4>対応状況について</h4>
<p><code>beforematch</code>イベント自体は2025年12月にBaseline入りしましたが、<code>hidden="until-found"</code>属性を含めた機能全体は、Safari 26.2 では一致した文字までスクロールしない不具合があって部分対応とされ、2026年12月時点で Baseline にもなっていません(Limited availability)。Firefox は 148 から対応しています。ただし<code>hidden</code>属性自体は古いブラウザにも昔からある属性なので、未対応環境では単に「ずっと非表示のまま」というだけの、安全なフォールバックになります。</p>`,

  "js-array-copy-methods": `
<h4>「破壊的」と「非破壊的」という2系統</h4>
<p>JavaScriptの配列メソッドは昔から、<code>sort()</code>・<code>reverse()</code>・<code>splice()</code>のように呼び出した配列そのものを直接書き換える「破壊的(mutating)」なものと、<code>map()</code>・<code>filter()</code>・<code>concat()</code>のように元の配列はそのままに新しい配列を返す「非破壊的(copying)」なものに分かれていました。並び替えや削除・挿入は破壊的な方法しかなく、元の配列を残したいときは<code>slice()</code>で手動コピーしてから操作するのが定番のテクニックでした。</p>
<h4>ES2023で追加された4つのコピー版</h4>
<ul>
<li><code>toSorted(比較関数)</code> — <code>sort()</code>のコピー版。並び替え済みの新しい配列を返す</li>
<li><code>toReversed()</code> — <code>reverse()</code>のコピー版。逆順にした新しい配列を返す</li>
<li><code>with(インデックス, 値)</code> — 指定した位置だけを差し替えた新しい配列を返す</li>
<li><code>toSpliced(開始位置, 削除件数, ...追加要素)</code> — <code>splice()</code>のコピー版。削除や挿入をした新しい配列を返す</li>
</ul>
<h4>対応状況</h4>
<p>4つとも2023年7月には主要ブラウザすべてで動作するようになっており、2026年9月時点でBaseline「Widely available(十分に普及)」の対応状況です。非常に古いブラウザしかサポートしない場合はcore-jsなどのポリフィルで補えます。</p>
<h4>なぜReactなどと相性がよいのか</h4>
<p>ReactやRedux、Vueのリアクティブなstateのように「同じ参照のまま中身だけ変える」のではなく「新しいオブジェクト/配列を作って置き換える」ことで変更を検知する仕組みでは、<code>sort()</code>のような破壊的メソッドをうっかり使うと、参照が変わらないために再描画が起きない、意図せず他の場所で参照している配列まで変わってしまう、といったバグの原因になりがちです。<code>toSorted()</code>などのコピー版を使えば、元のデータを安全に残したまま新しい状態を作れます。</p>`,
  "css-is-where-selectors": `
<h4>「セレクタリスト関数」という発想</h4>
<p>:is()と:where()は、CSS Selectors Level 4で追加された「セレクタリスト関数」です。カンマ区切りで複数のセレクタを渡すと、そのどれかにマッチする要素を選択できます。これまで <code>article h2, section h2, aside h2</code> のように親要素の種類ごとに子孫セレクタを繰り返し書いていた部分を、<code>:is(article, section, aside) h2</code> の1行にまとめられます。</p>
<h4>詳細度の計算方法の違い</h4>
<p><code>:is()</code>は「引数のうち最も詳細度が高いセレクタ」の詳細度を、そのままセレクタ全体の詳細度として引き継ぎます。たとえば<code>:is(#id, .class, div)</code>と書けば、実際にマッチしたのがdivであっても、id分の詳細度(1,0,0)を持つものとして扱われます。一方<code>:where()</code>は引数に何を書いても常に詳細度0です。この違いによって、同じ見た目のスタイルを書いても「あとから上書きしやすいかどうか」がまったく変わってきます。</p>
<h4>forgiving selector list(寛容なセレクタリスト)</h4>
<p>通常、カンマ区切りのセレクタリスト(例: <code>h1, h2, .unknown-pseudo</code>)では、ブラウザが理解できないセレクタが1つでも混ざっていると、ルール全体が無効になります。しかし:is()と:where()の引数リストは「forgiving(寛容)」に解釈され、理解できないセレクタが混ざっていても、そのセレクタだけが無視され、残りの有効なセレクタは引き続き機能します。ベンダープレフィックスや実験的な擬似クラスと組み合わせるときの安全策としても使われます。</p>
<h4>実務での使い分けの目安</h4>
<ul>
<li>デザインシステムやCSSリセットの「土台」となるスタイル → 上書きされることを前提に<code>:where()</code>(詳細度0)</li>
<li>コンポーネントの見た目の核となる、あまり上書きされたくないスタイル → <code>:is()</code>や通常のセレクタ</li>
<li>単に「複数の親パターンに同じ子孫セレクタを書きたいだけ」で詳細度を気にしない場面 → どちらでも良いが、意図を明確にするなら:where()を選んでおくと事故が少ない</li>
</ul>`,
  "js-promise-combinators": `
<h4>4つのコンビネータの違い</h4>
<ul>
<li><code>Promise.all</code>:全部成功したら結果の配列。1つでも失敗すると即座に失敗(残りの処理自体は止まらない)</li>
<li><code>Promise.allSettled</code>:全部が終わるまで待ち、<code>{status:"fulfilled", value}</code> か <code>{status:"rejected", reason}</code> の配列を返す。絶対に reject しない</li>
<li><code>Promise.race</code>:最初に決着(成功でも失敗でも)したものの結果を採用</li>
<li><code>Promise.any</code>:最初に成功したものを採用。全部失敗したときだけ AggregateError で失敗</li>
</ul>
<h4>並列で待つと速い</h4>
<p>互いに依存しない処理を <code>await a(); await b();</code> と順番に待つと時間が足し算になります。<code>await Promise.all([a(), b()])</code> なら、いちばん遅い処理の時間だけで済みます。</p>
<h4>タイムアウトの作り方</h4>
<p>本来の処理と、一定時間後に reject するタイマー用 Promise を <code>Promise.race</code> に渡すと、時間切れを表現できます。なお race は負けた側の処理を中断しないため、fetch なら AbortController と組み合わせるのが安全です。</p>`,
  "html-lazy-loading": `
<h4>lazy と eager</h4>
<p><code>loading</code> 属性の値は <code>eager</code>（既定。すぐ読み込む）と <code>lazy</code>（画面に近づくまで読み込みを遅らせる）の2つです。画像だけでなく <code>&lt;iframe&gt;</code>（地図や動画の埋め込みなど）にも使えます。</p>
<h4>使い分けの目安</h4>
<ul>
<li>ページを開いてすぐ見える画像（ヒーロー画像・ロゴなど）→ 付けない、または <code>eager</code></li>
<li>スクロールしないと見えない記事内画像・ギャラリー・下部の埋め込み → <code>loading="lazy"</code></li>
</ul>
<h4>レイアウトのズレを防ぐ</h4>
<p>lazy な画像は読み込まれるまで大きさが分からないので、<code>width</code> / <code>height</code> 属性か CSS の <code>aspect-ratio</code> で場所を確保しておきます。これを忘れると、スクロール中に画像が読み込まれた瞬間に下の内容がガクッと動いてしまいます。</p>
<h4>見本を試すときの注意</h4>
<p>読み込みを始める距離はブラウザや通信状況で変わり、画面のかなり手前から始まることもあります。見本では縦に長い画像を並べて違いが見えるようにしていますが、ブラウザによっては最初に多めに読み込まれる場合があります。</p>`,
  "css-subgrid": `
<h4>通常のネストしたグリッドとの違い</h4>
<p>カードの中で <code>display: grid</code> を指定しても、それは親とは無関係な新しい格子です。そのため「隣のカードの見出しが2行だったから、こちらの本文の開始位置も下げたい」といった連動はできませんでした。<code>subgrid</code> を使うと、子は親の行（または列）の線を共有するので、親のトラックのサイズが全カードの内容を踏まえて決まり、位置が自動で揃います。</p>
<h4>書き方の流れ</h4>
<ul>
<li>親：<code>grid-template-rows: auto 1fr auto</code> のように、カード1枚ぶんの行を定義する</li>
<li>子（カード）：<code>display: grid; grid-row: span 3; grid-template-rows: subgrid;</code></li>
<li>カードの子要素は、親から借りた3本の行に上から順に並ぶ</li>
</ul>
<h4>注意点</h4>
<p>subgrid にできるのは、グリッドアイテム自身が <code>display: grid</code> であるときだけです。また、行だけ・列だけと軸ごとに指定でき、片方だけ subgrid にして、もう片方は独自のトラックを持つこともできます。対応状況は MDN などで最新の情報を確認してください。</p>`,
  "css-linear-easing": `
<h4>linear() は「折れ線グラフ」</h4>
<p>横軸を時間(0%〜100%)、縦軸を進み具合(0〜1)にしたグラフを考えます。<code>linear(0, 0.25, 1)</code> は、時間0%で0、50%で0.25、100%で1の3点を直線でつないだ折れ線です。前半はゆっくり、後半は速く進みます。% を書かない点は、前後の点のあいだに等しい間隔で置かれます。</p>
<h4>% を2つ書くと「止まる」</h4>
<p><code>linear(0, 0.5 25% 75%, 1)</code> は、時間25%で0.5に着き、75%までは0.5のまま止まり、そこから1へ進みます。MDN では、これは <code>linear(0, 0.5 25%, 0.5 75%, 1)</code> と同じ意味だと説明されています。</p>
<h4>cubic-bezier() とのちがい</h4>
<ul>
<li><code>cubic-bezier()</code> は4つの数で決まる、1本のなめらかな曲線。山や谷を何度もくり返す形は作れない</li>
<li><code>linear()</code> は点の数に決まりがないので、何度も跳ねる形も作れる。そのかわり、点が少ないと角が目立つ</li>
</ul>
<h4>点はツールで作る</h4>
<p>バウンドのような点の並びを手で書くのは大変です。Chrome の開発者向け記事では、JavaScript の関数や SVG の曲線から linear() の値を作る「Linear Easing Generator」と、Chrome 114 からの開発者ツールの linear() エディタが紹介されています。</p>
<h4>対応していないブラウザでは</h4>
<p>CSS は、理解できない値の宣言を無視します。古いブラウザのために、先に <code>transition-timing-function: ease-out;</code> を書き、そのあとに linear() の宣言を書いておけば、対応していないブラウザでは ease-out で動きます。</p>`,
  "js-page-visibility": `
<h4>visibilityState と hidden</h4>
<p><code>document.visibilityState</code> は <code>"visible"</code> か <code>"hidden"</code> の文字、<code>document.hidden</code> は true か false です。MDN によると、visible は「少なくとも一部が見えているかもしれない」(しまわれていないウィンドウの、手前のタブ)という意味で、hidden は、タブが後ろにある・ウィンドウが最小化されている・画面が消えている、などの状態です。</p>
<h4>visibilitychange はいつ起きる?</h4>
<ul>
<li>ほかのタブに切り替えたとき・戻ったとき</li>
<li>ウィンドウを最小化したとき、スマホでほかのアプリに切り替えたとき</li>
<li>別のページへ移るとき、タブやブラウザを閉じるとき(hidden になる)</li>
</ul>
<p>イベントには新しい状態が入っていないので、中で <code>document.visibilityState</code> を読みます。</p>
<h4>focus / blur とのちがい</h4>
<p>blur は「ほかの場所にフォーカスが移った」というだけで、ページはまだ見えていることがあります(となりのウィンドウをクリックしたときなど)。「見えているか」を知りたいときは visibilitychange を使います。</p>
<h4>見えないタブのタイマーは遅くなる</h4>
<p>MDN によると、多くのブラウザは、後ろのタブの <code>requestAnimationFrame()</code> を呼ばず、<code>setTimeout()</code> などのタイマーの回数をしぼります。見本の「見ていた時間」が、タイマーの回数ではなく <code>performance.now()</code> の時刻の差で計っているのはそのためです。</p>
<h4>iframe の中では</h4>
<p>iframe は親のページと同じ見え方の状態になります。CSS の <code>display: none</code> で iframe をかくしても、visibilitychange は起きません。</p>
<h4>保存や記録は hidden のときに</h4>
<p>MDN では、hidden に変わる瞬間が「ページが確実に気づける最後のイベント」とされ、アクセスの記録などはここで <code>navigator.sendBeacon()</code>(ページを閉じても届くように、データを送っておく機能)を使って送る例が紹介されています。</p>`,

  "html-svg-icon-sprite": `
<h4>インライン SVG と、画像としての SVG</h4>
<p>SVG は <code>&lt;img src="star.svg"&gt;</code> のように画像として読み込むこともできます。ただし画像として読み込むと、ページの CSS は SVG の中まで届きません。HTML の中に <code>&lt;svg&gt;</code> を直接書くインライン SVG なら、CSS の <code>color</code> や <code>:hover</code> で色を変えられます。</p>
<h4>symbol は「ひな形」、use は「呼び出し」</h4>
<p>MDN によると、<code>&lt;symbol&gt;</code> は <code>&lt;use&gt;</code> から呼ばれるための絵のひな形で、それだけでは描かれません。<code>&lt;use&gt;</code> は、href で指した要素を、外からは見えない場所に複製して、その場に貼りつけたように表示します。同じ絵を何十か所に置いても、絵の中身(path の座標)は1回書くだけですみます。</p>
<h4>viewBox と大きさ</h4>
<p><code>viewBox="0 0 24 24"</code> は「この絵は、横 24・縦 24 の座標で描いた」という意味です。表示する大きさ(width と height)がちがっても、ブラウザがこの範囲を枠いっぱいに合わせて拡大・縮小します。MDN によると、<code>&lt;use&gt;</code> の width と height は、呼び出す先が <code>&lt;svg&gt;</code> か <code>&lt;symbol&gt;</code> のように viewBox を持つときだけ効きます。見本では、外側の <code>&lt;svg class="icon"&gt;</code> の大きさを CSS の <code>1.2em</code> にして、文字の大きさに合わせています。</p>
<h4>currentColor のしくみ</h4>
<p><code>currentColor</code> は「いまの color の値」という意味のキーワードです。MDN では、fill や stroke に currentColor を書くと、受けついだ color の値が使われると説明されています。ボタンの <code>color</code> を変えると、中のアイコンの線や塗りも同じ色になります。</p>
<h4>アクセシビリティ</h4>
<p>MDN では、飾りのアイコンには <code>aria-hidden="true"</code> を付けて、支援技術(スクリーンリーダーなど)から隠すとよいとされています。ただし、フォーカスできる要素(ボタンそのものなど)や、その親には付けてはいけません。見本でも、aria-hidden を付けているのはボタンの中の <code>&lt;svg&gt;</code> だけです。アイコンだけで文字のないボタンには、<code>aria-label</code> で名前を付けます。</p>
<h4>ほかのファイルの SVG を呼ぶときは</h4>
<p><code>&lt;use href="icons.svg#icon-star"&gt;</code> のように、別のファイルの中のアイコンも呼べます。ただし MDN によると、ブラウザは &lt;use&gt; に同一オリジンポリシーを当てはめることがあり、別のオリジン(別のサイト)のファイルは読み込まれないことがあります。アイコンのファイルは、自分のサイトに置きましょう。</p>`,


  "css-length-units": `
<h4>絶対単位と相対単位</h4>
<p>MDN では、長さの単位を2つに分けています。<strong>絶対単位</strong>は、ほかの何にも合わせない単位で、cm・mm・in・pt・px などがあります。印刷向けのものが多く、画面でよく使うのは <code>px</code> だけです。<strong>相対単位</strong>は、文字の大きさや、表示されている範囲の大きさなど、ほかのものを基準にする単位です。基準が変わると、いっしょに大きさが変わります。</p>
<h4>px は「画面の点1つ」とは限らない</h4>
<p>CSS の px は CSS ピクセルと呼ばれ、MDN によると <code>1px = 1in / 96</code>(1インチの96分の1)です。昔からの画面では、ちょうど画面の点1つ分ですが、高い解像度の画面や印刷では、1px が点いくつ分にもなります。だから、高い解像度のスマホでも、文字が小さくなりすぎずにすみます。</p>
<h4>em と rem のちがい</h4>
<p><code>em</code> は、その要素の文字の大きさが基準です。見本で、親の箱の文字を 20px にすると、<code>8em</code> のバーは 20 × 8 = 160px になります。ただし MDN によると、<code>font-size</code> そのものに em を書いたときは、親から受けついだ文字の大きさが基準になります。そのため、<code>font-size: 1.2em</code> を入れ子にすると、1.2 × 1.2 × 1.2 … と大きくなっていきます。見本の下のリストで確かめられます。</p>
<p><code>rem</code> は、ルート要素(ふつうは <code>&lt;html&gt;</code>)の文字の大きさが基準です。入れ子にしても大きさが積み重なりません。MDN によると、ブラウザの初めの文字の大きさは 16px のことが多いものの、使う人の設定で変わることがあります。文字の大きさを rem で書いておくと、ブラウザで「文字を大きく」と設定した人には、ページ全体が大きく表示されます。</p>
<h4>% と vw・vh</h4>
<p><code>%</code> は、何か別の大きさに対する割合です。MDN の学習ページによると、<code>width</code> に書いた % は親の幅に対する割合で、<code>font-size</code> に書いた % は親の文字の大きさに対する割合です。</p>
<p><code>vw</code> と <code>vh</code> は、ビューポートの幅と高さの 1% です。<code>100vw</code> なら、表示されている範囲の幅いっぱいです。見本は枠(iframe)の中で動いているので、見本の vw は、ブラウザの窓ではなく、見本の枠の幅が基準になります。</p>
<h4>スマホの画面の高さには svh・lvh・dvh</h4>
<p>スマホでは、スクロールするとアドレスバーが出たり消えたりして、表示される高さが変わります。MDN によると、<code>svh</code> はアドレスバーなどが出ているときの小さい高さ、<code>lvh</code> は消えているときの大きい高さ、<code>dvh</code> はそのときどきの高さが基準です。dvh はスクロール中に変わるので、レイアウトがずれたり、処理が重くなったりすることがある、と MDN は注意しています。</p>
<h4>0 には単位がいらない</h4>
<p>長さが 0 のときは、<code>margin: 0;</code> のように単位を省略できます。0px も 0em も、同じ 0 だからです。</p>`,

  "js-promise-with-resolvers": `
<h4>これまでの書き方</h4>
<p><code>new Promise()</code> に渡す関数(executor と呼ばれます)は、その場ですぐに呼ばれ、引数として resolve と reject を受け取ります。この2つはかっこの中でしか使えないので、外から決着させたいときは、次のように外に変数を用意していました。</p>
<pre><code>let resolve, reject;
const promise = new Promise((res, rej) =&gt; {
  resolve = res;
  reject = rej;
});</code></pre>
<p>MDN によると、<code>Promise.withResolvers()</code> はこれと「まったく同じ」働きで、<code>const { promise, resolve, reject } = Promise.withResolvers();</code> の1行ですみます。let を使わないので、あとからうっかり入れ替えてしまう心配も減ります。</p>
<h4>どんなときに便利?</h4>
<p>MDN では、くり返し起きるイベント・ストリーム(データが少しずつ届く流れ)・キュー(順番待ちの列)のように、Promise を作る場所と決着させる場所が離れているときに役立つ、と説明されています。見本の①は「ダイアログのボタン」、②は「次へボタン」、③は「タイマー」が、それぞれ別の場所から Promise を決着させています。</p>
<h4>一度決まったら変わらない</h4>
<p>Promise は、まだ決まっていない状態(pending)から、成功(fulfilled)か失敗(rejected)のどちらかに一度だけ変わります。そのあとで resolve や reject を呼んでも、何も起きません。見本の①で Esc キーを押すと、cancel イベントで <code>answer(false)</code> が呼ばれますが、もし2回呼ばれても結果は変わりません。</p>
<h4>待たせっぱなしに注意</h4>
<p>resolve も reject も呼ばれないと、await はずっと待ったままになります。エラーにもならないので、気づきにくいバグです。見本の③のように、時間切れのタイマーで reject するなど、「必ずどちらかで終わる」道を用意しておくと安心です。</p>
<h4>Promise 以外にも使える</h4>
<p>MDN によると、<code>withResolvers()</code> は Promise を継承したクラス(サブクラス)でも使えます。そのクラスのコンストラクターが、resolve と reject を受け取る関数を1つ受け取る形になっていれば、そのクラスの Promise と関数が返ってきます。</p>`,

  "css-offset-path": `
<h4>3つのプロパティの役わり</h4>
<p>MDN の「CSS motion path」のページでは、<code>offset-path</code>・<code>offset-distance</code>・<code>offset-rotate</code>・<code>offset-anchor</code>・<code>offset-position</code> と、まとめて書ける <code>offset</code> が並んでいます。まずおぼえたいのは次の3つです。</p>
<ul>
<li><code>offset-path</code>:道すじ(どこを通るか)。初期値は <code>none</code> で、そのときは道をたどらず、ふつうの位置に置かれます</li>
<li><code>offset-distance</code>:道の上のどこにいるか。<code>0%</code> がはじめ、<code>100%</code> がおわり</li>
<li><code>offset-rotate</code>:どちらを向くか。初期値の <code>auto</code> は道の向きに合わせて回ります</li>
</ul>
<p>MDN によると、<code>offset-path</code> は道すじを決めるだけで、道の上の正確な位置は <code>offset-distance</code> で決まります。だから、アニメーションさせるのは <code>offset-distance</code> のほうです。</p>
<h4>path() の書き方は SVG と同じ</h4>
<p><code>path()</code> の中の文字は、SVG の <code>&lt;path&gt;</code> の <code>d</code> 属性と同じ書き方です。見本の道すじは次の意味です。</p>
<pre><code>M 20 170              … (20, 170) に移動して書きはじめる
C 60 10, 150 10, 160 100 … 2つの制御点で曲げながら (160, 100) まで(3次ベジェ曲線)
S 260 190, 300 30     … 前の曲がり方をなめらかにつないで (300, 30) まで</code></pre>
<p>ほかにも、<code>L</code>(まっすぐな線)、<code>Q</code>(制御点が1つの曲線)、<code>A</code>(円弧)、<code>Z</code>(はじめの点にもどって閉じる)などがあります。道すじは目に見えないので、見本のように同じ <code>d</code> を SVG でも描いておくと、まちがいに気づきやすくなります。</p>
<h4>offset-rotate の値</h4>
<p>MDN では、<code>auto</code>(道の向きに合わせる。初期値)、<code>90deg</code> のような角度(道に関係なく、いつも同じ角度)、<code>auto 45deg</code>(道の向きに、さらに角度を足す)、<code>reverse</code>(<code>auto</code> と逆向き。<code>auto 180deg</code> と同じ)が説明されています。見本の矢印は右向きの形なので、<code>auto</code> にすると、進む方向を指しながら走ります。</p>
<h4>path() 以外の道すじ</h4>
<p>MDN の offset-path のページでは、<code>ray()</code>(ある点から決めた角度にのびる線)、<code>url()</code>(SVG の図形を id で指す)、<code>circle()</code> や <code>polygon()</code> などの基本の図形も道すじにできると説明されています。ただし、一部の値はブラウザによって対応がちがうことがあると注意書きがあるので、使う前に MDN の対応表で確かめましょう。</p>
<h4>動きが苦手な人への配慮</h4>
<p>ずっと動きつづけるアニメーションは、人によっては気分が悪くなることがあります。見本では <code>@media (prefers-reduced-motion: reduce)</code> で、OS で「動きを減らす」設定をしている人には、自動のアニメーションを止めて、道のまん中(<code>offset-distance: 50%</code>)に置いています。</p>`,

  "html-wbr-soft-hyphen": `
<h4>なぜ長い URL ははみ出すの?</h4>
<p>ブラウザは、行を折り返してもよい場所(折り返しの候補)を、文字の種類から決めています。英語などの文章では、おもに空白が候補になります。空白のない <code>https://example.com/documents/...</code> のような URL は、全体が1つの長い単語のように扱われるので、箱がせまいと折り返す場所が見つからず、右へはみ出します。スマホの画面や、表のせまい列で起きやすい問題です。</p>
<h4>&lt;wbr&gt; のはたらき</h4>
<p><code>&lt;wbr&gt;</code> は、ふだんは折り返さない場所に「ここで折り返してもよい」という候補を1つ足す要素です。MDN によると、中身を持たない要素で、終わりのタグは書きません。属性は、すべての要素に使える共通の属性(グローバル属性)だけです。</p>
<ul>
<li>幅に余裕があれば、何も起きません(見た目は変わりません)</li>
<li>幅が足りないときだけ、そこで行が変わります</li>
<li>MDN では、U+200B(幅のない空白)のようにふるまうと説明されています</li>
<li>折り返しても、ハイフン(-)は付きません</li>
</ul>
<p>MDN の例では、Yahoo のスタイルガイドにならって、URL の <code>.</code> や <code>/</code> の<strong>前</strong>に <code>&lt;wbr&gt;</code> を入れています。こうすると、次の行が <code>/documents</code> のように記号から始まるので、「URL が続いている」と読み手に伝わります。</p>
<h4>&amp;shy;(ソフトハイフン)のはたらき</h4>
<p><code>&amp;shy;</code> は、U+00AD という見えない文字です。MDN の hyphens のページによると、ふだんは見えず、そこで単語が折り返されたときだけハイフンが表示されます。英語の本のように、単語の途中で切ったことをハイフンで示したいときに向いています。</p>
<p>CSS の <code>hyphens</code> の初期値は <code>manual</code> で、このときは <code>&amp;shy;</code> や、見えるハイフン(U+2010)の場所だけで単語を分けます。<code>hyphens: none</code> にすると、これらの場所でも分けなくなります。<code>hyphens: auto</code> は、ブラウザが自分で分ける場所を選ぶ指定で、MDN によると、<code>lang</code> 属性で言語が指定されていて、その言語の辞書をブラウザが持っているときだけ働きます。</p>
<h4>CSS の overflow-wrap と、どう使い分ける?</h4>
<p>MDN によると、<code>overflow-wrap: anywhere</code> と <code>overflow-wrap: break-word</code> は、ほかに折り返せる場所がなく、はみ出しそうなときだけ、文字のどこででも折り返させます。ハイフンは付きません。2つのちがいは、要素の「いちばん小さくできる幅」(min-content)を計算するときに、その折り返しを数に入れるかどうかだけです。<code>anywhere</code> は数に入れるので、<code>width: min-content</code> の箱やせまい表の列も細くなれます。</p>
<ul>
<li>折り返す位置を自分で決めたい(読みやすい区切りで切りたい) → <code>&lt;wbr&gt;</code> や <code>&amp;shy;</code></li>
<li>中身をあらかじめ決められない(ユーザーが入力した文、CMS の記事など) → CSS の <code>overflow-wrap</code></li>
</ul>
<p>どちらか一方だけでなく、記事の本文には <code>overflow-wrap: anywhere</code> を付けておき、よく出る長い URL やファイル名には <code>&lt;wbr&gt;</code> を入れる、のように組み合わせることもできます。</p>`,
  "js-json-stringify-parse": `
<h4>なぜ、わざわざ「文字」にするの?</h4>
<p>JavaScript のオブジェクトは、ページが開いているあいだだけ、ブラウザのメモリの中にあるデータです。ページを閉じると消えますし、そのままの形でサーバーへ送ることもできません。そこで、データを決まった書き方の文字に直して、保存したり送ったりします。この「データを文字の形に直すこと」をシリアライズ(直列化)と呼びます。JSON は、そのためによく使われる書き方の1つです。</p>
<ul>
<li><code>localStorage</code> は文字しか保存できないので、配列やオブジェクトは JSON にしてから入れます</li>
<li><code>fetch()</code> でサーバーにデータを送るときも、本文(body)を <code>JSON.stringify()</code> で文字にすることが多いです</li>
<li>サーバーから返ってきた JSON は、<code>response.json()</code> や <code>JSON.parse()</code> でオブジェクトにもどします</li>
</ul>
<h4>JSON の書き方の決まり</h4>
<p>JSON は JavaScript のオブジェクトに似ていますが、決まりはもっときびしくなっています。MDN の JSON.parse のページでは、次のような書き方は SyntaxError になると説明されています。</p>
<ul>
<li>文字を一重引用符(<code>'</code>)でかこむ。JSON では必ず二重引用符(<code>"</code>)を使います</li>
<li>配列やオブジェクトの最後の要素のうしろに、カンマを書く(<code>[1, 2, 3, ]</code>)</li>
</ul>
<p>キー(名前)も必ず <code>"title"</code> のように二重引用符でかこみます。JavaScript のように <code>{title: "買い物"}</code> とは書けません。</p>
<h4>stringify で、すがたが変わるもの</h4>
<p>MDN の JSON.stringify のページによると、JSON で表せない値は、次のようにあつかわれます。</p>
<ul>
<li><code>undefined</code>・関数・Symbol は、オブジェクトの値なら<strong>消え</strong>、配列の要素なら <code>null</code> になります(配列の数がずれないようにするため)</li>
<li><code>NaN</code> と <code>Infinity</code> は <code>null</code> になります</li>
<li><code>Date</code> は <code>toJSON()</code> を持っていて、<code>toISOString()</code> の文字(例: <code>"2026-12-17T00:00:00.000Z"</code>)になります。最後の <code>Z</code> は UTC(世界の基準の時刻)を表します。見本で日本時間の 9:00 を入れると、9時間引かれて 00:00 と書かれるのはこのためです</li>
<li><code>Map</code> や <code>Set</code> は、自分のプロパティを持たないので <code>{}</code> になり、中身は残りません</li>
<li>自分自身を指すような、輪になった(循環参照の)オブジェクトや、BigInt(とても大きな整数)をわたすと、TypeError になります</li>
</ul>
<p>JSON.parse でもどすと、<code>Date</code> だったものも、ただの文字のままです。<code>Date</code> として使いたいときは、もどしたあとで <code>new Date(文字)</code> にするか、見本のように reviver を使います。</p>
<h4>replacer と space(stringify の2つめ・3つめの引数)</h4>
<p>2つめの引数 replacer に<strong>配列</strong>をわたすと、そこに書いたキーだけが入ります。<strong>関数</strong>をわたすと、1つ1つの値について呼ばれ、返した値が使われます。<code>undefined</code> を返すと、その値は入りません。パスワードのような、送りたくない項目を外すときなどに使えます。</p>
<p>3つめの引数 space は字下げです。数字なら、その数の空白で字下げします(MDN によると10まで)。<code>"\\t"</code> のような文字もわたせます。字下げすると人には読みやすくなりますが、文字の数はふえます。</p>
<h4>reviver(parse の2つめの引数)</h4>
<p>reviver は、もどすときに1つ1つの値について呼ばれる関数で、<code>(key, value)</code> を受け取ります。MDN によると、いちばん深いところから順に呼ばれ、最後にいちばん外側の値が、キーが空の文字 <code>""</code> で呼ばれます。返した値がもとの値の代わりになり、<code>undefined</code> を返すと、そのプロパティは消えます。そのため、変えない値は<strong>必ずそのまま返す</strong>必要があります。</p>
<h4>こわさないための使い方</h4>
<p>サーバーや、ユーザーの入力、<code>localStorage</code> から来た文字は、いつも正しい JSON とはかぎりません。<code>JSON.parse()</code> は <code>try...catch</code> でかこみ、読めなかったときにどうするか(初期値を使う、など)を決めておきましょう。</p>`,
  "css-gradients-basic": `
<h4>グラデーションは「色」ではなく「画像」</h4>
<p>見た目は色のようですが、CSS の中では <code>url("photo.jpg")</code> と同じ「画像」のなかまです。だから <code>background-color: linear-gradient(...)</code> と書いても効きません。<code>background-image</code> か <code>background</code> に書きます。</p>
<p>ただし、写真とちがって、グラデーションには決まった大きさがありません。MDN によると、付けた要素の大きさに合わせて描かれます。<code>background-size</code> で小さな大きさを決めれば、その大きさの絵がタイルのように並びます。見本の水玉と市松模様は、この性質を使っています。</p>
<h4>linear-gradient() — 向きの決め方</h4>
<ul>
<li>何も書かないと、上から下(<code>to bottom</code>、<code>180deg</code> と同じ)</li>
<li><code>to right</code> や <code>to bottom right</code> のように、行き先を言葉で書ける</li>
<li>角度なら、<code>0deg</code> が上向き(下から上)で、数字がふえると時計回りに回る。<code>90deg</code> は左から右</li>
</ul>
<h4>radial-gradient() — 形・大きさ・中心</h4>
<p>何も書かないと、箱の形に合わせただ円(ellipse)になり、中心は箱のまん中、大きさは「いちばん遠い角まで」(<code>farthest-corner</code>)です。まん丸にしたいときは <code>circle</code>、中心を動かしたいときは <code>at 25% 75%</code> のように書きます。</p>
<pre><code>background: radial-gradient(circle closest-side at 25% 75%, gold, tomato);</code></pre>
<h4>conic-gradient() — 回りながら変わる</h4>
<p>時計の12時の位置から始まり、時計回りに色が変わります。始まりの向きは <code>from 45deg</code>、中心は <code>at</code> で変えられます。色の位置は、長さ(px)ではなく、角度や % で書きます。1周が <code>360deg</code>、つまり <code>100%</code> です。</p>
<p>radial と名前が似ていて迷いやすいのですが、<strong>radial は中心から外へ</strong>進むにつれて、<strong>conic は中心のまわりを回る</strong>につれて色が変わる、と覚えると区別できます。</p>
<h4>カラーストップ — 色をどこに置くか</h4>
<pre><code>linear-gradient(red, gold, blue)            /* 0%・50%・100% に置かれる */
linear-gradient(red 0%, gold 20%, blue)     /* 金色を早めに出す */
linear-gradient(red 50%, blue 50%)          /* 同じ位置 = くっきり分かれる */
linear-gradient(red 0% 50%, blue 50% 100%)  /* 上と同じ見た目を、範囲で書く */
linear-gradient(red, 20%, blue)             /* 色だけ省くと、まざる中間点を動かせる */</code></pre>
<p>見本の円グラフは、<code>conic-gradient()</code> に「0% から 50% はピンク、50% から 80% は青、80% から先は黄色」と範囲で書いただけです。</p>
<h4>repeating- — くり返す</h4>
<p><code>repeating-linear-gradient()</code> などは、最初の色の位置から最後の色の位置までを1回分として、くり返します。最後の位置を書かないと 100% までが1回分になるので、linear と conic ではくり返しが見えません。<code>20px</code> や <code>20%</code> のように、終わりの位置を必ず書きましょう。</p>
<h4>重ねる — 先に書いたものが上</h4>
<p><code>background</code> には、カンマで区切っていくつも画像を書けます。<strong>先に書いたものが上</strong>に重なるので、上の層には <code>transparent</code>(透明)や半透明の色を入れて、下が見えるようにします。見本の「夕やけ」は、黒から透明へのグラデーションを上に重ねて、白い文字を読みやすくしています。写真の上に文字をのせるときにも使える書き方です。</p>
<h4>大事なことは、文字でも書く</h4>
<p>MDN は、背景の画像は画面を読み上げるソフト(スクリーンリーダー)に伝わらないため、円グラフを conic-gradient() だけで作るのは正しいやり方ではない、と注意しています。見本のように、数字を文字でも書いておけば、見えない人にも、色の区別がつきにくい人にも伝わります。</p>`,
  "html-dialog-closedby": `
<h4>ダイアログの閉じ方は、大きく3種類</h4>
<p>MDN は、ダイアログが閉じるきっかけを3つに分けて説明しています。</p>
<ul>
<li><strong>外側のクリックやタップ</strong>(light dismiss = ライトディスミス。「軽く閉じる」という意味)</li>
<li><strong>機器ごとに決まった「閉じる」操作</strong>。パソコンなら Esc キー、スマホなら「戻る」の操作など</li>
<li><strong>作った人が用意した方法</strong>。<code>close()</code> を呼ぶボタンや、<code>&lt;form method="dialog"&gt;</code> の送信など</li>
</ul>
<p><code>closedby</code> は、このうちどこまでを許すかを選ぶ属性です。<code>any</code> は3つとも、<code>closerequest</code> は下の2つ、<code>none</code> はいちばん下だけです。下の1つは、どの値でも使えます。</p>
<h4>書かなかったときは、開き方で変わる</h4>
<p>属性がないときや、まちがった値を書いたときは「Auto(自動)」という状態になります。<code>showModal()</code> で開いたダイアログは <code>closerequest</code> と同じ、それ以外(<code>show()</code> や <code>open</code> 属性)で開いたダイアログは <code>none</code> と同じです。これまでの「モーダルは Esc で閉じるけれど、外側を押しても閉じない」という動きは、この決まりのとおりです。</p>
<h4>これまでの JS と、くらべてみる</h4>
<p>見本の JS の最後にある代わりの処理が、今まで必要だった書き方です。うしろの幕(<code>::backdrop</code>)を押したときも、クリックの相手は <code>&lt;dialog&gt;</code> 自身になります。そこで、押された位置がダイアログの四角の中か外かを計算していました。<code>closedby="any"</code> なら、この計算がまるごといりません。</p>
<pre><code>&lt;dialog closedby="any"&gt; … &lt;/dialog&gt;</code></pre>
<h4>閉じたあとの処理は close イベントにまとめる</h4>
<p>閉じ方がふえると、「閉じるボタンの click」にだけ書いた片づけの処理は、外側のクリックや Esc のときに動きません。どの閉じ方でも届く <code>close</code> イベントに書けば、もれがなくなります。見本では、<code>close(答え)</code> でわたしたボタンの <code>value</code> が入る <code>returnValue</code> を見て、ボタンで閉じたかどうかを分けています。前の答えが残らないように、開く前に空にしているところもポイントです。</p>
<h4>どの値を選ぶ?</h4>
<ul>
<li><code>any</code>: お知らせ、画像の拡大など、閉じても困らないもの</li>
<li><code>closerequest</code>: 入力のあるフォームなど、外側をうっかり押して消えると困るもの</li>
<li><code>none</code>: 必ずどちらかを選んでほしい場面だけ</li>
</ul>
<p>MDN は、キーボードを使う人は Esc キーでモーダルが閉じることを期待している、と書いています。<code>none</code> はその期待に反するので、本当に必要なときだけにしましょう。また、どの値でも、<strong>目に見える閉じるボタン</strong>を用意するのがいちばん確実です。</p>
<h4>対応しているブラウザ</h4>
<p>MDN の対応データでは、Chrome と Edge が 134、Firefox が 141、Safari が 27.3 からで、2026年12月に Baseline(Newly available)になりました。まだ新しいので、古いブラウザでは属性が無視され、外側を押しても閉じないだけになります。同じデータには、タッチ操作で外側を押したときに、そのタッチがうしろの要素にも伝わってしまう問題(Chrome は 154 で解決、Firefox は未解決)も書かれています。</p>`,
  "js-request-animation-frame": `
<h4>「次の1回」だけを頼む命令</h4>
<p><code>requestAnimationFrame()</code> は、くり返しの命令ではありません。次に画面を描きかえる前に、1回だけ関数を呼んでもらう予約です。だから、動かし続けるには、呼ばれた関数の中でもう一度予約します。</p>
<pre><code>function tick(timestamp) {
  // 位置を少し変える
  requestAnimationFrame(tick); // 次の1回を頼む
}
requestAnimationFrame(tick);   // 最初の1回を頼む</code></pre>
<h4>setInterval とのちがい</h4>
<p><code>setInterval(関数, 16)</code> でも似たことはできますが、こちらは時計だけを見ていて、画面の描きかえとは無関係に動きます。描きかえの間に2回動いたり、1回も動かなかったりすると、動きがガタガタして見えます。<code>requestAnimationFrame()</code> なら、画面の描きかえに合わせて呼ばれます。</p>
<h4>なぜ「1回ごとに 2px」ではだめなの?</h4>
<p>MDN は、進み具合の計算には必ず <code>timestamp</code>(または、いまの時刻を知るほかの方法)を使うように、と警告しています。使わないと、描きかえの多い画面ほど速く動いてしまうからです。1秒に進む距離をくらべてみましょう。</p>
<ul>
<li>1回ごとに 2px: 60回なら 120px、120回なら 240px、10回なら 20px</li>
<li>120px × たった秒数: 何回に分けても、1秒で 120px</li>
</ul>
<p>見本の B は、回数が少ないと動きはカクカクしますが、速さは変わりません。ゲームでも使われる考え方です。</p>
<h4>timestamp は「いまの時刻」の目安</h4>
<p>わたされる数字は、ページを開いたころを 0 とするミリ秒です。同じ回に呼ばれた関数には、どれも同じ値がわたされるので、たくさんのものを動かしても時間がずれません。見本では、最初の1回は時刻を覚えるだけにして、そこから差を計算しています。</p>
<h4>止め方と、番号のあつかい</h4>
<p>返ってくる番号を <code>cancelAnimationFrame()</code> にわたすと、予約を取り消せます。MDN は、番号の値をあてにしないこと、「予約なし」の目印には 0 ではなく <code>null</code> を使うことをすすめています。見本の <code>requestId</code> もそうしています。</p>
<h4>動きが苦手な人のために</h4>
<p>画面の動きで、めまいや吐き気が起きる人がいます。そのため、OS には「動きを減らす」設定があります。CSS のメディアクエリは設定の変化に自動で合わせてくれますが、JS で作った動きは自分で止める必要があります。見本では <code>matchMedia("(prefers-reduced-motion: reduce)")</code> で調べ、設定がある人には自動で始めず、途中で設定が変わったら止めています。</p>
<h4>いつ使う?</h4>
<p>ボタンの色を変える、ふわっと出す、といった決まった動きなら、CSS の transition や @keyframes のほうが短く書けます。<code>requestAnimationFrame()</code> が向いているのは、Canvas のゲームや、数字を数え上げる表示のように、毎回の計算が必要なものです。</p>`,
  "css-user-invalid": `
<h4>:invalid は「今の値」だけを見ている</h4>
<p>入力欄に <code>required</code> や <code>type="email"</code>、<code>min</code> / <code>max</code> を書くと、ブラウザが値を自動でチェックします(制約検証)。<code>:invalid</code> は、そのチェックで「合っていない」欄に当てはまります。空の必須欄は、ページを開いた瞬間から「合っていない」ので、すぐに当てはまります。</p>
<p>web.dev の解説も、この点を問題としてあげています。<code>:invalid</code> だけで色を付けると、まだ何も入れていない人に「まちがっています」と伝えてしまうからです。</p>
<h4>:user-invalid は「さわったかどうか」も見る</h4>
<p>MDN の説明では、<code>:user-invalid</code> は、値が条件に合わない欄のうち、<strong>使う人がさわったあと</strong>のものに当てはまります。また、送信しようとしたときから、次にその欄をさわるまでの間も当てはまります。だから、空のまま「登録する」を押すと、さわっていない欄も赤くなります。</p>
<ul>
<li><code>:invalid</code>: 条件に合わない(さわったかは関係ない)</li>
<li><code>:user-invalid</code>: 条件に合わない + さわった(または送信しようとした)</li>
<li><code>:user-valid</code>: 条件に合う + さわった</li>
</ul>
<p>web.dev の解説では、「しっかりさわったあと」に当てはまる、と書かれています。1文字打つたびに変わるのか、欄をはなれたときに変わるのかは、見本の下の表で確かめてみましょう。</p>
<h4>メッセージも CSS で出し分ける</h4>
<p>見本では、入力欄のすぐうしろに <code>&lt;small class="hint"&gt;</code> を置き、ふだんは <code>display: none</code> でかくしています。<code>input:user-invalid + .hint</code> は「:user-invalid の入力欄のすぐ次にある .hint」という意味なので、まちがっている欄のメッセージだけが出ます。</p>
<pre><code>.hint { display: none; }
input:user-invalid + .hint { display: block; }</code></pre>
<p>赤い色だけだと、色の見分けがむずかしい人には伝わりません。文字のメッセージを付けるのが大切です。</p>
<h4>JavaScript でも同じ状態を調べられる</h4>
<p><code>element.matches(":user-invalid")</code> と書くと、その要素が今当てはまるかを <code>true</code> / <code>false</code> で返します。使えないブラウザでは、知らないセレクターとしてエラーになるので、見本では <code>try...catch</code> でかこんでいます。</p>
<h4>対応しているブラウザ</h4>
<p>MDN では Baseline の「Widely available」で、2023年11月から主なブラウザで使えるとされています。仕様は、HTML の仕様と Selectors Level 4(セレクターの仕様)に書かれています。</p>`,
  "html-tabindex": `
<h4>Tab キーで動く「順番」は、どう決まる?</h4>
<p>Tab キーを押すと、ブラウザはフォーカスできる要素を順番にたどります。何も指定していなければ、その順番は HTML に書いた順番です。MDN によると、<code>&lt;a href&gt;</code>・<code>&lt;button&gt;</code>・<code>&lt;input&gt;</code>・<code>&lt;select&gt;</code>・<code>&lt;textarea&gt;</code> などは、もとから <code>tabindex="0"</code> と同じようにあつかわれます。なので、これらにわざわざ <code>tabindex="0"</code> を書く必要はありません。</p>
<h4>3種類の値</h4>
<ul>
<li><strong>0</strong>: Tab で止まる。順番は HTML の書く順番どおり。</li>
<li><strong>-1</strong>(マイナスの数): Tab では止まらない。でも JavaScript の <code>focus()</code> やクリックでフォーカスできる。マイナスなら -1 でなくても同じ働きですが、ふつうは -1 と書きます。</li>
<li><strong>1 以上</strong>(最大 32767): 数の小さい順に、0 の要素より先に回ってくる。同じ数どうしは HTML の順番。</li>
</ul>
<h4>見本の「3. 正の数」で何が起きた?</h4>
<p>「C(tabindex="1")」をクリックしてから Tab を押すと、となりの A ではなく、左の「B(tabindex="2")」へ動きます。もう一度押すと、こんどはいちばん上の button へ飛びます。Tab の順番は「1 → 2 → … → 0 の要素(HTML の順番)」なので、C(1)の次は B(2)、その次は 0 の要素の先頭、というわけです。見た目の順番とはまったくちがいます。</p>
<p>見た目の順番と Tab の順番がずれると、キーボードで操作する人は、いまどこにいるのか分からなくなります。MDN は、正の数を使わず、HTML を正しい順番で書くように勧めています。CSS の flex の order などで見た目の順番だけを入れかえることも、同じ理由ですすめられていません。</p>
<h4>-1 は「目を向けてほしい場所」に使う</h4>
<p>フォームを送ってエラーになったとき、エラーメッセージを出すだけでは、スクリーンリーダーを使う人や、画面の別の場所を見ている人は気づかないことがあります。見本では、エラーの <code>div</code> に <code>tabindex="-1"</code> を付けておき、出すときに <code>error.focus()</code> でフォーカスを移しています。Tab の順番には入らないので、ふだんのキーボード操作のじゃまにはなりません。</p>
<pre><code>&lt;div id="error" tabindex="-1" hidden&gt;メールアドレスが入っていません。&lt;/div&gt;

error.hidden = false;
error.focus();</code></pre>
<h4>div をボタンにしない</h4>
<p><code>&lt;div tabindex="0"&gt;</code> は Tab で止まるようになりますが、それだけです。MDN は、こうした要素はアクセシビリティツリー(スクリーンリーダーなどにわたされる、ページの部品の一覧)に「ボタン」として出てこないので、支援技術から操作できないと書いています。Enter キーやスペースキーで押せるようにするのも、自分で書かなければなりません。押せるものは <code>&lt;button&gt;</code>、移動するものは <code>&lt;a href&gt;</code> を使えば、こうしたことはブラウザがやってくれます。</p>
<h4>JavaScript から読む・変える</h4>
<p><code>element.tabIndex</code> で、いまの値が数で読めます。見本では <code>focusin</code> イベント(フォーカスが入るたびに起きて、親へ伝わるイベント)で、フォーカスが来た要素の <code>tabIndex</code> を表示しています。button には何も書いていないのに 0 と出るのは、もとからフォーカスできる要素だからです。</p>
<h4>対応しているブラウザ</h4>
<p>MDN では Baseline の「Widely available」で、2015年7月から主なブラウザで使えるとされています。仕様は WHATWG の HTML Living Standard に書かれています。なお MDN は、<code>&lt;dialog&gt;</code> 要素には tabindex を付けないように、とも書いています。</p>`,
  "js-formdata": `
<h4>FormData は「送信されるはずの中身」を作る</h4>
<p>フォームの送信ボタンを押すと、ブラウザは入力欄の <code>name</code> と値の組を集めて、サーバーへ送ります。<code>new FormData(form)</code> は、その「集める」ところだけを JavaScript で行うしくみです。なので、どの部品が入るかは、ふつうの送信と同じルールで決まります。</p>
<ul>
<li><strong>name が無い部品は入らない。</strong>見本の「メモ」は値があっても入りません。</li>
<li><strong>disabled の部品は入らない。</strong>見本の「会員番号」は <code>has("member")</code> が <code>false</code> になります。</li>
<li><strong>チェックの入っていないチェックボックスは入らない。</strong>MDN によると、name も値も送られません。「お知らせ」のチェックを外すと、<code>news</code> の行が消えます。</li>
<li><strong>value の無いチェックボックスの値は "on"。</strong>見本の <code>news = on</code> がそれです。</li>
<li><strong>radio は、選ばれている1つだけが入る。</strong></li>
</ul>
<h4>同じ name が何回も出てくる</h4>
<p>「興味のあること」のように、同じ <code>name</code> のチェックボックスを2つチェックすると、<code>interest = game</code> と <code>interest = design</code> の2組が入ります。FormData は、同じ名前の組をいくつでも持てるからです。</p>
<ul>
<li><code>get("interest")</code>: 最初の1つ(<code>"game"</code>)だけ</li>
<li><code>getAll("interest")</code>: すべてを配列で(<code>["game", "design"]</code>)</li>
</ul>
<p>これを <code>Object.fromEntries(data)</code> でふつうのオブジェクトにすると、オブジェクトは同じキーを1つしか持てないので、あとから来た <code>"design"</code> だけが残ります。見本の③で確かめてみましょう。同じ name を複数使うフォームでは、<code>getAll()</code> を使います。</p>
<h4>押されたボタンも入れる</h4>
<p>送信ボタンが2つあるとき、サーバーは「どちらが押されたか」を知りたいことがあります。ふつうの送信では、押されたボタンに <code>name</code> があれば、その組も送られます。<code>new FormData(form, event.submitter)</code> と2つ目に押されたボタンをわたすと、同じように <code>intent=send</code> などが入ります。MDN によると、わたすボタンは、そのフォームの送信ボタンでなければなりません。送信ボタンでないものをわたすと <code>TypeError</code>、ほかのフォームのボタンなら <code>NotFoundError</code> になります。</p>
<h4>そのまま fetch() で送れる</h4>
<pre><code>form.addEventListener("submit", async (event) =&gt; {
  event.preventDefault();
  const res = await fetch("/api/entry", {
    method: "POST",
    body: new FormData(form, event.submitter),
  });
});</code></pre>
<p>FormData を <code>body</code> にわたすと、フォームの <code>enctype</code> を <code>multipart/form-data</code>(文字やファイルを、区切りの印で分けてまとめて送る形)にしたときと同じ形で送られます。<code>&lt;input type="file"&gt;</code> で選んだファイルも、そのまま入ります。MDN は、このとき Content-Type ヘッダーは自動で付くので、自分で設定しなくてよい、と書いています。</p>
<h4>文字だけなら URLSearchParams に</h4>
<p><code>new URLSearchParams(data)</code> にわたすと、<code>name=クロウル&amp;course=html&amp;…</code> のような、GET の送信と同じ形の文字になります(日本語などは、URL で使える形に変換されます)。検索フォームの中身を URL に付けたいときに便利です。ファイルを入れている場合は、この形では送れません。</p>
<h4>対応しているブラウザ</h4>
<p>MDN では Baseline の「Widely available」で、2015年7月から主なブラウザで使えるとされています。Web Worker(ページの裏で動く別の JavaScript)の中でも使えます。</p>`,
  "css-scope": `
<h4>なぜ「範囲を区切る」しくみが要るの?</h4>
<p>CSS のセレクターは、ページ全体から当てはまる要素を探します。<code>.card h3</code> と書けば、カードの中のどんなに深い場所の h3 も選ばれます。カードの中に、ほかの人が書いた記事やほかの部品を入れると、そこまでカードの見た目になってしまいます。これまでは、BEM(<code>.card__title</code> のように、クラス名に部品の名前を入れて、ぶつからないようにする名前の付け方)のような約束で防いできました。@scope は、これを CSS のしくみとして書けるようにしたものです。</p>
<h4>書き方は3とおり</h4>
<ul>
<li><code>@scope (.card) { ... }</code>: .card とその中だけに効く。</li>
<li><code>@scope (.card) to (.card-content) { ... }</code>: .card から、.card-content の手前までに効く。MDN によると、ルート(.card)は範囲に入り、リミット(.card-content)は範囲に入りません。</li>
<li><code>&lt;style&gt;</code> の中に、かっこを書かずに <code>@scope { ... }</code>: その <code>&lt;style&gt;</code> の親の要素が、スコープルートになります。見本の③がこれです。</li>
</ul>
<h4>:scope と詳細度</h4>
<p>スコープの中で <code>:scope</code> と書くと、スコープルートそのものを選べます。見本では、箱やカードの背景・わくを <code>:scope</code> で付けています。MDN によると、スコープの中にそのまま書いた <code>p</code> のようなセレクターは、前に <code>:where(:scope)</code> が付いたものとして扱われるので、詳細度は <code>p</code> と同じです。<code>:scope p</code> と書くと、<code>:scope</code> の分(クラス1つ分)だけ強くなります。つまり、@scope を使うだけでルールが強くなることはありません。なお MDN は、スコープの中の <code>&amp;</code> の扱いは、ブラウザやバージョンによってちがうことがある、と注意しています。</p>
<h4>近いほうが勝つ(スコーピングプロキシミティ)</h4>
<p>見本の①で、左のいちばん内側の文字が白くなるのは、<code>.plain .light-theme p</code> と <code>.plain .dark-theme p</code> の両方に当てはまり、詳細度も同じなので、あとに書いたほうが勝つからです。右の @scope では、要素からスコープルートまでの「段の数」がくらべられます。いちばん内側の p は、明るい箱まで1段、暗い箱まで2段なので、明るい箱のルールが勝ちます。MDN によると、この近さより先に、!important、カスケードレイヤー(@layer)、詳細度がくらべられます。近さがくらべられるのは、それらが同じときだけです。</p>
<h4>区切るのは「選ぶ範囲」だけ</h4>
<p>@scope は、セレクターが選ぶ要素の範囲を区切るだけで、受けつぎ(親の color や font-family が子にも伝わること)は止めません。MDN も、受けつがれる性質はスコープリミットをこえて伝わる、と書いています。見本の②でカードの文字色を <code>:scope</code> に付けていたら、中の記事にも同じ色が受けつがれます。中に色をうつしたくないときは、見本のように、色を付けたい要素(p など)を直接選びます。</p>
<h4>対応しているブラウザ</h4>
<p>MDN では、Baseline 2026 の「Newly available」で、2026年3月から最新の主なブラウザで使えるとされています。古いブラウザでは @scope の中のルールがまるごと無視されるので、大事な見た目は、@scope が無くてもこわれないように作っておくと安心です。JavaScript からは、@scope のルールは <code>CSSScopeRule</code> として見えます。見本では、これがあるかどうかで対応を調べています。</p>`,
  "html-svg-animate": `
<h4>図形の「中」に、動きを書く</h4>
<p>SVG のアニメーション要素は、動かしたい図形のタグの中に入れます。たとえば <code>&lt;circle&gt;</code> の中に <code>&lt;animate&gt;</code> を書くと、その円が動きます。CSS のように「どの要素を動かすか」をセレクターで探す必要がなく、絵と動きが同じ場所にまとまるのが特徴です。もとは SMIL(絵や音を時間にそって組み合わせて見せるための、XML の言葉)という仕様の書き方を SVG に取り入れたもので、いまの仕様は SVG Animations Level 2 です。</p>
<pre><code>&lt;circle cx="20" cy="30" r="12" fill="#8464e8"&gt;
  &lt;animate attributeName="cx" from="20" to="280"
    dur="3s" repeatCount="indefinite" /&gt;
&lt;/circle&gt;</code></pre>
<ul>
<li><code>attributeName</code>: 動かす属性の名前(ここでは横の位置 <code>cx</code>)</li>
<li><code>from</code> / <code>to</code>: はじめの値と、終わりの値</li>
<li><code>dur</code>: 1回にかける時間。<code>3s</code> なら3秒</li>
<li><code>repeatCount</code>: くり返す回数。<code>indefinite</code> にすると、ずっとくり返します。MDN によると、<code>2.5</code> のような小数も書けます</li>
</ul>
<p>同じ図形の中に、アニメーション要素をいくつも入れられます。見本の①では、1つの円の大きさ(<code>r</code>)と色(<code>fill</code>)を、別々の速さで同時に変えています。途中の値も決めたいときは、<code>values="10;24;10"</code> のように、セミコロンで区切って並べます。</p>
<h4>4つのアニメーション要素</h4>
<ul>
<li><strong>&lt;animate&gt;</strong>: 属性の値を、時間とともに変える。位置・大きさ・色など。</li>
<li><strong>&lt;animateTransform&gt;</strong>: <code>transform</code>(図形の回転・拡大・移動・ゆがみ)を変える。<code>type</code> に <code>translate</code>・<code>scale</code>・<code>rotate</code>・<code>skewX</code>・<code>skewY</code> のどれかを書きます。<code>rotate</code> の値は「角度 中心のx 中心のy」の順で、見本の②では <code>from="0 70 55" to="360 70 55"</code> で、四角の真ん中を中心に1回転させています。</li>
<li><strong>&lt;animateMotion&gt;</strong>: 道すじ(パス)にそって動かす。道すじは <code>path</code> 属性に直接書くか、見本の③のように中に <code>&lt;mpath href="#route"&gt;</code> を入れて、ページにある <code>&lt;path&gt;</code> を使います。<code>rotate="auto"</code> にすると、進む向きに合わせて図形が回ります。<code>rotate="0"</code>(何も書かないときと同じ)では、向きは変わりません。</li>
<li><strong>&lt;set&gt;</strong>: 決めた時間だけ、値をパッと切りかえる。MDN によると、<code>visibility</code> のように、途中の値を作れない(補間できない)属性にも使えます。途中の値を作れる属性なら、ふつうは <code>&lt;animate&gt;</code> のほうが向いています。</li>
</ul>
<h4>begin で「いつ始めるか」を決める</h4>
<p><code>begin</code> を書かないと、ページを開いたときに始まります(MDN によると、初めの値は <code>0s</code>)。<code>begin="1s"</code> なら1秒あとです。見本の③では、ピンクの矢印だけ1秒おくれて出発させています。さらに、ほかの要素やほかの動きを合図にできます。</p>
<ul>
<li><code>begin="go.click"</code>: id が <code>go</code> の要素がクリックされたとき</li>
<li><code>begin="grow.end"</code>: id が <code>grow</code> のアニメーションが終わったとき(<code>grow.begin</code> なら始まったとき)</li>
<li><code>begin="grow.end+1s"</code>: 終わってから1秒あと</li>
<li><code>begin="0s;third.end"</code>: セミコロンで区切ると、どれか1つが来るたびに始まります。MDN には、3つの動きを順番にぐるぐる回す例があります</li>
</ul>
<p>見本の④は、ボタンのクリックで棒がのび(<code>grow</code>)、のびきったら <code>&lt;set&gt;</code> で棒の色と「完了!」の文字を切りかえています。JavaScript を1行も使わずに、「押したら始まり、終わったら次へ」が書けます。</p>
<h4>fill は「色」ではない</h4>
<p>いちばんまちがえやすいのが <code>fill</code> です。図形に書く <code>fill</code> は塗りの色ですが、アニメーション要素に書く <code>fill</code> は「動きが終わったあとの姿」を決めます。</p>
<ul>
<li><code>fill="freeze"</code>: 最後の姿のまま止まる。見本の④の棒は、これでのびたまま残ります。</li>
<li><code>fill="remove"</code>(何も書かないときと同じ): 動きが終わると、もとの姿にもどる。④の色と文字は、2秒たつともとにもどります。</li>
</ul>
<h4>values・keyTimes・calcMode で、動き方を変える</h4>
<p><code>keyTimes</code> は、<code>values</code> のそれぞれの値に「全体の時間のどのあたりで着くか」を 0〜1 の数で決めます。MDN によると、数は <code>values</code> と同じ個数にし、前の数より小さくしてはいけません。ふつうの動き(<code>linear</code>)では、最初を 0、最後を 1 にします。見本の⑤の B は <code>keyTimes="0;0.2;1"</code> なので、はじめの2割の時間で9割進み、残りをゆっくり進みます。</p>
<p><code>calcMode</code> は、値と値のあいだの作り方です。</p>
<ul>
<li><code>linear</code>: まっすぐ、なめらかに変える。<code>&lt;animate&gt;</code> と <code>&lt;animateTransform&gt;</code> では、何も書かないとこれになります。</li>
<li><code>discrete</code>: 途中の値を作らず、パッと次の値へ飛ぶ。⑤の C です。</li>
<li><code>paced</code>: 全体が同じ速さになるように進める。<code>&lt;animateMotion&gt;</code> では、何も書かないとこれになります。このとき <code>keyTimes</code> は無視されます。</li>
<li><code>spline</code>: <code>keySplines</code> に書いた曲線で、速さの変化を付ける。</li>
</ul>
<p>なお MDN は、Safari では <code>keyTimes</code> の値を、セミコロンの前に空白を入れずに書くように、と注意しています。</p>
<h4>止める手段を用意する</h4>
<p>MDN の <code>&lt;animate&gt;</code> のページでは、ちらつく動きや動き続けるものは、注意が散りやすい人や、めまいを感じやすい人などにとってつらいことがあるので、動きを止めたり、なくしたりできる方法を用意し、<code>prefers-reduced-motion</code>(動きを減らす設定にしているかを調べるしくみ)も使うよう勧めています。SVG のアニメーション要素は CSS の <code>animation</code> ではないので、CSS の <code>animation: none</code> では止まりません。見本では、JavaScript の <code>svg.pauseAnimations()</code> で止めています。これは、その <code>&lt;svg&gt;</code> の中の時計を止めるメソッドで、<code>unpauseAnimations()</code> で続きから動きます。時計は <code>&lt;svg&gt;</code> ごとにあるので、見本ではページの中の <code>&lt;svg&gt;</code> を1つずつ止めています。</p>
<h4>CSS アニメーションや Web Animations API との使い分け</h4>
<ul>
<li>ふつうの HTML の要素を動かす → CSS の <code>@keyframes</code> や <code>transition</code></li>
<li>どんな要素でも、道すじにそって動かす → CSS の <code>offset-path</code></li>
<li>JavaScript で、再生・停止・速さ・巻きもどしを細かく操る → Web Animations API</li>
<li>SVG の図の中だけで動きを完結させたい。「押したら始まる」「A が終わったら B」のような順番を、絵といっしょに書いておきたい → SVG のアニメーション要素</li>
</ul>
<h4>対応しているブラウザ</h4>
<p>MDN では、<code>&lt;animate&gt;</code>・<code>&lt;animateTransform&gt;</code>・<code>&lt;animateMotion&gt;</code> が Baseline の「Widely available」で、2020年1月から主なブラウザで使えるとされています。<code>&lt;set&gt;</code> と <code>pauseAnimations()</code> は2015年7月から、<code>&lt;mpath&gt;</code> は2018年10月からです(<code>&lt;mpath&gt;</code> は、一部の機能の対応にちがいがあるとも書かれています)。</p>`,
  "js-math-random": `
<h4>Math.random() が返すもの</h4>
<p><code>Math.random()</code> は、引数なしで呼ぶと、<strong>0 以上 1 未満</strong>の小数を1つ返します。MDN によると、どの値もだいたい同じ確からしさで出ます(一様分布)。<code>0</code> は出ることがありますが、<code>1</code> は出ません。この「1 は出ない」が、整数にするときの式のもとになっています。</p>
<h4>整数にする基本の形</h4>
<p>小数を何倍かして、<code>Math.floor()</code>(小数点以下を切り捨てる)で整数にします。</p>
<ul>
<li><code>Math.random() * 6</code> は 0 以上 6 未満の小数(5.999… までで、6 にはならない)</li>
<li><code>Math.floor(Math.random() * 6)</code> は 0・1・2・3・4・5 のどれか</li>
<li>それに <code>+ 1</code> をすると 1〜6 のサイコロ</li>
</ul>
<p>一般に、<code>min</code> 以上 <code>max</code> 以下の整数は、次の形で作れます。<code>max - min + 1</code> は「出てほしい数の個数」です(10〜20 なら 11 個)。</p>
<pre><code>Math.floor(Math.random() * (max - min + 1)) + min</code></pre>
<p>MDN の例では、さらに <code>Math.ceil(min)</code> と <code>Math.floor(max)</code> で、<code>min</code> と <code>max</code> を先に整数にそろえています。見本の <code>randomInt()</code> も同じです。</p>
<h4>なぜ Math.round() ではだめなの?</h4>
<p><code>Math.round(Math.random() * 5) + 1</code> でも 1〜6 は出ます。でも、四捨五入では、0 になるのは 0〜0.5 の小さな区間だけ、5 になるのも 4.5〜5 の区間だけです。ほかの数(1〜4)は、たとえば 0.5〜1.5 のように、その2倍の幅があります。そのため、はしの 1 と 6 は、ほかの数の半分くらいしか出ません。MDN も、<code>Math.floor()</code> の代わりに <code>Math.round()</code> を使うと、かたよった分布になると注意しています。見本の③で 6000回ふると、上の ○ はどれも 1000回前後、下の × は 1 と 6 が 600回前後になるのが見えます。</p>
<h4>配列をまぜる — フィッシャー–イェーツのシャッフル</h4>
<p>配列をでたらめに並びかえるときは、うしろから1つずつ、「0 番目から自分の番号までの、どれか1つ」と入れかえていきます。</p>
<pre><code>for (let i = a.length - 1; i &gt; 0; i--) {
  const j = Math.floor(Math.random() * (i + 1)); // 0〜i のどれか
  [a[i], a[j]] = [a[j], a[i]];
}</code></pre>
<p>いちばんうしろの席には、全員の中から1人が同じ確からしさで選ばれ、次の席には残りの中から1人が選ばれ……とくり返すので、どの並び方も同じ確からしさになります。<code>j</code> の範囲を「0〜i」ではなく「0〜最後」にしてしまうと、かたよりが出るので注意します。見本では <code>slice()</code> でコピーしてからまぜているので、もとの配列 <code>members</code> は変わりません。</p>
<h4>Math.random() を使ってはいけない場面</h4>
<p><code>Math.random()</code> が返すのは、本当の偶然ではなく、計算で作った「でたらめに見える数」(擬似乱数)です。MDN は、<code>Math.random()</code> は暗号に使えるほど安全な乱数ではないので、安全にかかわることには使わないように、と書いています。パスワードの初期値、合言葉、ログインに使うトークンのように、他の人に予想されては困る値には、Web Crypto API の <code>crypto.getRandomValues()</code> を使います。</p>
<ul>
<li><code>crypto.getRandomValues(配列)</code> は、整数の型付き配列(<code>Uint8Array</code>・<code>Uint32Array</code> など)を、安全な乱数でうめて返します</li>
<li>小数の配列(<code>Float32Array</code> など)は使えません</li>
<li>MDN によると、1回にうめられるのは 65,536 バイトまでで、それをこえると <code>QuotaExceededError</code> になります</li>
<li>暗号の鍵を作るときは、<code>getRandomValues()</code> ではなく <code>SubtleCrypto.generateKey()</code> を使うよう、MDN はすすめています</li>
</ul>
<h4>安全な乱数を「0〜n 未満」にするときの注意</h4>
<p><code>Uint32Array</code> の値は 0〜4,294,967,295 の整数です。これを <code>% 32</code>(32 で割った余り)にすると 0〜31 になりますが、全体の数が 32 で割りきれないときは、小さい余りが少しだけ多く出てしまいます。見本の <code>secureInt()</code> では、「n の倍数でいちばん大きいところ」より上の値が出たら、引きなおしています。こうすると、どの余りも同じ確からしさになります(見本の文字は 32 文字なので、ちょうど割りきれますが、文字数を変えても大丈夫なようにしています)。</p>
<h4>同じ並びをもう一度出したいときは?</h4>
<p>MDN によると、<code>Math.random()</code> の「たね(シード)」はブラウザが決め、自分で決めたりもどしたりはできません。テストのために「毎回同じでたらめな並び」がほしいときは、たねを決められる擬似乱数の関数を自分で用意するか、そういうライブラリを使います。</p>
<h4>対応しているブラウザ</h4>
<p>MDN では、<code>Math.random()</code> も <code>crypto.getRandomValues()</code> も Baseline の「Widely available」で、2015年7月から主なブラウザで使えます。</p>
`,
  "css-counters": `
<h4>3つのプロパティと2つの関数</h4>
<p>MDN の「Using CSS counters」によると、CSS カウンターは次の道具でできています。</p>
<ul>
<li><code>counter-reset: 名前</code> … カウンターを新しく作ります。はじめの値は <code>0</code> です。<code>counter-reset: page 3</code> のように数を書くと、その数から始まります。<code>counter-reset: section page 3 topic</code> のように、いくつも並べて書けます</li>
<li><code>counter-increment: 名前</code> … カウンターを増やします。数を書かなければ <code>1</code> ずつ、<code>counter-increment: section -1</code> のようにマイナスを書けば減ります</li>
<li><code>counter-set: 名前 20</code> … 今あるカウンターを、その値にします(なければ作ります)</li>
<li><code>counter(名前)</code> … いちばん内側のカウンターの値を表示します。<code>counter(名前, upper-roman)</code> のように、2つ目に書き方を書けます</li>
<li><code>counters(名前, "区切り")</code> … 同じ名前のカウンターを、外側から順に区切りの文字でつなげて表示します</li>
</ul>
<p>表示するのは <code>content</code> プロパティなので、ふつうは <code>::before</code> か <code>::after</code>(要素の前やうしろに、CSS で中身を足す疑似要素)の中で使います。</p>
<pre><code>.doc { counter-reset: chapter; }
.doc h3 { counter-increment: chapter; }
.doc h3::before { content: "第" counter(chapter) "章 "; }</code></pre>

<h4>「節」の番号を、章ごとに 1 にもどす</h4>
<p>見本の①では、<code>h3</code>(章)に <code>counter-reset: section</code> を書いています。章が出てくるたびに、節のカウンターを新しく 0 から作り直すので、「1-1, 1-2, 2-1」のように、章ごとに節の番号が 1 から始まります。</p>
<p>ここで大事なのが、カウンターの「届く範囲(スコープ)」です。MDN によると、要素は、親からだけでなく、すぐ前の兄弟の要素からもカウンターを受けつぎます。<code>h3</code> と <code>h4</code> は親子ではなく、同じ <code>article</code> の中に並ぶ兄弟ですが、<code>h3</code> で作った <code>section</code> カウンターは、うしろに続く <code>h4</code> に届きます。</p>

<h4>入れ子の番号 — counter() と counters() のちがい</h4>
<p>見本の②では、<code>ol</code> ごとに <code>counter-reset: step</code> を書いています。MDN によると、親がすでに同じ名前のカウンターを持っているときに <code>counter-reset</code> すると、新しいカウンターは前のカウンターの「内側」に入れ子で作られます。</p>
<ul>
<li><code>counter(step)</code> は、いちばん内側の値だけを出すので、「1, 2, 1, 2」のようになります</li>
<li><code>counters(step, ".")</code> は、外から順に全部つなげるので、「2, 2.1, 2.2, 2.2.1」のようになります</li>
</ul>

<h4>数えられない要素 — display: none</h4>
<p>MDN によると、カウンターは、箱(ボックス)を作る要素でしか働きません。<code>display: none</code> の要素は、<code>counter-increment</code> を書いても数えられません。見本の①で章を消すと番号がつまるのと同じで、かくした要素も番号を使わないので、うしろの番号がつまります。</p>

<h4>チェックした数を数える</h4>
<p>見本の③は、CSS のセレクターと組み合わせた使い方です。すべての <code>input</code> で <code>total</code> を、<code>:checked</code>(チェックされている)の <code>input</code> では <code>done</code> も増やし、最後の <code>p</code> の <code>::after</code> に表示しています。表示する要素は、数える要素より<strong>うしろ</strong>に置きます。カウンターは文書の上から順に数えるので、前に置くと、まだ数えていない値が出てしまいます。</p>

<h4>番号の書き方</h4>
<p>MDN によると、<code>counter()</code> の2つ目には、<code>list-style-type</code> と同じ名前(<code>decimal</code>・<code>upper-roman</code>・<code>lower-alpha</code> など)や、<code>@counter-style</code> で自分で作った書き方を使えます。何も書かなければ <code>decimal</code>(1, 2, 3)です。見本の④では、CSS 変数(<code>--style</code>)を使って、JavaScript から書き方を切りかえています。</p>

<h4>数を減らす — カウントダウン</h4>
<p>見本の⑤は、<code>counter-reset: down 4</code> で 4 から始め、<code>counter-increment: down -1</code> で1つずつ減らしています。最初の <code>li</code> で 1 減るので、「3, 2, 1」になります。</p>
<p>MDN には、<code>counter-reset: reversed(名前)</code> という書き方も出てきます。これは、はじめの値を「要素の数」にする書き方です。MDN の例では、使えないブラウザのために <code>@supports not (counter-reset: reversed(section))</code> でかわりの表示を用意しています。使うときは、対応しているブラウザを確かめてからにします。</p>

<h4>HTML の &lt;ol&gt; との使い分け</h4>
<p>MDN によると、<code>&lt;ol&gt;</code> は、目には見えない <code>list-item</code> という名前のカウンターを、自分で作っています。<code>&lt;li&gt;</code> ごとに自動で増えるので、ふつうの番号付きリストなら、CSS カウンターを書かなくても番号が付きます。</p>
<p>「手順の1番目」のように、番号そのものが文書の意味の一部なら、まず HTML で <code>&lt;ol&gt;</code> を使います。CSS カウンターは、その番号の見せ方を変えたいときや、見出しのように <code>&lt;ol&gt;</code> ではない要素に番号を付けたいときに使う、と考えるとまよいません。</p>

<h4>対応しているブラウザ</h4>
<p>web-features(Baseline の情報をまとめた一覧)では、CSS カウンターは Baseline の「Widely available」で、2015年7月から主なブラウザで使えるとされています(2018年1月に Widely available になりました)。</p>
`,
  "html-headings": `
<h4>6つのレベル</h4>
<p>MDN によると、<code>&lt;h1&gt;</code>〜<code>&lt;h6&gt;</code> は、6つのレベルの見出しを表します。<code>&lt;h1&gt;</code> がいちばん上、<code>&lt;h6&gt;</code> がいちばん下です。本でいうと、h1 が本の題名、h2 が「章」、h3 が「節」、h4 が「項」のような関係です。</p>
<pre><code>&lt;h1&gt;ケーキの作り方&lt;/h1&gt;
  &lt;h2&gt;道具をそろえる&lt;/h2&gt;
  &lt;h2&gt;生地を作る&lt;/h2&gt;
    &lt;h3&gt;卵をまぜる&lt;/h3&gt;
    &lt;h3&gt;粉を入れる&lt;/h3&gt;
  &lt;h2&gt;焼く&lt;/h2&gt;</code></pre>
<p>(HTML ではふつう字下げはしません。ここではレベルの関係がわかるように、字下げしています)</p>

<h4>レベルをとばさない</h4>
<p>MDN は、「見出しのレベルをとばさないこと。いつも h1 から始め、h2、と順に使う」と書いています。h2 の中の小さなまとまりは h3 です。h3 の大きさが気に入らないからといって h4 を使うと、「h2 と h4 のあいだに、h3 のまとまりが消えている」組み立てになってしまいます。</p>
<p>大事なのは、上がるときです。h3 のあとに、次の章の h2 が来るのは問題ありません(新しい章が始まっただけです)。問題になるのは、下がるときに1段以上とばすことです。見本の②は、この決まりで調べています。</p>

<h4>なぜ大事なの? — スクリーンリーダー</h4>
<p>MDN によると、スクリーンリーダー(画面の文字を読み上げる道具)を使う人は、見出しから見出しへすばやく飛んで、ページの中身を確かめることがよくあります。そのため、見出しのレベルをとばさないことが大事だ、と書かれています。目で見ている人が、大きな文字を拾い読みしてページの全体をつかむのと同じことを、見出しのタグでしているのです。</p>

<h4>h1 はふつう1つ</h4>
<p>MDN は、ページには、ふつう内容を表す <code>&lt;h1&gt;</code> を1つ置く(<code>&lt;title&gt;</code> に近いもの)と書いています。h1 を入れ子にしない形なら、いくつか置いても決まりの上では使えますが、よいやり方とは考えられていない、とされています。</p>
<p>むかしの HTML の決まりには、<code>&lt;section&gt;</code> などの中なら、h1 を何回使っても、まわりの入れ子の深さからレベルを決めてくれる、という考え(アウトラインのアルゴリズム)がありました。MDN によると、これは実際のブラウザや読み上げの道具には入らず、入れ子の section の中で h1 をいくつも使う書き方は、今では決まりに合わない(非準拠)ものになっています。h1〜h6 の数字で、レベルをそのまま書くようにします。</p>

<h4>大きさは CSS で</h4>
<p>MDN は、「文字の大きさを変えるために、見出しのタグを使わないこと。CSS の font-size を使う」と書いています。見本の③のように、h3 を小さく見せたり、見出しではない文を大きく見せたりするのは、CSS の仕事です。</p>
<p>MDN によると、2025年5月より前の HTML の決まりでは、<code>&lt;section&gt;</code>・<code>&lt;article&gt;</code>・<code>&lt;aside&gt;</code>・<code>&lt;nav&gt;</code> の中の h1 を、h2 のような小さめの大きさで表示するように決められていました。この、場所によって変わるはじめの見た目は、今はなくなっています。ブラウザによって h1 の大きさがちがって見えるときは、MDN の例のように、CSS で h1 の大きさをはっきり決めておきます。</p>
<pre><code>h1 {
  margin-block: 0.67em;
  font-size: 2em;
}</code></pre>

<h4>まとまりに名前を付ける</h4>
<p>MDN には、<code>&lt;nav&gt;</code> などのまとまりに、<code>aria-labelledby</code> と <code>id</code> で見出しを結びつける例があります。見本の①の目次も、<code>aria-labelledby="tocTitle"</code> で「もくじ」の文を名前にしています。スクリーンリーダーで、「もくじ」という名前のナビゲーションとして伝えられます。</p>

<h4>目次を自動で作る</h4>
<p>見出しが正しく並んでいると、JavaScript で <code>document.querySelectorAll("h2, h3")</code> のように見出しを集め、目次を作れます。<code>querySelectorAll</code> は、文書の上から順に要素を返すので、h2 と h3 がまざっていても、ページの順番のまま取り出せます。見出しに <code>id</code> を付けておけば、<code>href="#id"</code> のリンクで、その見出しまで飛べます。</p>

<h4>対応しているブラウザ</h4>
<p>MDN では、h1〜h6 は Baseline の「Widely available」で、2015年7月から主なブラウザで使えます。</p>
`,
  "js-addeventlistener-options": `
<h4>3つ目の引数は2つの書き方がある</h4>
<p>MDN によると、<code>addEventListener</code> の3つ目には、オブジェクト(options)か、<code>true</code> / <code>false</code>(useCapture)のどちらかを渡せます。<code>true</code> / <code>false</code> は古い書き方で、<code>{ capture: true }</code> と同じ意味です。くわしく決めたいときは、オブジェクトの書き方を使います。</p>
<pre><code>el.addEventListener("click", onClick, { once: true });
el.addEventListener("click", onClick, true);   // { capture: true } と同じ</code></pre>

<h4>once — 1回だけ</h4>
<p><code>once: true</code> のリスナーは、多くても1回だけ動き、動いたあとに自動で外れます(MDN)。「はじめての操作のときだけ説明を出す」「1回しか受け取れないクーポン」のような場面で、<code>removeEventListener</code> を自分で書かなくてすみます。</p>

<h4>signal — AbortController でまとめて外す</h4>
<p><code>signal</code> には、<code>AbortController</code> の <code>signal</code> を渡します。MDN によると、その <code>AbortController</code> の <code>abort()</code> が呼ばれると、リスナーが外れます。</p>
<pre><code>const controller = new AbortController();
const { signal } = controller;

window.addEventListener("keydown", onKey, { signal });
window.addEventListener("pointermove", onMove, { signal });
button.addEventListener("click", () => { /* … */ }, { signal });

// あとで、3つまとめて外す
controller.abort();</code></pre>
<p><code>removeEventListener</code> で外すには、登録したときと同じ関数を渡す必要があります。そのため、無名関数(<code>() =&gt; { … }</code>)で登録すると、ふつうは外せません。<code>signal</code> なら、関数をとっておかなくても外せます。<code>fetch</code> を途中でやめるのにも同じ <code>AbortController</code> が使えるので、「画面を閉じたら、通信もリスナーも全部やめる」のように、1つの <code>abort()</code> でまとめて片づけられます。</p>
<p>一度 <code>abort()</code> した <code>AbortController</code> は、もとにもどせません。もう一度使うときは、見本の②のように、<code>new AbortController()</code> で新しく作ります。</p>

<h4>passive — preventDefault() を呼ばない約束</h4>
<p><code>passive: true</code> は、「このリスナーは <code>preventDefault()</code> を呼ばない」という約束です。MDN によると、こう約束しておくと、ブラウザはリスナーが終わるのを待たずに、スクロールなどのいつもの動きを始められます。そのため、スクロールがカクつくのを防げます。passive のリスナーで <code>preventDefault()</code> を呼んでも、何も起きません(コンソールに注意が出ることがあります)。見本の③で、右の箱だけスクロールできるのはこのためです。</p>
<p>MDN によると、<code>wheel</code>・<code>mousewheel</code>・<code>touchstart</code>・<code>touchmove</code> を、<code>Window</code>・<code>Document</code>・<code>document.documentElement</code>・<code>document.body</code> に付けたときは、passive のはじめの値が <code>true</code> になっています。古いコードでもスクロールがなめらかになるようにするためです。これらで本当に <code>preventDefault()</code> を使いたいときは、<code>{ passive: false }</code> をはっきり書く必要があります。</p>

<h4>capture — 先に受け取る</h4>
<p><code>capture: true</code> のリスナーは、イベントが下の要素にとどく前の「キャプチャの段階」で動きます。MDN によると、キャプチャの段階のリスナーは、ターゲットの段階やバブリング(下から上へ伝わる)段階のリスナーより先に呼ばれます。removeEventListener の MDN のページによると、外すときに見くらべられるオプションは <code>capture</code> だけです。<code>capture: true</code> で登録したリスナーは、<code>capture: true</code> を付けて外さないと外れません(passive の値などは関係ありません)。MDN は、ブラウザによってふるまいがちがったことがあるので、登録したときと同じ値を書いておくようにすすめています。</p>

<h4>同じリスナーは1回分だけ</h4>
<p>MDN によると、同じ要素の同じイベントに、すでに登録されている関数をもう一度登録しても、2回目は足されません(removeEventListener の MDN のページによると、capture の値がちがうときは、別のリスナーとして足されます)。ただし、無名関数は、書いてある中身が同じでも、作るたびに別の関数です。見本の④のように、無名関数を2回登録すると、2回動きます。くり返しの中でリスナーを付けるときは、名前のある関数を使うと、メモリのむだも減り、あとで外すこともできます。</p>

<h4>対応しているブラウザ</h4>
<p>MDN では、<code>addEventListener</code> は Baseline の「Widely available」で、2015年7月から主なブラウザで使えます。ただし、一部の機能は対応の時期がちがうことがある、と書かれています。古いブラウザまで使う必要があるときは、MDN の対応表で、<code>once</code>・<code>passive</code>・<code>signal</code> のそれぞれを確かめます。</p>

<h4>参考にした資料</h4>
<ul>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener" target="_blank" rel="noopener noreferrer">EventTarget: addEventListener() method(MDN)</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/removeEventListener" target="_blank" rel="noopener noreferrer">EventTarget: removeEventListener() method(MDN)</a></li>
</ul>
`,
  "css-relative-color": `
<h4>なぜ「色から色を作る」しくみが要るの?</h4>
<p>サイトの色は、ブランドの色を1つ決めても、そのまわりに「うすい背景」「こい文字」「マウスをのせたときの色」「半透明の影」など、たくさんの仲間の色が必要になります。これまでは、デザインの道具で1つずつ色を作り、その番号を CSS に書いていました。ブランドの色を変えると、仲間の色を全部作り直す必要がありました。相対色構文(relative color syntax)は、仲間の色を「もとの色から、明るさを 0.15 下げた色」のように、計算として書けるようにしたものです。もとの色をカスタムプロパティ(<code>--brand</code> のような、CSS の変数)に入れておけば、そこを1か所変えるだけで、仲間の色もすべて変わります。</p>
<h4>書き方</h4>
<pre><code>色の関数(from もとの色 成分1 成分2 成分3)
色の関数(from もとの色 成分1 成分2 成分3 / 透明度)</code></pre>
<ul>
<li><code>from</code> のあとに、もとの色(オリジンカラー)を書きます。MDN によると、色の名前・<code>#8464e8</code> のような16進数・<code>var(--brand)</code>・<code>currentColor</code>、さらにほかの相対色も書けます。</li>
<li>そのあとの3つは、新しい色の成分です。そこに <code>r</code> や <code>l</code> のようなチャンネルキーワードを書くと、もとの色のその成分の値がそのまま入ります。数を直接書けば、その成分だけ決めた値になります。MDN の例では、<code>rgb(from red 200 g b)</code> は r だけを 200 にした <code>rgb(200 0 0)</code> になります。</li>
<li><code>/</code> のあとは透明度です。MDN によると、書かないと 100% ではなく、<strong>もとの色の透明度</strong>が使われます。</li>
</ul>
<h4>関数ごとのチャンネルキーワード</h4>
<ul>
<li><code>rgb()</code>: <code>r g b</code>(赤・緑・青。MDN によると 0〜255 の数として入る)</li>
<li><code>hsl()</code>: <code>h s l</code>(色合い・あざやかさ・明るさ)</li>
<li><code>hwb()</code>: <code>h w b</code>(色合い・白さ・黒さ)</li>
<li><code>lab()</code>・<code>oklab()</code>: <code>l a b</code></li>
<li><code>lch()</code>・<code>oklch()</code>: <code>l c h</code>(明るさ・あざやかさ・色合い)</li>
<li>どの関数でも <code>alpha</code>(透明度)が使えます。</li>
</ul>
<h4>成分は「ただの数」— calc() で計算する</h4>
<p>MDN によると、チャンネルキーワードは <code>&lt;number&gt;</code>(単位のない数)になります。色合い(h)も、0〜360 の度の数として入ります。そのため <code>calc(l - 0.15)</code> や <code>calc(h + 180)</code> のように、単位を付けずに計算します。MDN は、<code>lch()</code> で <code>calc(l + 20%)</code> と書くと、l が数なので正しくない書き方になる、と注意しています。見本の <code>oklch()</code> では、l は 0〜1 の数として入っているので、<code>calc(l - 0.15)</code> のように小さな数を足し引きしています(見本の④で、計算した値を確かめられます)。</p>
<h4>どの関数で計算すればいい?</h4>
<p>明るさを変えたいときは、<code>oklch()</code> で <code>l</code> を変えるのがおすすめです。oklch は、人の目に感じる明るさに近い形で作られた色の表し方なので、色合いをあまり変えずに、明るさだけを変えやすいからです。透明度だけを変えたいときは、<code>rgb(from var(--brand) r g b / 0.3)</code> のように、どの関数でもかまいません。反対の色(補色)は、<code>oklch(from var(--brand) l c calc(h + 180))</code> のように、色合いを180度まわします。MDN の例では、120度ずつまわして3色の組(トライアド)も作っています。</p>
<h4>気をつけること</h4>
<ul>
<li><strong>@supports では var() が使えない</strong>: MDN によると、<code>@supports</code> や <code>CSS.supports()</code> で調べるときは、<code>var(--brand)</code> ではなく <code>red</code> のような本物の色で試します。見本の JS も <code>CSS.supports("color", "rgb(from red r g b)")</code> で調べています。</li>
<li><strong>古いブラウザ向けに、ふつうの色を先に書く</strong>: 対応していないブラウザは、相対色構文の行を読みとばします。見本のカードの背景のように、同じ性質を2回書き、1回目にふつうの色を書いておくと、そちらが使われます。</li>
<li><strong>古い Safari の書き方</strong>: MDN によると、Safari 16.4 からの古い実装では、色合いの計算に <code>calc(h + 180deg)</code> のような単位が必要で、MDN の例はそのために <code>@supports</code> で書き分けています。いまの仕様では単位を付けません。</li>
<li><strong>読み出したときの形</strong>: MDN によると、<code>hsl()</code>・<code>hwb()</code>・<code>rgb()</code> で作った相対色は、JavaScript で読み出すと <code>color(srgb …)</code> の形で返ることがあります。<code>lab()</code>・<code>oklab()</code>・<code>lch()</code>・<code>oklch()</code> は、その形のまま返ります。見本の④でも <code>oklch(…)</code> のまま出ています。</li>
<li><strong>文字の読みやすさは自分で確かめる</strong>: 計算で作った色が、背景との明るさの差(コントラスト)を十分にとれているかは、相対色構文は気にしてくれません。とくに、明るさを大きく変えたときは確かめます。</li>
</ul>
<h4>対応しているブラウザ</h4>
<p>MDN と web-features(Web の機能の対応状況をまとめた一覧)によると、相対色構文は Chrome・Edge 125(2024年5月)、Firefox 128(2024年7月)、Safari 18(2024年9月)で使えます。2024年9月16日から Baseline の「Newly available」で、web-features の一覧では、2027年3月ごろに「Widely available」(多くの人のブラウザで使える)になる見こみとされています。</p>

<h4>参考にした資料</h4>
<ul>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS%5Fcolors/Relative%5Fcolors" target="_blank" rel="noopener noreferrer">Using relative colors(MDN)</a></li>
<li><a href="https://web-platform-dx.github.io/web-features-explorer/features/relative-color" target="_blank" rel="noopener noreferrer">Relative colors(web-features explorer)</a></li>
</ul>
`,
  "html-details-animation": `
<h4>なぜ、これまで details は動かしにくかったの?</h4>
<p><code>&lt;details&gt;</code> の中身は、閉じているときは見えない状態になり、開くと一瞬で現れます。高さを <code>0</code> から中身に合わせた高さ(<code>auto</code>)まで動かしたくても、CSS の <code>transition</code> は、<code>auto</code> のような「中身で決まる大きさ」へは動かせませんでした。そのため、JavaScript で中身の高さを測り、数字に直して動かす方法がよく使われていました。いまは、2つの新しい CSS で、これを CSS だけで書けます。</p>
<h4>① ::details-content — 開け閉めする中身をつかまえる</h4>
<p>MDN によると、<code>::details-content</code> は、<code>&lt;details&gt;</code> の中で、開け閉めする中身(<code>&lt;summary&gt;</code> 以外の部分)を表す疑似要素です。中身を自分で <code>div</code> に包まなくても、ここにスタイルを書けます。</p>
<pre><code>details::details-content {
  opacity: 0;
  transition: opacity 600ms, content-visibility 600ms allow-discrete;
}
details[open]::details-content {
  opacity: 1;
}</code></pre>
<p>これは MDN の例と同じ形です。閉じている中身は <code>content-visibility: hidden</code> で見えなくなっています。<code>content-visibility</code> は、とびとびに切りかわる値なので、ふつうは閉じた瞬間に消えます。<code>allow-discrete</code>(<code>transition-behavior: allow-discrete</code>)を付けると、切りかえがアニメーションの終わりまで待たされるので、フェードアウトが見えるようになります。</p>
<h4>② interpolate-size — 高さ 0 から auto まで動かす</h4>
<p>MDN によると、<code>interpolate-size: allow-keywords</code> は、<code>0</code> や <code>2.5rem</code> のような長さと、<code>auto</code>・<code>max-content</code>・<code>fit-content</code> などの中身で決まる大きさの間を、アニメーションできるようにする性質です。はじめの値は <code>numeric-only</code>(できない)です。親から子へ受けつがれるので、<code>:root</code> に1回書けばページ全体に効きます。MDN は、はじめから有効にできないのは、多くのサイトが「中身で決まる大きさは動かない」ことを前提に作られているからだ、と説明しています。なお、中身で決まる大きさどうし(<code>auto</code> から <code>max-content</code> など)は動かせず、片方は長さである必要があります。</p>
<pre><code>:root { interpolate-size: allow-keywords; }

.smooth::details-content {
  block-size: 0;
  overflow: clip;
  transition: block-size 0.4s ease, content-visibility 0.4s allow-discrete;
}
.smooth[open]::details-content {
  block-size: auto;
}</code></pre>
<p>Chrome の記事「More options for styling &lt;details&gt;」も、<code>interpolate-size</code> と <code>overflow: clip</code> を使って、<code>::details-content</code> の高さを動かす例をのせています。同じ記事によると、中身を <code>div</code> で包んで、その高さを動かす方法では、開くときしか動きません。</p>
<h4>気をつけること</h4>
<ul>
<li><strong>対応していないブラウザ</strong>: <code>::details-content</code> を知らないブラウザは、そのルールを読みとばし、ふつうの details として開け閉めします。<code>interpolate-size</code> を知らないブラウザでは、高さは一気に変わり、透明度だけが動きます。どちらでも使えなくなることはありません。</li>
<li><strong>ページ内検索</strong>: Chrome の記事によると、閉じた details の中の文字をページ内検索やリンクで探すと、details は自動で開きます。これは今回の書き方でも変わりません。</li>
<li><strong>三角の印(マーカー)</strong>: 同じ記事によると、三角の印のスタイルは、ブラウザによってやり方がちがい、まだそろっていません。見本では、<code>list-style: none</code> と <code>::-webkit-details-marker</code> で印を消し、<code>summary::after</code> で自分の「+」を出しています。</li>
<li><strong>動きが苦手な人</strong>: <code>prefers-reduced-motion: reduce</code> のときは、<code>transition: none</code> にします。</li>
</ul>
<h4>対応しているブラウザ</h4>
<p>MDN と web-features(Web の機能の対応状況をまとめた一覧)によると、<code>::details-content</code> は Chrome・Edge 131(2024年11月)、Safari 18.4(2025年3月)、Firefox 143(2025年9月)で使え、2025年9月16日から Baseline の「Newly available」です。<code>interpolate-size</code> は Chrome・Edge 129(2024年9月)からで、2026年12月時点の web-features では、Firefox と Safari は対応しておらず、「Limited availability」です(Mozilla は賛成、WebKit は対応の立場と書かれています)。</p>

<h4>参考にした資料</h4>
<ul>
<li><a href="https://developer.mozilla.org/docs/Web/CSS/::details-content" target="_blank" rel="noopener noreferrer">::details-content(MDN)</a></li>
<li><a href="https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/interpolate-size" target="_blank" rel="noopener noreferrer">interpolate-size(MDN)</a></li>
<li><a href="https://developer.chrome.com/blog/styling-details" target="_blank" rel="noopener noreferrer">More options for styling &lt;details&gt;(Chrome for Developers)</a></li>
<li><a href="https://web-platform-dx.github.io/web-features-explorer/features/details-content" target="_blank" rel="noopener noreferrer">::details-content(web-features explorer)</a></li>
<li><a href="https://web-platform-dx.github.io/web-features-explorer/features/interpolate-size" target="_blank" rel="noopener noreferrer">interpolate-size(web-features explorer)</a></li>
</ul>
`,
  "js-class-basics": `
<h4>なぜ class を使うの?</h4>
<p>同じ形のオブジェクトを何回も手で書くと、書きまちがいが増え、あとで形を変えるときも全部を直す必要があります。class に設計図を1回書いておけば、<code>new</code> で何個でも同じ形のインスタンスを作れます。動き(メソッド)も設計図に書くので、MDN のとおり、全部のインスタンスで1つを共有します。</p>
<pre><code>class Hero {
  constructor(name) {
    this.name = name;   // this = いま作っているインスタンス
    this.hp = 100;
  }
  damage(n) {
    this.hp -= n;
  }
}
const a = new Hero("アキ");
const b = new Hero("ソラ");
a.damage(20);   // a.hp は 80、b.hp は 100 のまま</code></pre>
<h4># で「外からさわれない値」を作る</h4>
<p>MDN によると、<code>#</code> で始まる名前のフィールドはプライベートで、クラスの外から <code>hero.#hp</code> と書くと、コードを動かす前の構文エラー(<code>SyntaxError</code>)になります。クラスが外に見せるメソッドを用意しないかぎり、外から取り出す方法はありません。そのため、「HP は 0 より小さくならない」のような決まりを、クラスのメソッドの中だけで守らせられます。外からは <code>damage()</code> や <code>heal()</code> を通してしか HP を変えられないからです。</p>
<h4>get と static</h4>
<p><code>get hp() { … }</code> と書くと、<code>hero.hp</code> のように、かっこなしで読めます。MDN によると、ゲッターだけでセッター(<code>set</code>)がないプロパティは読みとり専用で、代入すると strict モードでは <code>TypeError</code>、そうでないときは何も起きずに無視されます。<code>static</code> を付けたものはクラスそのものに付き、<code>Hero.count</code> のように使います。インスタンスから <code>a.count</code> と読んでも <code>undefined</code> です。</p>
<h4>extends と super()</h4>
<p><code>class Mage extends Hero</code> と書くと、Hero のフィールドとメソッドを受けついだ子クラスになります。子クラスの constructor では、MDN のとおり、<code>this</code> を使う前に <code>super(…)</code> で親の constructor を呼ぶ決まりです。呼ぶ前に <code>this</code> を使うと <code>ReferenceError</code> になります。子クラスで同じ名前のメソッドやゲッターを書くと(見本の <code>kind</code>)、子のほうが使われます。</p>
<h4>気をつけること</h4>
<ul>
<li><strong>宣言より前では使えない</strong>: 関数の宣言とちがい、クラスの宣言は、その行より前で <code>new</code> すると <code>ReferenceError</code> になります(<code>let</code>・<code>const</code> と同じ)。</li>
<li><strong>メソッドを取り出して渡すと this が変わる</strong>: <code>button.addEventListener("click", hero.heal)</code> のように渡すと、呼ばれたときの <code>this</code> が hero ではなくなります。見本のように <code>() =&gt; hero.heal(15)</code> とアロー関数で包みます。</li>
<li><strong>何でも class にしない</strong>: 値をまとめるだけなら、ふつうのオブジェクトで十分です。同じ形のものを何個も作る、決まりを中に閉じこめたい、というときに使います。</li>
</ul>

<h4>参考にした資料</h4>
<ul>
<li><a href="https://developer.mozilla.org/docs/Web/JavaScript/Guide/Using_classes" target="_blank" rel="noopener noreferrer">Using classes(MDN)</a></li>
<li><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Classes/Private_elements" target="_blank" rel="noopener noreferrer">Private elements(MDN)</a></li>
<li><a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Classes/static" target="_blank" rel="noopener noreferrer">static(MDN)</a></li>
</ul>
`,
};
