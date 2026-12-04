// Rotating wireframe head in the home page hero, drawn on a 2D canvas.
// The mesh is assets/data/head-mesh.bin; if it cannot be loaded, buildHead()
// generates a simpler head procedurally.
(function () {
  'use strict';

  class KaiHead {
    constructor(canvas) {
      this.cv = canvas;
      this.buffer = null;
    }

    decodeHead(buffer) {
      const M = {"s": 10000, "nv": 20343, "ne": 27932, "nd": 6564, "nf": 34185, "eye": 6518};
      let o = 0; const take = (n) => { const a = buffer.slice(o, o + n); o += n; return a; };
      return { s: M.s, eye: M.eye, v: new Int16Array(take(M.nv * 2)), e: new Uint16Array(take(M.ne * 2)), d: new Uint16Array(take(M.nd * 2)), f: new Uint16Array(take(M.nf * 2)), n: new Int8Array(take(M.nv)) };
    }
    buildHead() {
      const R = 64, S = 72;
      const sm = (a, b, v) => { let t = (v - a) / (b - a); t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * (3 - 2 * t); };
      const g = (v, c, w) => Math.exp(-((v - c) / w) * ((v - c) / w));
      const T = [[0.45, 0.62, 0.66, 0.78], [0.2, 0.61, 0.67, 0.77], [0.0, 0.58, 0.66, 0.70], [-0.2, 0.53, 0.63, 0.55], [-0.4, 0.43, 0.56, 0.38], [-0.55, 0.29, 0.44, 0.25], [-0.68, 0.24, 0.20, 0.27], [-0.9, 0.23, 0.12, 0.31], [-1.3, 0.31, 0.17, 0.37]];
      const prof = (y) => {
        if (y >= 0.45) { const t = (y - 0.45) / 0.55; const k = Math.sqrt(Math.max(0, 1 - t * t)); return [0.62 * k, 0.66 * k, 0.78 * k]; }
        for (let i = 0; i < T.length - 1; i++) {
          if (y <= T[i][0] && y >= T[i + 1][0]) { const t = sm(T[i][0], T[i + 1][0], y); return [1, 2, 3].map((n) => T[i][n] + (T[i + 1][n] - T[i][n]) * t); }
        }
        return [0.31, 0.17, 0.37];
      };
      const pt = (y, a) => {
        const p = prof(y), sa = Math.sin(a), ca = Math.cos(a);
        let x = p[0] * sa, z = ca >= 0 ? p[1] * ca : p[2] * ca;
        if (ca > 0) {
          const ax = Math.abs(x), f = ca * ca;
          const n = y >= -0.12 ? sm(0.2, -0.12, y) : sm(-0.2, -0.12, y);
          z += f * (0.18 * Math.pow(n, 1.4) * g(x, 0, 0.07) + 0.03 * g(y, 0.14, 0.1) * g(x, 0, 0.09));
          z -= f * 0.065 * g(ax, 0.22, 0.1) * g(y, 0.11, 0.065);
          z += f * 0.03 * g(y, 0.25, 0.06) * g(ax, 0.2, 0.2);
          z += f * g(x, 0, 0.14) * (0.06 * g(y, -0.262, 0.034) + 0.052 * g(y, -0.345, 0.04));
          z -= f * 0.022 * g(x, 0, 0.17) * g(y, -0.304, 0.014);
          z += f * 0.05 * g(x, 0, 0.13) * g(y, -0.5, 0.07);
          z += f * 0.035 * g(ax, 0.3, 0.14) * g(y, -0.03, 0.13);
        }
        z -= 0.09 * sm(-0.5, -0.95, y);
        return [x, y, z];
      };
      const V = new Float32Array(R * S * 3), N = new Float32Array(R * S * 3), F = new Float32Array(R * S);
      for (let i = 0; i < R; i++) {
        const y = 0.995 - (i / (R - 1)) * 2.29;
        for (let j = 0; j < S; j++) {
          const a = (j / S) * Math.PI * 2, q = pt(y, a), k = (i * S + j) * 3;
          V[k] = q[0]; V[k + 1] = q[1]; V[k + 2] = q[2];
          F[i * S + j] = sm(-1.3, -0.72, y);
        }
      }
      for (let i = 0; i < R; i++) for (let j = 0; j < S; j++) {
        const i0 = Math.max(0, i - 1), i1 = Math.min(R - 1, i + 1), j0 = (j + S - 1) % S, j1 = (j + 1) % S;
        const A = (i * S + j0) * 3, B = (i * S + j1) * 3, C = (i0 * S + j) * 3, D = (i1 * S + j) * 3;
        const ux = V[B] - V[A], uy = V[B + 1] - V[A + 1], uz = V[B + 2] - V[A + 2];
        const vx = V[D] - V[C], vy = V[D + 1] - V[C + 1], vz = V[D + 2] - V[C + 2];
        let nx = vy * uz - vz * uy, ny = vz * ux - vx * uz, nz = vx * uy - vy * ux;
        const l = Math.hypot(nx, ny, nz) || 1, k = (i * S + j) * 3;
        N[k] = nx / l; N[k + 1] = ny / l; N[k + 2] = nz / l;
      }
      const E = [], Dg = [];
      for (let i = 0; i < R; i++) for (let j = 0; j < S; j++) {
        const a = i * S + j, r = i * S + (j + 1) % S;
        if (i > 0) E.push(a, r);
        if (i < R - 1) { E.push(a, a + S); if ((i + j) % 2 === 0) Dg.push(a, (i + 1) * S + (j + 1) % S); }
      }
      const spk = [];
      for (let i = 0; i < R; i += 2) for (let j = (i / 2) % 2; j < S; j += 2) spk.push(i * S + j);
      const surf = (d) => [d[0] * 0.64, 0.38 + d[1] * 0.63, d[2] * (d[2] > 0 ? 0.67 : 0.79)];
      const TT = [];
      for (let i = 0; i < R - 1; i++) for (let j = 0; j < S; j++) { const a = i * S + j, b = i * S + (j + 1) % S, c = a + S, e = b + S; TT.push(a, b, c, b, e, c); }
      return { nV: R * S, V: V, N: N, F: F, E: E, Dg: Dg, T: TT, spk: spk, tr: this.buildCircuit(surf) };
    }
    meshFromData(j) {
      const k = 1 / j.s, nV = j.v.length / 3, V = new Float32Array(nV * 3), N = new Float32Array(nV * 3), F = new Float32Array(nV);
      const sm = (a, b, v) => { let t = (v - a) / (b - a); t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * (3 - 2 * t); };
      for (let i = 0; i < nV * 3; i++) { V[i] = j.v[i] * k; N[i] = j.n[i] / 127; }
      for (let i = 0; i < nV; i++) F[i] = sm(-1.41, -0.86, V[i * 3 + 1]) * (i >= j.eye ? 0.55 : 1);
      const spk = []; for (let i = 0; i < j.eye; i += 3) spk.push(i);
      const U = new Float32Array(j.eye * 3), L = new Float32Array(j.eye);
      for (let i = 0; i < j.eye; i++) { const x = V[i * 3], y = V[i * 3 + 1] - 0.38, z = V[i * 3 + 2], l = Math.hypot(x, y, z) || 1; U[i * 3] = x / l; U[i * 3 + 1] = y / l; U[i * 3 + 2] = z / l; L[i] = l; }
      const surf = (d) => {
        let best = 0;
        for (let pass = 0; pass < 2 && best === 0; pass++) {
          const lim = pass ? 0.95 : 0.994;
          for (let i = 0; i < j.eye; i++) { if (U[i * 3] * d[0] + U[i * 3 + 1] * d[1] + U[i * 3 + 2] * d[2] > lim && L[i] > best) best = L[i]; }
        }
        if (best === 0) best = 0.65;
        return [d[0] * best, 0.38 + d[1] * best, d[2] * best];
      };
      return { nV: nV, V: V, N: N, F: F, E: j.e, Dg: j.d, T: j.f || [], spk: spk, tr: this.buildCircuit(surf) };
    }
    buildCircuit(surf) {
      const nrm = (d) => { const l = Math.hypot(d[0], d[1], d[2]) || 1; return [d[0] / l, d[1] / l, d[2] / l]; };
      const dirOf = (az, el) => [Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)];
      const sp = (d) => { const q = surf(d); return [q[0] * 1.012, 0.38 + (q[1] - 0.38) * 1.012, q[2] * 1.012]; };
      const chips = [-0.6, 0, 0.6], out = [], ZC = -0.9;
      for (let c = 0; c < 3; c++) for (let k = 0; k < 5; k++) {
        const sgn = c - 1, px = chips[c] + (k - 2) * 0.06, pz = ZC + (k % 2 ? -0.07 : 0.07);
        const inner = sgn < 0 ? k : 4 - k;
        let lx = sgn === 0 ? (k - 2) * 0.05 : sgn * (0.34 - inner * 0.055);
        const lz = -0.26 - 0.06 * (k % 3);
        let L = [lx, 1, lz], d = nrm([lx, 0.6, lz]);
        for (let it = 0; it < 5; it++) { L = sp(d); d = nrm([lx, L[1] - 0.38, lz]); }
        L = sp(d);
        const lvl = 1.12 + 0.05 * (sgn === 0 ? Math.abs(k - 2) : inner);
        const raw = [[px, 1.43, pz], [px, lvl, pz]];
        if (Math.abs(L[0] - px) > 0.02) raw.push([L[0], lvl, pz]);
        raw.push([L[0], lvl, L[2]], L);
        // chamfer the corners like a routed board
        const pts = [raw[0]], ch = 0.035;
        for (let q = 1; q < raw.length - 1; q++) {
          const a = raw[q - 1], b = raw[q], e = raw[q + 1];
          const l1 = Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), l2 = Math.hypot(e[0] - b[0], e[1] - b[1], e[2] - b[2]);
          const c1 = Math.min(ch, l1 * 0.4) / l1, c2 = Math.min(ch, l2 * 0.4) / l2;
          pts.push([b[0] + (a[0] - b[0]) * c1, b[1] + (a[1] - b[1]) * c1, b[2] + (a[2] - b[2]) * c1], [b[0] + (e[0] - b[0]) * c2, b[1] + (e[1] - b[1]) * c2, b[2] + (e[2] - b[2]) * c2]);
        }
        pts.push(L);
        const ns0 = pts.length;
        // continue across the scalp as a board trace
        let azT, elT;
        if (sgn !== 0) { azT = sgn * (Math.PI / 2) + (k - 2) * 0.42 * sgn; elT = 0.3 - 0.12 * Math.abs(k - 2); }
        else { azT = [-0.3, Math.PI - 0.55, 0.3, Math.PI + 0.55, Math.PI][k]; elT = [0.62, 0.2, 0.62, 0.2, 0.05][k]; }
        const d0 = nrm([L[0], L[1] - 0.38, L[2]]), el0 = Math.asin(d0[1]);
        const e1 = Math.min(el0 - 0.1, 1.0), jg = Math.min(0.22, Math.max(0, (e1 - elT) * 0.3)) * (k % 2 ? 1 : -1);
        const way = [d0];
        if (e1 > elT + 0.25) { const eM = elT + (e1 - elT) * 0.5 + Math.abs(jg) * 0.5; way.push(dirOf(azT + jg, e1), dirOf(azT + jg, eM), dirOf(azT, eM - Math.abs(jg)), dirOf(azT, elT)); }
        else way.push(dirOf(azT, elT));
        for (let w = 0; w < way.length - 1; w++) {
          const a = way[w], b = way[w + 1], ang = Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])));
          const n = Math.max(1, Math.ceil(ang / 0.045));
          for (let q = 1; q <= n; q++) { const t = q / n; pts.push(sp(nrm([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]))); }
        }
        // resample so pulses move evenly
        const res = []; let ns = 0;
        for (let i = 0; i < pts.length - 1; i++) {
          const a = pts[i], b = pts[i + 1], len = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), n = Math.max(1, Math.round(len / 0.03));
          for (let q = 0; q < n; q++) { const t = q / n; res.push(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t); }
          if (i === ns0 - 2) ns = res.length / 3 + 1;
        }
        const e = pts[pts.length - 1]; res.push(e[0], e[1], e[2]);
        out.push({ P: new Float32Array(res), n: res.length / 3, ns: ns, ph: (c * 5 + k) * 0.137 % 1, sp: 0.16 + ((k * 7 + c * 3) % 5) * 0.02, out: k === 1 || k === 3 });
      }
      out.chips = chips; out.zc = ZC;
      return out;
    }
    startHead() {
      const cv = this.cv;
      if (!cv || !cv.getContext) return;
      const ctx = cv.getContext('2d');
      let M, nV, PX, PY, NZ, PZ, VIS, ZB = new Float32Array(1), gw = 1, gh = 1, gx0 = 0, gy0 = 0, cell = 3;
      const use = (m) => { M = m; nV = m.nV; PX = new Float32Array(nV); PY = new Float32Array(nV); NZ = new Float32Array(nV); PZ = new Float32Array(nV); VIS = new Uint8Array(nV); };
      try { use(this.meshFromData(this.decodeHead(this.buffer))); } catch (err) { use(this.buildHead()); }
      const labels = ['EMAIL', 'CHAT', 'VOICE'];
      const rr = (x, y, w, h, r) => { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
      const icon = (n) => {
        if (n === 0) { rr(-11, -8, 22, 16, 3); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-10.5, -6.5); ctx.lineTo(0, 1.5); ctx.lineTo(10.5, -6.5); ctx.stroke(); }
        else if (n === 1) { ctx.beginPath(); ctx.moveTo(-6, -10); ctx.lineTo(6, -10); ctx.arcTo(11, -10, 11, -5, 5); ctx.lineTo(11, 1); ctx.arcTo(11, 6, 6, 6, 5); ctx.lineTo(-2, 6); ctx.lineTo(-7.5, 11); ctx.lineTo(-7, 6); ctx.arcTo(-11, 6, -11, 1, 4.5); ctx.lineTo(-11, -5); ctx.arcTo(-11, -10, -6, -10, 5); ctx.closePath(); ctx.stroke();
          for (let d = -1; d <= 1; d++) { ctx.beginPath(); ctx.arc(d * 5, -2, 1.1, 0, 7); ctx.fill(); } }
        else { rr(-4, -12, 8, 15, 4); ctx.stroke(); ctx.beginPath(); ctx.arc(0, -2, 8, 0, Math.PI); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, 6); ctx.lineTo(0, 11); ctx.moveTo(-5, 11); ctx.lineTo(5, 11); ctx.stroke(); }
      };
      const still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const BINS = 9;
      const draw = (ms) => {
        if (!still) requestAnimationFrame(draw);
        const rect = cv.getBoundingClientRect();
        if (rect.width < 2 || rect.bottom < -50 || rect.top > (window.innerHeight || 900) + 50) return;
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        const W = Math.round(rect.width * dpr), H = Math.round(rect.height * dpr);
        if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
        const t = ms / 1000;
        const yaw = -0.95 * Math.cos(t * 0.17), pitch = -0.05 + 0.05 * Math.sin(t * 0.16 + 1);
        const cy0 = Math.cos(yaw), sy0 = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
        const narrow = rect.width < 560;
        const sc = Math.min(H * (narrow ? 0.25 : 0.24), W * (narrow ? 0.4 : 0.3)), cx = W * (narrow ? 0.5 : 0.56), cy = H * (narrow ? 0.63 : 0.61), CAM = 6.5;
        const proj = (x, y, z, o) => {
          const x1 = x * cy0 + z * sy0, z1 = -x * sy0 + z * cy0;
          const y2 = y * cp - z1 * sp, z2 = y * sp + z1 * cp;
          const k = CAM / (CAM - z2);
          o[0] = cx + x1 * sc * k; o[1] = cy - (y2 - 0.05) * sc * k; o[2] = z2;
        };
        const o = [0, 0, 0];
        ctx.clearRect(0, 0, W, H);
        let gr = ctx.createRadialGradient(cx, cy - sc * 0.2, 0, cx, cy - sc * 0.2, sc * 2.4);
        gr.addColorStop(0, 'rgba(160,120,255,0.34)'); gr.addColorStop(0.45, 'rgba(139,92,246,0.12)'); gr.addColorStop(1, 'rgba(139,92,246,0)');
        ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
        // mesh
        const V = M.V, N = M.N;
        for (let i = 0; i < nV; i++) {
          const k = i * 3; proj(V[k], V[k + 1], V[k + 2], o); PX[i] = o[0]; PY[i] = o[1]; PZ[i] = o[2];
          const nx = N[k], ny = N[k + 1], nz = N[k + 2];
          const z1 = -nx * sy0 + nz * cy0; NZ[i] = ny * sp + z1 * cp;
        }
        // depth buffer so nothing shows through the head
        let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
        for (let i = 0; i < nV; i++) { if (PX[i] < x0) x0 = PX[i]; if (PX[i] > x1) x1 = PX[i]; if (PY[i] < y0) y0 = PY[i]; if (PY[i] > y1) y1 = PY[i]; }
        cell = 2.5 * dpr; gx0 = x0 - cell; gy0 = y0 - cell; gw = Math.ceil((x1 - x0) / cell) + 3; gh = Math.ceil((y1 - y0) / cell) + 3;
        if (ZB.length < gw * gh) ZB = new Float32Array(gw * gh);
        ZB.fill(-1e9, 0, gw * gh);
        const TR = M.T, ic = 1 / cell;
        for (let f = 0; f < TR.length; f += 3) {
          const ia = TR[f], ib = TR[f + 1], id = TR[f + 2];
          const ax = (PX[ia] - gx0) * ic, ay = (PY[ia] - gy0) * ic, bx = (PX[ib] - gx0) * ic, by = (PY[ib] - gy0) * ic, dx = (PX[id] - gx0) * ic, dy = (PY[id] - gy0) * ic;
          const az = PZ[ia], bz = PZ[ib], dz = PZ[id];
          const area = (bx - ax) * (dy - ay) - (by - ay) * (dx - ax);
          if (Math.abs(area) < 1e-4) continue;
          const ia_ = 1 / area, e = 0.6 / (1 + Math.abs(area)) + 0.02;
          const i0 = Math.max(0, Math.floor(Math.min(ax, bx, dx) - 0.5)), i1 = Math.min(gw - 1, Math.ceil(Math.max(ax, bx, dx)));
          const j0 = Math.max(0, Math.floor(Math.min(ay, by, dy) - 0.5)), j1 = Math.min(gh - 1, Math.ceil(Math.max(ay, by, dy)));
          for (let jj = j0; jj <= j1; jj++) for (let ii = i0; ii <= i1; ii++) {
            const px = ii + 0.5, py = jj + 0.5;
            const w0 = ((bx - px) * (dy - py) - (by - py) * (dx - px)) * ia_; if (w0 < -e) continue;
            const w1 = ((dx - px) * (ay - py) - (dy - py) * (ax - px)) * ia_; if (w1 < -e) continue;
            const w2 = 1 - w0 - w1; if (w2 < -e) continue;
            const z = w0 * az + w1 * bz + w2 * dz, q = jj * gw + ii;
            if (z > ZB[q]) ZB[q] = z;
          }
        }
        const seen = (x, y, z) => {
          const ii = Math.floor((x - gx0) * ic), jj = Math.floor((y - gy0) * ic);
          if (ii < 0 || jj < 0 || ii >= gw || jj >= gh) return true;
          return z >= ZB[jj * gw + ii] - 0.06;
        };
        for (let i = 0; i < nV; i++) VIS[i] = seen(PX[i], PY[i], PZ[i]) ? 1 : 0;
        const pass = (L, mul, col) => {
          const paths = []; for (let b = 0; b < BINS; b++) paths.push(new Path2D());
          for (let e = 0; e < L.length; e += 2) {
            const a = L[e], b = L[e + 1], nz = (NZ[a] + NZ[b]) * 0.5;
            if (nz <= 0 || !VIS[a] || !VIS[b]) continue;
            let al = 0.15 + 0.78 * Math.pow(Math.max(0, 1 - nz), 2.3);
            al *= (M.F[a] + M.F[b]) * 0.5;
            const bin = Math.min(BINS - 1, Math.floor(al * BINS));
            if (al < 0.012) continue;
            paths[bin].moveTo(PX[a], PY[a]); paths[bin].lineTo(PX[b], PY[b]);
          }
          for (let b = 0; b < BINS; b++) { ctx.strokeStyle = 'rgba(' + col + ',' + (((b + 0.6) / BINS) * mul).toFixed(3) + ')'; ctx.stroke(paths[b]); }
        };
        ctx.lineWidth = 0.8 * dpr;
        pass(M.Dg, 0.45, '168,140,255');
        pass(M.E, 1, '222,208,255');
        // vertices sparkle on the lit side
        ctx.fillStyle = 'rgba(255,255,255,0.75)';
        for (let q = 0; q < M.spk.length; q++) {
          const id = M.spk[q]; if (VIS[id] && NZ[id] > 0.05 && NZ[id] < 0.75 && M.F[id] > 0.6) ctx.fillRect(PX[id] - 0.7 * dpr, PY[id] - 0.7 * dpr, 1.4 * dpr, 1.4 * dpr);
        }
        // circuit traces: chips -> scalp
        const tr = M.tr, q0 = [0, 0, 0];
        ctx.lineJoin = 'miter'; ctx.lineCap = 'butt';
        for (let i = 0; i < tr.length; i++) {
          const T = tr[i], P = T.P, n = T.n;
          if (!T.X || T.X.length !== n) { T.X = new Float32Array(n); T.Y = new Float32Array(n); T.Vz = new Float32Array(n); }
          for (let k = 0; k < n; k++) {
            proj(P[k * 3], P[k * 3 + 1], P[k * 3 + 2], q0); T.X[k] = q0[0]; T.Y[k] = q0[1];
            T.Vz[k] = seen(q0[0], q0[1], q0[2] + (k < T.ns ? 0 : 0.03)) ? 1 : 0;
          }
          for (let part = 0; part < 2; part++) {
            const ka = part ? T.ns - 1 : 0, kb = part ? n : T.ns;
            ctx.strokeStyle = part ? 'rgba(236,226,255,0.8)' : 'rgba(214,196,255,0.85)'; ctx.lineWidth = (part ? 1.5 : 1.4) * dpr;
            ctx.beginPath(); let pen = false;
            for (let k = ka; k < kb; k++) {
              if (T.Vz[k] > 0.04) { if (pen) ctx.lineTo(T.X[k], T.Y[k]); else { ctx.moveTo(T.X[k], T.Y[k]); pen = true; } } else pen = false;
            }
            ctx.stroke();
          }
          // pads
          const pad = (k, big) => {
            if (T.Vz[k] <= 0.04) return;
            ctx.fillStyle = '#1E1340'; ctx.strokeStyle = 'rgba(245,240,255,0.95)'; ctx.lineWidth = 1.3 * dpr;
            ctx.beginPath(); ctx.arc(T.X[k], T.Y[k], (big ? 4.2 : 3.2) * dpr, 0, 7); ctx.fill(); ctx.stroke();
            if (big) { ctx.fillStyle = '#F5F0FF'; ctx.beginPath(); ctx.arc(T.X[k], T.Y[k], 1.5 * dpr, 0, 7); ctx.fill(); }
          };
          pad(T.ns - 1, false); pad(n - 1, true);
          // signal pulse
          let u = (t * T.sp + T.ph) % 1.25; if (u <= 1) {
            if (T.out) u = 1 - u;
            const k0 = Math.floor(u * (n - 1)), dir = T.out ? 1 : -1, col = T.out ? '255,170,228' : '255,255,255';
            ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
            for (let h = 0; h < 9; h++) {
              const ka = k0 + dir * h, kb = ka + dir;
              if (ka < 0 || kb < 0 || ka >= n || kb >= n) break;
              if (T.Vz[ka] <= 0.04 || T.Vz[kb] <= 0.04) continue;
              ctx.strokeStyle = 'rgba(' + col + ',' + (0.95 * (1 - h / 9)).toFixed(3) + ')'; ctx.lineWidth = (3 - h * 0.2) * dpr;
              ctx.beginPath(); ctx.moveTo(T.X[ka], T.Y[ka]); ctx.lineTo(T.X[kb], T.Y[kb]); ctx.stroke();
            }
            if (T.Vz[k0] > 0.04) {
              gr = ctx.createRadialGradient(T.X[k0], T.Y[k0], 0, T.X[k0], T.Y[k0], 12 * dpr);
              gr.addColorStop(0, 'rgba(' + col + ',0.8)'); gr.addColorStop(1, 'rgba(' + col + ',0)');
              ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(T.X[k0], T.Y[k0], 12 * dpr, 0, 7); ctx.fill();
            }
            ctx.globalCompositeOperation = 'source-over'; ctx.lineCap = 'butt';
          }
        }
        // processor chips: translucent wire-mesh boxes set back behind the head, turning with it
        const hx = 0.17, hy = 0.15, hz = 0.17, CY = 1.58, ZC = tr.zc;
        const FACES = [[[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]], [[1, 0, 0], [0, 0, 0], [0, 1, 0], [1, 1, 0]], [[1, 0, 1], [1, 0, 0], [1, 1, 0], [1, 1, 1]], [[0, 0, 0], [0, 0, 1], [0, 1, 1], [0, 1, 0]], [[0, 1, 1], [1, 1, 1], [1, 1, 0], [0, 1, 0]], [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]]];
        const order = yaw > 0 ? [2, 1, 0] : [0, 1, 2], GN = 4;
        ctx.lineJoin = 'round';
        for (let oi = 0; oi < 3; oi++) {
          const c = order[oi], X0 = tr.chips[c];
          ctx.strokeStyle = 'rgba(214,196,255,0.85)'; ctx.lineWidth = 1.4 * dpr; ctx.beginPath();
          for (let k = 0; k < 4; k++) {
            const yy = CY + (k - 1.5) * 0.065, xx = X0 + (k - 1.5) * 0.075;
            for (let sd = -1; sd <= 1; sd += 2) { proj(X0 + sd * hx, yy, ZC, q0); ctx.moveTo(q0[0], q0[1]); proj(X0 + sd * (hx + 0.055), yy, ZC, q0); ctx.lineTo(q0[0], q0[1]); }
            proj(xx, CY + hy, ZC, q0); ctx.moveTo(q0[0], q0[1]); proj(xx, CY + hy + 0.045, ZC, q0); ctx.lineTo(q0[0], q0[1]);
          }
          ctx.stroke();
          const PS = [], FR = [];
          for (let f = 0; f < 6; f++) {
            const pp = [];
            for (let v = 0; v < 4; v++) { const b = FACES[f][v]; proj(X0 + (b[0] * 2 - 1) * hx, CY + (b[1] * 2 - 1) * hy, ZC + (b[2] * 2 - 1) * hz, q0); pp.push([q0[0], q0[1]]); }
            let ar = 0; for (let v = 0; v < 4; v++) { const a = pp[v], b = pp[(v + 1) % 4]; ar += a[0] * b[1] - b[0] * a[1]; }
            PS.push(pp); FR.push(ar < 0);
          }
          for (let ps = 0; ps < 2; ps++) for (let f = 0; f < 6; f++) {
            if (FR[f] !== (ps === 1)) continue;
            const pp = PS[f], front = ps === 1;
            ctx.beginPath(); ctx.moveTo(pp[0][0], pp[0][1]); for (let v = 1; v < 4; v++) ctx.lineTo(pp[v][0], pp[v][1]); ctx.closePath();
            ctx.fillStyle = front ? 'rgba(150,115,255,0.13)' : 'rgba(150,115,255,0.05)'; ctx.fill();
            // mesh lines across the face
            ctx.beginPath();
            for (let g = 1; g < GN; g++) {
              const t = g / GN;
              ctx.moveTo(pp[0][0] + (pp[1][0] - pp[0][0]) * t, pp[0][1] + (pp[1][1] - pp[0][1]) * t); ctx.lineTo(pp[3][0] + (pp[2][0] - pp[3][0]) * t, pp[3][1] + (pp[2][1] - pp[3][1]) * t);
              ctx.moveTo(pp[0][0] + (pp[3][0] - pp[0][0]) * t, pp[0][1] + (pp[3][1] - pp[0][1]) * t); ctx.lineTo(pp[1][0] + (pp[2][0] - pp[1][0]) * t, pp[1][1] + (pp[2][1] - pp[1][1]) * t);
            }
            ctx.strokeStyle = front ? 'rgba(201,179,255,0.34)' : 'rgba(201,179,255,0.14)'; ctx.lineWidth = 0.8 * dpr; ctx.stroke();
            ctx.beginPath(); ctx.moveTo(pp[0][0], pp[0][1]); for (let v = 1; v < 4; v++) ctx.lineTo(pp[v][0], pp[v][1]); ctx.closePath();
            ctx.strokeStyle = front ? 'rgba(201,179,255,0.34)' : 'rgba(201,179,255,0.14)'; ctx.lineWidth = 0.8 * dpr; ctx.stroke();
          }
          const fp = PS[0];
          if (FR[0]) {
            const Cx = (fp[0][0] + fp[1][0] + fp[2][0] + fp[3][0]) / 4, Cy = (fp[0][1] + fp[1][1] + fp[2][1] + fp[3][1]) / 4;
            const Ux = (fp[1][0] + fp[2][0] - fp[0][0] - fp[3][0]) / 4, Uy = (fp[1][1] + fp[2][1] - fp[0][1] - fp[3][1]) / 4;
            const Vx = (fp[0][0] + fp[1][0] - fp[2][0] - fp[3][0]) / 4, Vy = (fp[0][1] + fp[1][1] - fp[2][1] - fp[3][1]) / 4;
            const sH = hx / hy;
            ctx.save(); ctx.setTransform(Ux / 20, Uy / 20, Vx / 20 * sH, Vy / 20 * sH, Cx, Cy);
            const lw = 20 / (Math.hypot(Vx, Vy) * sH || 1);
            ctx.strokeStyle = '#FFFFFF'; ctx.fillStyle = '#FFFFFF'; ctx.lineWidth = 1.8 * dpr * lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
            ctx.shadowColor = 'rgba(190,160,255,0.9)'; ctx.shadowBlur = 8 * dpr;
            ctx.scale(0.9, 0.9); icon(c); ctx.restore(); ctx.lineCap = 'butt';
          }
          proj(X0, CY + hy + 0.16, ZC, q0);
          ctx.font = '500 ' + Math.round((narrow ? 9.5 : 11.5) * dpr) + "px 'JetBrains Mono', ui-monospace, Menlo, monospace"; ctx.textAlign = 'center';
          ctx.fillStyle = 'rgba(233,224,255,0.95)'; ctx.fillText(labels[c], q0[0], q0[1]);
        }
      };
      if (!still) { requestAnimationFrame(draw); return; }
      // Reduced motion: a single frame, redrawn only when the layout or fonts change.
      const redraw = () => requestAnimationFrame(() => draw(0));
      redraw();
      window.addEventListener('resize', redraw);
      window.addEventListener('scroll', redraw, { passive: true });
      if (document.fonts) document.fonts.ready.then(redraw);
    }
  }

  const canvas = document.querySelector('[data-kai-head]');
  if (!canvas) return;
  const head = new KaiHead(canvas);
  fetch(canvas.dataset.mesh)
    .then((response) => { if (!response.ok) throw new Error(response.status); return response.arrayBuffer(); })
    .then((buffer) => { head.buffer = buffer; })
    .catch(() => {})
    .finally(() => head.startHead());
})();
