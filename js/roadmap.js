/* =========================================================
 * AI 勉強ロードマップ(roadmap.html)
 * ---------------------------------------------------------
 * 段階(ROADMAP_STAGES)ごとに、読むもの(用語・論文・見本・記事)を並べる。
 * 読んだかどうかは js/reading.js の記録(と、おぼえた・学んだの記録)で数える。
 * 新しく足した数学・AI開発の用語や論文は、どの段階にも書いていなければ、下の決まりで自動で入る。
 *
 * 保存先: localStorage の sws-roadmap … { levels: { 段階の id: "none" | "heard" | "explain" }, goals: [...] }
 * ========================================================= */

const ROADMAP_GOALS = [
  ["app", "AI を使ったアプリを作る"],
  ["math", "AI のしくみを数式から理解する"],
  ["research", "最新の研究を追う"],
  ["dev", "AI で開発を速くする"],
];

const ROADMAP_LEVELS = [
  ["none", "知らない"],
  ["heard", "聞いたことがある"],
  ["explain", "人に説明できる"],
];

const ROADMAP_STAGES = [
  {
    id: "math",
    title: "数学の土台",
    goals: ["math", "research"],
    check: "ベクトルの内積、行列の掛け算、softmax、微分と勾配降下法が、AI のどこで使われているかを説明できる",
    summary: "AI の中の計算は、ほとんどがベクトル・行列・確率・微分でできています。式の形と意味がわかると、論文や AI の説明がぐっと読みやすくなります。",
    items: [["term", "math-vectors-dot-product"], ["term", "math-matrix-multiplication"], ["term", "math-mean-variance-std"], ["term", "math-exp-log"], ["term", "math-probability-softmax"], ["term", "math-derivative-gradient-descent"], ["term", "math-loss-cross-entropy"], ["term", "math-activation-functions"]],
    auto: (x) => x.kind === "term" && x.category === "数学",
  },
  {
    id: "llm",
    title: "LLM のしくみ",
    goals: ["app", "math", "research", "dev"],
    check: "LLM が次のトークンを予測して文を書くこと、学習と推論のちがい、コンテキストウィンドウの意味を説明できる",
    summary: "LLM がどうやって文を書くのか、何を知っていて何を知らないのかを知る段階です。古典の論文で、今の AI の土台も読みます。",
    items: [["term", "ai-llm-basics"], ["term", "ai-tokens-context"], ["term", "ai-training-vs-inference"], ["term", "ai-embeddings"], ["term", "ai-hallucination"], ["term", "ai-reasoning-thinking-effort"], ["paper", "word2vec-2013"], ["paper", "transformer-2017"], ["paper", "gpt3-few-shot-2020"], ["term", "ai-tokenizer-bpe"], ["term", "ai-quantization"], ["term", "ai-transformer-attention"], ["term", "ai-distillation"]],
    auto: (x) => x.kind === "paper" && x.era === "古典",
  },
  {
    id: "api",
    title: "AI を API で使う",
    goals: ["app", "dev"],
    check: "システムプロンプト・構造化出力・ストリーミング・レート制限・料金を考えて、AI の API を呼ぶプログラムを書ける",
    summary: "自分のプログラムから AI を呼び出すための基本です。プロンプトの書き方、答えの形、速さと料金、キーの守り方を学びます。",
    items: [["term", "ai-prompt-basics"], ["term", "ai-system-prompt-roles"], ["term", "ai-structured-output"], ["term", "ai-streaming"], ["term", "ai-rate-limits-retry"], ["term", "ai-prompt-caching"], ["term", "ai-api-key-safety"], ["term", "ai-model-selection"], ["term", "ai-multimodal-vision-pdf"], ["term", "ai-open-weight-local-llm"]],
  },
  {
    id: "rag",
    title: "RAG と検索",
    goals: ["app"],
    check: "資料を小さく分け、ベクトルとキーワードで検索し、並べかえて AI に渡す流れを、自分で組み立てられる",
    summary: "AI に、自分たちの資料をもとに答えさせるしくみです。何を・何件・どの順に渡すかで、答えの質が大きく変わります。",
    items: [["term", "ai-rag"], ["term", "ai-chunking"], ["term", "ai-vector-database-pgvector"], ["term", "ai-hybrid-search"], ["term", "ai-reranking"], ["paper", "lost-in-the-middle-2023"], ["term", "ai-fine-tuning-vs-rag"], ["term", "ai-embedding-model-choice"]],
  },
  {
    id: "agent",
    title: "エージェントと安全",
    goals: ["app", "dev"],
    check: "道具を使う AI エージェントを作るときに、権限・人の承認・入力と出力のチェックをどこに置くかを決められる",
    summary: "AI に道具を持たせて、自分で調べたり操作したりさせる段階です。できることが増えるぶん、守り方が大事になります。",
    items: [["term", "ai-tool-use-agents"], ["term", "ai-guardrails"], ["term", "ai-prompt-injection-defense"], ["term", "ai-agent-design-patterns"], ["term", "ai-context-engineering"], ["term", "ai-compaction"]],
  },
  {
    id: "eval",
    title: "評価と運用",
    goals: ["app", "research"],
    check: "自分の仕事のテスト(eval)を作り、プロンプトやモデルを変えたときに、よくなったかを数で判断できる",
    summary: "AI の答えが本当によいかを確かめる段階です。プロンプトやモデルを変えるたびに、テストで確かめる習慣をつけます。",
    items: [["term", "ai-evals"], ["term", "ai-llm-as-judge"], ["term", "ai-observability-tracing"]],
  },
  {
    id: "dev",
    title: "AI で開発を速くする",
    goals: ["dev"],
    check: "AI に任せる仕事と自分で確かめる仕事を分け、変更を git で見なおしながら、AI と一緒に開発を進められる",
    summary: "AI のコーディングアシスタントやエージェントを、ふだんの開発で上手に使う段階です。AI が変えた所を、自分で確かめる力も大事です。",
    items: [["term", "ai-prompt-basics"], ["term", "ai-tool-use-agents"], ["term", "git-status-diff"], ["term", "github-actions"], ["topic", "claude-opus-5-6-sonnet-5-6"], ["topic", "openai-skydive-computer-use"], ["term", "ai-coding-assistant-tips"]],
  },
  {
    id: "frontier",
    title: "研究の最前線",
    goals: ["research", "math"],
    check: "新しい論文の要約と結果の表を読み、自分の仕事に取り入れられるか、どんな限界があるかを判断できる",
    summary: "AI を人の好みに合わせる学習や、考える力を伸ばす強化学習など、これからの AI を支える研究を読みます。",
    items: [["paper", "dpo-2023"], ["paper", "deepseek-r1-2025"]],
    auto: (x) => (x.kind === "paper" && x.era === "最近") || (x.kind === "topic" && x.category === "AI"),
  },
];

