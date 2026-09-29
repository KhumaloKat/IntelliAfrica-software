"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

type Floater = {
  object: THREE.Object3D;
  baseY: number;
  phase: number;
  amount: number;
};

type Kit = {
  aluminum: THREE.MeshPhysicalMaterial;
  darkMetal: THREE.MeshStandardMaterial;
  rackFace: THREE.MeshStandardMaterial;
  bezel: THREE.MeshStandardMaterial;
  keys: THREE.MeshStandardMaterial;
  screen: THREE.MeshStandardMaterial;
  glass: THREE.MeshPhysicalMaterial;
  cloud: THREE.MeshPhysicalMaterial;
  cloudShade: THREE.MeshPhysicalMaterial;
  floor: THREE.MeshPhysicalMaterial;
  floorEdge: THREE.MeshStandardMaterial;
  panel: THREE.MeshStandardMaterial;
  led: THREE.MeshStandardMaterial;
  warmLed: THREE.MeshStandardMaterial;
  window: THREE.MeshStandardMaterial;
  concrete: THREE.MeshStandardMaterial;
};

export function CloudScene() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) {
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.environmentIntensity = 0.72;
    const pmrem = new THREE.PMREMGenerator(renderer);
    const environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = environment;
    pmrem.dispose();

    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 50);
    camera.position.set(8.2, 6.4, 8.2);
    camera.lookAt(0, 0.7, 0);

    scene.add(new THREE.AmbientLight(0xf4f7fb, 0.38));
    scene.add(new THREE.HemisphereLight(0xe8f1ff, 0x1e3a5f, 0.55));
    const key = new THREE.DirectionalLight(0xfffaf5, 2.1);
    key.position.set(4.5, 8.5, 5.5);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.near = 1;
    key.shadow.camera.far = 24;
    key.shadow.camera.left = -7;
    key.shadow.camera.right = 7;
    key.shadow.camera.top = 7;
    key.shadow.camera.bottom = -7;
    key.shadow.bias = -0.0004;
    key.shadow.normalBias = 0.025;
    scene.add(key);
    const fill = new THREE.DirectionalLight(0x9ec5ff, 0.45);
    fill.position.set(-6, 3.5, -2);
    scene.add(fill);
    const rim = new THREE.DirectionalLight(0xffffff, 0.55);
    rim.position.set(-2, 6, 7);
    scene.add(rim);

    const diorama = new THREE.Group();
    diorama.position.set(-0.05, 0.05, 0);
    diorama.scale.setScalar(0.98);
    scene.add(diorama);

    const screenTexture = makeScreenTexture();
    const keyTexture = makeKeyboardTexture();
    const rackTexture = makeRackTexture();
    const kit = makeKit(screenTexture, keyTexture, rackTexture);
    const textures = [screenTexture, keyTexture, rackTexture, environment];

    const floaters: Floater[] = [];
    const contact = shadowDisc();
    contact.position.y = -0.01;
    diorama.add(contact);

    const edge = new THREE.Mesh(new RoundedBoxGeometry(5.45, 0.22, 3.55, 2, 0.04), kit.floorEdge);
    edge.position.y = 0.06;
    edge.receiveShadow = true;
    diorama.add(edge);

    const platform = new THREE.Mesh(new RoundedBoxGeometry(5.15, 0.08, 3.25, 2, 0.03), kit.floor);
    platform.position.y = 0.16;
    platform.receiveShadow = true;
    diorama.add(platform);

    addTrace(diorama, -1.55, 0.55, 1.35, -0.15);
    addTrace(diorama, 0.05, 0.15, 1.65, -0.55);
    addTrace(diorama, -0.35, -0.75, 1.15, 0.55);

    addBuilding(diorama, kit);
    const laptopA = addLaptop(diorama, kit, -1.35, 0.55, 0.42);
    const laptopB = addLaptop(diorama, kit, 0.2, 0.12, -0.18);
    const rack = addRack(diorama, kit, 1.55, -0.55, 0.98);
    const phone = addDevice(diorama, kit, -0.2, -0.9);

    const island = new THREE.Group();
    island.position.set(1.85, 0.22, 1.12);
    diorama.add(island);
    const islandSlab = new THREE.Mesh(new RoundedBoxGeometry(1.55, 0.08, 0.9, 2, 0.03), kit.floor);
    islandSlab.position.y = 0.04;
    islandSlab.castShadow = true;
    islandSlab.receiveShadow = true;
    island.add(islandSlab);
    addRack(island, kit, -0.28, 0.02, 0.52);
    addRack(island, kit, 0.3, 0.04, 0.72);
    floaters.push({ object: island, baseY: island.position.y, phase: 0.4, amount: 0.07 });

    const mainCloud = addCloud(diorama, kit, 0.15, 1.95, -0.15, 1);
    const sideCloud = addCloud(diorama, kit, 1.9, 2.35, -1.05, 0.5);
    const smallCloud = addCloud(diorama, kit, -1.75, 2.15, -0.85, 0.36);
    floaters.push(
      { object: mainCloud, baseY: mainCloud.position.y, phase: 0.2, amount: 0.1 },
      { object: sideCloud, baseY: sideCloud.position.y, phase: 1.4, amount: 0.08 },
      { object: smallCloud, baseY: smallCloud.position.y, phase: 2.1, amount: 0.07 },
    );

    const panelA = addPanel(diorama, kit, -2.15, 1.2, -0.3, 0.42, 0.62);
    const panelB = addPanel(diorama, kit, 2.2, 1.5, 0.2, 0.36, 0.68);
    floaters.push(
      { object: panelA, baseY: panelA.position.y, phase: 0.8, amount: 0.08 },
      { object: panelB, baseY: panelB.position.y, phase: 1.8, amount: 0.07 },
    );

    connect(diorama, new THREE.Vector3(-1.35, 0.75, 0.55), new THREE.Vector3(-0.35, 1.55, -0.1));
    connect(diorama, new THREE.Vector3(0.2, 0.75, 0.12), new THREE.Vector3(0.25, 1.55, -0.1));
    connect(diorama, new THREE.Vector3(1.55, 1.1, -0.55), new THREE.Vector3(0.7, 1.65, -0.15));
    connect(diorama, new THREE.Vector3(-2.15, 0.9, -0.3), new THREE.Vector3(-0.75, 1.65, -0.2));
    connect(diorama, new THREE.Vector3(2.2, 1.15, 0.2), new THREE.Vector3(1.15, 1.8, -0.25));

    const pointer = new THREE.Vector2(0, 0);
    const drag = { active: false, x: 0, y: 0 };
    const spin = { x: 0.15, y: -0.55 };
    const target = { x: 0.15, y: -0.55 };
    let pulse = 0;

    const resize = () => {
      const width = host.clientWidth;
      const height = host.clientHeight;
      if (width === 0 || height === 0) {
        return;
      }
      const aspect = width / height;
      const fit = 4.15;
      if (aspect >= 1) {
        camera.top = fit;
        camera.bottom = -fit;
        camera.left = -fit * aspect;
        camera.right = fit * aspect;
      } else {
        camera.left = -fit;
        camera.right = fit;
        camera.top = fit / aspect;
        camera.bottom = -fit / aspect;
      }
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    resize();

    const onPointerDown = (event: PointerEvent) => {
      drag.active = true;
      drag.x = event.clientX;
      drag.y = event.clientY;
      host.setPointerCapture(event.pointerId);
      pulse = 1;
    };
    const onPointerMove = (event: PointerEvent) => {
      const bounds = host.getBoundingClientRect();
      pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
      pointer.y = ((event.clientY - bounds.top) / bounds.height) * 2 - 1;
      if (!drag.active) {
        target.y = -0.55 + pointer.x * 0.35;
        target.x = 0.15 + pointer.y * 0.12;
        return;
      }
      const dx = event.clientX - drag.x;
      const dy = event.clientY - drag.y;
      drag.x = event.clientX;
      drag.y = event.clientY;
      target.y += dx * 0.008;
      target.x = THREE.MathUtils.clamp(target.x + dy * 0.004, -0.2, 0.55);
    };
    const endDrag = (event: PointerEvent) => {
      drag.active = false;
      if (host.hasPointerCapture(event.pointerId)) {
        host.releasePointerCapture(event.pointerId);
      }
    };
    const stopDrag = () => {
      drag.active = false;
    };

    host.addEventListener("pointerdown", onPointerDown);
    host.addEventListener("pointermove", onPointerMove);
    host.addEventListener("pointerup", endDrag);
    host.addEventListener("pointercancel", endDrag);
    host.addEventListener("pointerleave", stopDrag);

    const observer = new ResizeObserver(resize);
    observer.observe(host);

    let frame = 0;
    const started = performance.now();
    const animate = () => {
      frame = window.requestAnimationFrame(animate);
      const time = (performance.now() - started) / 1000;
      if (!reducedMotion && !drag.active) {
        target.y += 0.0016;
      }
      spin.x += (target.x - spin.x) * 0.07;
      spin.y += (target.y - spin.y) * 0.07;
      diorama.rotation.x = spin.x;
      diorama.rotation.y = spin.y;
      pulse *= 0.94;

      for (const item of floaters) {
        const drift = reducedMotion ? 0 : Math.sin(time * 1.15 + item.phase) * item.amount;
        item.object.position.y = item.baseY + drift + pulse * item.amount;
      }
      laptopA.rotation.y = 0.42 + Math.sin(time * 0.4) * 0.02;
      laptopB.rotation.y = -0.18;
      rack.position.y = 0.2;
      phone.position.y = 0.2;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      host.removeEventListener("pointerdown", onPointerDown);
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerup", endDrag);
      host.removeEventListener("pointercancel", endDrag);
      host.removeEventListener("pointerleave", stopDrag);
      diorama.traverse((object) => {
        const mesh = object as THREE.Mesh;
        mesh.geometry?.dispose();
      });
      for (const material of Object.values(kit)) {
        material.dispose();
      }
      for (const texture of textures) {
        texture.dispose();
      }
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      className="hero-cloud"
      role="img"
      aria-label="Interactive data centre. Drag to turn the servers, computers, and clouds."
    />
  );
}

