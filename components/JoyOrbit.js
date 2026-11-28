import { useEffect, useRef, useState } from "react";

// Five things the work connects, placed around one orbit. Angles in degrees,
// 0 = right, 90 = front (bottom of the drawing).
const NODES = [
  { label: "People", angle: 200, color: "#A7F3D0" },
  { label: "Customers", angle: 268, color: "#38BDF8" },
  { label: "Technology", angle: 336, color: "#7C3AED" },
  { label: "Operations", angle: 48, color: "#172554" },
  { label: "Growth", angle: 128, color: "#F97316" },
];
// Static drawing geometry (viewBox 560 × 560)
const C = { x: 280, y: 300, rx: 214, ry: 88 };
const at = (deg, r = 1) => {
  const a = (deg * Math.PI) / 180;
  return { x: C.x + C.rx * r * Math.cos(a), y: C.y + C.ry * r * Math.sin(a) };
};

function StaticOrbit() {
  const core = { x: C.x, y: C.y - 14 };
  return (
    <svg className="joy-orbit-static" viewBox="0 0 560 560" aria-hidden="true">
      <ellipse cx={C.x} cy={C.y + 6} rx={C.rx * 0.6} ry={C.ry * 0.6} fill="none" stroke="#172554" strokeOpacity=".22" strokeWidth="2" />
      <ellipse cx={C.x} cy={C.y} rx={C.rx} ry={C.ry} fill="none" stroke="#172554" strokeWidth="3" />
      {NODES.map((n) => {
        const p = at(n.angle);
        return (
          <path
            key={`arc-${n.label}`}
            d={`M ${core.x} ${core.y} Q ${(core.x + p.x) / 2} ${Math.min(core.y, p.y) - 70} ${p.x} ${p.y}`}
            fill="none"
            stroke="#172554"
            strokeOpacity=".28"
            strokeWidth="2"
            strokeDasharray="6 7"
          />
        );
      })}
      <ellipse cx={core.x} cy={core.y + 62} rx="62" ry="12" fill="#172554" opacity=".12" />
      <circle cx={core.x} cy={core.y} r="58" fill="#FFD23F" />
      <ellipse cx={core.x - 18} cy={core.y - 22} rx="20" ry="13" fill="#fff" opacity=".45" />
      {NODES.map((n) => {
        const p = at(n.angle);
        const front = Math.sin((n.angle * Math.PI) / 180) > 0;
        const r = front ? 22 : 17;
        return (
          <g key={n.label}>
            <ellipse cx={p.x} cy={p.y + r + 4} rx={r * 0.9} ry="4" fill="#172554" opacity=".12" />
            <circle cx={p.x} cy={p.y} r={r} fill={n.color} />
            <ellipse cx={p.x - r * 0.3} cy={p.y - r * 0.35} rx={r * 0.35} ry={r * 0.22} fill="#fff" opacity=".45" />
          </g>
        );
      })}
      {[
        [218, 0.55, 0.42, "#FFFFFF"],
        [24, 0.52, 0.6, "#FFF1BF"],
        [300, 0.4, 0.5, "#FFFFFF"],
      ].map(([deg, k, lift, fill], i) => {
        const p = at(deg);
        const x = core.x + (p.x - core.x) * k;
        const y = core.y + (p.y - core.y) * k - 60 * lift;
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${-12 + i * 14})`}>
            <rect x="-17" y="-11" width="34" height="22" rx="3" fill={fill} stroke="#172554" strokeOpacity=".35" />
            <rect x="-11" y="-5" width="14" height="3" rx="1.5" fill="#172554" opacity=".55" />
            <rect x="-11" y="1" width="20" height="3" rx="1.5" fill="#172554" opacity=".25" />
          </g>
        );
      })}
    </svg>
  );
}

const labelPos = (n) => {
  const p = at(n.angle);
  const front = Math.sin((n.angle * Math.PI) / 180) > 0;
  return { left: `${(p.x / 560) * 100}%`, top: `${((p.y - (front ? 44 : 38)) / 560) * 100}%` };
};

export default function JoyOrbit() {
  const wrap = useRef(null);
  const labels = useRef([]);
  const coreLabel = useRef(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = wrap.current;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 901px)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!el || !fine || reduced) return;
    let disposed = false;
    let cleanup = () => {};
    import("three")
      .then((THREE) => {
        if (disposed) return;
        cleanup = mountScene(THREE, el, labels.current, coreLabel.current, () => setLive(true));
      })
      .catch(() => {});
    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return (
    <figure className="m-0">
      <div
        ref={wrap}
        className="joy-orbit"
        data-live={live}
        role="img"
        aria-label="The DEJOIY Joy Orbit: people, customers, technology, operations and growth connected around one shared core, with work moving between them."
      >
        <div className="joy-orbit-field" aria-hidden="true" />
        <StaticOrbit />
        <span ref={coreLabel} className="joy-core-label" aria-hidden="true" style={{ top: `${((C.y - 14) / 560) * 100}%` }}>
          DEJOIY
          <br />
          Solutions
        </span>
        {NODES.map((n, i) => (
          <span
            key={n.label}
            ref={(node) => (labels.current[i] = node)}
            className="joy-label"
            aria-hidden="true"
            style={labelPos(n)}
          >
            {n.label}
          </span>
        ))}
      </div>
      <figcaption className="joy-orbit-caption">
        The Joy Orbit: work moves between people, customers and technology.
      </figcaption>
    </figure>
  );
}

function mountScene(THREE, el, labelEls, coreEl, onReady) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  el.appendChild(renderer.domElement);
  renderer.domElement.setAttribute("aria-hidden", "true");

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  camera.position.set(0, 4.3, 11.6);
  camera.lookAt(0, -0.1, 0);

  scene.add(new THREE.HemisphereLight(0xffffff, 0xe9e0c6, 1.6));
  const sun = new THREE.DirectionalLight(0xffffff, 1.6);
  sun.position.set(3, 6, 5);
  scene.add(sun);

  const world = new THREE.Group();
  scene.add(world);
  const R = 2.5;
  const ink = new THREE.MeshStandardMaterial({ color: 0x172554, roughness: 0.6 });

  const ring = new THREE.Mesh(new THREE.TorusGeometry(R, 0.022, 10, 200), ink);
  ring.rotation.x = Math.PI / 2;
  world.add(ring);
  const inner = new THREE.Mesh(
    new THREE.TorusGeometry(R * 0.6, 0.012, 8, 160),
    new THREE.MeshStandardMaterial({ color: 0x172554, roughness: 0.7, transparent: true, opacity: 0.3 }),
  );
  inner.rotation.x = Math.PI / 2;
  inner.position.y = -0.05;
  world.add(inner);

  const core = new THREE.Mesh(
    new THREE.SphereGeometry(0.6, 64, 64),
    new THREE.MeshStandardMaterial({ color: 0xffd23f, roughness: 0.42 }),
  );
  core.position.y = 0.25;
  world.add(core);

  const nodes = NODES.map((n) => {
    const a = (n.angle * Math.PI) / 180;
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.27, 40, 40),
      new THREE.MeshStandardMaterial({ color: new THREE.Color(n.color), roughness: 0.5 }),
    );
    mesh.position.set(R * Math.cos(a), 0, R * Math.sin(a));
    world.add(mesh);
    return mesh;
  });

  // Dockets: small paper tickets carried between the core and the nodes.
  const paper = [0xffffff, 0xfff1bf, 0xddfbee, 0xd6f1fd];
  const docketGeo = new THREE.BoxGeometry(0.44, 0.035, 0.3);
  const dockets = Array.from({ length: 7 }, (_, i) => {
    const mesh = new THREE.Mesh(
      docketGeo,
      new THREE.MeshStandardMaterial({ color: paper[i % paper.length], roughness: 0.8 }),
    );
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.04, 0.05), ink);
    stripe.position.set(-0.05, 0.002, -0.06);
    mesh.add(stripe);
    world.add(mesh);
    return { mesh, from: -1, to: i % nodes.length, t: (i / 7) % 1, speed: 0.16 + (i % 3) * 0.04 };
  });
  const pos = (i) => (i < 0 ? core.position : nodes[i].position);
  const tmp = new THREE.Vector3();
  const mid = new THREE.Vector3();
  const prev = new THREE.Vector3();
  const bezier = (out, a, b, t) => {
    mid.addVectors(a, b).multiplyScalar(0.5);
    mid.y += 1.1;
    const u = 1 - t;
    return out.set(
      u * u * a.x + 2 * u * t * mid.x + t * t * b.x,
      u * u * a.y + 2 * u * t * mid.y + t * t * b.y,
      u * u * a.z + 2 * u * t * mid.z + t * t * b.z,
    );
  };

  let w = 0;
  let h = 0;
  const resize = () => {
    w = el.clientWidth;
    h = el.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(el);

  let tiltX = 0;
  let tiltTarget = 0;
  const onPointer = (e) => {
    const r = el.getBoundingClientRect();
    tiltTarget = ((e.clientY - r.top) / r.height - 0.5) * 0.12;
  };
  el.addEventListener("pointermove", onPointer);

  let visible = true;
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) loop();
  });
  io.observe(el);

  const clock = new THREE.Clock();
  let raf = 0;
  let ready = false;
  function frame() {
    const dt = Math.min(clock.getDelta(), 0.05);
    world.rotation.y += dt * 0.07;
    tiltX += (tiltTarget - tiltX) * 0.05;
    world.rotation.x = tiltX;
    core.position.y = 0.25 + Math.sin(clock.elapsedTime * 1.2) * 0.05;

    for (const d of dockets) {
      d.t += dt * d.speed;
      if (d.t >= 1) {
        d.t = 0;
        d.from = d.to;
        let next = Math.floor(Math.random() * (nodes.length + 1)) - 1;
        if (next === d.from) next = d.from < 0 ? 0 : -1;
        d.to = next;
      }
      const a = pos(d.from);
      const b = pos(d.to);
      bezier(prev, a, b, Math.max(d.t - 0.02, 0));
      bezier(d.mesh.position, a, b, d.t);
      d.mesh.rotation.y = Math.atan2(d.mesh.position.x - prev.x, d.mesh.position.z - prev.z);
      const fade = Math.min(d.t * 6, (1 - d.t) * 6, 1);
      d.mesh.scale.setScalar(Math.max(fade, 0.001));
    }

    renderer.render(scene, camera);

    nodes.forEach((n, i) => {
      const label = labelEls[i];
      if (!label) return;
      n.getWorldPosition(tmp);
      tmp.y += 0.62;
      tmp.project(camera);
      label.style.left = `${((tmp.x + 1) / 2) * w}px`;
      label.style.top = `${((1 - tmp.y) / 2) * h}px`;
    });
    if (coreEl) {
      core.getWorldPosition(tmp).project(camera);
      coreEl.style.left = `${((tmp.x + 1) / 2) * w}px`;
      coreEl.style.top = `${((1 - tmp.y) / 2) * h}px`;
    }
    if (!ready) {
      ready = true;
      onReady();
    }
  }
  function loop() {
    cancelAnimationFrame(raf);
    const tick = () => {
      if (!visible || document.hidden) return;
      frame();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  }
  const onVis = () => !document.hidden && visible && loop();
  document.addEventListener("visibilitychange", onVis);
  loop();

  return () => {
    cancelAnimationFrame(raf);
    io.disconnect();
    ro.disconnect();
    el.removeEventListener("pointermove", onPointer);
    document.removeEventListener("visibilitychange", onVis);
    scene.traverse((o) => {
      o.geometry?.dispose?.();
      o.material?.dispose?.();
    });
    renderer.dispose();
    renderer.domElement.remove();
  };
}
