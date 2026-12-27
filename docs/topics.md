# これから深掘りする題材

毎日の用語は、ここから1つ選んで書き、書いたら `[x]` にする。分類が続かないように順番に選ぶ。
コマンドは「1ページに1つ」。使い方・よく使うオプション・出力の読み方・つまずき・現場での使い方まで書く。
足りない題材は、自由に書き足してよい。

## コマンド(1つずつ)

- [ ] ls
- [ ] cd と pwd(パスの考え方)
- [ ] cp と mv
- [ ] rm(安全な消し方)
- [ ] cat・less・tail
- [x] grep
- [ ] find
- [x] curl
- [ ] chmod と chown
- [ ] ps と kill
- [ ] df と du(容量を調べる)
- [ ] tar と zip
- [ ] パイプとリダイレクト
- [ ] シェルスクリプト入門
- [x] cron(決まった時間に動かす)

## Git(1つずつ・こんなとき)

- [ ] git status と git diff
- [ ] git add
- [ ] git commit(よいメッセージ)
- [ ] git branch と git switch
- [ ] git merge
- [ ] コンフリクトの直し方
- [x] git stash
- [ ] git revert と git reset
- [ ] git rebase
- [x] git log と git blame
- [ ] .gitignore
- [ ] pull request とレビューの進め方
- [ ] 緊急修正(hotfix)の流れ

## セキュリティ

- [ ] パスキー
- [ ] ハッシュ化と暗号化のちがい
- [x] CSP
- [x] CORS
- [x] Cookie の安全な設定
- [ ] フィッシング
- [ ] DDoS 攻撃と WAF
- [ ] 部品の弱点を調べる(脆弱性情報)
- [ ] バックアップと復旧

## 公開・運用

- [ ] .htaccess のリダイレクト
- [ ] .htaccess のパスワード保護(Basic 認証)
- [ ] 独自ドメインの取り方とつなぎ方
- [ ] SPF・DKIM・DMARC
- [ ] SSL/TLS 証明書
- [x] robots.txt と noindex
- [ ] OGP
- [ ] キャッシュの設定
- [ ] CDN
- [ ] Nginx
- [ ] 監視とログ
- [ ] CI/CD と GitHub Actions

## クラウド

- [x] Amazon S3
- [ ] Amazon EC2
- [ ] AWS IAM
- [ ] Amazon CloudFront
- [ ] AWS Lambda
- [ ] Amazon RDS
- [ ] Google Cloud と Azure
- [ ] Vercel・Netlify・Cloudflare
- [x] Docker(しくみ)
- [ ] docker run などの基本コマンド
- [ ] Dockerfile
- [ ] Docker Compose
- [ ] Docker のボリュームとネットワーク
- [ ] 料金の見方と予算アラート

## CMS・EC

- [ ] WordPress のテーマ
- [ ] WordPress のプラグインの選び方
- [x] ヘッドレス CMS
- [ ] ノーコードのサイト作成サービス
- [ ] Shopify
- [ ] モールと自社 EC のちがい
- [ ] 特定商取引法にもとづく表記
- [ ] カートと在庫のしくみ
- [ ] アクセス解析

## 低レイヤー・ネットワーク

- [ ] IP アドレスとポート番号
- [x] TCP と UDP のちがい
- [ ] TLS のハンドシェイク
- [ ] HTTP/2 と HTTP/3(QUIC)
- [x] WebSocket
- [ ] 文字コード(UTF-8)と文字化け
- [ ] プロセスとスレッド
- [ ] メモリとガベージコレクション
- [ ] ブラウザのイベントループ
- [ ] WebAssembly(Wasm)
- [ ] プロキシとロードバランサー

## CI/CD・自動化

- [ ] CI と CD のちがい
- [ ] Jenkins
- [x] GitHub Actions のワークフロー
- [ ] 自動テスト(単体・結合・E2E)
- [ ] Lint とフォーマッター
- [ ] ステージング環境と本番環境
- [ ] ブルーグリーンデプロイとカナリアリリース
- [ ] Infrastructure as Code(Terraform)
- [ ] シークレット(秘密の値)の管理