function makeKit(screenMap: THREE.Texture, keyMap: THREE.Texture, rackMap: THREE.Texture): Kit {
  return {
    aluminum: new THREE.MeshPhysicalMaterial({
      color: 0xd5dde8,
      metalness: 0.92,
      roughness: 0.28,
      clearcoat: 0.35,
      clearcoatRoughness: 0.4,
      envMapIntensity: 0.85,
    }),
    darkMetal: new THREE.MeshStandardMaterial({
      color: 0x1c2433,
      metalness: 0.72,
      roughness: 0.38,
      envMapIntensity: 0.6,
    }),
    rackFace: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.35,
      roughness: 0.48,
      map: rackMap,
    }),
    bezel: new THREE.MeshStandardMaterial({
      color: 0x111827,
      metalness: 0.55,
      roughness: 0.42,
    }),
    keys: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.15,
      roughness: 0.72,
      map: keyMap,
    }),
    screen: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0x7dd3fc,
      emissiveIntensity: 0.28,
      emissiveMap: screenMap,
      map: screenMap,
      roughness: 0.22,
      metalness: 0.05,
    }),
    glass: new THREE.MeshPhysicalMaterial({
      color: 0xc5dff8,
      metalness: 0,
      roughness: 0.06,
      transmission: 0.62,
      thickness: 0.25,
      transparent: true,
      opacity: 0.72,
      envMapIntensity: 1,
      side: THREE.DoubleSide,
    }),
    cloud: new THREE.MeshPhysicalMaterial({
      color: 0xf7fbff,
      roughness: 0.92,
      metalness: 0,
      sheen: 1,
      sheenRoughness: 0.55,
      sheenColor: new THREE.Color(0xdbeafe),
      transparent: true,
      opacity: 0.96,
    }),
    cloudShade: new THREE.MeshPhysicalMaterial({
      color: 0xd7e6f8,
      roughness: 0.96,
      metalness: 0,
      sheen: 0.8,
      sheenRoughness: 0.7,
      sheenColor: new THREE.Color(0xbfdbfe),
    }),
    floor: new THREE.MeshPhysicalMaterial({
      color: 0x1d4ed8,
      metalness: 0.18,
      roughness: 0.32,
      clearcoat: 0.45,
      clearcoatRoughness: 0.35,
      envMapIntensity: 0.55,
    }),
    floorEdge: new THREE.MeshStandardMaterial({
      color: 0x163e86,
      metalness: 0.22,
      roughness: 0.48,
    }),
    panel: new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      metalness: 0.08,
      roughness: 0.4,
    }),
    led: new THREE.MeshStandardMaterial({
      color: 0x4ade80,
      emissive: 0x22c55e,
      emissiveIntensity: 1.4,
      roughness: 0.35,
    }),
    warmLed: new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      emissive: 0xf59e0b,
      emissiveIntensity: 1.1,
      roughness: 0.4,
    }),
    window: new THREE.MeshStandardMaterial({
      color: 0x7dd3fc,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.55,
      roughness: 0.2,
      metalness: 0.05,
    }),
    concrete: new THREE.MeshStandardMaterial({
      color: 0x243044,
      metalness: 0.12,
      roughness: 0.78,
    }),
  };
}

