import * as THREE from "three";
import { GLTFExporter } from "three/addons/exporters/GLTFExporter.js";

const $ = (id) => document.getElementById(id);
const STORAGE_KEY = "dentopia-model-studio-v1";
const VARIANTS = {
  "vertical-knot": {
    letter: "A", name: "Nudo vertical", label: "A · NUDO VERTICAL",
    description: "Volumen compacto y vertical. La opción más clara para evaluar primero.",
    params: {
      width: 0.58, height: 1.75, strands: 7, strandRadius: 0.071,
      twist: 1.35, looseness: 0.18, eyeSize: 1, eyeSpread: 0.17,
      armLength: 0.85, roughness: 0.38,
      baseColor: "#e5b45e", lightColor: "#f5d78a", shadowColor: "#b77b38"
    }
  },
  "loose-bundle": {
    letter: "B", name: "Haz suelto", label: "B · HAZ SUELTO",
    description: "Una masa más ancha y asimétrica, con algunos extremos abiertos.",
    params: {
      width: 0.72, height: 1.58, strands: 8, strandRadius: 0.066,
      twist: 0.72, looseness: 0.62, eyeSize: 0.96, eyeSpread: 0.18,
      armLength: 0.9, roughness: 0.42,
      baseColor: "#e7b85f", lightColor: "#f7dc91", shadowColor: "#ac7135"
    }
  },
  "spiral-wrap": {
    letter: "C", name: "Espiral enrollada", label: "C · ESPIRAL ENROLLADA",
    description: "Una curva dominante rodea el cuerpo. Debemos vigilar que no se confunda con Fusilli.",
    params: {
      width: 0.62, height: 1.74, strands: 6, strandRadius: 0.078,
      twist: 2.35, looseness: 0.27, eyeSize: 0.98, eyeSpread: 0.165,
      armLength: 0.82, roughness: 0.35,
      baseColor: "#e9ba62", lightColor: "#f9df98", shadowColor: "#b77a39"
    }
  }
};

function clone(value) { return JSON.parse(JSON.stringify(value)); }
function createInitialState() {
  const history = {};
  const drafts = {};
  const activeIndex = {};
  const checklists = {};
  Object.entries(VARIANTS).forEach(([key, variant]) => {
    const entry = {
      version: 1, status: "concept", notes: "Primera construcción paramétrica. Aún no aprobada.",
      createdAt: new Date().toISOString(), params: clone(variant.params)
    };
    history[key] = [entry];
    drafts[key] = clone(variant.params);
    activeIndex[key] = 0;
    checklists[key] = [false, false, false, false, false];
  });
  return {
    schema: "dentopia-model-studio", schemaVersion: 1,
    characterId: "spaghetti", activeVariant: "vertical-knot",
    history, drafts, activeIndex, checklists,
    iterationNote: "",
    characterApproved: false
  };
}
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const saved = JSON.parse(raw);
    if (saved.schema !== "dentopia-model-studio" || !saved.history || !saved.drafts) return createInitialState();
    const base = createInitialState();
    Object.keys(VARIANTS).forEach((key) => {
      if (!Array.isArray(saved.history[key]) || !saved.history[key].length) saved.history[key] = base.history[key];
      if (!saved.drafts[key]) saved.drafts[key] = clone(saved.history[key][saved.history[key].length - 1].params);
      if (!Number.isInteger(saved.activeIndex[key])) saved.activeIndex[key] = saved.history[key].length - 1;
    });
    if (!saved.checklists || typeof saved.checklists !== "object") {
      saved.checklists = clone(base.checklists);
      if (Array.isArray(saved.checklist)) {
        const legacyKey = VARIANTS[saved.activeVariant] ? saved.activeVariant : "vertical-knot";
        saved.checklists[legacyKey] = saved.checklist.slice(0, 5);
      }
    }
    Object.keys(VARIANTS).forEach((key) => {
      if (!Array.isArray(saved.checklists[key])) saved.checklists[key] = [false, false, false, false, false];
      saved.checklists[key] = Array.from({ length: 5 }, (_, i) => !!saved.checklists[key][i]);
    });
    if (!VARIANTS[saved.activeVariant]) saved.activeVariant = "vertical-knot";
    saved.iterationNote = typeof saved.iterationNote === "string" ? saved.iterationNote : "";
    delete saved.checklist;
    return { ...base, ...saved };
  } catch {
    return createInitialState();
  }
}
let state = loadState();
let activeParams = clone(state.drafts[state.activeVariant]);
let silhouetteMode = false;
let gridVisible = true;
let renderer, scene, camera, modelRoot, gridHelper, floor;
let frameHandle = 0;
let toastHandle = 0;
let compareRenderers = [];
let dragState = null;

