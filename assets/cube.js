// The line-drawn magic cube. Flat on purpose: orthographic, no shading, only thin lines and a few filled stickers.
// It keeps turning slowly, layer by layer; faster, and towards the pointer's movement, while the pointer is over it.
(() => {
  const box = document.getElementById("cube");
  if (!box) return;
  const SIZE = 300, UNIT = 54, Q = Math.PI / 2;
  const REST = { yaw: .62, pitch: .5, roll: -.2 };
  const FILLS = ["line", "soft", "dots", "ink"];
  // One digit per sticker (index in FILLS), nine per face: +x -x +y -y +z -z
  const FACES = ["020100003", "100020010", "001300020", "010002100", "300010200", "002001030"];

  /* ================= Geometry ================= */
  const rot = (axis, t, v) => {
    const c = Math.cos(t), s = Math.sin(t), i = (axis + 1) % 3, j = (axis + 2) % 3, r = [...v];
    r[i] = v[i] * c - v[j] * s; r[j] = v[i] * s + v[j] * c;
    return r;
  };
  const unit = (axis, k = 1) => [0, 1, 2].map((i) => (i === axis ? k : 0));
  const add = (a, b, k = 1) => a.map((x, i) => x + b[i] * k);
  const stickers = FACES.flatMap((fills, f) => {
    const axis = f >> 1, side = f % 2 ? -1 : 1, u = (axis + 1) % 3, v = (axis + 2) % 3;
    return [...fills].map((d, i) => {
      const p = unit(axis, side); p[u] = (i % 3) - 1; p[v] = Math.floor(i / 3) - 1;
      return { p, n: unit(axis, side), fill: FILLS[d] };
    });
  });

  let yaw = REST.yaw, pitch = REST.pitch, speed = 0, dir = 1, tilt = 0, hover = false;
  let twist = null, lastAxis = -1, wait = .6;
  const view = (v) => rot(2, REST.roll, rot(0, pitch, rot(1, yaw, v)));
  const at = ([x, y]) => [SIZE / 2 + x * UNIT, SIZE / 2 - y * UNIT];
  const n1 = (x) => x.toFixed(1);
  // Four corners around a centre; r rounds them
  const quad = (centre, a, b, half, r, map) => {
    const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => at(map(add(add(centre, a, i * half[0]), b, j * half[1]))));
    return c.map((p, i) => {
      const prev = c[(i + 3) % 4], next = c[(i + 1) % 4], to = (q) => p.map((x, k) => n1(x + (q[k] - x) * r)).join(" ");
      return `${i ? "L" : "M"}${to(prev)}Q${p.map(n1).join(" ")} ${to(next)}`;
    }).join("") + "Z";
  };

  /* ================= Drawing: three slabs along the turning axis, far to near ================= */
  const NS = "http://www.w3.org/2000/svg", KINDS = ["body", "inner", ...FILLS];
  box.innerHTML = `<svg viewBox="0 0 ${SIZE} ${SIZE}" width="${SIZE}" height="${SIZE}"><defs><pattern id="cube-dots" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="2" cy="2" r=".8"/></pattern></defs></svg>`;
  const paths = [0, 1, 2].map(() => Object.fromEntries(KINDS.map((k) => {
    const el = document.createElementNS(NS, "path"); el.setAttribute("class", "c-" + k); box.firstChild.append(el); return [k, el];
  })));
  const draw = () => {
    const axis = twist ? twist.axis : 1, near = view(unit(axis))[2] > 0;
    [0, 1, 2].forEach((slot) => {
      const k = near ? slot - 1 : 1 - slot, d = Object.fromEntries(KINDS.map((x) => [x, ""]));
      const map = (v) => view(twist && twist.layer === k ? rot(axis, twist.angle, v) : v);
      for (let f = 0; f < 6; f++) {
        const fa = f >> 1, side = f % 2 ? -1 : 1, n = unit(fa, side);
        if (map(n)[2] <= 0) continue;
        const u = (fa + 1) % 3, v = (fa + 2) % 3, half = (i) => (i === axis ? .5 : 1.5);
        const inner = fa === axis && k !== side;
        d[inner && twist ? "inner" : "body"] += quad(add(unit(axis, k), n, half(fa)), unit(u), unit(v), [half(u), half(v)], 0, map);
      }
      for (const s of stickers) {
        if (s.p[axis] !== k || map(s.n)[2] <= .01) continue;
        const a = s.n.findIndex(Boolean);
        d[s.fill] += quad(add(s.p, s.n, .5), unit((a + 1) % 3), unit((a + 2) % 3), [.44, .44], .16, map);
      }
      KINDS.forEach((x) => paths[slot][x].setAttribute("d", d[x]));
    });
  };

  /* ================= Motion ================= */
  const ease = (t) => (t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);
  const startTwist = () => {
    let axis; do axis = Math.floor(Math.random() * 3); while (axis === lastAxis);
    lastAxis = axis;
    twist = { axis, layer: Math.floor(Math.random() * 3) - 1, sign: Math.random() < .5 ? -1 : 1, t: 0, angle: 0 };
  };
  const endTwist = () => {
    for (const s of stickers) if (s.p[twist.axis] === twist.layer) {
      s.p = rot(twist.axis, twist.sign * Q, s.p).map(Math.round);
      s.n = rot(twist.axis, twist.sign * Q, s.n).map(Math.round);
    }
    twist = null; wait = hover ? .2 : 1;
  };
  let raf = 0, last = 0;
  const frame = (now) => {
    const dt = Math.min(.04, (now - last) / 1000); last = now;
    speed += (dir * (hover ? .8 : .22) - speed) * Math.min(1, dt * 3);
    yaw += speed * dt;
    pitch += (REST.pitch + (hover ? tilt : 0) - pitch) * Math.min(1, dt * 5);
    if (twist) {
      twist.t += dt / (hover ? .65 : 1.1); twist.angle = twist.sign * Q * ease(Math.min(1, twist.t));
      if (twist.t >= 1) endTwist();
    } else if ((wait -= dt) <= 0) startTwist();
    draw();
    raf = requestAnimationFrame(frame);
  };

  draw();
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  // Runs only while the cube is on screen
  new IntersectionObserver(([e]) => {
    cancelAnimationFrame(raf);
    if (e.isIntersecting) { last = performance.now(); raf = requestAnimationFrame(frame); }
  }).observe(box);
  box.addEventListener("pointerenter", () => { hover = true; if (!twist) startTwist(); });
  box.addEventListener("pointermove", (e) => {
    if (Math.abs(e.movementX) > 1) { dir = Math.sign(e.movementX); speed = Math.max(-4, Math.min(4, speed + e.movementX * .012)); }
    tilt = ((e.clientY - box.getBoundingClientRect().top) / box.clientHeight - .5) * .5;
  });
  const leave = () => { hover = false; };
  box.addEventListener("pointerleave", leave);
  box.addEventListener("pointercancel", leave);
})();