function paintTexture(width: number, height: number, draw: (context: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) {
    return new THREE.CanvasTexture(canvas);
  }
  draw(context);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function makeScreenTexture() {
  return paintTexture(256, 160, (context) => {
    context.fillStyle = "#07111f";
    context.fillRect(0, 0, 256, 160);
    context.fillStyle = "#123056";
    context.fillRect(0, 0, 256, 22);
    context.fillStyle = "#7dd3fc";
    context.fillRect(12, 8, 46, 6);
    context.fillStyle = "#38bdf8";
    for (const [x, h] of [
      [24, 48],
      [52, 72],
      [80, 36],
      [108, 86],
      [136, 58],
    ] as const) {
      context.fillRect(x, 128 - h, 16, h);
    }
    context.strokeStyle = "rgba(186, 230, 253, 0.85)";
    context.lineWidth = 3;
    context.beginPath();
    context.moveTo(168, 112);
    context.bezierCurveTo(190, 70, 210, 96, 236, 48);
    context.stroke();
    context.fillStyle = "#22c55e";
    context.beginPath();
    context.arc(228, 12, 4, 0, Math.PI * 2);
    context.fill();
  });
}

function makeKeyboardTexture() {
  return paintTexture(256, 128, (context) => {
    context.fillStyle = "#1e293b";
    context.fillRect(0, 0, 256, 128);
    context.fillStyle = "#475569";
    for (let row = 0; row < 5; row += 1) {
      for (let col = 0; col < 14; col += 1) {
        const width = row === 4 && col === 6 ? 46 : 12;
        if (row === 4 && col > 6 && col < 10) {
          continue;
        }
        context.fillRect(8 + col * 17, 8 + row * 23, width, 14);
      }
    }
  });
}

function makeRackTexture() {
  return paintTexture(128, 256, (context) => {
    context.fillStyle = "#121820";
    context.fillRect(0, 0, 128, 256);
    for (let index = 0; index < 10; index += 1) {
      const y = 12 + index * 24;
      context.fillStyle = index % 3 === 0 ? "#1e293b" : "#0f172a";
      context.fillRect(8, y, 112, 16);
      context.fillStyle = "#334155";
      context.fillRect(14, y + 5, 70, 3);
      context.fillStyle = index === 4 ? "#f59e0b" : "#22c55e";
      context.fillRect(100, y + 5, 6, 6);
    }
  });
}

function shadowDisc() {
  const texture = paintTexture(128, 128, (context) => {
    const gradient = context.createRadialGradient(64, 64, 8, 64, 64, 64);
    gradient.addColorStop(0, "rgba(2, 8, 23, 0.38)");
    gradient.addColorStop(1, "rgba(2, 8, 23, 0)");
    context.fillStyle = gradient;
    context.fillRect(0, 0, 128, 128);
  });
  const mesh = new THREE.Mesh(
    new THREE.CircleGeometry(3.1, 40),
    new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false }),
  );
  mesh.rotation.x = -Math.PI / 2;
  return mesh;
}

