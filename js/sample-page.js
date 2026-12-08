/* =========================================================
 * 見本表示ページ共通スクリプト
 * ---------------------------------------------------------
 * today.html と sample.html で使う。
 * renderSamplePage(sample) を呼ぶと、タイトル・説明・
 * ポイント・エディタ・「学んだ!」ボタンを描画する。
 * ========================================================= */

function renderSamplePage(sample) {
  if (!sample) {
    document.querySelector(".page").innerHTML = `
      ${crowlFace()}<h1 class="page-title">見本が見つかりませんでした</h1>
      <p class="page-lead">URLが間違っているか、削除された可能性があります。</p>
      <a class="btn btn-secondary" href="samples.html"><img class="icon" src="img/icon/books.svg" alt=""> 見本一覧へ戻る</a>
    `;
    return;
  }

  document.title = sample.title + " — Web Stack Lab";

  /* メタ情報(バッジ・タイトル・日付・学んだボタン) */
  const head = document.getElementById("sampleHead");
  head.innerHTML = `
    <div class="card-meta">
      <span class="badge badge-${sample.category}">${sample.category}</span>
      <span class="badge ${levelBadgeClass(sample.level)}">${levelLabel(sample.level)}</span>
      ${sample.modern ? '<span class="badge badge-new"><img class="icon" src="img/icon/sparkle.svg" alt=""> 最新技術</span>' : ""}
      <span class="card-date">${sample.date} 追加</span>
    </div>
    <h1 class="page-title">${escapeHtml(sample.title)}</h1>
  `;

  /* 技術の説明 */
  document.getElementById("sampleDescription").textContent = sample.description;

  /* 学びのポイント */
  const pointsEl = document.getElementById("samplePoints");
  pointsEl.before(crowlHeading("クロウル先生のポイント"));
  pointsEl.innerHTML = sample.points.map((p) => `<li>${escapeHtml(p)}</li>`).join("");

  /* もっとくわしい解説(details.js にある見本だけ表示) */
  const detailEl = document.getElementById("sampleDetail");
  const detail =
    typeof SAMPLE_DETAILS !== "undefined" ? SAMPLE_DETAILS[sample.id] : null;
  if (detailEl && detail) {
    detailEl.innerHTML = `
      <details class="deep-dive">
        <summary><img class="icon" src="img/icon/read.svg" alt=""> もっとくわしい解説(クリックでひらく)</summary>
        <div class="deep-dive-body">${detail}</div>
      </details>
    `;
  }

  /* 学んだ!ボタン */
  const learnedBtn = document.getElementById("learnedBtn");
  function paintLearnedBtn(isLearned) {
    learnedBtn.classList.toggle("is-learned", isLearned);
    learnedBtn.innerHTML = isLearned ? icon("check") + "学んだ!" : icon("circle") + "学んだらチェック";
  }
  paintLearnedBtn(getLearnedIds().includes(sample.id));
  learnedBtn.addEventListener("click", () => {
    const isLearned = toggleLearned(sample.id);
    paintLearnedBtn(isLearned);
    recordLearn("sample", isLearned);
  });

  /* エディタ + プレビュー */
  createEditor(document.getElementById("editor"), {
    html: sample.html,
    css: sample.css,
    js: sample.js,
  });
}
