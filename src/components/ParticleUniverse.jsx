
// import { useEffect, useRef } from "react";
// import Phaser from "phaser";

// export default function ParticleUniverse({ formation = "network" }) {
//   const containerRef = useRef(null);
//   const gameRef = useRef(null);

//   useEffect(() => {
//     if (!containerRef.current) return;

//     const initialFormation = formation;

//     class ParticleScene extends Phaser.Scene {
//       constructor() {
//         super("ParticleScene");

//         this.particles = [];
//         this.networkGraphics = null;
//         this.formation = "network";
//         this.phase = 0;
//       }

//       create() {
//         this.networkGraphics = this.add.graphics();
//         this.networkGraphics.setDepth(0);

//         const width = this.scale.width;
//         const height = this.scale.height;

//         const count = width < 600 ? 100 : 220;

//         for (let i = 0; i < count; i++) {
//           const isOrange = Math.random() > 0.42;

//           const particle = this.add.circle(
//             Math.random() * width,
//             Math.random() * height,
//             Math.random() * 1.8 + 1,
//             isOrange ? 0xEB5C29 : 0xFFFFFF,
//             Math.random() * 0.45 + 0.45
//           );

//           particle.setBlendMode(Phaser.BlendModes.ADD);

//           this.particles.push({
//             object: particle,
//             x: particle.x,
//             y: particle.y,
//             vx: 0,
//             vy: 0,
//             targetX: particle.x,
//             targetY: particle.y,
//             phase: Math.random() * Math.PI * 2,
//             baseScale: particle.scaleX,
//           });
//         }

//         this.setFormation(initialFormation);

//         this.input.on("pointerdown", (pointer) => {
//           this.particles.forEach((p) => {
//             const dx = p.x - pointer.x;
//             const dy = p.y - pointer.y;
//             const distance = Math.hypot(dx, dy);

//             if (distance < 180 && distance > 0) {
//               const force = (180 - distance) / 180;

//               p.vx += (dx / distance) * force * 5;
//               p.vy += (dy / distance) * force * 5;
//             }
//           });
//         });

//         this.scale.on("resize", () => {
//           this.setFormation(this.formation);
//         });
//       }

//       addLine(points, samples = 25, output = []) {
//         for (let i = 0; i < points.length - 1; i++) {
//           const a = points[i];
//           const b = points[i + 1];

//           for (let j = 0; j < samples; j++) {
//             const t = j / samples;

//             output.push({
//               x: a[0] + (b[0] - a[0]) * t,
//               y: a[1] + (b[1] - a[1]) * t,
//             });
//           }
//         }

//         const last = points[points.length - 1];

//         output.push({
//           x: last[0],
//           y: last[1],
//         });

//         return output;
//       }

//       addCircle(cx, cy, rx, ry, samples = 40, output = []) {
//         for (let i = 0; i < samples; i++) {
//           const angle = (i / samples) * Math.PI * 2;

//           output.push({
//             x: cx + Math.cos(angle) * rx,
//             y: cy + Math.sin(angle) * ry,
//           });
//         }

//         return output;
//       }

//       addRectangle(x, y, w, h, output = []) {
//         return this.addLine(
//           [
//             [x, y],
//             [x + w, y],
//             [x + w, y + h],
//             [x, y + h],
//             [x, y],
//           ],
//           24,
//           output
//         );
//       }

// addBezier(p0, p1, p2, p3, samples = 30, output = []) {
//   for (let i = 0; i <= samples; i++) {
//     const t = i / samples;
//     const mt = 1 - t;

//     const x =
//       mt ** 3 * p0[0] +
//       3 * mt ** 2 * t * p1[0] +
//       3 * mt * t ** 2 * p2[0] +
//       t ** 3 * p3[0];

//     const y =
//       mt ** 3 * p0[1] +
//       3 * mt ** 2 * t * p1[1] +
//       3 * mt * t ** 2 * p2[1] +
//       t ** 3 * p3[1];

//     output.push({ x, y });
//   }

//   return output;
// }


//       buildFormation(name) {
//         const points = [];

//         switch (name) {
//           case "website": {
//             // Laptop display
//             this.addRectangle(0.30, 0.20, 0.40, 0.43, points);

//             // Browser header
//             this.addLine(
//               [[0.30, 0.29], [0.70, 0.29]],
//               25,
//               points
//             );

