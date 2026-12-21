
import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
} from "react";

import Phaser from "phaser";

const ProductsParticleField = forwardRef(function ProductsParticleField(
  { activeIndex = -1 },
  ref
) {
  const containerRef = useRef(null);
  const sceneRef = useRef(null);

  const activeIndexRef = useRef(activeIndex);
  const focusPositionRef = useRef(null);

  useImperativeHandle(ref, () => ({
    setPointer(x, y) {
      sceneRef.current?.setPointer(x, y);
    },

    clearPointer() {
      sceneRef.current?.clearPointer();
    },

    setFocus(index, x, y) {
      activeIndexRef.current = index;

      if (typeof x === "number" && typeof y === "number") {
        focusPositionRef.current = { x, y };
      } else {
        focusPositionRef.current = null;
      }

      sceneRef.current?.setFocus(
        index,
        focusPositionRef.current
      );
    },
  }));

  useEffect(() => {
    if (!containerRef.current) return;

    class ProductsScene extends Phaser.Scene {
      constructor() {
        super("ProductsScene");

        this.particles = [];
        this.graphics = null;

        this.pointer = {
          x: -1000,
          y: -1000,
          active: false,
        };

        this.activeIndex = -1;
        this.focusX = 0;
        this.focusY = 0;
        this.pulse = 0;
      }

      create() {
        this.graphics = this.add.graphics();

        const width = this.scale.width;
        const height = this.scale.height;

        const count = width < 600 ? 75 : 150;

        for (let i = 0; i < count; i++) {
          this.particles.push({
            x: Math.random() * width,
            y: Math.random() * height,

            vx: (Math.random() - 0.5) * 0.45,
            vy: (Math.random() - 0.5) * 0.45,

            size: Math.random() * 1.8 + 0.8,
            alpha: Math.random() * 0.35 + 0.35,

            phase: Math.random() * Math.PI * 2,
          });
        }

        // Register this scene so React can control it.
        sceneRef.current = this;

        this.setFocus(
          activeIndexRef.current,
          focusPositionRef.current
        );

        this.scale.on("resize", (gameSize) => {
          this.resizeParticles(
            gameSize.width,
            gameSize.height
          );
        });
      }

      resizeParticles(width, height) {
        this.particles.forEach((particle) => {
          particle.x = Phaser.Math.Clamp(
            particle.x,
            0,
            width
          );

          particle.y = Phaser.Math.Clamp(
            particle.y,
            0,
            height
          );
        });

        if (this.activeIndex >= 0) {
          this.setFocus(
            this.activeIndex,
            focusPositionRef.current
          );
        }
      }

      setPointer(x, y) {
        this.pointer.x = x;
        this.pointer.y = y;
        this.pointer.active = true;
      }

      clearPointer() {
        this.pointer.active = false;
      }

      setFocus(index, position = null) {
        this.activeIndex = index;

        if (index < 0) {
          this.pulse = 0;
          return;
        }

        if (position) {
          this.focusX = position.x;
          this.focusY = position.y;
        } else {
          this.focusX = this.scale.width / 2;
          this.focusY = this.scale.height / 2;
        }

        // Restart the energy pulse.
        this.pulse = 1;
      }

      update(time, delta) {
        if (!this.graphics) return;

        const width = this.scale.width;
        const height = this.scale.height;

        const g = this.graphics;

        const dt = Math.min(delta / 16.67, 2);

        g.clear();

        // =================================
        // ACTIVE PRODUCT ENERGY GLOW
        // =================================

        if (this.activeIndex >= 0) {
          const breathing = 0.5 + Math.sin(time * 0.002) * 0.5;

          g.fillStyle(0xeb5c29, 0.025 + breathing * 0.025);
          g.fillCircle(
            this.focusX,
            this.focusY,
            100 + breathing * 35
          );

          g.lineStyle(1.5, 0xeb5c29, 0.15 + breathing * 0.12);

          g.strokeCircle(
            this.focusX,
            this.focusY,
            55 + breathing * 12
          );

          g.lineStyle(1, 0xeb5c29, 0.10);

          g.strokeCircle(
            this.focusX,
            this.focusY,
            85 + breathing * 18
          );
        }

        // =================================
        // ENERGY PULSE
        // =================================

        if (this.pulse > 0) {
          this.pulse = Math.max(
            0,
            this.pulse - delta / 1100
          );

          const progress = 1 - this.pulse;

          const radius = 15 + progress * 240;
          const alpha = this.pulse * 0.45;

          g.lineStyle(2, 0xeb5c29, alpha);

          g.strokeCircle(
            this.focusX,
            this.focusY,
            radius
          );

          g.lineStyle(1, 0xeb5c29, alpha * 0.5);

          g.strokeCircle(
            this.focusX,
            this.focusY,
            radius * 1.25
          );
        }

        // =================================
        // PARTICLE MOVEMENT AND DRAWING
        // =================================

        this.particles.forEach((p) => {
          p.phase += 0.018 * dt;

          p.x += p.vx * dt + Math.sin(p.phase) * 0.16;
          p.y += p.vy * dt + Math.cos(p.phase) * 0.16;

          // Wrap around
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;

          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;

          // Mouse repulsion
          if (this.pointer.active) {
            const dx = p.x - this.pointer.x;
            const dy = p.y - this.pointer.y;

            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 145 && distance > 0) {
              const force = (145 - distance) / 145;

              p.x += (dx / distance) * force * 3 * dt;
              p.y += (dy / distance) * force * 3 * dt;
            }
          }

          // Active product attraction
          if (this.activeIndex >= 0) {
            const dx = this.focusX - p.x;
            const dy = this.focusY - p.y;

            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 260 && distance > 12) {
              p.x += dx * 0.0015 * dt;
              p.y += dy * 0.0015 * dt;
            }
          }

          const shimmer =
            0.65 + Math.sin(p.phase) * 0.35;

          const alpha = p.alpha * shimmer;

          // Main particle
          g.fillStyle(0xeb5c29, alpha);

          g.fillCircle(
            p.x,
            p.y,
            p.size
          );

          // Outer glow
          g.fillStyle(0xeb5c29, alpha * 0.20);

          g.fillCircle(
            p.x,
            p.y,
            p.size * 4
          );
        });

        // =================================
        // CONNECTING PARTICLE NETWORK
        // =================================

        for (let i = 0; i < this.particles.length; i++) {
          const a = this.particles[i];

          for (let j = i + 1; j < this.particles.length; j++) {
            const b = this.particles[j];

            const dx = a.x - b.x;
            const dy = a.y - b.y;

            const distanceSquared = dx * dx + dy * dy;

            if (distanceSquared < 14400) {
              const distance = Math.sqrt(distanceSquared);

              const alpha =
                (1 - distance / 120) * 0.22;

              g.lineStyle(1, 0xeb5c29, alpha);

              g.lineBetween(
                a.x,
                a.y,
                b.x,
                b.y
              );
            }
          }
        }

        // =================================
        // CURSOR ENERGY FIELD
        // =================================

        if (this.pointer.active) {
          const radius = 55 + Math.sin(time * 0.006) * 5;

          g.lineStyle(1.5, 0xeb5c29, 0.30);

          g.strokeCircle(
            this.pointer.x,
            this.pointer.y,
            radius
          );

          g.lineStyle(1, 0xeb5c29, 0.14);

          g.strokeCircle(
            this.pointer.x,
            this.pointer.y,
            radius + 25
          );
        }
      }
    }

    const game = new Phaser.Game({
      type: Phaser.CANVAS,

      parent: containerRef.current,

      transparent: true,
      backgroundColor: "rgba(0,0,0,0)",

      scale: {
        mode: Phaser.Scale.RESIZE,
        width: 800,
        height: 600,
      },

      render: {
        antialias: true,
        transparent: true,
        powerPreference: "low-power",
      },

      scene: ProductsScene,

      fps: {
        target: 45,
        forceSetTimeOut: false,
      },
    });

    if (game.canvas) {
      game.canvas.style.display = "block";
      game.canvas.style.width = "100%";
      game.canvas.style.height = "100%";
    }

    return () => {
      sceneRef.current = null;

      game.destroy(true);
    };
  }, []);

  // Sync React state with Phaser.
  useEffect(() => {
    activeIndexRef.current = activeIndex;

    sceneRef.current?.setFocus(
      activeIndex,
      focusPositionRef.current
    );
  }, [activeIndex]);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    />
  );
});

export default ProductsParticleField;
