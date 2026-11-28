import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

// Seven parts of the work, placed around one orbit. Angles in degrees,
// 0 = right, 90 = front (bottom of the drawing).
const NODES = [
  { label: "People", angle: 180, color: "#A7F3D0", href: "/our-people", link: "Meet our people",
    text: "Trained, supported teams handle the moments that need empathy and judgment." },
  { label: "Customers", angle: 231, color: "#38BDF8", href: "/services/customer-experience", link: "Customer experience",
    text: "Every workflow starts from your customers’ journeys and their reasons for getting in touch." },
  { label: "Operations", angle: 283, color: "#172554", href: "/services/back-office", link: "Back office operations",
    text: "Documented processes, named owners and clear handoffs keep work moving between teams." },
  { label: "Technology", angle: 334, color: "#F97316", href: "/trust#access", link: "How we handle access",
    text: "We work inside your helpdesk, CRM and order tools, with only the access each task needs." },
  { label: "AI", angle: 26, color: "#7C3AED", href: "/services/ai-data-operations", link: "AI data operations",
    text: "AI and automation assist the work. Human review stays wherever context and judgment matter." },
  { label: "Quality", angle: 77, color: "#FFD23F", href: "/trust#quality", link: "Our quality approach",
    text: "Scorecards, sampling and calibration, agreed with you before the first contact is handled." },
  { label: "Growth", angle: 129, color: "#34D399", href: "/contact", link: "Start a conversation",
    text: "Start with one process, prove it against an agreed baseline, then grow the operation." },
];
const C = { x: 280, y: 296, rx: 220, ry: 92 };
const front = (n) => Math.sin((n.angle * Math.PI) / 180) > 0;
const at = (deg, r = 1) => {
  const a = (deg * Math.PI) / 180;
  return { x: C.x + C.rx * r * Math.cos(a), y: C.y + C.ry * r * Math.sin(a) };
};

function StaticOrbit({ active }) {
  const core = { x: C.x, y: C.y - 16 };
  return (
    <svg className="joy-orbit-static" viewBox="0 0 560 560" aria-hidden="true">
      <ellipse cx={C.x} cy={C.y + 6} rx={C.rx * 0.6} ry={C.ry * 0.6} fill="none" stroke="#172554" strokeOpacity=".2" strokeWidth="2" />
      <ellipse cx={C.x} cy={C.y} rx={C.rx} ry={C.ry} fill="none" stroke="#172554" strokeWidth="3" />
      {NODES.map((n, i) => {
        const p = at(n.angle);
        return (
          <path
            key={`arc-${n.label}`}
            d={`M ${core.x} ${core.y} Q ${(core.x + p.x) / 2} ${Math.min(core.y, p.y) - 70} ${p.x} ${p.y}`}
            fill="none"
            stroke="#172554"
            strokeOpacity={i === active ? 0.75 : 0.22}
            strokeWidth={i === active ? 2.5 : 2}
            strokeDasharray="6 7"
          />
        );
      })}
      <ellipse cx={core.x} cy={core.y + 60} rx="58" ry="11" fill="#172554" opacity=".12" />
      <circle cx={core.x} cy={core.y} r="54" fill="#FFD23F" />
      <ellipse cx={core.x - 17} cy={core.y - 20} rx="18" ry="12" fill="#fff" opacity=".45" />
      {NODES.map((n, i) => {
        const p = at(n.angle);
        const r = (front(n) ? 20 : 16) * (i === active ? 1.35 : 1);
        return (
          <g key={n.label}>
            {i === active && <circle cx={p.x} cy={p.y} r={r + 9} fill="none" stroke="#172554" strokeWidth="2.5" />}
            <ellipse cx={p.x} cy={p.y + r + 4} rx={r * 0.9} ry="4" fill="#172554" opacity=".12" />
            <circle cx={p.x} cy={p.y} r={r} fill={n.color} />
            <ellipse cx={p.x - r * 0.3} cy={p.y - r * 0.35} rx={r * 0.35} ry={r * 0.22} fill="#fff" opacity=".45" />
          </g>
        );
      })}
    </svg>
  );
}

const labelPos = (n) => {
  const p = at(n.angle);
  return { left: `${(p.x / 560) * 100}%`, top: `${((p.y - (front(n) ? 46 : 38)) / 560) * 100}%` };
};