//             // Browser controls
//             this.addCircle(0.34, 0.245, 0.008, 0.008, 10, points);
//             this.addCircle(0.37, 0.245, 0.008, 0.008, 10, points);
//             this.addCircle(0.40, 0.245, 0.008, 0.008, 10, points);

//             // Website content
//             this.addLine(
//               [[0.36, 0.37], [0.60, 0.37]],
//               20,
//               points
//             );

//             this.addLine(
//               [[0.36, 0.42], [0.63, 0.42]],
//               20,
//               points
//             );

//             this.addLine(
//               [[0.36, 0.47], [0.56, 0.47]],
//               20,
//               points
//             );

//             this.addRectangle(0.36, 0.52, 0.11, 0.07, points);
//             this.addRectangle(0.51, 0.52, 0.12, 0.07, points);

//             // Laptop base
//             this.addLine(
//               [
//                 [0.23, 0.67],
//                 [0.77, 0.67],
//                 [0.69, 0.72],
//                 [0.31, 0.72],
//                 [0.23, 0.67],
//               ],
//               30,
//               points
//             );

//             break;
//           }

//           case "mobile": {
//             // Smartphone body
//             this.addRectangle(0.39, 0.12, 0.22, 0.76, points);

//             // Screen
//             this.addRectangle(0.415, 0.21, 0.17, 0.55, points);

//             // Camera and speaker
//             this.addCircle(0.57, 0.165, 0.008, 0.008, 12, points);

//             this.addLine(
//               [[0.46, 0.17], [0.54, 0.17]],
//               12,
//               points
//             );

//             // App icons
//             const icons = [
//               [0.45, 0.33],
//               [0.50, 0.33],
//               [0.55, 0.33],
//               [0.45, 0.43],
//               [0.50, 0.43],
//               [0.55, 0.43],
//             ];

//             icons.forEach(([x, y]) => {
//               this.addRectangle(x - 0.012, y - 0.012, 0.024, 0.024, points);
//             });

//             // Content lines
//             this.addLine([[0.44, 0.56], [0.56, 0.56]], 18, points);
//             this.addLine([[0.44, 0.61], [0.54, 0.61]], 18, points);
//             this.addLine([[0.44, 0.66], [0.57, 0.66]], 18, points);

//             // Home indicator
//             this.addLine([[0.47, 0.81], [0.53, 0.81]], 12, points);

//             break;
//           }

//           case "iot": {
//             // Main microchip
//             this.addRectangle(0.38, 0.34, 0.24, 0.32, points);
//             this.addRectangle(0.43, 0.41, 0.14, 0.18, points);
//             this.addCircle(0.50, 0.50, 0.035, 0.035, 25, points);

//             // Circuit pins
//             for (let i = 0; i < 5; i++) {
//               const offset = i * 0.055;

//               this.addLine(
//                 [
//                   [0.40 + offset, 0.34],
//                   [0.40 + offset, 0.23],
//                 ],
//                 10,
//                 points
//               );

//               this.addLine(
//                 [
//                   [0.40 + offset, 0.66],
//                   [0.40 + offset, 0.77],
//                 ],
//                 10,
//                 points
//               );

//               this.addLine(
//                 [
//                   [0.38, 0.37 + offset],
//                   [0.27, 0.37 + offset],
//                 ],
//                 10,
//                 points
//               );

//               this.addLine(
//                 [
//                   [0.62, 0.37 + offset],
//                   [0.73, 0.37 + offset],
//                 ],
//                 10,
//                 points
//               );
//             }

//             // Connected sensors
//             const sensors = [
//               [0.20, 0.20],
//               [0.80, 0.20],
//               [0.20, 0.80],
//               [0.80, 0.80],
//             ];

//             sensors.forEach(([x, y]) => {
//               this.addCircle(x, y, 0.035, 0.035, 22, points);
//             });

//             this.addLine([[0.20, 0.20], [0.38, 0.34]], 20, points);
//             this.addLine([[0.80, 0.20], [0.62, 0.34]], 20, points);
//             this.addLine([[0.20, 0.80], [0.38, 0.66]], 20, points);
//             this.addLine([[0.80, 0.80], [0.62, 0.66]], 20, points);

//             break;
//           }



// case "ai": {
//   // HUMAN BRAIN - LEFT LATERAL VIEW
//   // Frontal lobe = left
//   // Occipital lobe = right
//   // Cerebellum and brainstem = lower right

