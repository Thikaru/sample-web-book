/* =========================================================
 * 成長の記録(全ページ共通)
 * ---------------------------------------------------------
 * サイトに来た日と学んだ数を「しずく」に換算して、「まなびの木」を育てる。
 *   来た日 … 1しずく / 学んだ見本 … 2しずく / おぼえた用語 … 1しずく
 *
 * 保存先: localStorage の sws-growth
 *   { "2026-12-08": その日に増えた学びのしずく, ... }
 * 休んでも、しずくは減らない。
 * ========================================================= */

const GROWTH_KEY = "sws-growth";
const DROPS = { visit: 1, sample: 2, term: 1 };

function dateKey(date = new Date()) {
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function readStore(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}

function saveDays(days) {
  try {
    localStorage.setItem(GROWTH_KEY, JSON.stringify(days));
  } catch {
    // 保存できない環境でも、ページはそのまま使える
  }
}

/** n 日ずらした日付 */
function shiftDay(date, n) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + n);
}

/** 今の連続日数と、いちばん長かった連続日数 */
function getStreak(days) {
  let streak = 0;
  while (dateKey(shiftDay(new Date(), -streak)) in days) streak++;

  let best = 0;
  let run = 0;
  let before = "";
  Object.keys(days).sort().forEach((key) => {
    const [y, m, d] = key.split("-").map(Number);
    run = dateKey(new Date(y, m - 1, d - 1)) === before ? run + 1 : 1;
    best = Math.max(best, run);
    before = key;
  });
  return { streak, best };
}

/** 1日あたりのしずくの平均(最近14日。始めたばかりなら、始めてからの日数) */
function getPace(days) {
  const first = Object.keys(days).sort()[0];
  let total = 0;
  let count = 0;
  for (; count < 14; count++) {
    const key = dateKey(shiftDay(new Date(), -count));
    if (key < first) break;
    if (key in days) total += DROPS.visit + days[key];
  }
  return count ? total / count : DROPS.visit;
}

/** がんばりの証の一覧 */
function getMedals({ visits, best, samples, terms }) {
  return [
    ["calendar", "はじめの一歩", visits, 1, "日"],
    ["calendar", "森の常連", visits, 7, "日"],
    ["calendar", "森の住人", visits, 30, "日"],
    ["calendar", "森の守り人", visits, 100, "日"],
    ["star", "3日つづけた", best, 3, "日連続"],
    ["star", "7日つづけた", best, 7, "日連続"],
    ["flask", "見本デビュー", samples, 1, "件"],
    ["flask", "見本の達人", samples, 10, "件"],
    ["flask", "見本の賢者", samples, 50, "件"],
    ["flask", "クロウルの弟子", samples, 100, "件"],
    ["glossary", "ことば集め", terms, 1, "語"],
    ["glossary", "ことば博士", terms, 10, "語"],
  ].map(([name, label, now, goal, unit]) => ({ name, label, now, goal, unit, got: now >= goal }));
}

/** 今の成長のようすをまとめて返す */
function getGrowth() {
  const days = { [dateKey()]: 0, ...readStore(GROWTH_KEY, {}) };
  const visits = Object.keys(days).length;
  const samples = readStore("sws-learned", []).length;
  const terms = readStore("sws-learned-terms", []).length;
  const drops = visits * DROPS.visit + samples * DROPS.sample + terms * DROPS.term;

  const stage = TREE_STAGES.findLastIndex((s) => drops >= s.need);
  const next = TREE_STAGES[stage + 1];
  const from = TREE_STAGES[stage].need;
  return {
    days, visits, samples, terms, drops, stage, next, ...getStreak(days), pace: getPace(days),
    progress: next ? (drops - from) / (next.need - from) : 1,
    rest: next ? next.need - drops : 0,
    today: DROPS.visit + days[dateKey()],
  };
}

/** 「学んだ!」「おぼえた!」を押したときに呼ぶ。kind は "sample" か "term" */
function recordLearn(kind, isLearned) {
  const gain = DROPS[kind];
  const growth = getGrowth();
  const { days } = growth;
  days[dateKey()] = Math.max(0, days[dateKey()] + (isLearned ? gain : -gain));
  saveDays(days);
  if (!isLearned) return;

  const grew = growth.drops - gain < TREE_STAGES[growth.stage].need;
  if (grew) {
    celebrate(growth);
    return;
  }

  document.querySelector(".crowl-toast")?.remove();
  const toast = document.createElement("div");
  toast.className = "crowl-toast";
  toast.setAttribute("role", "status");
  toast.innerHTML = `${crowlFace({ mood: "happy" })}<p><strong>よく学んだのう。+${gain} しずく!</strong><br>${growth.next ? `「${growth.next.name}」まで あと ${growth.rest} しずく` : "まなびの大樹、完成じゃ!"}</p>`;
  document.body.append(toast);
  setTimeout(() => toast.remove(), 4000);
}

/** 木が次の段階に育ったときのお祝い */
function celebrate(growth) {
  const stage = TREE_STAGES[growth.stage];
  const colors = ["#ff9ecb", "#ffd43b", "#7fd0f7", "#8fdcb0", "#c9b6ff"];
  const confetti = Array.from({ length: 40 }, (_, i) =>
    `<i style="left:${Math.random() * 100}%;background:${colors[i % 5]};animation-delay:${Math.random() * 1.5}s"></i>`
  ).join("");

  const dialog = document.createElement("dialog");
  dialog.className = "celebrate";
  dialog.innerHTML = `
    <div class="confetti" aria-hidden="true">${confetti}</div>
    <div class="celebrate-picture">${forestSvg(growth, "690 60 600 600")}</div>
    <h2>木が「${stage.name}」に育った!</h2>
    <p>${stage.news}。<br>ほほう、ようがんばったのう。</p>
    <form method="dialog"><button class="btn btn-primary">つづける</button></form>
    <p class="celebrate-link"><a href="growth.html">成長の記録を見る</a></p>`;
  dialog.addEventListener("close", () => dialog.remove());
  document.body.append(dialog);
  dialog.showModal();
}

// 今日の「来た」を記録する。そのしずくで木が育ったら、お祝いする
{
  const firstToday = !(dateKey() in readStore(GROWTH_KEY, {}));
  const growth = getGrowth();
  saveDays(growth.days);
  if (firstToday && growth.stage > 0 && growth.drops - DROPS.visit < TREE_STAGES[growth.stage].need) celebrate(growth);
}
