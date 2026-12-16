/** Particles on large screens; phones and small tablets get fewer. */
export const PARTICLE_COUNT = 9000
export const PARTICLE_COUNT_SMALL = 4000
const SPHERE_RADIUS = 2.0

/** Horizontal offset of the cloud for each section, so it sits beside the text. */
export const SHAPE_OFFSETS = [3.0, -3.0, 2.6, -3.2, 0, 0]

type Point = [x: number, y: number, z: number]
/** A weighted piece of a composed shape. */
type Part = [weight: number, at: () => Point]

const rand = Math.random
const TAU = Math.PI * 2

const build = (n: number, at: (i: number) => Point, scale = 1) => {
  const out = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) {
    const [x, y, z] = at(i)
    out.set([x * scale, y * scale, z * scale], i * 3)
  }
  return out
}

/** Shape made of several pieces: each particle lands on one, by weight. */
const compose = (n: number, parts: Part[], scale = 1) => {
  const total = parts.reduce((sum, [weight]) => sum + weight, 0)
  const blur = () => (rand() - 0.5) * 0.05
  return build(
    n,
    () => {
      let pick = rand() * total
      let at = parts[0][1]
      for (const [weight, partAt] of parts) {
        at = partAt
        if ((pick -= weight) <= 0) break
      }
      const [x, y, z] = at()
      return [x + blur(), y + blur(), z + blur()]
    },
    scale,
  )
}

const shift = ([x, y, z]: Point, dx: number, dy: number, dz = 0): Point => [
  x + dx,
  y + dy,
  z + dz,
]

const onSphere = (radius: number): Point => {
  const y = rand() * 2 - 1
  const r = Math.sqrt(1 - y * y)
  const a = rand() * TAU
  return [Math.cos(a) * r * radius, y * radius, Math.sin(a) * r * radius]
}

/** On the surface of a box, more often on its edges so it reads as a box. */
const onBox = (w: number, h: number, d: number): Point => {
  const size = [w, h, d]
  const p: Point = [(rand() - 0.5) * w, (rand() - 0.5) * h, (rand() - 0.5) * d]
  const axis = Math.floor(rand() * 3)
  const edge = rand() < 0.55
  for (let a = 0; a < 3; a++) {
    // an edge runs along one axis, a face is flat on one
    if (edge ? a !== axis : a === axis)
      p[a] = (rand() < 0.5 ? -0.5 : 0.5) * size[a]
  }
  return p
}

const onSegment = (from: Point, to: Point): Point => {
  const t = rand()
  return [
    from[0] + (to[0] - from[0]) * t,
    from[1] + (to[1] - from[1]) * t,
    from[2] + (to[2] - from[2]) * t,
  ]
}

/** Circle facing the viewer. */
const onRing = (radius: number, cx: number, cy: number, cz = 0): Point => {
  const a = rand() * TAU
  return [cx + Math.cos(a) * radius, cy + Math.sin(a) * radius, cz]
}

/** Head and shoulders of a person, as in a profile icon. */
const personParts = (cx: number): Part[] => [
  [17, () => shift(onSphere(0.7), cx, 1.05)],
  [
    25,
    () => {
      const [x, y, z] = onSphere(1)
      return [cx + x * 1.35, -1.75 + Math.abs(y) * 1.5, z * 0.7]
    },
  ],
]

/** Head and shoulders of a robot: square head, eyes, mouth, antenna. */
const robotParts = (cx: number): Part[] => [
  [20, () => shift(onBox(1.5, 1.2, 1.2), cx, 1.0)],
  [3, () => onRing(0.17, cx - 0.35, 1.12, 0.62)],
  [3, () => onRing(0.17, cx + 0.35, 1.12, 0.62)],
  [2, () => onSegment([cx - 0.3, 0.68, 0.62], [cx + 0.3, 0.68, 0.62])],
  [2, () => onSegment([cx, 1.6, 0], [cx, 2.05, 0])],
  [2, () => shift(onSphere(0.11), cx, 2.14)],
  [2, () => shift(onBox(0.4, 0.65, 0.4), cx, 0.075)],
  [21, () => shift(onBox(2.3, 1.5, 1.0), cx, -1.0)],
]

