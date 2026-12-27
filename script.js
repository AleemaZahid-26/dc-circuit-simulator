// ===== 1. Parts list =====
const SPACING = 64;           // distance between grid dots
const COLS = 12, ROWS = 8;     // 12 x 8 = 96 dots
const WIDTH = 40 * 2 + (COLS - 1) * SPACING, HEIGHT = 40 * 2 + (ROWS - 1) * SPACING;
const svg = document.getElementById('grid');
const valueBox = document.getElementById('value');

let parts = [];               // each part: {type, name, a, b, value}
let tool = 'source';
let firstPoint = null;        // first dot clicked

const help = {
  source: 'Click the + end first, then the - end. Any two dots work, even diagonal ones.',
  resistor: 'Click any two dots, even diagonal ones. They can be far apart.',
  ammeter: 'Ammeter: click two dots. Put it IN the path of the current (like a part in series). It reads the current from its first dot (red +) to its second dot.',
  voltmeter: 'Voltmeter: click two dots. Put it ACROSS a part (one dot on each side). It reads the voltage of its first dot (red +) minus its second dot. It does not change the circuit.',
  isource: 'Value is in amps (2m = 2 mA). Click the tail first, then the arrow end: the current comes out of the arrow end.',
  wire: 'Click any two dots, even diagonal ones. They can be far apart.',
  switch: 'Click two dots to place a switch. Then click the switch to open or close it.',
  ground: 'Click one dot on a wire, or where a part ends. Ground means 0 V.',
  edit: 'Type the new value (volts, ohms or amps; you can use k, M, m or u, like 4.7k or 2m), then click the middle of the part.',
  rotate: 'Click a part or wire to turn it a quarter turn to the right (clockwise). Click again to keep turning.',
  rotate180: 'Click a part to turn it half a turn (180 degrees). It stays on the same two dots, but its two ends swap places: the + of a source, the arrow of a current source and the first dot of a meter point the other way.',
  rotateleft: 'Click a part or wire to turn it a quarter turn to the left (anticlockwise). Click again to keep turning.',
  delete: 'Click a part (source, resistor, switch, wire or ground) to delete it.'
};

// ===== 2. Editor: drawing and clicking =====
function position(key) {
  const [c, r] = key.split(',').map(Number);
  return { x: 40 + c * SPACING, y: 40 + r * SPACING };
}

function add(tag, attrs, text) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const name in attrs) el.setAttribute(name, attrs[name]);
  if (text) el.textContent = text;
  svg.appendChild(el);
  return el;
}

// Read what the user typed in the Value box. A letter after the number scales it:
// k = kilo (x 1000), M or meg = mega (x 1,000,000), m = milli (/ 1000), u = micro (/ 1,000,000).
// So 4.7k means 4700, and 500m means 0.5. A unit letter at the end (V, A, Ω) is allowed and ignored.
function parseValue(text) {
  // the number, then an optional prefix (a word or a letter), then an optional unit that is ignored
  const number = '(\\d*\\.?\\d+(?:e[+-]?\\d+)?)\\s*';
  const unit = '\\s*(?:volts?|amps?|amperes?|ohms?|[vaΩ])?\\s*$';
  const words = { kilo: 1e3, mega: 1e6, milli: 1e-3, micro: 1e-6, meg: 1e6 };
  const letters = { k: 1e3, K: 1e3, M: 1e6, m: 1e-3, u: 1e-6, 'µ': 1e-6, 'μ': 1e-6 };   // both micro signs
  const t = String(text).trim();
  // a prefix written as a word (kilo, mega, milli, micro), in any capitals
  let match = t.match(new RegExp('^' + number + '(kilo|mega|milli|micro|meg)' + unit, 'i'));
  if (match) return Number((Number(match[1]) * words[match[2].toLowerCase()]).toPrecision(12));
  // a prefix written as one letter: small m is milli and capital M is mega, so capitals matter here
  match = t.match(new RegExp('^' + number + '([kKMmuµμ])?' + unit.replace('[vaΩ]', '[vVaAΩ]')));
  if (!match) return NaN;
  return Number((Number(match[1]) * (match[2] ? letters[match[2]] : 1)).toPrecision(12));   // no tiny rounding errors
}
const VALUE_HELP = 'Enter a value bigger than 0. You can use k, M, m or u, for example 4.7k, 2.2M or 500m.';

