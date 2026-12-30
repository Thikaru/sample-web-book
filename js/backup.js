/* =========================================================
 * データの引っこし(書き出しと読み込み)
 * ---------------------------------------------------------
 * このブラウザに保存した記録を1つのファイルにして、
 * 別の端末やブラウザで読み込めるようにする。サーバーには送らない。
 * 読み込んでも、今あるデータは消さずに合わせる。
 * ========================================================= */

const BACKUP_KEYS = ["sws-memos", "sws-growth", "sws-learned", "sws-learned-terms", "sws-read-topics", "sws-read", "sws-roadmap", "sws-quiz", "sws-share", "sws-playground"];

function exportBackup() {
  const data = {};
  BACKUP_KEYS.forEach((key) => {
    const value = readStore(key, null);
    if (value) data[key] = value;
  });
  const text = JSON.stringify({ app: "web-stack-lab", version: 1, date: dateKey(), data }, null, 1);
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([text], { type: "application/json" }));
  link.download = `web-stack-lab-backup-${dateKey()}.json`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10000);
}

/** ファイルの中身を確かめて、今のデータと合わせる。メモの数を返す */
function importBackup(text) {
  let file;
  try {
    file = JSON.parse(text);
  } catch {
    throw new Error("このファイルは読み込めません。書き出したファイルを選んでください。");
  }
  const data = file?.data;
  if (file?.app !== "web-stack-lab" || file.version !== 1 || !data || typeof data !== "object") {
    throw new Error("Web Stack Lab から書き出したファイルではないようです。");
  }

  const list = (value) => (Array.isArray(value) ? value : []);
  const texts = (value) => list(value).filter((x) => typeof x === "string");
  const record = (value) => (value && typeof value === "object" && !Array.isArray(value) ? value : {});
  const next = {};

  // メモ: 両方を残し、同じメモは新しいほうを使う
  const memos = new Map();
  [...list(readStore("sws-memos", [])), ...list(data["sws-memos"])]
    .filter((m) => typeof m?.id === "string" && typeof m.html === "string" && Number.isFinite(m.updated))
    .forEach(({ id, html, updated }) => {
      if (!memos.has(id) || memos.get(id).updated < updated) memos.set(id, { id, html, updated });
    });
  next["sws-memos"] = [...memos.values()];

  // 来た日: 両方を合わせる
  const days = { ...readStore("sws-growth", {}) };
  Object.entries(record(data["sws-growth"])).forEach(([day, drops]) => {
    if (/^\d{4}-\d{2}-\d{2}$/.test(day) && Number.isFinite(drops)) days[day] = Math.max(days[day] || 0, drops);
  });
  next["sws-growth"] = days;

  // 学んだもの: 両方を合わせる
  ["sws-learned", "sws-learned-terms", "sws-read-topics"].forEach((key) => {
    next[key] = [...new Set([...texts(readStore(key, [])), ...texts(data[key])])];
  });

  // 最後まで読んだ記録: 種類ごとに合わせ、同じものは早いほうの日付を残す
  const reads = record(readStore("sws-read", {}));
  Object.entries(record(data["sws-read"])).forEach(([kind, ids]) => {
    if (!/^[a-z]+$/.test(kind)) return;
    const mine = { ...record(reads[kind]) };
    Object.entries(record(ids)).forEach(([id, day]) => {
      if (typeof day === "string" && /^\d{4}-\d{2}-\d{2}$/.test(day) && (!mine[id] || day < mine[id])) mine[id] = day;
    });
    reads[kind] = mine;
  });
  next["sws-read"] = reads;

  // 理解度チェック: よいほうの点数を残し、説明の判定は今の端末に無いときだけ入れる
  const quizzes = record(readStore("sws-quiz", {}));
  Object.entries(record(data["sws-quiz"])).forEach(([key, r]) => {
    if (!/^(term|paper):[a-z0-9-]+$/.test(key)) return;
    const mine = record(quizzes[key]);
    const theirs = record(r);
    const merged = { ...mine };
    if (Number.isFinite(theirs.best) && Number.isFinite(theirs.total) && !(mine.best >= theirs.best)) {
      Object.assign(merged, { best: theirs.best, total: theirs.total, date: String(theirs.date || "").slice(0, 10) });
    }
    if (!mine.explain && (theirs.explain === "pass" || theirs.explain === "retry")) {
      Object.assign(merged, { explain: theirs.explain, explainDate: String(theirs.explainDate || "").slice(0, 10) });
    }
    quizzes[key] = merged;
  });
  next["sws-quiz"] = quizzes;

  // ロードマップ: 今の端末で選んでいないものだけ入れる
  const road = record(readStore("sws-roadmap", {}));
  const theirs = record(data["sws-roadmap"]);
  next["sws-roadmap"] = {
    levels: { ...record(theirs.levels), ...record(road.levels) },
    goals: texts(road.goals).length ? texts(road.goals) : texts(theirs.goals),
  };

  // 実験場のコード: 今の端末に無いときだけ入れる
  const code = record(data["sws-playground"]);
  if (!readStore("sws-playground", null) && ["html", "css", "js"].every((key) => typeof code[key] === "string")) {
    next["sws-playground"] = { html: code.html, css: code.css, js: code.js };
  }
  // がんばりカードは、名前とひとことだけ引き継ぐ
  const card = record(data["sws-share"]);
  if (!readStore("sws-share", {}).name && typeof card.name === "string") {
    next["sws-share"] = { ...readStore("sws-share", {}), name: card.name.slice(0, 16), message: String(card.message || "").slice(0, 40) };
  }

  // 途中で保存に失敗したら、全部元に戻す
  const before = Object.keys(next).map((key) => [key, localStorage.getItem(key)]);
  try {
    Object.entries(next).forEach(([key, value]) => localStorage.setItem(key, JSON.stringify(value)));
  } catch {
    before.forEach(([key, value]) => (value === null ? localStorage.removeItem(key) : localStorage.setItem(key, value)));
    throw new Error("保存する場所が足りず、読み込めませんでした。元のデータはそのままです。");
  }
  return next["sws-memos"].length;
}