function box(
  width: number,
  height: number,
  depth: number,
  material: THREE.Material,
  x: number,
  y: number,
  z: number,
  radius = 0.02,
) {
  const mesh = new THREE.Mesh(new RoundedBoxGeometry(width, height, depth, 2, radius), material);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function addBuilding(parent: THREE.Object3D, kit: Kit) {
  const building = new THREE.Group();
  building.position.set(-0.15, 0.2, -1.05);
  building.add(box(1.7, 0.08, 1.15, kit.concrete, 0, 0.04, 0, 0.02));
  building.add(box(1.48, 0.78, 0.92, kit.concrete, 0, 0.48, 0, 0.03));
  const glassFront = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.58, 0.02), kit.glass);
  glassFront.position.set(0, 0.5, 0.47);
  building.add(glassFront);
  const glassSide = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.58, 0.74), kit.glass);
  glassSide.position.set(0.75, 0.5, 0);
  building.add(glassSide);
  for (const y of [0.32, 0.5, 0.68]) {
    building.add(box(1.2, 0.045, 0.02, kit.window, 0, y, 0.49, 0.008));
  }
  building.add(box(1.58, 0.06, 1.02, kit.darkMetal, 0, 0.9, 0, 0.02));
  building.add(box(0.28, 0.16, 0.28, kit.aluminum, -0.38, 1.02, -0.12, 0.02));
  building.add(box(0.22, 0.12, 0.22, kit.aluminum, 0.28, 0.99, 0.08, 0.02));
  const glow = new THREE.Mesh(
    new THREE.BoxGeometry(0.9, 0.4, 0.04),
    kit.window,
  );
  glow.position.set(0, 0.48, 0.2);
  building.add(glow);
  parent.add(building);
}

