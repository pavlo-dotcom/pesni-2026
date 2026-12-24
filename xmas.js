// Christmas scene for both pages: village, snowfall, fir garland with bulbs, glass baubles.
// Nothing here lies on top of the YouTube player: the scene and the snow are behind the content.
const XMAS = (() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const seeded = s => () => ((s = s * 16807 % 2147483647) - 1) / 2147483646; // same picture on each load
  const GLASS = ['#b5152b', '#1c6a45', '#c98d17', '#1d6596', '#b8466d'];

  // ---- Village ----
  function spruce(x, y, h, tone, snow = 0, lights = 0, r = seeded(Math.round(x + h))) {
    const tiers = 5; let out = `<path d="M${x - h * .025} ${y - h * .1}h${h * .05}v${h * .12}h${-h * .05}z" fill="#3a2a26"/>`, dots = '';
    for (let i = 0; i < tiers; i++) {
      const w = h * .27 * (1 - i / (tiers + .7)), yb = y - h * (.07 + i * .165), th = h * .27, yt = yb - th;
      out += `<path d="M${x} ${yt}Q${x - w * .35} ${yb - th * .3} ${x - w} ${yb}Q${x} ${yb + th * .22} ${x + w} ${yb}Q${x + w * .35} ${yb - th * .3} ${x} ${yt}z" fill="${tone}"/>`;
      if (snow) out += `<path d="M${x} ${yt}L${x - w * .5} ${yb - th * .33}q${w * .18} ${-th * .02} ${w * .3} ${th * .1}q${w * .13} ${-th * .2} ${w * .28} 0q${w * .16} ${-th * .12} ${w * .42} ${-th * .1}z" fill="#f5fafd" opacity="${snow}"/>`;
      for (let k = 0; k < lights; k++) dots += `<circle cx="${x + (r() - .5) * w * 1.5}" cy="${yb - th * (.02 + r() * .22)}" r="${h * .013}" fill="${['#ffd56b', '#ff7a72', '#8fe0b0', '#9fd4ff'][Math.floor(r() * 4)]}"/>`;
    }
    if (lights) { const s = h * .05, cy = y - h * 1.01; dots += `<path d="${[...Array(10)].map((_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? s * .45 : s; return (i ? 'L' : 'M') + (x + Math.cos(a) * q) + ' ' + (cy + Math.sin(a) * q) }).join('')}z" fill="#ffd56b"/>` }
    return out + dots;
  }
  function house(x, y, w, h, wall) {
    const roof = h * .72, pane = (px, py, s) => `<rect x="${px}" y="${py}" width="${s}" height="${s * 1.2}" rx="1.5" fill="#ffd98a"/><path d="M${px + s / 2} ${py}v${s * 1.2}M${px} ${py + s * .6}h${s}" stroke="${wall}" stroke-width="${s * .1}"/>`;
    return `<ellipse cx="${x + w / 2}" cy="${y + 8}" rx="${w * .75}" ry="11" fill="#ffd98a" opacity=".38"/>`
      + `<rect x="${x + w * .7}" y="${y - h - roof * .82}" width="${w * .12}" height="${roof * .6}" fill="${wall}"/><rect x="${x + w * .68}" y="${y - h - roof * .88}" width="${w * .16}" height="${h * .1}" rx="3" fill="#f5fafd"/>`
      + `<path d="M${x} ${y}V${y - h}L${x + w / 2} ${y - h - roof}L${x + w} ${y - h}V${y}z" fill="${wall}"/>`
      + `<path d="M${x - w * .1} ${y - h + h * .1}L${x + w / 2} ${y - h - roof - h * .16}L${x + w * 1.1} ${y - h + h * .1}q${-w * .05} ${h * .1} ${-w * .11} 0L${x + w / 2} ${y - h - roof + h * .14}L${x + w * .01} ${y - h + h * .1}q${-w * .06} ${h * .1} ${-w * .11} 0z" fill="#f5fafd"/>`
      + pane(x + w * .16, y - h * .74, w * .2) + pane(x + w * .62, y - h * .74, w * .2) + pane(x + w * .42, y - h - roof * .42, w * .15);
  }
  function chapel(x, y, s) {
    return `<path d="M${x} ${y}v${-s}h${s * .9}v${s}zM${x + s * .28} ${y - s}v${-s * .75}h${s * .34}v${s * .75}z" fill="#7b4640"/>`
      + `<path d="M${x - s * .08} ${y - s * .94}h${s * 1.06}l${-s * .22} ${-s * .34}h${-s * .62}zM${x + s * .22} ${y - s * 1.7}h${s * .46}l${-s * .23} ${-s * .7}z" fill="#f5fafd"/>`
      + `<path d="M${x + s * .36} ${y}v${-s * .42}a${s * .09} ${s * .09} 0 0 1 ${s * .18} 0v${s * .42}z" fill="#ffd98a"/>`;
  }
  function village() {
    const r = seeded(24); let far = '';
    for (let x = -20; x < 1640; x += 26 + r() * 34) far += spruce(x, 300 + Math.sin(x / 210) * 16 + r() * 8, 38 + r() * 46, r() < .5 ? '#2c5068' : '#34607a');
    return `<svg class="village" viewBox="0 0 1600 520" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path d="M0 250Q180 170 380 226T760 210T1130 196T1600 236V520H0z" fill="#4a6a83"/>
      ${far}
      <path d="M0 318Q240 270 520 306T1040 300T1600 292V520H0z" fill="#a9c3d5"/>
      ${chapel(560, 318, 46)}${spruce(532, 324, 70, '#2f5a5c', .8)}${spruce(632, 324, 84, '#2a5254', .8)}${spruce(790, 330, 58, '#34606a', .8)}${spruce(1000, 322, 74, '#2f5a5c', .8)}${spruce(1036, 324, 54, '#34606a', .8)}
      <path d="M0 372Q330 318 640 372T1180 366T1600 344V520H0z" fill="#cfe0ec"/>
      ${house(196, 376, 116, 62, '#7b3f3c')}${house(352, 374, 88, 48, '#3f6272')}${house(1120, 376, 96, 52, '#7a5a3c')}${house(1266, 374, 128, 66, '#7b3f3c')}
      ${spruce(330, 392, 120, '#1f4f48', .92)}${spruce(480, 384, 92, '#27595a', .92)}${spruce(1090, 390, 110, '#1f4f48', .92)}
      <path d="M0 420Q260 372 620 424T1240 414T1600 396V520H0z" fill="#e4eef6"/>
      ${spruce(150, 448, 236, '#1b4a40', .95)}${spruce(40, 470, 330, '#163f37', .95)}${spruce(1438, 440, 250, '#1b5142', .55, 6)}${spruce(1560, 474, 340, '#163f37', .95)}
      <path d="M0 470Q420 424 860 476T1600 462V520H0z" fill="#f5fafd"/></svg>`;
  }

  // ---- Snowfall ----
  function snowfall(canvas) {
    const c = canvas.getContext('2d'); let w, h, flakes = [];
    const size = () => {
      const d = Math.min(devicePixelRatio || 1, 2); w = innerWidth; h = innerHeight;
      canvas.width = w * d; canvas.height = h * d; c.setTransform(d, 0, 0, d, 0, 0);
      flakes = [...Array(Math.min(140, Math.round(w * h / 9000)))].map(() => ({x: Math.random() * w, y: Math.random() * h, r: .8 + Math.random() ** 2 * 3.4, p: Math.random() * 6.3}));
      paint(0);
    };
    const paint = dt => {
      c.clearRect(0, 0, w, h); c.fillStyle = '#f5fafd';
      for (const f of flakes) {
        f.p += dt * .7; f.y += dt * (12 + f.r * 13); f.x += Math.sin(f.p) * dt * 9;
        if (f.y > h + 5) { f.y = -5; f.x = Math.random() * w }
        c.globalAlpha = .35 + f.r / 7; c.beginPath(); c.arc(f.x, f.y, f.r, 0, 6.3); c.fill();
      }
    };
    addEventListener('resize', size); size();
    if (calm) return;
    let last = 0;
    const loop = t => { if (t - last > 30) { paint(Math.min(.1, (t - last) / 1000)); last = t } requestAnimationFrame(loop) };
    requestAnimationFrame(loop);
  }

  // ---- Garland: fir branches with one bulb for each song ----
  const nails = w => Math.max(2, Math.round(w / 250));
  const sag = (p, w) => 16 + (w < 600 ? 13 : 24) * Math.abs(Math.sin(Math.PI * nails(w) * p));
  function fir(el) {
    const canvas = el.querySelector('canvas'), w = el.clientWidth, h = el.clientHeight, d = Math.min(devicePixelRatio || 1, 2), c = canvas.getContext('2d'), r = seeded(2026);
    canvas.width = w * d; canvas.height = h * d; c.scale(d, d); c.lineCap = 'round';
    const k = w < 600 ? .7 : 1;
    ['#0a2c21', '#124733', '#1c6347', '#2f8560'].forEach((tone, i) => {
      c.strokeStyle = tone; c.lineWidth = 2.1 * k; c.beginPath();
      for (let x = -12; x < w + 12; x += 1.5) {
        const y = sag(x / w, w) - i * 1.4 + (r() - .5) * 7 * k, a = (r() - .5) * 2.6 + (r() < .5 ? 0 : Math.PI), len = (17 - i * 2.6) * (.55 + r() * .6) * k;
        c.moveTo(x, y); c.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len * .85);
      }
      c.stroke();
    });
    c.fillStyle = '#f5fafd';
    for (let x = 0; x < w; x += 3 + r() * 9) { c.globalAlpha = .5 + r() * .5; c.beginPath(); c.arc(x, sag(x / w, w) - (7 + r() * 5) * k, (.8 + r() * 1.9) * k, 0, 6.3); c.fill() }
  }
  // marks: '' = not played, 'past' = played, 'now' = current, 'right' and 'wrong' = answers
  function garland(el, marks) {
    const fit = Math.max(25, Math.floor(innerWidth / 9)); // a long list: show only the part with the current song
    if (marks.length > fit) { const from = Math.floor(Math.max(0, marks.indexOf('now')) / fit) * fit; marks = marks.slice(from, from + fit) }
    if (!el.firstChild) {
      el.append(document.createElement('canvas'));
      new ResizeObserver(() => { fir(el); place(el) }).observe(el);
    }
    const bulbs = [...el.querySelectorAll('i')];
    while (bulbs.length > marks.length) bulbs.pop().remove();
    while (bulbs.length < marks.length) { const b = document.createElement('i'); b.style.setProperty('--c', ['#ff5a5f', '#ffd56b', '#5fd08c', '#6bbcf5', '#ff9ab8'][bulbs.length % 5]); el.append(b); bulbs.push(b) }
    bulbs.forEach((b, i) => b.className = marks[i]);
    place(el);
  }
  function place(el) {
    const bulbs = el.querySelectorAll('i'), w = el.clientWidth, n = bulbs.length;
    el.style.setProperty('--b', Math.max(6, Math.min(17, w / n * .5)) + 'px');
    bulbs.forEach((b, i) => { const p = (i + .5) / n; b.style.left = p * 100 + '%'; b.style.top = sag(p, w) + (w < 600 ? 5 : 8) + 'px' });
  }

  // ---- Baubles that hang from the garland ----
  const DROPS = [4, 10, 6, 12, 5, 9];
  function baubles(el, items, turn = 0) {
    const key = items.join(' ') + turn;
    if (el.dataset.key === key) return; // do not start the swing again
    el.dataset.key = key; el.style.setProperty('--n', items.length);
    el.replaceChildren(...items.map((text, i) => {
      const ball = document.createElement('span'), glass = document.createElement('b'), sign = document.createElement('span');
      ball.className = 'ball'; ball.style.cssText = `--c:${GLASS[(i + turn) % GLASS.length]};--k:${DROPS[(i + turn) % 2 ? DROPS.length - 1 - i : i] ?? 6};--i:${i}`;
      sign.textContent = text; glass.append(sign);
      ball.append(document.createElement('i'), document.createElement('u'), glass);
      return ball;
    }));
    hang(el);
    if (!el.dataset.watched) { el.dataset.watched = 1; new ResizeObserver(() => hang(el)).observe(el) }
  }
  function hang(el) { // each thread starts inside the fir branch above it
    const w = innerWidth;
    for (const ball of el.children) { const x = ball.offsetLeft + ball.offsetWidth / 2; ball.style.marginTop = sag(x / w, w) + 'px' }
  }

  const scene = document.createElement('div');
  scene.className = 'scene'; scene.setAttribute('aria-hidden', 'true');
  scene.innerHTML = village() + '<canvas></canvas>';
  document.body.prepend(scene);
  snowfall(scene.querySelector('canvas'));
  return {garland, baubles};
})();
