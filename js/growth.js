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
    days, visits, samples, terms, drops, stage, next,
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
  document.querySelector(".crowl-toast")?.remove();
  const toast = document.createElement("div");
  toast.className = "crowl-toast";
  toast.setAttribute("role", "status");
  toast.innerHTML = `${crowlFace({ mood: "happy" })}<p><strong>${
    grew ? `ほほう! 木が「${TREE_STAGES[growth.stage].name}」に育ったぞ` : `よく学んだのう。+${gain} しずく!`
  }</strong><br>${growth.next ? `「${growth.next.name}」まで あと ${growth.rest} しずく` : "まなびの大樹、完成じゃ!"}</p>`;
  document.body.append(toast);
  setTimeout(() => toast.remove(), 4000);
}

saveDays(getGrowth().days); // 今日の「来た」を記録
