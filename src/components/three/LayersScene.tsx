"use client";

import * as THREE from "three";
import { useEffect, useRef } from "react";
import { useIntroReady } from "@/lib/ready";

/**
 * "Full-stack, exploded": three layers (interface → server → database) joined by
 * vertical connectors with request "packets" travelling through them.
 * Scrolling pulls the layers apart; the pointer tilts the whole stack.
 *
 * Plain three.js (no react-three-fiber) so the bundle stays small and the render loop
 * is fully under our control: paused off-screen, DPR-capped, everything disposed on unmount.
 */

const C = {
  paper: 0xf4f0e7,
  paper2: 0xe3ded2,
  ink: 0x131311,
  ember: 0xe6522c,
};

const PLATE_W = 4.4;
const PLATE_D = 3.1;
const PLATE_H = 0.16;

type Disposable = { dispose: () => void };

export function LayersScene({ className = "" }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const ready = useIntroReady();
  const readyRef = useRef(ready);

  useEffect(() => {
    readyRef.current = ready;
  }, [ready]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      return; // no WebGL: the hero is still complete without the 3D layer
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const disposables: Disposable[] = [];
    const track = <T extends Disposable>(d: T) => (disposables.push(d), d);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.domElement.setAttribute("aria-hidden", "true");
    renderer.domElement.style.display = "block";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(29, 1, 0.1, 100);
    camera.position.set(9.5, 8.2, 9.5);
    camera.lookAt(0, 0, 0);

    scene.add(new THREE.HemisphereLight(0xffffff, 0xd8d1c2, 1.35));
    const sun = new THREE.DirectionalLight(0xffffff, 1.9);
    sun.position.set(5, 9, 4);
    scene.add(sun);

    // ---------- helpers ----------
    const mats = new Map<number, THREE.MeshStandardMaterial>();
    const mat = (color: number) => {
      let m = mats.get(color);
      if (!m) {
        m = track(new THREE.MeshStandardMaterial({ color, roughness: 0.9, metalness: 0 }));
        mats.set(color, m);
      }
      return m;
    };
    const lineMats = new Map<number, THREE.LineBasicMaterial>();
    const lineMat = (color: number, opacity: number) => {
      const key = color * 100 + Math.round(opacity * 10);
      let m = lineMats.get(key);
      if (!m) {
        m = track(new THREE.LineBasicMaterial({ color, transparent: true, opacity }));
        lineMats.set(key, m);
      }
      return m;
    };

    const box = (w: number, h: number, d: number, color: number, edge = C.ink, edgeOpacity = 0.85) => {
      const geo = track(new THREE.BoxGeometry(w, h, d));
      const mesh = new THREE.Mesh(geo, mat(color));
      const edges = track(new THREE.EdgesGeometry(geo));
      mesh.add(new THREE.LineSegments(edges, lineMat(edge, edgeOpacity)));
      return mesh;
    };

    const disc = (r: number, h: number, color: number, edge = C.ink, edgeOpacity = 0.85) => {
      const geo = track(new THREE.CylinderGeometry(r, r, h, 56));
      const mesh = new THREE.Mesh(geo, mat(color));
      const edges = track(new THREE.EdgesGeometry(geo, 40)); // rim circles only, no facet lines
      mesh.add(new THREE.LineSegments(edges, lineMat(edge, edgeOpacity)));
      return mesh;
    };

    const onTop = (mesh: THREE.Mesh, x: number, z: number, h: number, lift = 0) => {
      mesh.position.set(x, PLATE_H / 2 + h / 2 + lift, z);
      return mesh;
    };

    // ---------- plate 1 · interface (top) ----------
    const ui = new THREE.Group();
    ui.add(box(PLATE_W, PLATE_H, PLATE_D, C.paper));
    ui.add(onTop(box(3.8, 0.06, 0.34, C.paper2), 0, -1.1, 0.06));
    ui.add(onTop(box(1.75, 0.16, 1.25, C.ink, C.paper, 0.35), -0.95, 0.2, 0.16));
    ui.add(onTop(box(1.45, 0.09, 0.62, C.paper2), 1.2, -0.3, 0.09));
    ui.add(onTop(box(1.45, 0.09, 0.55, C.ember), 1.2, 0.55, 0.09));
    ui.add(onTop(box(0.55, 0.07, 0.2, C.ink, C.paper, 0.35), -1.6, 1.12, 0.07));

    // ---------- plate 2 · server (middle) ----------
    const api = new THREE.Group();
    api.add(box(PLATE_W, PLATE_H, PLATE_D, C.paper2));
    const nodes: [number, number][] = [
      [-1.6, -0.85],
      [0.1, -0.25],
      [1.65, -0.9],
      [0.75, 0.95],
      [-1.25, 0.85],
    ];
    nodes.forEach(([x, z], i) => {
      api.add(onTop(box(0.42, 0.2, 0.42, i === 1 ? C.ember : C.ink, i === 1 ? C.ink : C.paper, 0.4), x, z, 0.2));
    });
    const trace = (a: [number, number], b: [number, number], color = C.ink) => {
      const w = Math.abs(b[0] - a[0]);
      const d = Math.abs(b[1] - a[1]);
      if (w > 0.01) api.add(onTop(box(w, 0.02, 0.045, color, color, 0), (a[0] + b[0]) / 2, a[1], 0.02));
      if (d > 0.01) api.add(onTop(box(0.045, 0.02, d, color, color, 0), b[0], (a[1] + b[1]) / 2, 0.02));
    };
    trace(nodes[0], nodes[1]);
    trace(nodes[1], nodes[2]);
    trace(nodes[1], nodes[3], C.ember);
    trace(nodes[4], nodes[1]);

    // ---------- plate 3 · database (bottom) ----------
    const db = new THREE.Group();
    db.add(box(PLATE_W, PLATE_H, PLATE_D, C.ink, C.paper, 0.4));
    const stacks: { x: number; z: number; n: number; accent?: boolean }[] = [
      { x: -1.2, z: 0.15, n: 3 },
      { x: 0.1, z: -0.55, n: 2, accent: true },
      { x: 1.3, z: 0.4, n: 4 },
    ];
    stacks.forEach(({ x, z, n, accent }) => {
      for (let i = 0; i < n; i++) {
        const top = i === n - 1;
        const d = disc(0.5, 0.2, accent && top ? C.ember : C.paper, accent && top ? C.ink : C.ink, 0.8);
        d.position.set(x, PLATE_H / 2 + 0.1 + i * 0.23, z);
        db.add(d);
      }
    });

    const stack = new THREE.Group();
    stack.add(ui, api, db);
    scene.add(stack);

    // ---------- connectors + packets ----------
    const connectorXZ: [number, number][] = [
      [-1.6, 0.0],
      [1.0, 0.45],
      [0.1, -0.95],
    ];
    const connGeo = track(new THREE.BoxGeometry(0.022, 1, 0.022));
    const connMat = track(new THREE.MeshBasicMaterial({ color: C.ember, transparent: true, opacity: 0.55 }));
    const packetGeo = track(new THREE.BoxGeometry(0.11, 0.11, 0.11));
    const packetMat = track(new THREE.MeshBasicMaterial({ color: C.ember }));
    const connectors = connectorXZ.map(([x, z], i) => {
      const line = new THREE.Mesh(connGeo, connMat);
      line.position.x = x;
      line.position.z = z;
      const packets = [0, 1].map((k) => {
        const p = new THREE.Mesh(packetGeo, packetMat);
        p.position.x = x;
        p.position.z = z;
        return { mesh: p, offset: i * 0.27 + k * 0.5, speed: 0.16 + i * 0.03 };
      });
      return { line, packets };
    });
    // connectors live in the rotating stack's space
    connectors.forEach(({ line, packets }) => {
      stack.add(line, ...packets.map((p) => p.mesh));
    });

    // ---------- soft ground shadow ----------
    const shadowCanvas = document.createElement("canvas");
    shadowCanvas.width = shadowCanvas.height = 128;
    const sctx = shadowCanvas.getContext("2d");
    if (sctx) {
      const g = sctx.createRadialGradient(64, 64, 4, 64, 64, 64);
      g.addColorStop(0, "rgba(19,19,17,0.55)");
      g.addColorStop(1, "rgba(19,19,17,0)");
      sctx.fillStyle = g;
      sctx.fillRect(0, 0, 128, 128);
    }
    const shadowTex = track(new THREE.CanvasTexture(shadowCanvas));
    shadowTex.colorSpace = THREE.SRGBColorSpace;
    const shadowGeo = track(new THREE.PlaneGeometry(6.2, 6.2));
    const shadowMat = track(
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0.35, depthWrite: false }),
    );
    const shadow = new THREE.Mesh(shadowGeo, shadowMat);
    shadow.rotation.x = -Math.PI / 2;
    scene.add(shadow);

    // ---------- state ----------
    const state = {
      intro: 0,
      explode: 0.4,
      px: 0,
      py: 0,
      tx: 0,
      ty: 0,
      time: 0,
      width: 1,
      height: 1,
    };

    const applyLayout = (explode: number, intro: number) => {
      const gap = THREE.MathUtils.lerp(1.0, 2.35, explode) + (1 - intro) * 2.6;
      ui.position.y = gap;
      api.position.y = 0;
      db.position.y = -gap;
      shadow.position.y = -gap - 0.7;
      shadowMat.opacity = 0.3 * intro;

      const bottomTop = -gap + PLATE_H / 2;
      const topBottom = gap - PLATE_H / 2;
      const span = topBottom - bottomTop;
      connectors.forEach(({ line, packets }, i) => {
        line.scale.y = span;
        line.position.y = bottomTop + span / 2;
        packets.forEach((p) => {
          const t = (((state.time * p.speed + p.offset) % 1) + 1) % 1;
          const dir = i % 2 === 0 ? t : 1 - t;
          p.mesh.position.y = bottomTop + span * dir;
          p.mesh.visible = intro > 0.6;
        });
      });
    };

    const resize = () => {
      const w = host.clientWidth || 1;
      const h = host.clientHeight || 1;
      state.width = w;
      state.height = h;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      camera.aspect = w / h;
      // keep the stack fully in frame on tall/narrow containers
      camera.fov = w / h < 0.9 ? 29 / Math.max(w / h / 0.9, 0.55) : 29;
      camera.updateProjectionMatrix();
    };

    const renderFrame = () => {
      stack.rotation.y = Math.PI / 4 + Math.sin(state.time * 0.35) * 0.18 + state.px * 0.45 + (1 - state.intro) * 1.4;
      stack.rotation.x = state.py * 0.12;
      stack.position.y = state.explode * 0.0 + (1 - state.intro) * -0.4;
      applyLayout(state.explode, state.intro);
      renderer.render(scene, camera);
    };

    // ---------- input ----------
    const onPointer = (e: PointerEvent) => {
      state.tx = (e.clientX / window.innerWidth) * 2 - 1;
      state.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    if (!reduceMotion) window.addEventListener("pointermove", onPointer, { passive: true });

    // ---------- loop (paused when off-screen / tab hidden) ----------
    let raf = 0;
    let running = false;
    let inView = true;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      state.time += dt;

      const scrollP = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.2);
      const explodeTarget = 0.3 + scrollP * 0.9;
      state.explode = THREE.MathUtils.damp(state.explode, explodeTarget, 4, dt);
      state.intro = THREE.MathUtils.damp(state.intro, readyRef.current ? 1 : 0, 2.6, dt);
      state.px = THREE.MathUtils.damp(state.px, state.tx, 3, dt);
      state.py = THREE.MathUtils.damp(state.py, state.ty, 3, dt);

      renderFrame();
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running || reduceMotion) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };
    const sync = () => (inView && !document.hidden ? start() : stop());

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        sync();
      },
      { threshold: 0 },
    );
    io.observe(host);
    document.addEventListener("visibilitychange", sync);

    const ro = new ResizeObserver(() => {
      resize();
      if (reduceMotion) renderFrame();
    });
    ro.observe(host);
    resize();

    if (reduceMotion) {
      state.intro = 1;
      state.explode = 0.5;
      renderFrame();
    } else {
      start();
    }

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("pointermove", onPointer);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={hostRef} className={className} aria-hidden />;
}
