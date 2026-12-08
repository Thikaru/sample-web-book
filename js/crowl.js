/* =========================================================
 * 案内役「クロウル」と、一緒に育てる「まなびの木」
 * ---------------------------------------------------------
 * クロウル(Crowl)= Crawl(Webを巡る)+ Owl(フクロウ)
 * Webの森を案内する、もの知り長老フクロウ。
 *
 *   crowlSvg({ mood })            全身。mood は "calm" か "happy"
 *   crowlFace({ mood })           顔だけ(ロゴや吹き出し用)
 *   treeSvg({ stage, progress })  木。stage は 0〜5、progress は 0〜1
 * ========================================================= */

const TREE_STAGES = [
  { name: "たね", need: 0 },
  { name: "め", need: 3 },
  { name: "なえぎ", need: 12 },
  { name: "わかぎ", need: 30 },
  { name: "はなの木", need: 60 },
  { name: "まなびの大樹", need: 120 },
];

const INK = "#4a3f5e";
const LINE = `stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"`;

/* 左右対称の部品を描く(x = 130 が中心) */
const bothSides = (svg) => `${svg}<g transform="matrix(-1 0 0 1 260 0)">${svg}</g>`;

function crowlHead(mood) {
  const eyes =
    mood === "happy"
      ? bothSides(`<path d="M87 113q11-15 22 0" fill="none" ${LINE}/>`)
      : `<g fill="${INK}"><ellipse cx="99" cy="109" rx="10" ry="12"/><ellipse cx="161" cy="109" rx="10" ry="12"/></g>
         <g fill="#fff"><circle cx="103" cy="104" r="4"/><circle cx="165" cy="104" r="4"/><circle cx="95" cy="114" r="2"/><circle cx="157" cy="114" r="2"/></g>`;

  return `
    ${bothSides(`<path d="M62 92C44 80 36 62 38 50L48 54C40 42 34 30 24 18C48 20 80 32 98 54Z" fill="#b08968" ${LINE}/>`)}
    <path d="M130 42C82 42 48 66 46 98Q32 106 42 120Q34 134 50 142Q50 158 70 158Q80 172 98 166Q130 178 162 166Q180 172 190 158Q210 158 210 142Q226 134 218 120Q228 106 214 98C212 66 178 42 130 42Z" fill="#c9a27e" ${LINE}/>
    <path d="M130 88C116 70 62 70 60 110C60 142 98 156 130 156C162 156 200 142 200 110C198 70 144 70 130 88Z" fill="#fff3e0"/>
    ${bothSides('<ellipse cx="74" cy="134" rx="11" ry="7" fill="#ff9ecb" opacity=".8"/>')}
    <path d="M98 142Q88 160 106 166Q106 184 120 184Q124 198 130 202Q136 198 140 184Q154 184 154 166Q172 160 162 142Q146 150 130 142Q114 150 98 142Z" fill="#fff" ${LINE}/>
    <path d="M118 166v8M142 166v8M130 176v10" fill="none" stroke="#d8cfe6" stroke-width="4" stroke-linecap="round"/>
    <g class="crowl-eyes">${eyes}</g>
    ${bothSides(`<circle cx="99" cy="110" r="25" fill="none" stroke="${INK}" stroke-width="9"/><circle cx="99" cy="110" r="25" fill="none" stroke="#ffd43b" stroke-width="4"/>`)}
    <path d="M124 106q6-5 12 0" fill="none" ${LINE}/>
    <path d="M130 120C121 120 118 128 130 144C142 128 139 120 130 120Z" fill="#ffa94d" ${LINE}/>
    ${bothSides(`<path d="M120 78C112 60 84 62 70 74C56 82 50 100 36 112Q48 118 58 110Q60 116 70 106C82 92 104 92 120 78Z" fill="#fff" ${LINE}/>`)}
    <path d="M64 146q5 6 10 0M186 146q5 6 10 0" fill="none" stroke="#a57c58" stroke-width="4" stroke-linecap="round"/>
    <path d="M88 40V60Q130 78 172 60V40Z" fill="#5b47a0" ${LINE}/>
    <path d="M130 4L204 32L130 60L56 32Z" fill="#8464e8" ${LINE}/>
    <path d="M130 32L190 42V66" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M130 32L190 42V66" fill="none" stroke="#ffd43b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M190 64L182 88H198Z" fill="#ffd43b" ${LINE}/>`;
}