//   // Main anatomical brain silhouette
//   const outline = [
//     [
//       [0.25, 0.48],
//       [0.22, 0.37],
//       [0.29, 0.27],
//       [0.40, 0.25],
//     ],
//     [
//       [0.40, 0.25],
//       [0.47, 0.17],
//       [0.62, 0.21],
//       [0.69, 0.29],
//     ],
//     [
//       [0.69, 0.29],
//       [0.79, 0.32],
//       [0.82, 0.43],
//       [0.78, 0.51],
//     ],
//     [
//       [0.78, 0.51],
//       [0.83, 0.57],
//       [0.79, 0.67],
//       [0.69, 0.68],
//     ],
//     [
//       [0.69, 0.68],
//       [0.62, 0.74],
//       [0.51, 0.73],
//       [0.43, 0.69],
//     ],
//     [
//       [0.43, 0.69],
//       [0.34, 0.70],
//       [0.25, 0.62],
//       [0.25, 0.48],
//     ],
//   ];

//   outline.forEach((curve) => {
//     this.addBezier(
//       curve[0],
//       curve[1],
//       curve[2],
//       curve[3],
//       35,
//       points
//     );
//   });

//   // Frontal lobe folds
//   const folds = [
//     [
//       [0.29, 0.40],
//       [0.34, 0.34],
//       [0.39, 0.37],
//       [0.40, 0.43],
//     ],
//     [
//       [0.28, 0.49],
//       [0.34, 0.44],
//       [0.39, 0.48],
//       [0.39, 0.53],
//     ],
//     [
//       [0.30, 0.57],
//       [0.35, 0.55],
//       [0.39, 0.58],
//       [0.41, 0.63],
//     ],

//     // Parietal lobe folds
//     [
//       [0.42, 0.30],
//       [0.46, 0.25],
//       [0.52, 0.28],
//       [0.53, 0.35],
//     ],
//     [
//       [0.45, 0.39],
//       [0.49, 0.33],
//       [0.56, 0.36],
//       [0.57, 0.43],
//     ],
//     [
//       [0.44, 0.49],
//       [0.50, 0.44],
//       [0.55, 0.48],
//       [0.56, 0.54],
//     ],

//     // Temporal lobe folds
//     [
//       [0.40, 0.57],
//       [0.46, 0.53],
//       [0.52, 0.56],
//       [0.55, 0.62],
//     ],
//     [
//       [0.43, 0.65],
//       [0.49, 0.61],
//       [0.54, 0.64],
//       [0.59, 0.66],
//     ],

//     // Occipital lobe folds
//     [
//       [0.62, 0.30],
//       [0.69, 0.29],
//       [0.74, 0.36],
//       [0.73, 0.42],
//     ],
//     [
//       [0.62, 0.46],
//       [0.68, 0.42],
//       [0.75, 0.46],
//       [0.75, 0.53],
//     ],
//     [
//       [0.63, 0.58],
//       [0.68, 0.54],
//       [0.72, 0.59],
//       [0.71, 0.64],
//     ],
//   ];

//   folds.forEach((curve) => {
//     this.addBezier(
//       curve[0],
//       curve[1],
//       curve[2],
//       curve[3],
//       25,
//       points
//     );
//   });

//   // Cerebellum - lower rear of the brain
//   this.addBezier(
//     [0.66, 0.66],
//     [0.69, 0.63],
//     [0.76, 0.65],
//     [0.77, 0.71],
//     25,
//     points
//   );

//   this.addBezier(
//     [0.77, 0.71],
//     [0.77, 0.78],
//     [0.69, 0.79],
//     [0.65, 0.73],
//     25,
//     points
//   );

//   // Cerebellum internal folds
//   for (let i = 0; i < 5; i++) {
//     const y = 0.675 + i * 0.018;

//     this.addBezier(
//       [0.67, y],
//       [0.70, y - 0.015],
//       [0.74, y + 0.015],
//       [0.76, y],
//       12,
//       points
//     );
//   }

//   // Brainstem extending downward
//   this.addBezier(
//     [0.62, 0.65],
//     [0.64, 0.72],
//     [0.64, 0.79],
//     [0.61, 0.86],
//     25,
//     points
//   );

//   this.addBezier(
//     [0.61, 0.86],
//     [0.59, 0.89],
//     [0.56, 0.88],
//     [0.57, 0.84],
//     15,
//     points
//   );

//   break;
// }



//           case "network": {
//             const nodes = [
//               [0.50, 0.48],
//               [0.25, 0.25],
//               [0.75, 0.25],
//               [0.18, 0.55],
//               [0.82, 0.55],
//               [0.32, 0.78],
//               [0.68, 0.78],
//               [0.50, 0.13],
//               [0.50, 0.87],
//             ];