function persist(showState = true) {
  try {
    state.drafts[state.activeVariant] = clone(activeParams);
    state.iterationNote = $("iterationNote")?.value ?? state.iterationNote ?? "";
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    if (showState) {
      $("saveState").innerHTML = '<span class="save-dot"></span> Guardado local';
      $("saveState").title = "Los datos se guardaron en este navegador.";
    }
  } catch (error) {
    $("saveState").innerHTML = '<span class="save-dot" style="background:#e98d78"></span> Sin espacio';
    $("saveState").title = "No se pudo guardar: exportá un backup JSON.";
    showToast("No se pudo guardar en el navegador. Exportá un backup JSON.");
    console.error(error);
  }
}
function showToast(message) {
  const el = $("toast");
  el.textContent = message;
  el.classList.add("visible");
  clearTimeout(toastHandle);
  toastHandle = setTimeout(() => el.classList.remove("visible"), 2600);
}
function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
function cleanName(value) {
  return String(value).toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-|-$/g, "");
}
function currentHistory() { return state.history[state.activeVariant]; }
function currentEntry() {
  const list = currentHistory();
  const index = Math.min(state.activeIndex[state.activeVariant] || 0, list.length - 1);
  return list[index];
}
function selectedStatus() { return currentEntry()?.status || "concept"; }
function updateStageStatus() {
  const status = selectedStatus();
  const labels = { concept: "CONCEPT", revision: "REVISION", candidate: "CANDIDATE", approved: "MASTER APPROVED" };
  $("stageStatus").textContent = labels[status] || "CONCEPT";
  $("stageStatus").className = "status-pill" + (status === "approved" ? " approved-pill" : status === "candidate" ? " candidate-pill" : "");
  $("viewportLabel").textContent = VARIANTS[state.activeVariant].label;
  $("selectCandidateBtn").textContent = status === "candidate" ? "✓ Candidata seleccionada" : "Marcar como candidata";
  const checks = state.checklists[state.activeVariant] || [];
  const savedVersionMatchesDraft = JSON.stringify(currentEntry()?.params || {}) === JSON.stringify(activeParams);
  $("approveBtn").disabled = !checks.every(Boolean) || status === "approved" || !savedVersionMatchesDraft;
  $("approveBtn").textContent = status === "approved" ? "✓ Identidad aprobada" : !savedVersionMatchesDraft ? "Guardá la versión antes de aprobar" : "✓ Aprobar identidad maestra";
}
function disposeGroup(group) {
  if (!group) return;
  group.traverse((object) => {
    if (object.isMesh) {
      object.geometry?.dispose?.();
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      materials.forEach((material) => material?.dispose?.());
    }
  });
}
function materialFor(hex, params, silhouette = false, roughnessOverride = null) {
  return new THREE.MeshPhysicalMaterial({
    color: silhouette ? "#24262d" : hex,
    roughness: silhouette ? 1 : (roughnessOverride ?? params.roughness),
    metalness: 0,
    clearcoat: silhouette ? 0 : Math.max(0, 0.52 - params.roughness * 0.32),
    clearcoatRoughness: 0.42,
    sheen: silhouette ? 0 : 0.16,
    sheenRoughness: 0.72
  });
}
function addMesh(parent, geometry, material, position = [0, 0, 0], scale = null) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(position[0], position[1], position[2]);
  if (scale) mesh.scale.set(scale[0], scale[1], scale[2]);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}
function addTube(parent, points, radius, material, segments = 64, radialSegments = 10) {
  const curve = new THREE.CatmullRomCurve3(points, false, "centripetal");
  const mesh = addMesh(parent, new THREE.TubeGeometry(curve, segments, radius, radialSegments, false), material);
  return mesh;
}
function point(x, y, z) { return new THREE.Vector3(x, y, z); }