export default function JoyOrbit() {
  const wrap = useRef(null);
  const labels = useRef([]);
  const coreLabel = useRef(null);
  const scene = useRef(null);
  const [live, setLive] = useState(false);
  const [active, setActive] = useState(0);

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
        const api = mountScene(THREE, el, labels.current, coreLabel.current, () => setLive(true));
        scene.current = api;
        cleanup = api.dispose;
      })
      .catch(() => {});
    return () => {
      disposed = true;
      cleanup();
      scene.current = null;
    };
  }, []);

  useEffect(() => {
    scene.current?.select(active);
  }, [active, live]);

  const node = NODES[active];
  return (
    <figure className="m-0 joy-orbit-figure">
      <div
        ref={wrap}
        className="joy-orbit"
        data-live={live}
        role="group"
        aria-label="The DEJOIY Joy Orbit. Choose a part to see how DEJOIY connects it."
      >
        <div className="joy-orbit-field" aria-hidden="true" />
        <StaticOrbit active={active} />
        <span ref={coreLabel} className="joy-core-label" aria-hidden="true" style={{ top: `${((C.y - 16) / 560) * 100}%` }}>
          DEJOIY
          <br />
          Solutions
        </span>
        {NODES.map((n, i) => (
          <button
            key={n.label}
            type="button"
            ref={(el) => (labels.current[i] = el)}
            className="joy-label"
            aria-pressed={i === active}
            aria-controls="joy-orbit-detail"
            style={labelPos(n)}
            onClick={() => setActive(i)}
            onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
            onFocus={() => setActive(i)}
          >
            {n.label}
          </button>
        ))}
      </div>
      <figcaption id="joy-orbit-detail" className="joy-detail" aria-live="polite">
        <span className="joy-detail-dot" style={{ background: node.color }} aria-hidden="true" />
        <span>
          <strong>{node.label}</strong>
          <span className="joy-detail-text">{node.text}</span>
          <Link href={node.href} className="joy-detail-link">
            {node.link} <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </span>
      </figcaption>
    </figure>
  );
}

function mountScene(THREE, el, labelEls, coreEl, onReady) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  el.insertBefore(renderer.domElement, el.querySelector(".joy-core-label"));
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

  // Ring that marks the selected part.
  const halo = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.022, 8, 64), ink);
  halo.rotation.x = Math.PI / 2;
  world.add(halo);

  const nodes = NODES.map((n) => {
    const a = (n.angle * Math.PI) / 180;
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.25, 40, 40),
      new THREE.MeshStandardMaterial({ color: new THREE.Color(n.color), roughness: 0.5 }),
    );
    mesh.position.set(R * Math.cos(a), 0, R * Math.sin(a));
    world.add(mesh);
    return mesh;
  });

  // Dockets: small paper tickets carried between the core and the nodes.
  const paper = [0xffffff, 0xfff1bf, 0xddfbee, 0xd6f1fd];
  const docketGeo = new THREE.BoxGeometry(0.44, 0.035, 0.3);
  const dockets = Array.from({ length: 8 }, (_, i) => {
    const mesh = new THREE.Mesh(docketGeo, new THREE.MeshStandardMaterial({ color: paper[i % paper.length], roughness: 0.8 }));
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.04, 0.05), ink);
    stripe.position.set(-0.05, 0.002, -0.06);
    mesh.add(stripe);
    world.add(mesh);
    return { mesh, from: -1, to: i % nodes.length, t: (i / 8) % 1, speed: 0.16 + (i % 3) * 0.04 };
  });
  let selected = 0;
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

  // Hovering the orbit stops it so the labels are easy to pick.
  let hovering = false;
  const onEnter = () => (hovering = true);
  const onLeave = () => (hovering = false);
  el.addEventListener("pointerenter", onEnter);
  el.addEventListener("pointerleave", onLeave);

  let visible = true;
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) loop();
  });
  io.observe(el);

  const clock = new THREE.Clock();
  let raf = 0;
  let ready = false;
  let speed = 0.07;
  function frame() {
    const dt = Math.min(clock.getDelta(), 0.05);
    speed += ((hovering ? 0 : 0.07) - speed) * 0.08;
    world.rotation.y += dt * speed;
    core.position.y = 0.25 + Math.sin(clock.elapsedTime * 1.2) * 0.05;

    nodes.forEach((n, i) => {
      const target = i === selected ? 1.5 : 1;
      n.scale.setScalar(n.scale.x + (target - n.scale.x) * 0.12);
    });
    halo.position.copy(nodes[selected].position);
    halo.scale.setScalar(1 + Math.sin(clock.elapsedTime * 3) * 0.06);

    for (const d of dockets) {
      d.t += dt * d.speed;
      if (d.t >= 1) {
        d.t = 0;
        d.from = d.to;
        // Half the dockets head for the selected part, so the story follows the choice.
        let next = Math.random() < 0.5 ? selected : Math.floor(Math.random() * (nodes.length + 1)) - 1;
        if (next === d.from) next = d.from < 0 ? selected : -1;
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

  return {
    select(i) {
      selected = i;
    },
    dispose() {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
      scene.traverse((o) => {
        o.geometry?.dispose?.();
        o.material?.dispose?.();
      });
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