//             const edges = [
//               [0, 1], [0, 2],
//               [0, 3], [0, 4],
//               [0, 5], [0, 6],
//               [0, 7], [0, 8],
//               [1, 3], [2, 4],
//               [3, 5], [4, 6],
//               [1, 7], [2, 7],
//               [5, 8], [6, 8],
//             ];

//             edges.forEach(([a, b]) => {
//               this.addLine([nodes[a], nodes[b]], 25, points);
//             });

//             nodes.forEach(([x, y], index) => {
//               const radius = index === 0 ? 0.035 : 0.022;

//               this.addCircle(x, y, radius, radius, 25, points);
//             });

//             break;
//           }

//           case "custom": {
//             this.addCircle(0.50, 0.50, 0.10, 0.10, 50, points);
//             this.addCircle(0.50, 0.50, 0.20, 0.20, 60, points);
//             this.addCircle(0.50, 0.50, 0.32, 0.32, 75, points);

//             for (let i = 0; i < 16; i++) {
//               const angle = (i / 16) * Math.PI * 2;

//               this.addLine(
//                 [
//                   [
//                     0.50 + Math.cos(angle) * 0.12,
//                     0.50 + Math.sin(angle) * 0.12,
//                   ],
//                   [
//                     0.50 + Math.cos(angle) * 0.43,
//                     0.50 + Math.sin(angle) * 0.43,
//                   ],
//                 ],
//                 12,
//                 points
//               );
//             }

//             break;
//           }

//           default: {
//             this.addCircle(0.50, 0.50, 0.30, 0.30, 60, points);
//             this.addCircle(0.50, 0.50, 0.18, 0.18, 45, points);
//           }
//         }

//         return points;
//       }

//       setFormation(name) {
//         this.formation = name;

//         const width = this.scale.width;
//         const height = this.scale.height;

//         const points = this.buildFormation(name);
//         const total = this.particles.length;

//         if (!points.length) return;

//         this.particles.forEach((p, i) => {
//           const index = Math.floor(
//   (i / total) * points.length
// );

// const point = points[index];

// const spread = name === "ai" ? 2.2 : 4;

//           p.targetX = width * point.x + (Math.random() - 0.5) * spread;
//           p.targetY = height * point.y + (Math.random() - 0.5) * spread;
//         });
//       }

//       update(time, delta) {
//         const width = this.scale.width;
//         const height = this.scale.height;
//         const pointer = this.input.activePointer;

//         const frameScale = Math.min(delta / 16.67, 2);

//         this.phase += delta * 0.001;

//         this.networkGraphics.clear();

//         this.particles.forEach((p) => {
//           const dx = p.targetX - p.x;
//           const dy = p.targetY - p.y;

//           // Move toward the selected object
//           p.vx += dx * 0.003 * frameScale;
//           p.vy += dy * 0.003 * frameScale;

//           // Mouse interaction
//           if (
//             pointer.x >= 0 &&
//             pointer.y >= 0 &&
//             pointer.x <= width &&
//             pointer.y <= height
//           ) {
//             const mx = p.x - pointer.x;
//             const my = p.y - pointer.y;
//             const distance = Math.hypot(mx, my);

//             if (distance < 115 && distance > 0) {
//               const force = (115 - distance) / 115;

//               p.vx += (mx / distance) * force * 0.09 * frameScale;
//               p.vy += (my / distance) * force * 0.09 * frameScale;
//             }
//           }

//           // Subtle organic movement
//           p.vx += Math.sin(this.phase + p.phase) * 0.006 * frameScale;
//           p.vy += Math.cos(this.phase + p.phase) * 0.006 * frameScale;

//           p.vx *= Math.pow(0.91, frameScale);
//           p.vy *= Math.pow(0.91, frameScale);

//           p.x += p.vx * frameScale;
//           p.y += p.vy * frameScale;

//           p.object.setPosition(p.x, p.y);

//           // Individual particle shimmer
//           const pulse = Math.sin(time * 0.002 + p.phase);

//           p.object.setAlpha(0.55 + (pulse + 1) * 0.20);
//           p.object.setScale(
//             p.baseScale * (0.85 + (pulse + 1) * 0.12)
//           );
//         });

//         // Connect particles near each other
//         for (let i = 0; i < this.particles.length; i++) {
//           for (let j = i + 1; j < this.particles.length; j++) {
//             const a = this.particles[i];
//             const b = this.particles[j];

