// Animated weather art, drawn on a canvas behind the page: sun, moon, stars, clouds,
// rain, snow, lightning and wind. Call skyArt.show(current, city) with the current conditions.
// On the temperature line: rain leaves puddles in the dips. Snow piles up over the bottom of
// a snowman, and dragging with the mouse clears it. In December, Santa's sleigh flies by.
// Dry days above 80°F turn the line into a beach: sand on top, sea in the dips, with a palm
// tree, an umbrella, a sailboat and gulls.
const skyArt = (() => {
  const canvas = document.getElementById('sky-art');
  // Drawn by the processor: in Firefox, that keeps the graphics card less busy
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const HEAVY_RAIN = [1192, 1195, 1243, 1246, 1276];
  const WINDY_MPH = 20;
  const BEACH_ABOVE_F = 80;
  const SNOW_SECONDS = 120; // how long snow takes to fully build up
  const SNOW_HEIGHT = 0.45; // how far up it gets, where 1 is the bottom of the day cards
  const SHOVEL_RADIUS = 26; // how much a drag clears, in pixels
  const BURIED_HEIGHT = 62; // how much of the snowman (170 tall) ends up under the snow: his bottom snowball
  const FLYER_WIDTH = 400; // the sleigh and reindeer, or the flock of gulls, before scaling
  const SAND_DEPTH = 10;
  const PALM_X = -28, UMBRELLA_X = 40, BALL_X = -60; // where things stand on the beach

  // Limits that keep the graphics load low
  const FAST_FPS = 20; // falling, blowing or waving things
  const SLOW_FPS = 10; // sun, moon, stars and drifting clouds
  const MAX_PIXELS = 1_000_000; // the art is drawn smaller and stretched on very large windows

  const PUDDLE_DEPTH = 16; // at most, in pixels
  const PUDDLE_WIDTH = 240; // wide, gentle dips get shallower water to stay about this size
  const BUILD_UP_SECONDS = 60; // how long puddles take to fully form

  let city = '';
  let buildUp = 0; // how far the puddles have filled, 0 to 1
  let puddles = []; // { index, depth }: a dip in the line, and how deep its water gets
  let snowSpots = []; // points along the temperature line, with the snow lying on each
  let snowDrawnAt = 0;
  let hiddenSince = 0;
  let standing = null; // { x, y, size }: the spot on the line for the snowman or the palm tree
  let away = false; // true while another window is being used, which saves graphics power
  let snowOnSnowman = null; // how deep the snow around him is, in pixels
  let snowmanY = null; // his feet
  let flying = null; // { x, y, scale }: the spot in the sky for the sleigh or the gulls
  let scrolled = 0; // how far the line is scrolled sideways on small screens
  let sea = null; // { level, boat }: the water's height, and the sailboat's x if there's room for one
  let scene = null; // what to draw, from the current conditions
  let width = 0, height = 0, chartHeight = 0;
  let orb = { x: 0, y: 0, r: 0 }; // where the sun or moon sits
  let items = { clouds: [], rain: [], snow: [], stars: [], gusts: [], leaves: [] };
  let bolt = null, nextBolt = 0;
  let frame = 0, timer = 0, lastTime = 0, clock = 0;
  let onScreen = true;
  let paused = localStorage.getItem('animations') === 'off';

  const random = (min, max) => min + Math.random() * (max - min);
  const fill = (count, make) => Array.from({ length: Math.round(count) }, make);
  // Splits particles into a few groups by depth; each group is drawn in one go
  const GROUPS = 4;
  const byDepth = list => Array.from({ length: GROUPS }, (_, i) => {
    const depth = 0.4 + 0.6 * (i + 1) / GROUPS;
    const group = list.filter((_, n) => n % GROUPS === i);
    group.forEach(item => { item.depth = depth; });
    return { depth, items: group };
  });
  const wrap = (value, size, margin) => {
    const span = size + margin * 2;
    return ((value + margin) % span + span) % span - margin;
  };

  // Soft shapes are drawn once and reused, which keeps each frame cheap
  function sprite(w, h, draw) {
    const image = document.createElement('canvas');
    image.width = w;
    image.height = h;
    draw(image.getContext('2d'));
    return image;
  }

  const cloudImage = sprite(420, 200, c => {
    for (const [x, y, r] of [[90, 125, 62], [160, 90, 80], [245, 80, 78], [320, 120, 68], [205, 130, 70]]) {
      const puff = c.createRadialGradient(x, y, 0, x, y, r);
      puff.addColorStop(0, 'rgb(255 255 255 / 0.9)');
      puff.addColorStop(0.6, 'rgb(255 255 255 / 0.5)');
      puff.addColorStop(1, 'rgb(255 255 255 / 0)');
      c.fillStyle = puff;
      c.fillRect(x - r, y - r, r * 2, r * 2);
    }
  });

  const glowImage = color => sprite(256, 256, c => {
    const glow = c.createRadialGradient(128, 128, 0, 128, 128, 128);
    glow.addColorStop(0, `rgb(${color} / 1)`);
    glow.addColorStop(0.35, `rgb(${color} / 0.5)`);
    glow.addColorStop(1, `rgb(${color} / 0)`);
    c.fillStyle = glow;
    c.fillRect(0, 0, 256, 256);
  });
  const sunGlow = glowImage('255 226 140');
  const noseGlow = glowImage('255 60 48');

  const moonImage = sprite(200, 200, c => {
    c.fillStyle = '#f3ecd2';
    c.arc(100, 100, 90, 0, Math.PI * 2);
    c.fill();
    c.globalCompositeOperation = 'destination-out';
    c.beginPath();
    c.arc(142, 80, 80, 0, Math.PI * 2);
    c.fill();
  });

  function readScene({ condition: { code }, is_day: isDay, cloud, wind_mph: wind, wind_degree: degree, temp_f: temp }) {
    const sky = skyFor({ condition: { code }, is_day: isDay });
    const isClear = code === 1000 || code === 1003;
    return {
      sun: isClear && Boolean(isDay),
      moon: isClear && !isDay,
      clouds: code === 1000 ? 0 : Math.max(2, Math.round(cloud / 14)),
      rain: sky === 'rain' || sky === 'storm' ? (HEAVY_RAIN.includes(code) ? 2 : 1) : 0,
      snow: sky === 'snow',
      beach: Boolean(isDay) && Math.round(temp) > BEACH_ABOVE_F && (sky === 'clear' || sky === 'cloudy'),
      storm: sky === 'storm',
      windy: wind >= WINDY_MPH,
      drift: Math.min(wind, 50) * (Math.sin(degree * Math.PI / 180) > 0 ? -1 : 1), // wind_degree is where it comes from
    };
  }

  function measure() {
    const top = canvas.parentElement.getBoundingClientRect().top;
    width = canvas.parentElement.clientWidth;
    height = Math.round(document.getElementById('chart').getBoundingClientRect().bottom - top);
    chartHeight = document.getElementById('chart').clientHeight;
    if (!scene || !width || height <= 0) return;
    const scale = Math.min(devicePixelRatio, 1.5, Math.sqrt(MAX_PIXELS / (width * height)));
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    canvas.style.height = `${height}px`;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);

    // The sun and moon go in the space between the weather and the map, or top right on narrow screens
    const left = document.querySelector('.sky-content').getBoundingClientRect().right;
    const right = document.getElementById('map').getBoundingClientRect().left;
    const gap = right - left;
    orb = gap > 0
      ? { x: left + gap / 2, y: 130, r: Math.min(56, gap * 0.36) }
      : { x: width * 0.84, y: 235, r: 30 };

    placeFigures();

    const area = width * height;
    items = {
      clouds: fill(scene.clouds, (_, i) => ({
        x: (i + Math.random()) / scene.clouds * width, y: random(-50, height * 0.45), size: random(0.7, 1.5), speed: random(4, 10),
      })),
      rain: byDepth(fill(scene.rain * area / 9000, () => ({ x: random(0, width), y: random(0, height) }))),
      snow: byDepth(fill(scene.snow ? area / 6500 : 0, () => ({
        x: random(0, width), y: random(0, height), size: random(0.6, 1), phase: random(0, 6.3),
      }))),
      stars: fill(scene.moon ? area / 8000 : 0, () => ({
        x: random(0, width), y: random(0, height), r: random(0.5, 1.3),
      })),
      gusts: fill(scene.windy ? 9 : 0, () => ({
        x: random(0, width), y: random(20, height * 0.8), length: random(140, 300), speed: random(260, 420), phase: random(0, 6.3),
      })),
      leaves: fill(scene.windy && !scene.snow ? 10 : 0, () => ({
        x: random(0, width), y: random(20, height * 0.8), size: random(5, 9), speed: random(130, 230), phase: random(0, 6.3),
      })),
    };
  }

  function drawSun() {
    ctx.globalAlpha = 0.35;
    ctx.drawImage(sunGlow, orb.x - orb.r * 6, orb.y - orb.r * 6, orb.r * 12, orb.r * 12);
    ctx.globalAlpha = 1;

    ctx.save();
    ctx.translate(orb.x, orb.y);
    ctx.rotate(clock * 0.06);
    ctx.strokeStyle = '#f3c657';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    for (let i = 0; i < 12; i++) {
      const reach = orb.r * (1.55 + 0.1 * Math.sin(clock * 1.2 + i * 2));
      ctx.rotate(Math.PI / 6);
      ctx.beginPath();
      ctx.moveTo(orb.r * 1.25, 0);
      ctx.lineTo(reach, 0);
      ctx.stroke();
    }
    ctx.fillStyle = '#f3c657';
    ctx.beginPath();
    ctx.arc(0, 0, orb.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawNight() {
    ctx.fillStyle = '#fff';
    for (let group = 0; group < GROUPS; group++) { // each group twinkles together
      ctx.globalAlpha = 0.45 + 0.35 * Math.sin(clock * 1.3 + group * 1.6);
      ctx.beginPath();
      for (let i = group; i < items.stars.length; i += GROUPS) {
        const { x, y, r } = items.stars[i];
        ctx.rect(x - r, y - r, r * 2, r * 2);
      }
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.drawImage(moonImage, orb.x - orb.r, orb.y - orb.r, orb.r * 2, orb.r * 2);
  }

  function drawClouds(dt) {
    const push = scene.drift < 0 ? -1 : 1;
    ctx.globalAlpha = 0.13;
    for (const cloud of items.clouds) {
      const w = 420 * cloud.size;
      cloud.x = wrap(cloud.x + push * cloud.speed * (1 + Math.abs(scene.drift) / 10) * dt, width, w);
      ctx.drawImage(cloudImage, cloud.x - w / 2, cloud.y, w, 200 * cloud.size);
    }
    ctx.globalAlpha = 1;
  }

  function drawRain(dt) {
    const slant = scene.drift * 0.012;
    ctx.strokeStyle = '#fff';
    ctx.lineCap = 'round';
    for (const { depth, items: drops } of items.rain) {
      const speed = 720 * depth;
      const length = 22 * depth;
      ctx.globalAlpha = 0.5 * depth;
      ctx.lineWidth = 1.6 * depth;
      ctx.beginPath();
      for (const drop of drops) {
        drop.y += speed * dt;
        drop.x = wrap(drop.x + slant * speed * dt, width, 20);
        if (drop.y > height + 20) {
          drop.y = -20;
          drop.x = random(0, width);
        }
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x - slant * length, drop.y - length);
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  function drawSnow(dt) {
    ctx.fillStyle = '#fff';
    for (const { depth, items: flakes } of items.snow) {
      ctx.globalAlpha = 0.35 + 0.6 * depth;
      ctx.beginPath();
      for (const flake of flakes) {
        const radius = 4 * depth * flake.size;
        flake.y = wrap(flake.y + 62 * depth * dt, height, 10);
        flake.x = wrap(flake.x + (scene.drift * 2.5 * depth + 14 * Math.sin(clock + flake.phase)) * dt, width, 10);
        ctx.moveTo(flake.x + radius, flake.y);
        ctx.arc(flake.x, flake.y, radius, 0, Math.PI * 2);
      }
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  // Reads the current temperature line, which changes with the day, unit and window size
  function lineChanged() {
    const line = document.querySelector('.chart-line');
    const length = line.getTotalLength();
    const count = Math.ceil(length / 7);
    const points = Array.from({ length: count + 1 }, (_, i) => line.getPointAtLength(length * i / count));
    const before = snowSpots;
    const newWidth = points.at(-1).x || 1;
    snowSpots = points.map(({ x, y }, i) => {
      const previous = points[Math.max(0, i - 1)];
      const next = points[Math.min(count, i + 1)];
      const slope = (next.y - previous.y) / (next.x - previous.x || 1);
      const lumps = 0.82 + 0.12 * Math.sin(x / 41) + 0.06 * Math.sin(x / 17 + 2);
      const room = SNOW_HEIGHT * Math.max(0, y - (6 + 3.5 * Math.sin(x / 47) + 1.5 * Math.sin(x / 19 + 2)));
      // Snow already on the ground stays there when the day, unit or window size changes
      const old = before[Math.round(x / newWidth * (before.length - 1))];
      return {
        x, y, room,
        fullRoom: room, // before any hollow around the snowman
        holds: lumps / (1 + 1.5 * slope * slope), // steep parts collect snow more slowly
        snow: old ? Math.min(room, old.snow) : 0,
      };
    });
    if (reducedMotion.matches && scene?.snow && !before.length) settleSnow();
    puddles = findPuddles();
    drawCover();
    placeFigures();
  }

  // Dips: low points where the line rises on both sides, so water would really collect
  function findPuddles() {
    const found = [];
    for (let i = 1; i < snowSpots.length - 1; i++) {
      const { y } = snowSpots[i]; // a larger y is lower on the screen
      if (snowSpots[i - 1].y >= y || snowSpots[i + 1].y > y) continue;
      // How far the line rises on one side before it drops lower than this dip
      const rise = step => {
        let top = y;
        for (let k = i + step; snowSpots[k] && snowSpots[k].y <= y + 0.05; k += step) top = Math.min(top, snowSpots[k].y);
        return y - top;
      };
      const room = Math.min(rise(-1), rise(1));
      if (room < 3) continue;
      let depth = Math.min(PUDDLE_DEPTH, room * 0.85);
      while (depth > 3 && waterSpan(i, depth).width > PUDDLE_WIDTH) depth -= 0.5;
      found.push({ index: i, depth });
    }
    return found;
  }

  // The stretch of line under water when the dip at this index is filled to a depth
  function waterSpan(index, depth) {
    const surface = snowSpots[index].y - depth;
    let from = index, to = index;
    while (from > 0 && snowSpots[from - 1].y > surface) from--;
    while (to < snowSpots.length - 1 && snowSpots[to + 1].y > surface) to++;
    return { from, to, surface, width: snowSpots[to].x - snowSpots[from].x };
  }

  // Where the line crosses the water's surface, between a wet point and the dry one next to it
  function shore(wet, dry, surface) {
    if (!dry) return wet.x;
    return wet.x + (dry.x - wet.x) * (wet.y - surface) / (wet.y - dry.y);
  }

  function puddlePath(level) {
    return puddles.map(puddle => {
      const { from, to, surface } = waterSpan(puddle.index, puddle.depth * level ** 0.6);
      const left = shore(snowSpots[from], snowSpots[from - 1], surface);
      const right = shore(snowSpots[to], snowSpots[to + 1], surface);
      puddle.water = { left, right, surface }; // where the splashes go
      const bed = snowSpots.slice(from, to + 1).map(({ x, y }) => `${x.toFixed(1)},${y.toFixed(1)}`);
      return `M${left.toFixed(1)},${surface.toFixed(1)} L${bed.join(' L')} L${right.toFixed(1)},${surface.toFixed(1)} Z`;
    }).join(' ');
  }

  // Snow or sand on top of the line, or puddles in it
  function drawCover() {
    const path = document.querySelector('.chart-snow');
    if (!path) return;
    snowDrawnAt = clock;
    if (!(scene?.snow || scene?.beach || scene?.rain) || !snowSpots.length) return path.removeAttribute('d');
    const level = reducedMotion.matches ? 0.7 : buildUp; // a still picture shows it settled
    if (scene.rain) {
      path.style.fill = '#5ba3c9';
      path.setAttribute('d', level > 0 ? puddlePath(level) : '');
      return;
    }
    path.style.fill = scene.beach ? '#ecd49c' : '#fff';
    const depth = spot => (scene.beach ? SAND_DEPTH * spot.holds : spot.snow);
    const top = snowSpots.map(spot => `${spot.x.toFixed(1)},${(spot.y - depth(spot)).toFixed(1)}`);
    const bottom = snowSpots.map(({ x, y }) => `${x.toFixed(1)},${y.toFixed(1)}`).reverse();
    path.setAttribute('d', `M${top.join(' L')} L${bottom.join(' L')} Z`);
  }

  // A still picture, for reduced motion, starts with some snow already down
  function settleSnow() {
    for (const spot of snowSpots) spot.snow = Math.min(spot.room, 26 * spot.holds);
  }

  // Clears snow around a point in the chart, along with whatever was resting on top of it
  function shovel(x, y) {
    for (const spot of snowSpots) {
      const across = Math.abs(spot.x - x);
      if (across >= SHOVEL_RADIUS) continue;
      const bottom = y + Math.sqrt(SHOVEL_RADIUS ** 2 - across ** 2);
      spot.snow = Math.max(0, Math.min(spot.snow, spot.y - bottom));
    }
  }

  // Drops splashing in the puddles
  function drawSplashes() {
    const level = reducedMotion.matches ? 0.7 : buildUp;
    if (level < 0.05) return;
    const chartTop = height - chartHeight;
    ctx.fillStyle = '#b9e0f2';
    ctx.globalAlpha = 0.85;
    ctx.beginPath();
    for (const { index, water } of puddles) {
      if (!water) continue;
      const middle = (water.left + water.right) / 2;
      const reach = (water.right - water.left) / 2;
      for (let i = 0; i < 3; i++) {
        const beat = clock * 1.5 + index + i / 3;
        const progress = beat % 1;
        // A new place in the puddle each time
        const x = middle - scrolled + reach * 0.75 * Math.sin(Math.floor(beat) * 2.4 + i * 2);
        const y = chartTop + water.surface - 1 - 34 * progress * (1 - progress);
        for (const side of [-1, 1]) ctx.rect(x + side * (2 + 8 * progress) - 1, y - 1, 2, 2);
      }
    }
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  function addBuildUp(seconds) {
    if (scene?.snow) {
      const deepest = snowSpots.reduce((most, spot) => Math.max(most, spot.room), 0);
      const fall = deepest / SNOW_SECONDS / 0.8 * seconds;
      let isGrowing = false;
      for (const spot of snowSpots) {
        if (spot.snow >= spot.room) continue;
        spot.snow = Math.min(spot.room, spot.snow + fall * spot.holds);
        isGrowing = true;
      }
      if (isGrowing && (clock - snowDrawnAt > 0.5 || seconds > 1)) drawCover();
    } else if (scene?.rain && buildUp < 1) {
      buildUp = Math.min(1, buildUp + seconds / BUILD_UP_SECONDS);
      if (clock - snowDrawnAt > 0.5 || buildUp === 1) drawCover();
    }
  }

  const lineAt = x => snowSpots.reduce((a, b) => (Math.abs(b.x - x) < Math.abs(a.x - x) ? b : a)).y;

  // Finds empty sky for the figures: between the weather and the map when there's room,
  // otherwise beside the temperature and on the line itself
  function placeFigures() {
    standing = flying = sea = snowOnSnowman = snowmanY = null;
    for (const spot of snowSpots) spot.room = spot.fullRoom;
    if (!(scene?.snow || scene?.beach) || !snowSpots.length || !height) return;
    const page = canvas.getBoundingClientRect();
    const left = document.querySelector('.sky-content').getBoundingClientRect().right;
    const gap = document.getElementById('map').getBoundingClientRect().left - left;
    const chartTop = height - document.getElementById('chart').clientHeight;

    // The sea fills the dips in the line; the palm tree needs a spot above the water
    const heights = snowSpots.map(spot => spot.y);
    const highest = Math.min(...heights), lowest = Math.max(...heights);
    let level = highest + (lowest - highest) * 0.62;
    const isDry = x => !scene.beach || lineAt(x) < level - 8;

    // Keep clear of the label for the highest temperature, which sits above the line
    const labelX = Number(document.querySelector('.chart text:not(.chart-low)').getAttribute('x'));
    const isClear = (x, size) => Math.abs(x - labelX) > size * 0.42 + 22;

    if (gap >= 80) {
      const size = Math.min(170, gap * (scene.beach ? 1 : 1.15)); // the beach is wider than the snowman
      const spots = (gap > 300 ? [0.55, 0.4, 0.7, 0.25, 0.85] : [0.5]).map(part => left + gap * part).filter(x => isClear(x, size));
      const x = spots.find(isDry) ?? spots[0];
      if (x) standing = { x, y: chartTop + lineAt(x), size };
    }
    if (!standing) {
      // The lowest dry part of the line in view has the most room above it
      const usable = snowSpots.filter(spot => spot.x > 70 && isClear(spot.x, 90) && isDry(spot.x) && spot.y >= 46);
      const inView = usable.filter(spot => spot.x < width - 45);
      const spots = inView.length ? inView : usable; // otherwise further along, where the line scrolls
      const best = spots.reduce((a, b) => (b.y > (a?.y ?? 0) ? b : a), null);
      const size = Math.min(100, (best?.y ?? 0) - 6);
      if (size >= 40) standing = { x: best.x, y: chartTop + best.y, size };
      if (standing && scene.snow) {
        // The map is right above, so if he doesn't fit, a hollow in the snow makes space
        const missing = Math.max(0, size * (1 - BURIED_HEIGHT / 170) - (best.y - best.fullRoom));
        for (const spot of snowSpots) {
          const hollow = missing * Math.exp(-(((spot.x - best.x) / (size * 0.6)) ** 2));
          spot.room = Math.max(0, spot.fullRoom - hollow);
          spot.snow = Math.min(spot.snow, spot.room);
        }
        drawCover();
      }
    }

    if (scene.beach) {
      if (standing) {
        level = Math.max(level, standing.y - chartTop + 8);
        // How far the sand rises or falls under each thing, because the line can slope
        const scale = standing.size / 170;
        const rise = x => (lineAt(standing.x + x * scale) - lineAt(standing.x) - SAND_DEPTH * 0.6) / scale;
        standing.rises = Object.fromEntries([PALM_X, UMBRELLA_X, BALL_X].map(x => [x, rise(x)]));
      }
      if (level < lowest - 12) sea = { level: chartTop + level, boat: findBoatSpot(level) };
    }

    const isDecember = new Date().getMonth() === 11;
    if (scene.snow && !isDecember) return; // no sleigh the rest of the year
    if (scene.beach && gap > 0) {
      // Gulls: above the last two days of the week
      const days = document.getElementById('forecast').getBoundingClientRect();
      const twoDays = days.width * 2 / 7;
      flying = { x: days.right - twoDays / 2, y: days.top - page.top - 145, scale: Math.min(1, twoDays / 330) };
    } else if (gap >= 300) {
      flying = { x: left + gap * 0.42, y: 112, scale: Math.min(1.15, gap * 0.68 / FLYER_WIDTH) };
    } else {
      // Beside the temperature, or on phones beside the city name
      for (const [id, neighbor, minimum] of [['temperature', 'weather-icon', 160], ['city-name', 'pin-city', 110]]) {
        const row = document.getElementById(id).getBoundingClientRect();
        const start = document.getElementById(neighbor).getBoundingClientRect().right + 12;
        const room = Math.min(left, width - 8) - start;
        if (room < minimum) continue;
        flying = { x: start + room / 2, y: row.top - page.top + row.height * 0.45, scale: Math.min(1, room / FLYER_WIDTH) };
        break;
      }
    }
  }

  // The middle of the widest stretch of water, if it's wide enough to sail on
  function findBoatSpot(level) {
    let best = null, start = null;
    for (const [i, spot] of snowSpots.entries()) {
      const isWet = spot.y > level + 14;
      if (isWet) start ??= spot.x;
      if (start !== null && (!isWet || i === snowSpots.length - 1)) {
        if (!best || spot.x - start > best.span) best = { x: (start + spot.x) / 2, span: spot.x - start };
        start = null;
      }
    }
    return best?.span >= 90 ? best : null;
  }

  function drawSea() {
    const surface = (x, offset) => sea.level + offset + 2.2 * Math.sin(x / 34 + clock * 1.1 + offset) + 1.3 * Math.sin(x / 15 - clock * 0.8);
    if (sea.boat) {
      const x = sea.boat.x - scrolled + Math.min(30, sea.boat.span * 0.15) * Math.sin(clock * 0.12);
      drawBoat(x, surface(x, 0));
    }
    for (const [offset, color] of [[0, '#2f7f9f'], [7, '#256a88'], [17, '#1c5570']]) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let x = 0; x <= width + 12; x += 12) ctx.lineTo(x, surface(x, offset));
      ctx.lineTo(width + 12, height);
      ctx.fill();
    }
  }

  function drawBoat(x, y) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(0.05 * Math.sin(clock * 0.9));
    ctx.fillStyle = '#fff';
    ctx.beginPath(); // main sail
    ctx.moveTo(2, -50);
    ctx.quadraticCurveTo(24, -26, 24, -11);
    ctx.lineTo(2, -11);
    ctx.fill();
    ctx.fillStyle = '#e8574a';
    ctx.beginPath(); // front sail
    ctx.moveTo(-2, -44);
    ctx.quadraticCurveTo(-18, -24, -18, -11);
    ctx.lineTo(-2, -11);
    ctx.fill();
    ctx.fillStyle = '#7a4b2c';
    ctx.fillRect(-1, -53, 2.2, 46);
    ctx.beginPath(); // hull; the water covers its bottom
    ctx.moveTo(-26, -8);
    ctx.lineTo(29, -8);
    ctx.quadraticCurveTo(24, 6, 14, 7);
    ctx.lineTo(-16, 7);
    ctx.quadraticCurveTo(-24, 4, -26, -8);
    ctx.fill();
    ctx.restore();
  }

  function drawBeach() {
    const scale = standing.size / 170; // drawn 170 tall and about 150 wide, standing at 0,0
    ctx.save();
    ctx.translate(standing.x - scrolled, standing.y);
    ctx.scale(scale, scale);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const at = (x, draw) => {
      ctx.save();
      ctx.translate(x, standing.rises[x]);
      draw();
      ctx.restore();
    };

    at(PALM_X, () => { // palm tree
      ctx.strokeStyle = '#8a6240';
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.moveTo(0, 8);
      ctx.quadraticCurveTo(-4, -70, 18, -122);
      ctx.stroke();
      ctx.strokeStyle = '#6d4b2f';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (let t = 0.1; t < 0.95; t += 0.11) {
        const x = 2 * t * (1 - t) * -4 + t * t * 18;
        const y = (1 - t) ** 2 * 8 + 2 * t * (1 - t) * -70 + t * t * -122;
        ctx.moveTo(x - 4, y);
        ctx.quadraticCurveTo(x, y + 3, x + 4, y);
      }
      ctx.stroke();

      const fronds = [[-54, 4], [-44, -22], [-16, -34], [18, -34], [42, -20], [50, 8], [-36, 26], [34, 28]];
      fronds.forEach(([dx, dy], i) => {
        const sway = 3 * Math.sin(clock * 1.2 + i);
        ctx.fillStyle = i % 2 ? '#3f8f52' : '#2f7a46';
        ctx.beginPath();
        ctx.moveTo(18, -124);
        ctx.quadraticCurveTo(18 + dx * 0.5, -124 + dy - 17, 18 + dx, -124 + dy + 14 + sway);
        ctx.quadraticCurveTo(18 + dx * 0.55, -124 + dy + 1, 18, -119);
        ctx.fill();
      });
      ctx.fillStyle = '#6b4427';
      for (const [x, y] of [[13, -117], [21, -115], [17, -111]]) {
        ctx.beginPath();
        ctx.arc(x, y, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    at(UMBRELLA_X, () => { // umbrella over a towel
      ctx.strokeStyle = '#2f8fb0';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(-20, 0);
      ctx.lineTo(24, 0);
      ctx.stroke();
      ctx.rotate(0.14);
      ctx.strokeStyle = '#f4f1ea';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(0, 6);
      ctx.lineTo(0, -74);
      ctx.stroke();
      const edges = [-34, -20, -7, 7, 20, 34];
      for (let i = 0; i < 5; i++) {
        ctx.fillStyle = i % 2 ? '#fff' : '#e8574a';
        ctx.beginPath();
        ctx.moveTo(0, -78);
        ctx.quadraticCurveTo(edges[i] * 0.95, -74, edges[i], -48);
        ctx.quadraticCurveTo((edges[i] + edges[i + 1]) / 2, -53, edges[i + 1], -48);
        ctx.quadraticCurveTo(edges[i + 1] * 0.95, -74, 0, -78);
        ctx.fill();
      }
    });

    at(BALL_X, () => { // beach ball
      const colors = ['#e8574a', '#fff', '#f3c657', '#fff', '#2f8fb0', '#fff'];
      ctx.translate(0, -9);
      ctx.rotate(0.3 * Math.sin(clock * 0.7));
      colors.forEach((color, i) => {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, 10, i * Math.PI / 3, (i + 1) * Math.PI / 3);
        ctx.fill();
      });
    });
    ctx.restore();
  }

  function drawGulls() {
    ctx.save();
    ctx.translate(flying.x + 8 * Math.sin(clock * 0.25), flying.y);
    ctx.scale(flying.scale, flying.scale);
    ctx.strokeStyle = '#edf4fa';
    ctx.lineCap = 'round';
    for (const [x, y, size] of [[-130, 14, 0.9], [-60, -26, 1.25], [10, 22, 1], [70, -14, 0.8], [130, 18, 0.7]]) {
      const flap = 7 * Math.sin(clock * 2.6 + x);
      const drop = y + 6 * Math.sin(clock * 0.8 + x);
      ctx.lineWidth = 3.4 * size;
      ctx.beginPath();
      ctx.moveTo(x - 25 * size, drop + (2 - flap) * size);
      ctx.quadraticCurveTo(x - 12 * size, drop - (13 + flap) * size, x, drop);
      ctx.quadraticCurveTo(x + 12 * size, drop - (13 + flap) * size, x + 25 * size, drop + (2 - flap) * size);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawSnowman(dt) {
    // The snow slowly covers his bottom snowball. Clearing it digs him out again.
    const scale = standing.size / 170; // drawn 170 tall, standing at 0,0
    const around = snowSpots.filter(spot => Math.abs(spot.x - standing.x) <= Math.max(8, 30 * scale));
    const average = key => around.reduce((sum, spot) => sum + spot[key], 0) / (around.length || 1);
    const snow = average('snow');
    snowOnSnowman = snowOnSnowman === null || !dt ? snow : snowOnSnowman + (snow - snowOnSnowman) * Math.min(1, dt * 6);
    const buried = Math.min(1, snowOnSnowman / (average('room') || 1));
    snowmanY = standing.y - snowOnSnowman + BURIED_HEIGHT * scale * buried;
    ctx.save();
    ctx.translate(standing.x - scrolled, snowmanY + 2);
    ctx.scale(scale, scale);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Stick arms, behind the body
    ctx.strokeStyle = '#6b4a32';
    ctx.lineWidth = 4;
    ctx.beginPath();
    for (const side of [-1, 1]) {
      const wave = side === 1 ? 5 * Math.sin(clock * 2) : 0;
      ctx.moveTo(side * 24, -80);
      ctx.lineTo(side * 62, -104 - wave);
      ctx.moveTo(side * 50, -96 - wave * 0.7);
      ctx.lineTo(side * 56, -114 - wave);
      ctx.moveTo(side * 54, -99 - wave * 0.8);
      ctx.lineTo(side * 68, -96 - wave);
    }
    ctx.stroke();

    for (const [y, radius] of [[-32, 38], [-82, 28], [-121, 21]]) {
      const shade = ctx.createRadialGradient(-radius * 0.35, y - radius * 0.4, radius * 0.2, 0, y, radius);
      shade.addColorStop(0, '#ffffff');
      shade.addColorStop(0.65, '#f3f7fa');
      shade.addColorStop(1, '#c3d3df');
      ctx.fillStyle = shade;
      ctx.beginPath();
      ctx.arc(0, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    // Eyes, smile and buttons
    ctx.fillStyle = '#1b2733';
    const dots = [[-7, -126, 2.6], [7, -126, 2.6], [0, -84, 3], [0, -72, 3], [0, -40, 3.2],
      [-9, -113, 1.4], [-5, -110, 1.4], [0, -109, 1.4], [5, -110, 1.4], [9, -113, 1.4]];
    for (const [x, y, radius] of dots) {
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    // Carrot nose
    ctx.fillStyle = '#ee8434';
    ctx.beginPath();
    ctx.moveTo(-1, -122);
    ctx.lineTo(20, -117);
    ctx.lineTo(-1, -115.5);
    ctx.fill();

    // Scarf, with a loose end that moves a little
    ctx.strokeStyle = '#c8362e';
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(-18, -106);
    ctx.quadraticCurveTo(0, -95, 18, -106);
    ctx.moveTo(-11, -101);
    ctx.quadraticCurveTo(-16, -88, -14 + 3 * Math.sin(clock * 1.7), -74);
    ctx.stroke();

    // Top hat
    ctx.fillStyle = '#1b2733';
    ctx.fillRect(-15, -168, 30, 30);
    ctx.fillRect(-25, -141, 50, 6);
    ctx.fillStyle = '#c8362e';
    ctx.fillRect(-15, -148, 30, 7);
    ctx.restore();
  }

  // A galloping reindeer facing right, about 60 wide, centered on its body
  function drawReindeer(phase) {
    const stride = Math.sin(clock * 5 + phase);
    ctx.beginPath();
    ctx.ellipse(0, 0, 18, 7.5, -0.08, 0, Math.PI * 2);
    ctx.ellipse(28, -17, 7.5, 3.6, 0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath(); // neck
    ctx.moveTo(8, -5);
    ctx.quadraticCurveTo(17, -9, 20, -20);
    ctx.lineTo(27, -14);
    ctx.quadraticCurveTo(22, -4, 14, 5);
    ctx.fill();
    ctx.beginPath(); // tail
    ctx.moveTo(-15, -4);
    ctx.lineTo(-23, -9);
    ctx.lineTo(-17, 1);
    ctx.fill();

    ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (const [x, reach] of [[12, 13 + 5 * stride], [9, 8 - 5 * stride], [-11, -9 - 5 * stride], [-14, -13 + 5 * stride]]) {
      ctx.moveTo(x, 3);
      ctx.lineTo(x + reach * 0.75, 11);
      ctx.lineTo(x + reach * (x > 0 ? 0.55 : 1.4), 20);
    }
    ctx.stroke();

    ctx.lineWidth = 1.7;
    ctx.beginPath(); // antlers
    for (const lean of [0, 5]) {
      ctx.moveTo(22 + lean * 0.4, -20);
      ctx.quadraticCurveTo(13 + lean, -26, 16 + lean, -37);
      ctx.moveTo(16 + lean, -27);
      ctx.lineTo(10 + lean, -32);
      ctx.moveTo(15.5 + lean, -31);
      ctx.lineTo(22 + lean, -36);
    }
    ctx.stroke();
  }

  function drawSleigh() {
    const color = '#0f1b29';
    ctx.save();
    ctx.translate(flying.x + 8 * Math.sin(clock * 0.5), flying.y + 5 * Math.sin(clock * 0.9));
    ctx.scale(flying.scale, flying.scale);
    ctx.rotate(-0.1); // climbing
    ctx.fillStyle = color;
    ctx.strokeStyle = color;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const herd = [-62, 6, 74, 142].map((x, i) => ({ x, y: 2.5 * Math.sin(clock * 2.5 + i), phase: i * 1.4 }));
    for (const deer of herd) {
      ctx.save();
      ctx.translate(deer.x, deer.y);
      drawReindeer(deer.phase);
      ctx.restore();
    }

    ctx.lineWidth = 1.4; // reins
    ctx.beginPath();
    ctx.moveTo(-139, -20);
    herd.forEach(deer => ctx.lineTo(deer.x + 14, deer.y - 6));
    ctx.stroke();

    ctx.save();
    ctx.translate(-160, 0);
    ctx.beginPath(); // sleigh body: high back, dip, curled front
    ctx.moveTo(-36, -22);
    ctx.quadraticCurveTo(-30, -6, -14, -7);
    ctx.lineTo(12, -7);
    ctx.quadraticCurveTo(27, -8, 27, -24);
    ctx.quadraticCurveTo(38, -10, 27, 4);
    ctx.quadraticCurveTo(20, 12, 4, 12);
    ctx.lineTo(-16, 12);
    ctx.quadraticCurveTo(-36, 10, -36, -22);
    ctx.fill();
    ctx.beginPath(); // sack of presents
    ctx.ellipse(-18, -19, 15, 17, -0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath(); // Santa
    ctx.ellipse(5, -16, 10, 14, 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(8, -34, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath(); // hat, blown back
    ctx.moveTo(1, -37);
    ctx.quadraticCurveTo(4, -50, -8, -47);
    ctx.quadraticCurveTo(6, -56, 15, -38);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(-9, -46, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 5; // arm holding the reins
    ctx.beginPath();
    ctx.moveTo(8, -22);
    ctx.lineTo(21, -20);
    ctx.stroke();
    ctx.lineWidth = 2.6; // runner
    ctx.beginPath();
    ctx.moveTo(-40, 20);
    ctx.lineTo(24, 20);
    ctx.quadraticCurveTo(42, 19, 40, 5);
    ctx.moveTo(-20, 11);
    ctx.lineTo(-22, 20);
    ctx.moveTo(10, 11);
    ctx.lineTo(12, 20);
    ctx.stroke();
    ctx.restore();

    // Rudolph's nose
    const lead = herd.at(-1);
    const x = lead.x + 35.5, y = lead.y - 14;
    const reach = 25 + 4 * Math.sin(clock * 3);
    ctx.globalAlpha = 0.85;
    ctx.drawImage(noseGlow, x - reach, y - reach, reach * 2, reach * 2);
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#ff3b2f';
    ctx.beginPath();
    ctx.arc(x, y, 3.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Rare and faint on purpose: strong or rapid flashing can be harmful
  function drawLightning() {
    if (!bolt && clock > nextBolt) {
      const points = [[orb.x + random(-60, 60), -10]];
      while (points.at(-1)[1] < height * 0.65) {
        const [x, y] = points.at(-1);
        points.push([x + random(-34, 34), y + random(24, 52)]);
      }
      bolt = { points, start: clock };
      nextBolt = clock + random(8, 15);
    }
    if (!bolt) return;
    const fade = 1 - (clock - bolt.start) / 0.9;
    if (fade <= 0) {
      bolt = null;
      return;
    }
    ctx.fillStyle = `rgb(255 255 255 / ${0.08 * fade})`;
    ctx.fillRect(0, 0, width, height);
    ctx.strokeStyle = `rgb(255 240 190 / ${0.9 * fade})`;
    ctx.lineWidth = 3;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    bolt.points.forEach(([x, y]) => ctx.lineTo(x, y));
    ctx.stroke();
  }

  function drawWind(dt) {
    const push = scene.drift < 0 ? -1 : 1;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    for (const gust of items.gusts) {
      gust.x = wrap(gust.x + push * gust.speed * dt, width, gust.length);
      const tail = gust.x - push * gust.length;
      const fade = ctx.createLinearGradient(gust.x, 0, tail, 0);
      fade.addColorStop(0, 'rgb(255 255 255 / 0)');
      fade.addColorStop(0.3, 'rgb(255 255 255 / 0.5)');
      fade.addColorStop(1, 'rgb(255 255 255 / 0)');
      ctx.strokeStyle = fade;
      ctx.beginPath();
      for (let step = 0; step <= 20; step++) {
        const x = gust.x - push * gust.length * step / 20;
        ctx.lineTo(x, gust.y + 9 * Math.sin(x / 55 + gust.phase));
      }
      ctx.stroke();
    }
    for (const leaf of items.leaves) {
      leaf.x = wrap(leaf.x + push * leaf.speed * dt, width, 20);
      ctx.save();
      ctx.translate(leaf.x, leaf.y + 26 * Math.sin(clock * 1.6 + leaf.phase));
      ctx.rotate(clock * 2.4 + leaf.phase);
      ctx.fillStyle = leaf.phase > 3 ? '#d9963f' : '#8fae5d';
      ctx.beginPath();
      ctx.ellipse(0, 0, leaf.size, leaf.size * 0.45, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function draw(dt) {
    ctx.clearRect(0, 0, width, height);
    if (scene.sun) drawSun();
    if (scene.moon) drawNight();
    if (scene.clouds) drawClouds(dt);
    if (scene.windy) drawWind(dt);
    if (scene.storm) drawLightning();
    if (scene.rain) {
      drawRain(dt);
      drawSplashes();
    }
    if (scene.beach) {
      if (sea) drawSea();
      if (flying) drawGulls();
      if (standing) drawBeach();
    }
    if (scene.snow) {
      if (flying) drawSleigh();
      if (standing) drawSnowman(dt);
      drawSnow(dt);
    }
  }

  function tick(time) {
    const elapsed = Math.max(0, time - lastTime) / 1000;
    const dt = Math.min(elapsed, 0.1); // no jumps after the tab was in the background
    lastTime = time;
    clock += dt;
    draw(dt);
    addBuildUp(elapsed);
    queueFrame();
  }

  // Waits between frames instead of drawing at the monitor's full speed
  function queueFrame() {
    const isFast = scene.rain || scene.snow || scene.windy || scene.beach;
    timer = setTimeout(() => {
      frame = requestAnimationFrame(tick);
    }, 1000 / (isFast ? FAST_FPS : SLOW_FPS) - 4); // the browser adds a few milliseconds
  }

  // Animates when it should; otherwise leaves a still picture
  function update() {
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    if (!scene) return;
    if (paused || away || reducedMotion.matches || !onScreen) {
      draw(0);
      return;
    }
    lastTime = performance.now();
    frame = requestAnimationFrame(tick);
  }

  function remeasure() {
    measure();
    update();
  }

  new ResizeObserver(remeasure).observe(document.querySelector('.sky'));
  // Hold the left mouse button and drag to clear snow. Touch is left alone: it scrolls the hours.
  const chart = document.getElementById('chart');
  let lastSwipe = null; // where the drag was last, in chart coordinates
  const swipeTo = event => {
    const box = chart.getBoundingClientRect();
    const to = { x: event.clientX - box.left, y: event.clientY - box.top };
    const from = lastSwipe ?? to;
    const steps = Math.ceil(Math.hypot(to.x - from.x, to.y - from.y) / 8) || 1; // no gaps in a fast drag
    for (let i = 1; i <= steps; i++) shovel(from.x + (to.x - from.x) * i / steps, from.y + (to.y - from.y) * i / steps);
    lastSwipe = to;
    drawCover();
    if (paused || reducedMotion.matches) draw(0); // moves the snowman in a still picture
  };
  const endSwipe = () => {
    lastSwipe = null;
    chart.classList.remove('clearing');
  };
  chart.addEventListener('pointerdown', event => {
    if (!scene?.snow || event.button !== 0 || event.pointerType === 'touch') return;
    chart.setPointerCapture(event.pointerId);
    chart.classList.add('clearing');
    swipeTo(event);
  });
  chart.addEventListener('pointermove', event => {
    if (lastSwipe) swipeTo(event);
  });
  chart.addEventListener('pointerup', endSwipe);
  chart.addEventListener('pointercancel', endSwipe);

  // Keeps a still picture lined up when the hours are scrolled sideways
  document.getElementById('hours-scroll').addEventListener('scroll', event => {
    scrolled = event.target.scrollLeft;
    if (standing && (paused || reducedMotion.matches)) draw(0);
  });
  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    // Snow and puddles keep building up while you're scrolled down reading the news
    if (!onScreen) hiddenSince = performance.now();
    else if (hiddenSince && !paused && !reducedMotion.matches) addBuildUp((performance.now() - hiddenSince) / 1000);
    update();
  }).observe(canvas);
  for (const type of ['blur', 'focus']) {
    window.addEventListener(type, () => {
      away = type === 'blur';
      update();
    });
  }
  reducedMotion.addEventListener('change', () => {
    drawCover();
    update();
  });

  return {
    show(current, place) {
      const next = readScene(current);
      if (place !== city || next.snow !== scene?.snow || Boolean(next.rain) !== Boolean(scene?.rain)) {
        buildUp = 0;
        for (const spot of snowSpots) spot.snow = 0;
        if (next.snow && reducedMotion.matches) settleSnow();
      }
      document.body.classList.toggle('beach', next.beach);
      city = place;
      if (JSON.stringify(next) === JSON.stringify(scene)) {
        drawCover();
        return update();
      }
      scene = next;
      drawCover();
      bolt = null;
      nextBolt = clock + 2;
      remeasure();
    },
    redraw: update,
    lineChanged,
    figures: () => ({ standing, flying, sea, puddles, snowmanY }), // where they are, for checking the layout
    isPaused: () => paused,
    setPaused(value) {
      paused = value;
      localStorage.setItem('animations', paused ? 'off' : 'on');
      update();
    },
  };
})();

// Snow resting on the temperature and the day cards, and icicles under the cards, while it snows.
// Unlike the snow on the line, it never moves or grows, so it's only drawn again when they change.
const snowTrim = (() => {
  const temperature = document.getElementById('temperature');
  const forecast = document.getElementById('forecast');
  const steady = n => Math.abs(Math.sin(n * 127.1 + 11.7) * 43758.5453) % 1; // "random", but the same every time
  const toPath = points => points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' L');

  // A strip of snow along a surface, given as [x, y] points from left to right
  function drift(surface, depth, seed) {
    const start = surface[0][0], end = surface.at(-1)[0];
    const edge = Math.min(depth * 1.3, (end - start) / 2) || 1;
    const top = surface.map(([x, y]) => {
      const fromEnd = Math.min(1, Math.min(x - start, end - x) / edge);
      const lumps = 0.78 + 0.14 * Math.sin(x / 13 + seed * 9) + 0.08 * Math.sin(x / 5.3 + seed * 4);
      return [x, y - depth * lumps * Math.sqrt(1 - (1 - fromEnd) ** 2)];
    });
    const bottom = surface.map(([x, y]) => [x, y + depth * (0.24 + 0.14 * Math.sin(x / 7 + seed * 5))]);
    return `<path class="snow-shade" d="M${toPath(bottom)}"/><path class="snow-cap" d="M${toPath(top)} L${toPath(bottom.reverse())} Z"/>`;
  }

  function addTrim(parent, shapes) {
    parent.querySelector('.snow-trim')?.remove();
    if (shapes) parent.insertAdjacentHTML('beforeend', `<svg class="snow-trim" aria-hidden="true">${shapes}</svg>`);
  }

  // Finds the tops of the digits by drawing the same text out of sight and looking at its pixels
  function digitTops() {
    const style = getComputedStyle(temperature);
    const size = parseFloat(style.fontSize);
    const range = document.createRange();
    range.selectNodeContents(temperature.firstChild);
    const text = range.getBoundingClientRect();
    const box = temperature.getBoundingClientRect();
    if (!text.width) return [];
    const canvas = document.createElement('canvas');
    canvas.width = Math.ceil(text.width + size * 0.2);
    canvas.height = Math.ceil(size * 1.5);
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    ctx.letterSpacing = style.letterSpacing;
    const label = temperature.firstChild.data;
    ctx.fillText(label, 0, ctx.measureText(label).fontBoundingBoxAscent);
    const { data, width, height } = ctx.getImageData(0, 0, canvas.width, canvas.height);

    const digits = [[]]; // the highest inked pixel in each column, split where there are gaps
    for (let x = 0; x < width; x++) {
      let y = 0;
      while (y < height && data[(y * width + x) * 4 + 3] < 128) y++;
      if (y < height) digits.at(-1).push([x + text.left - box.left, y + text.top - box.top]);
      else if (digits.at(-1).length) digits.push([]);
    }
    // Snow only settles near the top of each one, not down its sides
    return digits.filter(columns => columns.length > 3).map(columns => {
      const highest = Math.min(...columns.map(([, y]) => y));
      const isTop = ([, y]) => y - highest < size * 0.06;
      return columns.slice(columns.findIndex(isTop), columns.findLastIndex(isTop) + 1)
        .map(([x, y]) => [x, Math.min(y, highest + size * 0.06)]);
    });
  }

  function icicles(width, height, card) {
    let shapes = '';
    for (let x = 7, i = card * 50; x < width - 9; i++) {
      const thick = 4 + 4 * steady(i);
      const length = 8 + 20 * steady(i + 0.5) ** 1.6;
      shapes += `<path class="icicle" d="M${(x - 1.5).toFixed(1)},${height} h${(thick + 3).toFixed(1)} q-1.5,1 -2,${(length * 0.35).toFixed(1)} L${(x + thick / 2).toFixed(1)},${(height + length).toFixed(1)} L${(x + 0.5).toFixed(1)},${(height + length * 0.35).toFixed(1)} q-0.5,${(-length * 0.25).toFixed(1)} -2,${(-length * 0.35).toFixed(1)} Z"/>`;
      x += thick + 2 + 13 * steady(i + 0.25);
    }
    return shapes;
  }

  function update() {
    const isSnowing = document.body.dataset.sky === 'snow';
    if (temperature.firstChild) {
      const depth = parseFloat(getComputedStyle(temperature).fontSize) * 0.06;
      addTrim(temperature, isSnowing && digitTops().map((tops, i) => drift(tops, depth, i)).join(''));
    }
    [...forecast.children].forEach((card, i) => {
      const { offsetWidth: width, offsetHeight: height } = card;
      const top = Array.from({ length: Math.floor(width / 3) + 1 }, (_, n) => [Math.min(width - 1, 1 + n * 3), 1]);
      addTrim(card, isSnowing && width && drift(top, 9, i + 1) + icicles(width, height, i));
    });
  }

  const observer = new ResizeObserver(update);
  observer.observe(temperature);
  observer.observe(forecast);
  return { update };
})();