function crowlFace({ mood = "calm" } = {}) {
  return `<svg class="crowl" viewBox="16 -4 228 212" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${crowlHead(mood)}</svg>`;
}

function crowlSvg({ mood = "calm" } = {}) {
  const mark = (d) => `<path d="${d}" fill="none" stroke="#c08a5a" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/>`;
  return `<svg class="crowl" viewBox="-24 -4 276 304" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <path d="M74 152C44 184 36 240 38 274Q60 286 84 276Q108 288 130 278Q152 288 176 276Q200 286 222 274C224 240 216 184 186 152Z" fill="#8464e8" ${LINE}/>
    ${bothSides(`<path d="M106 280v10M118 280v10M94 280q0 10-4 10" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M106 280v10M118 280v10M94 280q0 10-4 10" fill="none" stroke="#ffa94d" stroke-width="5" stroke-linecap="round"/>`)}
    <path d="M130 156C90 156 74 190 74 226C74 262 98 280 130 280C162 280 186 262 186 226C186 190 170 156 130 156Z" fill="#fff3e0" ${LINE}/>
    ${mark("M98 218l-8 8l8 8")}${mark("M112 218l8 8l-8 8")}
    ${mark("M112 248q-6 0-6 5t-5 5q5 0 5 5t6 5")}${mark("M128 248q6 0 6 5t5 5q-5 0-5 5t-6 5")}
    ${bothSides(`<path d="M92 158C66 180 54 226 56 268Q74 276 84 270C76 236 84 192 108 172Z" fill="#9d82f0" ${LINE}/>`)}
    <path d="M10 78V286" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round"/>
    <path d="M10 78V286" fill="none" stroke="#b08968" stroke-width="6" stroke-linecap="round"/>
    <path class="crowl-cursor" d="M-14 14V74L0 61L10 83L22 78L12 57H31Z" fill="#8ee3d6" ${LINE}/>
    <path d="M82 182C56 176 26 182 6 194Q-8 202 0 210Q-10 218 2 224Q0 234 14 234C40 238 72 232 86 214Z" fill="#c9a27e" ${LINE}/>
    <path d="M0 210Q14 206 24 210M2 224Q16 220 26 224" fill="none" ${LINE}/>
    <g transform="translate(-14 0) rotate(-8 190 226)">
      <rect x="150" y="190" width="90" height="66" rx="8" fill="#e0508f" ${LINE}/>
      <path d="M164 190V256" fill="none" ${LINE}/>
      <path d="M186 206l-9 10l9 10M212 206l9 10l-9 10M203 202l-8 28" fill="none" stroke="#ffe27a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <path d="M222 184C242 198 248 232 232 252C218 268 194 270 182 262Q172 262 174 252Q164 248 172 240Q168 230 182 232C204 238 216 224 214 200Z" fill="#c9a27e" ${LINE}/>
    <path d="M174 252Q186 254 194 250M172 240Q184 244 194 241" fill="none" ${LINE}/>
    <g class="crowl-head">${crowlHead(mood)}</g>
  </svg>`;
}

function treeSvg({ stage = 0, progress = 0.5, locked = false } = {}) {
  const leaf = (x, y, turn, size = 1) =>
    `<path transform="translate(${x} ${y}) rotate(${turn}) scale(${size})" d="M0 0C8-20 30-22 42-12C34 6 14 12 0 0Z" fill="#7ddba8" ${LINE}/>`;
  const flower = (x, y, size = 1, color = "#ff9ecb") =>
    `<g transform="translate(${x} ${y}) scale(${size})">${[0, 72, 144, 216, 288]
      .map((turn) => `<circle transform="rotate(${turn})" cy="-8" r="7" fill="${color}" stroke="${INK}" stroke-width="3"/>`)
      .join("")}<circle r="5" fill="#ffd43b"/></g>`;
  const trunk = (width, top) =>
    `<path d="M${120 - width} 226Q${120 - width * 0.5} 190 ${120 - width * 0.5} ${top}H${120 + width * 0.5}Q${120 + width * 0.5} 190 ${120 + width} 226Z" fill="#b98255" ${LINE}/>`;
  const crown = (y, size) =>
    `<path transform="translate(120 ${y}) scale(${size})" d="M-58 34C-92 30-92-14-60-18C-60-52-22-62 0-44C22-62 60-52 60-18C92-14 92 30 58 34C44 52 14 52 0 40C-14 52-44 52-58 34Z" fill="#7ddba8" stroke="${INK}" stroke-width="${5 / size}" stroke-linejoin="round"/>`;
  const fruit = (x, y, color, d) =>
    `<circle cx="${x}" cy="${y}" r="14" fill="${color}" stroke="${INK}" stroke-width="4"/><path transform="translate(${x} ${y})" d="${d}" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
  const tag = "M-3-5l-5 5l5 5M3-5l5 5l-5 5";
  const brace = "M-2-7q-4 0-4 4q0 3-3 3q3 0 3 3q0 4 4 4M2-7q4 0 4 4q0 3 3 3q-3 0-3 3q0 4-4 4";

  const tree = [
    `<ellipse cx="120" cy="208" rx="12" ry="15" fill="#b98255" ${LINE}/>`,
    `<path d="M120 226V184" fill="none" ${LINE}/>${leaf(120, 190, -14)}`,
    `<path d="M120 226V126" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>${leaf(120, 184, -6, 1.1)}${leaf(120, 136, -20, 1.1)}<g transform="matrix(-1 0 0 1 240 0)">${leaf(120, 168, -8, 1.1)}${leaf(120, 132, -28, 1.1)}</g>`,
    trunk(15, 150) + crown(120, 0.78),
    trunk(20, 140) + crown(98, 1) + flower(74, 92) + flower(120, 70, 1.1) + flower(166, 96) + flower(100, 118, 0.9) + flower(144, 124, 0.9),
    trunk(28, 130) + crown(82, 1.26) + flower(44, 70) + flower(84, 38, 1.1, "#c9b6ff") + flower(150, 34, 1.1) + flower(198, 74, 1, "#c9b6ff") + flower(120, 78, 1.2) +
      fruit(70, 106, "#ffe27a", tag) + fruit(170, 108, "#8ee3d6", brace) + fruit(120, 122, "#ffc078", tag),
  ][stage];

  // 次の成長に近づくと、木が少しずつ大きくなり、ひかりが増える
  const spots = [[28, 178], [212, 172], [12, 128], [228, 122], [40, 206], [198, 208]];
  const lights = locked ? [] : spots.slice(0, Math.round(progress * spots.length));
  return `<svg class="tree${locked ? " is-locked" : ""}" viewBox="0 0 240 250" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="120" cy="230" rx="84" ry="15" fill="#d9b48f" ${LINE}/>
    <g transform="translate(120 228) scale(${0.84 + 0.16 * progress}) translate(-120 -228)"><g class="tree-sway">${tree}</g></g>
    ${lights.map(([x, y]) => `<path class="tree-light" transform="translate(${x} ${y})" d="M0-11Q2-2 11 0Q2 2 0 11Q-2 2-11 0Q-2-2 0-11Z" fill="#ffd43b" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`).join("")}
  </svg>`;
}

/** クロウルの顔つき見出し */
function crowlHeading(text) {
  const heading = document.createElement("h2");
  heading.className = "crowl-heading";
  heading.innerHTML = crowlFace();
  heading.append(text);
  return heading;
}