//             const distance = Math.hypot(a.x - b.x, a.y - b.y);

//             if (distance < 85) {
//               const alpha = (1 - distance / 85) * 0.22;

//               this.networkGraphics.lineStyle(
//                 1,
//                 0xEB5C29,
//                 alpha
//               );

//               this.networkGraphics.lineBetween(
//                 a.x,
//                 a.y,
//                 b.x,
//                 b.y
//               );
//             }
//           }
//         }
//       }
//     }

//     const game = new Phaser.Game({
//       type: Phaser.AUTO,
//       parent: containerRef.current,
//       transparent: true,
//       backgroundColor: "#0B0B0D",
//       scale: {
//         mode: Phaser.Scale.RESIZE,
//         width: "100%",
//         height: "100%",
//       },
//       render: {
//         antialias: true,
//         transparent: true,
//         powerPreference: "high-performance",
//       },
//       scene: ParticleScene,
//     });

//     gameRef.current = game;

//     return () => {
//       game.destroy(true);
//       gameRef.current = null;
//     };
//   }, []);

//   // Change formation without restarting Phaser
//   useEffect(() => {
//     const game = gameRef.current;

//     if (!game) return;

//     const scene = game.scene.getScene("ParticleScene");

//     if (scene && scene.scene.isActive()) {
//       scene.setFormation(formation);
//     }
//   }, [formation]);

//   return (
//     <div
//       ref={containerRef}
//       className="particle-universe"
//       aria-hidden="true"
//     />
//   );
// }


import { useEffect, useRef } from "react";

const LIGHT = "#55B1FC";
const DARK = "#2B53B4";
const TAU = Math.PI * 2;

// ---------- shape helpers (coordinates are 0 to 1) ----------
const line = (...pts) => pts;

const arc = (cx, cy, rx, ry, from = 0, to = TAU, n = 48) =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = from + ((to - from) * i) / n;
    return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry];
  });

const circle = (x, y, r) => arc(x, y, r, r);

// rectangle with rounded corners
const box = (x, y, w, h, r = 0.02) => [
  ...arc(x + w - r, y + r, r, r, -Math.PI / 2, 0, 8),
  ...arc(x + w - r, y + h - r, r, r, 0, Math.PI / 2, 8),
  ...arc(x + r, y + h - r, r, r, Math.PI / 2, Math.PI, 8),
  ...arc(x + r, y + r, r, r, Math.PI, Math.PI * 1.5, 8),
  [x + w - r, y],
];

const curve = (p0, p1, p2, p3, n = 24) =>
  Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    const m = 1 - t;
    return [0, 1].map(
      (k) => m ** 3 * p0[k] + 3 * m * m * t * p1[k] + 3 * m * t * t * p2[k] + t ** 3 * p3[k]
    );
  });