function buildSpaghetti(params, variantKey, forceColorMode = null) {
  const silhouette = forceColorMode === "silhouette" || (forceColorMode === null && silhouetteMode);
  const root = new THREE.Group();
  root.name = "Spaghetti";
  root.userData.characterId = "spaghetti";
  root.userData.assetType = "playable-character";
  const body = new THREE.Group();
  body.name = "Body";
  root.add(body);

  const baseMat = materialFor(params.baseColor, params, silhouette);
  const lightMat = materialFor(params.lightColor, params, silhouette, Math.max(0.16, params.roughness - 0.05));
  const shadowMat = materialFor(params.shadowColor, params, silhouette, Math.min(0.92, params.roughness + 0.12));
  const darkMat = materialFor("#3b281f", params, silhouette, 0.65);
  const creamMat = materialFor("#fff1cf", params, silhouette, 0.28);
  const pupilMat = materialFor("#33231d", params, silhouette, 0.22);

  // A small, recessed volume gives the noodle bundle depth without creating a separate human torso.
  addMesh(body, new THREE.SphereGeometry(0.48, 32, 24), baseMat, [0, 0.98, 0], [params.width * 0.9, params.height * 0.47, params.width * 0.62]);

  const strandCount = Math.round(params.strands);
  for (let i = 0; i < strandCount; i++) {
    const phase = (i / strandCount) * Math.PI * 2;
    const points = [];
    for (let j = 0; j <= 42; j++) {
      const t = j / 42;
      const envelope = 0.34 + 0.66 * Math.sin(Math.PI * (0.08 + t * 0.84));
      const radius = params.width * (0.34 + envelope * 0.48) * (1 + params.looseness * 0.1 * Math.sin(t * 9 + i));
      const angle = phase + t * params.twist * Math.PI * 2 + Math.sin(t * 8 + phase) * (0.08 + params.looseness * 0.12);
      const x = Math.cos(angle) * radius + Math.sin(t * 7 + i * 1.7) * params.looseness * 0.055;
      const z = Math.sin(angle) * radius * 0.62 + Math.cos(t * 6 + i) * params.looseness * 0.035;
      const y = 0.16 + t * params.height + Math.sin(angle * 1.15 + i) * 0.038;
      points.push(point(x, y, z));
    }
    const mat = i % 5 === 0 ? shadowMat : i % 3 === 0 ? lightMat : baseMat;
    addTube(body, points, params.strandRadius * (0.88 + (i % 3) * 0.07), mat, 72, 9);
  }

  // Short crossing loops make the center read as one tied bundle, not a wig or a pile of loose lines.
  const loopCount = variantKey === "loose-bundle" ? 5 : variantKey === "spiral-wrap" ? 4 : 3;
  for (let i = 0; i < loopCount; i++) {
    const points = [];
    const phase = i * 0.82;
    for (let j = 0; j <= 52; j++) {
      const t = j / 52 * Math.PI * 2;
      const x = Math.cos(t + phase * 0.22) * params.width * (0.68 + 0.04 * i);
      const z = Math.sin(t + phase * 0.35) * params.width * 0.46;
      const y = 0.92 + Math.sin(t * (1.1 + i * 0.04) + phase) * params.height * 0.19;
      points.push(point(x, y, z));
    }
    const curve = new THREE.CatmullRomCurve3(points, true, "centripetal");
    const tube = addMesh(body, new THREE.TubeGeometry(curve, 84, params.strandRadius * 0.78, 9, true), i % 2 ? lightMat : baseMat);
    tube.name = "Crossing noodle " + (i + 1);
  }

  // A few loose tips break the silhouette. Their number is tied to looseness, not random.
  const looseCount = Math.max(1, Math.round(params.looseness * 7));
  for (let i = 0; i < looseCount; i++) {
    const angle = (i / looseCount) * Math.PI * 2 + 0.35;
    const side = Math.cos(angle);
    const front = Math.sin(angle);
    const startY = 1.15 + (i % 3) * 0.16;
    const startR = params.width * 0.5;
    const points = [
      point(side * startR, startY, front * startR * 0.6),
      point(side * (startR + 0.12), startY + 0.11, front * (startR * 0.6 + 0.08)),
      point(side * (startR + 0.2 + params.looseness * 0.12), startY + 0.02, front * (startR * 0.6 + 0.1)),
      point(side * (startR + 0.12), startY - 0.1, front * (startR * 0.6 + 0.06))
    ];
    addTube(body, points, params.strandRadius * 0.72, i % 2 ? lightMat : baseMat, 36, 8);
  }

  // The spiral candidate gets one stronger, continuous wrapping strand.
  if (variantKey === "spiral-wrap") {
    const points = [];
    for (let j = 0; j <= 96; j++) {
      const t = j / 96;
      const angle = t * Math.PI * 5.2;
      const radius = params.width * (0.86 - 0.16 * Math.cos(t * Math.PI));
      const y = 0.36 + t * params.height * 0.72;
      points.push(point(Math.cos(angle) * radius, y, Math.sin(angle) * radius * 0.6));
    }
    addTube(body, points, params.strandRadius * 0.92, lightMat, 110, 10);
  }

  // Arms are continuations of pasta strands; no glove-like hands or human shoulders.
  [-1, 1].forEach((side) => {
    const reach = params.armLength;
    const armPoints = [
      point(side * params.width * 0.46, 0.92, 0.02),
      point(side * (params.width * 0.67), 1.01, 0.1),
      point(side * (params.width * 0.82 + reach * 0.12), 0.89, 0.19),
      point(side * (params.width * 0.8 + reach * 0.2), 0.73, 0.25)
    ];
    addTube(body, armPoints, params.strandRadius * 0.95, baseMat, 44, 9);
    const tip = armPoints[armPoints.length - 1];
    addMesh(body, new THREE.SphereGeometry(params.strandRadius * 0.92, 14, 10), lightMat, [tip.x, tip.y, tip.z]);
  });

  // Two short, compact supports keep the creature stable without turning it into a humanoid.
  [-1, 1].forEach((side) => {
    const footPoints = [
      point(side * 0.12, 0.29, 0.02),
      point(side * 0.18, 0.16, 0.12),
      point(side * 0.31, 0.095, 0.25),
      point(side * 0.38, 0.12, 0.24)
    ];
    addTube(body, footPoints, params.strandRadius * 1.05, baseMat, 28, 9);
    const sideStrand = [
      point(side * 0.16, 0.25, -0.01),
      point(side * 0.27, 0.12, 0.13),
      point(side * 0.37, 0.1, 0.2)
    ];
    addTube(body, sideStrand, params.strandRadius * 0.62, lightMat, 20, 8);
  });

  // The face is embedded in the upper front surface; it has no separate head, nose or ears.
  const faceZ = params.width * 0.64 + 0.055;
  const eyeY = 1.2;
  [-1, 1].forEach((side) => {
    const x = side * params.eyeSpread;
    const size = 0.096 * params.eyeSize;
    addMesh(body, new THREE.SphereGeometry(size * 1.07, 20, 16), creamMat, [x, eyeY, faceZ]);
    addMesh(body, new THREE.SphereGeometry(size * 0.48, 18, 14), pupilMat, [x + 0.018, eyeY - 0.005, faceZ + size * 0.82]);
    addMesh(body, new THREE.SphereGeometry(size * 0.16, 10, 8), materialFor("#ffffff", params, silhouette, 0.15), [x - 0.012, eyeY + 0.024, faceZ + size * 1.15]);
  });
  const smilePoints = [
    point(-0.065, 1.02, faceZ + 0.055),
    point(-0.03, 0.995, faceZ + 0.07),
    point(0.025, 0.995, faceZ + 0.07),
    point(0.068, 1.025, faceZ + 0.055)
  ];
  addTube(body, smilePoints, 0.018, darkMat, 16, 7);

  root.position.y = 0.0;
  return root;
}