// Write a number with a prefix, for example 4700 -> "4.7 kΩ" and 0.002 -> "2 mA"
function withUnit(value, unit) {
  const prefixes = [[1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm'], [1e-6, 'µ']];
  for (const [scale, prefix] of prefixes) {
    if (Math.abs(value) >= scale * 0.9999999) return Number((value / scale).toPrecision(4)) + ' ' + prefix + unit;
  }
  return Number((value / 1e-6).toPrecision(4)) + ' µ' + unit;
}

// A live reading with a prefix: 0.0065 -> "6.5 mA", 0 -> "0 A"
function reading(value, unit) {
  if (Math.abs(value) < 1e-12) return '0 ' + unit;
  return withUnit(value, unit);
}

function label(part) {
  if (part.type === 'source') return part.name + ' = ' + withUnit(part.value, 'V');
  if (part.type === 'ammeter' || part.type === 'voltmeter') return part.name;
  if (part.type === 'switch') return part.name + (part.closed ? ' (closed)' : ' (open)');
  if (part.type === 'isource') return part.name + ' = ' + withUnit(part.value, 'A');
  return part.name + ' = ' + withUnit(part.value, 'Ω');
}

// Where the parts of a switch are drawn, along the line from dot p to dot q
function switchGeometry(p, q) {
  const length = Math.hypot(q.x - p.x, q.y - p.y);
  const ux = (q.x - p.x) / length, uy = (q.y - p.y) / length;   // along the switch
  const nx = uy, ny = -ux;                                      // sideways
  const mx = (p.x + q.x) / 2, my = (p.y + q.y) / 2;
  const c1 = { x: mx - 16 * ux, y: my - 16 * uy };              // first contact
  const c2 = { x: mx + 16 * ux, y: my + 16 * uy };              // second contact
  // an open switch has its lever raised, pointing up and sideways from the first contact
  const tip = { x: c1.x + 30 * (0.8 * ux + 0.6 * nx), y: c1.y + 30 * (0.8 * uy + 0.6 * ny) };
  return { mx, my, c1, c2, tip };
}

// Make a shape clickable, so the Delete tool can remove its part
function deleteOnClick(shape, part) {
  shape.style.cursor = tool === 'delete' || isRotateTool() ? 'pointer' : 'default';
  shape.addEventListener('click', () => { deletePart(part); rotatePart(part); });
}

function draw() {
  svg.innerHTML = '';
  svg.setAttribute('viewBox', '0 0 ' + WIDTH + ' ' + HEIGHT);
  const labelsToDraw = [];      // all texts are drawn last, so no part or dot can hide them
  const switchesToDraw = [];    // drawn last, on top of the dots, so they can be clicked

  for (const part of parts) {
    let p = position(part.a);
    if (part.type === 'ground') {
      add('path', { d: `M${p.x} ${p.y}v18 M${p.x - 14} ${p.y + 18}h28 M${p.x - 9} ${p.y + 24}h18 M${p.x - 4} ${p.y + 30}h8`,
                    stroke: 'currentColor', 'stroke-width': 2, fill: 'none' });
      // invisible click area under the ground symbol
      const groundHit = add('rect', { x: p.x - 16, y: p.y + 14, width: 32, height: 24, fill: 'transparent' });
      deleteOnClick(groundHit, part);
      continue;
    }
    let q = position(part.b);
    if (part.type === 'voltmeter') {
      // a voltmeter is drawn beside the two dots it touches, so it never covers the part it measures
      const len = Math.hypot(q.x - p.x, q.y - p.y);
      let nx = 0, ny = 0;
      // 52 pixels to one side, so it clears the name of the part; to the other side if that falls off the grid
      for (const side of [1, -1]) {
        nx = side * (q.y - p.y) / len * 52; ny = -side * (q.x - p.x) / len * 52;
        const inside = e => e.x + nx > 20 && e.x + nx < WIDTH - 20 && e.y + ny > 40 && e.y + ny < HEIGHT - 20;
        if (inside(p) && inside(q)) break;
      }
      for (const e of [p, q]) {
        add('line', { x1: e.x, y1: e.y, x2: e.x + nx, y2: e.y + ny, stroke: 'currentColor', 'stroke-width': 2 });
      }
      p = { x: p.x + nx, y: p.y + ny };
      q = { x: q.x + nx, y: q.y + ny };
    }
    if (part.type === 'switch') {
      // wires run from each end dot to a contact; the lever is drawn later
      const g = switchGeometry(p, q);
      add('line', { x1: p.x, y1: p.y, x2: g.c1.x, y2: g.c1.y, stroke: 'currentColor', 'stroke-width': 3 });
      add('line', { x1: g.c2.x, y1: g.c2.y, x2: q.x, y2: q.y, stroke: 'currentColor', 'stroke-width': 3 });
      const switchHit = add('line', { x1: p.x, y1: p.y, x2: q.x, y2: q.y, stroke: 'transparent', 'stroke-width': 16 });
      switchesToDraw.push({ part, g, p, q });
      continue;
    }
    const mainLine = add('line', { x1: p.x, y1: p.y, x2: q.x, y2: q.y, stroke: 'currentColor', 'stroke-width': 3 });
    if (part.type === 'voltmeter') mainLine.setAttribute('stroke-dasharray', '7 5');   // dashed: it only measures
    // invisible thick line on top, so the part is easy to click
    const lineHit = add('line', { x1: p.x, y1: p.y, x2: q.x, y2: q.y, stroke: 'transparent', 'stroke-width': 16 });
    deleteOnClick(lineHit, part);
    if (part.type === 'wire') continue;

    const mx = (p.x + q.x) / 2, my = (p.y + q.y) / 2;
    let box;
    if (part.type === 'source') {
      box = add('circle', { cx: mx, cy: my, r: 18, fill: '#fde68a', stroke: '#1c2430' });
    } else if (part.type === 'isource') {
      box = add('circle', { cx: mx, cy: my, r: 18, fill: '#bbf7d0', stroke: '#1c2430' });
      // an arrow inside shows the way the current is pushed: from the first dot towards the second
      const len = Math.hypot(q.x - p.x, q.y - p.y);
      const ux = (q.x - p.x) / len, uy = (q.y - p.y) / len;
      const tip = { x: mx + 11 * ux, y: my + 11 * uy };
      add('line', { x1: mx - 11 * ux, y1: my - 11 * uy, x2: tip.x, y2: tip.y, stroke: '#1c2430', 'stroke-width': 2 }).style.pointerEvents = 'none';
      add('polygon', { points: `${tip.x},${tip.y} ${tip.x - 7 * ux + 4 * uy},${tip.y - 7 * uy - 4 * ux} ${tip.x - 7 * ux - 4 * uy},${tip.y - 7 * uy + 4 * ux}`,
                       fill: '#1c2430' }).style.pointerEvents = 'none';
    } else if (part.type === 'ammeter' || part.type === 'voltmeter') {
      box = add('circle', { cx: mx, cy: my, r: 16, fill: part.type === 'ammeter' ? '#fecaca' : '#e9d5ff', stroke: '#1c2430' });
      const letter = add('text', { x: mx, y: my + 6, 'text-anchor': 'middle', 'font-size': 17, 'font-weight': 'bold', fill: '#1c2430' }, part.type === 'ammeter' ? 'A' : 'V');
      letter.style.pointerEvents = 'none';
      labelsToDraw.push([{ x: p.x + 8, y: p.y - 6, 'font-size': 18, fill: 'red' }, '+']);
    } else {
      box = add('rect', { x: mx - 18, y: my - 11, width: 36, height: 22, fill: '#bfdbfe', stroke: '#1c2430' });
    }
    box.style.cursor = 'pointer';
    box.addEventListener('click', () => { changeValue(part); deletePart(part); rotatePart(part); });
    labelsToDraw.push([{ x: mx, y: my - 24, 'text-anchor': 'middle', 'font-size': 13 }, label(part)]);
    const live = liveResult && liveResult.info.get(part);
    if (live) {      // live numbers: current through the part and voltage across it
      const nearEdge = mx < 90;      // a part at the left edge: write the numbers to its right, not off the screen
      let text;
      if (part.type === 'ammeter') text = reading(live.current, 'A');
      else if (part.type === 'voltmeter') text = reading(live.voltage, 'V');
      else text = reading(Math.abs(live.current), 'A') + ', ' + reading(Math.abs(live.voltage), 'V');
      if (part.type === 'voltmeter') {      // the reading goes beside the voltmeter circle
        labelsToDraw.push([{ x: mx + 22, y: my + 5, 'text-anchor': 'start', 'font-size': 12, 'font-weight': 'bold' }, text]);
      } else {
        labelsToDraw.push([{ x: nearEdge ? mx + 24 : mx, y: my + 36, 'text-anchor': nearEdge ? 'start' : 'middle',
                            'font-size': 12, 'font-weight': 'bold' }, text]);
      }
    }
    if (part.type === 'source') {
      labelsToDraw.push([{ x: p.x + 8, y: p.y - 6, 'font-size': 18, fill: 'red' }, '+']);
    }
  }

  for (let c = 0; c < COLS; c++) {
    for (let r = 0; r < ROWS; r++) {
      const key = c + ',' + r;
      const p = position(key);
      const dotShape = add('circle', { cx: p.x, cy: p.y, r: key === firstPoint ? 8 : 4,
                                       fill: key === firstPoint ? 'orange' : '#475569' });
      if (key !== firstPoint) dotShape.style.fill = 'var(--dot)';   // follows light or dark mode
      dotShape.style.pointerEvents = 'none';   // the dot is only a picture, so it never blocks a click
      const hit = add('circle', { cx: p.x, cy: p.y, r: 14, fill: 'transparent' });
      hit.style.cursor = 'pointer';
      // when editing or deleting, let clicks pass through to the part underneath
      if (tool === 'edit' || tool === 'delete' || isRotateTool()) hit.style.pointerEvents = 'none';
      hit.addEventListener('click', () => clickDot(key));
    }
  }

  // the switches: two contacts and a lever (flat when closed, raised when open)
  for (const { part, g, p, q } of switchesToDraw) {
    // a click anywhere along the switch flips it, even when another tool (such as Ground) is chosen.
    // The line stops short of the two end dots, so those dots can still be used.
    const len = Math.hypot(q.x - p.x, q.y - p.y), ux = (q.x - p.x) / len, uy = (q.y - p.y) / len;
    const along = add('line', { x1: p.x + 18 * ux, y1: p.y + 18 * uy, x2: q.x - 18 * ux, y2: q.y - 18 * uy,
                                stroke: 'transparent', 'stroke-width': 20 });
    along.style.cursor = 'pointer';
    along.addEventListener('click', () => clickSwitch(part));
    add('circle', { cx: g.c1.x, cy: g.c1.y, r: 4, fill: 'currentColor' });
    add('circle', { cx: g.c2.x, cy: g.c2.y, r: 4, fill: 'currentColor' });
    const end = part.closed ? g.c2 : g.tip;
    add('line', { x1: g.c1.x, y1: g.c1.y, x2: end.x, y2: end.y,
                  stroke: 'currentColor', 'stroke-width': 3, 'stroke-linecap': 'round' });
    labelsToDraw.push([{ x: g.mx, y: g.my - 24, 'text-anchor': 'middle', 'font-size': 13 }, label(part)]);
    const flip = add('circle', { cx: g.mx, cy: g.my, r: 24, fill: 'transparent' });
    flip.style.cursor = 'pointer';
    flip.addEventListener('click', () => clickSwitch(part));
  }
  buildFlow();
  // the texts go on top of everything, each with a thin outline in the page colour so it stays readable over lines
  for (const [attrs, text] of labelsToDraw) {
    const t = add('text', attrs, text);
    t.style.pointerEvents = 'none';
    t.style.stroke = 'var(--panel)';
    t.style.strokeWidth = '4px';
    t.style.paintOrder = 'stroke';
    t.style.strokeLinejoin = 'round';
  }
}

// ----- Animation: moving dots show which way the current flows, and how big it is -----
const GAP = 16;                  // distance between moving dots, in pixels
let flowItems = [];              // each moving dot: {circle, path, k, count, len}

function buildFlow() {
  flowItems = [];
  if (!liveResult || !animationOn) return;       // numbers still show when the animation is off
  for (const path of liveResult.paths) {
    const p = position(path.from), q = position(path.to);
    const len = Math.hypot(q.x - p.x, q.y - p.y);
    const count = Math.max(1, Math.round(len / GAP));
    const mA = path.current * 1000;
    const radius = 3 + Math.min(2, mA / 6);                  // bigger current: bigger dots
    const speed = Math.min(150, 30 + 14 * mA);               // bigger current: faster dots
    for (let k = 0; k < count; k++) {
      const circle = add('circle', { r: radius, fill: '#f97316' });
      circle.style.pointerEvents = 'none';
      flowItems.push({ circle, p, q, len, k, count, speed, hide: path.hide });
    }
  }
}

function animate(now) {
  const t = now / 1000;
  for (const item of flowItems) {
    const f = (item.k / item.count + (t * item.speed) / item.len) % 1;
    const x = item.p.x + (item.q.x - item.p.x) * f;
    const y = item.p.y + (item.q.y - item.p.y) * f;
    item.circle.setAttribute('cx', x);
    item.circle.setAttribute('cy', y);
    // dots pass behind the box of a source or resistor instead of over its label
    const h = item.hide;
    item.circle.setAttribute('visibility', h && Math.hypot(x - h.x, y - h.y) < 22 ? 'hidden' : 'visible');
  }
  requestAnimationFrame(animate);
}

function nextName(letter) {
  // the first source is called Vs, the next ones V2, V3, ...
  if (letter === 'V' && !parts.some(p => p.name === 'Vs')) return 'Vs';
  let n = letter === 'V' ? 2 : 1;
  while (parts.some(p => p.name === letter + n)) n++;
  return letter + n;
}

// ----- Undo: remember the parts list before every change -----
const undoStack = [];                       // older copies of the parts list
const undoButton = document.getElementById('undo');

function remember() {
  undoStack.push(JSON.stringify(parts));    // a copy, so later changes do not alter it
  if (undoStack.length > 100) undoStack.shift();
  undoButton.disabled = false;
}

function undo() {
  if (undoStack.length === 0) return;
  parts = JSON.parse(undoStack.pop());
  firstPoint = null;
  undoButton.disabled = undoStack.length === 0;
  changed();
}

function clickDot(key) {
  if (tool === 'edit' || tool === 'delete' || isRotateTool()) return;
  if (tool === 'ground') {
    remember();
    parts = parts.filter(p => p.type !== 'ground');   // only one ground
    parts.push({ type: 'ground', a: key });
    changed();
    return;
  }
  if (firstPoint === null) { firstPoint = key; draw(); return; }

  const [c1, r1] = firstPoint.split(',').map(Number);
  const [c2, r2] = key.split(',').map(Number);
  const sameDot = c1 === c2 && r1 === r2;
  if (sameDot) {
    firstPoint = null;
    draw();
    return;
  }
  const a = firstPoint, b = key;
  const value = parseValue(valueBox.value);
  if (['source', 'resistor', 'isource'].includes(tool) && !(value > 0)) {
    alert(VALUE_HELP);
    return;
  }
  remember();
  // replace any part already between these two dots
  // (a voltmeter sits beside a part, so it neither replaces a part nor gets replaced by one)
  parts = parts.filter(p => !(((p.a === a && p.b === b) || (p.a === b && p.b === a)) &&
                              (p.type === 'voltmeter') === (tool === 'voltmeter')));
  const part = { type: tool, a: a, b: b };
  if (tool === 'source') { part.name = nextName('V'); part.value = value; }
  if (tool === 'resistor') { part.name = nextName('R'); part.value = value; }
  if (tool === 'isource') { part.name = nextName('I'); part.value = value; }
  if (tool === 'ammeter') part.name = nextName('A');
  if (tool === 'voltmeter') part.name = nextName('VM');
  if (tool === 'switch') { part.name = nextName('S'); part.closed = true; }   // starts closed
  parts.push(part);
  firstPoint = null;
  changed();
}

function changeValue(part) {
  if (tool !== 'edit') return;
  if (part.type === 'ammeter' || part.type === 'voltmeter') { alert('A meter has no value to change.'); return; }
  const value = parseValue(valueBox.value);
  if (!(value > 0)) { alert(VALUE_HELP); return; }
  remember();
  part.value = value;
  changed();
}

// Clicking a switch opens or closes it (the Delete tool removes it instead)
function clickSwitch(part) {
  if (tool === 'delete') { deletePart(part); return; }
  if (isRotateTool()) { rotatePart(part); return; }
  if (tool === 'edit') return;
  remember();
  part.closed = !part.closed;
  changed();
}

// Rotate Right turns the part a quarter turn clockwise, Rotate Left a quarter turn the other way.
// The part spins around its middle when it can. If there is no room, it turns around its first dot,
// and if a quarter turn does not fit at all it takes the next turn that does.
// Clicking again and again goes through all four directions.
function isRotateTool() { return tool === 'rotate' || tool === 'rotateleft' || tool === 'rotate180'; }

function rotatePart(part) {
  if (!isRotateTool() || part.type === 'ground') return;
  if (tool === 'rotate180') {              // half a turn: the part stays on the same two dots, its ends swap
    remember();
    [part.a, part.b] = [part.b, part.a];
    changed();
    return;
  }
  const [c1, r1] = part.a.split(',').map(Number);
  const [c2, r2] = part.b.split(',').map(Number);
  const inside = (c, r) => Number.isInteger(c) && Number.isInteger(r) && c >= 0 && c < COLS && r >= 0 && r < ROWS;
  const turn = (x, y, quarters) => {            // clockwise quarter turns on the screen
    for (let i = 0; i < quarters; i++) [x, y] = [-y, x];
    return [x, y];
  };
  // the quarter turns to try, in order: the one asked for, then the other way, then a half turn
  const order = tool === 'rotate' ? [1, 3, 2] : [3, 1, 2];
  const midC = (c1 + c2) / 2, midR = (r1 + r2) / 2;
  const half = [(c2 - c1) / 2, (r2 - r1) / 2];
  for (const quarters of order) {
    const around = [];
    // 1) around the middle of the part
    const [ex, ey] = turn(half[0], half[1], quarters);
    around.push([midC - ex, midR - ey, midC + ex, midR + ey]);
    // 2) around the first dot
    const [fx, fy] = turn(c2 - c1, r2 - r1, quarters);
    around.push([c1, r1, c1 + fx, r1 + fy]);
    for (const [na, nb, nc, nd] of around) {
      if (inside(na, nb) && inside(nc, nd)) {
        remember();
        part.a = na + ',' + nb;
        part.b = nc + ',' + nd;
        changed();
        return;
      }
    }
  }
  alert('There is no room to turn this part here.');
}

function deletePart(part) {
  if (tool !== 'delete') return;
  remember();
  parts = parts.filter(p => p !== part);
  changed();
}

// While the simulator is running ("live"), every change is solved again at once
let live = false;
let liveResult = null;

function refresh() {
  const output = document.getElementById('results');
  liveResult = null;
  if (!live) {
    output.textContent = 'Press Run to solve.';
  } else {
    try {
      const result = solveCircuit(parts);
      output.textContent = resultText(result);
      liveResult = result;
    } catch (error) {
      output.textContent = error.message;
    }
  }
  draw();
}

function changed() { refresh(); }

function setLive(on) {
  live = on;
  document.getElementById('stop').disabled = !on;
  refresh();
}

function chooseTool(name) {
  tool = name;
  firstPoint = null;
  document.querySelectorAll('[data-tool]').forEach(b =>
    b.classList.toggle('active', b.dataset.tool === name));
  if (name === 'source') valueBox.value = '12';
  if (name === 'resistor') valueBox.value = '1k';
  if (name === 'isource') valueBox.value = '2m';
  document.getElementById('unit').textContent =
    name === 'source' ? 'V' : name === 'resistor' ? 'Ω' : name === 'isource' ? 'A' : '';
  document.getElementById('help').textContent = help[name];
  draw();
}

// ===== 3. Find nodes: dots joined by wires are one node =====
// All the dots that lie on the straight line from one end to the other, ends included.
// A line between two dots can pass exactly through other dots (for example along a row or a diagonal).
function dotsBetween(a, b) {
  const [c1, r1] = a.split(',').map(Number);
  const [c2, r2] = b.split(',').map(Number);
  const gcd = (x, y) => y === 0 ? x : gcd(y, x % y);
  const steps = gcd(Math.abs(c2 - c1), Math.abs(r2 - r1));   // number of equal pieces
  if (steps === 0) return [a];                                // both ends are the same dot
  const keys = [];
  for (let i = 0; i <= steps; i++) {
    keys.push((c1 + (c2 - c1) / steps * i) + ',' + (r1 + (r2 - r1) / steps * i));
  }
  return keys;
}

function findNodes(list) {
  const parent = {};
  function find(k) {
    if (!(k in parent)) parent[k] = k;
    while (parent[k] !== k) k = parent[k];
    return k;
  }
  for (const p of list) {
    find(p.a);
    if (p.b) find(p.b);
    if (p.type === 'wire') {
      // every dot lying on the wire belongs to the wire's node,
      // so a ground or a part can touch the wire at any of its dots
      const root = find(p.a);
      for (const key of dotsBetween(p.a, p.b)) parent[find(key)] = root;
    }
    if (p.type === 'switch' && p.closed) {
      parent[find(p.a)] = find(p.b);      // a closed switch joins its two ends, like a wire
    }
  }
  return find;
}

// ===== 4. Solver: modified nodal analysis =====
// Gaussian elimination solves the equations A x = z
function solveEquations(A, z) {
  const n = z.length;
  for (let col = 0; col < n; col++) {
    let best = col;
    for (let row = col + 1; row < n; row++) {
      if (Math.abs(A[row][col]) > Math.abs(A[best][col])) best = row;
    }
    if (Math.abs(A[best][col]) < 1e-12) {
      throw new Error('Cannot solve. Two sources may be joined in a way that makes them fight ' +
        'each other. Check how the sources are connected.');
    }
    [A[col], A[best]] = [A[best], A[col]];
    [z[col], z[best]] = [z[best], z[col]];
    for (let row = col + 1; row < n; row++) {
      const factor = A[row][col] / A[col][col];
      for (let k = col; k < n; k++) A[row][k] -= factor * A[col][k];
      z[row] -= factor * z[col];
    }
  }
  const x = new Array(n).fill(0);
  for (let row = n - 1; row >= 0; row--) {
    let sum = z[row];
    for (let k = row + 1; k < n; k++) sum -= A[row][k] * x[k];
    x[row] = sum / A[row][row];
  }
  return x;
}

function solveCircuit(list) {
  const find = findNodes(list);
  const ground = list.find(p => p.type === 'ground');
  const sources = list.filter(p => p.type === 'source');
  const resistors = list.filter(p => p.type === 'resistor');
  const currentSources = list.filter(p => p.type === 'isource');
  const switches = list.filter(p => p.type === 'switch');
  const ammeters = list.filter(p => p.type === 'ammeter');     // solved as a 0 V source
  const voltmeters = list.filter(p => p.type === 'voltmeter');  // only reads, never part of the equations
  const openSwitches = switches.filter(s => !s.closed);
  if (!ground) throw new Error('Add a ground.');
  if (sources.length + currentSources.length === 0) throw new Error('Add a DC source or a current source.');
  if (resistors.length === 0) throw new Error('Add a resistor.');

  const groundNode = find(ground.a);
  const groundTouchesPart = sources.concat(resistors, currentSources, ammeters).some(p =>
    find(p.a) === groundNode || find(p.b) === groundNode);
  if (!groundTouchesPart) {
    throw new Error('The ground is not connected to the circuit. ' +
      'Put it on a wire, or on a dot where a part ends.');
  }
  // ----- Check the circuit and give a clear message for each mistake -----
  const allParts = sources.concat(resistors, currentSources, ammeters);   // parts that carry current
  const everyPart = allParts.concat(openSwitches);  // an open switch still has two ends

  // 1. A source with both ends joined by wires is a short circuit
  for (const s of sources) {
    if (find(s.a) === find(s.b)) {
      throw new Error(s.name + ' is shorted: its two ends are joined by a wire or a closed switch. ' +
        'Put a resistor between them.');
    }
  }

  for (const m of ammeters) {
    if (find(m.a) === find(m.b)) {
      throw new Error(m.name + ' has both ends on the same wire, so no current goes through it. ' +
        'Put it in the path of the current.');
    }
  }

  // 2. Every end of every part must touch something else
  const touches = new Map();      // node -> how many part ends (and the ground) are there
  for (const p of everyPart) {
    for (const end of [p.a, p.b]) {
      touches.set(find(end), (touches.get(find(end)) || 0) + 1);
    }
  }
  touches.set(groundNode, (touches.get(groundNode) || 0) + 1);   // the ground counts too
  for (const p of everyPart) {
    if (touches.get(find(p.a)) === 1 || touches.get(find(p.b)) === 1) {
      throw new Error(p.name + ' has an end that is not connected to anything. ' +
        'Connect both ends of every part.');
    }
  }

  // 3. Every part must be joined to the ground through other parts
  const reached = new Set([groundNode]);
  let grew = true;
  while (grew) {
    grew = false;
    for (const p of allParts) {
      if (p.type === 'isource') continue;        // a current source does not tie the two sides' voltages together
      const na = find(p.a), nb = find(p.b);
      if (reached.has(na) !== reached.has(nb)) {
        reached.add(na); reached.add(nb); grew = true;
      }
    }
  }
  for (const p of allParts) {
    if (!reached.has(find(p.a))) {
      throw new Error(p.name + ' is not connected to the ground. ' +
        'Every part must be joined to the rest of the circuit.' +
        (openSwitches.length > 0 ? ' An open switch may be cutting the circuit.' : ''));
    }
  }

  const index = new Map();        // node -> row number (ground is left out)
  for (const p of sources.concat(resistors, currentSources, ammeters)) {
    for (const end of [p.a, p.b]) {
      const node = find(end);
      if (node !== groundNode && !index.has(node)) index.set(node, index.size);
    }
  }

  for (const m of voltmeters) {
    for (const end of [m.a, m.b]) {
      if (find(end) !== groundNode && !index.has(find(end))) {
        throw new Error(m.name + ' has an end that is not on the circuit. ' +
          'Put both ends of the voltmeter on dots that are joined to the circuit.');
      }
    }
  }

  const sourcesAndMeters = sources.concat(ammeters);    // an ammeter is a source of 0 V
  const n = index.size, size = n + sourcesAndMeters.length;
  const A = Array.from({ length: size }, () => new Array(size).fill(0));
  const z = new Array(size).fill(0);
  const row = key => find(key) === groundNode ? -1 : index.get(find(key));

  // each resistor adds its conductance G = 1 / R
  for (const r of resistors) {
    const i = row(r.a), j = row(r.b), g = 1 / r.value;
    if (i >= 0) A[i][i] += g;
    if (j >= 0) A[j][j] += g;
    if (i >= 0 && j >= 0) { A[i][j] -= g; A[j][i] -= g; }
  }

  // each source adds one extra equation: V(+) - V(-) = its voltage
  sourcesAndMeters.forEach((s, k) => {
    const m = n + k, i = row(s.a), j = row(s.b);
    if (i >= 0) { A[i][m] += 1; A[m][i] += 1; }
    if (j >= 0) { A[j][m] -= 1; A[m][j] -= 1; }
    z[m] = s.type === 'ammeter' ? 0 : s.value;
  });

  // a current source pushes its current out of the arrow end (second dot) into the circuit
  for (const c of currentSources) {
    const i = row(c.a), j = row(c.b);
    if (i >= 0) z[i] -= c.value;
    if (j >= 0) z[j] += c.value;
  }

  const x = solveEquations(A, z);
  const voltage = key => row(key) < 0 ? 0 : x[row(key)];

  const nodes = [{ name: 'Ground', voltage: 0 }];
  let count = 1;
  for (const node of index.keys()) {
    nodes.push({ name: 'Node ' + count++, voltage: voltage(node), key: node });
  }
  const nodeName = key => find(key) === groundNode
    ? 'Ground' : nodes.find(item => item.key === find(key)).name;

  // ===== 5. Branch currents =====
  const branches = [];
  for (const r of resistors) {
    let from = r.a, to = r.b;
    let current = (voltage(from) - voltage(to)) / r.value;
    if (current < 0) { current = -current; [from, to] = [to, from]; }
    branches.push({ name: r.name, current: current,
                    direction: nodeName(from) + ' to ' + nodeName(to) });
  }
  sources.forEach((s, k) => {
    // positive result means current leaves the + end into the circuit
    const current = -x[n + k];
    branches.push({ name: s.name, current: current, direction: 'out of the + end' });
  });

  // for the animation: current through each part (positive = from its first dot to its second)
  const info = new Map();
  for (const r of resistors) {
    info.set(r, { current: (voltage(r.a) - voltage(r.b)) / r.value, voltage: voltage(r.a) - voltage(r.b) });
  }
  sources.forEach((s, k) => {
    info.set(s, { current: x[n + k], voltage: s.value });   // positive = from its first dot to its second
  });
  for (const c of currentSources) {
    info.set(c, { current: c.value, voltage: voltage(c.a) - voltage(c.b) });
    branches.push({ name: c.name, current: c.value, direction: 'out of the arrow end' });
  }
  const meters = [];
  ammeters.forEach((m, k) => {
    const current = x[n + sources.length + k];     // positive = from its first dot to its second
    info.set(m, { current, voltage: 0 });
    meters.push({ name: m.name, kind: 'current', value: current });
  });
  for (const m of voltmeters) {
    const volts = voltage(m.a) - voltage(m.b);
    info.set(m, { current: 0, voltage: volts });
    meters.push({ name: m.name, kind: 'voltage', value: volts });
  }
  const paths = flowPaths(list, info);

  // power: what each part uses (resistors) or supplies (sources), in watts
  const power = { used: [], supplied: [], totalUsed: 0, totalSupplied: 0 };
  for (const r of resistors) {
    const watts = info.get(r).current ** 2 * r.value;
    power.used.push({ name: r.name, watts });
    power.totalUsed += watts;
  }
  for (const s of sources) {
    const watts = s.value * -info.get(s).current;          // volts x current pushed out of the + end
    power.supplied.push({ name: s.name, watts });
    power.totalSupplied += watts;
  }
  for (const c of currentSources) {
    const watts = c.value * (voltage(c.b) - voltage(c.a)); // current x the voltage it pushes against
    power.supplied.push({ name: c.name, watts });
    power.totalSupplied += watts;
  }
  return { meters, nodes, branches, switches: switches.map(s => ({ name: s.name, closed: s.closed })), info, paths, power };
}

// Works out the current in every wire piece, so dots can move along the wires too.
// Each part pushes current into the wires or pulls it out; the wires must carry the difference.
function flowPaths(list, info) {
  const injected = {};                         // dot -> current the parts push into the wires there
  const addInjected = (key, amount) => { injected[key] = (injected[key] || 0) + amount; };
  const edges = new Map();                     // one piece of wire between two neighbouring dots
  const addEdge = (u, v) => {
    if (u === v) return;
    const id = u < v ? u + '|' + v : v + '|' + u;
    if (!edges.has(id)) edges.set(id, { u, v, flow: 0 });
  };
  const paths = [];
  for (const p of list) {
    if (p.type === 'wire') {
      const keys = dotsBetween(p.a, p.b);
      for (let i = 0; i + 1 < keys.length; i++) addEdge(keys[i], keys[i + 1]);
    } else if (p.type === 'switch' && p.closed) {
      addEdge(p.a, p.b);
    } else if (info.has(p)) {
      const current = info.get(p).current;
      addInjected(p.a, -current);              // the part takes this current from the wires at a ...
      addInjected(p.b, current);               // ... and gives it back at b
      if (Math.abs(current) > 1e-9) {
        const mid = { x: (position(p.a).x + position(p.b).x) / 2, y: (position(p.a).y + position(p.b).y) / 2 };
        paths.push(current > 0 ? { from: p.a, to: p.b, current, hide: mid }
                               : { from: p.b, to: p.a, current: -current, hide: mid });
      }
    }
  }
  // connect the pieces into trees, then work from the leaves towards the root
  const next = new Map();
  for (const e of edges.values()) {
    for (const key of [e.u, e.v]) {
      if (!next.has(key)) next.set(key, []);
      next.get(key).push(e);
    }
  }
  const seen = new Set();
  for (const root of next.keys()) {
    if (seen.has(root)) continue;
    seen.add(root);
    const order = [root], via = new Map();
    for (let i = 0; i < order.length; i++) {
      for (const e of next.get(order[i])) {
        const v = e.u === order[i] ? e.v : e.u;
        if (!seen.has(v)) { seen.add(v); via.set(v, { e, parent: order[i] }); order.push(v); }
      }
    }
    const below = new Map();                   // current arriving from the dots further out
    for (let i = order.length - 1; i > 0; i--) {
      const v = order[i];
      const total = (injected[v] || 0) + (below.get(v) || 0);   // must leave through the edge to the parent
      const { e, parent } = via.get(v);
      e.flow = e.u === v ? total : -total;
      below.set(parent, (below.get(parent) || 0) + total);
    }
  }
  for (const e of edges.values()) {
    if (Math.abs(e.flow) < 1e-9) continue;
    paths.push(e.flow > 0 ? { from: e.u, to: e.v, current: e.flow }
                          : { from: e.v, to: e.u, current: -e.flow });
  }
  return paths;
}

// Results box numbers: always 3 decimals. The unit stays mA, V or mW for normal sizes,
// and changes prefix only for very small or very big values (0.00000427 A -> 4.270 µA).
function fmt3(value, unit, base) {
  const scales = [[1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm'], [1e-6, 'µ'], [1e-9, 'n']];
  let i = scales.findIndex(item => item[0] === base);
  if (Math.abs(value) < 1e-12) return (0).toFixed(3) + ' ' + scales[i][1] + unit;   // tiny rounding noise counts as zero
  while (i > 0 && Math.abs(value / scales[i][0]) >= 1000) i--;
  while (i < scales.length - 1 && Math.abs(value / scales[i][0]) < 0.1) i++;
  return (value / scales[i][0]).toFixed(3) + ' ' + scales[i][1] + unit;
}

function resultText(result) {
  const V = v => fmt3(v, 'V', 1), mA = i => fmt3(i, 'A', 1e-3), mW = w => fmt3(w, 'W', 1e-3);
  let text = 'NODE VOLTAGES\n';
  for (const node of result.nodes) text += `${node.name}: ${V(node.voltage)}\n`;
  text += '\nBRANCH CURRENTS\n';
  for (const b of result.branches) {
    text += `${b.name}: ${mA(b.current)} (${b.direction})\n`;
  }
  if (result.switches.length > 0) {
    text += '\nSWITCHES\n';
    for (const s of result.switches) {
      text += `${s.name}: ${s.closed ? 'closed (current can flow)' : 'open (no current can flow)'}\n`;
    }
  }
  if (result.meters.length > 0) {
    text += '\nMETERS\n';
    for (const m of result.meters) {
      text += m.kind === 'current' ? `${m.name} reads ${mA(m.value)}\n` : `${m.name} reads ${V(m.value)}\n`;
    }
  }
  text += '\nPOWER (P = V x I)\n';
  for (const item of result.power.used) text += `${item.name} uses ${mW(item.watts)}\n`;
  for (const item of result.power.supplied) {
    text += `${item.name} ${item.watts >= 0 ? 'supplies' : 'absorbs'} ${mW(Math.abs(item.watts))}\n`;
  }
  text += `Total supplied: ${mW(result.power.totalSupplied)}   Total used by resistors: ${mW(result.power.totalUsed)}\n`;
  return text;
}

function showResults() { setLive(true); }

document.querySelectorAll('[data-tool]').forEach(b =>
  b.addEventListener('click', () => chooseTool(b.dataset.tool)));
document.getElementById('run').addEventListener('click', showResults);
document.getElementById('stop').addEventListener('click', () => setLive(false));
document.getElementById('clear').addEventListener('click', () => {
  if (parts.length > 0) remember();       // so Undo can bring the circuit back
  parts = [];
  firstPoint = null;
  changed();
});
undoButton.addEventListener('click', undo);
document.addEventListener('keydown', event => {
  const typing = event.target.tagName === 'INPUT';
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'z' && !typing) {
    event.preventDefault();
    undo();
  }
});

// ===== 6. Save and load =====
// Save: the circuit is written to a small text file (JSON) that the browser downloads.
function saveCircuit() {
  const text = JSON.stringify({ app: 'dc-circuit-simulator', version: 1, parts: parts }, null, 2);
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
  link.download = 'circuit.json';
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

// Check a loaded file before using it, so a wrong file can never break the page
function checkLoadedParts(list) {
  if (!Array.isArray(list)) throw new Error('The file has no list of parts.');
  const dotOk = key => {
    if (typeof key !== 'string' || !/^\d+,\d+$/.test(key)) return false;
    const [c, r] = key.split(',').map(Number);
    return c < COLS && r < ROWS;
  };
  const clean = [];
  for (const p of list) {
    if (!p || !['source', 'resistor', 'isource', 'wire', 'switch', 'ground', 'ammeter', 'voltmeter'].includes(p.type) || !dotOk(p.a)) {
      throw new Error('The file contains a part that this simulator does not know.');
    }
    if (p.type === 'ground') { clean.push({ type: 'ground', a: p.a }); continue; }
    if (!dotOk(p.b) || p.a === p.b) throw new Error('The file contains a part with a wrong position.');
    if (p.type === 'wire') { clean.push({ type: 'wire', a: p.a, b: p.b }); continue; }
    if (typeof p.name !== 'string' || p.name.length > 12) throw new Error('The file contains a part with a wrong name.');
    if (p.type === 'switch') { clean.push({ type: 'switch', name: p.name, a: p.a, b: p.b, closed: p.closed !== false }); continue; }
    if (p.type === 'ammeter' || p.type === 'voltmeter') { clean.push({ type: p.type, name: p.name, a: p.a, b: p.b }); continue; }
    if (!(Number(p.value) > 0) || !isFinite(Number(p.value))) throw new Error('The file contains a part with a wrong value.');
    clean.push({ type: p.type, name: p.name, a: p.a, b: p.b, value: Number(p.value) });
  }
  return clean;
}

function loadCircuit(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      const loaded = checkLoadedParts(Array.isArray(data) ? data : data.parts);
      remember();                 // so Undo can bring the old circuit back
      parts = loaded;
      firstPoint = null;
      changed();
    } catch (error) {
      alert(error instanceof SyntaxError ? 'This is not a circuit file.' : error.message);
    }
  };
  reader.readAsText(file);
}

const fileBox = document.getElementById('file');
document.getElementById('save').addEventListener('click', saveCircuit);
document.getElementById('load').addEventListener('click', () => fileBox.click());
fileBox.addEventListener('change', () => {
  if (fileBox.files.length > 0) loadCircuit(fileBox.files[0]);
  fileBox.value = '';             // so the same file can be chosen again
});

// ===== 7. Animation on or off =====
// Starts off for people whose computer asks for less motion
let animationOn = !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
const animButton = document.getElementById('anim');

function showAnimButton() {
  animButton.textContent = 'Animation: ' + (animationOn ? 'On' : 'Off');
}
animButton.addEventListener('click', () => {
  animationOn = !animationOn;
  showAnimButton();
  draw();
});
showAnimButton();

// ===== 8. Light and dark mode =====
const themeButton = document.getElementById('theme');

function setTheme(name) {
  document.documentElement.setAttribute('data-theme', name);
  themeButton.textContent = name === 'dark' ? 'Light Mode' : 'Dark Mode';
  try { localStorage.setItem('theme', name); } catch (error) { /* saving is optional */ }
}

function startTheme() {
  let saved = null;
  try { saved = localStorage.getItem('theme'); } catch (error) { /* ignore */ }
  const computerIsDark = window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: dark)').matches;
  setTheme(saved || (computerIsDark ? 'dark' : 'light'));
}

themeButton.addEventListener('click', () => {
  const now = document.documentElement.getAttribute('data-theme');
  setTheme(now === 'dark' ? 'light' : 'dark');
});

startTheme();
undoButton.disabled = true;               // nothing to undo yet
document.getElementById('stop').disabled = true;
if (window.requestAnimationFrame) requestAnimationFrame(animate);
chooseTool('source');
