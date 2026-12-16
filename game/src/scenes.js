// Hand-drawn vector scenes. Each scene is drawn twice: once as the
// original (side "a") and once as its twin (side "b"), where the seven
// planted differences from levels.js are applied.

function circle(ctx, x, y, r, fill) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}
function ellipse(ctx, x, y, rx, ry, fill) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = fill; ctx.fill();
}
function rect(ctx, x, y, w, h, fill) { ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); }
function roundRect(ctx, x, y, w, h, r, fill) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = fill; ctx.fill();
}
function poly(ctx, points, fill) {
  ctx.beginPath(); ctx.moveTo(points[0][0], points[0][1]);
  for (const [x, y] of points.slice(1)) ctx.lineTo(x, y);
  ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
}
function stroke(ctx, points, color, width) {
  ctx.beginPath(); ctx.moveTo(points[0][0], points[0][1]);
  for (const [x, y] of points.slice(1)) ctx.lineTo(x, y);
  ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = "round"; ctx.stroke();
}
function gradient(ctx, y0, y1, stops) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  for (const [at, color] of stops) g.addColorStop(at, color);
  return g;
}
function cloud(ctx, x, y, scale, fill) {
  ellipse(ctx, x, y, 42 * scale, 17 * scale, fill);
  ellipse(ctx, x - 30 * scale, y + 5 * scale, 28 * scale, 13 * scale, fill);
  ellipse(ctx, x + 32 * scale, y + 5 * scale, 30 * scale, 14 * scale, fill);
  ellipse(ctx, x + 2 * scale, y - 12 * scale, 27 * scale, 15 * scale, fill);
}
function bird(ctx, x, y, scale, color) {
  ctx.beginPath();
  ctx.arc(x - 9 * scale, y, 9 * scale, Math.PI * 1.15, Math.PI * 1.95);
  ctx.arc(x + 9 * scale, y, 9 * scale, Math.PI * 1.05, Math.PI * 1.85);
  ctx.strokeStyle = color; ctx.lineWidth = 2.6 * scale; ctx.lineCap = "round"; ctx.stroke();
}
function star(ctx, x, y, r, fill) {
  poly(ctx, [[x, y - r], [x + r * .3, y - r * .3], [x + r, y], [x + r * .3, y + r * .3],
    [x, y + r], [x - r * .3, y + r * .3], [x - r, y], [x - r * .3, y - r * .3]], fill);
}
function cat(ctx, x, y, body, patch) {
  ellipse(ctx, x, y + 12, 34, 17, body);                       // curled body
  circle(ctx, x - 26, y, 15, body);                            // head
  poly(ctx, [[x - 38, y - 8], [x - 34, y - 22], [x - 26, y - 11]], body); // ears
  poly(ctx, [[x - 22, y - 12], [x - 14, y - 23], [x - 12, y - 8]], body);
  if (patch) ellipse(ctx, x + 12, y + 8, 15, 10, patch);       // the planted patch
  stroke(ctx, [[x + 30, y + 16], [x + 48, y + 10], [x + 50, y - 4]], body, 7); // tail
  stroke(ctx, [[x - 32, y + 1], [x - 26, y + 1]], "#33302a", 2.4);  // closed eye
  stroke(ctx, [[x - 20, y + 1], [x - 14, y + 1]], "#33302a", 2.4);
}

