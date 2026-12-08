/* =========================================================
 * まなびの森(トップページの風景)
 * ---------------------------------------------------------
 * 学んだぶんだけ、木と風景が豊かになる一枚絵。
 *   来た日       … 野原に花が1輪ずつ咲く
 *   学んだ見本   … 木にあかりが1つずつともる
 *   おぼえた用語 … ちょうが1匹ずつ遊びに来る
 *   しずくの合計 … 木の段階が上がり、風景に新しいものが増える
 *
 * forestSvg({ stage, progress, visits, samples, terms }, viewBox)
 * ========================================================= */

const TREE_STAGES = [
  { name: "たね", need: 0, news: "野原に、小さなたねがひとつ" },
  { name: "め", need: 3, news: "芽が出て、道しるべが立った" },
  { name: "なえぎ", need: 12, news: "きのこと柵が増え、森が広がった" },
  { name: "わかぎ", need: 30, news: "池ができて、ブランコがかかった" },
  { name: "はなの木", need: 60, news: "花が満開、鳥の家と灯ろうも" },
  { name: "まなびの大樹", need: 120, news: "木の上の図書館と、空に虹" },
];

const FOREST_LIMIT = { visits: 90, samples: 60, terms: 14 };

const forestSvg = (() => {
  const ink = "#4a3f5e";
  const TREE_X = 940;
  const GROUND = 530;
  const line = (width = 4) => `stroke="${ink}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"`;

  // いつ見ても同じ場所に出るように、番号から決まる「乱数」を使う
  const rand = (n, salt) => {
    const x = Math.sin(n * 127.1 + salt * 311.7) * 43758.5453;
    return x - Math.floor(x);
  };
  const times = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join("");

  /* ---------- 木 ---------- */

  // 葉のかたまり [x, y, 半径](幹の根もとが 0, 0)
  const crowns = {
    3: [[-62, -168, 48], [62, -168, 48], [0, -158, 56], [-36, -214, 50], [38, -212, 50], [0, -240, 44]],
    4: [[-118, -210, 56], [118, -210, 56], [-58, -186, 58], [58, -186, 58], [0, -204, 64], [-92, -268, 58], [92, -268, 58], [-34, -304, 62], [38, -306, 60], [0, -250, 66]],
    5: [[-196, -232, 58], [196, -232, 58], [-138, -206, 62], [138, -206, 62], [-70, -222, 62], [70, -222, 62], [-172, -300, 64], [172, -300, 64], [-112, -360, 66], [112, -360, 66], [-40, -396, 68], [42, -398, 66], [0, -320, 80], [-86, -290, 72], [86, -290, 72]],
  };

  function crown(stage, uid) {
    const blobs = crowns[stage];
    const each = (draw) => blobs.map(([x, y, r], i) => draw(x, y, r, i)).join("");
    return `
      <g fill="${ink}">${each((x, y, r) => `<circle cx="${x}" cy="${y}" r="${r + 5}"/>`)}</g>
      <g fill="#3fa77c">${each((x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}"/>`)}</g>
      <g fill="#62c894">${each((x, y, r) => `<circle cx="${x - r * 0.08}" cy="${y - r * 0.16}" r="${r * 0.84}"/>`)}</g>
      <g fill="#8fe0ae">${each((x, y, r) => `<circle cx="${x - r * 0.18}" cy="${y - r * 0.34}" r="${r * 0.54}"/>`)}</g>
      <g fill="none" stroke="#2f8f68" stroke-width="3.500" stroke-linecap="round" opacity=".55">${each((x, y, r, i) =>
        times(3, (k) => `<path d="M${x + (rand(i, k) - 0.5) * r * 1.2} ${y + (rand(i, k + 9) - 0.1) * r * 0.8}q6 7 12 0"/>`))}</g>
      ${each((x, y, r) => `<circle cx="${x - r * 0.3}" cy="${y - r * 0.5}" r="${r * 0.2}" fill="#d3f7dd" opacity=".75"/>`)}`;
  }

  // 葉の中の i 番目の場所
  function spot(stage, i, salt) {
    const blobs = crowns[stage];
    const [x, y, r] = blobs[(i * 7 + salt) % blobs.length];
    const turn = rand(i, salt) * Math.PI * 2;
    const far = Math.sqrt(rand(i, salt + 5)) * r * 0.82;
    return [x + Math.cos(turn) * far, y + Math.sin(turn) * far];
  }

  const blossom = (x, y, size, color, heart = "#ffd43b") =>
    `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${size})"><g fill="${color}" stroke="${ink}" stroke-width="2">${[0, 72, 144, 216, 288]
      .map((turn) => `<circle transform="rotate(${turn})" cy="-7" r="6"/>`)
      .join("")}</g><circle r="4.500" fill="${heart}"/></g>`;

  const leaf = (x, y, turn, size) =>
    `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${size})"><path d="M0 0C8-22 34-26 50-14C40 8 16 14 0 0Z" fill="#62c894" ${line(5 / size)}/><path d="M6-2Q24-10 42-12" fill="none" stroke="#d3f7dd" stroke-width="3" stroke-linecap="round"/></g>`;
  const leaves = (y, turn, size) => leaf(0, y, turn, size) + `<g transform="scale(-1 1)">${leaf(0, y - 10, turn, size)}</g>`;

  function trunk(w, h, uid) {
    return `
      <path d="M${-w * 2.1} 8Q${-w * 1.1} -6 ${-w} -${h * 0.35}L${-w * 0.8} -${h}H${w * 0.8}L${w} -${h * 0.35}Q${w * 1.1} -6 ${w * 2.1} 8Q${w} 2 ${w * 0.5} 12Q0 2 ${-w * 0.5} 12Q${-w} 2 ${-w * 2.1} 8Z" fill="url(#${uid}bark)" ${line(5)}/>
      <path d="M${-w * 0.4} -${h * 0.8}q${w * 0.2} ${h * 0.2} 0 ${h * 0.42}M${w * 0.3} -${h * 0.62}q${w * 0.25} ${h * 0.2} 0 ${h * 0.4}M${-w * 0.1} -${h * 0.3}v${h * 0.16}" fill="none" stroke="#7d5237" stroke-width="4" stroke-linecap="round"/>`;
  }

  const branch = (d, w) => `<path d="${d}" fill="none" stroke="${ink}" stroke-width="${w + 9}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#a8724b" stroke-width="${w}" stroke-linecap="round"/>`;

  function treeHouse(uid) {
    return `
      <path d="M-70 -196H70L56 -178H-56Z" fill="#a8724b" ${line()}/>
      <rect x="-46" y="-268" width="92" height="72" rx="4" fill="#ffe2b5" ${line()}/>
      <path d="M-64 -264L0 -322L64 -264Z" fill="#e0708f" ${line()}/>
      <path d="M-30 -280H30M-14 -296H14" stroke="#b94c6e" stroke-width="4" stroke-linecap="round"/>
      <path d="M-14 -196V-226a14 14 0 0 1 28 0V-196Z" fill="#8464e8" ${line()}/>
      <circle cx="7" cy="-214" r="2.500" fill="#ffd43b"/>
      <circle cx="-30" cy="-234" r="10" fill="#fff3a8" ${line(3)}/><circle cx="30" cy="-234" r="10" fill="#fff3a8" ${line(3)}/>
      <rect x="-30" y="-256" width="60" height="13" rx="3" fill="#fff" ${line(3)}/>
      <path d="M-18 -252v5M-8 -252v5M2 -252v5M12 -252v5M20 -252v5" stroke="#8464e8" stroke-width="4"/>
      <path d="M-12 -178V-4M14 -178V-4M${[-160, -138, -116, -94, -72, -50, -28].map((y) => `-12 ${y}H14`).join("M")}" fill="none" ${line(8)}/>
      <path d="M-12 -178V-4M14 -178V-4M${[-160, -138, -116, -94, -72, -50, -28].map((y) => `-12 ${y}H14`).join("M")}" fill="none" stroke="#e9c08f" stroke-width="3.500" stroke-linecap="round"/>`;
  }

  function tree(stage, uid, samples) {
    if (stage === 0) {
      return `<path d="M-60 8Q0 -46 60 8Z" fill="#a8724b" ${line(5)}/><ellipse cy="-30" rx="17" ry="21" fill="#e9b872" ${line(5)}/><path d="M-6 -38q2-8 8-9" fill="none" stroke="#fff3df" stroke-width="4" stroke-linecap="round"/>`;
    }
    if (stage === 1) {
      return `<path d="M0 4V-58" ${line(14)}/><path d="M0 4V-58" stroke="#62c894" stroke-width="6" stroke-linecap="round"/>${leaves(-54, -18, 1.3)}<path d="M-60 8Q0 -34 60 8Z" fill="#a8724b" ${line(5)}/>`;
    }
    if (stage === 2) {
      return `<path d="M0 4Q-6 -80 0 -160" fill="none" ${line(20)}/><path d="M0 4Q-6 -80 0 -160" fill="none" stroke="#a8724b" stroke-width="11" stroke-linecap="round"/>
        ${leaves(-64, -2, 1.3)}${leaves(-112, -14, 1.35)}${leaves(-158, -36, 1.35)}<path d="M-60 8Q0 -24 60 8Z" fill="#a8724b" ${line(5)}/>`;
    }

    const size = { 3: [17, 150], 4: [27, 200], 5: [44, 250] }[stage];
    const colors = ["#ffb3d1", "#fff", "#ffc9de", "#d8c8ff"];
    return `
      ${stage === 5 ? branch("M-20 -150Q-90 -170 -130 -220", 22) + branch("M20 -150Q90 -170 130 -220", 22) : ""}
      ${stage === 4 ? branch("M-10 -120Q-50 -140 -70 -190", 14) + branch("M10 -130Q50 -150 70 -190", 14) : ""}
      ${trunk(...size, uid)}
      ${crown(stage, uid)}
      ${stage > 3 ? times(stage === 4 ? 46 : 64, (i) => blossom(...spot(stage, i, 3), 0.75 + rand(i, 8) * 0.5, colors[i % 4])) : ""}
      ${stage === 5 ? treeHouse(uid) : ""}
      ${lights(stage, samples)}`;
  }

  // 学んだ見本の数だけともる、あかり
  function lights(stage, count) {
    return times(count, (i) => {
      const [x, y] = stage > 2 ? spot(stage, i, 11) : [(rand(i, 1) - 0.5) * 320, -50 - rand(i, 2) * 190];
      return `<g class="forest-light" style="animation-delay:-${(rand(i, 4) * 3).toFixed(1)}s" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><circle r="19" fill="#fff3a8" opacity=".5"/><circle r="9" fill="#ffd43b" stroke="${ink}" stroke-width="3"/><circle cx="-3" cy="-3" r="2.500" fill="#fff"/></g>`;
    });
  }

  /* ---------- 風景 ---------- */

  const cloud = (x, y, size) =>
    `<g class="forest-cloud" fill="#fff" opacity=".9"><g transform="translate(${x} ${y}) scale(${size})"><circle cx="-38" r="24"/><circle cx="-8" cy="-16" r="32"/><circle cx="30" cy="-4" r="26"/><rect x="-60" y="0" width="116" height="24" rx="12"/></g></g>`;

  const farTree = (x, y, size, color) =>
    `<g transform="translate(${x} ${y}) scale(${size})"><rect x="-5" y="-12" width="10" height="26" fill="#9a7a6a"/><circle cy="-40" r="32" fill="${color}"/><circle cx="-8" cy="-50" r="17" fill="#fff" opacity=".22"/></g>`;

  const mushroom = (x, y, size, color) =>
    `<g transform="translate(${x} ${y}) scale(${size})"><path d="M-9 0Q-6 -14 -8 -24H8Q6 -14 9 0Z" fill="#fff3df" ${line()}/><path d="M-27 -22C-25 -50 25 -50 27 -22Q0 -13 -27 -22Z" fill="${color}" ${line()}/><circle cx="-9" cy="-32" r="4" fill="#fff"/><circle cx="9" cy="-29" r="5" fill="#fff"/></g>`;

  const rainbow = () =>
    `<g fill="none" stroke-width="15" opacity=".62">${["#ff9aa8", "#ffc78a", "#fff09a", "#a5ebb5", "#9bd8fa", "#c9b6ff"]
      .map((color, i) => `<path d="M${420 + i * 15} 420A${520 - i * 15} ${390 - i * 15} 0 0 1 ${1460 - i * 15} 420" stroke="${color}"/>`)
      .join("")}</g>`;

  const pond = (uid) => `
    <ellipse cx="640" cy="558" rx="152" ry="34" fill="#e9d3a5" ${line()}/>
    <ellipse cx="640" cy="554" rx="138" ry="26" fill="url(#${uid}water)"/>
    <path class="forest-ripple" d="M560 552h44M626 564h58M690 548h32M604 542h26" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/>
    <path d="M574 562a17 8 0 1 0 22-7l-7 6Z" fill="#62c894" ${line(3)}/>${blossom(588, 552, 0.7, "#ffb3d1")}
    <path d="M700 566a14 7 0 1 0 18-6l-6 5Z" fill="#62c894" ${line(3)}/>`;

  const sign = () => `
    <path d="M776 566V496" ${line(13)}/><path d="M776 566V496" stroke="#a8724b" stroke-width="5" stroke-linecap="round"/>
    <path d="M736 472H808L826 490L808 508H736Z" fill="#e9c08f" ${line()}/>
    <path d="M758 482l-8 8l8 8M792 482l8 8l-8 8M780 480l-9 20" fill="none" stroke="#7d5237" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;

  const fence = () => `
    <g fill="#fff3df" ${line()}><path d="M1204 536h180v9h-180zM1204 558h180v9h-180z"/>${times(6, (i) => `<path d="M${1210 + i * 34} 580v-50l9-10l9 10v50z"/>`)}</g>`;

  const swing = (stage) => {
    const [x, top] = { 3: [60, 350], 4: [112, 320], 5: [168, 310] }[stage];
    return `<g class="forest-swing" style="transform-origin:${TREE_X + x}px ${top}px"><path d="M${TREE_X + x - 17} ${top}V498M${TREE_X + x + 17} ${top}V498" ${line(3.5)}/><rect x="${TREE_X + x - 26}" y="494" width="52" height="11" rx="4" fill="#e0708f" ${line()}/></g>`;
  };

  const lanterns = () => {
    const colors = ["#ffc78a", "#ff9ecb", "#9bd8fa", "#c9b6ff", "#a5ebb5"];
    return `<path d="M1112 322Q1230 404 1372 330" fill="none" ${line(3.5)}/><path d="M1372 330V560" ${line(13)}/><path d="M1372 330V560" stroke="#a8724b" stroke-width="5" stroke-linecap="round"/>
      ${colors.map((color, i) => {
        const x = 1164 + i * 42;
        const y = 365 - Math.pow((i - 2) / 2, 2) * 16;
        return `<circle cx="${x}" cy="${y + 20}" r="27" fill="#fff3a8" opacity=".45"/><rect x="${x - 12}" y="${y + 4}" width="24" height="31" rx="11" fill="${color}" ${line(3.5)}/><path d="M${x} ${y + 12}v15" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`;
      }).join("")}`;
  };

  const birdHouse = () => `
    <path d="M1292 580V478" ${line(12)}/><path d="M1292 580V478" stroke="#a8724b" stroke-width="5" stroke-linecap="round"/>
    <rect x="1264" y="430" width="56" height="50" rx="5" fill="#9bd8fa" ${line()}/><path d="M1254 434L1292 398L1330 434Z" fill="#e0708f" ${line()}/><circle cx="1292" cy="452" r="10" fill="${ink}"/>
    <path d="M1326 474q-5-25 15-25q15 0 14 14l11 2l-10 6q-5 11-19 9Z" fill="#ffd43b" ${line(3.5)}/><circle cx="1343" cy="461" r="2.500" fill="${ink}"/>`;

  // 来た日の数だけ咲く、野原の花
  function meadow(count) {
    const colors = ["#ff9ecb", "#fff", "#c9b6ff", "#ffc78a", "#9bd8fa", "#ffe27a"];
    return Array.from({ length: count }, (_, i) => {
      // はじめの花は木の近く、あとから遠くへ広がる
      const spread = Math.min(1, 0.28 + i / 50);
      const far = TREE_X + (rand(i, 21) - 0.6) * 1380 * spread;
      const x = far > 1375 ? far - 1300 : Math.max(25, far);
      return { x, y: 586 + rand(i, 22) * 52, color: colors[i % 6], size: 0.95 + rand(i, 23) * 0.5 };
    })
      .sort((a, b) => a.y - b.y)
      .map(({ x, y, color, size }) =>
        `<path d="M${x.toFixed(1)} ${(y + 24).toFixed(1)}v-22" stroke="#2f8f68" stroke-width="4" stroke-linecap="round"/><path d="M${x.toFixed(1)} ${(y + 18).toFixed(1)}q10-2 12-10q-11 0-12 10" fill="#3fa77c"/>${blossom(x, y, size, color, color === "#ffe27a" ? "#ffa94d" : "#ffd43b")}`)
      .join("");
  }

  // おぼえた用語の数だけ来る、ちょう
  function butterflies(count) {
    const colors = ["#9bd8fa", "#ffc78a", "#c9b6ff", "#ff9ecb"];
    return times(count, (i) => {
      const x = 700 + rand(i, 31) * 500;
      const y = 180 + rand(i, 32) * 330;
      return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(rand(i, 33) * 50 - 25).toFixed(0)}) scale(1.15)"><g class="forest-wing" style="animation-delay:-${rand(i, 34).toFixed(2)}s" fill="${colors[i % 4]}" ${line(2.5)}><path d="M0 0C-6-18-24-16-20-3C-18 5-6 4 0 0C-10 4-14 16-4 14C0 12 0 4 0 0Z"/><path d="M0 0C6-18 24-16 20-3C18 5 6 4 0 0C10 4 14 16 4 14C0 12 0 4 0 0Z"/></g><path d="M0-6V10M0-6l-5-7M0-6l5-7" ${line(2.5)}/></g>`;
    });
  }

  return function ({ stage = 0, progress = 0, visits = 1, samples = 0, terms = 0 } = {}, viewBox = "0 0 1400 660") {
    const uid = "f" + Math.random().toString(36).slice(2, 8);
    const farTrees = [4, 7, 12, 18, 25, 32][stage];
    const grow = stage === 5 ? 1 : 0.88 + 0.12 * progress;
    const crowl = crowlSvg({ mood: stage > 3 ? "happy" : "calm" }).replace('class="crowl"', 'x="1070" y="412" width="172" height="190"');

    return `<svg class="forest" viewBox="${viewBox}" preserveAspectRatio="xMidYMax slice" role="img" aria-label="まなびの森。木は「${TREE_STAGES[stage].name}」" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="${uid}sky" x2="0" y2="1"><stop stop-color="${stage > 3 ? "#8fd3fb" : "#b5e3fb"}"/><stop offset=".62" stop-color="#e6f6ff"/><stop offset="1" stop-color="#fff1d6"/></linearGradient>
        <radialGradient id="${uid}sun"><stop stop-color="#fff7c9"/><stop offset=".35" stop-color="#fff0a8" stop-opacity=".8"/><stop offset="1" stop-color="#fff0a8" stop-opacity="0"/></radialGradient>
        <linearGradient id="${uid}grass" x2="0" y2="1"><stop stop-color="#a9e6a0"/><stop offset="1" stop-color="#5dbd84"/></linearGradient>
        <linearGradient id="${uid}bark"><stop stop-color="#c48d60"/><stop offset=".5" stop-color="#a8724b"/><stop offset="1" stop-color="#83563a"/></linearGradient>
        <linearGradient id="${uid}water" x2="0" y2="1"><stop stop-color="#bdeafd"/><stop offset="1" stop-color="#62bdec"/></linearGradient>
      </defs>
      <rect y="-1200" width="1400" height="1201" fill="${stage > 3 ? "#8fd3fb" : "#b5e3fb"}"/>
      <rect width="1400" height="660" fill="url(#${uid}sky)"/>
      <circle cx="1220" cy="110" r="190" fill="url(#${uid}sun)"/><circle cx="1220" cy="110" r="44" fill="#ffe27a"/>
      ${stage === 5 ? rainbow() : ""}
      ${cloud(690, 96, 1)}${cloud(1060, 60, 0.7)}${cloud(330, 60, 0.75)}${cloud(1330, 210, 0.8)}
      <path d="M0 460L150 350L280 430L450 320L640 440L800 340L980 440L1160 330L1400 450V660H0Z" fill="#c8cdf3"/>
      <path d="M450 320l-44 29l24-3l18 12l20-14l26 5zM1160 330l-46 30l26-4l20 13l22-14l30 7zM150 350l-36 26l20-3l16 10l18-11l16 3z" fill="#fff" opacity=".85"/>
      <path d="M0 490Q200 400 420 460T860 440T1400 450V660H0Z" fill="#a8dcc8"/>
      ${times(farTrees, (i) => farTree(30 + ((i * 431) % 1350), 474 + rand(i, 41) * 22, 0.55 + rand(i, 42) * 0.5, ["#7cc7a8", "#8fd3b0", "#6dbb9c"][i % 3]))}
      <path d="M0 540Q300 470 640 520T1400 500V660H0Z" fill="url(#${uid}grass)"/>
      ${times(34, (i) => `<path d="M${(i * 41.3 + rand(i, 51) * 22).toFixed(0)} ${(560 + rand(i, 52) * 84).toFixed(0)}q-3-10-8-13m8 13q0-12 2-17m-2 17q4-9 9-11" fill="none" stroke="#3fa77c" stroke-width="3" stroke-linecap="round" opacity=".7"/>`)}
      ${stage > 1 ? fence() : ""}${stage > 2 ? pond(uid) : ""}${stage > 0 ? sign() : ""}${stage > 3 ? lanterns() + birdHouse() : ""}
      <ellipse cx="${TREE_X}" cy="${GROUND + 24}" rx="${[80, 84, 92, 120, 160, 200][stage]}" ry="18" fill="#2f8f68" opacity=".35"/>
      ${stage > 2 ? swing(stage) : ""}
      <g transform="translate(${TREE_X} ${GROUND + 18}) scale(${grow.toFixed(3)})"><g class="forest-tree">${tree(stage, uid, Math.min(samples, FOREST_LIMIT.samples))}</g></g>
      ${stage > 1 ? mushroom(850, 580, 0.9, "#ff8f8f") + mushroom(822, 588, 0.6, "#ffc78a") + mushroom(1052, 594, 0.7, "#c9b6ff") : ""}
      <ellipse cx="1160" cy="596" rx="72" ry="10" fill="#2f8f68" opacity=".35"/>${crowl}
      ${meadow(Math.min(visits, FOREST_LIMIT.visits))}
      ${butterflies(Math.min(terms, FOREST_LIMIT.terms))}
      ${stage > 3 ? times(18, (i) => `<path class="forest-petal" style="animation-delay:-${(rand(i, 61) * 9).toFixed(1)}s" d="M${(690 + rand(i, 62) * 520).toFixed(0)} ${(200 + rand(i, 63) * 120).toFixed(0)}q9-9 15 0q-5 9-15 0" fill="#ffb3d1"/>`) : ""}
    </svg>`;
  };
})();
