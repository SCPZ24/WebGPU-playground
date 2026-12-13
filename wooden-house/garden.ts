// Supplement Blender's proxy foliage with seeded, world-space brush shapes.
// Material 64+ uses the two UV channels for a gradient and a per-leaf tint.
type Point = [number, number, number]
const tau = 2 * Math.PI
function add(a: Point, b: Point, s = 1): Point {
  return [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s]
}

export function garden(vertices: number[], indices: number[]) {
  let seed = 172
  const rand = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) | 0) >>> 0) / 4294967296
  const signed = () => rand() * 2 - 1
  function vertex(p: Point, m: number, u: number, v: number) {
    vertices.push(...p, 0, 1, 0, u, v, m)
  }
  function blade(p: Point, d: Point, side: Point, m: number, shade: number, bend = 0) {
    const i = vertices.length / 9
    const mid = add(p, d, m === 64 ? 0.33 : 0.41)
    mid[1] += bend
    vertex(p, m, 0, shade)
    if (m !== 64 && m !== 65) {
      // A taper with a folded midrib. Ivy has a notched base, petals a broad tip.
      const leaf = m >= 70
      const a = add(p, d, m === 70 ? 0.01 : leaf ? 0.22 : 0.57)
      const b = add(p, d, leaf ? 0.54 : 0.88)
      a[1] += bend
      b[1] += bend * 0.4
      vertex(add(a, side, 0.84), m, 0.35, shade)
      vertex(add(b, side, leaf ? 0.76 : 0.65), m, 0.78, shade)
      vertex(add(p, d), m, 1, shade)
      vertex(add(b, side, leaf ? -0.76 : -0.65), m, 0.57, shade)
      vertex(add(a, side, -0.84), m, 0.12, shade)
      indices.push(i, i + 1, i + 2, i, i + 2, i + 3, i, i + 3, i + 4, i, i + 4, i + 5)
    } else {
      vertex(add(mid, side), m, 0.45, shade)
      vertex(add(p, d), m, 1, shade)
      vertex(add(mid, side, -1), m, 0.65, shade)
      indices.push(i, i + 1, i + 2, i, i + 2, i + 3)
    }
  }
  function twig(a: Point, b: Point, r: number) {
    const i = vertices.length / 9
    for (const p of [a, b]) {
      vertex(add(p, [r, 0, 0]), 65, 1, 0.2)
      vertex(add(p, [-r, 0, 0]), 65, 0, 0.2)
    }
    indices.push(i, i + 1, i + 2, i + 1, i + 2, i + 3)
  }
  function flower(root: Point, h: number, size: number, color: number) {
    const top = add(root, [h * signed() * 0.46, h, h * signed() * 0.19])
    const fold = 0.3 + rand() * 0.67,
      rotation = rand() * tau
    twig(root, top, 0.00115)
    for (let j = 0; j < 4; j++) {
      const s = (0.01 + rand() * 0.037) * (j % 2 ? 1 : -1)
      blade(
        add(root, add(top, root, -1), rand() * 0.67),
        [s, rand() * 0.035, s * signed()],
        [0, 0.005, 0.006],
        65,
        rand(),
      )
    }
    for (let j = 0; j < 9; j++) {
      const a = (j * tau) / 9 + rotation,
        x = Math.cos(a) * size,
        y = Math.sin(a) * size
      blade(
        top,
        [x, y * fold + 0.16 * size, -y * (1 - fold) + 0.2 * size],
        [-y * 0.34, x * 0.36 * fold, -x * 0.36 * (1 - fold)],
        color,
        rand(),
      )
    }
    const disc = add(top, [0, 0, size * 0.17])
    blade(add(disc, [0, -size * 0.38, 0]), [0, size * 0.78, 0], [size * 0.46, 0, 0], 69, 0.6)
  }
  function tuft(root: Point, h: number, count: number) {
    for (let j = 0; j < count; j++) {
      const angle = rand() * tau,
        len = h * (0.32 + 0.68 * rand()),
        w = len * (0.009 + 0.024 * rand())
      const p = add(root, [signed() * 0.027, 0, signed() * 0.025])
      const a = Math.sin(angle),
        b = Math.cos(angle)
      blade(
        p,
        [a * len * 0.67, len * (0.48 + rand() * 0.52), b * len * 0.58],
        [w * b, w * 0.1, w * a],
        64,
        rand(),
        len * 0.17,
      )
    }
  }
  function ivy(p: Point, len: number) {
    const drift = signed() * 0.014
    for (let k = 0; k < len; k++) {
      const next = add(p, [drift + signed() * 0.018, -0.026, 0.007 + signed() * 0.007])
      twig(p, next, 0.0018)
      const s = (0.026 + rand() * 0.046) * (1 - (0.5 * k) / len),
        side = k % 2 ? 1 : -1
      const x = side * (0.26 + rand() * 0.7)
      blade(p, [s * x, -s, 0.02], [s * 0.55, s * 0.55 * x, 0.009], 70, rand(), 0.003)
      p = next
    }
  }
  for (let i = 0; i < 78; i++) {
    const x = 2.18 + rand() * 0.555,
      z = -1.19 - rand() * 0.47
    const h = 3.535 - 0.05 * Math.abs(x - 2.44)
    const len = 0.084 + 0.195 * Math.pow(Math.sin((x - 2.09) * 6), 2) * rand()
    tuft([x, h, z], len, 22)
    if (i % 2 === 0)
      flower(
        [x, h, z],
        len + 0.024 + rand() * 0.119,
        0.012 + 0.015 * rand(),
        i % 10 === 0 ? 68 : i % 6 === 0 ? 67 : 66,
      )
  }
  for (let i = 0; i < 34; i++) {
    const x = 2.23 + rand() * 0.48
    const len = (0.25 + rand()) * (1.25 - (x - 2.23) * 2)
    ivy([x, 3.56 + rand() * 0.035, -1.1 + signed() * 0.012], 3 + Math.floor(len * 18))
    tuft([x, 3.525, -1.145], 0.06 + rand() * 0.071, 18)
  }
  for (let i = 0; i < 100; i++) {
    const x = 3.99 + rand() * 1.08,
      z = -1.93 - (x - 4) * 1.11
    const y = 3.57 + 0.123 * (x - 4)
    tuft([x, y - 0.03, z - rand() * 0.35], 0.12 + rand() * 0.23, 28)
    if (i % 3 === 0)
      flower([x, y, z - 0.14], 0.14 + rand() * 0.27, 0.01 + rand() * 0.019, i % 4 === 0 ? 67 : 66)
    if (i % 2 === 0) ivy([x, y + 0.015, z + 0.05], 4 + Math.floor((x - 3.96) * rand() * 27))
  }
  for (let i = 0; i < 62; i++) {
    const x = 2.71 + rand() * 1.34
    const z = -1.1 - Math.pow(x - 2.76, 1.44) * 0.62
    if (x < 2.93 || x > 3.79 || Math.abs(x - 3.28) < 0.044) {
      tuft([x, 3.504 + 0.032 * (x - 2.76), z - 0.125], 0.036 + rand() * 0.065, 11)
      if (i % 3 === 0 && x < 3.18) ivy([x, 3.535 + 0.04 * (x - 2.76), z + 0.04], 2 + Math.floor(rand() * 6))
    }
  }
  // Irregular sprays of pointed leaves, lighter near the outer crown.
  function crown(center: Point, extent: Point, count: number) {
    for (let k = 0; k < count; k++) {
      const a = rand() * tau,
        r = Math.sqrt(rand()),
        h = signed() * Math.sqrt(1 - r * r)
      const p = add(center, [extent[0] * r * Math.cos(a), h * extent[1], extent[2] * r * Math.sin(a)])
      const value = 0.45 + 0.46 * h + 0.14 * signed() - 0.21 * r * Math.cos(a)
      for (let i = 0; i < 21; i++) {
        const theta = rand() * tau,
          s = (0.062 + 0.11 * rand()) * extent[1]
        const x = Math.cos(theta) * s,
          y = Math.sin(theta) * s
        const base = add(p, [signed() * s, signed() * s, signed() * s])
        blade(
          base,
          [x, y * 0.8 - s * 0.28, s * signed()],
          [-y * 0.29, x * 0.25, s * 0.14],
          71,
          value + 0.17 * signed(),
        )
      }
    }
  }
  crown([6.5, 5.42, -6.6], [1.37, 1.16, 1.2], 760)
  crown([5.91, 6.65, -6.25], [1.91, 1.06, 1.32], 870)
  crown([4.92, 7.08, -6.3], [1.65, 0.82, 1.1], 625)
  crown([6.77, 4.22, -5.89], [1.07, 0.81, 1.12], 530)
  crown([-3.24, 2.38, -5.39], [2.53, 0.99, 1.27], 1250)
  crown([-1.88, 2.62, -5.12], [1.12, 0.64, 1.1], 560)
  // The vertex shader advects each of these little shapes as a unit.
  const shadowCount = indices.length
  for (let k = 0; k < 240; k++) {
    const leaf = k < 32,
      s = leaf ? 0.012 + 0.022 * rand() : 0.001 + 0.0035 * rand()
    blade([-s, 0, 0], [2 * s, 0, 0], [0, s * (leaf ? 0.37 : 1.1), 0], leaf ? 72 : 73, rand())
  }
  // Lower banks fill the edges of the open set during a camera orbit.
  crown([6.78, 3.27, -5.1], [1.32, 1.2, 1.2], 780)
  crown([7.94, 3.81, -5.72], [1.74, 1.27, 1.35], 850)
  crown([0.93, 2.81, -3.92], [1.86, 0.73, 1.07], 890)
  return shadowCount
}