## ゲーム開発

- [ ] Unity のゲームオブジェクトとコンポーネント
- [x] Unity の MonoBehaviour とライフサイクル(Start・Update)
- [ ] プレハブ
- [x] フレームレートと Time.deltaTime
- [ ] 物理演算(Rigidbody・Collider)
- [ ] シェーダーとマテリアル
- [ ] ドローコールとバッチング
- [ ] アセットバンドルと Addressables
- [ ] IL2CPP とビルドのしくみ
- [ ] ゲームエンジンのちがい(Unity・Unreal Engine・Godot)
- [ ] WebGL・WebGPU でブラウザゲーム
- [ ] ゲームのサーバーとマルチプレイ(同期のしくみ)
- [ ] チート対策の基本

## 略語・職種

- [ ] FDE(Forward Deployed Engineer)
- [ ] SRE
- [ ] SaaS・PaaS・IaaS
- [ ] API・SDK・CLI のちがい
- [ ] MVP と PoC
- [x] SLA・SLO・SLI
- [ ] OSS とライセンス
- [ ] PM・PdM・EM
- [ ] QA とテスター
- [ ] DX と よく聞くカタカナ語
- [ ] LLM・RAG・エージェント(AI の略語)

## AI開発(毎日4件。初級・中級・上級をまぜる)

- [x] トークンとコンテキストウィンドウ
- [x] プロンプトの基本(指示・例・出力の形)
- [x] エンベディングとベクトル検索
- [x] RAG
- [x] ツール使用と AI エージェント(MCP も)
- [x] LLM(大規模言語モデル)とは — 次のトークンを予測するしくみ
- [x] ハルシネーション(もっともらしいまちがい)と減らし方
- [x] システムプロンプトとロール(system・user・assistant)
- [x] 構造化出力(JSON で答えさせる・JSON Schema)
- [x] ストリーミング(答えを少しずつ受け取る)
- [x] プロンプトキャッシュ
- [ ] API キーの安全な扱い方と料金の上限
- [x] レート制限とリトライ(429・指数バックオフ)
- [ ] モデルの選び方(大きいモデルと小さいモデル・速さと料金)
- [ ] マルチモーダル(画像・PDF を読ませる)
- [ ] 推論モデルと拡張思考(考える時間を使うモデル)
- [ ] チャンク分割の考え方
- [ ] リランキング
- [ ] ハイブリッド検索(キーワード検索 + ベクトル検索)
- [ ] ベクトルデータベース(pgvector など)
- [x] 評価(eval)の作り方 — AI の答えをテストする
- [ ] LLM を審査役にする評価(LLM-as-a-judge)
- [ ] プロンプトインジェクションと守り方
- [ ] ガードレール(入力と出力のチェック)
- [ ] MCP サーバーの作り方の流れ
- [ ] エージェントの設計パターン(チェーン・ルーティング・並列・オーケストレーター)
- [ ] コンテキストエンジニアリング(何をモデルに見せるか)
- [ ] 長い会話の要約・コンパクション
- [ ] AI コーディングアシスタントの上手な使い方
- [ ] ファインチューニングと RAG のちがい
- [ ] 蒸留と小さなモデル
- [ ] Transformer と注意機構(アテンション)
- [ ] 学習と推論のちがい(トレーニングとインファレンス)
- [ ] 量子化(モデルを軽くする)
- [ ] ローカルで動かす LLM(オープンウェイトのモデル)
- [ ] トークナイザーと BPE
- [ ] 埋め込みモデルの選び方と次元数
- [ ] AI の出力の著作権・個人情報の注意
- [ ] AI 機能のログと観測(トレース)
- [ ] 音声認識と音声合成の API
- [ ] 画像生成 AI のしくみ(拡散モデル)

## 数学(2026-12-25 にまとめて追加。毎日の追加はなし)

- [x] ベクトルと内積・コサイン類似度
- [x] 行列と行列の掛け算
- [x] 確率と softmax・温度
- [x] 微分と勾配降下法
- [x] 損失関数と交差エントロピー
