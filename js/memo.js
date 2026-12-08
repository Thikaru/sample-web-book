/* =========================================================
 * メモ帳(全ページ共通)
 * ---------------------------------------------------------
 * 右下のボタンで開閉する、画面下のメモ帳。
 * 見出し・太字・リスト・コードと、ページの図や文章への「参照」を書ける。
 *
 * 保存先: localStorage
 *   sws-memos    … [{ id, html, updated }]
 *   sws-memo-ui  … { open, current }
 *
 * 参照は <div data-ref="JSON"> として保存し、表示のたびに
 * カードを組み立て直す。JSON の中身は次のとおり。
 *   { id, page, title, kind: "image" | "text", text, src, tag, key, nth }
 * ========================================================= */

(() => {
  const MEMOS_KEY = "sws-memos";
  const UI_KEY = "sws-memo-ui";
  const TARGETS = "h1, h2, h3, h4, p, li, pre, figure";

  /* ---------- 保存と読み込み ---------- */

  function read(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  }

  function write(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }

  function loadMemos() {
    const memos = read(MEMOS_KEY, []);
    return Array.isArray(memos) ? memos.filter((m) => m && m.id) : [];
  }

  const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const tidy = (text) => text.replace(/\s+/g, " ").trim();

  const ui = { open: false, current: "", ...read(UI_KEY, {}) };
  const saveUi = () => write(UI_KEY, ui);

  /* ---------- 画面の部品 ---------- */

  const root = document.createElement("div");
  root.className = "memo-root";
  root.innerHTML = `
    <section class="memo-panel" id="memoPanel" aria-label="メモ帳" hidden>
      <div class="memo-bar">
        <select class="memo-select" aria-label="メモを選ぶ"></select>
        <button type="button" data-act="new">${icon("plus")} 新しいメモ</button>
        <button type="button" data-act="delete">${icon("trash")} 削除</button>
        <button type="button" data-act="backup">${icon("save")} 引っこし</button>
        <span class="memo-status" role="status"></span>
      </div>
      <div class="memo-bar memo-tools">
        <button type="button" data-act="h3">見出し</button>
        <button type="button" data-act="bold"><b>太字</b></button>
        <button type="button" data-act="list">・リスト</button>
        <button type="button" data-act="code">&lt;/&gt; コード</button>
        <button type="button" data-act="ref" class="memo-ref-btn">${icon("link")} 参照をつける</button>
      </div>
      <div class="memo-editor" contenteditable="true" role="textbox" aria-multiline="true"
        aria-label="メモの本文" data-placeholder="今日やったことや、気づいたことを書こう"></div>
    </section>
    <div class="memo-pick" hidden>
      <span>参照したい図や文章をクリック</span>
      <button type="button" data-act="cancel">やめる</button>
    </div>
    <button type="button" class="memo-fab" aria-controls="memoPanel"></button>`;
  document.body.append(root);

  const $ = (selector) => root.querySelector(selector);
  const panel = $(".memo-panel");
  const editor = $(".memo-editor");
  const select = $(".memo-select");
  const status = $(".memo-status");
  const pickBar = $(".memo-pick");
  const fab = $(".memo-fab");

  /* ---------- 参照カード ---------- */

  // このサイトの中のページ・画像だけを許可する
  const isPage = (page) => /^[\w-]+\.html(\?[^#]*)?$/.test(page);
  const isImage = (src) => /^img\/[\w\-/]+\.(svg|png|jpe?g|webp|gif)$/.test(src);

  function createCard(ref) {
    if (!ref || !isPage(ref.page) || !/^\w+$/.test(ref.id)) return null;

    const card = document.createElement("div");
    card.className = "memo-ref";
    card.contentEditable = "false";
    card.dataset.ref = JSON.stringify(ref);

    const link = document.createElement("a");
    link.href = ref.page + "#memo-" + ref.id;
    link.title = "参照した場所を開く";

    if (ref.kind === "image" && isImage(ref.src)) {
      const img = document.createElement("img");
      img.src = ref.src;
      img.alt = "";
      link.append(img);
    }

    const body = document.createElement("span");
    body.className = "memo-ref-body";
    const from = document.createElement("small");
    from.innerHTML = icon("link");
    from.append(" 参照: " + ref.title);
    const text = document.createElement("span");
    text.textContent = ref.text;
    body.append(from, text);
    link.append(body);

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "memo-ref-remove";
    remove.textContent = "✕";
    remove.setAttribute("aria-label", "この参照を外す");

    card.append(link, remove);
    return card;
  }

  function parseRef(el) {
    try {
      return JSON.parse(el.dataset.ref);
    } catch {
      return null;
    }
  }

  /* ---------- 本文の整形(使ってよいタグだけを残す) ---------- */

  const ALLOWED = { H3: "h3", P: "p", DIV: "p", B: "b", STRONG: "b", UL: "ul", LI: "li", PRE: "pre", CODE: "code", BR: "br" };

  // forSave が true なら参照は data-ref だけ、false なら表示用カードにする
  function copyNodes(from, to, forSave) {
    from.childNodes.forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        to.append(node.data);
        return;
      }
      if (node.nodeType !== Node.ELEMENT_NODE) return;

      if (node.dataset.ref) {
        const ref = parseRef(node);
        let card = createCard(ref);
        if (card && forSave) {
          card = document.createElement("div");
          card.dataset.ref = JSON.stringify(ref);
        }
        if (card) to.append(card);
        return;
      }

      const tag = ALLOWED[node.tagName];
      if (!tag) {
        copyNodes(node, to, forSave); // 知らないタグは中身だけ残す
        return;
      }
      // p の中に見出しやリストが入っていたら、まとめ役の div とみなして外す
      if (tag === "p" && node.querySelector("h3, p, div, ul, pre")) {
        copyNodes(node, to, forSave);
        return;
      }
      const copy = document.createElement(tag);
      copyNodes(node, copy, forSave);
      to.append(copy);
    });
  }

  function setBody(html) {
    // DOMParser の文書ではスクリプトが動かず、画像も読み込まれない
    const doc = new DOMParser().parseFromString(html, "text/html");
    editor.replaceChildren();
    copyNodes(doc.body, editor, false);
    keepLastLine();
    paintPlaceholder();
  }

  function getBody() {
    const box = document.createElement("div");
    copyNodes(editor, box, true);
    return box.innerHTML;
  }

  function emptyLine() {
    const p = document.createElement("p");
    p.append(document.createElement("br"));
    return p;
  }

  // 参照やコードの下にも続きを書けるよう、最後に空行を用意する
  function keepLastLine() {
    const last = editor.lastElementChild;
    if (!last || last.matches(".memo-ref, pre")) editor.append(emptyLine());
  }

  function paintPlaceholder() {
    const empty = !editor.textContent.trim() && !editor.querySelector(".memo-ref, li, pre, h3");
    editor.classList.toggle("is-empty", empty);
  }

  /* ---------- メモの一覧 ---------- */

  function memoTitle(memo) {
    const doc = new DOMParser().parseFromString(memo.html || "", "text/html");
    const line = [...doc.body.children].map((el) => tidy(el.textContent)).find(Boolean) || tidy(doc.body.textContent);
    return line ? line.slice(0, 24) : "新しいメモ";
  }

  function paintSelect() {
    const memos = loadMemos().sort((a, b) => b.updated - a.updated);
    if (!memos.some((m) => m.id === ui.current)) {
      memos.unshift({ id: ui.current, html: "", updated: Date.now() });
    }
    select.replaceChildren(
      ...memos.map((m) => {
        const date = new Date(m.updated);
        const label = `${date.getMonth() + 1}/${date.getDate()} ${memoTitle(m)}`;
        return new Option(label, m.id, false, m.id === ui.current);
      })
    );
  }

  function openMemo(id) {
    ui.current = id || newId();
    saveUi();
    setBody(loadMemos().find((m) => m.id === ui.current)?.html || "");
    paintSelect();
  }

  let saveTimer = null;
  let statusTimer = null;

  function save() {
    clearTimeout(saveTimer);
    saveTimer = null;
    // 別のタブで書いたメモを消さないよう、毎回読み直してから自分の分だけ差し替える
    const others = loadMemos().filter((m) => m.id !== ui.current);
    const ok = write(MEMOS_KEY, [...others, { id: ui.current, html: getBody(), updated: Date.now() }]);
    status.innerHTML = ok ? icon("save") + " 保存しました" : icon("warning") + " 保存できませんでした";
    clearTimeout(statusTimer);
    if (ok) statusTimer = setTimeout(() => (status.textContent = ""), 1500);
    paintSelect();
  }

  function flush() {
    if (saveTimer) save();
  }

  function changed() {
    keepLastLine();
    paintPlaceholder();
    clearTimeout(saveTimer);
    saveTimer = setTimeout(save, 400);
  }

  /* ---------- 開く・閉じる ---------- */

  function paintOpen() {
    panel.hidden = !ui.open;
    document.body.classList.toggle("memo-open", ui.open);
    fab.innerHTML = ui.open ? "✕ メモを閉じる" : icon("memo") + " メモ";
    fab.setAttribute("aria-expanded", ui.open);
  }

  fab.addEventListener("click", () => {
    ui.open = !ui.open;
    flush();
    saveUi();
    paintOpen();
    if (ui.open) editor.focus();
  });

  /* ---------- カーソル位置 ---------- */

  let caret = null; // 最後にメモの中にあったカーソル

  document.addEventListener("selectionchange", () => {
    const selection = getSelection();
    if (selection.rangeCount && editor.contains(selection.anchorNode)) {
      caret = selection.getRangeAt(0).cloneRange();
    }
  });

  function restoreCaret() {
    // すでにメモの中にいるなら触らない(「次の文字から太字」の状態が消えるため)
    if (document.activeElement === editor && editor.contains(getSelection().anchorNode)) return;
    editor.focus();
    if (!caret || !editor.contains(caret.startContainer)) {
      caret = document.createRange();
      caret.selectNodeContents(editor.lastElementChild || editor);
      caret.collapse(false);
    }
    const selection = getSelection();
    selection.removeAllRanges();
    selection.addRange(caret);
  }

  function caretClosest(selector) {
    const node = getSelection().anchorNode;
    const el = node?.nodeType === Node.ELEMENT_NODE ? node : node?.parentElement;
    const found = el?.closest(selector);
    return found && found !== editor && editor.contains(found) ? found : null;
  }

  /* ---------- 書式 ----------
   * execCommand は非推奨だが、「元に戻す」(Ctrl/⌘+Z)まで面倒を見てくれる
   * 代わりの標準機能がまだ無いので使っている。 */

  const run = (command, value) => document.execCommand(command, false, value);

  const formats = {
    h3: () => run("formatBlock", caretClosest("h3") ? "<p>" : "<h3>"),
    bold: () => run("bold"),
    list: () => run("insertUnorderedList"),
    code() {
      const selected = getSelection().toString();
      if (caretClosest("pre")) {
        run("formatBlock", "<p>");
      } else if (selected && !selected.includes("\n")) {
        // 行の一部を選んでいるときは、文中のコードにする
        const code = document.createElement("code");
        code.textContent = selected;
        run("insertHTML", code.outerHTML + "&nbsp;");
      } else {
        run("formatBlock", "<pre>");
      }
    },
  };

  /* ---------- 参照をつける ---------- */

  function pageTargets() {
    return [...document.querySelectorAll("main, .hero")].flatMap((area) =>
      [...area.querySelectorAll(TARGETS)].filter((el) => tidy(el.textContent) || el.matches("figure"))
    );
  }

  const keyOf = (el) => (el.matches("figure") ? el.querySelector("img")?.getAttribute("src") || "" : tidy(el.textContent).slice(0, 80));

  function targetFrom(node) {
    const el = node?.nodeType === Node.ELEMENT_NODE ? node : node?.parentElement;
    const target = el?.closest("figure") || el?.closest(TARGETS);
    return target?.closest("main, .hero") ? target : null;
  }

  function createRef(el, quote) {
    const tag = el.tagName;
    const key = keyOf(el);
    const img = el.matches("figure") ? el.querySelector("img") : null;
    const same = pageTargets().filter((x) => x.tagName === tag && keyOf(x) === key);
    const page = location.pathname.split("/").pop() || "index.html";
    return {
      id: newId(),
      page: page + location.search,
      title: document.title.replace(" — Web Stack Lab", ""),
      kind: img ? "image" : "text",
      text: tidy(img ? el.querySelector("figcaption")?.textContent || img.alt : quote || el.textContent).slice(0, 120),
      src: img ? img.getAttribute("src") : "",
      tag,
      key,
      nth: Math.max(0, same.indexOf(el)),
    };
  }

  function insertRef(ref) {
    const card = createCard(ref);
    if (!card) return;
    restoreCaret();

    // カーソルのある行の下に入れる。空行ならその行と入れ替える
    let line = caret.startContainer;
    while (line !== editor && line.parentNode !== editor) line = line.parentNode;
    if (line === editor) editor.append(card);
    else line.after(card);
    if (line !== editor && line.nodeName === "P" && !line.textContent.trim()) line.remove();

    if (!card.nextElementSibling || card.nextElementSibling.matches(".memo-ref")) card.after(emptyLine());
    caret = document.createRange();
    caret.setStart(card.nextElementSibling, 0);
    getSelection().removeAllRanges();
    getSelection().addRange(caret);
    changed();
    card.scrollIntoView({ block: "nearest" });
  }

  let picking = false;
  let hovered = null;

  function hover(el) {
    hovered?.classList.remove("memo-hover");
    hovered = el;
    hovered?.classList.add("memo-hover");
  }

  function setPicking(on) {
    picking = on;
    hover(null);
    document.body.classList.toggle("memo-picking", on);
    pickBar.hidden = !on;
    fab.hidden = on;
    panel.hidden = on || !ui.open;
  }

  function startRef() {
    // ページの文章を選択していれば、その部分をすぐ引用する
    const selection = getSelection();
    const quote = tidy(selection.toString());
    const target = quote && targetFrom(selection.getRangeAt(0).startContainer);
    if (target) insertRef(createRef(target, quote));
    else setPicking(true);
  }

  document.addEventListener("pointerover", (e) => {
    if (picking) hover(targetFrom(e.target));
  });

  // 選んでいる間は、リンクやボタンの本来の動きを止める
  document.addEventListener(
    "click",
    (e) => {
      if (!picking || root.contains(e.target)) return;
      e.preventDefault();
      e.stopPropagation();
      const target = targetFrom(e.target);
      if (!target) return;
      const ref = createRef(target);
      setPicking(false);
      insertRef(ref);
    },
    true
  );

  document.addEventListener("keydown", (e) => {
    if (picking && e.key === "Escape") {
      setPicking(false);
      restoreCaret();
    }
  });

  /* ---------- 参照した場所へ移動 ---------- */

  function findRef(id) {
    const inEditor = [...editor.querySelectorAll(".memo-ref")].map(parseRef);
    const inStorage = loadMemos().flatMap((m) =>
      [...new DOMParser().parseFromString(m.html || "", "text/html").querySelectorAll("[data-ref]")].map(parseRef)
    );
    return [...inEditor, ...inStorage].find((ref) => ref?.id === id);
  }

  function jump() {
    const id = location.hash.match(/^#memo-(\w+)$/)?.[1];
    const ref = id && findRef(id);
    if (!ref) return;

    const same = pageTargets().filter((el) => el.tagName === ref.tag && keyOf(el) === ref.key);
    const target = same[ref.nth] || same[0];
    if (!target) {
      status.textContent = "参照した場所が見つかりませんでした";
      return;
    }
    for (let d = target.closest("details"); d; d = d.parentElement.closest("details")) d.open = true;

    // ヘッダーとメモ帳にはさまれた、見えている範囲の中央に出す
    const top = document.querySelector(".site-header").offsetHeight + 16;
    const bottom = innerHeight - (ui.open ? panel.offsetHeight + 16 : 0);
    const box = target.getBoundingClientRect();
    scrollBy(0, box.top - top - Math.max(0, (bottom - top - box.height) / 2));
    target.classList.remove("memo-flash");
    void target.offsetWidth; // アニメーションを最初からやり直す
    target.classList.add("memo-flash");
    setTimeout(() => target.classList.remove("memo-flash"), 2500);
  }

  addEventListener("hashchange", jump);

  /* ---------- 操作の受け付け ---------- */

  // ボタンを押しても、文章やメモの選択が外れないようにする
  root.addEventListener("mousedown", (e) => {
    if (e.target.closest("button")) e.preventDefault();
  });

  root.addEventListener("click", (e) => {
    const act = e.target.closest("[data-act]")?.dataset.act;
    if (!act) return;

    if (formats[act]) {
      restoreCaret();
      formats[act]();
      changed();
    } else if (act === "ref") {
      startRef();
    } else if (act === "cancel") {
      setPicking(false);
      restoreCaret();
    } else if (act === "backup") {
      flush(); // 書きかけのメモも入るように、先に保存する
      openBackup();
    } else if (act === "new") {
      flush();
      openMemo();
      editor.focus();
    } else if (act === "delete") {
      if (!confirm("このメモを削除します。元に戻せません。よろしいですか?")) return;
      clearTimeout(saveTimer);
      saveTimer = null;
      const rest = loadMemos().filter((m) => m.id !== ui.current);
      write(MEMOS_KEY, rest);
      openMemo(rest.sort((a, b) => b.updated - a.updated)[0]?.id);
    }
  });

  select.addEventListener("change", () => {
    const id = select.value;
    flush();
    openMemo(id);
  });

  editor.addEventListener("click", (e) => {
    const card = e.target.closest(".memo-ref");
    if (!card) return;
    e.preventDefault();
    if (e.target.closest(".memo-ref-remove")) {
      card.remove();
      changed();
      return;
    }
    const link = e.target.closest("a");
    if (!link) return;
    flush();
    if (link.href === location.href) jump();
    else location.href = link.href;
  });

  editor.addEventListener("input", (e) => {
    // 改行したら太字や文中コードは引き継がない
    const line = e.inputType === "insertParagraph" && caretClosest("p, li, h3");
    if (line && !line.textContent && line.querySelector("b, strong, code")) {
      line.replaceChildren(document.createElement("br"));
      getSelection().collapse(line, 0);
    }
    changed();
  });

  // 貼り付けとドロップは、書式なしの文字だけ受け取る
  editor.addEventListener("paste", (e) => {
    e.preventDefault();
    run("insertText", e.clipboardData.getData("text/plain"));
  });
  editor.addEventListener("drop", (e) => e.preventDefault());

  editor.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" || e.shiftKey || e.isComposing || e.keyCode === 229) return;
    if (caretClosest("pre")) {
      e.preventDefault();
      run("insertLineBreak"); // コードの中の Enter は改行だけにする
    }
  });

  addEventListener("pagehide", flush);

  // 別のタブでの変更を取り込む(自分が書いている途中なら触らない)
  addEventListener("storage", (e) => {
    if (e.key !== MEMOS_KEY) return;
    if (!saveTimer && !editor.contains(document.activeElement)) openMemo(ui.current);
    else paintSelect();
  });

  /* ---------- はじめの表示 ---------- */

  run("defaultParagraphSeparator", "p");
  openMemo(ui.current || loadMemos()[0]?.id);
  paintOpen();
  jump();
})();