// ---------- one shape per service ----------
const SHAPES = {
  website: () => [
    box(0.2, 0.2, 0.6, 0.45),
    line([0.2, 0.28], [0.8, 0.28]),
    circle(0.235, 0.24, 0.01),
    circle(0.27, 0.24, 0.01),
    circle(0.305, 0.24, 0.01),
    box(0.36, 0.225, 0.4, 0.03, 0.014),
    line([0.26, 0.36], [0.5, 0.36]),
    line([0.26, 0.41], [0.46, 0.41]),
    box(0.26, 0.45, 0.12, 0.045, 0.022),
    box(0.55, 0.33, 0.19, 0.17),
    box(0.26, 0.53, 0.14, 0.08),
    box(0.43, 0.53, 0.14, 0.08),
    box(0.6, 0.53, 0.14, 0.08),
    line([0.11, 0.69], [0.89, 0.69], [0.83, 0.73], [0.17, 0.73], [0.11, 0.69]),
  ],

  mobile: () => [
    box(0.33, 0.1, 0.34, 0.72, 0.06),
    box(0.35, 0.12, 0.3, 0.68, 0.045),
    box(0.44, 0.14, 0.12, 0.03, 0.014),
    box(0.385, 0.21, 0.23, 0.14),
    ...[0.4, 0.49].flatMap((y) => [0.385, 0.47, 0.555].map((x) => box(x, y, 0.06, 0.06))),
    line([0.39, 0.6], [0.61, 0.6]),
    line([0.39, 0.65], [0.55, 0.65]),
    line([0.45, 0.77], [0.55, 0.77]),
  ],

  iot: () => {
    const paths = [box(0.36, 0.33, 0.28, 0.28), box(0.42, 0.39, 0.16, 0.16)];
    [0.41, 0.47, 0.53, 0.59].forEach((x) => {
      paths.push(line([x, 0.33], [x, 0.24]), line([x, 0.61], [x, 0.7]));
    });
    [0.38, 0.44, 0.5, 0.56].forEach((y) => {
      paths.push(line([0.36, y], [0.27, y]), line([0.64, y], [0.73, y]));
    });
    [[0.18, 0.18], [0.82, 0.18], [0.18, 0.76], [0.82, 0.76]].forEach(([x, y]) => {
      const cornerX = x < 0.5 ? 0.36 : 0.64;
      const cornerY = y < 0.5 ? 0.33 : 0.61;
      paths.push(circle(x, y, 0.045), circle(x, y, 0.018), line([x, y], [cornerX, cornerY]));
    });
    return paths;
  },

  network: () => {
    // a rotating-globe look
    const paths = [circle(0.5, 0.45, 0.3)];
    [0.1, 0.2].forEach((rx) => paths.push(arc(0.5, 0.45, rx, 0.3)));
    [-0.15, 0, 0.15].forEach((dy) => {
      const rx = Math.sqrt(0.09 - dy * dy);
      paths.push(arc(0.5, 0.45 + dy, rx, rx * 0.16));
    });
    [[0.12, 0.2], [0.88, 0.22], [0.14, 0.72], [0.86, 0.7]].forEach(([x, y]) => {
      paths.push(circle(x, y, 0.035), curve([x, y], [x, 0.45], [0.5, y], [0.5, 0.45]));
    });
    return paths;
  },

  ai: () => [
    // brain outline
    curve([0.2, 0.47], [0.16, 0.33], [0.26, 0.21], [0.39, 0.2]),
    curve([0.39, 0.2], [0.47, 0.1], [0.66, 0.14], [0.73, 0.24]),
    curve([0.73, 0.24], [0.85, 0.28], [0.88, 0.42], [0.83, 0.5]),
    curve([0.83, 0.5], [0.88, 0.58], [0.83, 0.69], [0.71, 0.66]),
    curve([0.71, 0.66], [0.63, 0.73], [0.5, 0.72], [0.41, 0.66]),
    curve([0.41, 0.66], [0.29, 0.68], [0.19, 0.6], [0.2, 0.47]),
    // folds
    curve([0.25, 0.4], [0.3, 0.3], [0.38, 0.34], [0.39, 0.42]),
    curve([0.24, 0.52], [0.32, 0.44], [0.37, 0.48], [0.37, 0.56]),
    curve([0.41, 0.28], [0.46, 0.19], [0.55, 0.23], [0.55, 0.32]),
    curve([0.43, 0.4], [0.49, 0.32], [0.58, 0.35], [0.6, 0.44]),
    curve([0.42, 0.53], [0.49, 0.45], [0.55, 0.5], [0.57, 0.57]),
    curve([0.62, 0.25], [0.71, 0.24], [0.76, 0.32], [0.74, 0.39]),
    curve([0.64, 0.46], [0.7, 0.4], [0.79, 0.45], [0.78, 0.53]),
    curve([0.28, 0.6], [0.45, 0.52], [0.6, 0.66], [0.72, 0.56]),
    // cerebellum and brain stem
    curve([0.66, 0.68], [0.7, 0.78], [0.8, 0.77], [0.79, 0.66]),
    curve([0.67, 0.71], [0.71, 0.69], [0.74, 0.74], [0.78, 0.71]),
    curve([0.58, 0.71], [0.62, 0.76], [0.62, 0.8], [0.6, 0.86]),
    curve([0.52, 0.71], [0.55, 0.77], [0.55, 0.81], [0.54, 0.86]),
  ],

  custom: () => {
    // gear
    const gear = [];
    for (let i = 0; i < 12; i++) {
      [[0, 0.24], [0.15, 0.31], [0.45, 0.31], [0.6, 0.24]].forEach(([step, r]) => {
        const a = ((i + step) / 12) * TAU;
        gear.push([0.5 + Math.cos(a) * r, 0.45 + Math.sin(a) * r]);
      });
    }
    gear.push(gear[0]);

    const paths = [gear, circle(0.5, 0.45, 0.17), circle(0.5, 0.45, 0.07)];
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * TAU;
      paths.push(
        line(
          [0.5 + Math.cos(a) * 0.07, 0.45 + Math.sin(a) * 0.07],
          [0.5 + Math.cos(a) * 0.17, 0.45 + Math.sin(a) * 0.17]
        )
      );
    }
    return paths;
  },
};

