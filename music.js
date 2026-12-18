/* Builds the decorative background: blossom trees, falling petals,
   glowberry vines, and pool caustics. Pure DOM, no dependencies. */

const el = (cls, style) => {
  const d = document.createElement('div');
  d.className = cls;
  if (style) Object.assign(d.style, style);
  return d;
};

/* ---------- cherry blossom trees ---------- */
// [left, top, canopyWidth(px), opacity, tone]
const TREES = [
  ['-6%', '-90px', 380, 0.8, 'deep'],
  ['68%', '-120px', 440, 0.7, 'soft'],
  ['34%', '-160px', 300, 0.5, 'deep'],
];
const BLOSSOMS = [
  ['0%', '18%', '46%', '2px'], ['12%', '0%', '40%', '3px'],
  ['10%', '52%', '44%', '3px'], ['34%', '14%', '38%', '2px'],
  ['36%', '48%', '40%', '3px'], ['26%', '30%', '42%', '1px'],
];

const treeLayer = document.querySelector('.trees');
TREES.forEach(([left, top, width, opacity, tone]) => {
  const light = tone === 'deep' ? '#f7a7c8' : '#ffd3e4';
  const dark = tone === 'deep' ? '#d1719b' : '#f0a2c3';
  const tree = el('tree', { left, top, width: width + 'px', opacity });
  const canopy = el('canopy', { height: Math.round(width * 0.62) + 'px' });
  BLOSSOMS.forEach(([t, l, size, blur]) => {
    canopy.appendChild(el('blossom', {
      top: t, left: l, width: size, height: size, filter: `blur(${blur})`,
      background: `radial-gradient(circle at 40% 35%, ${light}, ${dark} 75%)`,
    }));
  });
  tree.appendChild(canopy);
  treeLayer.appendChild(tree);
});

/* ---------- falling petals ---------- */
const PETALS = [
  ['12%', 7, '#f7c3da', '11s', '0s'], ['28%', 6, '#eba9c6', '14s', '2s'],
  ['47%', 8, '#f7c3da', '12s', '5s'], ['63%', 6, '#eba9c6', '15s', '1s'],
  ['78%', 7, '#f7c3da', '13s', '7s'], ['90%', 6, '#eba9c6', '16s', '3s'],
];
const petalLayer = document.querySelector('.petals');
PETALS.forEach(([left, size, color, dur, delay]) => {
  petalLayer.appendChild(el('petal', {
    left, width: size + 'px', height: size + 'px',
    background: color, animationDuration: dur, animationDelay: delay,
  }));
});

/* ---------- glowberry vines ---------- */
// Overlap the transparent ends so each strand hangs continuously.
const VINES = [
  ['3%', 4, '7s'], ['10%', 2, '6s'], ['17%', 1, '8.5s'],
  ['29%', 2, '6.5s'], ['49%', 1, '7.5s'], ['64%', 1, '6.2s'],
  ['84%', 3, '8.2s'], ['95%', 4, '7.8s'],
];
const vineLayer = document.querySelector('.vines');
VINES.forEach(([left, count, sway], index) => {
  const vine = el('vine', { left, animationDuration: sway, top: -(index * 17 % 64) + 'px' });
  for (let i = 0; i < count; i++) {
    vine.appendChild(el('berry', {
      animationDelay: -(i + index) * .7 + 's',
      transform: (i + index) % 2 ? 'scaleX(-1)' : 'none',
    }));
  }
  vineLayer.appendChild(vine);
});

/* ---------- pool caustics ---------- */
const CAUSTICS = [
  ['70px', '10%', '90px', '5px', '5s'], ['120px', '26%', '60px', '4px', '6.5s'],
  ['95px', '48%', '110px', '5px', '7s'], ['165px', '18%', '70px', '4px', '5.8s'],
  ['140px', '66%', '95px', '5px', '6.2s'], ['205px', '40%', '80px', '4px', '7.4s'],
  ['190px', '78%', '65px', '4px', '5.4s'],
];
const causticLayer = document.querySelector('.caustics');
CAUSTICS.forEach(([top, left, w, h, dur]) => {
  causticLayer.appendChild(el('caustic', {
    top, left, width: w, height: h, animationDuration: dur,
  }));
});

