/* =========================================================
 * 選んだ文字を AI に聞く・検索する(全ページ共通)
 * ---------------------------------------------------------
 * 解説の文字を選ぶと、小さなメニューが出る。
 * 質問文はコピーもするので、入力欄に入らなかったときは貼り付けて使える。
 * 選んだ文字は、メニューを押したときだけ、そのサービスに渡る。
 * ========================================================= */

{
  const SERVICES = [
    ["Gemini", () => "https://gemini.google.com/app"], // 質問文を渡す方法がないので、貼り付けてもらう
    ["ChatGPT", (q) => "https://chatgpt.com/?q=" + encodeURIComponent(q)],
    ["Claude", (q) => "https://claude.ai/new?q=" + encodeURIComponent(q)],
  ];

  const menu = document.createElement("div");
  menu.className = "ask-menu";
  menu.setAttribute("role", "group");
  menu.setAttribute("aria-label", "選んだ文字を調べる");
  menu.hidden = true;
  document.body.append(menu);

  function question(text) {
    const page = document.title.replace(" — Web Stack Lab", "");
    return text.length <= 30
      ? `「${text}」とは何ですか? Web 初心者にもわかるように、例を使って日本語で説明してください。(「${page}」を学んでいます)`
      : `次の文章を、Web 初心者にもわかるように、専門用語の意味と例を付けて日本語で説明してください。\n\n${text}`;
  }

  function show() {
    const selection = getSelection();
    const text = selection.toString().replace(/\s+/g, " ").trim().slice(0, 500);
    const node = selection.anchorNode;
    const el = node?.nodeType === Node.ELEMENT_NODE ? node : node?.parentElement;
    if (!text || !el?.closest("main, .hero, .lesson") || el.closest("input, textarea, [contenteditable]")) {
      menu.hidden = true;
      return;
    }

    const q = question(text);
    menu.innerHTML = `
      <p>AI に聞く <small>質問文もコピーします</small></p>
      ${SERVICES.map(([name, url]) => `<a href="${escapeHtml(url(q))}" target="_blank" rel="noopener" data-copy>${name}</a>`).join("")}
      <a href="https://www.google.com/search?q=${encodeURIComponent(text.slice(0, 100))}" target="_blank" rel="noopener">検索</a>`;
    menu.dataset.question = q;
    menu.hidden = false;

    // PC では選んだ文字のすぐ下、スマホでは画面の下に出す(標準のメニューと重ならないように)
    menu.style.left = menu.style.top = "";
    if (matchMedia("(pointer: coarse)").matches) return;
    const rect = selection.getRangeAt(0).getBoundingClientRect();
    menu.style.left = Math.max(12, Math.min(rect.left, innerWidth - menu.offsetWidth - 24)) + "px";
    menu.style.top = Math.max(12, Math.min(rect.bottom + 10, innerHeight - menu.offsetHeight - 12)) + "px";
  }

  let timer = 0;
  document.addEventListener("selectionchange", () => {
    clearTimeout(timer);
    timer = setTimeout(show, 350);
  });
  addEventListener("scroll", () => {
    if (!matchMedia("(pointer: coarse)").matches) menu.hidden = true;
  }, { passive: true });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") menu.hidden = true;
  });

  menu.addEventListener("click", (e) => {
    if (e.target.closest("[data-copy]")) navigator.clipboard?.writeText(menu.dataset.question).catch(() => {});
  });
}
