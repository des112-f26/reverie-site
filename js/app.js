/* Reverie — memory constellation (vanilla JS, no dependencies) */
(function () {
  'use strict';

  /* ---------------- data ---------------- */
  var EMO = {
    joy:       { label: 'joy',       dot: '#FFC24A', tint: 'rgba(255,190,70,.75)',  glow: 'rgba(255,190,70,.55)',  soft: 'rgba(255,190,70,.2)' },
    nostalgia: { label: 'nostalgia', dot: '#F287A3', tint: 'rgba(240,130,160,.72)', glow: 'rgba(240,130,160,.5)',  soft: 'rgba(240,130,160,.18)' },
    calm:      { label: 'calm',      dot: '#5CCFC2', tint: 'rgba(90,200,190,.7)',   glow: 'rgba(90,200,190,.45)',  soft: 'rgba(90,200,190,.16)' },
    awe:       { label: 'awe',       dot: '#A58CFF', tint: 'rgba(160,130,255,.75)', glow: 'rgba(160,130,255,.5)',  soft: 'rgba(160,130,255,.18)' },
    grief:     { label: 'grief',     dot: '#7FA2DC', tint: 'rgba(100,140,210,.75)', glow: 'rgba(100,140,210,.45)', soft: 'rgba(100,140,210,.16)' }
  };

  // cluster centres in % of the screen, for wide and for tall screens
  var GROUPS = [
    { id: 'home',     label: 'home',          emo: 'nostalgia', wide: [30, 37], tall: [30, 31] },
    { id: 'firsts',   label: 'firsts',        emo: 'joy',       wide: [50, 32], tall: [70, 28] },
    { id: 'far',      label: 'far away',      emo: 'awe',       wide: [70, 37], tall: [32, 51] },
    { id: 'letting',  label: 'letting go',    emo: 'grief',     wide: [40, 64], tall: [68, 54] },
    { id: 'ordinary', label: 'ordinary days', emo: 'calm',      wide: [60, 64], tall: [32, 72] },
    { id: 'found',    label: 'highlights',    emo: 'joy',       wide: [80, 62], tall: [68, 76] }
  ];

  // scene: [sky top, sky low, ground top, ground low, [lightX, lightY, colour], [[x, y, w, h, colour], ...]]
  var MEMORIES = [
    { id: 'm1', g: 'home', dx: 0, dy: 0, s: 110, emo: 'nostalgia', title: "Grandma's kitchen", when: 'winters, 1996–2001', yr: [1996, 2001], tags: ['grandma', 'kitchen', 'baking', 'eggs', 'radio', 'flour'], note: 'Flour on the counter and the radio always a little too loud. She let me crack every egg.', media: ['photo', 'voice note'], links: ['m3', 'm12'], sc: ['#F6C98A', '#E9A15F', '#8A4F2E', '#5A3020', [70, 30, 'rgba(255,240,200,.95)'], [[40, 62, 14, 26, 'rgba(60,30,20,.75)'], [58, 66, 9, 18, 'rgba(70,35,25,.7)']]] },
    { id: 'm2', g: 'home', dx: -8, dy: 13, s: 64, emo: 'calm', title: 'The tree house', when: 'summer 1997', yr: [1997, 1997], tags: ['tree house', 'backyard', 'rain', 'comics', 'flashlight'], note: 'Rainy afternoons with comics and a flashlight.', media: ['photo'], links: ['m1'], sc: ['#9CC9B5', '#5E9C86', '#3F5E3A', '#2A3F28', [30, 25, 'rgba(255,250,220,.85)'], [[62, 48, 22, 16, 'rgba(70,45,30,.8)']]] },
    { id: 'm12', g: 'home', dx: 8, dy: -12, s: 80, emo: 'nostalgia', title: 'Baking with my niece', when: 'March 2025', yr: [2025, 2025], tags: ['niece', 'baking', 'kitchen', 'eggs', 'family'], note: 'She cracked every egg. I heard my grandmother laughing.', media: ['photo', 'video'], links: ['m1', 'm10'], sc: ['#F7D9B0', '#EBB487', '#B07A55', '#7A5038', [25, 30, 'rgba(255,245,215,.95)'], [[45, 64, 13, 26, 'rgba(80,45,30,.7)'], [62, 70, 8, 16, 'rgba(80,45,30,.7)']]] },
    { id: 'm7', g: 'firsts', dx: 0, dy: 0, s: 110, emo: 'joy', title: 'First apartment keys', when: 'September 2012', yr: [2012, 2012], tags: ['keys', 'apartment', 'window', 'takeout', 'city'], note: 'A tiny place with a crooked window, but it was mine.', media: ['photo', 'video', 'voice note'], links: ['m4', 'm9'], sc: ['#F3D7A6', '#E7B77C', '#6C5A86', '#463A5E', [62, 35, 'rgba(255,230,160,1)'], [[48, 56, 9, 9, 'rgba(255,215,120,.95)']]] },
    { id: 'm3', g: 'firsts', dx: -8, dy: -12, s: 72, emo: 'joy', title: 'Learning to ride', when: 'spring 1995', yr: [1995, 1995], tags: ['bike', 'dad', 'park'], note: 'The moment I realized nobody was holding the seat anymore.', media: ['video'], links: ['m11'], sc: ['#A9D3F2', '#DDEEF8', '#7FB069', '#4E7F45', [75, 20, 'rgba(255,240,170,.95)'], [[48, 62, 10, 18, 'rgba(40,40,60,.7)']]] },
    { id: 'm4', g: 'firsts', dx: 9, dy: 10, s: 88, emo: 'awe', title: 'Leaving for college', when: 'August 2008', yr: [2008, 2008], tags: ['car', 'hometown', 'mom', 'road'], note: 'Watching my hometown shrink in the side mirror. Terrified and thrilled in equal parts.', media: ['photo', 'video'], links: ['m5', 'm7'], sc: ['#F2A07B', '#B97AB8', '#3D3655', '#26223A', [50, 52, 'rgba(255,200,140,.9)'], [[30, 70, 26, 10, 'rgba(20,18,30,.85)']]] },
    { id: 'm5', g: 'firsts', dx: -9, dy: 11, s: 58, emo: 'grief', title: 'First night alone', when: 'August 2008', yr: [2008, 2008], tags: ['dorm', 'phone call', 'mom'], note: 'An empty dorm room and a phone call home I tried to keep short.', media: ['voice note'], links: ['m4', 'm1'], sc: ['#3A4A6B', '#2A3550', '#1E2438', '#141826', [72, 30, 'rgba(200,215,255,.7)'], [[40, 66, 10, 20, 'rgba(10,12,20,.8)']]] },
    { id: 'm11', g: 'far', dx: 0, dy: 0, s: 104, emo: 'awe', title: 'Solo trip north', when: 'February 2022', yr: [2022, 2022], tags: ['northern lights', 'snow', 'dock', 'travel'], note: 'Northern lights from a frozen dock. I cried and laughed at the same time.', media: ['video', 'photo'], links: ['m6', 'm3'], sc: ['#1C3550', '#2E7D74', '#122030', '#0B1520', [50, 25, 'rgba(140,255,200,.75)'], [[50, 72, 6, 12, 'rgba(5,10,15,.9)']]] },
    { id: 'm6', g: 'far', dx: 8, dy: -12, s: 60, emo: 'joy', title: 'Rooftop meteor shower', when: 'November 2009', yr: [2009, 2009], tags: ['roof', 'meteor shower', 'friends', 'night sky'], note: 'Sneaking onto the dorm roof to watch the sky fall.', media: ['photo'], links: ['m11'], sc: ['#1A1838', '#36306A', '#151325', '#0D0C18', [70, 22, 'rgba(255,255,255,.9)'], [[30, 70, 18, 8, 'rgba(5,5,10,.9)']]] },
    { id: 'm14', g: 'far', dx: -8, dy: 12, s: 80, emo: 'awe', title: 'Driving to the coast', when: 'July 2019', yr: [2019, 2019], tags: ['car', 'ocean', 'sunset', 'road trip'], note: 'Windows down, no plan, the sun sinking into the water.', media: ['video'], links: ['m11', 'm4'], sc: ['#F7B58E', '#7FA8C9', '#3E6E8E', '#284B63', [60, 48, 'rgba(255,210,150,.95)'], [[25, 72, 20, 9, 'rgba(20,20,30,.8)']]] },
    { id: 'm10', g: 'letting', dx: 0, dy: 0, s: 104, emo: 'grief', title: 'Saying goodbye to Dad', when: 'October 2020', yr: [2020, 2020], tags: ['dad', 'hospital', 'song', 'window'], note: 'The hospital window, his hand, the song he hummed. I come back here to remember his voice.', media: ['voice note', 'photo'], links: ['m12', 'm1'], sc: ['#C9CDD6', '#9EA6B4', '#6E7684', '#4D5461', [75, 30, 'rgba(255,255,245,.85)'], [[45, 60, 22, 10, 'rgba(50,55,65,.6)']]] },
    { id: 'm8', g: 'letting', dx: 9, dy: 10, s: 70, emo: 'grief', title: "The job I didn't get", when: 'May 2014', yr: [2014, 2014], tags: ['interview', 'city', 'rain'], note: 'It felt like the end of everything. It was the start of something else.', media: ['note'], links: ['m11', 'm7'], sc: ['#AEB6C4', '#8792A6', '#4D5568', '#343A49', [30, 30, 'rgba(230,235,255,.6)'], [[55, 64, 9, 22, 'rgba(30,34,45,.75)']]] },
    { id: 'm9', g: 'ordinary', dx: 0, dy: 0, s: 86, emo: 'calm', title: 'Sunday markets', when: 'Sundays, 2013–2016', yr: [2013, 2016], tags: ['peaches', 'coffee', 'market'], note: 'Peaches, coffee, and nowhere to be.', media: ['photo'], links: ['m13'], sc: ['#BFE3DA', '#F2E2B8', '#E28E5A', '#B56A3E', [35, 30, 'rgba(255,250,225,.9)'], [[30, 68, 8, 14, 'rgba(200,80,60,.8)'], [55, 70, 9, 12, 'rgba(240,170,60,.85)'], [72, 66, 7, 13, 'rgba(110,150,80,.8)']]] },
    { id: 'm13', g: 'ordinary', dx: -8, dy: -12, s: 66, emo: 'calm', title: "This morning's light", when: 'November 2026', yr: [2026, 2026], tags: ['window', 'sunlight', 'home'], note: 'Nothing happened. That was the point.', media: ['photo'], links: ['m9'], sc: ['#F8EBD3', '#F1D3B0', '#D8B996', '#BE9A78', [65, 35, 'rgba(255,252,235,1)'], [[40, 70, 30, 8, 'rgba(150,120,95,.5)']]] },
    { id: 'm15', g: 'ordinary', dx: 8, dy: 11, s: 58, emo: 'calm', title: 'The late bus home', when: 'winter 2015', yr: [2015, 2015], tags: ['bus', 'streetlights', 'night', 'city'], note: 'Fogged windows, streetlights sliding past, my head against the glass.', media: ['voice note'], links: ['m9', 'm5'], sc: ['#2C2E4A', '#4A4470', '#1F2033', '#151624', [60, 40, 'rgba(255,200,120,.8)'], [[40, 60, 30, 14, 'rgba(255,190,110,.35)']]] }
  ];

  // what a connected photo library would surface
  var HIGHLIGHTS = [
    { id: 'h1', emo: 'joy', title: 'The day with the most photos', sub: 'lots of pictures, all on one day', tags: ['party', 'friends', 'birthday', 'lights'], note: 'Found in your album: a day you kept reaching for the camera.', sc: ['#3B2A55', '#7A4A8C', '#2A1E3C', '#1A1226', [50, 30, 'rgba(255,200,120,.9)'], [[30, 60, 8, 14, 'rgba(255,120,160,.7)'], [50, 62, 8, 14, 'rgba(255,210,90,.7)'], [70, 60, 8, 14, 'rgba(120,200,255,.7)']]] },
    { id: 'h2', emo: 'calm', title: 'A place you keep returning to', sub: 'the same spot, across many years', tags: ['beach', 'ocean', 'sand'], note: 'Found in your album: somewhere you come back to again and again.', sc: ['#BFE6F2', '#F5D9B5', '#3E8FB0', '#2B6A86', [70, 28, 'rgba(255,250,220,.95)'], [[35, 70, 30, 6, 'rgba(240,220,180,.6)']]] },
    { id: 'h3', emo: 'nostalgia', title: 'Someone who shows up often', sub: 'a face that appears again and again', tags: ['friend', 'portrait', 'people'], note: 'Found in your album: a person who is in so many of your moments.', sc: ['#E8C7B8', '#D49E8A', '#8F6A6A', '#5E4545', [50, 35, 'rgba(255,240,225,.9)'], [[50, 58, 22, 34, 'rgba(70,45,45,.75)']]] }
  ];

  var SLOTS = [[0, 0, 100], [9, -11, 72], [-9, 11, 72], [-9, -11, 64], [9, 11, 64], [0, -15, 56], [0, 15, 56]];
  var MOTES = [[6, 12], [11, 52], [24, 18], [37, 48], [41, 86], [55, 12], [57, 52], [72, 16], [88, 10], [95, 48], [90, 86], [83, 58], [14, 88], [3, 70], [50, 92], [69, 46], [33, 8], [22, 46], [47, 58], [76, 88], [97, 22], [60, 60], [8, 32], [86, 70]];
  var SUGGEST = ['2008', '90s', 'summer', 'grandma', 'car', 'snow', 'city', 'mom'];
  var ZOOM = 2;
  var EASE = '1.1s cubic-bezier(.2,.7,.2,1)';
  var SOFT = 'cubic-bezier(.15,.8,.25,1)';
  var WARP = 16;

  /* ---------------- state ---------------- */
  var state = {
    group: null, sel: null, burst: false,
    pan: { x: 0, y: 0 }, savedPan: null, gpos: {},
    dragging: false, sheet: false, conn: {}, picks: {}, extras: [],
    q: '', sfocus: false, emoF: []
  };
  var drag = null, justDragged = false, frame = 0;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- dom ---------------- */
  function $(id) { return document.getElementById(id); }
  var app = $('app'), world = $('world'), groupsEl = $('groups'), marblesEl = $('marbles');
  var qInput = $('q'), qClear = $('qClear'), drop = $('drop');
  var sheetEl = $('sheet'), detailEl = $('detail'), burstEl = $('burst');
  var els = { marbles: {}, groups: {} };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function make(tag, cls, parent) { var n = document.createElement(tag); if (cls) n.className = cls; if (parent) parent.appendChild(n); return n; }
  function setState(patch) { for (var k in patch) state[k] = patch[k]; schedule(); }
  function schedule() { if (!frame) frame = requestAnimationFrame(function () { frame = 0; draw(); }); }

  /* ---------------- helpers ---------------- */
  function allMemories() {
    var list = MEMORIES.slice();
    state.extras.forEach(function (x, i) {
      var sl = SLOTS[i % SLOTS.length];
      list.push(Object.assign({ g: 'found', dx: sl[0], dy: sl[1], s: sl[2] }, x));
    });
    return list;
  }
  function activeGroups() { return GROUPS.filter(function (g) { return g.id !== 'found' || state.extras.length; }); }
  function groupById(id) { for (var i = 0; i < GROUPS.length; i++) if (GROUPS[i].id === id) return GROUPS[i]; return null; }
  function layout() {
    var w = app.clientWidth || window.innerWidth, h = app.clientHeight || window.innerHeight;
    var tall = w / h < 0.85;
    return {
      w: w, h: h, tall: tall,
      unit: tall ? 7.5 : 9,
      ox: tall ? 1.3 : 0.88, oy: tall ? 1.0 : 0.55,
      zx: tall ? 1.9 : 2.56, zy: tall ? 2.6 : 1.15,
      labelGap: tall ? 19 : 12
    };
  }
  function gpos(id, L) {
    if (state.gpos[id]) return state.gpos[id];
    var g = groupById(id), p = L.tall ? g.tall : g.wide;
    return { x: p[0], y: p[1] };
  }
  function sceneBg(m) {
    if (m.img) return "url('" + m.img + "') center / cover no-repeat";
    var c = m.sc, L = c[4];
    return ['radial-gradient(circle at ' + L[0] + '% ' + L[1] + '%, ' + L[2] + ' 0, transparent 34%)']
      .concat(c[5].map(function (f) { return 'radial-gradient(' + f[2] + '% ' + f[3] + '% at ' + f[0] + '% ' + f[1] + '%, ' + f[4] + ' 0 50%, transparent 100%)'; }))
      .concat(['linear-gradient(180deg, ' + c[0] + ' 0%, ' + c[1] + ' 54%, ' + c[2] + ' 58%, ' + c[3] + ' 100%)']).join(', ');
  }
  function glassBg(emo) {
    return 'radial-gradient(circle at 34% 28%, rgba(255,255,255,.7) 0, rgba(255,255,255,.16) 10%, transparent 26%), radial-gradient(closest-side, transparent 30%, ' + EMO[emo].tint + ' 100%)';
  }
  function glowBg(emo) {
    var E = EMO[emo];
    return 'radial-gradient(closest-side, ' + E.glow + ' 0%, ' + E.soft + ' 45%, transparent 100%)';
  }
  function orbHTML(m, extraScene) {
    return '<span class="scene" style="background:' + esc(sceneBg(m)) + (m.img ? ';filter:url(#memS) blur(.6px) saturate(1.25) sepia(.25)' : '') + (extraScene || '') + '"></span>' +
      '<span class="glass" style="background:' + esc(glassBg(m.emo)) + '"></span>';
  }
  function miniHTML(m, size) {
    return '<span class="mini" aria-hidden="true" style="width:' + size + 'px;height:' + size + 'px;box-shadow:0 0 14px ' + EMO[m.emo].glow + '">' + orbHTML(m) + '</span>';
  }

  /* ---------------- search + filters ---------------- */
  function tokens() { return state.q.toLowerCase().trim().split(/\s+/).filter(Boolean); }
  function haystack(m) {
    var g = groupById(m.g);
    return [m.title, m.note, m.when || '', g ? g.label : '', EMO[m.emo].label, (m.tags || []).join(' ')].join(' ').toLowerCase();
  }
  function tokenMatches(m, t) {
    if (haystack(m).indexOf(t) !== -1) return true;
    var yr = m.yr; if (!yr) return false;
    if (/^\d{4}$/.test(t)) return +t >= yr[0] && +t <= yr[1];
    var dm = t.match(/^'?(\d{2}|\d{4})s$/);
    if (dm) { var d = +dm[1]; if (d < 100) d += d >= 30 ? 1900 : 2000; return yr[0] <= d + 9 && yr[1] >= d; }
    return false;
  }
  function matchSet(list) {
    var ts = tokens(), set = {};
    if (!ts.length) return null;
    list.forEach(function (m) { if (ts.every(function (t) { return tokenMatches(m, t); })) set[m.id] = true; });
    return set;
  }
  function passesFilter(m, hits) {
    return (!hits || hits[m.id]) && (!state.emoF.length || state.emoF.indexOf(m.emo) !== -1);
  }

  /* ---------------- drag + glide ---------------- */
  function startDrag(e, kind, gid) {
    if (state.sel || state.sheet || state.burst || (e.button && e.button > 0)) return;
    if (e.target && e.target.closest && e.target.closest('[data-nodrag]')) return;
    var L = layout(), p = gid ? gpos(gid, L) : null;
    drag = {
      kind: kind, gid: gid, sx: e.clientX, sy: e.clientY,
      ox: kind === 'pan' ? state.pan.x : p.x, oy: kind === 'pan' ? state.pan.y : p.y,
      moved: false, lx: e.clientX, ly: e.clientY, lt: e.timeStamp, vx: 0, vy: 0, dx: 0, dy: 0
    };
  }
  function moveDrag(e) {
    var d = drag; if (!d) return;
    var dx = e.clientX - d.sx, dy = e.clientY - d.sy;
    if (!d.moved) {
      if (Math.hypot(dx, dy) < 6) return;
      d.moved = true; d.lx = e.clientX; d.ly = e.clientY; d.lt = e.timeStamp;
      app.classList.add('is-dragging');
    }
    var dt = Math.max(1, e.timeStamp - d.lt);
    d.vx = d.vx * 0.6 + ((e.clientX - d.lx) / dt) * 0.4;
    d.vy = d.vy * 0.6 + ((e.clientY - d.ly) / dt) * 0.4;
    d.lx = e.clientX; d.ly = e.clientY; d.lt = e.timeStamp; d.dx = dx; d.dy = dy;
    if (d.kind === 'pan') setState({ pan: { x: d.ox + dx, y: d.oy + dy }, dragging: true });
    else {
      var gp = Object.assign({}, state.gpos);
      gp[d.gid] = { x: d.ox + (dx / app.clientWidth) * 100, y: d.oy + (dy / app.clientHeight) * 100 };
      setState({ gpos: gp, dragging: true });
    }
  }
  function endDrag(e) {
    var d = drag; if (!d) return;
    drag = null;
    justDragged = d.moved;
    app.classList.remove('is-dragging');
    if (d.moved) {
      var fresh = e && e.timeStamp - d.lt < 90;
      var cap = function (v) { return Math.max(-2.5, Math.min(2.5, v || 0)); };
      var px = fresh ? cap(d.vx) * 260 : 0, py = fresh ? cap(d.vy) * 260 : 0;
      if (d.kind === 'pan') setState({ pan: { x: d.ox + d.dx + px, y: d.oy + d.dy + py }, dragging: false });
      else {
        var gp = Object.assign({}, state.gpos);
        gp[d.gid] = {
          x: Math.max(6, Math.min(94, d.ox + ((d.dx + px) / app.clientWidth) * 100)),
          y: Math.max(12, Math.min(86, d.oy + ((d.dy + py) / app.clientHeight) * 100))
        };
        setState({ gpos: gp, dragging: false });
      }
    }
    setTimeout(function () { justDragged = false; }, 0);
  }
  function zoomTo(id) { setState({ group: id, savedPan: state.group ? state.savedPan : state.pan, pan: { x: 0, y: 0 } }); }
  function goHome() { setState({ group: null, sel: null, burst: false, pan: state.savedPan || { x: 0, y: 0 }, savedPan: null }); }
  function openMemory(m) { setState({ group: m.g, sel: m.id, burst: false, savedPan: state.group ? state.savedPan : state.pan, pan: { x: 0, y: 0 } }); }

  /* ---------------- build once ---------------- */
  MOTES.forEach(function (p, i) {
    var n = make('div', 'mote', $('motes'));
    var s = 2 + (i % 3);
    n.style.cssText = 'left:' + p[0] + '%;top:' + p[1] + '%;width:' + s + 'px;height:' + s + 'px;animation-delay:-' + (i * 0.6) + 's';
  });

  var filterBtns = {};
  [['all', 'all', '#E4E0EF']].concat(Object.keys(EMO).map(function (k) { return [k, EMO[k].label, EMO[k].dot]; })).forEach(function (f) {
    var b = make('button', 'pill', $('filters'));
    b.type = 'button';
    b.innerHTML = '<span class="dot" aria-hidden="true" style="background:' + f[2] + ';box-shadow:0 0 8px ' + f[2] + '"></span>' + esc(f[1]);
    b.addEventListener('click', function () {
      if (f[0] === 'all') return setState({ emoF: [] });
      var cur = state.emoF;
      setState({ emoF: cur.indexOf(f[0]) !== -1 ? cur.filter(function (x) { return x !== f[0]; }) : cur.concat(f[0]) });
    });
    filterBtns[f[0]] = b;
  });

  function ensureGroup(g) {
    if (els.groups[g.id]) return els.groups[g.id];
    var halo = make('div', 'halo', groupsEl);
    halo.setAttribute('aria-hidden', 'true');
    halo.style.background = EMO[g.emo].soft;
    var label = make('button', 'cluster-label', groupsEl);
    label.type = 'button';
    label.addEventListener('pointerdown', function (e) { e.stopPropagation(); startDrag(e, state.group ? 'pan' : 'cluster', g.id); });
    label.addEventListener('click', function () { if (!justDragged) zoomTo(g.id); });
    els.groups[g.id] = { halo: halo, label: label };
    return els.groups[g.id];
  }

  function ensureMarble(m, i) {
    if (els.marbles[m.id]) return els.marbles[m.id];
    var E = EMO[m.emo];
    var wrap = make('div', 'mw', marblesEl);
    var fl = make('div', 'float', wrap);
    fl.style.animationDelay = '-' + (i * 0.9) + 's';
    fl.style.animationDuration = (6 + (i % 5)) + 's';
    var glow = make('div', 'glow', fl);
    glow.setAttribute('aria-hidden', 'true');
    glow.style.background = glowBg(m.emo);
    glow.style.animationDelay = '-' + (i * 0.7) + 's';
    glow.style.animationDuration = (4 + (i % 4)) + 's';
    var btn = make('button', 'orb', fl);
    btn.type = 'button';
    btn.setAttribute('aria-label', m.title + (m.when ? ', ' + m.when : ''));
    btn.style.animationDelay = '-' + (i * 1.1) + 's';
    btn.style.animationDuration = (8 + (i % 4)) + 's';
    var bg = sceneBg(m);
    var scene = make('span', 'scene', btn); scene.style.background = bg; scene.style.animationDelay = '-' + (i * 1.3) + 's';
    if (m.img) scene.style.filter = 'url(#memS) blur(.6px) saturate(1.25) sepia(.25)';
    var ghost = make('span', 'ghost', btn); ghost.style.background = bg; ghost.style.animationDelay = '-' + (i * 0.7) + 's';
    var glass = make('span', 'glass', btn); glass.style.background = glassBg(m.emo);
    var label = make('span', 'mlabel', wrap);
    label.textContent = m.title;
    btn.addEventListener('pointerdown', function (e) { e.stopPropagation(); startDrag(e, state.group ? 'pan' : 'cluster', m.g); });
    btn.addEventListener('click', function () {
      if (justDragged) return;
      if (state.group === m.g) setState({ sel: m.id }); else zoomTo(m.g);
    });
    els.marbles[m.id] = { wrap: wrap, btn: btn, label: label, g: m.g };
    return els.marbles[m.id];
  }

  /* ---------------- draw ---------------- */
  function draw() {
    var L = layout();
    var list = allMemories();
    var groups = activeGroups();
    var hits = matchSet(list);
    var filtering = !!hits || state.emoF.length > 0;
    var group = state.group;
    var dragging = state.dragging;

    $('dispS').setAttribute('scale', WARP);
    $('dispL').setAttribute('scale', WARP * 3);

    // world camera
    var fg = group ? gpos(group, L) : null;
    world.style.transition = dragging ? 'transform .3s ' + SOFT : 'transform ' + EASE;
    world.style.transform = 'translate(' + state.pan.x + 'px,' + state.pan.y + 'px)' +
      (fg ? ' scale(' + ZOOM + ') translate(' + (50 - fg.x).toFixed(2) + '%,' + (50 - fg.y).toFixed(2) + '%)' : '');

    // clusters
    var moveT = dragging ? 'left .4s ' + SOFT + ', top .4s ' + SOFT : 'left ' + EASE + ', top ' + EASE;
    var seenG = {};
    groups.forEach(function (g0) {
      seenG[g0.id] = true;
      var e = ensureGroup(g0), p = gpos(g0.id, L);
      var n = list.filter(function (m) { return m.g === g0.id && passesFilter(m, hits); }).length;
      var total = list.filter(function (m) { return m.g === g0.id; }).length;
      e.halo.style.left = p.x + '%'; e.halo.style.top = p.y + '%';
      e.halo.style.opacity = !group || group === g0.id ? (filtering && !n ? 0.3 : 1) : 0;
      e.halo.style.transition = moveT + ', opacity .6s';
      e.label.style.left = p.x + '%';
      e.label.style.top = 'calc(' + p.y + '% + ' + L.labelGap + 'vmin)';
      e.label.style.opacity = group ? 0 : (filtering && !n ? 0.35 : 1);
      e.label.style.pointerEvents = group ? 'none' : 'auto';
      e.label.tabIndex = group ? -1 : 0;
      e.label.style.transition = moveT + ', opacity .4s';
      e.label.innerHTML = esc(g0.label) + '<span class="count">' + (filtering ? n + '/' + total : total) + '</span>';
      e.label.setAttribute('aria-label', 'Open ' + g0.label + ' memories, ' + total + ' in this cluster');
    });
    Object.keys(els.groups).forEach(function (id) {
      if (!seenG[id]) { els.groups[id].halo.remove(); els.groups[id].label.remove(); delete els.groups[id]; }
    });

    // marbles
    var rank = {}, seenM = {};
    list.forEach(function (m, i) {
      seenM[m.id] = true;
      var e = ensureMarble(m, i), p = gpos(m.g, L);
      var open = group === m.g, inFocus = !group || open;
      var fx = open ? L.zx : L.ox, fy = open ? L.zy : L.oy, fs = open ? 1 : 0.7;
      var r = rank[m.g] = (rank[m.g] == null ? -1 : rank[m.g]) + 1;
      var lag = (dragging ? 0.45 : 1.1) + r * (dragging ? 0.16 : 0.09);
      var size = (m.s * fs / L.unit).toFixed(2) + 'vmin';
      var shown = passesFilter(m, hits);
      var st = e.wrap.style;
      st.left = 'calc(' + p.x + '% + ' + (m.dx * fx).toFixed(2) + 'vmin)';
      st.top = 'calc(' + p.y + '% + ' + (m.dy * fy).toFixed(2) + 'vmin)';
      st.width = size; st.height = size;
      st.opacity = !inFocus ? 0.06 : (filtering && !shown ? 0.1 : 1);
      st.filter = hits && hits[m.id] && shown ? 'brightness(1.4) saturate(1.25)' : 'none';
      st.pointerEvents = inFocus ? 'auto' : 'none';
      st.transition = 'left ' + lag.toFixed(2) + 's ' + SOFT + ', top ' + lag.toFixed(2) + 's ' + SOFT + ', width ' + EASE + ', height ' + EASE + ', opacity .6s, filter .6s';
      e.btn.tabIndex = inFocus ? 0 : -1;
      e.btn.classList.toggle('is-open', open);
      e.label.classList.toggle('is-on', open);
    });
    Object.keys(els.marbles).forEach(function (id) {
      if (!seenM[id]) { els.marbles[id].wrap.remove(); delete els.marbles[id]; }
    });

    // chrome
    $('crumb').hidden = !group;
    $('crumbLabel').textContent = group ? groupById(group).label : '';
    $('backBtn').hidden = !group;
    Object.keys(filterBtns).forEach(function (k) {
      var on = k === 'all' ? !state.emoF.length : state.emoF.indexOf(k) !== -1;
      filterBtns[k].classList.toggle('is-on', on);
      filterBtns[k].setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    $('hint').textContent = group ? 'drag to wander · tap a memory to step inside' : 'drag the space to wander · drag a cluster to reshape · tap to drift closer';

    drawSearch(list, hits);
    drawSheet();
    drawDetail(list);
    drawBurst(list);
  }

  /* ---------------- search dropdown ---------------- */
  function drawSearch(list, hits) {
    if (qInput.value !== state.q) qInput.value = state.q;
    qClear.hidden = !state.q;
    var searching = !!hits;
    var open = state.sfocus || searching;
    drop.hidden = !open;
    qInput.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (!open) { drop.innerHTML = ''; return; }
    var html = '';
    if (!searching) {
      html += '<span class="drop-head">try searching for</span><div class="suggest">' +
        SUGGEST.map(function (s) { return '<button type="button" class="pill" data-suggest="' + esc(s) + '">' + esc(s) + '</button>'; }).join('') + '</div>';
    } else {
      var ts = tokens();
      var res = list.filter(function (m) { return hits[m.id] && passesFilter(m, hits); });
      html += '<span class="drop-head">' + (res.length ? res.length + (res.length === 1 ? ' memory' : ' memories') + ' found' : 'nothing yet — try a year, a decade like 90s, or a person') + '</span>';
      res.slice(0, 6).forEach(function (m) {
        var tag = (m.tags || []).filter(function (t) { return ts.some(function (k) { return t.indexOf(k) !== -1; }); })[0];
        var g = groupById(m.g);
        html += '<button type="button" class="res" data-open="' + esc(m.id) + '">' + miniHTML(m, 36) +
          '<span class="res-text"><span class="res-title">' + esc(m.title) + '</span><span class="res-sub">' + esc((m.when || '') + ' · ' + (g ? g.label : '')) + '</span></span>' +
          (tag ? '<span class="res-why">has ' + esc(tag) + '</span>' : '') + '</button>';
      });
    }
    drop.innerHTML = html;
  }

  /* ---------------- photo sheet ---------------- */
  var sheetWasOpen = false;
  function drawSheet() {
    sheetEl.hidden = !state.sheet;
    if (!state.sheet) { sheetEl.innerHTML = ''; sheetWasOpen = false; return; }
    var focusKey = document.activeElement && document.activeElement.getAttribute && document.activeElement.getAttribute('data-act');
    var added = {}; state.extras.forEach(function (x) { added[x.id] = true; });
    var remaining = HIGHLIGHTS.filter(function (h) { return !added[h.id]; });
    var anyConn = state.conn.apple || state.conn.google;
    var selCount = remaining.filter(function (h) { return state.picks[h.id] !== false; }).length;
    var src = [['apple', 'Apple Photos', 'your iCloud photo library'], ['google', 'Google Photos', 'your Google photo library']];
    var photoIcon = '<span class="source-icon" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F1EEF8" stroke-width="1.6" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"></rect><path d="M3 16l5-4 4 3 3-2 6 5"></path></svg></span>';
    var html = '<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="sheetTitle">' +
      '<button type="button" class="icon-btn close" data-act="close-sheet" aria-label="Close"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"></path></svg></button>' +
      '<div><h2 id="sheetTitle">Bring your photos in</h2><p class="lede">Reverie looks through your album for moments worth keeping, then turns them into memories you can step back into.</p></div>' +
      '<div class="sources">' +
      src.map(function (s) {
        var on = !!state.conn[s[0]];
        return '<div class="source">' + photoIcon + '<div class="source-text"><div class="source-name">' + s[1] + '</div><div class="source-sub">' + s[2] + '</div></div>' +
          '<button type="button" class="connect' + (on ? ' is-on' : '') + '" data-act="conn-' + s[0] + '" aria-pressed="' + on + '">' + (on ? 'connected' : 'connect') + '</button></div>';
      }).join('') +
      '<div class="source"><span class="source-icon" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F1EEF8" stroke-width="1.6" stroke-linecap="round"><path d="M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"></path></svg></span>' +
      '<div class="source-text"><div class="source-name">From this device</div><div class="source-sub">pick photos and watch them become memories</div></div>' +
      '<label class="connect upload">choose photos<input type="file" accept="image/*" multiple data-act="files"></label></div>' +
      '</div>';
    if (anyConn && remaining.length) {
      html += '<div class="highlights"><span class="highlights-head">moments worth highlighting</span>' +
        remaining.map(function (h) {
          var on = state.picks[h.id] !== false;
          return '<button type="button" class="hl' + (on ? ' is-on' : '') + '" data-act="pick-' + h.id + '" aria-pressed="' + on + '">' + miniHTML(h, 48) +
            '<span class="hl-text"><span class="hl-title">' + esc(h.title) + '</span><span class="hl-sub">' + esc(h.sub) + '</span></span>' +
            '<span class="check" aria-hidden="true">' + (on ? '✓' : '') + '</span></button>';
        }).join('') +
        '<button type="button" class="primary" data-act="add-highlights" style="justify-content:center">' + (selCount ? 'add ' + selCount + ' to my constellation' : 'pick a moment to add') + '</button></div>';
    }
    html += '</div>';
    sheetEl.innerHTML = html;
    var fi = sheetEl.querySelector('input[type=file]');
    fi.addEventListener('change', onFiles);
    var refocus = focusKey && sheetEl.querySelector('[data-act="' + focusKey + '"]');
    if (refocus) refocus.focus({ preventScroll: true });
    else if (!sheetWasOpen) { var c = sheetEl.querySelector('.close'); if (c) c.focus({ preventScroll: true }); }
    sheetWasOpen = true;
  }

  function onFiles(e) {
    var files = Array.prototype.slice.call(e.target.files || [], 0, 7);
    if (!files.length) return;
    var n = state.extras.length, emos = ['joy', 'calm', 'awe', 'nostalgia'];
    var add = files.map(function (f, i) {
      var d = new Date(f.lastModified || Date.now());
      var name = f.name.replace(/\.[^.]+$/, '');
      return {
        id: 'u' + Date.now() + '_' + i, img: URL.createObjectURL(f), emo: emos[(n + i) % 4],
        title: name.slice(0, 30), when: d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }), yr: [d.getFullYear(), d.getFullYear()],
        tags: ['photo', name.toLowerCase()], note: 'Brought in from your photos. What do you remember about this moment?', media: ['photo'], links: []
      };
    });
    setState({ extras: state.extras.concat(add).slice(-7), sheet: false, group: 'found', savedPan: state.group ? state.savedPan : state.pan, pan: { x: 0, y: 0 } });
  }

  sheetEl.addEventListener('click', function (e) {
    if (e.target === sheetEl) return setState({ sheet: false });
    var t = e.target.closest('[data-act]'); if (!t) return;
    var act = t.getAttribute('data-act');
    if (act === 'close-sheet') setState({ sheet: false });
    else if (act.indexOf('conn-') === 0) { var c = Object.assign({}, state.conn); var k = act.slice(5); c[k] = !c[k]; setState({ conn: c }); }
    else if (act.indexOf('pick-') === 0) { var p = Object.assign({}, state.picks); var id = act.slice(5); p[id] = p[id] === false; setState({ picks: p }); }
    else if (act === 'add-highlights') {
      var added = {}; state.extras.forEach(function (x) { added[x.id] = true; });
      var add = HIGHLIGHTS.filter(function (h) { return !added[h.id] && state.picks[h.id] !== false; }).map(function (h) {
        return { id: h.id, emo: h.emo, title: h.title, note: h.note, when: 'from your album', tags: h.tags, media: ['photos'], links: [], sc: h.sc };
      });
      if (!add.length) return;
      setState({ extras: state.extras.concat(add), sheet: false, group: 'found', savedPan: state.group ? state.savedPan : state.pan, pan: { x: 0, y: 0 } });
    }
  });

  /* ---------------- memory detail ---------------- */
  var detailKey = null;
  function drawDetail(list) {
    var cur = null;
    for (var i = 0; i < list.length; i++) if (list[i].id === state.sel) cur = list[i];
    if (!cur) { detailEl.hidden = true; detailEl.innerHTML = ''; detailKey = null; return; }
    detailEl.hidden = false;
    if (detailKey === cur.id) return;
    detailKey = cur.id;
    var E = EMO[cur.emo], g = groupById(cur.g);
    var meta = (cur.when ? cur.when + ' · ' : '') + E.label + ' · ' + (g ? g.label : '');
    var linked = (cur.links || []).map(function (id) { for (var j = 0; j < list.length; j++) if (list[j].id === id) return list[j]; return null; }).filter(Boolean);
    detailEl.innerHTML =
      '<button type="button" class="icon-btn close" data-act="close" aria-label="Close memory"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"></path></svg></button>' +
      '<div class="dorb" aria-hidden="true"><div class="glow" style="background:' + esc(glowBg(cur.emo)) + '"></div>' +
      '<div class="orb"><span class="scene" style="background:' + esc(sceneBg(cur)) + '"></span><span class="ghost" style="background:' + esc(sceneBg(cur)) + '"></span><span class="glass" style="background:' + esc(glassBg(cur.emo)) + '"></span></div></div>' +
      '<div class="dtext"><span class="meta">' + esc(meta) + '</span><h2 id="dTitle">' + esc(cur.title) + '</h2><p>' + esc(cur.note) + '</p>' +
      (cur.tags && cur.tags.length ? '<span class="tags">with ' + esc(cur.tags.join(' · ')) + '</span>' : '') + '</div>' +
      '<div class="row"><button type="button" class="primary" data-act="burst"><svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4l13 8-13 8z"></path></svg>Re-experience</button>' +
      (cur.media || []).map(function (x) { return '<span class="chip">' + esc(x) + '</span>'; }).join('') + '</div>' +
      (linked.length ? '<div class="row links"><span class="links-label">drifts toward</span>' + linked.map(function (l) {
        return '<button type="button" class="link" data-open="' + esc(l.id) + '">' + miniHTML(l, 40) + esc(l.title) + '</button>';
      }).join('') + '</div>' : '');
    detailEl.scrollTop = 0;
    detailEl.querySelector('.close').focus({ preventScroll: true });
  }
  detailEl.addEventListener('click', function (e) {
    if (e.target === detailEl) return setState({ sel: null });
    var t = e.target.closest('[data-act],[data-open]'); if (!t) return;
    if (t.hasAttribute('data-open')) { var m = findMemory(t.getAttribute('data-open')); if (m) openMemory(m); return; }
    var act = t.getAttribute('data-act');
    if (act === 'close') setState({ sel: null });
    if (act === 'burst') setState({ burst: true });
  });

  /* ---------------- re-experience burst ---------------- */
  var burstKey = null;
  function drawBurst(list) {
    var cur = null;
    if (state.burst) for (var i = 0; i < list.length; i++) if (list[i].id === state.sel) cur = list[i];
    if (!cur) { burstEl.hidden = true; burstEl.innerHTML = ''; burstKey = null; return; }
    burstEl.hidden = false;
    if (burstKey === cur.id) return;
    burstKey = cur.id;
    var E = EMO[cur.emo], g = groupById(cur.g), bg = esc(sceneBg(cur));
    var sparks = '';
    for (var k = 0; k < 24; k++) {
      var a = (k / 24) * Math.PI * 2 + (k % 3) * 0.2, r = 34 + (k % 5) * 9, sz = 4 + (k % 4) * 3;
      sparks += '<span class="spark" style="width:' + sz + 'px;height:' + sz + 'px;margin:-' + sz / 2 + 'px 0 0 -' + sz / 2 + 'px;box-shadow:0 0 12px ' + E.glow + ',0 0 24px ' + E.glow +
        ';--tx:' + (Math.cos(a) * r).toFixed(1) + 'vmax;--ty:' + (Math.sin(a) * r).toFixed(1) + 'vmax;animation-delay:' + ((k % 6) * 0.05).toFixed(2) + 's"></span>';
    }
    burstEl.innerHTML =
      '<div class="blob" aria-hidden="true"><span class="scene" style="background:' + bg + '"></span><span class="ghost" style="background:' + bg + '"></span></div>' +
      [0, 0.3].map(function (d) { return '<div class="ring" aria-hidden="true" style="border-color:' + E.glow + ';box-shadow:0 0 30px ' + E.glow + ',inset 0 0 30px ' + E.soft + ';animation-delay:' + d + 's"></div>'; }).join('') +
      '<div aria-hidden="true">' + sparks + '</div>' +
      '<div class="scrim rise" aria-hidden="true"></div>' +
      '<div class="burst-text rise"><span class="meta">' + esc((cur.when ? cur.when + ' · ' : '') + E.label + ' · ' + (g ? g.label : '')) + '</span>' +
      '<h2 id="bTitle">' + esc(cur.title) + '</h2><p>' + esc(cur.note) + '</p>' +
      '<button type="button" class="pill" data-act="out" style="margin-top:8px;font-size:14px;padding:12px 20px">step back out</button></div>';
    burstEl.querySelector('[data-act=out]').focus({ preventScroll: true });
  }
  burstEl.addEventListener('click', function (e) {
    if (e.target.closest('[data-act=out]')) setState({ burst: false });
  });

  function findMemory(id) { var l = allMemories(); for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i]; return null; }

  /* ---------------- events ---------------- */
  app.addEventListener('pointerdown', function (e) { startDrag(e, 'pan'); });
  window.addEventListener('pointermove', moveDrag);
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);
  window.addEventListener('resize', schedule);

  $('homeBtn').addEventListener('click', goHome);
  $('backBtn').addEventListener('click', goHome);
  $('connectBtn').addEventListener('click', function () { setState({ sheet: true }); });
  $('addBtn').addEventListener('click', function () { setState({ sheet: true }); });

  qInput.addEventListener('input', function () { setState({ q: qInput.value }); });
  qInput.addEventListener('focus', function () { setState({ sfocus: true }); });
  qInput.addEventListener('blur', function () { setState({ sfocus: false }); });
  qInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { var first = drop.querySelector('[data-open]'); if (first) first.click(); }
  });
  qClear.addEventListener('click', function () { setState({ q: '' }); qInput.focus({ preventScroll: true }); });
  // the stage never scrolls; undo any scroll a focus jump might cause
  app.addEventListener('scroll', function () { app.scrollTop = 0; app.scrollLeft = 0; });
  // keep focus in the search field while choosing from the list
  drop.addEventListener('pointerdown', function (e) { e.preventDefault(); });
  drop.addEventListener('click', function (e) {
    var s = e.target.closest('[data-suggest]');
    if (s) return setState({ q: s.getAttribute('data-suggest') });
    var o = e.target.closest('[data-open]');
    if (o) { var m = findMemory(o.getAttribute('data-open')); if (m) { qInput.blur(); openMemory(m); } }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (state.burst) setState({ burst: false });
    else if (state.sel) setState({ sel: null });
    else if (state.sheet) setState({ sheet: false });
    else if (state.q && document.activeElement === qInput) setState({ q: '' });
    else if (state.group) goHome();
  });

  if (reduceMotion) WARP = 10;
  draw();
})();
