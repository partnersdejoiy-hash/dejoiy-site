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
  const activeRef = useRef(0);
  const [live, setLive] = useState(false);
  const [active, setActive] = useState(0);

  // focus = turn the orbit so this part faces the visitor (tap, click, keyboard).
  // Mouse hover only highlights, so the label does not run away from the cursor.
  const choose = (i, focus) => {
    activeRef.current = i;
    setActive(i);
    scene.current?.select(i, focus);
  };

  useEffect(() => {
    const el = wrap.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let disposed = false;
    let cleanup = () => {};
    // three.js loads once the visitor has interacted (scroll, touch, mouse,
    // key) and the orbit is near the screen, so it never slows the first paint.
    const events = ["scroll", "pointerdown", "pointermove", "touchstart", "keydown", "wheel"];
    let nearScreen = false;
    let interacted = false;
    let started = false;
    const start = () => {
      if (started || disposed || !nearScreen || !interacted) return;
      started = true;
      near.disconnect();
      Promise.all([import("three"), import("three/examples/jsm/environments/RoomEnvironment.js")])
        .then(([THREE, { RoomEnvironment }]) => {
          if (disposed) return;
          const api = mountScene(THREE, RoomEnvironment, el, labels.current, coreLabel.current, {
            onReady: () => setLive(true),
            onPick: (i) => choose(i, true),
          });
          api.select(activeRef.current, false);
          scene.current = api;
          cleanup = api.dispose;
        })
        .catch(() => {});
    };
    const onFirst = () => {
      interacted = true;
      events.forEach((ev) => window.removeEventListener(ev, onFirst));
      start();
    };
    events.forEach((ev) => window.addEventListener(ev, onFirst, { passive: true }));
    const near = new IntersectionObserver(
      ([entry]) => {
        nearScreen = entry.isIntersecting;
        start();
      },
      { rootMargin: "200px" },
    );
    near.observe(el);
    return () => {
      disposed = true;
      near.disconnect();
      events.forEach((ev) => window.removeEventListener(ev, onFirst));
      cleanup();
      scene.current = null;
    };
  }, []);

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
            onClick={() => choose(i, true)}
            onPointerEnter={(e) => e.pointerType === "mouse" && choose(i, false)}
            onFocus={(e) => e.target.matches(":focus-visible") && choose(i, true)}
          >
            {n.label}
          </button>
        ))}
        {live && <span className="joy-hint" aria-hidden="true">Drag to turn · tap a part</span>}
      </div>
      <figcaption id="joy-orbit-detail" className="joy-detail" aria-live="polite">
        <span className="joy-detail-dot" style={{ background: node.color }} aria-hidden="true" />
        <span key={node.label} className="joy-detail-body">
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

// A soft round dot, used for shadows, the core glow and the particles.
function dotTexture(THREE, rgb) {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d");
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, `rgba(${rgb},1)`);
  grad.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const easeOutBack = (x) => 1 + 2.2 * Math.pow(x - 1, 3) + 1.2 * Math.pow(x - 1, 2);

