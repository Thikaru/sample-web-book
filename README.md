# 🧪 Web Stack Lab (sample-web-stack)

HTML・CSS・JavaScriptの基礎を「説明 × 動く見本 × 書き換えられるエディタ」で学ぶ、育てていく見本集サイト。

ビルド不要。`index.html` をブラウザで開くだけで動きます。

## ページ構成

| ファイル | ページ | 内容 |
|---|---|---|
| `index.html` | トップ | 今日学ぶことを主役に、日替わりの用語と図解、次に学ぶ見本 |
| `today.html` | 本日の見本 | 日替わりで見本を1つ表示(タイトル+説明+エディタ) |
| `samples.html` | 見本一覧 | カード表示 + カテゴリ/学習済みフィルタ |
| `sample.html?id=<見本id>` | 見本詳細 | タイトル+説明+ポイント+エディタ |
| `guide.html?id=<図解id>` | 図解 | Webのしくみを図で説明 |
| `knowledge.html` / `term.html?id=<用語id>` | 専門知識 / 用語詳細 | 図解と用語をまとめたページ(`terms.html` は転送用) |
| `topics.html` / `topic.html?id=<記事id>` | ホットトピック / 記事 | 最近の出来事を、原因・影響・しくみからやさしく説明する記事 |
| `growth.html` | 成長の記録 | 連続日数・つぎの成長・証・共有用のがんばりカード |
| `about.html` | 説明 | クロウルの紹介と、まなびの木の育ち方 |
| `policy.html` | 規約 | 利用規約とデータの扱い。保存するデータや外部通信を増やしたらここも直す |
| `playground.html` | 遊び場 | 自由なエディタ。見本コードの取り込み・自動保存つき |

## ファイル構成

```
├── css/style.css       … 全ページ共通スタイル(CSS変数でテーマ管理)
├── js/data.js          … ★見本データ。ここに追記すると見本が増える
├── js/details.js       … ★見本ごとの「もっとくわしい解説」(id をキーにしたHTML文字列)
├── js/terms.js         … ★用語集データ。TERMS の末尾に追記すると用語が増える(形式はファイル冒頭)
├── js/guides.js        … 図解データ(図は img/guide/ のSVG)
├── js/crowl.js         … 案内役「クロウル」(長老フクロウ)の絵
├── js/forest.js        … 学ぶほど豊かになる「まなびの森」の絵と成長段階
├── js/share.js         … がんばりカード(画像づくりと共有)
├── js/growth.js        … 成長の記録(来た日・学んだ数)
├── img/icon/           … サイト独自アイコン。画面には絵文字でなく icon("名前") を使う
├── js/term-details.js  … ★用語のくわしい説明・使われる場面・図・手順
├── js/advanced.js      … ★応用(こんなときは・つまずき・組み合わせ・現場)
├── js/glossary.js      … ★ことばの説明。解説で使った専門用語は必ずここに足す
├── js/detail-page.js   … 見本と用語の説明ページの共通の型
├── js/ask.js           … 選んだ文字を AI に聞く・検索するメニュー
├── js/backup.js        … データの引っこし(書き出しと読み込み)
├── js/util.js          … 共通の小さな部品(escapeHtml)
├── js/memo.js          … 全ページ共通のメモ帳(新しいページでも最後に読み込む)
├── deploy.command      … Mac でダブルクリックすると main を push して公開する
├── js/editor.js        … タブ切替エディタ + ライブプレビューの共通部品
└── js/sample-page.js   … today.html / sample.html の共通描画処理
```

見本を追加したら、`js/details.js` の `SAMPLE_DETAILS` にも同じ id で詳しい解説を
書くと、詳細ページに「📖 もっとくわしい解説」アコーディオンが表示される(無ければ非表示)。

## 見本の追加方法(定期更新はここだけ触ればOK)

`js/data.js` の `SAMPLES` 配列の末尾にオブジェクトを1つ追加するだけで、
一覧・詳細・本日の見本・遊び場のすべてに自動で反映されます。

```js
{
  id: "css-grid-layout",            // 一意な英数字ケバブケース(URLに使われる)
  title: "CSS Gridで格子レイアウト",
  category: "CSS",                  // "HTML" | "CSS" | "JS"
  level: "基礎",                    // "基礎" | "応用"
  modern: true,                     // ✨最新技術バッジ(省略可)。Baseline入り時期などを説明に書く
  date: "2026-07-08",               // 追加日 YYYY-MM-DD
  summary: "カード一覧に出す短い説明(1〜2文)。",
  description: "詳細ページに出す技術のしっかりした説明。",
  points: ["学びのポイント1", "ポイント2", "ポイント3"],
  html: `...初期HTMLコード...`,
  css: `...初期CSSコード...`,
  js: `...初期JSコード...`,
},
```

注意:
- コードはテンプレートリテラル(バッククォート)で書くため、コード内にバッククォートや `${` を含める場合は `\` でエスケープする。
- `date` を今日の日付にすると、その日は「本日の見本」に優先表示される。該当日がなければ日替わりローテーションになる。

## 見本以外の「育てる」ポイント

このサイト自体も学習の題材です。学んだ技術をサイト自身に適用していくと良い:

- `css/style.css` の `:root` のCSS変数を変えてテーマを模様替え
- トップページのヒーローアニメーションを学んだ技で強化
- エディタにシンタックスハイライトを追加(応用課題)
- 見本に「応用チャレンジ」欄を追加する、など

## 使っているデータ保存

- 学習進捗(「学んだ!」チェック): `localStorage` の `sws-learned`
- 遊び場のコード自動保存: `localStorage` の `sws-playground`
- 用語の「おぼえた!」チェック: `localStorage` の `sws-learned-terms`
- 成長の記録: `localStorage` の `sws-growth`
- メモ帳: `localStorage` の `sws-memos`(本文)と `sws-memo-ui`(開閉状態)
# sample-web-book
