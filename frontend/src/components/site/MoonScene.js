import {
  ACESFilmicToneMapping, DirectionalLight, ExtrudeGeometry, Group, HemisphereLight,
  Mesh, MeshStandardMaterial, PerspectiveCamera, Scene, Shape, SphereGeometry, WebGLRenderer,
} from 'three';

function crescent() {
  const x = .43;
  const y = .28;
  const radius = .9;
  const distance = Math.hypot(x, y);
  const angle = Math.atan2(y, x);
  const offset = Math.acos((1 + distance ** 2 - radius ** 2) / (2 * distance));
  const top = angle + offset;
  const bottom = angle - offset;
  const innerAngle = point => Math.atan2(Math.sin(point) - y, Math.cos(point) - x);
  const shape = new Shape();
  shape.absarc(0, 0, 1, top, bottom + 2 * Math.PI, false);
  shape.absarc(x, y, radius, innerAngle(bottom), innerAngle(top), true);

  const geometry = new ExtrudeGeometry(shape, {
    depth: .18, curveSegments: 32, bevelThickness: .06, bevelSize: .042, bevelSegments: 4, steps: 1,
  });
  return geometry.center();
}

export function mountMoon(canvas, stage) {
  let renderer;
  try {
    renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  } catch {
    return undefined;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.28;

  const camera = new PerspectiveCamera(33, 1, .1, 20);
  camera.position.set(0, 0, 5.85);
  const scene = new Scene();
  const group = new Group();
  scene.add(group, new HemisphereLight('#fff8eb', '#8e9b7f', 2.45));

  const keyLight = new DirectionalLight('#fff8ec', 2.5);
  keyLight.position.set(-2, 4, 5);
  const rimLight = new DirectionalLight('#d4dfca', 1.75);
  rimLight.position.set(3, 0, -3);
  scene.add(keyLight, rimLight);

  const geometry = crescent();
  const moonMaterial = new MeshStandardMaterial({ color: '#e5e9d9', roughness: .34, metalness: .14 });
  const moon = new Mesh(geometry, moonMaterial);
  moon.position.y = .22;
  moon.rotation.z = -.26;
  group.add(moon);

  const stoneGeometry = new SphereGeometry(1, 30, 20);
  const stoneMaterial = new MeshStandardMaterial({ color: '#9dad94', roughness: .67 });
  const sandMaterial = new MeshStandardMaterial({ color: '#d8ccb4', roughness: .74 });
  const stone = new Mesh(stoneGeometry, stoneMaterial);
  stone.scale.set(.73, .21, .37);
  stone.position.set(.13, -.83, -.07);
  stone.rotation.z = .09;
  const pebble = new Mesh(stoneGeometry, sandMaterial);
  pebble.scale.set(.43, .14, .26);
  pebble.position.set(-.36, -1.02, .22);
  pebble.rotation.z = .2;
  group.add(stone, pebble);

  let frame = 0;
  let targetX = -.08;
  let targetY = -.32;
  group.rotation.set(.26, .63, -.11);

  const move = () => {
    frame = 0;
    const dx = targetX - group.rotation.x;
    const dy = targetY - group.rotation.y;
    group.rotation.x += dx * .09;
    group.rotation.y += dy * .09;
    renderer.render(scene, camera);
    if (Math.abs(dx) + Math.abs(dy) > .003) frame = requestAnimationFrame(move);
  };
  const requestMove = () => {
    if (!frame) frame = requestAnimationFrame(move);
  };
  const resize = () => {
    const { clientWidth, clientHeight } = canvas;
    if (!clientWidth || !clientHeight) return;
    camera.aspect = clientWidth / clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(clientWidth, clientHeight, false);
    requestMove();
  };
  const onPointerMove = event => {
    if (event.pointerType === 'touch') return;
    const bounds = stage.getBoundingClientRect();
    targetX = -.08 + .32 * (.5 - (event.clientY - bounds.top) / bounds.height);
    targetY = -.32 + .85 * ((event.clientX - bounds.left) / bounds.width - .5);
    requestMove();
  };
  const reset = () => {
    targetX = -.08;
    targetY = -.32;
    requestMove();
  };

  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  stage.addEventListener('pointermove', onPointerMove);
  stage.addEventListener('pointerleave', reset);
  resize();

  return () => {
    observer.disconnect();
    stage.removeEventListener('pointermove', onPointerMove);
    stage.removeEventListener('pointerleave', reset);
    cancelAnimationFrame(frame);
    geometry.dispose();
    stoneGeometry.dispose();
    moonMaterial.dispose();
    stoneMaterial.dispose();
    sandMaterial.dispose();
    renderer.dispose();
  };
}
