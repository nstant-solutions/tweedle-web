(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const base = document.currentScript ? new URL('.', document.currentScript.src).href : 'assets/';

  /* ---------- Loader: Dee hops until the page has loaded, then flies off ---------- */
  const loader = $('#loader');
  if (loader) {
    let gone = false;
    const lift = () => {
      if (gone) return;
      gone = true;
      const wait = Math.max(0, 900 - performance.now()); // don't flash on fast loads
      setTimeout(() => {
        loader.classList.add('done');
        document.body.classList.remove('is-loading');
        setTimeout(() => loader.remove(), 1200);
      }, reduce ? 0 : wait);
    };
    if (document.readyState === 'complete') lift(); else addEventListener('load', lift, { once: true });
    setTimeout(lift, 3500); // never hold the page longer than this
  }

  /* ---------- FAQ: smooth open and close, one at a time ---------- */
  const faqs = [...document.querySelectorAll('.faq details')];
  const toggle = (d, open) => {
    const body = d.querySelector('p');
    d._anim?.cancel();
    if (open === d.classList.contains('is-open')) return;
    d.classList.toggle('is-open', open);
    if (reduce) { d.open = open; return; }
    if (open) {
      d.open = true;
      const h = body.scrollHeight;
      d._anim = body.animate(
        [{ height: '0px', paddingBottom: '0px', opacity: 0, transform: 'translateY(-8px)' },
         { height: `${h}px`, paddingBottom: '22px', opacity: 1, transform: 'none' }],
        { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' });
    } else {
      const h = body.offsetHeight;
      const anim = d._anim = body.animate(
        [{ height: `${h}px`, paddingBottom: '22px', opacity: 1 },
         { height: '0px', paddingBottom: '0px', opacity: 0 }],
        { duration: 320, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' });
      // Hold the collapsed frame until the details element is closed, then drop the animation.
      anim.onfinish = () => { d.open = false; anim.cancel(); };
    }
  };
  faqs.forEach(d => d.querySelector('summary').addEventListener('click', e => {
    e.preventDefault();
    const open = !d.classList.contains('is-open');
    if (open) faqs.forEach(o => o !== d && toggle(o, false));
    toggle(d, open);
  }));

  /* ---------- Smart store link: the header CTA goes straight to the right store on phones ---------- */
  const ua = navigator.userAgent;
  const os = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) ? 'ios' : /Android/.test(ua) ? 'android' : null;
  if (os) {
    const url = { ios: 'https://apps.apple.com/app/id6841468401', android: 'https://play.google.com/store/apps/details?id=com.nstant.tweedle' }[os];
    if (url) document.querySelectorAll('[data-store-auto]').forEach(a => { a.href = url; });
  }

  /* ---------- Header turns solid after the hero ---------- */
  const nav = $('#nav');
  if (nav) {
    const solid = () => nav.classList.toggle('solid', scrollY > 40 || !document.querySelector('.hero'));
    solid();
    addEventListener('scroll', solid, { passive: true });
  }

  /* ---------- Reveal on scroll ---------- */
  const io = 'IntersectionObserver' in window && new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px', threshold: .08 });
  document.querySelectorAll('.reveal').forEach(el => io ? io.observe(el) : el.classList.add('in'));

  /* ---------- Hero phone follows the pointer a little ---------- */
  const stage = $('#stage'), phone = $('#hero-phone');
  if (stage && phone && !reduce && matchMedia('(pointer: fine)').matches) {
    let raf = 0;
    addEventListener('pointermove', e => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
        phone.style.setProperty('--ry', `${-8 + x * 14}deg`);
        phone.style.setProperty('--rx', `${4 - y * 10}deg`);
        stage.querySelectorAll('.peek').forEach((p, i) => {
          const k = (i + 1) * 6;
          p.style.translate = `${x * k}px ${y * k}px`;
        });
      });
    }, { passive: true });
  }

  /* ---------- Sound ---------- */
  let soundOn = true;
  const cache = {};
  const play = (name, vol = 1) => {
    if (!soundOn) return;
    try {
      const a = (cache[name] ||= new Audio(`${base}audio/${name}.m4a`)).cloneNode();
      a.volume = vol;
      a.play().catch(() => {});
    } catch (_) { /* audio is a nicety */ }
  };
  const soundBtn = $('#sound');
  soundBtn?.addEventListener('click', () => {
    soundOn = !soundOn;
    soundBtn.setAttribute('aria-pressed', String(soundOn));
  });

  /* ---------- Bird data ---------- */
  const BIRDS = [
    ['robin', 'American robin', 'Common', 'cheerily, cheer-up!'], ['cardinal', 'Northern cardinal', 'Common', 'birdy-birdy-birdy!'],
    ['bluejay', 'Blue jay', 'Common', 'jay! jay!'], ['bluebird', 'Eastern bluebird', 'Uncommon', 'tur-a-lee!'],
    ['oriole', 'Baltimore oriole', 'Uncommon', 'hew-li, hew-li!'], ['waxwing', 'Cedar waxwing', 'Uncommon', 'sreee!'],
    ['tanager', 'Scarlet tanager', 'Rare', 'chick-burr!'], ['bunting', 'Painted bunting', 'Legendary', 'pew-eata!'],
    ['downy', 'Downy woodpecker', 'Common', 'pik!'], ['flicker', 'Northern flicker', 'Common', 'wick-wick-wick!'],
    ['redbellied', 'Red-bellied woodpecker', 'Common', 'kwirr!'], ['sapsucker', 'Yellow-bellied sapsucker', 'Uncommon', 'neeah!'],
    ['redheaded', 'Red-headed woodpecker', 'Uncommon', 'tchur!'], ['acorn', 'Acorn woodpecker', 'Uncommon', 'waka-waka!'],
    ['pileated', 'Pileated woodpecker', 'Rare', 'wuk-wuk-wuk!'], ['ivorybill', 'Ivory-billed woodpecker', 'Legendary', 'kent! kent!'],
    ['belted', 'Belted kingfisher', 'Common', 'k-k-k-k-k!'], ['ringed', 'Ringed kingfisher', 'Common', 'klek!'],
    ['green', 'Green kingfisher', 'Common', 'tick-tick!'], ['common', 'Common kingfisher', 'Uncommon', 'tseee!'],
    ['pied', 'Pied kingfisher', 'Uncommon', 'kwik-kwik!'], ['whitethroated', 'White-throated kingfisher', 'Uncommon', 'kilililili!'],
    ['kookaburra', 'Laughing kookaburra', 'Rare', 'kook-kook-ka-ka-ka!'], ['dwarf', 'Oriental dwarf kingfisher', 'Legendary', 'tsriet!'],
  ];

  /* ---------- Bird parade ---------- */
  const lanes = $('#lanes');
  if (lanes) {
    const half = [BIRDS.filter((_, i) => i % 2 === 0), BIRDS.filter((_, i) => i % 2 === 1)];
    half.forEach((set, li) => {
      const lane = document.createElement('div');
      lane.className = 'lane' + (li ? ' rev' : '');
      lane.style.setProperty('--d', li ? '80s' : '70s');
      [...set, ...set].forEach(([id, name, rarity, call], i) => {
        const dupe = i >= set.length;
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'bird-card';
        if (dupe) { b.setAttribute('aria-hidden', 'true'); b.tabIndex = -1; }
        b.setAttribute('aria-label', `${name}, ${rarity}. Play its call.`);
        b.innerHTML = `<span class="bubble">${call}</span><span class="disc"><img src="${base}birds/${id}.svg" alt="" width="92" height="92" loading="lazy"></span><b>${name}</b><small data-r="${rarity}">${rarity}</small>`;
        b.addEventListener('click', () => {
          b.classList.remove('sing'); void b.offsetWidth; b.classList.add('sing');
          play(id, .8);
          clearTimeout(b._t); b._t = setTimeout(() => b.classList.remove('sing'), 2200);
        });
        lane.appendChild(b);
      });
      lanes.appendChild(lane);
    });
  }

  /* ---------- Playable demo: one bird on a 37-tile meadow ---------- */
  const board = $('#board');
  if (!board) return;
  const RING = ['', 'var(--r1)', 'var(--r2)', 'var(--r3)', 'var(--r4)', 'var(--r5)', 'var(--r5)'];
  const HEX = 'M83.77 21.50 Q89.84 25.00 89.84 32.00L89.84 64.00 Q89.84 71.00 83.77 74.50L56.06 90.50 Q50.00 94.00 43.94 90.50L16.23 74.50 Q10.16 71.00 10.16 64.00L10.16 32.00 Q10.16 25.00 16.23 21.50L43.94 5.50 Q50.00 2.00 56.06 5.50Z';
  const SONGBIRDS = BIRDS.slice(0, 7);
  const dist = (a, b) => (Math.abs(a.q - b.q) + Math.abs(a.r - b.r) + Math.abs(a.q + a.r - b.q - b.r)) / 2;
  const deeImg = $('#dee img'), deeText = $('#dee-text'), dee = $('#dee');
  const listensEl = $('#listens'), result = $('#result'), steps = document.querySelectorAll('#steps li');
  let tiles = [], bird = null, listens = 0, done = false, species = null;

  const say = (text, mood = 'idle') => {
    deeText.textContent = text;
    deeImg.src = `${base}img/${mood}.svg`;
    dee.classList.remove('talk'); void dee.offsetWidth; dee.classList.add('talk');
  };
  const step = n => steps.forEach((li, i) => li.classList.toggle('on', i === n));

  function build() {
    board.innerHTML = '';
    tiles = []; listens = 0; done = false;
    listensEl.textContent = '0';
    result.classList.remove('show'); result.setAttribute('aria-hidden', 'true');
    step(0);
    const deco = new Map();
    // A brook and two trees, placed a little differently each time.
    const flip = Math.random() < .5 ? 1 : -1;
    [[3 * flip, -3 * flip], [2 * flip, -2 * flip], [3 * flip, -2 * flip], [2 * flip, -3 * flip]].forEach(([q, r]) => deco.set(`${q},${r}`, 'water'));
    deco.set(`${-2 * flip},${0}`, 'tree'); deco.set(`${-1 * flip},${3 * flip}`, 'tree');
    let i = 0;
    for (let r = -3; r <= 3; r++) for (let q = -3; q <= 3; q++) {
      if (Math.abs(q + r) > 3) continue;
      const kind = deco.get(`${q},${r}`) || 'tall_grass';
      const x = 82 * (q + r / 2), y = 71 * r;
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'tile';
      el.style.left = `${(x + 246) / 592 * 100}%`;
      el.style.top = `${(y + 213) / 530 * 100}%`;
      el.style.setProperty('--img', `url("${base}tiles/${kind}.svg")`);
      el.style.setProperty('--in', reduce ? '0s' : `${(i++ % 7) * .03 + (r + 3) * .05}s`);
      el.setAttribute('aria-label', `Tile ${q}, ${r}: ${kind === 'tall_grass' ? 'tall grass' : kind}. Listen here.`);
      const t = { q, r, el, kind, rings: 0, heard: false };
      el.addEventListener('click', () => tap(t));
      tiles.push(t);
      board.appendChild(el);
    }
    const grass = tiles.filter(t => t.kind === 'tall_grass' && dist(t, { q: 0, r: 0 }) >= 2);
    bird = grass[Math.floor(Math.random() * grass.length)];
    species = SONGBIRDS[Math.floor(Math.random() * SONGBIRDS.length)];
    say('A bird is hiding in the grass. Tap any tile to listen.');
  }

  function tap(t) {
    if (done || t.heard) return;
    if (t === bird) return catchBird(t);
    listens++;
    listensEl.textContent = String(listens);
    t.heard = true;
    t.el.querySelectorAll('.ring').forEach(r => r.remove());
    const d = dist(t, bird);
    t.el.style.setProperty('--img', `url("${base}tiles/listened_${Math.min(d, 6)}.svg")`);
    t.el.classList.remove('pop'); void t.el.offsetWidth; t.el.classList.add('pop');
    t.el.setAttribute('aria-label', `Listened: the bird is ${d} step${d > 1 ? 's' : ''} away.`);
    play(`rustle_${1 + (listens % 2)}`, .6);
    // Draw this listen's ring: every tile exactly d steps away.
    board.querySelectorAll('.ring.latest').forEach(r => r.classList.remove('latest'));
    tiles.forEach(o => {
      if (o === t || o.heard || dist(o, t) !== d) return;
      const k = 1 - .13 * o.rings++;
      o.el.insertAdjacentHTML('beforeend', `<svg class="ring latest" viewBox="0 0 100 104" aria-hidden="true" style="--rc:${RING[Math.min(d, 6)]};--k:${k};--rd:${(Math.random() * .15).toFixed(2)}s"><path d="${HEX}"/></svg>`);
    });
    step(listens >= 2 ? 2 : 1);
    const lines = d === 1
      ? ['So close! The bird is right next to this tile.', 'One step away. It’s on a neighbouring tile.']
      : [`The nearest bird is ${d} steps away.`, `${d} steps. It sits somewhere on that ring.`];
    say(listens === 1 ? `${lines[0]} Every tile on the ring is ${d} away.` : listens === 2 ? `${lines[1]} Look where the rings meet.` : lines[listens % 2], d === 1 ? 'call' : 'idle');
  }

  function catchBird(t) {
    done = true;
    t.el.style.setProperty('--img', `url("${base}tiles/cleared.svg")`);
    t.el.insertAdjacentHTML('beforeend', `<img class="bird" src="${base}birds/${species[0]}.svg" alt="">`);
    tiles.forEach(o => { o.el.disabled = true; });
    board.querySelectorAll('.ring').forEach(r => r.classList.remove('latest'));
    say(`Found one! A ${species[1].toLowerCase()}.`, 'happy');
    play(species[0], .85);
    burst();
    const stars = listens <= 3 ? 3 : listens <= 5 ? 2 : 1;
    setTimeout(() => {
      $('#found-bird').src = `${base}birds/${species[0]}.svg`;
      $('#result-title').textContent = stars === 3 ? 'Beautifully done!' : stars === 2 ? 'Found it!' : 'Got there!';
      $('#result-text').textContent = `You found the ${species[1]} in ${listens} listen${listens === 1 ? '' : 's'}${listens <= 3 ? ', on par' : ''}.`;
      result.classList.add('show');
      result.setAttribute('aria-hidden', 'false');
      document.querySelectorAll('#stars img').forEach((s, i) => {
        s.classList.remove('on');
        setTimeout(() => { if (i < stars) { s.classList.add('on'); play('star', .5); } }, 350 + i * 320);
      });
      $('#again').focus({ preventScroll: true });
    }, reduce ? 200 : 1300);
  }

  function burst() {
    if (reduce) return;
    const box = $('#confetti');
    const colors = ['#D9483B', '#E8862E', '#F2B632', '#5E9A6B', '#4A90B8', '#86B37A'];
    for (let i = 0; i < 46; i++) {
      const c = document.createElement('i');
      const a = Math.random() * Math.PI * 2, v = 120 + Math.random() * 260;
      c.style.cssText = `left:50%;top:45%;--c:${colors[i % colors.length]};--x:${Math.cos(a) * v}px;--y:${Math.sin(a) * v + 160}px;--rot:${Math.random() * 720 - 360}deg;--t:${1.1 + Math.random() * .9}s`;
      box.appendChild(c);
      setTimeout(() => c.remove(), 2200);
    }
  }

  $('#again')?.addEventListener('click', build);
  build();
})();
