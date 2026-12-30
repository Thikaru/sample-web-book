/* =========================================================
 * 「読んだ」の記録と、一覧の複数選択のしぼり込み(全部の一覧・説明ページで共通)
 * ---------------------------------------------------------
 * 保存先: このブラウザの localStorage だけ(サーバーには送らない)
 *   sws-read         … { sample: { id: "YYYY-MM-DD" }, term: {…}, guide: {…}, paper: {…} }
 *   sws-read-topics  … ホットトピックの読んだ記録(前からあるもの。["id", …])
 *
 *   watchReading(kind, id)          説明ページを最後まで読んだら、自動で「読んだ」にする
 *   isRead(kind, id) / readDate(kind, id)
 *   setupMultiFilter(bar, options)  分類などのボタンを、いくつでも選べるようにする
 * ========================================================= */

const READ_KEY = "sws-read";
const READ_TOPICS_STORE = "sws-read-topics";

function loadReadStore() {
  try {
    const data = JSON.parse(localStorage.getItem(READ_KEY));
    return data && typeof data === "object" ? data : {};
  } catch {
    return {};
  }
}

function loadReadTopicList() {
  try {
    const list = JSON.parse(localStorage.getItem(READ_TOPICS_STORE));
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

/** その種類で読んだものの id の一覧 */
function getReadIds(kind) {
  if (kind === "topic") return loadReadTopicList();
  return Object.keys(loadReadStore()[kind] || {});
}

function isRead(kind, id) {
  return getReadIds(kind).includes(id);
}

/** 読んだ日(わからないときは空) */
function readDate(kind, id) {
  if (kind === "topic") return "";
  return (loadReadStore()[kind] || {})[id] || "";
}

function markRead(kind, id) {
  try {
    if (kind === "topic") {
      const list = loadReadTopicList();
      if (!list.includes(id)) localStorage.setItem(READ_TOPICS_STORE, JSON.stringify([...list, id]));
      return;
    }
    const data = loadReadStore();
    data[kind] = data[kind] || {};
    if (!data[kind][id]) {
      const now = new Date();
      const pad = (n) => String(n).padStart(2, "0");
      data[kind][id] = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
      localStorage.setItem(READ_KEY, JSON.stringify(data));
    }
  } catch {
    /* 保存できないブラウザでは、記録しないだけ */
  }
}

/** 一覧のカードに付ける「読んだ」の印 */
function readBadge(kind, id) {
  if (!isRead(kind, id)) return "";
  const date = readDate(kind, id);
  return `<span class="badge badge-read" title="${date ? date + " に読みました" : "読みました"}">${icon("check")}読んだ</span>`;
}

/**
 * 説明ページの終わりまでスクロールし、ページを開いてから少したったら「読んだ」にする。
 * すでに読んだページなら、上に「前に読みました」と出す。
 */
function watchReading(kind, id, { root = document.querySelector("main"), minSeconds = 8 } = {}) {
  if (!root || !id) return;
  if (isRead(kind, id)) {
    const date = readDate(kind, id);
    root.insertAdjacentHTML("afterbegin", `<p class="read-note">${icon("check")}${date ? date + " に" : "前に"}読んだページです</p>`);
    return;
  }
  if (typeof IntersectionObserver === "undefined") return;
  const opened = Date.now();
  const end = document.createElement("div");
  end.className = "read-sentinel";
  end.setAttribute("aria-hidden", "true");
  root.append(end);

  let timer = null;
  const observer = new IntersectionObserver((entries) => {
    const visible = entries.some((e) => e.isIntersecting);
    clearTimeout(timer);
    if (!visible) return;
    const wait = Math.max(0, minSeconds * 1000 - (Date.now() - opened));
    timer = setTimeout(() => {
      observer.disconnect();
      markRead(kind, id);
      showReadToast();
    }, wait);
  });
  observer.observe(end);
}

function showReadToast() {
  const toast = document.createElement("p");
  toast.className = "read-toast";
  toast.setAttribute("role", "status");
  toast.innerHTML = `${icon("check")}最後まで読みました。一覧に「読んだ」の印が付きます`;
  document.body.append(toast);
  setTimeout(() => toast.classList.add("is-hiding"), 3200);
  setTimeout(() => toast.remove(), 4000);
}

/**
 * しぼり込みのボタンを、いくつでも選べるようにする。
 * 何も選んでいないとき(「すべて」)は全部を出す。選ぶと、選んだもののどれかに当てはまるものを出す。
 * @returns Set(選んでいる値)。onChange は選びなおすたびに呼ばれる
 */
function setupMultiFilter(bar, options, onChange) {
  const selected = new Set();
  bar.insertAdjacentHTML("beforeend", [["all", "すべて"], ...options]
    .map(([value, label]) => `<button type="button" class="filter-btn" data-filter="${escapeHtml(value)}" aria-pressed="false">${label}</button>`)
    .join("") + `<span class="filter-hint">いくつでも選べます</span>`);
  const paint = () => bar.querySelectorAll(".filter-btn").forEach((b) => {
    const on = b.dataset.filter === "all" ? selected.size === 0 : selected.has(b.dataset.filter);
    b.classList.toggle("is-active", on);
    b.setAttribute("aria-pressed", String(on));
  });
  bar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    const value = btn.dataset.filter;
    if (value === "all") selected.clear();
    else if (selected.has(value)) selected.delete(value);
    else selected.add(value);
    paint();
    onChange();
  });
  paint();
  return selected;
}

/** 何も選んでいないか、選んだもののどれかに当てはまるか */
function matchesAny(selected, ...values) {
  return selected.size === 0 || values.some((v) => selected.has(String(v)));
}

/** 「読んだ・まだ」のしぼり込み(extra は、おぼえた・学んだ などの追加の条件) */
const READ_FILTERS = [["unread", "まだ読んでいない"], ["read", "読んだ"]];

function matchesReadFilter(selected, kind, id, extra = {}) {
  if (selected.size === 0) return true;
  const read = isRead(kind, id);
  return (selected.has("read") && read) || (selected.has("unread") && !read) ||
    Object.entries(extra).some(([key, ok]) => selected.has(key) && ok);
}

/** 「読んだ」を付けたり外したりする(ボタン用)。付けたら true */
function toggleRead(kind, id) {
  try {
    if (kind === "topic") {
      const list = loadReadTopicList();
      const next = list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
      localStorage.setItem(READ_TOPICS_STORE, JSON.stringify(next));
      return next.includes(id);
    }
    if (isRead(kind, id)) {
      const data = loadReadStore();
      delete data[kind][id];
      localStorage.setItem(READ_KEY, JSON.stringify(data));
      return false;
    }
  } catch {
    return isRead(kind, id);
  }
  markRead(kind, id);
  return true;
}