export function drawHarbor(ctx, twin) {
  rect(ctx, 0, 0, 560, 266, gradient(ctx, 0, 266, [[0, "#2e4a7a"], [.55, "#7d6a9e"], [1, "#f2a65a"]]));
  if (twin) { // difference: sun became a moon
    circle(ctx, 452, 92, 30, "#f6ecd2");
    circle(ctx, 466, 82, 26, "#4a5f8f");
    star(ctx, 408, 52, 6, "#ffe9b0"); star(ctx, 512, 140, 5, "#ffe9b0"); star(ctx, 372, 96, 4, "#ffe9b0");
  } else {
    circle(ctx, 452, 92, 46, "rgba(255,196,86,.35)");
    circle(ctx, 452, 92, 33, "#ffc456");
  }
  cloud(ctx, 108, 128, .8, "rgba(246,205,190,.85)");
  if (!twin) cloud(ctx, 322, 62, .9, "rgba(250,220,205,.9)"); // difference: cloud gone
  cloud(ctx, 196, 176, .6, "rgba(240,190,185,.7)");
  bird(ctx, 176, 92, 1, "#26344d"); bird(ctx, 222, 70, .8, "#26344d"); bird(ctx, 356, 132, .9, "#26344d");
  if (twin) bird(ctx, 118, 78, 1.05, "#26344d"); // difference: extra bird
  poly(ctx, [[0, 266], [90, 226], [190, 252], [300, 232], [410, 256], [560, 240], [560, 266]], "#3d4a6b");
  rect(ctx, 0, 266, 560, 154, gradient(ctx, 266, 420, [[0, "#2e7d8c"], [1, "#17475e"]]));
  for (let i = 0; i < 26; i++) { // wavelets, deterministic
    const x = (i * 83) % 540 + 10, y = 282 + ((i * 47) % 124);
    stroke(ctx, [[x, y], [x + 22, y]], "rgba(190,230,235,.5)", 2.4);
  }
  if (!twin) for (let i = 0; i < 7; i++) stroke(ctx, [[428 + (i % 3) * 14, 282 + i * 17], [462 + (i % 3) * 14, 282 + i * 17]], "rgba(255,196,86,.75)", 3.4);
  // lighthouse on its rocks
  poly(ctx, [[438, 420], [452, 344], [522, 338], [548, 420]], "#4a4038");
  poly(ctx, [[466, 346], [474, 222], [498, 222], [506, 346]], "#f3ead8");
  poly(ctx, [[470, 306], [472, 272], [500, 272], [502, 306]], "#c94f42");
  poly(ctx, [[473, 250], [474, 226], [498, 226], [499, 250]], "#c94f42");
  rect(ctx, 464, 212, 44, 10, "#33302a");
  roundRect(ctx, 474, 184, 24, 30, 4, twin ? "#3a4356" : "#ffd76a"); // difference: lamp dark
  if (!twin) { circle(ctx, 486, 199, 30, "rgba(255,215,106,.28)"); }
  poly(ctx, [[470, 186], [486, 166], [502, 186]], "#8c3b32");
  // the sailboat
  stroke(ctx, [[218, 128], [218, 336]], "#5a3d28", 5);
  poly(ctx, [[226, 146], [226, 316], [292, 316]], "#fdf6e3");            // mainsail
  poly(ctx, [[210, 160], [210, 316], [156, 316]], "#f3dfba");            // jib
  if (twin) { roundRect(ctx, 238, 228, 22, 22, 3, "#7fb3c8"); stroke(ctx, [[238, 239], [260, 239]], "#4a7d94", 2); } // sail patch
  poly(ctx, [[218, 128], [248, 136], [218, 146]], twin ? "#2a9d8f" : "#c94f42"); // flag colour
  poly(ctx, [[142, 330], [300, 330], [272, 366], [170, 366]], "#8c4a32");
  rect(ctx, 142, 324, 158, 9, "#6e3826");
  circle(ctx, 196, 346, 6, "#ffd76a"); circle(ctx, 228, 346, 6, "#ffd76a"); circle(ctx, 258, 346, 6, "#ffd76a");
  stroke(ctx, [[170, 376], [282, 376]], "rgba(190,230,235,.65)", 3);
  // little fishing boat
  poly(ctx, [[352, 356], [442, 356], [424, 380], [368, 380]], "#38618c");
  stroke(ctx, [[398, 356], [398, 312]], "#5a3d28", 4);
  poly(ctx, [[398, 314], [398, 350], [428, 350]], "#e8dcc0");
  circle(ctx, 382, 342, 7, "#f2c094"); rect(ctx, 376, 348, 12, 10, "#c94f42"); // fisher
  // buoy
  poly(ctx, [[62, 382], [82, 322], [102, 382]], twin ? "#38618c" : "#c94f42"); // buoy stripes
  poly(ctx, [[70, 356], [82, 330], [94, 356]], "#f3ead8");
  circle(ctx, 82, 318, 6, "#ffd76a");
  ellipse(ctx, 82, 388, 34, 6, "rgba(190,230,235,.55)");
  // dock posts
  for (const x of [16, 520]) { rect(ctx, x, 372, 12, 48, "#4a3423"); ellipse(ctx, x + 6, 420, 22, 5, "rgba(190,230,235,.4)"); }
}

