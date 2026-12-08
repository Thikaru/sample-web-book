#!/bin/bash
# ダブルクリックで、コミット済みの内容を GitHub へ push して公開する(Mac用)。
# 未コミットのファイルは送らない。強制 push もしない。
cd "$(dirname "$0")" || exit 1

finish() {
  echo
  read -r -p "Enter キーで終了します" _
  exit "$1"
}

if [ "$(git branch --show-current)" != "main" ]; then
  echo "❌ main ブランチではないため中止しました。"
  finish 1
fi

echo "🔍 GitHub の状態を確認しています..."
if ! git fetch origin main; then
  echo "❌ GitHub から取得できませんでした。上のメッセージを確認してください。"
  finish 1
fi

if ! git merge-base --is-ancestor origin/main main; then
  echo "❌ GitHub 側に、この Mac に無い変更があります。安全のため中止しました。"
  finish 1
fi

echo "🚀 $(git rev-list --count origin/main..main) 件のコミットを公開します..."
if ! git push origin main; then
  echo
  echo "❌ push できませんでした。ログインのエラーなら、GitHub CLI を入れて"
  echo "   gh auth login を実行し、もう一度このファイルを開いてください。"
  finish 1
fi

echo
echo "✅ push しました。数分ほどでサイトへ反映されます。"
open "https://thikaru.github.io/sample-web-book/"
finish 0