/** Sphere (Fibonacci lattice). */
const sphere = (n: number) =>
  build(
    n,
    (i) => {
      const y = 1 - (i / (n - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      const th = i * 2.399963
      return [Math.cos(th) * r, y, Math.sin(th) * r]
    },
    SPHERE_RADIUS,
  )

/** A person and a robot side by side, with a signal running between them. */
const personAndRobot = (n: number) =>
  compose(
    n,
    [
      ...personParts(-1.75),
      ...robotParts(1.75),
      [
        5,
        () => {
          const x = (rand() - 0.5) * 1.6
          return [x, 1.05 + Math.sin(x * 9) * 0.14, 0]
        },
      ],
    ],
    0.76,
  )

/** Layered network: nodes joined to every node of the next layer. */
const network = (n: number) => {
  const layers = [3, 5, 5, 3]
  const nodes: Point[][] = layers.map((size, layer) =>
    Array.from({ length: size }, (_, j): Point => [
      (layer - (layers.length - 1) / 2) * 1.6,
      (j - (size - 1) / 2) * 0.95,
      ((j + layer) % 2 ? 0.45 : -0.45) * (size > 3 ? 1 : 0.4),
    ]),
  )
  const edges: [Point, Point][] = []
  for (let layer = 0; layer < nodes.length - 1; layer++) {
    for (const from of nodes[layer]) {
      for (const to of nodes[layer + 1]) edges.push([from, to])
    }
  }
  const all = nodes.flat()
  return compose(
    n,
    [
      [45, () => shift(onSphere(0.2), ...all[Math.floor(rand() * all.length)])],
      [55, () => onSegment(...edges[Math.floor(rand() * edges.length)])],
    ],
    0.9,
  )
}

/** An open book seen from the front: two curved pages with lines of text. */
const book = (n: number) => {
  const W = 2.2
  const H = 1.45
  // a point of the right or left page; u goes from the spine (0) to the edge (1)
  const onPage = (u: number, y: number, side: number): Point => [
    side * u * W,
    y + Math.sin(Math.pow(u, 0.6) * Math.PI) * 0.38,
    u * 0.7,
  ]
  const side = () => (rand() < 0.5 ? -1 : 1)
  const LINES = 6
  return compose(n, [
    [16, () => onPage(rand(), H, side())],
    [16, () => onPage(rand(), -H, side())],
    // the pages underneath
    [12, () => shift(onPage(rand(), -H, side()), 0, -0.16)],
    [14, () => onPage(1, (rand() * 2 - 1) * H, side())],
    [9, () => onPage(0, (rand() * 2 - 1) * H, 1)],
    [10, () => onPage(rand(), (rand() * 2 - 1) * H, side())],
    [
      30,
      () => {
        const line = Math.floor(rand() * LINES)
        // the last line of a paragraph is shorter
        const length = line % 3 === 2 ? 0.4 : 0.7
        const s = side()
        const t = rand() * length
        // text runs left to right: from the edge on the left page
        const u = s > 0 ? 0.15 + t : 0.85 - t
        return onPage(u, H * (0.72 - (line * 1.44) / (LINES - 1)), s)
      },
    ],
  ])
}

/** A winding path that climbs from left to right, with a stop per milestone. */
const path = (n: number) => {
  const STOPS = 9
  const at = (t: number): Point => [
    (t - 0.5) * 9.5,
    (t - 0.5) * 2.6 + Math.sin(t * Math.PI * 3) * 0.7,
    Math.cos(t * Math.PI * 3) * 1.0,
  ]
  const stop = (radius: number, index: number) =>
    shift(onSphere(radius), ...at((index + 0.5) / STOPS))
  return compose(n, [
    [55, () => at(rand())],
    [35, () => stop(0.26, Math.floor(rand() * (STOPS - 1)))],
    // the last stop is today: bigger
    [10, () => stop(0.48, STOPS - 1)],
  ])
}

/**
 * Particles arranged as a written text, read back from a canvas. The text is
 * scaled to fit `maxWidth` x `maxHeight`, in world units.
 */
const textShape = (n: number, text: string, maxWidth = 4.6, maxHeight = 3) => {
  const W = 720
  const H = 260
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  if (!ctx) return sphere(n)
  const font = (size: number) => `700 ${size}px Poppins, sans-serif`
  ctx.font = font(190)
  const width = ctx.measureText(text).width
  ctx.font = font(Math.min(190, (190 * (W - 40)) / width))
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = '#fff'
  ctx.fillText(text, W / 2, H / 2)

  const { data } = ctx.getImageData(0, 0, W, H)
  const filled: number[] = []
  let left = W
  let right = 0
  let top = H
  let bottom = 0
  for (let y = 0; y < H; y += 2) {
    for (let x = 0; x < W; x += 2) {
      if (data[(y * W + x) * 4 + 3] < 128) continue
      filled.push(x, y)
      left = Math.min(left, x)
      right = Math.max(right, x)
      top = Math.min(top, y)
      bottom = Math.max(bottom, y)
    }
  }
  // nothing drawable (only spaces, or glyphs the font does not have)
  if (filled.length === 0) return sphere(n)

  const scale = Math.min(
    maxWidth / Math.max(1, right - left),
    maxHeight / Math.max(1, bottom - top),
  )
  return build(n, () => {
    const j = Math.floor((rand() * filled.length) / 2) * 2
    return [
      (filled[j] + rand() * 2 - (left + right) / 2) * scale,
      -(filled[j + 1] + rand() * 2 - (top + bottom) / 2) * scale,
      (rand() - 0.5) * 0.3,
    ]
  })
}

export type SectionShape = {
  points: Float32Array
  /** Keeps its front to the viewer instead of spinning. */
  facing: boolean
}

/**
 * One shape per page section, in order: a sphere, a person and a robot (who I
 * am), a network (skills), an open book (research), a climbing path (experience
 * and education) and an at sign (contacts).
 */
export const buildShapes = (n: number): SectionShape[] => [
  { points: sphere(n), facing: false },
  { points: personAndRobot(n), facing: true },
  { points: network(n), facing: true },
  { points: book(n), facing: true },
  { points: path(n), facing: true },
  { points: textShape(n, '@', 4.6, 4.6), facing: true },
]
