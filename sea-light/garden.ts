import { batch, randomSequence } from './scene'

// The GLB retains the names of the Geometry Nodes corals but no renderable
// primitives. Grow a small set of ribbon meshes on the ledges instead.
export function garden(device: GPUDevice) {
  const r = randomSequence(918)
  const verts: number[] = [],
    faces: number[] = []
  // Position in the 1.56:1 composition, depth, then pigment and blade coordinates.
  function strip(
    count: number,
    z: number,
    species: number,
    shade: number,
    phase: number,
    sample: (u: number) => [number, number, number, number, number],
  ) {
    for (let i = 0; i <= count; i++) {
      const t = i / count,
        [x, y, wx, wy, age] = sample(t),
        j = verts.length / 10
      for (const side of [-1, 1])
        verts.push(x + wx * side, y + wy * side, z, shade, phase, age, t, side, species, 0)
      if (i) faces.push(j - 2, j - 1, j, j, j - 1, j + 1)
    }
  }
  function blade(
    x: number,
    y: number,
    z: number,
    length: number,
    angle: number,
    curl: number,
    width: number,
    phase: number,
    shade: number,
    age: number,
  ) {
    const twist = 4 + r() * 4,
      wave = r() * 7
    strip(18, z, 0, shade, phase, (t) => {
      const a = angle + curl * t + 0.092 * Math.sin(t * 6 + wave)
      const w =
        width *
        Math.pow(Math.sin(Math.PI * t), 0.62) *
        (0.68 + 0.32 * Math.cos(t * twist + wave)) *
        (0.86 + r() * 0.28)
      return [
        x + length * t * Math.sin(a),
        y + length * t * Math.cos(a),
        w * Math.cos(a),
        -w * Math.sin(a),
        age + t * length,
      ]
    })
  }
  function kelp(x: number, y: number, z: number, length: number, lean: number, shade: number) {
    const phase = r() * 7,
      sway = 0.045 + r() * 0.043,
      freq = 5 + r() * 3
    function stem(t: number) {
      return x + length * t * (lean + sway * Math.sin(t * freq + phase))
    }
    strip(28, z, 0, shade * 0.68, phase, (t) => [
      stem(t),
      y + t * length,
      0.005 * length * (1.1 - t),
      0,
      length * t,
    ])
    const n = 15 + Math.floor(length * 20)
    for (let i = 0; i < n; i++) {
      const t = (i + r() * 0.7) / n,
        side = i % 2 ? 1 : -1
      const len = length * (0.125 + r() * 0.17) * (0.85 + 0.24 * Math.sin(t * 3.14))
      const curl = side * (r() - 0.76) * 1.05
      const angle = lean + side * (0.62 + r() * 0.73) * (1 - 0.66 * t * t)
      blade(
        stem(t),
        y + length * t,
        z - r() * 0.002,
        len,
        angle,
        curl,
        len * (0.058 + r() * 0.066),
        phase,
        shade * (0.4 + 0.87 * r()),
        length * t,
      )
    }
  }
  function tuft(x: number, y: number, z: number, size: number, shade: number) {
    const phase = r() * 6
    for (let i = 0; i < 20; i++) {
      const len = size * (0.32 + r() * 0.78)
      blade(
        x + (r() - 0.5) * size * 0.46,
        y,
        z - r() * 0.002,
        len,
        (r() - 0.5) * 2.5,
        (r() - 0.5) * 1.55,
        len * (0.048 + r() * 0.061),
        phase,
        shade * (0.32 + 0.92 * r()),
        0,
      )
    }
  }
  function coral(x: number, y: number, z: number, size: number, pigment: number) {
    const phase = r() * 6
    function branch(x: number, y: number, angle: number, length: number, k: number) {
      const bend = (r() - 0.5) * 1.1,
        shade = pigment * (0.6 + r() * 0.7),
        thick = 0.0044 * size * (k + 2)
      const depth = z + r() * 0.013
      function point(t: number) {
        const a = angle + bend * t
        return [x + length * t * Math.sin(a), y + length * t * Math.cos(a)]
      }
      strip(5, depth, 1, shade, phase, (t) => {
        const [px, py] = point(t),
          a = angle + bend * t,
          w = thick * (1.1 - 0.4 * t + 0.26 * r()) * (k === 0 ? 1.6 : 1)
        return [px, py, w * Math.cos(a), -w * Math.sin(a), (py - y) / size + 1 - k / 5]
      })
      if (k === 0) {
        const [tipX, tipY] = point(1),
          radius = thick * (1.5 + Math.abs(Math.sin(tipY * 420)))
        strip(6, depth - 0.001, 2, shade, phase, (t) => [
          tipX,
          tipY + radius * (2 * t - 1),
          radius * Math.sqrt(4 * t * (1 - t)),
          0,
          1,
        ])
        return
      }
      for (const side of [-1, 1]) {
        const [px, py] = point(0.66 + 0.34 * r())
        branch(
          px,
          py,
          0.72 * angle + side * (0.31 + r() * 0.74) + bend * 0.45,
          length * (0.63 + r() * 0.31),
          k - 1,
        )
      }
    }
    for (let i = -3; i <= 3; i++) branch(x, y, i * 0.43, size * (0.25 + 0.18 * r()), 5)
  }
  // Silhouettes past the sun shafts.
  for (let i = 0; i < 25; i++) {
    const x = r() * 0.63 - 0.28
    tuft(x, -0.31 - 0.15 * x, 5, 0.022 + r() * 0.054, 0.49)
  }
  for (const side of [-1, 1]) {
    for (let i = 0; i < 9; i++) {
      const x = (0.711 + r() * 0.22) * side
      kelp(x, -0.48, 2.87, 0.25 + r() * (side > 0 ? 0.255 : 0.45), -side * r() * 0.22, 0.56)
    }
  }
  for (let i = 0; i < 14; i++) tuft(-0.8 + r() * 0.18, 0.225 + r() * 0.017, 3.05, 0.016 + r() * 0.062, 0.75)
  for (let i = 0; i < 15; i++) tuft(0.71 + r() * 0.113, -0.017 + r() * 0.034, 1.96, 0.02 + r() * 0.079, 0.89)
  for (let i = 0; i < 20; i++) {
    const t = r()
    tuft(-0.79 + t * 0.39, -0.292 - t * 0.118, 1.19, 0.031 + r() * 0.092, 0.86)
    tuft(0.46 + t * 0.32, -0.438 + t * 0.081, 1.04, 0.046 + r() * 0.072, 1)
  }
  coral(-0.52, -0.381, 1.08, 0.097, 0.9)
  coral(-0.64, -0.333, 1.09, 0.079, -0.77)
  coral(0.535, -0.426, 1.01, 0.171, -0.86)
  coral(0.611, -0.418, 1.02, 0.112, 1)
  coral(0.448, -0.45, 0.965, 0.085, 0.92)
  for (let i = 0; i < 5; i++) {
    kelp(-0.85 + 0.15 * r(), -0.59, 0.89, 0.28 + 0.25 * r(), 0.39 * r(), 0.95)
    kelp(0.845 - 0.106 * r(), -0.585, 0.82, 0.28 + 0.33 * r(), -0.24 * r(), 0.95)
  }
  for (let i = 0; i < 25; i++) {
    const side = i % 2 ? 1 : -1
    tuft((0.24 + r() * 0.53) * side, -0.566, 0.74, r() * 0.13 + 0.075, 0.65)
  }
  // Low plate corals cover the base of the branches.
  for (const [cx, cy, z] of [
    [-0.54, -0.39, 1.02],
    [0.59, -0.431, 0.92],
    [0.45, -0.465, 0.89],
  ]) {
    for (let i = 0; i < 42; i++) {
      const length = 0.012 + 0.034 * r(),
        x = cx + (r() - 0.5) * 0.188,
        y = cy + 0.025 * r() - (0.048 * i) / 42
      const a = 0.42 * (r() - 0.5),
        shade = r(),
        phase = 6 * r()
      strip(19, z - i * 0.0006, 3, shade, phase, (t) => {
        const w = length * (0.18 + 0.05 * r()) * Math.sqrt(t * (1 - t) * 4)
        const dy = length * (a * (2 * t - 1) + 0.18 * Math.sin(t * 4 + phase))
        return [x + length * (2 * t - 1), y + dy, 0, w, 0]
      })
    }
  }
  return batch(device, new Float32Array(verts), new Uint32Array(faces), [[0, 0, 0, 0, 0, 0, 0, 0]])
}