function addLaptop(parent: THREE.Object3D, kit: Kit, x: number, z: number, yaw: number) {
  const laptop = new THREE.Group();
  laptop.position.set(x, 0.2, z);
  laptop.rotation.y = yaw;
  laptop.add(box(1.02, 0.055, 0.68, kit.aluminum, 0, 0.028, 0.02, 0.02));
  const deck = box(0.78, 0.012, 0.38, kit.keys, 0, 0.06, 0.08, 0.004);
  laptop.add(deck);
  laptop.add(box(0.22, 0.008, 0.16, kit.bezel, 0, 0.068, 0.28, 0.004));
  const hinge = new THREE.Mesh(
    new THREE.CylinderGeometry(0.025, 0.025, 0.9, 12),
    kit.bezel,
  );
  hinge.rotation.z = Math.PI / 2;
  hinge.position.set(0, 0.07, -0.3);
  hinge.castShadow = true;
  laptop.add(hinge);
  const lid = new THREE.Group();
  lid.position.set(0, 0.07, -0.3);
  lid.rotation.x = -1.05;
  lid.add(box(0.96, 0.62, 0.04, kit.bezel, 0, 0.31, 0, 0.015));
  const display = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.46), kit.screen);
  display.position.set(0, 0.31, 0.024);
  lid.add(display);
  laptop.add(lid);
  parent.add(laptop);
  return laptop;
}

function addRack(parent: THREE.Object3D, kit: Kit, x: number, z: number, height: number) {
  const rack = new THREE.Group();
  rack.position.set(x, 0.2, z);
  rack.add(box(0.52, height, 0.4, kit.darkMetal, 0, height / 2, 0, 0.02));
  const face = new THREE.Mesh(new THREE.PlaneGeometry(0.4, height * 0.86), kit.rackFace);
  face.position.set(0, height / 2, 0.205);
  rack.add(face);
  rack.add(box(0.46, 0.03, 0.42, kit.aluminum, 0, height + 0.01, 0, 0.008));
  const bays = Math.max(3, Math.round(height * 5));
  for (let index = 0; index < bays; index += 1) {
    const lit = index % 4 === 1;
    const lamp = box(0.03, 0.03, 0.02, lit ? kit.warmLed : kit.led, 0.16, 0.12 + index * ((height - 0.16) / bays), 0.22, 0.004);
    rack.add(lamp);
  }
  parent.add(rack);
  return rack;
}