function setupRenderer() {
  const host = $("viewport");
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  } catch (error) {
    $("loadingMessage").innerHTML = '<strong>No se pudo iniciar WebGL</strong><small>Probá actualizar el navegador o habilitar la aceleración de hardware.</small>';
    console.error(error);
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true;
  host.appendChild(renderer.domElement);

  scene = new THREE.Scene();
  scene.background = null;
  renderer.setClearColor("#172438", 0);
  scene.fog = new THREE.Fog("#172438", 8, 19);
  camera = new THREE.PerspectiveCamera(33, 1, 0.1, 60);
  resetCamera();

  const hemi = new THREE.HemisphereLight("#dce8ff", "#6c5940", 2.0);
  scene.add(hemi);
  const key = new THREE.DirectionalLight("#fff1d4", 3.2);
  key.position.set(-3.5, 6, 4);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = -4; key.shadow.camera.right = 4;
  key.shadow.camera.top = 5; key.shadow.camera.bottom = -3;
  scene.add(key);
  const fill = new THREE.DirectionalLight("#91b5e6", 1.25);
  fill.position.set(4, 3, -4); scene.add(fill);
  const rim = new THREE.PointLight("#eabf79", 42, 12, 2);
  rim.position.set(0, 3.2, -3); scene.add(rim);

  floor = new THREE.Mesh(
    new THREE.PlaneGeometry(30, 30),
    new THREE.MeshStandardMaterial({ color: "#202f43", roughness: 0.95, metalness: 0 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.025;
  floor.receiveShadow = true;
  scene.add(floor);

  gridHelper = new THREE.GridHelper(12, 24, "#65728a", "#3c4c62");
  gridHelper.position.y = 0.002;
  gridHelper.material.transparent = true;
  gridHelper.material.opacity = 0.23;
  scene.add(gridHelper);

  const baseDisc = new THREE.Mesh(
    new THREE.CircleGeometry(0.88, 48),
    new THREE.MeshBasicMaterial({ color: "#0c1119", transparent: true, opacity: 0.28 })
  );
  baseDisc.rotation.x = -Math.PI / 2;
  baseDisc.position.y = 0.003;
  scene.add(baseDisc);
  scene.userData.baseDisc = baseDisc;

  drawModel();
  const observer = new ResizeObserver(resizeRenderer);
  observer.observe(host);
  window.addEventListener("resize", resizeRenderer);
  resizeRenderer();
  animate();
  $("loadingMessage").style.display = "none";
}
function resetCamera() {
  if (!camera) return;
  camera.position.set(3.0, 2.25, 6.1);
  camera.lookAt(0, 0.98, 0);
}
function resizeRenderer() {
  if (!renderer || !camera) return;
  const width = Math.max(1, $("viewport").clientWidth);
  const height = Math.max(1, $("viewport").clientHeight);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height, false);
}
function drawModel() {
  if (!scene) return;
  if (modelRoot) {
    scene.remove(modelRoot);
    disposeGroup(modelRoot);
  }
  modelRoot = buildSpaghetti(activeParams, state.activeVariant);
  modelRoot.rotation.y = -0.18;
  modelRoot.traverse((object) => {
    if (object.isMesh) {
      object.castShadow = true;
      object.receiveShadow = true;
    }
  });
  scene.add(modelRoot);
  $("modelDimensions").textContent = (activeParams.width * 2.2).toFixed(1) + " × " + activeParams.height.toFixed(1) + " × " + (activeParams.width * 1.4).toFixed(1);
}
function animate() {
  frameHandle = requestAnimationFrame(animate);
  if (renderer && scene && camera) renderer.render(scene, camera);
}
function updateControlValues() {
  const numeric = ["width", "height", "strands", "strandRadius", "twist", "looseness", "eyeSize", "eyeSpread", "armLength", "roughness"];
  numeric.forEach((key) => {
    const input = $(key);
    input.value = activeParams[key];
    const output = $(key + "Value");
    output.textContent = key === "strands" ? String(Math.round(activeParams[key])) : Number(activeParams[key]).toFixed(key === "strandRadius" ? 3 : 2);
  });
  $("baseColor").value = activeParams.baseColor;
  $("lightColor").value = activeParams.lightColor;
  $("shadowColor").value = activeParams.shadowColor;
}
function updateModel() {
  state.drafts[state.activeVariant] = clone(activeParams);
  updateControlValues();
  drawModel();
  updateStageStatus();
  persist();
}
function bindControls() {
  const numeric = ["width", "height", "strands", "strandRadius", "twist", "looseness", "eyeSize", "eyeSpread", "armLength", "roughness"];
  numeric.forEach((key) => {
    $(key).addEventListener("input", (event) => {
      activeParams[key] = Number(event.target.value);
      updateModel();
    });
  });
  [["baseColor", "baseColor"], ["lightColor", "lightColor"], ["shadowColor", "shadowColor"]].forEach(([id, key]) => {
    $(id).addEventListener("input", (event) => {
      activeParams[key] = event.target.value;
      updateModel();
    });
  });
  document.querySelectorAll(".review-check").forEach((checkbox, index) => {
    checkbox.checked = !!(state.checklists[state.activeVariant] || [])[index];
    checkbox.addEventListener("change", () => {
      if (!state.checklists[state.activeVariant]) state.checklists[state.activeVariant] = [false, false, false, false, false];
      state.checklists[state.activeVariant][index] = checkbox.checked;
      updateStageStatus();
      persist();
    });
  });
  $("iterationNote").value = state.iterationNote || "";
  $("iterationNote").addEventListener("input", () => persist(false));
}
function renderVariantCards() {
  document.querySelectorAll(".variant-card").forEach((card) => {
    const active = card.dataset.variant === state.activeVariant;
    card.classList.toggle("active", active);
    card.addEventListener("click", () => selectVariant(card.dataset.variant));
  });
}
function selectVariant(key) {
  if (!VARIANTS[key]) return;
  state.drafts[state.activeVariant] = clone(activeParams);
  state.activeVariant = key;
  const list = state.history[key];
  const index = Math.min(state.activeIndex[key] || 0, list.length - 1);
  activeParams = clone(state.drafts[key] || list[index].params);
  if (!state.checklists[key]) state.checklists[key] = [false, false, false, false, false];
  document.querySelectorAll(".review-check").forEach((checkbox, i) => checkbox.checked = !!state.checklists[key][i]);
  $("iterationNote").value = state.iterationNote || "";
  renderVariantCards();
  updateControlValues();
  drawModel();
  renderHistory();
  updateStageStatus();
  persist();
}
function renderHistory() {
  const list = currentHistory();
  $("historyCount").textContent = list.length + (list.length === 1 ? " versión" : " versiones") + " · " + VARIANTS[state.activeVariant].name;
  const host = $("versionHistory");
  host.innerHTML = "";
  list.slice().reverse().forEach((entry) => {
    const index = list.indexOf(entry);
    const card = document.createElement("button");
    card.type = "button";
    card.className = "version-card" + (index === state.activeIndex[state.activeVariant] ? " active" : "");
    const date = new Date(entry.createdAt);
    const status = { concept: "CONCEPT", revision: "REVISION", candidate: "CANDIDATE", approved: "APPROVED" }[entry.status] || "CONCEPT";
    card.innerHTML =
      '<span class="v-top"><span>v' + String(entry.version).padStart(3, "0") + '</span><span class="version-tag">' + status + '</span></span>' +
      '<strong>' + escapeHtml(entry.notes || "Versión sin nota") + '</strong>' +
      '<small>' + date.toLocaleString("es-AR", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }) + '</small>';
    card.addEventListener("click", () => {
      state.activeIndex[state.activeVariant] = index;
      activeParams = clone(entry.params);
      state.drafts[state.activeVariant] = clone(activeParams);
      $("iterationNote").value = entry.notes || "";
      updateControlValues(); drawModel(); renderHistory(); updateStageStatus(); persist();
    });
    host.appendChild(card);
  });
}
function createVersion() {
  const list = currentHistory();
  const previous = currentEntry();
  const version = Math.max(...list.map((entry) => entry.version || 0)) + 1;
  const notes = $("iterationNote").value.trim() || "Nueva iteración de modelo";
  const entry = {
    version, status: "revision", notes, createdAt: new Date().toISOString(),
    parentVersion: previous?.version || null, params: clone(activeParams)
  };
  list.push(entry);
  state.activeIndex[state.activeVariant] = list.length - 1;
  state.drafts[state.activeVariant] = clone(activeParams);
  $("iterationNote").value = "";
  renderHistory(); updateStageStatus(); persist();
  showToast("Versión v" + String(version).padStart(3, "0") + " guardada sin sobrescribir la anterior.");
}
function markCandidate() {
  const entry = currentEntry();
  if (!entry) return;
  if (JSON.stringify(entry.params) !== JSON.stringify(activeParams)) {
    showToast("Primero guardá los cambios como una nueva versión. La candidata debe corresponder al historial.");
    return;
  }
  if (entry.status === "approved") {
    showToast("La versión maestra aprobada está protegida.");
    return;
  }
  entry.status = "candidate";
  renderHistory(); updateStageStatus(); persist();
  showToast("Candidata seleccionada para revisión. Todavía no es la identidad final.");
}
function approveMaster() {
  const entry = currentEntry();
  const checks = state.checklists[state.activeVariant] || [];
  if (!checks.every(Boolean)) return;
  if (!entry || JSON.stringify(entry.params) !== JSON.stringify(activeParams)) {
    showToast("Guardá los cambios como una nueva versión antes de aprobarla.");
    return;
  }
  const confirmed = window.confirm("¿Aprobar esta versión como identidad maestra de Spaghetti? Esta decisión puede revertirse creando una nueva revisión, pero la versión aprobada se conservará en el historial.");
  if (!confirmed) return;
  entry.status = "approved";
  state.characterApproved = true;
  renderHistory(); updateStageStatus(); persist();
  showToast("Identidad maestra marcada como aprobada.");
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}
function renderCompare() {
  disposeCompare();
  const host = $("compareGrid");
  host.innerHTML = "";
  Object.entries(VARIANTS).forEach(([key, variant]) => {
    const params = state.drafts[key] || currentLatestParams(key);
    const card = document.createElement("article");
    card.className = "compare-card";
    card.innerHTML =
      '<div class="compare-preview"><canvas></canvas></div>' +
      '<div class="compare-meta"><strong>' + variant.letter + ' · ' + variant.name + '</strong><small>' + escapeHtml(variant.description) + '</small></div>';
    host.appendChild(card);
    const canvas = card.querySelector("canvas");
    const miniRenderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    miniRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    miniRenderer.outputColorSpace = THREE.SRGBColorSpace;
    miniRenderer.toneMapping = THREE.ACESFilmicToneMapping;
    miniRenderer.toneMappingExposure = 1.08;
    miniRenderer.setSize(card.querySelector(".compare-preview").clientWidth, card.querySelector(".compare-preview").clientHeight, false);
    const miniScene = new THREE.Scene();
    miniScene.background = new THREE.Color("#1a293d");
    miniScene.add(new THREE.HemisphereLight("#dce8ff", "#735d40", 2.0));
    const keyLight = new THREE.DirectionalLight("#fff0d1", 2.8);
    keyLight.position.set(-3, 5, 4); miniScene.add(keyLight);
    const fillLight = new THREE.DirectionalLight("#8eb1e3", 1.1);
    fillLight.position.set(4, 2, -4); miniScene.add(fillLight);
    const miniFloor = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), new THREE.MeshStandardMaterial({ color: "#28384e", roughness: 1 }));
    miniFloor.rotation.x = -Math.PI / 2; miniFloor.position.y = -0.02; miniScene.add(miniFloor);
    const miniModel = buildSpaghetti(params, key, "color");
    miniModel.rotation.y = -0.18;
    miniScene.add(miniModel);
    const miniCamera = new THREE.PerspectiveCamera(34, canvas.clientWidth / canvas.clientHeight, 0.1, 30);
    miniCamera.position.set(2.8, 1.9, 5.6); miniCamera.lookAt(0, 0.95, 0);
    miniRenderer.render(miniScene, miniCamera);
    compareRenderers.push({ renderer: miniRenderer, scene: miniScene, model: miniModel });
  });
}
function currentLatestParams(key) {
  const list = state.history[key] || [];
  return clone(list[list.length - 1]?.params || VARIANTS[key].params);
}
function disposeCompare() {
  compareRenderers.forEach((item) => {
    disposeGroup(item.model);
    item.renderer.dispose();
  });
  compareRenderers = [];
}
function openCompare() {
  $("compareModal").classList.add("open");
  $("compareModal").setAttribute("aria-hidden", "false");
  requestAnimationFrame(renderCompare);
}
function closeCompare() {
  $("compareModal").classList.remove("open");
  $("compareModal").setAttribute("aria-hidden", "true");
  disposeCompare();
}
async function exportGlb() {
  if (!modelRoot) return;
  $("exportGlbBtn").disabled = true;
  $("exportGlbBtn").textContent = "Preparando GLB…";
  try {
    const exportRoot = modelRoot.clone(true);
    exportRoot.rotation.set(0, 0, 0);
    exportRoot.position.set(0, 0, 0);
    const exportScene = new THREE.Scene();
    exportScene.add(exportRoot);
    const exporter = new GLTFExporter();
    const result = await exporter.parseAsync(exportScene, { binary: true, onlyVisible: true, trs: true });
    const entry = currentEntry();
    const filename = "dentopia-spaghetti-" + cleanName(state.activeVariant) + "-v" + String(entry.version).padStart(3, "0") + ".glb";
    downloadBlob(new Blob([result], { type: "model/gltf-binary" }), filename);
    showToast("Modelo GLB exportado. Podés importarlo en el juego o en otro editor 3D.");
  } catch (error) {
    console.error(error);
    showToast("No se pudo exportar el GLB: " + (error.message || "error desconocido"));
  } finally {
    $("exportGlbBtn").disabled = false;
    $("exportGlbBtn").textContent = "↓ Exportar modelo GLB";
  }
}
function exportPng() {
  if (!renderer) return;
  renderer.domElement.toBlob((blob) => {
    if (!blob) return showToast("No se pudo generar la captura.");
    const entry = currentEntry();
    downloadBlob(blob, "dentopia-spaghetti-" + cleanName(state.activeVariant) + "-v" + String(entry.version).padStart(3, "0") + ".png");
    showToast("Captura de vista 3D exportada.");
  }, "image/png");
}
function exportBackup() {
  state.drafts[state.activeVariant] = clone(activeParams);
  const backup = {
    ...state, exportedAt: new Date().toISOString(),
    project: "DENTOPIA", studio: "3D Model Studio"
  };
  downloadBlob(new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" }), "dentopia-3d-model-studio-backup.json");
  persist();
  showToast("Backup JSON descargado.");
}
function restoreBackup(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const imported = JSON.parse(String(reader.result));
      if (imported.schema !== "dentopia-model-studio" || !imported.history || !imported.drafts) throw new Error("Este archivo no es un backup válido de DENTOPIA 3D Model Studio.");
      state = imported;
      const initial = createInitialState();
      Object.keys(VARIANTS).forEach((key) => {
        if (!Array.isArray(state.history[key]) || !state.history[key].length) state.history[key] = initial.history[key];
        if (!state.drafts[key]) state.drafts[key] = clone(state.history[key][state.history[key].length - 1].params);
        if (!Number.isInteger(state.activeIndex?.[key])) state.activeIndex[key] = state.history[key].length - 1;
        if (!Array.isArray(state.checklists?.[key])) state.checklists = { ...(state.checklists || {}), [key]: [false, false, false, false, false] };
      });
      if (Array.isArray(state.checklist) && !state.checklists?.[state.activeVariant]) {
        state.checklists[state.activeVariant] = state.checklist.slice(0, 5);
      }
      delete state.checklist;
      if (!VARIANTS[state.activeVariant]) state.activeVariant = "vertical-knot";
      if (typeof state.iterationNote !== "string") state.iterationNote = "";
      activeParams = clone(state.drafts[state.activeVariant]);
      document.querySelectorAll(".review-check").forEach((box, i) => box.checked = !!(state.checklists[state.activeVariant] || [])[i]);
      $("iterationNote").value = state.iterationNote;
      renderVariantCards(); updateControlValues(); drawModel(); renderHistory(); updateStageStatus(); persist();
      showToast("Backup restaurado correctamente.");
    } catch (error) {
      showToast(error.message || "No se pudo leer el backup.");
    }
  };
  reader.readAsText(file);
}
function bindViewportControls() {
  const canvas = () => renderer?.domElement;
  $("viewport").addEventListener("pointerdown", (event) => {
    if (!modelRoot) return;
    dragState = { x: event.clientX, y: event.clientY, ry: modelRoot.rotation.y, rx: modelRoot.rotation.x };
    $("viewport").setPointerCapture?.(event.pointerId);
  });
  $("viewport").addEventListener("pointermove", (event) => {
    if (!dragState || !modelRoot) return;
    const dx = event.clientX - dragState.x;
    const dy = event.clientY - dragState.y;
    modelRoot.rotation.y = dragState.ry + dx * 0.008;
    modelRoot.rotation.x = THREE.MathUtils.clamp(dragState.rx + dy * 0.004, -0.45, 0.45);
  });
  ["pointerup", "pointercancel", "lostpointercapture"].forEach((name) => $("viewport").addEventListener(name, () => dragState = null));
  $("viewport").addEventListener("wheel", (event) => {
    if (!camera) return;
    event.preventDefault();
    const direction = camera.position.clone().sub(point(0, 1, 0)).normalize();
    const distance = THREE.MathUtils.clamp(camera.position.distanceTo(point(0, 1, 0)) + event.deltaY * 0.003, 3.6, 10);
    camera.position.copy(point(0, 1, 0).add(direction.multiplyScalar(distance)));
    camera.lookAt(0, 0.98, 0);
  }, { passive: false });
  $("resetViewBtn").addEventListener("click", () => {
    resetCamera();
    if (modelRoot) modelRoot.rotation.set(0, -0.18, 0);
  });
  $("silhouetteBtn").addEventListener("click", () => {
    silhouetteMode = !silhouetteMode;
    $("silhouetteBtn").classList.toggle("selected", silhouetteMode);
    drawModel();
  });
  $("gridBtn").addEventListener("click", () => {
    gridVisible = !gridVisible;
    if (gridHelper) gridHelper.visible = gridVisible;
    $("gridBtn").classList.toggle("selected", gridVisible);
  });
}
function bindActions() {
  $("newVersionBtn").addEventListener("click", createVersion);
  $("selectCandidateBtn").addEventListener("click", markCandidate);
  $("approveBtn").addEventListener("click", approveMaster);
  $("compareBtn").addEventListener("click", openCompare);
  $("closeCompareBtn").addEventListener("click", closeCompare);
  $("closeCompareFooter").addEventListener("click", closeCompare);
  $("compareModal").addEventListener("click", (event) => { if (event.target === $("compareModal")) closeCompare(); });
  $("exportGlbBtn").addEventListener("click", exportGlb);
  $("exportPngBtn").addEventListener("click", exportPng);
  $("backupBtn").addEventListener("click", exportBackup);
  $("restoreBtn").addEventListener("click", () => $("restoreInput").click());
  $("restoreInput").addEventListener("change", (event) => {
    const file = event.target.files?.[0];
    if (file) restoreBackup(file);
    event.target.value = "";
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeCompare();
    if ((event.key === "f" || event.key === "F") && !["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName)) $("resetViewBtn").click();
  });
}
function init() {
  bindControls();
  bindActions();
  bindViewportControls();
  renderVariantCards();
  updateControlValues();
  renderHistory();
  updateStageStatus();
  setupRenderer();
  persist();
}
init();