// measures a path so particles can be spread evenly along it
function measure(points) {
  const lengths = [0];
  for (let i = 1; i < points.length; i++) {
    lengths.push(
      lengths[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1])
    );
  }
  return { points, lengths, total: lengths[lengths.length - 1] };
}

function pointAt({ points, lengths }, distance) {
  let i = 1;
  while (i < points.length - 1 && lengths[i] < distance) i++;
  const t = (distance - lengths[i - 1]) / (lengths[i] - lengths[i - 1] || 1);
  return [
    points[i - 1][0] + (points[i][0] - points[i - 1][0]) * t,
    points[i - 1][1] + (points[i][1] - points[i - 1][1]) * t,
  ];
}

// soft glowing dot, drawn once and reused
function makeSprite(color) {
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = 64;
  const g = sprite.getContext("2d");
  const fill = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  fill.addColorStop(0, color);
  fill.addColorStop(0.28, color);
  fill.addColorStop(0.42, `${color}55`);
  fill.addColorStop(1, `${color}00`);
  g.fillStyle = fill;
  g.fillRect(0, 0, 64, 64);
  return sprite;
}

export default function ParticleUniverseServices({ formation = "website" }) {
  const canvasRef = useRef(null);
  const setRef = useRef(null);
  const formationRef = useRef(formation);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sprites = [makeSprite(LIGHT), makeSprite(DARK)];
    const pointer = { x: 0, y: 0, inside: false };

    let width = 0;
    let height = 0;
    let paths = [];
    let frame = 0;
    let last = 0;
    let changedAt = 0;
    let tiltX = 0;
    let tiltY = 0;
    let visible = true;

    const count = window.innerWidth < 640 ? 420 : 750;

    const particles = Array.from({ length: count }, () => ({
      x: (Math.random() - 0.5) * 1.4,
      y: (Math.random() - 0.5) * 1.4,
      z: (Math.random() - 0.5) * 0.8,
      vx: 0,
      vy: 0,
      vz: 0,
      tx: 0,
      ty: 0,
      tz: 0,
      size: 0.8 + Math.random() * 1.1,
      tone: Math.random() > 0.55 ? 0 : 1,
      phase: Math.random() * TAU,
    }));

    const setFormation = (name) => {
      paths = (SHAPES[name] || SHAPES.website)().map(measure);
      const total = paths.reduce((sum, p) => sum + p.total, 0);
      let index = 0;
      let before = 0;

      particles.forEach((p, i) => {
        const distance = ((i + 0.5) / count) * total;
        while (index < paths.length - 1 && distance > before + paths[index].total) {
          before += paths[index].total;
          index++;
        }
        const [x, y] = pointAt(paths[index], distance - before);

        // every fifth particle floats as dust, the rest form the object
        const dust = i % 5 === 0;
        const spread = dust ? 0.16 : 0.006;

        p.tx = x - 0.5 + (Math.random() - 0.5) * spread;
        p.ty = y - 0.47 + (Math.random() - 0.5) * spread;
        // two layers give the object thickness
        p.tz = dust ? (Math.random() - 0.5) * 0.5 : i % 2 ? 0.045 : -0.045;
      });

      changedAt = performance.now();
    };

    // rotate in 3D, then apply perspective
    const project = (x, y, z) => {
      const cosY = Math.cos(tiltY);
      const sinY = Math.sin(tiltY);
      const cosX = Math.cos(tiltX);
      const sinX = Math.sin(tiltX);
      const rx = x * cosY + z * sinY;
      const rz = z * cosY - x * sinY;
      const ry = y * cosX - rz * sinX;
      const depth = y * sinX + rz * cosX;
      const scale = 1.8 / (1.8 - depth);
      const size = Math.min(width, height * 0.9) * 0.98;

      return [width / 2 + rx * size * scale, height * 0.45 + ry * size * scale, scale];
    };

    const draw = (time) => {
      const step = Math.min((time - last) / 16.67 || 1, 2);
      last = time;

      const lookY = pointer.inside ? (pointer.x / width - 0.5) * 0.7 : Math.sin(time * 0.00045) * 0.4;
      const lookX = pointer.inside ? -(pointer.y / height - 0.5) * 0.4 : Math.sin(time * 0.0003) * 0.1;
      tiltY += ((calm ? 0 : lookY) - tiltY) * 0.04 * step;
      tiltX += ((calm ? 0 : lookX) - tiltX) * 0.04 * step;

      ctx.clearRect(0, 0, width, height);

      // faint solid edges appear once the particles arrive
      const settled = Math.min(Math.max((time - changedAt - 300) / 900, 0), 1);
      ctx.lineWidth = 1.6;
      ctx.lineJoin = "round";

      [-0.045, 0.045].forEach((z) => {
        ctx.strokeStyle = DARK;
        ctx.globalAlpha = settled * (z > 0 ? 0.7 : 0.25);
        ctx.beginPath();
        paths.forEach(({ points }) => {
          points.forEach(([x, y], i) => {
            const [px, py] = project(x - 0.5, y - 0.47, z);
            if (i) ctx.lineTo(px, py);
            else ctx.moveTo(px, py);
          });
        });
        ctx.stroke();
      });

      particles.forEach((p) => {
        // spring toward the target
        p.vx += (p.tx - p.x) * 0.012 * step;
        p.vy += (p.ty - p.y) * 0.012 * step;
        p.vz += (p.tz - p.z) * 0.012 * step;

        if (!calm) {
          p.vx += Math.sin(time * 0.0012 + p.phase) * 0.00012 * step;
          p.vy += Math.cos(time * 0.001 + p.phase) * 0.00012 * step;
        }

        const [sx, sy] = project(p.x, p.y, p.z);

        // push away from the pointer
        if (pointer.inside) {
          const dx = sx - pointer.x;
          const dy = sy - pointer.y;
          const d = Math.hypot(dx, dy);
          if (d < 80 && d > 0) {
            const force = (1 - d / 80) * 0.004 * step;
            p.vx += (dx / d) * force;
            p.vy += (dy / d) * force;
          }
        }

        const drag = Math.pow(0.87, step);
        p.vx *= drag;
        p.vy *= drag;
        p.vz *= drag;
        p.x += p.vx * step;
        p.y += p.vy * step;
        p.z += p.vz * step;

        const [x, y, scale] = project(p.x, p.y, p.z);
        const r = p.size * scale ** 3 * 2.8;

        ctx.globalAlpha = Math.min(Math.max(0.65 + (scale - 1) * 4, 0.25), 1);
        ctx.drawImage(sprites[p.tone], x - r, y - r, r * 2, r * 2);
      });

      // pulses of light travelling along the edges, like data flowing
      if (!calm) {
        paths.forEach((path, i) => {
          if (path.total < 0.12) return;
          const head = (time * 0.00016 + i * 0.137) % path.total;

          for (let tail = 0; tail < 9; tail++) {
            const distance = head - tail * 0.007;
            if (distance < 0) break;
            const [x, y] = pointAt(path, distance);
            const [px, py] = project(x - 0.5, y - 0.47, 0.045);
            const r = 7 - tail * 0.6;

            ctx.globalAlpha = settled * (1 - tail / 9);
            ctx.drawImage(sprites[0], px - r, py - r, r * 2, r * 2);
          }
        });
      }

      ctx.globalAlpha = 1;
      if (visible) frame = requestAnimationFrame(draw);
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const move = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.inside = true;
    };

    const leave = () => {
      pointer.inside = false;
    };

    // click or tap: burst
    const burst = (e) => {
      move(e);
      particles.forEach((p) => {
        const [x, y] = project(p.x, p.y, p.z);
        const d = Math.hypot(x - pointer.x, y - pointer.y);
        if (d < 160 && d > 0) {
          const force = (1 - d / 160) * 0.04;
          p.vx += ((x - pointer.x) / d) * force;
          p.vy += ((y - pointer.y) / d) * force;
        }
      });
    };

    resize();
    setFormation(formationRef.current);
    setRef.current = setFormation;

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    // stop drawing while off screen
    const viewObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) frame = requestAnimationFrame(draw);
    });
    viewObserver.observe(canvas);

    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerdown", burst);
    canvas.addEventListener("pointerleave", leave);
    canvas.addEventListener("pointercancel", leave);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      viewObserver.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerdown", burst);
      canvas.removeEventListener("pointerleave", leave);
      canvas.removeEventListener("pointercancel", leave);
      setRef.current = null;
    };
  }, []);

  // change shape without restarting the animation
  useEffect(() => {
    formationRef.current = formation;
    setRef.current?.(formation);
  }, [formation]);

  return <canvas ref={canvasRef} aria-hidden="true" className="block h-full w-full" />;
}