/* ---------- pixel axolotls ---------- */
const AXOLOTL_ART = [
  '.........g.g.g..........',
  '........GGGGGGG.........',
  '.........GGGGG..........',
  '..........PPPPPPPPPP....',
  '........PPPPPPPPPPPPPP..',
  '..FFPPPPPPPPPPPPPEEPPPP.',
  '.FFFPPPPPPPPPPPPWEEPPPPP',
  'FFFFLLLLLLLLLLLLLLLLLPPD',
  'FFFFLLLLLLLLLLLLLLLLLLDD',
  '.FFFLLLLLLLLLLLLLLLLLD..',
  '......PPP.....PPP.......',
];
// palette swap: pink, light blue, dark purple-blue
const PINK = { P: '#f6b3d0', L: '#ffe0ee', F: '#eda3c6', D: '#c9749d', G: '#ff92c2', g: '#e56ba3' };
const BLUE = { P: '#a8cdf2', L: '#dfeeff', F: '#93bde8', D: '#6a8fbd', G: '#8fc4ff', g: '#6b9ad9' };
const PURPLE = { P: '#7b6cc7', L: '#a99fe6', F: '#6a5bb5', D: '#453a85', G: '#9686f0', g: '#6f5fc9' };
const SHARED = {
  E: '#2b1b22', W: '#ffffff',
  S: '#b9c2c8', s: '#7d878e', i: '#4d5a62', A: '#58c8c0', '.': 'transparent',
};
const PAINT = { ...PINK, ...SHARED };
// [pixelSize, bobDuration, palette, speed(px/sec)]
const AXOLOTLS = [
  ['9px', '3.2s', PINK, 42],
  ['7px', '4.1s', BLUE, 55],
  ['8px', '4.8s', PURPLE, 38],
];

const swimLayer = document.querySelector('.swimmers');
const swimmerPalettes = new Map();
const critters = [];
AXOLOTLS.forEach(([px, bob, pal, speed]) => {
  const map = { ...pal, ...SHARED };
  const swimmer = el('swimmer');
  const bobber = el('bobber', { animationDuration: bob });
  const sprite = el('sprite');
  sprite.style.setProperty('--px', px);
  AXOLOTL_ART.forEach((row) => row.split('').forEach((ch) => {
    const cell = document.createElement('i');
    cell.style.background = map[ch];
    sprite.appendChild(cell);
  }));
  bobber.appendChild(sprite);
  swimmer.appendChild(bobber);
  swimLayer.appendChild(swimmer);
  swimmerPalettes.set(swimmer, map);

  const w = 24 * parseFloat(px);
  const h = AXOLOTL_ART.length * parseFloat(px);
  const x = Math.random() * 60;
  const y = Math.random() * 60;
  critters.push({
    el: swimmer, w, h, speed,
    x, y, targetX: x, targetY: y, facing: Math.random() < 0.5 ? -1 : 1,
  });
});

/* ---------- free-roaming swim: steer toward a random waypoint each
   critter picks, and push apart on overlap so no two ever occupy the
   same space ---------- */
function pickWaypoint(c, boundsW, boundsH) {
  c.targetX = Math.random() * Math.max(1, boundsW - c.w);
  c.targetY = Math.random() * Math.max(1, boundsH - c.h);
}