/** 引っこしの画面を開く */
function openBackup() {
  const dialog = document.createElement("dialog");
  dialog.className = "backup";
  dialog.innerHTML = `
    <h2>${icon("save")}データの引っこし</h2>
    <p>機種変更のときは、今の端末で「書き出す」、新しい端末で「読み込む」を押してください。メモ、来た日、学んだ記録などが入ります。</p>
    <p class="backup-buttons">
      <button type="button" class="btn btn-primary" data-backup="export">書き出す</button>
      <label class="btn btn-secondary">読み込む<input type="file" accept=".json,application/json"></label>
    </p>
    <p class="calendar-note">読み込んでも、今あるデータは消えません。ファイルにはメモの内容がそのまま入るので、人に渡さないようにしてください。</p>
    <p class="backup-status" role="status"></p>
    <form method="dialog"><button class="control-btn">閉じる</button></form>`;

  const status = dialog.querySelector(".backup-status");
  let done = false;
  dialog.querySelector('[data-backup="export"]').addEventListener("click", () => {
    exportBackup();
    status.textContent = "ファイルを書き出しました。新しい端末へ送って、読み込んでください。";
  });
  dialog.querySelector("input").addEventListener("change", async (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    try {
      const count = importBackup(await file.text());
      done = true;
      status.textContent = `読み込みました。メモは全部で ${count} 件です。`;
    } catch (error) {
      status.textContent = error.message;
    }
  });
  dialog.addEventListener("close", () => {
    dialog.remove();
    if (done) location.reload(); // 読み込んだ内容で表示し直す
  });
  document.body.append(dialog);
  dialog.showModal();
}

document.addEventListener("click", (e) => {
  if (e.target.closest("[data-open-backup]")) openBackup();
});