export function drawCabin(ctx, twin) {
  rect(ctx, 0, 0, 560, 420, "#7a4a35");
  for (let x = 0; x < 560; x += 56) rect(ctx, x, 0, 3, 330, "rgba(0,0,0,.14)");
  rect(ctx, 0, 330, 560, 90, "#5d3a28");
  for (let x = -40; x < 560; x += 72) stroke(ctx, [[x, 420], [x + 60, 330]], "rgba(0,0,0,.2)", 3);
  // window with the night outside
  roundRect(ctx, 38, 46, 146, 180, 10, "#4a3423");
  rect(ctx, 48, 56, 126, 160, gradient(ctx, 56, 216, [[0, "#1d2c4e"], [1, "#3a4a72"]]));
  if (twin) { circle(ctx, 140, 92, 17, "#f6ecd2"); circle(ctx, 150, 86, 14, "#26355c"); } // moon phase
  else circle(ctx, 140, 92, 17, "#f6ecd2");
  star(ctx, 72, 84, 5, "#ffe9b0"); star(ctx, 98, 140, 4, "#ffe9b0"); star(ctx, 66, 180, 4, "#ffe9b0"); star(ctx, 152, 168, 5, "#ffe9b0");
  poly(ctx, [[48, 216], [92, 178], [128, 204], [158, 182], [174, 216]], "#e9eef5"); // snowy hills
  rect(ctx, 106, 56, 7, 160, "#4a3423"); rect(ctx, 48, 132, 126, 7, "#4a3423");
  poly(ctx, [[38, 46], [74, 46], [60, 226], [38, 226]], "#a63d40"); // curtains
  poly(ctx, [[184, 46], [148, 46], [162, 226], [184, 226]], "#a63d40");
  // bookshelf
  rect(ctx, 204, 66, 96, 150, "#4a3423");
  const spine = ["#c94f42", "#38618c", "#57a773", "#e0a458", "#7d5ba6", "#2a9d8f"];
  for (let shelf = 0; shelf < 3; shelf++) {
    rect(ctx, 210, 108 + shelf * 48, 84, 6, "#6e4a2f");
    for (let i = 0; i < 6; i++) {
      const changed = twin && shelf === 1 && i === 2; // difference: one spine
      rect(ctx, 214 + i * 13, 76 + shelf * 48, 10, 32, changed ? "#ffd76a" : spine[(i + shelf) % 6]);
    }
  }
  // plant on the shelf
  poly(ctx, [[258, 66], [284, 66], [279, 46], [263, 46]], "#b56545");
  for (const [dx, dy] of [[-12, -22], [0, -30], [12, -22], [-6, -14], [7, -15]])
    ellipse(ctx, 271 + dx, 46 + dy, 7, 12, "#4e9a51");
  if (twin) { // difference: the plant flowered
    for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; circle(ctx, 271 + Math.cos(a) * 8, 26 + Math.sin(a) * 8, 6, "#ef7aa0"); }
    circle(ctx, 271, 26, 5, "#ffd76a");
  }
  // picture frame
  roundRect(ctx, 314, 68, 76, 86, 6, "#c9a227");
  rect(ctx, 322, 76, 60, 70, twin ? "#26355c" : "#a8d3ea"); // difference: picture lost its sun
  if (twin) { circle(ctx, 366, 96, 10, "#f6ecd2"); star(ctx, 336, 92, 4, "#ffe9b0"); }
  else { circle(ctx, 366, 96, 12, "#ffc456"); cloud(ctx, 342, 104, .42, "#ffffff"); }
  poly(ctx, [[322, 146], [346, 116], [364, 134], [374, 122], [382, 146]], twin ? "#3d4a6b" : "#57a773");
  // fireplace
  rect(ctx, 404, 168, 132, 192, "#8c4a3d");
  for (let y = 180; y < 356; y += 24) for (let x = 404; x < 536; x += 36)
    rect(ctx, x + ((y / 24) % 2) * 18, y, 30, 4, "rgba(0,0,0,.18)");
  rect(ctx, 396, 156, 148, 14, "#6e4a2f"); // mantel
  roundRect(ctx, 436, 252, 68, 108, 30, "#2b211c"); // firebox
  rect(ctx, 448, 336, 46, 10, "#5a3d28"); rect(ctx, 454, 326, 36, 10, "#6e4a2f");
  const flame = twin ? ["#5aa7e8", "#9fd8ff", "#e3f3ff"] : ["#e86a33", "#f2a65a", "#ffd76a"]; // blue fire
  poly(ctx, [[448, 338], [470, 282], [492, 338]], flame[0]);
  poly(ctx, [[456, 338], [470, 300], [486, 338]], flame[1]);
  poly(ctx, [[463, 338], [470, 316], [478, 338]], flame[2]);
  // mantel clock
  circle(ctx, 470, 126, 27, "#f3ead8"); circle(ctx, 470, 126, 27, null);
  ctx.beginPath(); ctx.arc(470, 126, 27, 0, Math.PI * 2); ctx.strokeStyle = "#6e4a2f"; ctx.lineWidth = 6; ctx.stroke();
  const hourAngle = twin ? -0.5 : 2.6; // difference: another time
  stroke(ctx, [[470, 126], [470 + Math.sin(hourAngle) * 13, 126 - Math.cos(hourAngle) * 13]], "#33302a", 4);
  stroke(ctx, [[470, 126], [470, 108]], "#33302a", 3);
  circle(ctx, 470, 126, 3.4, "#c94f42");
  // stockings
  for (const [x, c] of [[420, "#c94f42"], [512, "#57a773"]]) {
    rect(ctx, x, 172, 15, 34, c); ellipse(ctx, x + 12, 206, 12, 8, c); rect(ctx, x, 172, 15, 8, "#f3ead8");
  }
  // sofa, rug, cat
  ellipse(ctx, 292, 382, 150, 30, "#a63d40");
  ellipse(ctx, 292, 382, 118, 21, "#c1555a");
  roundRect(ctx, 196, 262, 196, 66, 20, "#38618c");
  roundRect(ctx, 186, 292, 34, 66, 14, "#2e5075"); roundRect(ctx, 368, 292, 34, 66, 14, "#2e5075");
  roundRect(ctx, 222, 300, 66, 44, 12, "#4a7dab"); roundRect(ctx, 296, 300, 66, 44, 12, "#4a7dab");
  roundRect(ctx, 238, 272, 40, 34, 9, "#e0a458"); roundRect(ctx, 312, 272, 40, 34, 9, "#57a773");
  cat(ctx, 292, 360, "#e8a05c", twin ? "#8c5a3d" : null); // difference: cat patch
  // side table with a mug
  rect(ctx, 120, 300, 64, 10, "#6e4a2f"); rect(ctx, 146, 310, 10, 52, "#5a3d28");
  roundRect(ctx, 138, 278, 24, 22, 5, "#2a9d8f");
  stroke(ctx, [[146, 270], [142, 258]], "rgba(255,255,255,.75)", 3);
  stroke(ctx, [[156, 270], [160, 258]], "rgba(255,255,255,.75)", 3);
}