function resolveOverlaps(list) {
  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      const a = list[i], b = list[j];
      const overlapX = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
      const overlapY = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
      if (overlapX > 0 && overlapY > 0) {
        if (overlapX < overlapY) {
          const push = overlapX / 2 + 1;
          if (a.x < b.x) { a.x -= push; b.x += push; } else { a.x += push; b.x -= push; }
        } else {
          const push = overlapY / 2 + 1;
          if (a.y < b.y) { a.y -= push; b.y += push; } else { a.y += push; b.y -= push; }
        }
      }
    }
  }
}

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
{
  const boundsW = swimLayer.clientWidth || 600;
  const boundsH = swimLayer.clientHeight || 260;
  critters.forEach((c) => pickWaypoint(c, boundsW, boundsH));
  // settle initial placement apart before the first paint
  for (let i = 0; i < 8; i++) resolveOverlaps(critters);
  critters.forEach((c) => {
    c.x = Math.min(Math.max(c.x, 0), Math.max(0, boundsW - c.w));
    c.y = Math.min(Math.max(c.y, 0), Math.max(0, boundsH - c.h));
    c.el.style.transform = `translate(${c.x}px, ${c.y}px) scaleX(${c.facing})`;
  });
}

if (!reduceMotion) {
  let lastTime = null;
  const tick = (now) => {
    if (lastTime == null) lastTime = now;
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    const boundsW = swimLayer.clientWidth || 600;
    const boundsH = swimLayer.clientHeight || 260;

    critters.forEach((c) => {
      const dx = c.targetX - c.x;
      const dy = c.targetY - c.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 16) {
        pickWaypoint(c, boundsW, boundsH);
        return;
      }
      const vx = (dx / dist) * c.speed;
      const vy = (dy / dist) * c.speed;
      c.x += vx * dt;
      c.y += vy * dt;
      if (Math.abs(vx) > 2) c.facing = vx < 0 ? -1 : 1;
    });

    resolveOverlaps(critters);

    critters.forEach((c) => {
      c.x = Math.min(Math.max(c.x, 0), Math.max(0, boundsW - c.w));
      c.y = Math.min(Math.max(c.y, 0), Math.max(0, boundsH - c.h));
      c.el.style.transform = `translate(${c.x}px, ${c.y}px) scaleX(${c.facing})`;
    });

    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/* ---------- bucket: click to scoop / release an axolotl ---------- */
const BUCKET_EMPTY = [
  '.SSSSSSSSSS.', '.SiiiiiiiiS.', '.SiiiiiiiiS.', '.SiiiiiiiiS.', '.SiiiiiiiiS.',
  '..SiiiiiiS..', '..SiiiiiiS..', '..SiiiiiiS..', '...SssssS...', '...SSSSSS...',
];
const BUCKET_FULL = [
  '.SSSSSSSSSS.', '.SAAGAGAAAS.', '.SAGPPPPGAS.', '.SAAPEPPAAS.', '.SAAPPPPAAS.',
  '..SAAAAAAS..', '..SAAAAAAS..', '..SAAAAAAS..', '...SssssS...', '...SSSSSS...',
];

const bucket = document.querySelector('.bucket');
let caught = false;
let caughtSwimmer = null;

function paintBucket() {
  bucket.textContent = '';
  const paint = (caught && caughtSwimmer) ? swimmerPalettes.get(caughtSwimmer) : PAINT;
  (caught ? BUCKET_FULL : BUCKET_EMPTY).forEach((row) => row.split('').forEach((ch) => {
    const cell = document.createElement('i');
    cell.style.background = paint[ch];
    bucket.appendChild(cell);
  }));
  bucket.setAttribute('aria-label', caught ? 'Release the axolotl' : 'Scoop an axolotl');
}

bucket.addEventListener('click', () => {
  caught = !caught;
  if (caught) {
    // scoop up a random axolotl from the pool; it disappears while in the bucket
    const swimmers = Array.from(swimLayer.children);
    caughtSwimmer = swimmers[Math.floor(Math.random() * swimmers.length)];
    if (caughtSwimmer) caughtSwimmer.style.display = 'none';
  } else if (caughtSwimmer) {
    caughtSwimmer.style.display = '';
    caughtSwimmer = null;
  }
  paintBucket();
});
bucket.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); bucket.click(); }
});
paintBucket();
