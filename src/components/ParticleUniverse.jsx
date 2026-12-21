
import { useEffect, useRef } from "react";
import Phaser from "phaser";

export default function ParticleUniverse({ formation = "network" }) {
  const containerRef = useRef(null);
  const gameRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const initialFormation = formation;

    class ParticleScene extends Phaser.Scene {
      constructor() {
        super("ParticleScene");

        this.particles = [];
        this.networkGraphics = null;
        this.formation = "network";
        this.phase = 0;
      }

      create() {
        this.networkGraphics = this.add.graphics();
        this.networkGraphics.setDepth(0);

        const width = this.scale.width;
        const height = this.scale.height;

        const count = width < 600 ? 100 : 220;

        for (let i = 0; i < count; i++) {
          const isOrange = Math.random() > 0.42;

          const particle = this.add.circle(
            Math.random() * width,
            Math.random() * height,
            Math.random() * 1.8 + 1,
            isOrange ? 0xEB5C29 : 0xFFFFFF,
            Math.random() * 0.45 + 0.45
          );

          particle.setBlendMode(Phaser.BlendModes.ADD);

          this.particles.push({
            object: particle,
            x: particle.x,
            y: particle.y,
            vx: 0,
            vy: 0,
            targetX: particle.x,
            targetY: particle.y,
            phase: Math.random() * Math.PI * 2,
            baseScale: particle.scaleX,
          });
        }

        this.setFormation(initialFormation);

        this.input.on("pointerdown", (pointer) => {
          this.particles.forEach((p) => {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distance = Math.hypot(dx, dy);

            if (distance < 180 && distance > 0) {
              const force = (180 - distance) / 180;

              p.vx += (dx / distance) * force * 5;
              p.vy += (dy / distance) * force * 5;
            }
          });
        });

        this.scale.on("resize", () => {
          this.setFormation(this.formation);
        });
      }

      addLine(points, samples = 25, output = []) {
        for (let i = 0; i < points.length - 1; i++) {
          const a = points[i];
          const b = points[i + 1];

          for (let j = 0; j < samples; j++) {
            const t = j / samples;

            output.push({
              x: a[0] + (b[0] - a[0]) * t,
              y: a[1] + (b[1] - a[1]) * t,
            });
          }
        }

        const last = points[points.length - 1];

        output.push({
          x: last[0],
          y: last[1],
        });

        return output;
      }

      addCircle(cx, cy, rx, ry, samples = 40, output = []) {
        for (let i = 0; i < samples; i++) {
          const angle = (i / samples) * Math.PI * 2;

          output.push({
            x: cx + Math.cos(angle) * rx,
            y: cy + Math.sin(angle) * ry,
          });
        }

        return output;
      }

      addRectangle(x, y, w, h, output = []) {
        return this.addLine(
          [
            [x, y],
            [x + w, y],
            [x + w, y + h],
            [x, y + h],
            [x, y],
          ],
          24,
          output
        );
      }

addBezier(p0, p1, p2, p3, samples = 30, output = []) {
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const mt = 1 - t;

    const x =
      mt ** 3 * p0[0] +
      3 * mt ** 2 * t * p1[0] +
      3 * mt * t ** 2 * p2[0] +
      t ** 3 * p3[0];

    const y =
      mt ** 3 * p0[1] +
      3 * mt ** 2 * t * p1[1] +
      3 * mt * t ** 2 * p2[1] +
      t ** 3 * p3[1];

    output.push({ x, y });
  }

  return output;
}


      buildFormation(name) {
        const points = [];

        switch (name) {
          case "website": {
            // Laptop display
            this.addRectangle(0.30, 0.20, 0.40, 0.43, points);

            // Browser header
            this.addLine(
              [[0.30, 0.29], [0.70, 0.29]],
              25,
              points
            );

            // Browser controls
            this.addCircle(0.34, 0.245, 0.008, 0.008, 10, points);
            this.addCircle(0.37, 0.245, 0.008, 0.008, 10, points);
            this.addCircle(0.40, 0.245, 0.008, 0.008, 10, points);

            // Website content
            this.addLine(
              [[0.36, 0.37], [0.60, 0.37]],
              20,
              points
            );

            this.addLine(
              [[0.36, 0.42], [0.63, 0.42]],
              20,
              points
            );

            this.addLine(
              [[0.36, 0.47], [0.56, 0.47]],
              20,
              points
            );

            this.addRectangle(0.36, 0.52, 0.11, 0.07, points);
            this.addRectangle(0.51, 0.52, 0.12, 0.07, points);

            // Laptop base
            this.addLine(
              [
                [0.23, 0.67],
                [0.77, 0.67],
                [0.69, 0.72],
                [0.31, 0.72],
                [0.23, 0.67],
              ],
              30,
              points
            );

            break;
          }

          case "mobile": {
            // Smartphone body
            this.addRectangle(0.39, 0.12, 0.22, 0.76, points);

            // Screen
            this.addRectangle(0.415, 0.21, 0.17, 0.55, points);

            // Camera and speaker
            this.addCircle(0.57, 0.165, 0.008, 0.008, 12, points);

            this.addLine(
              [[0.46, 0.17], [0.54, 0.17]],
              12,
              points
            );

            // App icons
            const icons = [
              [0.45, 0.33],
              [0.50, 0.33],
              [0.55, 0.33],
              [0.45, 0.43],
              [0.50, 0.43],
              [0.55, 0.43],
            ];

            icons.forEach(([x, y]) => {
              this.addRectangle(x - 0.012, y - 0.012, 0.024, 0.024, points);
            });

            // Content lines
            this.addLine([[0.44, 0.56], [0.56, 0.56]], 18, points);
            this.addLine([[0.44, 0.61], [0.54, 0.61]], 18, points);
            this.addLine([[0.44, 0.66], [0.57, 0.66]], 18, points);

            // Home indicator
            this.addLine([[0.47, 0.81], [0.53, 0.81]], 12, points);

            break;
          }

          case "iot": {
            // Main microchip
            this.addRectangle(0.38, 0.34, 0.24, 0.32, points);
            this.addRectangle(0.43, 0.41, 0.14, 0.18, points);
            this.addCircle(0.50, 0.50, 0.035, 0.035, 25, points);

            // Circuit pins
            for (let i = 0; i < 5; i++) {
              const offset = i * 0.055;

              this.addLine(
                [
                  [0.40 + offset, 0.34],
                  [0.40 + offset, 0.23],
                ],
                10,
                points
              );

              this.addLine(
                [
                  [0.40 + offset, 0.66],
                  [0.40 + offset, 0.77],
                ],
                10,
                points
              );

              this.addLine(
                [
                  [0.38, 0.37 + offset],
                  [0.27, 0.37 + offset],
                ],
                10,
                points
              );

              this.addLine(
                [
                  [0.62, 0.37 + offset],
                  [0.73, 0.37 + offset],
                ],
                10,
                points
              );
            }

            // Connected sensors
            const sensors = [
              [0.20, 0.20],
              [0.80, 0.20],
              [0.20, 0.80],
              [0.80, 0.80],
            ];

            sensors.forEach(([x, y]) => {
              this.addCircle(x, y, 0.035, 0.035, 22, points);
            });

            this.addLine([[0.20, 0.20], [0.38, 0.34]], 20, points);
            this.addLine([[0.80, 0.20], [0.62, 0.34]], 20, points);
            this.addLine([[0.20, 0.80], [0.38, 0.66]], 20, points);
            this.addLine([[0.80, 0.80], [0.62, 0.66]], 20, points);

            break;
          }



case "ai": {
  // HUMAN BRAIN - LEFT LATERAL VIEW
  // Frontal lobe = left
  // Occipital lobe = right
  // Cerebellum and brainstem = lower right

  // Main anatomical brain silhouette
  const outline = [
    [
      [0.25, 0.48],
      [0.22, 0.37],
      [0.29, 0.27],
      [0.40, 0.25],
    ],
    [
      [0.40, 0.25],
      [0.47, 0.17],
      [0.62, 0.21],
      [0.69, 0.29],
    ],
    [
      [0.69, 0.29],
      [0.79, 0.32],
      [0.82, 0.43],
      [0.78, 0.51],
    ],
    [
      [0.78, 0.51],
      [0.83, 0.57],
      [0.79, 0.67],
      [0.69, 0.68],
    ],
    [
      [0.69, 0.68],
      [0.62, 0.74],
      [0.51, 0.73],
      [0.43, 0.69],
    ],
    [
      [0.43, 0.69],
      [0.34, 0.70],
      [0.25, 0.62],
      [0.25, 0.48],
    ],
  ];

  outline.forEach((curve) => {
    this.addBezier(
      curve[0],
      curve[1],
      curve[2],
      curve[3],
      35,
      points
    );
  });

  // Frontal lobe folds
  const folds = [
    [
      [0.29, 0.40],
      [0.34, 0.34],
      [0.39, 0.37],
      [0.40, 0.43],
    ],
    [
      [0.28, 0.49],
      [0.34, 0.44],
      [0.39, 0.48],
      [0.39, 0.53],
    ],
    [
      [0.30, 0.57],
      [0.35, 0.55],
      [0.39, 0.58],
      [0.41, 0.63],
    ],

    // Parietal lobe folds
    [
      [0.42, 0.30],
      [0.46, 0.25],
      [0.52, 0.28],
      [0.53, 0.35],
    ],
    [
      [0.45, 0.39],
      [0.49, 0.33],
      [0.56, 0.36],
      [0.57, 0.43],
    ],
    [
      [0.44, 0.49],
      [0.50, 0.44],
      [0.55, 0.48],
      [0.56, 0.54],
    ],

    // Temporal lobe folds
    [
      [0.40, 0.57],
      [0.46, 0.53],
      [0.52, 0.56],
      [0.55, 0.62],
    ],
    [
      [0.43, 0.65],
      [0.49, 0.61],
      [0.54, 0.64],
      [0.59, 0.66],
    ],

    // Occipital lobe folds
    [
      [0.62, 0.30],
      [0.69, 0.29],
      [0.74, 0.36],
      [0.73, 0.42],
    ],
    [
      [0.62, 0.46],
      [0.68, 0.42],
      [0.75, 0.46],
      [0.75, 0.53],
    ],
    [
      [0.63, 0.58],
      [0.68, 0.54],
      [0.72, 0.59],
      [0.71, 0.64],
    ],
  ];

  folds.forEach((curve) => {
    this.addBezier(
      curve[0],
      curve[1],
      curve[2],
      curve[3],
      25,
      points
    );
  });

  // Cerebellum - lower rear of the brain
  this.addBezier(
    [0.66, 0.66],
    [0.69, 0.63],
    [0.76, 0.65],
    [0.77, 0.71],
    25,
    points
  );

  this.addBezier(
    [0.77, 0.71],
    [0.77, 0.78],
    [0.69, 0.79],
    [0.65, 0.73],
    25,
    points
  );

  // Cerebellum internal folds
  for (let i = 0; i < 5; i++) {
    const y = 0.675 + i * 0.018;

    this.addBezier(
      [0.67, y],
      [0.70, y - 0.015],
      [0.74, y + 0.015],
      [0.76, y],
      12,
      points
    );
  }

  // Brainstem extending downward
  this.addBezier(
    [0.62, 0.65],
    [0.64, 0.72],
    [0.64, 0.79],
    [0.61, 0.86],
    25,
    points
  );

  this.addBezier(
    [0.61, 0.86],
    [0.59, 0.89],
    [0.56, 0.88],
    [0.57, 0.84],
    15,
    points
  );

  break;
}



          case "network": {
            const nodes = [
              [0.50, 0.48],
              [0.25, 0.25],
              [0.75, 0.25],
              [0.18, 0.55],
              [0.82, 0.55],
              [0.32, 0.78],
              [0.68, 0.78],
              [0.50, 0.13],
              [0.50, 0.87],
            ];

            const edges = [
              [0, 1], [0, 2],
              [0, 3], [0, 4],
              [0, 5], [0, 6],
              [0, 7], [0, 8],
              [1, 3], [2, 4],
              [3, 5], [4, 6],
              [1, 7], [2, 7],
              [5, 8], [6, 8],
            ];

            edges.forEach(([a, b]) => {
              this.addLine([nodes[a], nodes[b]], 25, points);
            });

            nodes.forEach(([x, y], index) => {
              const radius = index === 0 ? 0.035 : 0.022;

              this.addCircle(x, y, radius, radius, 25, points);
            });

            break;
          }

          case "custom": {
            this.addCircle(0.50, 0.50, 0.10, 0.10, 50, points);
            this.addCircle(0.50, 0.50, 0.20, 0.20, 60, points);
            this.addCircle(0.50, 0.50, 0.32, 0.32, 75, points);

            for (let i = 0; i < 16; i++) {
              const angle = (i / 16) * Math.PI * 2;

              this.addLine(
                [
                  [
                    0.50 + Math.cos(angle) * 0.12,
                    0.50 + Math.sin(angle) * 0.12,
                  ],
                  [
                    0.50 + Math.cos(angle) * 0.43,
                    0.50 + Math.sin(angle) * 0.43,
                  ],
                ],
                12,
                points
              );
            }

            break;
          }

          default: {
            this.addCircle(0.50, 0.50, 0.30, 0.30, 60, points);
            this.addCircle(0.50, 0.50, 0.18, 0.18, 45, points);
          }
        }

        return points;
      }

      setFormation(name) {
        this.formation = name;

        const width = this.scale.width;
        const height = this.scale.height;

        const points = this.buildFormation(name);
        const total = this.particles.length;

        if (!points.length) return;

        this.particles.forEach((p, i) => {
          const index = Math.floor(
  (i / total) * points.length
);

const point = points[index];

const spread = name === "ai" ? 2.2 : 4;

          p.targetX = width * point.x + (Math.random() - 0.5) * spread;
          p.targetY = height * point.y + (Math.random() - 0.5) * spread;
        });
      }

      update(time, delta) {
        const width = this.scale.width;
        const height = this.scale.height;
        const pointer = this.input.activePointer;

        const frameScale = Math.min(delta / 16.67, 2);

        this.phase += delta * 0.001;

        this.networkGraphics.clear();

        this.particles.forEach((p) => {
          const dx = p.targetX - p.x;
          const dy = p.targetY - p.y;

          // Move toward the selected object
          p.vx += dx * 0.003 * frameScale;
          p.vy += dy * 0.003 * frameScale;

          // Mouse interaction
          if (
            pointer.x >= 0 &&
            pointer.y >= 0 &&
            pointer.x <= width &&
            pointer.y <= height
          ) {
            const mx = p.x - pointer.x;
            const my = p.y - pointer.y;
            const distance = Math.hypot(mx, my);

            if (distance < 115 && distance > 0) {
              const force = (115 - distance) / 115;

              p.vx += (mx / distance) * force * 0.09 * frameScale;
              p.vy += (my / distance) * force * 0.09 * frameScale;
            }
          }

          // Subtle organic movement
          p.vx += Math.sin(this.phase + p.phase) * 0.006 * frameScale;
          p.vy += Math.cos(this.phase + p.phase) * 0.006 * frameScale;

          p.vx *= Math.pow(0.91, frameScale);
          p.vy *= Math.pow(0.91, frameScale);

          p.x += p.vx * frameScale;
          p.y += p.vy * frameScale;

          p.object.setPosition(p.x, p.y);

          // Individual particle shimmer
          const pulse = Math.sin(time * 0.002 + p.phase);

          p.object.setAlpha(0.55 + (pulse + 1) * 0.20);
          p.object.setScale(
            p.baseScale * (0.85 + (pulse + 1) * 0.12)
          );
        });

        // Connect particles near each other
        for (let i = 0; i < this.particles.length; i++) {
          for (let j = i + 1; j < this.particles.length; j++) {
            const a = this.particles[i];
            const b = this.particles[j];

            const distance = Math.hypot(a.x - b.x, a.y - b.y);

            if (distance < 85) {
              const alpha = (1 - distance / 85) * 0.22;

              this.networkGraphics.lineStyle(
                1,
                0xEB5C29,
                alpha
              );

              this.networkGraphics.lineBetween(
                a.x,
                a.y,
                b.x,
                b.y
              );
            }
          }
        }
      }
    }

    const game = new Phaser.Game({
      type: Phaser.AUTO,
      parent: containerRef.current,
      transparent: true,
      backgroundColor: "#0B0B0D",
      scale: {
        mode: Phaser.Scale.RESIZE,
        width: "100%",
        height: "100%",
      },
      render: {
        antialias: true,
        transparent: true,
        powerPreference: "high-performance",
      },
      scene: ParticleScene,
    });

    gameRef.current = game;

    return () => {
      game.destroy(true);
      gameRef.current = null;
    };
  }, []);

  // Change formation without restarting Phaser
  useEffect(() => {
    const game = gameRef.current;

    if (!game) return;

    const scene = game.scene.getScene("ParticleScene");

    if (scene && scene.scene.isActive()) {
      scene.setFormation(formation);
    }
  }, [formation]);

  return (
    <div
      ref={containerRef}
      className="particle-universe"
      aria-hidden="true"
    />
  );
}