function addDevice(parent: THREE.Object3D, kit: Kit, x: number, z: number) {
  const device = new THREE.Group();
  device.position.set(x, 0.2, z);
  device.rotation.y = 0.7;
  device.add(box(0.34, 0.035, 0.58, kit.aluminum, 0, 0.02, 0, 0.012));
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.42), kit.screen);
  glass.rotation.x = -Math.PI / 2;
  glass.position.set(0, 0.04, 0);
  device.add(glass);
  parent.add(device);
  return device;
}

function addCloud(parent: THREE.Object3D, kit: Kit, x: number, y: number, z: number, scale: number) {
  const cloud = new THREE.Group();
  cloud.position.set(x, y, z);
  cloud.scale.setScalar(scale);
  const puffs: Array<[number, number, number, number, boolean]> = [
    [0, 0.04, 0, 0.4, false],
    [-0.36, -0.04, 0.04, 0.3, true],
    [0.38, -0.01, 0.02, 0.32, true],
    [-0.1, 0.2, -0.02, 0.26, false],
    [0.16, 0.18, 0.05, 0.24, false],
    [0.02, -0.16, 0.08, 0.28, true],
    [-0.2, 0.02, -0.12, 0.22, true],
    [0.22, 0.05, -0.1, 0.2, false],
  ];
  for (const [px, py, pz, radius, shaded] of puffs) {
    const puff = new THREE.Mesh(
      new THREE.SphereGeometry(radius, 28, 20),
      shaded ? kit.cloudShade : kit.cloud,
    );
    puff.position.set(px, py, pz);
    puff.castShadow = false;
    cloud.add(puff);
  }
  parent.add(cloud);
  return cloud;
}

function addPanel(parent: THREE.Object3D, kit: Kit, x: number, y: number, z: number, width: number, height: number) {
  const panel = new THREE.Group();
  panel.position.set(x, y, z);
  panel.rotation.y = 0.4;
  panel.add(box(width, height, 0.035, kit.panel, 0, 0, 0, 0.012));
  panel.add(box(width * 0.62, 0.045, 0.012, kit.window, 0, height * 0.18, 0.02, 0.004));
  panel.add(box(width * 0.46, 0.045, 0.012, kit.window, 0, 0, 0.02, 0.004));
  panel.add(box(width * 0.5, 0.045, 0.012, kit.window, 0, -height * 0.18, 0.02, 0.004));
  parent.add(panel);
  return panel;
}

function addTrace(parent: THREE.Object3D, x1: number, z1: number, x2: number, z2: number) {
  const points = [
    new THREE.Vector3(x1, 0.21, z1),
    new THREE.Vector3((x1 + x2) / 2, 0.21, z1),
    new THREE.Vector3((x1 + x2) / 2, 0.21, z2),
    new THREE.Vector3(x2, 0.21, z2),
  ];
  const geometry = new THREE.BufferGeometry().setFromPoints(points);
  const line = new THREE.Line(
    geometry,
    new THREE.LineBasicMaterial({ color: 0xdbeafe, transparent: true, opacity: 0.7 }),
  );
  parent.add(line);
}

const linkMaterial = new THREE.MeshStandardMaterial({
  color: 0xe0f2fe,
  emissive: 0xbae6fd,
  emissiveIntensity: 0.35,
  roughness: 0.4,
});

function connect(parent: THREE.Object3D, from: THREE.Vector3, to: THREE.Vector3) {
  const steps = 8;
  for (let index = 0; index <= steps; index += 1) {
    const t = index / steps;
    const position = from.clone().lerp(to, t);
    position.y += Math.sin(t * Math.PI) * 0.16;
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.028, 10, 8), linkMaterial);
    dot.position.copy(position);
    parent.add(dot);
  }
}