function mountScene(THREE, RoomEnvironment, el, labelEls, coreEl, { onReady, onPick }) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  // Neutral tone mapping keeps the brand hues while the reflections stay soft.
  renderer.toneMapping = THREE.NeutralToneMapping;
  el.insertBefore(renderer.domElement, el.querySelector(".joy-core-label"));
  renderer.domElement.setAttribute("aria-hidden", "true");

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  const camera = new THREE.PerspectiveCamera(31, 1, 0.1, 50);
  const camHome = new THREE.Vector3(0, 6.4, 10.2);
  camera.position.copy(camHome);
  camera.lookAt(0, -0.35, 0);

  scene.add(new THREE.HemisphereLight(0xffffff, 0xe9e0c6, 0.9));
  const sun = new THREE.DirectionalLight(0xffffff, 1.4);
  sun.position.set(3, 6, 5);
  scene.add(sun);

  const gloss = (color, extra = {}) =>
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(color),
      roughness: 0.32,
      clearcoat: 1,
      clearcoatRoughness: 0.18,
      envMapIntensity: 0.35,
      ...extra,
    });

  const world = new THREE.Group();
  scene.add(world);
  const R = 2.5;
  const ink = new THREE.MeshStandardMaterial({ color: 0x172554, roughness: 0.5 });

  const shadowTex = dotTexture(THREE, "23,37,84");
  const shadow = (size, opacity) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(size, size),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity, depthWrite: false }),
    );
    m.rotation.x = -Math.PI / 2;
    return m;
  };
  const floor = shadow(7.4, 0.1);
  floor.position.y = -0.42;
  scene.add(floor);

  const ring = new THREE.Mesh(new THREE.TorusGeometry(R, 0.026, 12, 220), ink);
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
    gloss(0xffd23f, { emissive: new THREE.Color(0xf59e0b), emissiveIntensity: 0.06 }),
  );
  core.position.y = 0.25;
  world.add(core);
  const glow = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: dotTexture(THREE, "255,210,63"), transparent: true, opacity: 0.55, depthWrite: false }),
  );
  glow.scale.setScalar(2.6);
  glow.renderOrder = -1;
  core.add(glow);
  const coreShadow = shadow(1.6, 0.22);
  coreShadow.position.y = -0.4;
  world.add(coreShadow);

  // Ring that marks the selected part.
  const halo = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.022, 8, 64), ink);
  halo.rotation.x = Math.PI / 2;
  world.add(halo);

  const nodes = NODES.map((n, i) => {
    const a = (n.angle * Math.PI) / 180;
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.25, 40, 40), gloss(n.color));
    mesh.position.set(R * Math.cos(a), 0, R * Math.sin(a));
    mesh.userData.index = i;
    mesh.scale.setScalar(0.001);
    world.add(mesh);
    const s = shadow(0.75, 0.2);
    s.position.set(mesh.position.x, -0.38, mesh.position.z);
    world.add(s);
    return mesh;
  });

  // Slow drifting specks in the brand colours, turning against the orbit.
  const dust = new THREE.Group();
  scene.add(dust);
  {
    const count = 70;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = NODES.map((n) => new THREE.Color(n.color));
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 1.1 + Math.random() * 2.4;
      positions.set([r * Math.cos(a), -0.3 + Math.random() * 1.6, r * Math.sin(a)], i * 3);
      palette[i % palette.length].toArray(colors, i * 3);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    dust.add(
      new THREE.Points(
        geo,
        new THREE.PointsMaterial({
          size: 0.09,
          map: dotTexture(THREE, "255,255,255"),
          vertexColors: true,
          transparent: true,
          opacity: 0.85,
          depthWrite: false,
        }),
      ),
    );
  }

  // Dockets: small paper tickets carried between the core and the nodes.
  const paper = [0xffffff, 0xfff1bf, 0xddfbee, 0xd6f1fd];
  const docketGeo = new THREE.BoxGeometry(0.44, 0.035, 0.3);
  const dockets = Array.from({ length: 8 }, (_, i) => {
    const mesh = new THREE.Mesh(docketGeo, new THREE.MeshStandardMaterial({ color: paper[i % paper.length], roughness: 0.8 }));
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.04, 0.05), ink);
    stripe.position.set(-0.05, 0.002, -0.06);
    mesh.add(stripe);
    mesh.scale.setScalar(0.001);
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

  // Turning: drag (mouse or finger) with inertia, auto-spin when left alone,
  // and a smooth turn that brings a chosen part to the front.
  let rot = 0;
  let vel = 0;
  let target = null;
  let lastTouch = -10;
  let hovering = false;
  let drag = null;
  let dragged = false;
  const pointer = { x: 0, y: 0 };
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();

  const onDown = (e) => {
    if (e.button > 0) return;
    drag = { x: e.clientX, y: e.clientY, lastX: e.clientX };
    dragged = false;
  };
  const onMove = (e) => {
    if (e.pointerType === "mouse") {
      const r = el.getBoundingClientRect();
      pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      pointer.y = ((e.clientY - r.top) / r.height) * 2 - 1;
    }
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (!dragged && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(e.clientY - drag.y)) {
      dragged = true;
      el.dataset.dragging = "true";
    }
    if (!dragged) return;
    const step = ((e.clientX - drag.lastX) / Math.max(w, 1)) * Math.PI * 1.6;
    drag.lastX = e.clientX;
    rot += step;
    vel = step;
    target = null;
    lastTouch = clock.elapsedTime;
  };
  const onUp = (e) => {
    if (!drag) return;
    drag = null;
    delete el.dataset.dragging;
    lastTouch = clock.elapsedTime;
    if (dragged || e.type === "pointercancel" || e.target.closest?.("button")) return;
    // A tap on a sphere picks it.
    const r = el.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    const hit = raycaster.intersectObjects(nodes, false)[0];
    if (hit) onPick(hit.object.userData.index);
  };
  // A drag must not also count as a click on a label.
  const onClickCapture = (e) => {
    if (!dragged) return;
    e.stopPropagation();
    e.preventDefault();
    dragged = false;
  };
  const onEnter = (e) => e.pointerType === "mouse" && (hovering = true);
  const onLeave = () => {
    hovering = false;
    pointer.x = pointer.y = 0;
  };
  el.addEventListener("pointerdown", onDown);
  window.addEventListener("pointermove", onMove);
  window.addEventListener("pointerup", onUp);
  window.addEventListener("pointercancel", onUp);
  el.addEventListener("click", onClickCapture, true);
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
  let spin = 0;
  function frame() {
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;

    // Entrance: the ring opens, then the parts pop in one after another.
    const intro = Math.min(t / 1.4, 1);
    ring.scale.setScalar(0.7 + 0.3 * easeOutBack(Math.min(t / 0.8, 1)));

    if (drag && dragged) {
      // rot already follows the finger.
    } else if (target !== null) {
      rot += (target - rot) * 0.085;
      if (Math.abs(target - rot) < 0.002) target = null;
    } else {
      vel *= 0.93;
      rot += vel;
      const idle = !hovering && t - lastTouch > 3.5;
      spin += ((idle ? 0.07 : 0) - spin) * 0.04;
      rot += dt * spin;
    }
    world.rotation.y = rot;
    dust.rotation.y = -rot * 0.4 - t * 0.02;

    core.position.y = 0.25 + Math.sin(t * 1.2) * 0.05;
    glow.material.opacity = 0.45 + Math.sin(t * 1.6) * 0.1;

    nodes.forEach((n, i) => {
      const grow = Math.min(Math.max((t - 0.35 - i * 0.09) / 0.55, 0), 1);
      const base = grow === 0 ? 0.001 : easeOutBack(grow);
      const want = (i === selected ? 1.5 : 1) * base;
      n.scale.setScalar(grow < 1 ? want : n.scale.x + (want - n.scale.x) * 0.12);
      n.position.y = Math.sin(t * 1.4 + i * 0.9) * 0.06;
    });
    halo.position.copy(nodes[selected].position);
    halo.scale.setScalar((1 + Math.sin(t * 3) * 0.06) * intro);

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
      const fade = Math.min(d.t * 6, (1 - d.t) * 6, 1) * intro;
      d.mesh.scale.setScalar(Math.max(fade, 0.001));
    }

    // Mouse parallax: the camera leans a little towards the pointer.
    camera.position.x += (camHome.x + pointer.x * 0.9 - camera.position.x) * 0.05;
    camera.position.y += (camHome.y - pointer.y * 0.5 - camera.position.y) * 0.05;
    camera.lookAt(0, -0.35, 0);

    renderer.render(scene, camera);

    nodes.forEach((n, i) => {
      const label = labelEls[i];
      if (!label) return;
      n.getWorldPosition(tmp);
      // 0 = behind the core, 1 = nearest the visitor.
      const depth = (tmp.z / R + 1) / 2;
      tmp.y += 0.62;
      tmp.project(camera);
      label.style.left = `${((tmp.x + 1) / 2) * w}px`;
      label.style.top = `${((1 - tmp.y) / 2) * h}px`;
      label.style.setProperty("--d", (depth * Math.min(n.scale.x, 1)).toFixed(3));
      label.style.zIndex = i === selected ? 6 : depth > 0.5 ? 4 : 1;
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
    select(i, focus) {
      selected = i;
      if (!focus) return;
      // Node angle a sits at the front (facing the camera) when rot = a - 90°.
      const want = ((NODES[i].angle - 90) * Math.PI) / 180;
      const turn = Math.PI * 2;
      target = want + Math.round((rot - want) / turn) * turn;
      vel = 0;
      lastTouch = clock.elapsedTime + 2.5;
    },
    dispose() {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      el.removeEventListener("click", onClickCapture, true);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
      scene.traverse((o) => {
        o.geometry?.dispose?.();
        o.material?.map?.dispose?.();
        o.material?.dispose?.();
      });
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