/* 読むものを、同じ形にそろえる */
function roadmapItem(kind, id) {
  if (kind === "term") {
    const t = TERMS.find((x) => x.id === id);
    return t && { kind, id, title: t.term, category: t.category, href: "term.html?id=" + id, label: "用語", difficulty: difficultyOf(t) };
  }
  if (kind === "paper") {
    const p = PAPERS.find((x) => x.id === id);
    return p && { kind, id, title: p.title, era: p.era, href: "paper.html?id=" + id, label: "論文", difficulty: difficultyOf(p) };
  }
  if (kind === "topic") {
    const t = TOPICS.find((x) => x.id === id);
    return t && { kind, id, title: t.title, category: t.category, href: "topic.html?id=" + id, label: "記事", difficulty: difficultyOf(t) };
  }
  if (kind === "sample") {
    const s = SAMPLES.find((x) => x.id === id);
    return s && { kind, id, title: s.title, href: "sample.html?id=" + id, label: "見本", difficulty: difficultyOf(s) };
  }
  return null;
}

/** 段階ごとの読むもの(書いたもの + 自動で入るもの)。AI開発の用語で、どこにもないものは最後の段階に入る */
function roadmapStages() {
  const all = [
    ...TERMS.map((t) => roadmapItem("term", t.id)),
    ...PAPERS.map((p) => roadmapItem("paper", p.id)),
    ...TOPICS.map((t) => roadmapItem("topic", t.id)),
  ].filter(Boolean);
  const placed = new Set(ROADMAP_STAGES.flatMap((s) => s.items.map(([k, id]) => k + ":" + id)));
  const stages = ROADMAP_STAGES.map((s) => {
    const items = s.items.map(([k, id]) => roadmapItem(k, id)).filter(Boolean);
    if (s.auto) all.filter((x) => !placed.has(x.kind + ":" + x.id) && s.auto(x)).forEach((x) => { items.push(x); placed.add(x.kind + ":" + x.id); });
    return { ...s, items };
  });
  const rest = all.filter((x) => x.kind === "term" && x.category === "AI開発" && !placed.has("term:" + x.id));
  if (rest.length) {
    stages.push({ id: "new", title: "新しく増えた AI開発の用語", goals: ["app", "dev"], check: "新しく増えた用語を読み、どの段階の話かを自分で位置づけられる", summary: "毎日増える AI開発の用語のうち、まだ段階に入れていないものです。", items: rest });
  }
  return stages;
}

/** 読んだ(おぼえた・学んだ もふくむ)か */
function roadmapDone(item) {
  if (isRead(item.kind, item.id)) return true;
  if (item.kind === "term" && typeof getLearnedTermIds === "function") return getLearnedTermIds().includes(item.id);
  if (item.kind === "sample" && typeof getLearnedIds === "function") return getLearnedIds().includes(item.id);
  return false;
}

const ROADMAP_KEY = "sws-roadmap";

function loadRoadmap() {
  try {
    const data = JSON.parse(localStorage.getItem(ROADMAP_KEY)) || {};
    return { levels: data.levels || {}, goals: Array.isArray(data.goals) ? data.goals : [] };
  } catch {
    return { levels: {}, goals: [] };
  }
}

function saveRoadmap(data) {
  try {
    localStorage.setItem(ROADMAP_KEY, JSON.stringify(data));
  } catch {
    /* 保存できないブラウザでは、このページを開いている間だけ使う */
  }
}

/**
 * 次に読むもの。ゴールを選んでいれば、そのゴールに関係する段階だけから選ぶ。
 * 「人に説明できる」にした段階は飛ばす。段階の順に、まだ読んでいないものを、やさしい順に出す。
 */
function roadmapNext(stages, data, count = 5) {
  const goals = new Set(data.goals);
  const picks = [];
  for (const s of stages) {
    if (data.levels[s.id] === "explain") continue;
    if (goals.size && !s.goals.some((g) => goals.has(g))) continue;
    const todo = s.items.filter((x) => !roadmapDone(x) && !picks.some((p) => p.kind === x.kind && p.id === x.id))
      .sort((a, b) => a.difficulty - b.difficulty);
    for (const x of todo) {
      picks.push({ ...x, stage: s.title });
      if (picks.length >= count) return picks;
    }
  }
  return picks;
}