export function drawMarket(ctx, twin) {
  rect(ctx, 0, 0, 560, 300, gradient(ctx, 0, 300, [[0, "#7ec3e8"], [1, "#dff2f7"]]));
  circle(ctx, 66, 58, 40, "rgba(255,212,106,.4)"); circle(ctx, 66, 58, 27, "#ffd76a");
  cloud(ctx, 196, 56, .8, "#ffffff"); cloud(ctx, 356, 42, .62, "#ffffff");
  bird(ctx, 250, 104, .9, "#38618c"); bird(ctx, 300, 84, .75, "#38618c");
  poly(ctx, [[0, 300], [120, 238], [260, 282], [400, 244], [560, 286], [560, 300]], "#8fce7e");
  rect(ctx, 0, 300, 560, 120, gradient(ctx, 300, 420, [[0, "#a8d98a"], [1, "#6fae56"]]));
  // kite
  poly(ctx, [[112, 44], [140, 78], [112, 116], [84, 78]], "#ef7aa0");
  poly(ctx, [[112, 44], [140, 78], [112, 78]], "#c94f42");
  stroke(ctx, [[112, 116], [124, 146], [118, 176]], "#38618c", 2.4);
  const bows = twin ? 2 : 3; // difference: kite lost a bow
  for (let i = 0; i < bows; i++) {
    const x = 120 + i * 2, y = 130 + i * 20;
    poly(ctx, [[x, y], [x - 11, y - 6], [x - 11, y + 6]], "#ffd76a");
    poly(ctx, [[x, y], [x + 11, y - 6], [x + 11, y + 6]], "#2a9d8f");
  }
  // balloons
  const balloon = twin ? "#57a773" : "#c94f42"; // difference: balloon colour
  ellipse(ctx, 472, 66, 24, 30, balloon); ellipse(ctx, 508, 88, 20, 26, "#e0a458"); ellipse(ctx, 440, 96, 18, 23, "#7d5ba6");
  stroke(ctx, [[472, 96], [478, 150]], "#5a4a3a", 2); stroke(ctx, [[508, 114], [484, 150]], "#5a4a3a", 2);
  stroke(ctx, [[440, 119], [476, 150]], "#5a4a3a", 2);
  ellipse(ctx, 464, 54, 7, 11, "rgba(255,255,255,.55)");
  // stalls
  stall(ctx, 36, "#c94f42", "#f3ead8");
  stall(ctx, 332, twin ? "#2a9d8f" : "#38618c", "#f3ead8"); // difference: awning stripes
  // crates of fruit
  crate(ctx, 64, 316, twin ? "#8fce5a" : "#d64541"); // difference: apples turned green
  crate(ctx, 152, 322, "#f2a65a");
  crate(ctx, 368, 318, "#7d5ba6");
  crate(ctx, 452, 322, "#e8c84a");
  // centre sign
  rect(ctx, 280, 118, 9, 196, "#6e4a2f");
  roundRect(ctx, 222, 78, 126, 46, 10, "#fdf6e3");
  ctx.strokeStyle = "#6e4a2f"; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(222, 78, 126, 46, 10); ctx.stroke();
  ctx.fillStyle = "#8c4a32"; ctx.font = "bold 25px Georgia, serif"; ctx.textAlign = "center";
  ctx.fillText(twin ? "BAKERY" : "MARKET", 285, 110); // difference: the sign's trade
  // bunting between the stalls
  stroke(ctx, [[236, 176], [285, 198], [334, 176]], "#5a4a3a", 2.4);
  const flagColors = ["#c94f42", "#ffd76a", "#2a9d8f", "#ef7aa0", "#38618c"];
  for (let i = 0; i < 5; i++) {
    const x = 246 + i * 20, y = 186 + Math.sin(i / 4 * Math.PI) * 8;
    poly(ctx, [[x, y], [x + 15, y], [x + 7, y + 18]], flagColors[i]);
  }
  // cat by the signpost
  cat(ctx, 292, 344, "#9aa3ad", null);
  if (twin) { // difference: collar bell
    stroke(ctx, [[258, 350], [276, 356]], "#c94f42", 5);
    circle(ctx, 268, 360, 6, "#ffd76a");
  }
  // flower bed
  for (let i = 0; i < 22; i++) {
    const x = 18 + (i * 49) % 530, y = 384 + ((i * 29) % 28);
    const inPatch = x < 150;
    const color = inPatch && twin ? "#7d5ba6" : ["#ef7aa0", "#ffd76a", "#ffffff", "#e86a33"][i % 4]; // flower colour
    stroke(ctx, [[x, y + 12], [x, y]], "#4e9a51", 2.6);
    for (let p = 0; p < 5; p++) { const a = p / 5 * Math.PI * 2; circle(ctx, x + Math.cos(a) * 5, y + Math.sin(a) * 5, 4.4, color); }
    circle(ctx, x, y, 3.4, "#f2a65a");
  }
}
function stall(ctx, x, stripe, cloth) {
  rect(ctx, x + 14, 196, 10, 118, "#6e4a2f"); rect(ctx, x + 168, 196, 10, 118, "#6e4a2f");
  for (let i = 0; i < 6; i++) // scalloped awning
    poly(ctx, [[x + i * 32, 128], [x + 32 + i * 32, 128], [x + 24 + i * 32, 172], [x + 8 + i * 32, 172]], i % 2 ? cloth : stripe);
  rect(ctx, x + 6, 262, 180, 16, "#8c5a3d"); // counter
  rect(ctx, x + 14, 278, 164, 40, "#a8764f");
  for (let i = 0; i < 5; i++) { // jars and loaves on the counter
    roundRect(ctx, x + 22 + i * 34, 234, 20, 28, 5, ["#e0a458", "#c94f42", "#57a773", "#7d5ba6", "#2a9d8f"][i]);
    rect(ctx, x + 25 + i * 34, 228, 14, 7, "#6e4a2f");
  }
}
function crate(ctx, x, y, fruit) {
  for (let i = 0; i < 4; i++) circle(ctx, x + 14 + i * 19, y + 2, 10, fruit);
  for (let i = 0; i < 3; i++) circle(ctx, x + 23 + i * 19, y - 12, 10, fruit);
  poly(ctx, [[x, y + 8], [x + 84, y + 8], [x + 76, y + 44], [x + 8, y + 44]], "#b07a45");
  stroke(ctx, [[x + 4, y + 24], [x + 80, y + 24]], "#8c5a3d", 3.4);
}

export const SCENES = { harbor: drawHarbor, cabin: drawCabin, market: drawMarket };
