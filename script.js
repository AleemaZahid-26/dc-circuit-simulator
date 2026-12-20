// ===== 1. Parts list =====
const SPACING = 80;           // distance between grid dots
const COLS = 8, ROWS = 5;
const svg = document.getElementById('grid');
const valueBox = document.getElementById('value');

let parts = [];               // each part: {type, name, a, b, value}
let tool = 'source';
let firstPoint = null;        // first dot clicked

const help = {
  source: 'Click the + end first, then the - end (any two dots in the same row or column).',
  resistor: 'Click two dots in the same row or column. They can be far apart.',
  wire: 'Click two dots in the same row or column. They can be far apart.',
  switch: 'Click two dots to place a switch. Then click the switch to open or close it.',
  ground: 'Click one dot on a wire, or where a part ends. Ground means 0 V.',
  edit: 'Type the new value, then click the middle of a source or resistor.',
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

function label(part) {
  if (part.type === 'source') return part.name + ' = ' + part.value + ' V';
  if (part.type === 'switch') return part.name + (part.closed ? ' (closed)' : ' (open)');
  return part.name + ' = ' + part.value + ' Ω';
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
  shape.style.cursor = tool === 'delete' ? 'pointer' : 'default';
  shape.addEventListener('click', () => deletePart(part));
}

function draw() {
  svg.innerHTML = '';
  svg.setAttribute('viewBox', '0 0 640 400');
  const switchesToDraw = [];    // drawn last, on top of the dots, so they can be clicked

  for (const part of parts) {
    const p = position(part.a);
    if (part.type === 'ground') {
      add('path', { d: `M${p.x} ${p.y}v18 M${p.x - 14} ${p.y + 18}h28 M${p.x - 9} ${p.y + 24}h18 M${p.x - 4} ${p.y + 30}h8`,
                    stroke: 'currentColor', 'stroke-width': 2, fill: 'none' });
      // invisible click area under the ground symbol
      const groundHit = add('rect', { x: p.x - 16, y: p.y + 14, width: 32, height: 24, fill: 'transparent' });
      deleteOnClick(groundHit, part);
      continue;
    }
    const q = position(part.b);
    if (part.type === 'switch') {
      // wires run from each end dot to a contact; the lever is drawn later
      const g = switchGeometry(p, q);
      add('line', { x1: p.x, y1: p.y, x2: g.c1.x, y2: g.c1.y, stroke: 'currentColor', 'stroke-width': 3 });
      add('line', { x1: g.c2.x, y1: g.c2.y, x2: q.x, y2: q.y, stroke: 'currentColor', 'stroke-width': 3 });
      const switchHit = add('line', { x1: p.x, y1: p.y, x2: q.x, y2: q.y, stroke: 'transparent', 'stroke-width': 16 });
      deleteOnClick(switchHit, part);
      switchesToDraw.push({ part, g });
      continue;
    }
    add('line', { x1: p.x, y1: p.y, x2: q.x, y2: q.y, stroke: 'currentColor', 'stroke-width': 3 });
    // invisible thick line on top, so the part is easy to click
    const lineHit = add('line', { x1: p.x, y1: p.y, x2: q.x, y2: q.y, stroke: 'transparent', 'stroke-width': 16 });
    deleteOnClick(lineHit, part);
    if (part.type === 'wire') continue;

    const mx = (p.x + q.x) / 2, my = (p.y + q.y) / 2;
    const box = part.type === 'source'
      ? add('circle', { cx: mx, cy: my, r: 18, fill: '#fde68a', stroke: '#1c2430' })
      : add('rect', { x: mx - 18, y: my - 11, width: 36, height: 22, fill: '#bfdbfe', stroke: '#1c2430' });
    box.style.cursor = 'pointer';
    box.addEventListener('click', () => { changeValue(part); deletePart(part); });
    add('text', { x: mx, y: my - 24, 'text-anchor': 'middle', 'font-size': 13 }, label(part));
    if (part.type === 'source') {
      add('text', { x: p.x + 8, y: p.y - 6, 'font-size': 18, fill: 'red' }, '+');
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
      if (tool === 'edit' || tool === 'delete') hit.style.pointerEvents = 'none';
      hit.addEventListener('click', () => clickDot(key));
    }
  }

  // the switches: two contacts and a lever (flat when closed, raised when open)
  for (const { part, g } of switchesToDraw) {
    add('circle', { cx: g.c1.x, cy: g.c1.y, r: 4, fill: 'currentColor' });
    add('circle', { cx: g.c2.x, cy: g.c2.y, r: 4, fill: 'currentColor' });
    const end = part.closed ? g.c2 : g.tip;
    add('line', { x1: g.c1.x, y1: g.c1.y, x2: end.x, y2: end.y,
                  stroke: 'currentColor', 'stroke-width': 3, 'stroke-linecap': 'round' });
    add('text', { x: g.mx, y: g.my - 24, 'text-anchor': 'middle', 'font-size': 13 }, label(part));
    const flip = add('circle', { cx: g.mx, cy: g.my, r: 20, fill: 'transparent' });
    flip.style.cursor = 'pointer';
    flip.addEventListener('click', () => clickSwitch(part));
  }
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
  if (tool === 'edit' || tool === 'delete') return;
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
  const straight = c1 === c2 || r1 === r2;     // same column or same row
  if (sameDot || !straight) {
    firstPoint = null;
    draw();
    return;
  }
  const a = firstPoint, b = key;
  const value = Number(valueBox.value);
  if (tool !== 'wire' && tool !== 'switch' && !(value > 0)) {
    alert('Enter a value bigger than 0.');
    return;
  }
  remember();
  // replace any part already between these two dots
  parts = parts.filter(p => !((p.a === a && p.b === b) || (p.a === b && p.b === a)));
  const part = { type: tool, a: a, b: b };
  if (tool === 'source') { part.name = nextName('V'); part.value = value; }
  if (tool === 'resistor') { part.name = nextName('R'); part.value = value; }
  if (tool === 'switch') { part.name = nextName('S'); part.closed = true; }   // starts closed
  parts.push(part);
  firstPoint = null;
  changed();
}

function changeValue(part) {
  if (tool !== 'edit') return;
  const value = Number(valueBox.value);
  if (!(value > 0)) { alert('Enter a value bigger than 0.'); return; }
  remember();
  part.value = value;
  changed();
}

// Clicking a switch opens or closes it (the Delete tool removes it instead)
function clickSwitch(part) {
  if (tool === 'delete') { deletePart(part); return; }
  if (tool === 'edit') return;
  remember();
  part.closed = !part.closed;
  changed();
}

function deletePart(part) {
  if (tool !== 'delete') return;
  remember();
  parts = parts.filter(p => p !== part);
  changed();
}

function changed() {
  document.getElementById('results').textContent = 'Press Run to solve.';
  draw();
}

function chooseTool(name) {
  tool = name;
  firstPoint = null;
  document.querySelectorAll('[data-tool]').forEach(b =>
    b.classList.toggle('active', b.dataset.tool === name));
  if (name === 'source') valueBox.value = 12;
  if (name === 'resistor') valueBox.value = 1000;
  document.getElementById('unit').textContent =
    name === 'source' ? 'V' : name === 'resistor' ? 'Ω' : '';
  document.getElementById('help').textContent = help[name];
  draw();
}

// ===== 3. Find nodes: dots joined by wires are one node =====
// All the dots from one end of a straight line to the other, ends included
function dotsBetween(a, b) {
  const [c1, r1] = a.split(',').map(Number);
  const [c2, r2] = b.split(',').map(Number);
  const steps = Math.max(Math.abs(c2 - c1), Math.abs(r2 - r1));
  const keys = [];
  for (let i = 0; i <= steps; i++) {
    keys.push((c1 + Math.sign(c2 - c1) * i) + ',' + (r1 + Math.sign(r2 - r1) * i));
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
  const switches = list.filter(p => p.type === 'switch');
  const openSwitches = switches.filter(s => !s.closed);
  if (!ground) throw new Error('Add a ground.');
  if (sources.length === 0) throw new Error('Add a DC source.');
  if (resistors.length === 0) throw new Error('Add a resistor.');

  const groundNode = find(ground.a);
  const groundTouchesPart = sources.concat(resistors).some(p =>
    find(p.a) === groundNode || find(p.b) === groundNode);
  if (!groundTouchesPart) {
    throw new Error('The ground is not connected to the circuit. ' +
      'Put it on a wire, or on a dot where a part ends.');
  }
  // ----- Check the circuit and give a clear message for each mistake -----
  const allParts = sources.concat(resistors);       // parts that let current through
  const everyPart = allParts.concat(openSwitches);  // an open switch still has two ends

  // 1. A source with both ends joined by wires is a short circuit
  for (const s of sources) {
    if (find(s.a) === find(s.b)) {
      throw new Error(s.name + ' is shorted: its two ends are joined by a wire or a closed switch. ' +
        'Put a resistor between them.');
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
  for (const p of sources.concat(resistors)) {
    for (const end of [p.a, p.b]) {
      const node = find(end);
      if (node !== groundNode && !index.has(node)) index.set(node, index.size);
    }
  }

  const n = index.size, size = n + sources.length;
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
  sources.forEach((s, k) => {
    const m = n + k, i = row(s.a), j = row(s.b);
    if (i >= 0) { A[i][m] += 1; A[m][i] += 1; }
    if (j >= 0) { A[j][m] -= 1; A[m][j] -= 1; }
    z[m] = s.value;
  });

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

  return { nodes, branches, switches: switches.map(s => ({ name: s.name, closed: s.closed })) };
}

function showResults() {
  const output = document.getElementById('results');
  try {
    const result = solveCircuit(parts);
    let text = 'NODE VOLTAGES\n';
    for (const node of result.nodes) text += `${node.name}: ${node.voltage.toFixed(3)} V\n`;
    text += '\nBRANCH CURRENTS\n';
    for (const b of result.branches) {
      text += `${b.name}: ${(b.current * 1000).toFixed(3)} mA (${b.direction})\n`;
    }
    if (result.switches.length > 0) {
      text += '\nSWITCHES\n';
      for (const s of result.switches) {
        text += `${s.name}: ${s.closed ? 'closed (current can flow)' : 'open (no current can flow)'}\n`;
      }
    }
    output.textContent = text;
  } catch (error) {
    output.textContent = error.message;
  }
}

document.querySelectorAll('[data-tool]').forEach(b =>
  b.addEventListener('click', () => chooseTool(b.dataset.tool)));
document.getElementById('run').addEventListener('click', showResults);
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

// ===== 6. Light and dark mode =====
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
chooseTool('source');
