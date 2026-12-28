import * as THREE from "three";
import { GLTFExporter } from "three/addons/exporters/GLTFExporter.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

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
  },
  "noodle-nest": {
    letter: "D", name: "Nido de hebras", label: "D · NIDO DE HEBRAS",
    description: "Fideos largos, redondos y separados, con ojos expresivos y boca de caricatura 3D.",
    params: {
      width: 0.66, height: 1.62, strands: 9, strandRadius: 0.058,
      twist: 1.35, looseness: 0.25, eyeSize: 1.24, eyeSpread: 0.185,
      armLength: 0.88, mouthSize: 1.0, roughness: 0.3,
      baseColor: "#e9b84f", lightColor: "#ffe08a", shadowColor: "#b8752b"
    }
  },
  "fork-twirl": {
    letter: "E", name: "Enroscado en tenedor", label: "E · ENROSCADO EN TENEDOR",
    description: "Spaghetti enrollado en espiral alrededor de las púas de un tenedor, listo para comer.",
    params: {
      width: 0.78, height: 1.62, strands: 8, strandRadius: 0.052,
      twist: 1.8, looseness: 0.2, eyeSize: 1.0, eyeSpread: 0.15,
      armLength: 0.9, mouthSize: 1.0, roughness: 0.32,
      baseColor: "#e9b84f", lightColor: "#ffe08a", shadowColor: "#b8752b"
    }
  },
  "fork-upright": {
    letter: "F", name: "Modelo A + tenedor vertical", label: "F · MODELO A + TENEDOR",
    description: "Conserva el cuerpo de la variante A y atraviesa el espiral con un tenedor vertical.",
    params: {
      width: 0.58, height: 1.75, strands: 7, strandRadius: 0.071,
      twist: 1.35, looseness: 0.18, eyeSize: 1, eyeSpread: 0.17,
      armLength: 0.85, roughness: 0.38,
      baseColor: "#e5b45e", lightColor: "#f5d78a", shadowColor: "#b77b38"
    }
  },
  "king-classic": {
    letter: "A", name: "Rey clásico", label: "A · REY CLÁSICO",
    characterId: "meatball-king",
    description: "Albóndiga redonda de una sola pieza, corona alta y capa real tradicional.",
    params: {
      designVersion: 3,
      width: 0.96, height: 1.86, eyeSize: 1.22, eyeSpread: 0.235,
      armLength: 0.90, mouthSize: 1.16, crownHeight: 1.06,
      capeLength: 1.10, browAngle: 0.32, roughness: 0.68,
      fatAmount: 0.70, tucoAmount: 0.30, searAmount: 0.26, granularity: 0.92,
      baseColor: "#9e5137", lightColor: "#d27d50", shadowColor: "#613226"
    }
  },
  "king-caldero-b": {
    letter: "B", name: "Rey del Caldero", label: "B · REY DEL CALDERO",
    characterId: "meatball-king",
    description: "Dos albóndigas fusionadas, manto real abierto y corona de tres puntas grandes.",
    params: {
      designVersion: 3, width: 1.04, height: 1.72,
      eyeSize: 1.30, eyeSpread: 0.25, armLength: 1.0,
      mouthSize: 1.22, crownHeight: 1.18, capeLength: 1.16, browAngle: 0.36,
      roughness: 0.66, fatAmount: 0.42, tucoAmount: 0.48, searAmount: 0.22, granularity: 0.78,
      baseColor: "#a64d32", lightColor: "#d77c49", shadowColor: "#653022"
    }
  },
  "king-costra-c": {
    letter: "C", name: "Rey Bocón", label: "C · REY BOCÓN",
    characterId: "meatball-king",
    description: "Albóndiga de carne asada con boca profunda, encías integradas y dientes encastrados.",
    params: {
      designVersion: 5, width: 1.02, height: 1.86,
      eyeSize: 1.06, eyeSpread: 0.23, armLength: 0.96,
      mouthSize: 1.30, crownHeight: 0.92, capeLength: 1.12, browAngle: 0.42,
      roughness: 0.78, fatAmount: 0.22, tucoAmount: 0.18, searAmount: 0.38, granularity: 0.62,
      baseColor: "#963b30", lightColor: "#c96849", shadowColor: "#57251f"
    }
  },
  "king-smile-d": {
    letter: "D", name: "Rey Chispa", label: "D · REY CHISPA",
    characterId: "meatball-king",
    description: "Albóndiga aventurera de naranja mandarina, corona dorada y manto violeta; rostro amplio y expresivo.",
    params: {
      designVersion: 8, width: 1.05, height: 1.86,
      eyeSize: 1.32, eyeSpread: 0.25, armLength: 0.96,
      mouthSize: 1.26, crownHeight: 0.96, capeLength: 1.20, browAngle: 0.10,
      roughness: 0.52, fatAmount: 0.16, tucoAmount: 0.08, searAmount: 0.10, granularity: 0.08,
      baseColor: "#E97837", lightColor: "#FFC451", shadowColor: "#C94C46"
    }
  }
};

const KING_CLASSIC_V1_PARAMS = {
  width: 0.90, height: 1.82, eyeSize: 1.15, eyeSpread: 0.22,
  armLength: 0.78, mouthSize: 1.10, crownHeight: 1.0,
  capeLength: 1.0, browAngle: 0.28, roughness: 0.62,
  baseColor: "#a95736", lightColor: "#d17b4e", shadowColor: "#713a29"
};
const KING_CLASSIC_V2_PARAMS = {
  designVersion: 2,
  width: 0.92, height: 1.84, eyeSize: 1.18, eyeSpread: 0.225,
  armLength: 0.88, mouthSize: 1.08, crownHeight: 1.04,
  capeLength: 1.08, browAngle: 0.30, roughness: 0.72,
  fatAmount: 0.56, tucoAmount: 0.24, searAmount: 0.16, granularity: 0.66,
  baseColor: "#9f543a", lightColor: "#cf8457", shadowColor: "#633a2c"
};
const KING_COSTRA_C_V1_PARAMS = {
  designVersion: 3, width: 1.02, height: 1.94,
  eyeSize: 1.18, eyeSpread: 0.22, armLength: 0.94,
  mouthSize: 1.18, crownHeight: 1.12, capeLength: 1.08, browAngle: 0.30,
  roughness: 0.70, fatAmount: 0.45, tucoAmount: 0.38, searAmount: 0.28, granularity: 0.80,
  baseColor: "#a65335", lightColor: "#d9824f", shadowColor: "#653427"
};
const KING_COSTRA_C_V2_PARAMS = {
  designVersion: 4, width: 1.02, height: 1.86,
  eyeSize: 1.08, eyeSpread: 0.23, armLength: 0.96,
  mouthSize: 1.34, crownHeight: 0.92, capeLength: 1.12, browAngle: 0.42,
  roughness: 0.76, fatAmount: 0.26, tucoAmount: 0.24, searAmount: 0.42, granularity: 0.68,
  baseColor: "#873b35", lightColor: "#b95e50", shadowColor: "#45252a"
};
const KING_SMILE_D_V1_PARAMS = {
  designVersion: 6, width: 1.00, height: 1.82,
  eyeSize: 1.22, eyeSpread: 0.24, armLength: 1.02,
  mouthSize: 1.16, crownHeight: 1.08, capeLength: 1.12, browAngle: 0.18,
  roughness: 0.54, fatAmount: 0.22, tucoAmount: 0.22, searAmount: 0.12, granularity: 0.30,
  baseColor: "#F28B3F", lightColor: "#FFD06A", shadowColor: "#D95C3B"
};
const KING_SMILE_D_V2_PARAMS = {
  designVersion: 7, width: 1.02, height: 1.84,
  eyeSize: 1.18, eyeSpread: 0.24, armLength: 1.00,
  mouthSize: 1.18, crownHeight: 0.98, capeLength: 1.16, browAngle: 0.12,
  roughness: 0.60, fatAmount: 0.10, tucoAmount: 0.10, searAmount: 0.08, granularity: 0.16,
  baseColor: "#F39A3D", lightColor: "#FFD36F", shadowColor: "#D96548"
};
const CHARACTERS = {
  spaghetti: {
    name: "Spaghetti", code: "SPG-001", defaultVariant: "vertical-knot",
    variants: ["vertical-knot", "loose-bundle", "spiral-wrap", "noodle-nest", "fork-twirl", "fork-upright"]
  },
  "meatball-king": {
    name: "Rey Albóndiga", code: "BOSS-001", defaultVariant: "king-smile-d",
    variants: ["king-classic", "king-caldero-b", "king-costra-c", "king-smile-d"]
  }
};
function variantCharacter(key) { return VARIANTS[key]?.characterId || "spaghetti"; }
function activeVariantKeys() { return CHARACTERS[state.activeCharacter]?.variants || CHARACTERS.spaghetti.variants; }

function clone(value) { return JSON.parse(JSON.stringify(value)); }
function createInitialState() {
  const history = {};
  const drafts = {};
  const activeIndex = {};
  const checklists = {};
  Object.entries(VARIANTS).forEach(([key, variant]) => {
    const entry = {
      version: 1, status: "concept",
      notes: key === "noodle-nest"
        ? "D — Nido de hebras: fideos largos y separados; rostro de caricatura 3D."
        : key === "fork-twirl"
          ? "E — Spaghetti enrollado alrededor de las púas de un tenedor; concepto nuevo."
          : key === "fork-upright"
            ? "F — Construcción A conservada con un tenedor vertical añadido; mango arriba y púas hacia abajo."
            : key === "king-classic"
              ? "A — Primera propuesta del Rey Albóndiga: cuerpo robusto, corona, capa y expresión orgullosa. Pendiente de revisión."
              : key === "king-smile-d"
                ? "D v001 — Dirección infantil y colorida: albóndiga naranja dorada, ojos grandes, sonrisa amistosa y corona de colores vivos."
                : "Primera construcción paramétrica. Aún no aprobada.",
      createdAt: new Date().toISOString(), params: clone(variant.params)
    };
    if (key === "king-classic") {
      const original = {
        ...entry, version: 1, status: "concept",
        notes: "A — Primera propuesta original. Se conserva como referencia anterior.",
        params: clone(KING_CLASSIC_V1_PARAMS)
      };
      const refined = {
        ...entry, version: 2, status: "revision",
        notes: "A — Iteración 2: carne picada low-poly con grasita, tuco y tostado sutil.",
        parentVersion: 1, params: clone(KING_CLASSIC_V2_PARAMS)
      };
      const current = {
        ...entry, version: 3, status: "revision",
        notes: "A — Iteración 3: carne picada más marcada, grasa integrada, tostado visible y tuco mejor definido.",
        parentVersion: 2, params: clone(variant.params)
      };
      history[key] = [original, refined, current];
    } else if (key === "king-smile-d") {
      const original = {
        ...entry, version: 1, status: "revision",
        notes: "D v001 — Primera propuesta colorida. Se conserva como referencia.",
        params: clone(KING_SMILE_D_V1_PARAMS)
      };
      const second = {
        ...entry, version: 2, status: "revision",
        notes: "D v002 — Rey Sonrisas: rostro asentado, sonrisa contenida y corona curvada.",
        parentVersion: 1, params: clone(KING_SMILE_D_V2_PARAMS)
      };
      const current = {
        ...entry, version: 3, status: "revision",
        notes: "D v003 — Rey Chispa: manto violeta, cara proporcionada y piezas alineadas sobre la misma superficie.",
        parentVersion: 2, params: clone(variant.params)
      };
      history[key] = [original, second, current];
      drafts[key] = clone(current.params);
      activeIndex[key] = 2;
    } else if (key === "king-costra-c") {
      const original = {
        ...entry, version: 1, status: "revision",
        notes: "C v001 — Rey Costra. Versión anterior preservada como referencia.",
        params: clone(KING_COSTRA_C_V1_PARAMS)
      };
      const second = {
        ...entry, version: 2, status: "revision",
        notes: "C v002 — Rey Bocón inicial. Boca grande y dientes separados; se conserva como referencia.",
        parentVersion: 1, params: clone(KING_COSTRA_C_V2_PARAMS)
      };
      const current = {
        ...entry, version: 3, status: "revision",
        notes: "C v003 — Boca reconstruida: cavidad curvada, encías integradas y dientes con raíces enterradas.",
        parentVersion: 2, params: clone(variant.params)
      };
      history[key] = [original, second, current];
      drafts[key] = clone(current.params);
      activeIndex[key] = 2;    } else {
      history[key] = [entry];
      drafts[key] = clone(variant.params);
      activeIndex[key] = 0;
    }
    checklists[key] = [false, false, false, false, false];
  });
  return {
    schema: "dentopia-model-studio", schemaVersion: 1,
    characterId: "spaghetti", activeCharacter: "spaghetti", activeVariant: "vertical-knot",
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
    const smileKey = "king-smile-d";
    const hadSmileHistory = Array.isArray(saved.history[smileKey]) && saved.history[smileKey].length > 0;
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

    // One-time migration: preserve the old King Meatball version and any unsaved draft,
    // then append the richer iteration 2 without overwriting local work.
    const kingKey = "king-classic";
    const kingHistory = saved.history[kingKey];
    if (Array.isArray(kingHistory) && !kingHistory.some((entry) => Number(entry.params?.designVersion) >= 2)) {
      const latest = kingHistory[kingHistory.length - 1];
      const savedDraft = saved.drafts[kingKey] || latest.params;
      let nextVersion = Math.max(...kingHistory.map((entry) => Number(entry.version) || 0)) + 1;
      if (JSON.stringify(savedDraft) !== JSON.stringify(latest.params)) {
        kingHistory.push({
          version: nextVersion, status: "revision",
          notes: "Borrador anterior preservado automáticamente antes de la iteración de carne.",
          createdAt: new Date().toISOString(), parentVersion: latest.version,
          params: clone(savedDraft)
        });
        nextVersion += 1;
      }
      const refinedParams = clone(KING_CLASSIC_V2_PARAMS);
      kingHistory.push({
        version: nextVersion, status: "revision",
        notes: "A — Iteración 2: carne picada low-poly con grasita, tuco y tostado sutil.",
        createdAt: new Date().toISOString(),
        parentVersion: kingHistory[kingHistory.length - 1].version,
        params: refinedParams
      });
      saved.drafts[kingKey] = clone(refinedParams);
      saved.activeIndex[kingKey] = kingHistory.length - 1;
      saved.checklists[kingKey] = [false, false, false, false, false];
    }
    if (!kingHistory.some((entry) => Number(entry.params?.designVersion) >= 3)) {
      const latest = kingHistory[kingHistory.length - 1];
      const savedDraft = saved.drafts[kingKey] || latest.params;
      let nextVersion = Math.max(...kingHistory.map((entry) => Number(entry.version) || 0)) + 1;
      if (JSON.stringify(savedDraft) !== JSON.stringify(latest.params)) {
        kingHistory.push({
          version: nextVersion, status: "revision",
          notes: "Borrador anterior preservado automáticamente antes de la iteración 3.",
          createdAt: new Date().toISOString(), parentVersion: latest.version,
          params: clone(savedDraft)
        });
        nextVersion += 1;
      }
      const currentParams = clone(VARIANTS[kingKey].params);
      kingHistory.push({
        version: nextVersion, status: "revision",
        notes: "A — Iteración 3: carne picada más marcada, grasa integrada, tostado visible y tuco mejor definido.",
        createdAt: new Date().toISOString(),
        parentVersion: kingHistory[kingHistory.length - 1].version,
        params: currentParams
      });
      saved.drafts[kingKey] = clone(currentParams);
      saved.activeIndex[kingKey] = kingHistory.length - 1;
      saved.checklists[kingKey] = [false, false, false, false, false];
    }

    // Preserve C v001/v002 and unsaved local work, then append integrated-mouth C v003.
    const costraKey = "king-costra-c";
    const costraHistory = saved.history[costraKey];
    if (Array.isArray(costraHistory) && !costraHistory.some((entry) => Number(entry.params?.designVersion) >= 5)) {
      const latest = costraHistory[costraHistory.length - 1];
      const savedDraft = saved.drafts[costraKey] || latest.params;
      let nextVersion = Math.max(...costraHistory.map((entry) => Number(entry.version) || 0)) + 1;
      if (JSON.stringify(savedDraft) !== JSON.stringify(latest.params)) {
        costraHistory.push({
          version: nextVersion, status: "revision",
          notes: "Borrador anterior de C preservado automáticamente antes de integrar boca y dientes.",
          createdAt: new Date().toISOString(), parentVersion: latest.version,
          params: clone(savedDraft)
        });
        nextVersion += 1;
      }
      const currentParams = clone(VARIANTS[costraKey].params);
      costraHistory.push({
        version: nextVersion, status: "revision",
        notes: "C v003 — Cavidad curvada, encías integradas, dientes encastrados y mentón modelado en el cuerpo.",
        createdAt: new Date().toISOString(),
        parentVersion: costraHistory[costraKey][costraHistory.length - 1].version,
        params: currentParams
      });
      saved.drafts[costraKey] = clone(currentParams);
      saved.activeIndex[costraKey] = costraHistory.length - 1;
      saved.checklists[costraKey] = [false, false, false, false, false];
    }

        // Preserve D v001/v002 and any unsaved draft, then append D v003.
    const smileHistory = saved.history[smileKey];
    if (Array.isArray(smileHistory) && !smileHistory.some((entry) => Number(entry.params?.designVersion) >= 8)) {
      const latest = smileHistory[smileHistory.length - 1];
      const savedDraft = saved.drafts[smileKey] || latest.params;
      let nextVersion = Math.max(...smileHistory.map((entry) => Number(entry.version) || 0)) + 1;
      if (JSON.stringify(savedDraft) !== JSON.stringify(latest.params)) {
        smileHistory.push({
          version: nextVersion, status: "revision",
          notes: "Borrador anterior de D preservado antes del rediseño de silueta y rostro.",
          createdAt: new Date().toISOString(), parentVersion: latest.version,
          params: clone(savedDraft)
        });
        nextVersion += 1;
      }
      const currentParams = clone(VARIANTS[smileKey].params);
      smileHistory.push({
        version: nextVersion, status: "revision",
        notes: "D v003 — Rey Chispa: manto violeta, proporciones faciales corregidas y piezas conformadas sobre la elipse del cuerpo.",
        createdAt: new Date().toISOString(),
        parentVersion: smileHistory[smileHistory.length - 1].version,
        params: currentParams
      });
      saved.drafts[smileKey] = clone(currentParams);
      saved.activeIndex[smileKey] = smileHistory.length - 1;
      saved.checklists[smileKey] = [false, false, false, false, false];
      if (saved.activeCharacter === "meatball-king") saved.activeVariant = smileKey;
    }

    if (!CHARACTERS[saved.activeCharacter]) saved.activeCharacter = "spaghetti";
    if (saved.activeCharacter === "meatball-king" && !hadSmileHistory) saved.activeVariant = smileKey;
    if (saved.activeCharacter === "meatball-king" && ["king-classic", "king-caldero-b"].includes(saved.activeVariant)) saved.activeVariant = "king-costra-c";
    if (!VARIANTS[saved.activeVariant] || variantCharacter(saved.activeVariant) !== saved.activeCharacter) {
      saved.activeVariant = CHARACTERS[saved.activeCharacter].defaultVariant;
    }
    saved.iterationNote = typeof saved.iterationNote === "string" ? saved.iterationNote : "";
    delete saved.checklist;
    return { ...base, ...saved };
  } catch {
    return createInitialState();
  }
}
let state = loadState();
let activeParams = clone(state.drafts[state.activeVariant] || VARIANTS[state.activeVariant].params);
let silhouetteMode = false;
let gridVisible = true;
let renderer, scene, camera, modelRoot, gridHelper, floor;
let studioEnvironmentTarget = null;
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
  const character = CHARACTERS[state.activeCharacter] || CHARACTERS.spaghetti;
  const king = state.activeCharacter === "meatball-king";
  $("stageStatus").textContent = labels[status] || "CONCEPT";
  $("stageStatus").className = "status-pill" + (status === "approved" ? " approved-pill" : status === "candidate" ? " candidate-pill" : "");
  $("characterTitle").textContent = character.name;
  $("characterEyebrow").textContent = "CHARACTER WORKSHOP / " + character.code;
  $("viewportLabel").textContent = VARIANTS[state.activeVariant].label;
  $("variantSectionTitle").textContent = king ? "Diseño del Rey Albóndiga" : "Variantes de Spaghetti";
  $("variantSectionNote").textContent = king
    ? (state.activeVariant === "king-smile-d"
      ? "D · Rey Sonrisas · Forma rediseñada · Rasgos integrados · Corona asentada"
      : state.activeVariant === "king-costra-c"
        ? "C · Cavidad profunda · Encías integradas · Dientes encastrados · Mentón continuo"
        : state.activeVariant === "king-caldero-b"
          ? "B · Dos albóndigas fusionadas · Manto real y corona alternativa"
          : "A · Rey clásico · Tres iteraciones preservadas")
    : "A–F conservadas · Cada variante mantiene su propio historial";
  $("compareBtn").innerHTML = king
    ? "<span>◫</span> Comparar A / B / C / D"
    : "<span>◫</span> Comparar A / B / C / D / E / F";
  $("selectSpaghettiBtn").classList.toggle("active", !king);
  $("selectKingBtn").classList.toggle("active", king);
  const poseCaption = $("viewportPoseCaption");
  if (poseCaption) poseCaption.textContent = king
    ? (state.activeVariant === "king-smile-d"
      ? "Ojos integrados · Sonrisa amable · Corona dorada curvada · Silueta redonda"
      : state.activeVariant === "king-costra-c"
        ? "Cavidad curvada · Filas de dientes encastrados · Mentón integrado en la albóndiga"
        : state.activeVariant === "king-caldero-b"
          ? "Dos masas de albóndiga fusionadas · Manto real ancho · Corona de tres puntas"
          : "Jefe del Campeonato del Caldero · Pose neutral · Vista de tres cuartos")
    : state.activeVariant === "fork-twirl"
      ? "Pasta enrollada en el tenedor · Sin animación · Vista de tres cuartos"
      : state.activeVariant === "fork-upright"
        ? "Tenedor dentro del espiral · Fideos enrollados alrededor · Púas hacia abajo"
        : "Sin accesorios · Sin animación · Vista de tres cuartos";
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
  if (variantKey === "noodle-nest") return buildSpaghettiNoodleNest(params, silhouette);
  if (variantKey === "fork-twirl") return buildSpaghettiForkTwirl(params, silhouette);
  if (variantKey === "fork-upright") return buildSpaghettiForkUpright(params, silhouette);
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
  addMesh(body, new THREE.SphereGeometry(0.48, 32, 24), baseMat, [0, 0.98, 0], [params.width * 0.9, params.height * 0.47, params.width * 0.62]).name = "Inner pasta core";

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

function taperedNoodleGeometry(points, radius, segments = 72, radialSegments = 12) {
  const curve = new THREE.CatmullRomCurve3(points, false, "centripetal");
  const frames = curve.computeFrenetFrames(segments, false);
  const positions = [];
  const indices = [];
  const ringSize = radialSegments + 1;

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const fade = Math.min(1, t / 0.12, (1 - t) / 0.12);
    const taper = 0.22 + 0.78 * THREE.MathUtils.smoothstep(fade, 0, 1);
    const localRadius = radius * taper;
    const center = curve.getPointAt(t);
    for (let j = 0; j <= radialSegments; j++) {
      const angle = (j / radialSegments) * Math.PI * 2;
      const normal = frames.normals[i].clone().multiplyScalar(Math.cos(angle));
      const binormal = frames.binormals[i].clone().multiplyScalar(Math.sin(angle));
      const vertex = center.clone().addScaledVector(normal, localRadius).addScaledVector(binormal, localRadius);
      positions.push(vertex.x, vertex.y, vertex.z);
    }
  }

  for (let i = 0; i < segments; i++) {
    for (let j = 0; j < radialSegments; j++) {
      const a = i * ringSize + j;
      const b = a + ringSize;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }

  const startCenter = positions.length / 3;
  const start = curve.getPointAt(0);
  positions.push(start.x, start.y, start.z);
  const endCenter = positions.length / 3;
  const end = curve.getPointAt(1);
  positions.push(end.x, end.y, end.z);
  for (let j = 0; j < radialSegments; j++) {
    indices.push(startCenter, j + 1, j);
    const last = segments * ringSize + j;
    indices.push(endCenter, last, last + 1);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function addNoodle(parent, points, radius, material, name, segments = 72) {
  const mesh = addMesh(parent, taperedNoodleGeometry(points, radius, segments, 12), material);
  mesh.name = name;
  return mesh;
}

function buildSpaghettiNoodleNest(params, silhouette = false) {
  const root = new THREE.Group();
  root.name = "Spaghetti · Noodle Nest D";
  root.userData.characterId = "spaghetti";
  root.userData.assetType = "playable-character";
  root.userData.designVariant = "D · Nido de hebras";
  const body = new THREE.Group();
  body.name = "Individual spaghetti strands";
  root.add(body);

  const baseMat = materialFor(params.baseColor, params, silhouette, Math.max(0.2, params.roughness));
  const lightMat = materialFor(params.lightColor, params, silhouette, Math.max(0.16, params.roughness - 0.08));
  const shadeMat = materialFor(params.shadowColor, params, silhouette, Math.min(0.95, params.roughness + 0.18));
  const coreMat = materialFor(params.shadowColor, params, silhouette, 0.62);
  const scleraMat = materialFor("#fff8e9", params, silhouette, 0.18);
  const irisMat = materialFor("#80502b", params, silhouette, 0.22);
  const irisRingMat = materialFor("#c68b46", params, silhouette, 0.3);
  const pupilMat = materialFor("#211711", params, silhouette, 0.12);
  const glintMat = materialFor("#ffffff", params, silhouette, 0.06);
  const mouthMat = materialFor("#381a1c", params, silhouette, 0.56);
  const toothMat = materialFor("#fff4df", params, silhouette, 0.2);
  const tongueMat = materialFor("#e66f78", params, silhouette, 0.28);
  const lidMat = materialFor(params.shadowColor, params, silhouette, 0.38);

  // A very small inner cushion supports the strands; the visible anatomy is made from separate noodles.
  addMesh(body, new THREE.SphereGeometry(0.5, 36, 28), coreMat, [0, 1.0, 0], [
    params.width * 0.47, params.height * 0.43, params.width * 0.34
  ]).name = "Subtle inner noodle bundle";

  // Each strand is a separate, rounded and slightly tapered noodle, not a thick cable or a solid torso.
  const strandCount = Math.max(7, Math.round(params.strands));
  const turns = 0.18 + params.twist * 0.22;
  for (let i = 0; i < strandCount; i++) {
    const phase = (i / strandCount) * Math.PI * 2 + Math.PI / strandCount;
    const points = [];
    for (let j = 0; j <= 64; j++) {
      const t = j / 64;
      const angle = phase + t * turns * Math.PI * 2;
      const rx = params.width * (0.43 + 0.035 * Math.sin(t * Math.PI * 4 + phase));
      const rz = params.width * (0.36 + 0.025 * Math.cos(t * Math.PI * 3 + phase));
      const x = Math.sin(angle) * rx + 0.025 * Math.sin(t * Math.PI * 5 + phase);
      const z = Math.cos(angle) * rz;
      const y = 0.23 + t * params.height + 0.025 * Math.sin(t * Math.PI * 5 + phase);
      points.push(point(x, y, z));
    }
    const strandMat = i % 5 === 0 ? shadeMat : i % 3 === 0 ? lightMat : baseMat;
    const noodleRadius = params.strandRadius * (0.68 + (i % 3) * 0.055);
    addNoodle(body, points, noodleRadius, strandMat, "Spaghetti strand " + String(i + 1).padStart(2, "0"), 76);
  }

  // A few unmistakable curled noodle tips make the ends of the spaghetti visible in silhouette.
  const curlCount = 4;
  for (let i = 0; i < curlCount; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const front = i < 2 ? 1 : -1;
    const y = i % 2 === 0 ? 1.62 : 0.55;
    const x = side * params.width * (0.38 + (i % 3) * 0.035);
    const z = front * params.width * 0.22;
    const points = [
      point(x, y + 0.18, z - 0.04),
      point(side * (Math.abs(x) + 0.15), y + 0.22, z + 0.04),
      point(side * (Math.abs(x) + 0.22), y + 0.08, z + 0.12),
      point(side * (Math.abs(x) + 0.11), y - 0.02, z + 0.16),
      point(side * (Math.abs(x) + 0.04), y + 0.06, z + 0.18)
    ];
    addNoodle(body, points, params.strandRadius * 0.66, i % 2 ? lightMat : baseMat, "Loose curled noodle tip " + (i + 1), 48);
  }

  // Two thin noodle-arms grow out of the bundle; their ends curl rather than forming mitten hands.
  [-1, 1].forEach((side) => {
    const reach = params.armLength;
    const armPoints = [
      point(side * params.width * 0.37, 0.94, 0.02),
      point(side * (params.width * 0.62), 1.02, 0.12),
      point(side * (params.width * 0.78 + reach * 0.12), 0.91, 0.22),
      point(side * (params.width * 0.83 + reach * 0.2), 0.76, 0.25),
      point(side * (params.width * 0.73 + reach * 0.2), 0.71, 0.28)
    ];
    addNoodle(body, armPoints, params.strandRadius * 0.62, baseMat, side < 0 ? "Left noodle arm" : "Right noodle arm", 48);
  });

  // Compact, curled supports are also built from pasta strands rather than human legs.
  [-1, 1].forEach((side) => {
    const footPoints = [
      point(side * 0.12, 0.30, 0.02),
      point(side * 0.17, 0.18, 0.13),
      point(side * 0.29, 0.105, 0.22),
      point(side * 0.39, 0.13, 0.18),
      point(side * 0.35, 0.18, 0.14)
    ];
    addNoodle(body, footPoints, params.strandRadius * 0.74, lightMat, side < 0 ? "Left pasta support" : "Right pasta support", 40);
  });

  // A small pasta cushion makes the face feel embedded rather than floating in front of the strands.
  const faceZ = params.width * 0.43 + 0.075;
  addMesh(body, new THREE.SphereGeometry(1, 32, 24), lightMat, [
    0, 1.12, faceZ - 0.03
  ], [0.29, 0.28, 0.07]).name = "Integrated pasta face cushion";
  const eyeY = 1.29;
  [-1, 1].forEach((side) => {
    const x = side * params.eyeSpread;
    const eyeScale = params.eyeSize;
    const eyeRadius = 0.135 * eyeScale;

    // Soft golden sockets help the eyes feel embedded in the pasta.
    addMesh(body, new THREE.SphereGeometry(eyeRadius * 1.12, 28, 22), shadeMat, [
      x, eyeY, faceZ - 0.025
    ], [1.08, 1.16, 0.55]).name = "Eye socket";

    addMesh(body, new THREE.SphereGeometry(eyeRadius, 32, 24), scleraMat, [
      x, eyeY, faceZ + 0.012
    ], [0.92, 1.08, 0.68]).name = "Expressive white eyeball";

    const irisX = x + 0.018;
    const irisY = eyeY - 0.012;
    const irisZ = faceZ + eyeRadius * 0.64;
    addMesh(body, new THREE.SphereGeometry(eyeRadius * 0.62, 28, 20), irisRingMat, [
      irisX, irisY, irisZ
    ], [0.94, 1.0, 0.52]).name = "Iris outer ring";
    addMesh(body, new THREE.SphereGeometry(eyeRadius * 0.49, 28, 20), irisMat, [
      irisX, irisY, irisZ + 0.012
    ], [0.94, 1.0, 0.55]).name = "Iris";
    addMesh(body, new THREE.SphereGeometry(eyeRadius * 0.29, 24, 18), pupilMat, [
      irisX + 0.012, irisY + 0.005, irisZ + 0.027
    ], [0.9, 1.05, 0.58]).name = "Pupil";
    addMesh(body, new THREE.SphereGeometry(eyeRadius * 0.13, 16, 12), glintMat, [
      irisX - 0.025, irisY + 0.042, irisZ + 0.046
    ], [1, 1, 0.7]).name = "Main eye highlight";
    addMesh(body, new THREE.SphereGeometry(eyeRadius * 0.065, 12, 10), glintMat, [
      irisX + 0.032, irisY - 0.025, irisZ + 0.047
    ], [1, 1, 0.7]).name = "Secondary eye highlight";

    const lidPoints = [
      point(x - eyeRadius * 0.94, eyeY + eyeRadius * 0.25, faceZ + 0.075),
      point(x - eyeRadius * 0.55, eyeY + eyeRadius * 0.82, faceZ + 0.092),
      point(x + eyeRadius * 0.18, eyeY + eyeRadius * 0.92, faceZ + 0.092),
      point(x + eyeRadius * 0.86, eyeY + eyeRadius * 0.3, faceZ + 0.075)
    ];
    addTube(body, lidPoints, 0.022 * eyeScale, lidMat, 28, 8).name = "Upper eyelid";
  });

  // An open, smiling mouth: dark cavity, soft lip edge, two front teeth and a small tongue.
  const mouthY = 0.96;
  const mouthZ = faceZ + 0.07;
  const mouthScale = params.mouthSize ?? 1;
  addMesh(body, new THREE.SphereGeometry(1, 32, 24), mouthMat, [
    0, mouthY, mouthZ
  ], [0.165 * mouthScale, 0.105 * mouthScale, 0.045]).name = "Mouth cavity";

  const lipPoints = [];
  for (let i = 0; i <= 40; i++) {
    const a = (i / 40) * Math.PI * 2;
    lipPoints.push(point(
      Math.cos(a) * 0.17 * mouthScale,
      mouthY + Math.sin(a) * 0.108 * mouthScale,
      mouthZ + 0.018
    ));
  }
  const lipCurve = new THREE.CatmullRomCurve3(lipPoints, true, "centripetal");
  addMesh(body, new THREE.TubeGeometry(lipCurve, 48, 0.014 * mouthScale, 8, true), lidMat).name = "Soft mouth rim";

  [-1, 1].forEach((side) => {
    addMesh(body, new THREE.SphereGeometry(1, 18, 14), toothMat, [
      side * 0.047 * mouthScale, mouthY + 0.046 * mouthScale, mouthZ + 0.055
    ], [0.043 * mouthScale, 0.043 * mouthScale, 0.022]).name = "Small front tooth";
  });
  addMesh(body, new THREE.SphereGeometry(1, 20, 14), tongueMat, [
    0, mouthY - 0.057 * mouthScale, mouthZ + 0.053
  ], [0.073 * mouthScale, 0.028 * mouthScale, 0.022]).name = "Tongue";

  root.position.y = 0;
  return root;
}
 
function buildSpaghettiForkTwirl(params, silhouette = false) {
  const root = new THREE.Group();
  root.name = "Spaghetti · Fork Twirl E";
  root.userData.characterId = "spaghetti";
  root.userData.assetType = "playable-character";
  root.userData.designVariant = "E · Enroscado en tenedor";

  const pasta = new THREE.Group();
  pasta.name = "Spaghetti wrapped around fork";
  root.add(pasta);

  const baseMat = materialFor(params.baseColor, params, silhouette, Math.max(0.2, params.roughness));
  const lightMat = materialFor(params.lightColor, params, silhouette, Math.max(0.16, params.roughness - 0.08));
  const shadeMat = materialFor(params.shadowColor, params, silhouette, Math.min(0.95, params.roughness + 0.16));
  const coreMat = materialFor(params.shadowColor, params, silhouette, 0.62);
  const scleraMat = materialFor("#fff8e9", params, silhouette, 0.18);
  const irisMat = materialFor("#80502b", params, silhouette, 0.22);
  const irisRingMat = materialFor("#c68b46", params, silhouette, 0.3);
  const pupilMat = materialFor("#211711", params, silhouette, 0.12);
  const glintMat = materialFor("#ffffff", params, silhouette, 0.06);
  const mouthMat = materialFor("#381a1c", params, silhouette, 0.56);
  const toothMat = materialFor("#fff4df", params, silhouette, 0.2);
  const tongueMat = materialFor("#e66f78", params, silhouette, 0.28);
  const lidMat = materialFor(params.shadowColor, params, silhouette, 0.38);

  // The fork sits behind the pasta. Its angled handle and four visible tines make the action unmistakable.
  const fork = new THREE.Group();
  fork.name = "Stainless steel fork";
  fork.position.set(params.width * 0.31, 0, -0.17);
  fork.rotation.z = 0.34;
  root.add(fork);

  const forkMetal = new THREE.MeshStandardMaterial({
    color: silhouette ? "#24262d" : "#c7d0da",
    metalness: silhouette ? 0 : 0.82,
    roughness: silhouette ? 1 : 0.24
  });
  const forkHighlight = new THREE.MeshStandardMaterial({
    color: silhouette ? "#24262d" : "#edf1f5",
    metalness: silhouette ? 0 : 0.86,
    roughness: silhouette ? 1 : 0.2
  });

  const handlePoints = [
    point(0, 0.08, 0),
    point(0.015, 0.30, 0),
    point(-0.005, 0.58, 0),
    point(0, 0.86, 0),
    point(0, 1.12, 0)
  ];
  addTube(fork, handlePoints, 0.052, forkMetal, 56, 14).name = "Rounded fork handle and stem";
  addMesh(fork, new THREE.SphereGeometry(0.055, 18, 14), forkMetal, [0, 0.09, 0], [1, 1.35, 0.9]).name = "Rounded handle end";
  addMesh(fork, new THREE.BoxGeometry(0.29, 0.105, 0.055), forkMetal, [0, 1.25, 0]).name = "Fork tine bridge";

  for (let i = 0; i < 4; i++) {
    const offset = (i - 1.5) * 0.087;
    const tinePoints = [
      point(offset * 0.78, 1.24, 0),
      point(offset, 1.37, 0),
      point(offset * 1.06, 1.59, 0),
      point(offset * 1.1, 1.82, 0)
    ];
    addNoodle(fork, tinePoints, 0.024, forkHighlight, "Fork tine " + (i + 1), 36);
  }

  // A restrained inner volume supports the spiral, while the visible body remains individual pasta strands.
  const coilRadius = params.width * 0.42;
  const coilHeight = 0.28 + params.height * 0.15;
  const coilY = 1.08;
  addMesh(pasta, new THREE.SphereGeometry(1, 32, 24), coreMat, [0, coilY, 0], [
    coilRadius * 0.78, coilHeight * 0.52, coilRadius * 0.66
  ]).name = "Subtle center of the pasta coil";

  const strandCount = Math.max(6, Math.round(params.strands));
  const turns = 1.35 + params.twist * 0.3;
  for (let i = 0; i < strandCount; i++) {
    const phase = (i / strandCount) * Math.PI * 0.52;
    const strandPoints = [];
    for (let j = 0; j <= 92; j++) {
      const t = j / 92;
      const angle = phase + t * turns * Math.PI * 2;
      const radius = coilRadius + Math.sin(t * Math.PI * 5 + phase) * params.looseness * 0.025;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius * 0.76;
      const y = coilY + (t - 0.5) * coilHeight + (i - (strandCount - 1) / 2) * 0.012
        + Math.sin(angle * 0.55 + phase) * 0.012;
      strandPoints.push(point(x, y, z));
    }
    const strandMaterial = i % 5 === 0 ? shadeMat : i % 3 === 0 ? lightMat : baseMat;
    addNoodle(
      pasta,
      strandPoints,
      params.strandRadius * (0.84 + (i % 3) * 0.06),
      strandMaterial,
      "Fork-wrapped spaghetti strand " + String(i + 1).padStart(2, "0"),
      92
    );
  }

  // A few long tails hang from the wound bundle, so it reads as real spaghetti rather than a solid ball.
  const tailLength = 0.28 + params.armLength * 0.28;
  const tailSpecs = [
    { angle: 0.55, side: 1, lift: 0.06 },
    { angle: 2.8, side: -1, lift: -0.02 },
    { angle: 4.55, side: 1, lift: 0.02 }
  ];
  tailSpecs.forEach((spec, i) => {
    const x = Math.cos(spec.angle) * coilRadius;
    const z = Math.sin(spec.angle) * coilRadius * 0.76;
    const side = spec.side;
    const points = [
      point(x, coilY + spec.lift, z),
      point(x + side * 0.13, coilY - 0.12, z + 0.05),
      point(x + side * 0.18, coilY - tailLength * 0.62, z + 0.11),
      point(x + side * 0.08, coilY - tailLength, z + 0.15),
      point(x - side * 0.015, coilY - tailLength + 0.07, z + 0.17)
    ];
    addNoodle(pasta, points, params.strandRadius * 0.7, i === 1 ? lightMat : baseMat, "Loose spaghetti tail " + (i + 1), 48);
  });

  // The face is embedded in the front of the coil. The character remains the pasta, not the fork.
  const faceZ = coilRadius * 0.76 + 0.075;
  addMesh(pasta, new THREE.SphereGeometry(1, 32, 24), lightMat, [
    -0.015, 1.12, faceZ - 0.035
  ], [0.285, 0.255, 0.065]).name = "Integrated pasta face cushion";

  const eyeY = 1.22;
  [-1, 1].forEach((side) => {
    const x = side * params.eyeSpread;
    const eyeRadius = 0.112 * params.eyeSize;
    addMesh(pasta, new THREE.SphereGeometry(eyeRadius * 1.12, 26, 20), shadeMat, [
      x, eyeY, faceZ - 0.02
    ], [1.08, 1.16, 0.55]).name = "Eye socket";
    addMesh(pasta, new THREE.SphereGeometry(eyeRadius, 30, 22), scleraMat, [
      x, eyeY, faceZ + 0.015
    ], [0.94, 1.08, 0.68]).name = "Expressive white eyeball";

    const irisX = x + 0.016;
    const irisY = eyeY - 0.012;
    const irisZ = faceZ + eyeRadius * 0.65;
    addMesh(pasta, new THREE.SphereGeometry(eyeRadius * 0.62, 24, 18), irisRingMat, [
      irisX, irisY, irisZ
    ], [0.94, 1, 0.52]).name = "Iris outer ring";
    addMesh(pasta, new THREE.SphereGeometry(eyeRadius * 0.48, 24, 18), irisMat, [
      irisX, irisY, irisZ + 0.012
    ], [0.94, 1, 0.55]).name = "Iris";
    addMesh(pasta, new THREE.SphereGeometry(eyeRadius * 0.29, 20, 16), pupilMat, [
      irisX + 0.01, irisY + 0.004, irisZ + 0.026
    ], [0.9, 1.05, 0.58]).name = "Pupil";
    addMesh(pasta, new THREE.SphereGeometry(eyeRadius * 0.13, 14, 10), glintMat, [
      irisX - 0.024, irisY + 0.04, irisZ + 0.045
    ], [1, 1, 0.7]).name = "Eye highlight";

    const lidPoints = [
      point(x - eyeRadius * 0.94, eyeY + eyeRadius * 0.25, faceZ + 0.078),
      point(x - eyeRadius * 0.5, eyeY + eyeRadius * 0.82, faceZ + 0.09),
      point(x + eyeRadius * 0.2, eyeY + eyeRadius * 0.9, faceZ + 0.09),
      point(x + eyeRadius * 0.86, eyeY + eyeRadius * 0.3, faceZ + 0.078)
    ];
    addTube(pasta, lidPoints, 0.02 * params.eyeSize, lidMat, 24, 8).name = "Upper eyelid";
  });

  const mouthY = 0.94;
  const mouthZ = faceZ + 0.075;
  const mouthScale = params.mouthSize ?? 1;
  addMesh(pasta, new THREE.SphereGeometry(1, 30, 22), mouthMat, [
    0, mouthY, mouthZ
  ], [0.15 * mouthScale, 0.092 * mouthScale, 0.042]).name = "Mouth cavity";
  const lipPoints = [];
  for (let i = 0; i <= 36; i++) {
    const angle = (i / 36) * Math.PI * 2;
    lipPoints.push(point(
      Math.cos(angle) * 0.155 * mouthScale,
      mouthY + Math.sin(angle) * 0.098 * mouthScale,
      mouthZ + 0.018
    ));
  }
  const lipCurve = new THREE.CatmullRomCurve3(lipPoints, true, "centripetal");
  addMesh(pasta, new THREE.TubeGeometry(lipCurve, 44, 0.013 * mouthScale, 8, true), lidMat).name = "Soft mouth rim";
  [-1, 1].forEach((side) => {
    addMesh(pasta, new THREE.SphereGeometry(1, 16, 12), toothMat, [
      side * 0.044 * mouthScale, mouthY + 0.04 * mouthScale, mouthZ + 0.052
    ], [0.04 * mouthScale, 0.039 * mouthScale, 0.02]).name = "Small front tooth";
  });
  addMesh(pasta, new THREE.SphereGeometry(1, 18, 12), tongueMat, [
    0, mouthY - 0.05 * mouthScale, mouthZ + 0.05
  ], [0.068 * mouthScale, 0.026 * mouthScale, 0.02]).name = "Tongue";

  return root;
}


function buildSpaghettiForkUpright(params, silhouette = false) {
  // F keeps A's noodle layout and face. The support core is removed so the fork can
  // physically pass through the open center of the helical spaghetti strands.
  const root = buildSpaghetti(params, "vertical-knot", silhouette ? "silhouette" : "color");
  root.name = "Spaghetti · A + Fork Woven Through Spiral F";
  root.userData.designVariant = "F · Modelo A con tenedor atravesando el espiral";

  const innerCore = root.getObjectByName("Inner pasta core");
  if (innerCore) innerCore.visible = false;

  // The fork axis is exactly at the center of the A spiral: not beside the body
  // and not in front of the pasta. Existing A strands wrap around this axis.
  const fork = new THREE.Group();
  fork.name = "Simple low-poly fork threaded through the spaghetti spiral";
  fork.position.set(0, 0, 0);
  fork.rotation.y = 0.12;
  root.add(fork);

  const steel = new THREE.MeshStandardMaterial({
    color: silhouette ? "#24262d" : "#d7e0e9",
    metalness: silhouette ? 0 : 0.94,
    roughness: silhouette ? 1 : 0.16,
    envMapIntensity: 1.7,
    flatShading: true
  });

  // A full-size low-poly handle rises far above the spaghetti body.
  const handle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.066, 0.078, 2.25, 8, 1, false),
    steel
  );
  handle.position.set(0, 2.73, 0);
  handle.name = "Simple octagonal fork handle";
  handle.castShadow = true;
  handle.receiveShadow = true;
  fork.add(handle);

  // A compact neck and straight crosspiece connect the four tines.
  const neck = new THREE.Mesh(
    new THREE.CylinderGeometry(0.058, 0.078, 0.26, 8, 1, false),
    steel
  );
  neck.position.set(0, 1.51, 0);
  neck.name = "Fork neck";
  fork.add(neck);

  const bridge = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.09, 0.095),
    steel
  );
  bridge.position.set(0, 1.36, 0);
  bridge.name = "Simple fork head";
  bridge.castShadow = true;
  bridge.receiveShadow = true;
  fork.add(bridge);

  // Four separated, tapered low-poly tines keep the original fine shape and spacing,
  // pointing down through the center of the spaghetti coil.
  [-1.5, -0.5, 0.5, 1.5].forEach((slot, index) => {
    const tine = new THREE.Mesh(
      new THREE.CylinderGeometry(0.022, 0.006, 1.72, 6, 1, false),
      steel
    );
    tine.position.set(slot * 0.078, 0.50, 0.004);
    tine.name = "Downward tine through spaghetti " + (index + 1);
    tine.castShadow = true;
    tine.receiveShadow = true;
    fork.add(tine);
  });

  return root;
}

function buildMeatballKing(params, forceColorMode = null) {
  const silhouette = forceColorMode === "silhouette" || (forceColorMode === null && silhouetteMode);
  const detailed = Number(params.designVersion || 1) >= 2;
  const stronglyDetailed = Number(params.designVersion || 1) >= 3;
  const fatAmount = THREE.MathUtils.clamp(params.fatAmount ?? 0.70, 0, 1);
  const tucoAmount = THREE.MathUtils.clamp(params.tucoAmount ?? 0.30, 0, 1);
  const searAmount = THREE.MathUtils.clamp(params.searAmount ?? 0.26, 0, 0.7);
  const granularity = THREE.MathUtils.clamp(params.granularity ?? 0.92, 0, 1);
  const root = new THREE.Group();
  root.name = "Rey Albóndiga · A · Rey clásico";
  root.userData.characterId = "meatball-king";
  root.userData.assetType = "boss-character";
  root.userData.role = "jefe del Campeonato del Caldero";

  const radiusX = params.width * 1.05;
  const radiusY = params.height * 0.52;
  const radiusZ = radiusX * 0.84;
  const bodyY = radiusY + 0.16;
  const topY = bodyY + radiusY;

  const meatBase = new THREE.Color(params.baseColor);
  const meatLight = new THREE.Color(params.lightColor);
  const meatShadow = new THREE.Color(params.shadowColor);
  const bodyGeometry = new THREE.IcosahedronGeometry(1, stronglyDetailed ? 3 : 4);
  const bodyPositions = bodyGeometry.attributes.position;
  const vertexColors = [];
  for (let i = 0; i < bodyPositions.count; i++) {
    const x = bodyPositions.getX(i);
    const y = bodyPositions.getY(i);
    const z = bodyPositions.getZ(i);
    const grain = Math.sin(x * 8.1 + y * 4.3 + z * 5.7) * Math.cos(y * 7.4 - z * 5.2 + x * 2.9);
    const fineGrain = Math.sin(x * 23.4 - y * 18.2 + z * 16.8) * Math.cos(z * 21.1 + x * 11.7);
    const microGrain = Math.sin(x * 39.2 + y * 27.4 - z * 31.7) * Math.cos(z * 33.1 - y * 19.8);
    const bump = detailed
      ? (grain * (stronglyDetailed ? 0.016 : 0.010) + fineGrain * (stronglyDetailed ? 0.006 : 0.0035) + microGrain * (stronglyDetailed ? 0.002 : 0))
      : grain * 0.018;
    bodyPositions.setXYZ(i, x * (1 + bump), y * (1 + bump * 0.75), z * (1 + bump));
    const roastSignal = grain * 0.52 + fineGrain * 0.24 + microGrain * 0.14;
    const roastPatch = detailed
      ? THREE.MathUtils.smoothstep(roastSignal, stronglyDetailed ? -0.02 : 0.24, stronglyDetailed ? 0.72 : 0.94) * searAmount * (stronglyDetailed ? 1.35 : 0.72)
      : THREE.MathUtils.smoothstep(grain, 0.18, 0.92) * 0.28;
    const highlight = Math.max(0, grain) * (detailed ? (stronglyDetailed ? 0.10 : 0.075) : 0.11);
    const fatMottle = stronglyDetailed
      ? Math.pow(Math.max(0, Math.sin(x * 14.5 + y * 9.2 + z * 12.8) * Math.cos(z * 15.2 - x * 8.4)), 5) * fatAmount * 0.18
      : 0;
    const color = meatBase.clone()
      .lerp(meatLight, highlight)
      .lerp(meatShadow, roastPatch)
      .lerp(new THREE.Color("#eed5ae"), fatMottle);
    vertexColors.push(color.r, color.g, color.b);
  }
  bodyGeometry.setAttribute("color", new THREE.Float32BufferAttribute(vertexColors, 3));
  bodyGeometry.computeVertexNormals();
  const meatMaterial = silhouette
    ? materialFor(params.baseColor, params, true)
    : new THREE.MeshStandardMaterial({ vertexColors: true, roughness: params.roughness, metalness: 0.02, flatShading: true });
  addMesh(root, bodyGeometry, meatMaterial, [0, bodyY, 0], [radiusX, radiusY, radiusZ]).name = "Toasted meatball body";

  if (detailed) {
    // All surface accents follow the same ellipsoid so they sit on the meat, not float beside it.
    const surfaceSample = (nx, ny, nz, lift = 0.008) => {
      const normal = new THREE.Vector3(nx / radiusX, ny / radiusY, nz / radiusZ).normalize();
      const position = new THREE.Vector3(nx * radiusX, bodyY + ny * radiusY, nz * radiusZ)
        .addScaledVector(normal, lift);
      return { position, normal };
    };
    const makeSurfaceInstances = (count, geometry, material, palette, sizeFor, phase = 0, faceLift = 0.018) => {
      if (count <= 0) return;
      const instances = new THREE.InstancedMesh(geometry, material, count);
      const dummy = new THREE.Object3D();
      const up = new THREE.Vector3(0, 0, 1);
      let placed = 0;
      const sampleCount = count * 5;
      for (let candidate = 0; candidate < sampleCount && placed < count; candidate++) {
        const ny = 1 - 2 * ((candidate + 0.5) / sampleCount);
        const ring = Math.sqrt(Math.max(0, 1 - ny * ny));
        const angle = candidate * 2.399963229728653 + phase;
        const nx = Math.cos(angle) * ring;
        const nz = Math.sin(angle) * ring;
        // Leave the eyes and crown clean while spreading the food detail across the body.
        if (nz > 0.80 && ny > -0.10 && ny < 0.57 && Math.abs(nx) < 0.48) continue;
        if (ny > 0.82) continue;
        const { position, normal } = surfaceSample(nx, ny, nz, faceLift);
        const [sx, sy, sz] = sizeFor(candidate);
        dummy.position.copy(position);
        dummy.quaternion.setFromUnitVectors(up, normal);
        dummy.rotateZ((candidate * 1.61803398875) % (Math.PI * 2));
        dummy.scale.set(sx, sy, sz);
        dummy.updateMatrix();
        instances.setMatrixAt(placed, dummy.matrix);
        const color = silhouette ? new THREE.Color("#24262d") : palette(candidate);
        if (color) instances.setColorAt(placed, color);
        placed++;
      }
      instances.count = placed;
      instances.instanceMatrix.needsUpdate = true;
      if (instances.instanceColor) instances.instanceColor.needsUpdate = true;
      instances.name = "Low-poly meat surface details";
      instances.castShadow = true;
      instances.receiveShadow = true;
      instances.frustumCulled = false;
      root.add(instances);
    };

    // Small irregular browned mince grains: visible close up, quiet at battle-camera scale.
    const grainCount = Math.round(stronglyDetailed ? 118 + granularity * 70 : 34 + granularity * 48);
    const grainGeometry = new THREE.DodecahedronGeometry(1, 0);
    const grainMaterial = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.84, flatShading: true });
    makeSurfaceInstances(
      grainCount, grainGeometry, grainMaterial,
      (i) => {
        const tints = stronglyDetailed
          ? ["#713a2b", "#8e4932", "#a95b3d", "#c0734a", "#ba6844", "#955039"]
          : ["#7d422e", "#a75c3d", "#c17b51", "#8d4a33"];
        return new THREE.Color(tints[i % tints.length]);
      },
      (i) => {
        const size = stronglyDetailed ? 0.024 + ((i * 7) % 12) * 0.0024 : 0.014 + ((i * 7) % 11) * 0.0015;
        return stronglyDetailed
          ? [size * 1.72, size * (0.72 + (i % 3) * 0.15), 0.014 + (i % 4) * 0.003]
          : [size * 1.45, size * (0.68 + (i % 3) * 0.12), 0.008 + (i % 4) * 0.002];
      },
      0.4, stronglyDetailed ? 0.022 : 0.018
    );

    // A modest amount of pale golden fat, mixed into the mince rather than painted on.
    const fatCount = Math.round((stronglyDetailed ? 38 : 0) + fatAmount * (stronglyDetailed ? 64 : 38));
    const fatGeometry = new THREE.IcosahedronGeometry(1, 0);
    const fatMaterial = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.76, flatShading: true });
    makeSurfaceInstances(
      fatCount, fatGeometry, fatMaterial,
      (i) => new THREE.Color(i % 5 === 0 ? "#f7e6c6" : i % 3 === 0 ? "#e5bf88" : "#eed5a5"),
      (i) => {
        const size = stronglyDetailed ? 0.020 + ((i * 5) % 9) * 0.0024 : 0.012 + ((i * 5) % 8) * 0.0013;
        return stronglyDetailed
          ? [size * 1.62, size * 1.04, size * 0.62]
          : [size * 1.5, size * 0.8, size * 0.36];
      },
      1.15, stronglyDetailed ? 0.024 : 0.018
    );

    // Only a handful of soft brown sear marks. They are toasted, not black or charred.
    const toastCount = Math.round(stronglyDetailed ? 7 + searAmount * 33 : searAmount * 18);
    const toastGeometry = new THREE.DodecahedronGeometry(1, 0);
    const toastMaterial = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.94, flatShading: true });
    makeSurfaceInstances(
      toastCount, toastGeometry, toastMaterial,
      (i) => new THREE.Color(["#4e2b22", "#613328", "#70402e", "#83503a"][i % 4]),
      (i) => stronglyDetailed
        ? [0.052 + (i % 3) * 0.014, 0.036 + (i % 2) * 0.012, 0.013]
        : [0.024 + (i % 3) * 0.006, 0.015 + (i % 2) * 0.004, 0.006],
      2.35, stronglyDetailed ? 0.024 : 0.018
    );

    // A few glossy tomato-sauce trails on the sides; most of the meat stays uncovered.
    if (tucoAmount > 0.05) {
      const sauceMaterial = new THREE.MeshPhysicalMaterial({
        color: silhouette ? "#24262d" : "#a9322c",
        roughness: silhouette ? 1 : 0.22, metalness: 0,
        clearcoat: silhouette ? 0 : 0.92,
        clearcoatRoughness: 0.14,
        side: THREE.DoubleSide
      });
      const frontSurfacePoint = (nx, ny) => {
        const nz = Math.sqrt(Math.max(0.035, 1 - nx * nx - ny * ny));
        return surfaceSample(nx, ny, nz, 0.024).position;
      };
      const trails = [
        [[-0.70, 0.43], [-0.75, 0.30], [-0.72, 0.16], [-0.78, 0.04], [-0.76, -0.09]],
        [[0.70, 0.34], [0.76, 0.23], [0.73, 0.12], [0.78, 0.02]]
      ];
      const trailCount = stronglyDetailed ? 2 : (tucoAmount > 0.48 ? 2 : 1);
      trails.slice(0, trailCount).forEach((path, index) => {
        const points = path.map(([nx, ny]) => frontSurfacePoint(nx, ny));
        addTube(root, points,
          (stronglyDetailed ? 0.018 : 0.009) + tucoAmount * (index === 0 ? 0.040 : 0.026),
          sauceMaterial, 36, 9).name = "Glossy tomato tuco streak";
        const end = points[points.length - 1];
        addMesh(root, new THREE.SphereGeometry((stronglyDetailed ? 0.040 : 0.026) + tucoAmount * 0.028, 12, 8), sauceMaterial,
          [end.x, end.y - 0.014, end.z + 0.006], [0.92, 1.25, 0.82]).name = "Small tuco drip";
      });
      const sauceDab = frontSurfacePoint(-0.48, 0.50);
      addMesh(root, new THREE.SphereGeometry((stronglyDetailed ? 0.075 : 0.055) * tucoAmount * 2.8, 12, 8), sauceMaterial,
        [sauceDab.x, sauceDab.y, sauceDab.z], [1.45, 0.72, 0.55]).name = "Small tuco glaze";
      if (stronglyDetailed) {
        [[0.52, -0.02], [-0.50, -0.22]].forEach(([nx, ny], index) => {
          const bead = frontSurfacePoint(nx, ny);
          addMesh(root, new THREE.SphereGeometry(0.044 + tucoAmount * 0.018, 10, 8), sauceMaterial,
            [bead.x, bead.y, bead.z], [1.08, 0.82, 0.62]).name = "Tiny tomato sauce bead " + (index + 1);
        });
      }
    }
  }

  const gold = new THREE.MeshStandardMaterial({
    color: silhouette ? "#24262d" : "#e7b84f",
    metalness: silhouette ? 0 : 0.72, roughness: silhouette ? 1 : 0.28, flatShading: true
  });
  const goldLight = new THREE.MeshStandardMaterial({
    color: silhouette ? "#24262d" : "#ffdc7b",
    metalness: silhouette ? 0 : 0.62, roughness: silhouette ? 1 : 0.24, flatShading: true
  });
  const capeMaterial = new THREE.MeshStandardMaterial({
    color: silhouette ? "#24262d" : "#782b39",
    roughness: silhouette ? 1 : 0.82, metalness: 0, side: THREE.DoubleSide, flatShading: true
  });
  const capeTrimMaterial = new THREE.MeshStandardMaterial({
    color: silhouette ? "#24262d" : "#d4a64f",
    metalness: silhouette ? 0 : 0.55, roughness: silhouette ? 1 : 0.4
  });
  const darkMaterial = materialFor("#40221d", params, silhouette, 0.75);
  const creamMaterial = materialFor("#fff0cf", params, silhouette, 0.3);
  const pupilMaterial = materialFor("#261b19", params, silhouette, 0.22);
  const rubyMaterial = new THREE.MeshStandardMaterial({ color: silhouette ? "#24262d" : "#b83242", roughness: 0.26, metalness: 0.18 });
  const eyeGlintMaterial = new THREE.MeshBasicMaterial({ color: silhouette ? "#24262d" : "#fff6df" });

  // A broad cape hangs behind the body and widens toward the ground.
  const capeLength = THREE.MathUtils.clamp(params.capeLength, 0.78, 1.45);
  const shoulderY = bodyY + radiusY * 0.48;
  const capeBottomY = Math.max(0.06, bodyY - radiusY * 0.96 * capeLength);
  const capeShape = new THREE.Shape();
  capeShape.moveTo(-radiusX * 0.52, shoulderY);
  capeShape.quadraticCurveTo(-radiusX * 0.72, shoulderY - 0.22, -radiusX * 0.8, capeBottomY + 0.25);
  capeShape.lineTo(-radiusX * 1.24, capeBottomY);
  capeShape.quadraticCurveTo(-radiusX * 0.45, capeBottomY - 0.12, 0, capeBottomY + 0.03);
  capeShape.quadraticCurveTo(radiusX * 0.45, capeBottomY - 0.12, radiusX * 1.24, capeBottomY);
  capeShape.lineTo(radiusX * 0.8, capeBottomY + 0.25);
  capeShape.quadraticCurveTo(radiusX * 0.72, shoulderY - 0.22, radiusX * 0.52, shoulderY);
  capeShape.closePath();
  const capeGeometry = new THREE.ExtrudeGeometry(capeShape, {
    depth: 0.055, bevelEnabled: true, bevelSegments: 1,
    bevelSize: 0.018, bevelThickness: 0.018, steps: 1, curveSegments: 8
  });
  const cape = new THREE.Mesh(capeGeometry, capeMaterial);
  cape.position.z = -radiusZ - 0.07;
  cape.name = "Royal burgundy cape";
  cape.castShadow = true;
  cape.receiveShadow = true;
  root.add(cape);

  if (detailed) {
    // A few folded ridges give the cloth depth while keeping the cape graphic and low-poly.
    const foldMaterial = new THREE.MeshStandardMaterial({
      color: silhouette ? "#24262d" : "#54212f", roughness: 0.9, flatShading: true
    });
    [-1, 1].forEach((side) => {
      for (let fold = 0; fold < 2; fold++) {
        const x = side * radiusX * (0.54 + fold * 0.16);
        addTube(root, [
          point(x, shoulderY - 0.08, -radiusZ - 0.015),
          point(x + side * 0.035, shoulderY - 0.36, -radiusZ - 0.018),
          point(x + side * 0.085, capeBottomY + 0.28, -radiusZ - 0.02),
          point(x + side * 0.12, capeBottomY + 0.06, -radiusZ - 0.022)
        ], 0.012, foldMaterial, 24, 5).name = "Subtle cape fold";
      }
    });
  }

  const trimZ = -radiusZ - 0.005;
  [-1, 1].forEach((side) => {
    const trimPoints = [
      point(side * radiusX * 0.52, shoulderY, trimZ),
      point(side * radiusX * 0.7, shoulderY - 0.34, trimZ),
      point(side * radiusX * 0.88, capeBottomY + 0.25, trimZ),
      point(side * radiusX * 1.24, capeBottomY, trimZ)
    ];
    addTube(root, trimPoints, 0.018, capeTrimMaterial, 30, 6);
    const claspX = side * radiusX * 0.6;
    const claspZ = radiusZ * Math.sqrt(Math.max(0.05, 1 - Math.pow(claspX / radiusX, 2) - Math.pow((shoulderY - bodyY) / radiusY, 2))) + 0.035;
    addMesh(root, new THREE.SphereGeometry(0.075, 10, 8), goldLight, [claspX, shoulderY - 0.04, claspZ], [1, 1, 0.52]).name = "Cape clasp";
  });
  addMesh(root, new THREE.SphereGeometry(0.055, 10, 8), rubyMaterial,
    [0, shoulderY - 0.07, radiusZ * 0.83 + 0.05]).name = "Cape ruby";

  // Short, sturdy limbs keep him recognizably a round food creature.
  const limbMaterial = new THREE.MeshStandardMaterial({
    color: silhouette ? "#24262d" : params.baseColor,
    roughness: silhouette ? 1 : params.roughness, flatShading: true
  });
  [-1, 1].forEach((side) => {
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.34, 4, 8), limbMaterial);
    arm.position.set(side * radiusX * 0.83, bodyY - 0.12, 0.03);
    arm.rotation.z = -side * 0.52;
    arm.scale.set(1, 1 + params.armLength * 0.1, 0.95);
    arm.name = "Short royal arm";
    arm.castShadow = true;
    root.add(arm);
    addMesh(root, new THREE.IcosahedronGeometry(0.19, 1), limbMaterial,
      [side * (radiusX * 0.99 + params.armLength * 0.04), bodyY - 0.34, 0.15],
      [1.05, 0.88, 0.95]).name = "Fist";
    const foot = new THREE.Mesh(new THREE.DodecahedronGeometry(0.22, 1), limbMaterial);
    foot.position.set(side * radiusX * 0.43, 0.12, 0.16);
    foot.scale.set(1.25, 0.64, 1.28);
    foot.name = "Small meatball foot";
    foot.castShadow = true;
    root.add(foot);
  });

  // Strong brows and a restrained frown communicate a proud, theatrical ruler.
  const frontSurfaceZ = (x, y) => {
    const nx = x / radiusX;
    const ny = (y - bodyY) / radiusY;
    return radiusZ * Math.sqrt(Math.max(0.035, 1 - nx * nx - ny * ny)) + 0.035;
  };
  const eyeY = bodyY + radiusY * 0.18;
  const eyeOffset = params.eyeSpread * 1.25;
  [-1, 1].forEach((side) => {
    const x = side * eyeOffset;
    const z = frontSurfaceZ(x, eyeY);
    const eyeSize = 0.14 * params.eyeSize;
    addMesh(root, new THREE.SphereGeometry(1, 18, 14), creamMaterial,
      [x, eyeY, z], [eyeSize, eyeSize * 1.18, 0.065]).name = "Royal eye";
    addMesh(root, new THREE.SphereGeometry(1, 16, 12), pupilMaterial,
      [x + side * 0.018, eyeY - 0.006, z + 0.052], [eyeSize * 0.45, eyeSize * 0.64, 0.035]).name = "Eye pupil";
    if (detailed) {
      addMesh(root, new THREE.SphereGeometry(0.026, 10, 8), eyeGlintMaterial,
        [x - 0.035, eyeY + 0.045, z + 0.084], [1, 1, 0.45]).name = "Eye catchlight";
      addTube(root, [
        point(x - eyeSize * 0.92, eyeY - eyeSize * 0.68, z + 0.016),
        point(x, eyeY - eyeSize * 0.82, z + 0.025),
        point(x + eyeSize * 0.92, eyeY - eyeSize * 0.68, z + 0.016)
      ], 0.012, darkMaterial, 14, 5).name = "Lower eyelid";
    }
    const brow = addMesh(root,
      new THREE.BoxGeometry(stronglyDetailed ? 0.36 : 0.31, stronglyDetailed ? 0.095 : 0.085, 0.075),
      darkMaterial, [x, eyeY + eyeSize * 1.45, z + 0.02]);
    brow.rotation.z = side * params.browAngle;
    brow.name = "Strong angled eyebrow";
  });

  const mouthWidth = 0.145 * params.mouthSize;
  const mouthY = bodyY - radiusY * 0.24;
  const mouthZ = frontSurfaceZ(0, mouthY) + 0.045;
  const mouthPoints = [
    point(-mouthWidth, mouthY + 0.018, mouthZ),
    point(-mouthWidth * 0.55, mouthY - 0.015, mouthZ + 0.006),
    point(0, mouthY - 0.03, mouthZ + 0.009),
    point(mouthWidth * 0.55, mouthY - 0.015, mouthZ + 0.006),
    point(mouthWidth, mouthY + 0.018, mouthZ)
  ];
  addTube(root, mouthPoints, stronglyDetailed ? 0.034 : 0.028, darkMaterial, 22, 7).name = "Proud frown";
  if (stronglyDetailed) {
    addMesh(root, new THREE.SphereGeometry(1, 12, 8), darkMaterial,
      [0, mouthY - 0.004, mouthZ + 0.012],
      [mouthWidth * 0.66, 0.032, 0.018]).name = "Small royal mouth opening";
  }
  const lowerLip = mouthPoints.map((p) => point(p.x, p.y - 0.055, p.z - 0.004));
  addTube(root, lowerLip, 0.018, materialFor(params.lightColor, params, silhouette, 0.6), 18, 6).name = "Lower lip";

  // Five low-poly points and a red jewel make the crown legible from a distance.
  const crownHeight = THREE.MathUtils.clamp(params.crownHeight, 0.7, 1.5);
  const crownRadius = radiusX * 0.56;
  const bandY = topY - radiusY * 0.18;
  const band = new THREE.Mesh(new THREE.CylinderGeometry(crownRadius * 0.92, crownRadius, 0.18, 10, 1), gold);
  band.position.set(0, bandY, 0);
  band.name = "Gold crown band";
  band.castShadow = true;
  root.add(band);
  const bandRim = new THREE.Mesh(new THREE.CylinderGeometry(crownRadius * 0.94, crownRadius * 1.02, 0.055, 10, 1), goldLight);
  bandRim.position.set(0, bandY - 0.075, 0);
  bandRim.name = "Crown lower rim";
  root.add(bandRim);
  const pointHeight = (stronglyDetailed ? 0.39 : 0.34) * crownHeight;
  for (let i = 0; i < 5; i++) {
    const angle = (i / 5) * Math.PI * 2 + Math.PI / 2;
    const spike = new THREE.Mesh(new THREE.ConeGeometry(crownRadius * 0.17, pointHeight, 4, 1), goldLight);
    spike.position.set(Math.cos(angle) * crownRadius * 0.77, bandY + 0.09 + pointHeight * 0.48, Math.sin(angle) * crownRadius * 0.77);
    spike.rotation.y = angle;
    spike.name = "Crown point " + (i + 1);
    spike.castShadow = true;
    root.add(spike);
  }
  addMesh(root, new THREE.SphereGeometry(0.09, 12, 10), rubyMaterial,
    [0, bandY + 0.005, crownRadius * 0.98], [0.8, 1.0, 0.48]).name = "Crown ruby";
  if (detailed) {
    const crownStuds = [-1, 0, 1];
    crownStuds.forEach((slot) => {
      addMesh(root, new THREE.SphereGeometry(0.045, 8, 6), goldLight,
        [slot * crownRadius * 0.34, bandY - 0.005, crownRadius * 0.91],
        [1, 1, 0.55]).name = "Crown band gold stud";
    });
    addMesh(root, new THREE.SphereGeometry(0.052, 10, 8), rubyMaterial,
      [0, bandY + 0.015, crownRadius * 0.91], [0.92, 1.1, 0.55]).name = "Crown jewel setting";
  }

  return root;
}

function buildMeatballKingCaldero(params, forceColorMode = null) {
  const silhouette = forceColorMode === "silhouette" || (forceColorMode === null && silhouetteMode);
  const root = new THREE.Group();
  root.name = "Rey Albóndiga · B · Rey del Caldero";
  root.userData.characterId = "meatball-king";
  root.userData.designVariant = "B · Rey del Caldero";
  root.userData.assetType = "boss-character";
  root.userData.role = "jefe del Campeonato del Caldero";

  const meat = new THREE.MeshStandardMaterial({ color: silhouette ? "#24262d" : params.baseColor, roughness: params.roughness, flatShading: true });
  const meatLight = new THREE.MeshStandardMaterial({ color: silhouette ? "#24262d" : params.lightColor, roughness: 0.72, flatShading: true });
  const meatShadow = new THREE.MeshStandardMaterial({ color: silhouette ? "#24262d" : params.shadowColor, roughness: 0.9, flatShading: true });
  const gold = new THREE.MeshStandardMaterial({ color: silhouette ? "#24262d" : "#efbd45", metalness: silhouette ? 0 : 0.62, roughness: silhouette ? 1 : 0.3, flatShading: true });
  const goldBright = new THREE.MeshStandardMaterial({ color: silhouette ? "#24262d" : "#ffe18a", metalness: silhouette ? 0 : 0.58, roughness: silhouette ? 1 : 0.24, flatShading: true });
  const wine = new THREE.MeshStandardMaterial({ color: silhouette ? "#24262d" : "#742337", roughness: 0.76, side: THREE.DoubleSide, flatShading: true });
  const wineShadow = new THREE.MeshStandardMaterial({ color: silhouette ? "#24262d" : "#4f1828", roughness: 0.86, side: THREE.DoubleSide, flatShading: true });
  const sauce = new THREE.MeshPhysicalMaterial({ color: silhouette ? "#24262d" : "#b72e2b", roughness: silhouette ? 1 : 0.2, clearcoat: silhouette ? 0 : 0.9, clearcoatRoughness: 0.15 });
  const cream = materialFor("#fff0d1", params, silhouette, 0.3);
  const dark = materialFor("#38201b", params, silhouette, 0.78);
  const pupil = materialFor("#241917", params, silhouette, 0.25);
  const gem = new THREE.MeshStandardMaterial({ color: silhouette ? "#24262d" : "#c93143", metalness: 0.18, roughness: 0.24 });

  // Wide lower meatball body and a smaller fused upper meatball/head: a new two-tier silhouette.
  const lower = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 2), meat);
  lower.position.set(0, 0.91, 0);
  lower.scale.set(1.18, 0.82, 0.98);
  lower.rotation.y = 0.16;
  lower.name = "B lower giant meatball body";
  lower.castShadow = true; lower.receiveShadow = true; root.add(lower);

  const upper = new THREE.Mesh(new THREE.DodecahedronGeometry(1, 2), meatLight);
  upper.position.set(0, 1.72, 0.015);
  upper.scale.set(0.82, 0.79, 0.79);
  upper.rotation.y = -0.12;
  upper.name = "B upper fused meatball head";
  upper.castShadow = true; upper.receiveShadow = true; root.add(upper);

  // Chunky mince clusters are embedded into the lower mass; deliberately larger than A's surface flecks.
  if (!silhouette) {
    const shape = new THREE.DodecahedronGeometry(1, 0);
    const palette = [meat, meatLight, meatShadow, meat, meatLight, meatShadow];
    const chunks = [
      [-0.82,0.98,0.45],[-0.52,0.58,0.84],[-0.18,0.43,0.93],[0.22,0.48,0.91],
      [0.62,0.67,0.69],[0.88,0.98,0.28],[0.72,1.29,0.42],[0.36,1.45,0.58],
      [-0.34,1.45,0.63],[-0.75,1.25,0.46],[-0.95,0.90,-0.08],[-0.62,0.55,-0.65],
      [-0.12,0.40,-0.90],[0.46,0.53,-0.77],[0.90,0.90,-0.18],[0.48,1.38,-0.55],
      [-0.38,1.39,-0.56],[0.00,0.34,0.70]
    ];
    chunks.forEach(([x,y,z], i) => {
      const lump = new THREE.Mesh(shape, palette[i % palette.length]);
      lump.position.set(x,y,z);
      const size = 0.105 + (i % 4) * 0.022;
      lump.scale.set(size * (1.2 + (i % 3) * 0.18), size, size * 0.72);
      lump.rotation.set(i * 0.23, i * 0.71, i * 0.31);
      lump.name = "B visible minced-meat cluster " + (i + 1);
      lump.castShadow = true; lump.receiveShadow = true; root.add(lump);
    });
  }

  // A shoulder mantle and two flared side panels replace A's long flat cape.
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.91, 0.18, 7, 16), wine);
  collar.rotation.x = Math.PI / 2;
  collar.position.set(0, 1.37, -0.02);
  collar.scale.set(1.16, 1, 0.82);
  collar.name = "B broad royal mantle collar";
  collar.castShadow = true; collar.receiveShadow = true; root.add(collar);

  const panels = [
    [[-0.76,1.50],[-1.13,1.27],[-1.47,0.30],[-0.85,0.50],[-0.58,0.92]],
    [[0.76,1.50],[1.13,1.27],[1.47,0.30],[0.85,0.50],[0.58,0.92]]
  ];
  panels.forEach((points, i) => {
    const shape = new THREE.Shape();
    shape.moveTo(points[0][0], points[0][1]);
    shape.quadraticCurveTo(points[1][0], points[1][1], points[2][0], points[2][1]);
    shape.lineTo(points[3][0], points[3][1]);
    shape.quadraticCurveTo(points[4][0], points[4][1], points[0][0], points[0][1]);
    shape.closePath();
    const panel = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.085, bevelEnabled: true, bevelSegments: 1, bevelSize: 0.025, bevelThickness: 0.025, curveSegments: 6 }), i ? wineShadow : wine);
    panel.position.z = -0.76 - i * 0.015;
    panel.name = "B flared royal mantle panel " + (i + 1);
    panel.castShadow = true; panel.receiveShadow = true; root.add(panel);
    addTube(root, [
      point(points[0][0],points[0][1],-0.68),
      point(points[1][0],points[1][1],-0.68),
      point(points[2][0],points[2][1],-0.68),
      point(points[3][0],points[3][1],-0.68)
    ], 0.022, gold, 28, 6).name = "B mantle gold piping";
  });
  addMesh(root, new THREE.IcosahedronGeometry(0.16, 1), goldBright, [0,1.38,0.99], [1.05,1.05,0.42]).name = "B royal mantle clasp";
  addMesh(root, new THREE.SphereGeometry(0.072,10,8), gem, [0,1.38,1.07], [0.9,1.15,0.5]).name = "B mantle ruby";

  // Heavy bent arms, large fists and wide low feet make the character squat and powerful.
  [-1,1].forEach((side) => {
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.19,0.39,4,7), meatShadow);
    arm.position.set(side * 1.02,1.06,0.04);
    arm.rotation.z = -side * 0.78;
    arm.scale.set(1.05,1.18,1);
    arm.name = "B thick bent royal arm";
    arm.castShadow = true; root.add(arm);
    addMesh(root,new THREE.DodecahedronGeometry(0.22,1),meat,[side*1.26,0.79,0.28],[1.14,0.94,1.02]).name = "B clenched meatball fist";
    const foot = new THREE.Mesh(new THREE.DodecahedronGeometry(0.25,1),meatShadow);
    foot.position.set(side*0.55,0.13,0.21);
    foot.scale.set(1.38,0.62,1.36);
    foot.name = "B broad low royal foot";
    foot.castShadow = true; root.add(foot);
  });

  // Face is moved to the upper meatball; it changes the proportions and character read.
  const headY = 1.72, rx = 0.82, ry = 0.79, rz = 0.79;
  const faceZ = (x,y) => rz * Math.sqrt(Math.max(0.06,1-(x/rx)**2-((y-headY)/ry)**2)) + 0.035;
  const eyeY = 1.82, spacing = 0.27 * params.eyeSpread / 0.25;
  [-1,1].forEach((side) => {
    const x = side*spacing, z = faceZ(x,eyeY), size = 0.155*params.eyeSize;
    addMesh(root,new THREE.SphereGeometry(1,16,12),cream,[x,eyeY,z],[size,size*1.16,0.075]).name = "B large royal eye";
    addMesh(root,new THREE.SphereGeometry(1,14,10),pupil,[x+side*0.018,eyeY-0.008,z+0.059],[size*0.44,size*0.62,0.04]).name = "B eye pupil";
    if (!silhouette) addMesh(root,new THREE.SphereGeometry(0.028,8,6),new THREE.MeshBasicMaterial({color:"#fff7df"}),[x-0.038,eyeY+0.05,z+0.094],[1,1,0.5]).name = "B eye glint";
    const brow = addMesh(root,new THREE.BoxGeometry(0.39,0.11,0.085),dark,[x,eyeY+0.24,z+0.035]);
    brow.rotation.z = side*params.browAngle;
    brow.name = "B angled royal brow";
  });
  const mouthY = 1.52, mouthWidth = 0.18*params.mouthSize, mouthZ = faceZ(0,mouthY)+0.045;
  addTube(root,[
    point(-mouthWidth,mouthY+0.018,mouthZ),
    point(-mouthWidth*0.5,mouthY-0.018,mouthZ+0.01),
    point(0,mouthY-0.045,mouthZ+0.014),
    point(mouthWidth*0.5,mouthY-0.018,mouthZ+0.01),
    point(mouthWidth,mouthY+0.018,mouthZ)
  ],0.036,dark,22,7).name = "B confident royal smile";
  addTube(root,[
    point(-mouthWidth*0.72,mouthY-0.10,mouthZ+0.003),
    point(0,mouthY-0.12,mouthZ+0.012),
    point(mouthWidth*0.72,mouthY-0.10,mouthZ+0.003)
  ],0.018,meatLight,16,5).name = "B lower lip";

  // Different three-point crown: wide band, tall centre and short side horns.
  const bandY = 2.38, crownRadius = 0.64;
  const band = new THREE.Mesh(new THREE.CylinderGeometry(crownRadius*0.98,crownRadius,0.19,8,1),gold);
  band.position.set(0,bandY,0);
  band.name = "B wide royal crown band";
  band.castShadow = true; root.add(band);
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(crownRadius*1.02,crownRadius*1.04,0.065,8,1),goldBright);
  rim.position.y = bandY-0.09; root.add(rim);
  [
    {x:-0.48,z:0.12,h:0.40},
    {x:0,z:0.36,h:0.68},
    {x:0.48,z:0.12,h:0.40}
  ].forEach((slot,i) => {
    const spike = new THREE.Mesh(new THREE.ConeGeometry(0.19,slot.h*params.crownHeight,5,1),goldBright);
    spike.position.set(slot.x,bandY+0.24+slot.h*params.crownHeight*0.48,slot.z);
    spike.rotation.z = i===1 ? 0 : i===0 ? -0.20 : 0.20;
    spike.name = "B crown large point " + (i+1);
    spike.castShadow = true; root.add(spike);
  });
  addMesh(root,new THREE.SphereGeometry(0.10,12,10),gem,[0,bandY+0.02,crownRadius*0.98],[0.9,1.12,0.56]).name = "B large crown ruby";

  // One curved glossy tuco stroke underlines the stacked meatball form.
  addTube(root,[
    point(-0.75,0.77,0.65),point(-0.46,0.58,0.86),point(-0.12,0.51,0.99),
    point(0.25,0.56,0.97),point(0.62,0.69,0.80)
  ],0.043,sauce,42,9).name = "B curved tomato tuco glaze";
  addMesh(root,new THREE.SphereGeometry(0.065,10,8),sauce,[0.62,0.64,0.82],[0.9,1.28,0.62]).name = "B tuco bead";

  return root;
}


function buildMeatballKingCostra(params, forceColorMode = null) {
  const silhouette = forceColorMode === "silhouette" || (forceColorMode === null && silhouetteMode);
  const root = new THREE.Group();
  root.name = "Rey Albóndiga · C · Rey Bocón";
  root.userData.characterId = "meatball-king";
  root.userData.designVariant = "C · Rey Bocón";
  root.userData.assetType = "boss-character";
  root.userData.role = "jefe del Campeonato del Caldero";

  const radiusX = (params.width ?? 1.02) * 1.02;
  const radiusY = (params.height ?? 1.86) * 0.53;
  const radiusZ = radiusX * 0.88;
  const bodyY = radiusY + 0.14;
  const fatAmount = THREE.MathUtils.clamp(params.fatAmount ?? 0.26, 0, 1);
  const searAmount = THREE.MathUtils.clamp(params.searAmount ?? 0.42, 0, 0.7);
  const granularity = THREE.MathUtils.clamp(params.granularity ?? 0.68, 0, 1);
  const tucoAmount = THREE.MathUtils.clamp(params.tucoAmount ?? 0.24, 0, 0.8);

  const meatBase = new THREE.Color(params.baseColor);
  const meatLight = new THREE.Color(params.lightColor);
  const meatShadow = new THREE.Color(params.shadowColor);
  const meat = materialFor(params.baseColor, params, silhouette, 0.72);
  const meatDark = materialFor(params.shadowColor, params, silhouette, 0.86);
  const meatHighlight = materialFor(params.lightColor, params, silhouette, 0.68);
  const ivory = materialFor("#f4e6c8", params, silhouette, 0.30);
  const eyeDark = materialFor("#29171c", params, silhouette, 0.70);
  const mouthDark = new THREE.MeshStandardMaterial({
    color: silhouette ? "#24262d" : "#210f18", roughness: 0.96, flatShading: true
  });
  const gum = new THREE.MeshStandardMaterial({
    color: silhouette ? "#24262d" : "#743039", roughness: 0.68, flatShading: true
  });
  const tongueMaterial = new THREE.MeshStandardMaterial({
    color: silhouette ? "#24262d" : "#b94b55", roughness: 0.42, flatShading: true
  });
  const gold = new THREE.MeshStandardMaterial({
    color: silhouette ? "#24262d" : "#c9953e",
    metalness: silhouette ? 0 : 0.38, roughness: silhouette ? 1 : 0.44, flatShading: true
  });
  const goldLight = new THREE.MeshStandardMaterial({
    color: silhouette ? "#24262d" : "#e6bd69",
    metalness: silhouette ? 0 : 0.28, roughness: silhouette ? 1 : 0.40, flatShading: true
  });
  const ruby = new THREE.MeshStandardMaterial({
    color: silhouette ? "#24262d" : "#9f2434", metalness: 0.08, roughness: 0.28
  });

  // One broad, round meatball body. No second head, sash, leaves or cloth costume.
  const bodyGeometry = new THREE.IcosahedronGeometry(1, 3);
  const positions = bodyGeometry.attributes.position;
  const vertexColors = [];
  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i), y = positions.getY(i), z = positions.getZ(i);
    const broadness = 1 + 0.012 * Math.sin(x * 5.2 + y * 3.8) * Math.cos(z * 4.7 - y * 2.9);
    const lowerWeight = 1 + Math.max(0, -y) * 0.045;
    const chinBulge = Math.exp(-((x / 0.62) ** 2 + ((y + 0.54) / 0.24) ** 2)) * 0.060 * Math.pow(Math.max(0, z), 2);
    positions.setXYZ(i, x * broadness * lowerWeight, y, z * broadness * lowerWeight + chinBulge);
    const roastNoise =
      Math.sin(x * 7.1 + y * 4.6 + z * 5.8) * Math.cos(y * 8.0 - z * 4.9) * 0.58 +
      Math.sin(x * 17.1 - y * 12.4 + z * 10.8) * 0.22;
    const toasted = THREE.MathUtils.smoothstep(roastNoise, 0.16, 0.88) * searAmount * 0.86;
    const highlight = Math.max(0, roastNoise) * 0.065;
    const fatMottle = Math.pow(Math.max(0, Math.sin(x * 13 + y * 9) * Math.cos(z * 12 - y * 7)), 6) * fatAmount * 0.13;
    const color = meatBase.clone()
      .lerp(meatLight, highlight)
      .lerp(meatShadow, toasted)
      .lerp(new THREE.Color("#e6d0b1"), fatMottle);
    vertexColors.push(color.r, color.g, color.b);
  }
  bodyGeometry.setAttribute("color", new THREE.Float32BufferAttribute(vertexColors, 3));
  bodyGeometry.computeVertexNormals();
  const bodyMaterial = silhouette
    ? materialFor(params.baseColor, params, true)
    : new THREE.MeshStandardMaterial({ vertexColors: true, roughness: params.roughness, metalness: 0.015, flatShading: true });
  addMesh(root, bodyGeometry, bodyMaterial, [0, bodyY, 0], [radiusX, radiusY, radiusZ])
    .name = "C single massive dark red meatball";

  const chinBulgeAt = (nx, ny, nz) =>
    Math.exp(-((nx / 0.62) ** 2 + ((ny + 0.54) / 0.24) ** 2)) * 0.060 * Math.pow(Math.max(0, nz), 2);
  const surfacePoint = (nx, ny, nz, lift = 0.018) => {
    const pos = point(nx * radiusX, bodyY + ny * radiusY, (nz + chinBulgeAt(nx, ny, nz)) * radiusZ);
    const normal = point(nx / radiusX, ny / radiusY, nz / radiusZ).normalize();
    pos.addScaledVector(normal, lift);
    return { position: pos, normal };
  };
  const frontZ = (x, y, lift = 0.05) => {
    const nx = x / radiusX;
    const ny = THREE.MathUtils.clamp((y - bodyY) / radiusY, -0.95, 0.95);
    const nz = Math.sqrt(Math.max(0.035, 1 - nx * nx - ny * ny));
    return surfacePoint(nx, ny, nz, lift).position.z;
  };

  // Low-poly meat grains and pale fat flecks frame the face instead of covering it.
  const makeSurfaceBits = (count, geometry, material, palette, sizeFor, phase, lift) => {
    if (silhouette || count <= 0) return;
    const instances = new THREE.InstancedMesh(geometry, material, count);
    const dummy = new THREE.Object3D();
    const up = new THREE.Vector3(0, 0, 1);
    let placed = 0;
    const sampleCount = count * 8;
    for (let candidate = 0; candidate < sampleCount && placed < count; candidate++) {
      const ny = 1 - 2 * ((candidate + 0.5) / sampleCount);
      if (ny > 0.84) continue;
      const ring = Math.sqrt(Math.max(0, 1 - ny * ny));
      const angle = candidate * 2.399963229728653 + phase;
      const nx = Math.cos(angle) * ring;
      const nz = Math.sin(angle) * ring;
      // Keep the entire eye and mouth zone clear for a clean boss face.
      if (nz > 0.72 && ny > -0.55 && ny < 0.56 && Math.abs(nx) < 0.79) continue;
      const sample = surfacePoint(nx, ny, nz, lift);
      const [sx, sy, sz] = sizeFor(candidate);
      dummy.position.copy(sample.position);
      dummy.quaternion.setFromUnitVectors(up, sample.normal);
      dummy.rotateZ((candidate * 1.61803398875) % (Math.PI * 2));
      dummy.scale.set(sx, sy, sz);
      dummy.updateMatrix();
      instances.setMatrixAt(placed, dummy.matrix);
      instances.setColorAt(placed, palette(candidate));
      placed++;
    }
    instances.count = placed;
    instances.instanceMatrix.needsUpdate = true;
    if (instances.instanceColor) instances.instanceColor.needsUpdate = true;
    instances.castShadow = true;
    instances.receiveShadow = true;
    instances.frustumCulled = false;
    root.add(instances);
  };

  const grainGeometry = new THREE.DodecahedronGeometry(1, 0);
  const grainMaterial = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.88, flatShading: true });
  const grainPalette = ["#63302d", "#784039", "#945047", "#a65b4b", "#713832"];
  makeSurfaceBits(
    Math.round(32 + granularity * 42), grainGeometry, grainMaterial,
    (i) => new THREE.Color(grainPalette[i % grainPalette.length]),
    (i) => {
      const size = 0.018 + ((i * 7) % 10) * 0.0021;
      return [size * 1.55, size * 0.8, 0.012 + (i % 3) * 0.002];
    }, 0.44, 0.018
  );
  const fatGeometry = new THREE.IcosahedronGeometry(1, 0);
  const fatMaterial = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.78, flatShading: true });
  makeSurfaceBits(
    Math.round(8 + fatAmount * 35), fatGeometry, fatMaterial,
    (i) => new THREE.Color(i % 4 === 0 ? "#f1dfc0" : "#d9bd91"),
    (i) => {
      const size = 0.012 + ((i * 5) % 7) * 0.0018;
      return [size * 1.45, size, size * 0.68];
    }, 1.3, 0.020
  );

  // Deep mouth recess, fitted to the curved meatball surface.
  const mouthScale = THREE.MathUtils.clamp(params.mouthSize ?? 1.30, 0.82, 1.60);
  const jawScale = 0.96 + ((params.capeLength ?? 1.12) - 1.12) * 0.42;
  const mouthWidth = 0.455 * mouthScale;
  const mouthHeight = 0.335 * mouthScale * jawScale;
  const mouthY = bodyY - 0.14;
  const mouthZ = frontZ(0, mouthY, 0.043);

  const mouthShape = new THREE.Shape();
  mouthShape.absellipse(0, 0, mouthWidth, mouthHeight, 0, Math.PI * 2, false, 0);
  const cavityGeometry = new THREE.ShapeGeometry(mouthShape, 52);
  const cavityVertices = cavityGeometry.attributes.position;
  for (let i = 0; i < cavityVertices.count; i++) {
    const x = cavityVertices.getX(i);
    const y = cavityVertices.getY(i);
    cavityVertices.setZ(i, frontZ(x, mouthY + y, 0.045) - mouthZ);
  }
  cavityGeometry.computeVertexNormals();
  const cavity = new THREE.Mesh(cavityGeometry, mouthDark);
  cavity.position.set(0, mouthY, mouthZ);
  cavity.name = "C curved inset mouth cavity";
  cavity.renderOrder = 4;
  root.add(cavity);

  // A fine lip seam follows the face; it does not rise as a separate outer muzzle.
  const lipPoints = [];
  for (let i = 0; i < 64; i++) {
    const a = i / 64 * Math.PI * 2;
    const x = Math.cos(a) * mouthWidth * 1.015;
    const y = mouthY + Math.sin(a) * mouthHeight * 1.02;
    lipPoints.push(point(x, y, frontZ(x, y, 0.026)));
  }
  const lipSeam = addTube(root, lipPoints, 0.020, gum, 96, 8);
  lipSeam.name = "C integrated lip seam";
  lipSeam.renderOrder = 5;

  // Two continuous gum arches hold the tooth rows; both are partly buried in the meat.
  const upperGumPoints = [];
  const lowerGumPoints = [];
  for (let i = 0; i <= 28; i++) {
    const t = -0.90 + i / 28 * 1.80;
    const x = t * mouthWidth;
    const arc = Math.sqrt(Math.max(0.05, 1 - t * t)) * 0.70;
    const upperY = mouthY + mouthHeight * arc;
    const lowerY = mouthY - mouthHeight * arc;
    upperGumPoints.push(point(x, upperY, frontZ(x, upperY, 0.038)));
    lowerGumPoints.push(point(x, lowerY, frontZ(x, lowerY, 0.038)));
  }
  const upperGum = addTube(root, upperGumPoints, 0.038, gum, 80, 9);
  upperGum.name = "C upper gum embedded in meat";
  upperGum.renderOrder = 6;
  const lowerGum = addTube(root, lowerGumPoints, 0.040, gum, 80, 9);
  lowerGum.name = "C lower gum embedded in jaw";
  lowerGum.renderOrder = 6;

  // Custom rounded enamel crowns. Each root is buried in the gum ridge and the back in the face.
  const makeToothGeometry = (width, height, pointed = false, upward = false) => {
    const shape = new THREE.Shape();
    const dir = upward ? 1 : -1;
    const yy = (v) => v * dir;
    shape.moveTo(-width * 0.52, yy(0.032));
    shape.lineTo(width * 0.52, yy(0.032));
    if (pointed) {
      shape.quadraticCurveTo(width * 0.47, yy(-height * 0.40), width * 0.24, yy(-height * 0.78));
      shape.quadraticCurveTo(width * 0.10, yy(-height * 0.97), 0, yy(-height));
      shape.quadraticCurveTo(-width * 0.10, yy(-height * 0.97), -width * 0.24, yy(-height * 0.78));
    } else {
      shape.quadraticCurveTo(width * 0.50, yy(-height * 0.38), width * 0.40, yy(-height * 0.72));
      shape.quadraticCurveTo(width * 0.31, yy(-height * 0.99), 0, yy(-height));
      shape.quadraticCurveTo(-width * 0.31, yy(-height * 0.99), -width * 0.40, yy(-height * 0.72));
      shape.quadraticCurveTo(-width * 0.50, yy(-height * 0.38), -width * 0.52, yy(0.032));
    }
    shape.closePath();
    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth: 0.12, bevelEnabled: true, bevelSegments: 2,
      bevelSize: 0.010, bevelThickness: 0.010, curveSegments: 8
    });
    geometry.computeVertexNormals();
    return geometry;
  };
  const toothMaterial = new THREE.MeshStandardMaterial({
    color: silhouette ? "#24262d" : "#f0dfbd",
    roughness: 0.50, metalness: 0, flatShading: true
  });
  const addEmbeddedTooth = (x, baseY, width, height, pointed, upward, name) => {
    const depth = 0.12;
    const front = frontZ(x, baseY, 0.054);
    const tooth = addMesh(root, makeToothGeometry(width, height, pointed, upward), toothMaterial,
      [x, baseY, front - depth]);
    tooth.name = name;
    tooth.renderOrder = 7;
  };

  const upperSlots = [-0.86, -0.59, -0.30, 0, 0.30, 0.59, 0.86];
  upperSlots.forEach((t, i) => {
    const x = t * mouthWidth;
    const arc = Math.sqrt(Math.max(0.05, 1 - t * t)) * 0.70;
    const baseY = mouthY + mouthHeight * arc + 0.012;
    const canine = Math.abs(t) > 0.80;
    const central = Math.abs(t) < 0.12;
    addEmbeddedTooth(
      x, baseY,
      canine ? 0.145 : central ? 0.178 : 0.146,
      canine ? 0.190 : central ? 0.166 : 0.145,
      canine, false, "C upper tooth seated in gum " + (i + 1)
    );
  });

  const lowerSlots = [-0.78, -0.47, -0.16, 0.16, 0.47, 0.78];
  lowerSlots.forEach((t, i) => {
    const x = t * mouthWidth;
    const arc = Math.sqrt(Math.max(0.05, 1 - t * t)) * 0.70;
    const baseY = mouthY - mouthHeight * arc - 0.010;
    addEmbeddedTooth(
      x, baseY, 0.137, 0.125, false, true,
      "C lower tooth seated in gum " + (i + 1)
    );
  });

  const tongue = addMesh(root, new THREE.SphereGeometry(1, 20, 14), tongueMaterial,
    [0, mouthY - mouthHeight * 0.52, mouthZ - 0.004],
    [mouthWidth * 0.34, mouthHeight * 0.15, 0.024]);
  tongue.name = "C recessed tongue";
  addTube(root, [
    point(-mouthWidth * 0.10, tongue.position.y + 0.004, tongue.position.z + 0.022),
    point(0, tongue.position.y - 0.004, tongue.position.z + 0.025),
    point(mouthWidth * 0.10, tongue.position.y + 0.004, tongue.position.z + 0.022)
  ], 0.005, gum, 12, 5).name = "C subtle tongue groove";

  // Angry eyes tucked under heavy brows; the teeth and cavity remain the visual focus.
  const eyeY = mouthY + mouthHeight + 0.19;
  const eyeSpacing = 0.255 * ((params.eyeSpread ?? 0.23) / 0.23);
  [-1, 1].forEach((side) => {
    const x = side * eyeSpacing;
    const z = frontZ(x, eyeY, 0.055);
    const size = 0.118 * (params.eyeSize ?? 1.08);
    addMesh(root, new THREE.SphereGeometry(1, 16, 12), eyeDark,
      [x, eyeY, z - 0.018], [size * 1.42, size * 1.30, 0.075]).name = "C dark angry eye socket";
    addMesh(root, new THREE.SphereGeometry(1, 16, 12), ivory,
      [x, eyeY, z + 0.025], [size, size * 0.88, 0.065]).name = "C narrow angry eye";
    addMesh(root, new THREE.SphereGeometry(1, 14, 10), eyeDark,
      [x + side * 0.014, eyeY - 0.008, z + 0.082], [size * 0.42, size * 0.68, 0.034]).name = "C dark eye pupil";
    if (!silhouette) {
      addMesh(root, new THREE.SphereGeometry(0.020, 8, 6),
        new THREE.MeshBasicMaterial({ color: "#fff3d9" }),
        [x - 0.028, eyeY + 0.025, z + 0.106], [1, 1, 0.5]).name = "C eye glint";
    }
    const outerX = x + side * 0.17;
    const innerX = x - side * 0.17;
    const innerDrop = 0.11 + (params.browAngle ?? 0.42) * 0.20;
    addTube(root, [
      point(outerX, eyeY + 0.29, z + 0.045),
      point(x, eyeY + 0.22, z + 0.085),
      point(innerX, eyeY + 0.27 - innerDrop, z + 0.045)
    ], 0.057, eyeDark, 22, 8).name = "C heavy inward-sloping angry brow";
  });

  // Short, thick arms and grounded feet; keep the silhouette simple and boss-like.
  const armScale = 0.88 + (params.armLength ?? 0.96) * 0.16;
  [-1, 1].forEach((side) => {
    const armPath = [
      point(side * radiusX * 0.75, bodyY - 0.12, 0.03),
      point(side * radiusX * 0.99 * armScale, bodyY - 0.20, 0.13),
      point(side * radiusX * 1.06 * armScale, bodyY - 0.40, 0.24)
    ];
    addTube(root, armPath, 0.145, meatDark, 32, 9).name = "C thick short meatball arm";
    const hand = armPath[2];
    addMesh(root, new THREE.DodecahedronGeometry(0.17, 1), meat,
      [hand.x, hand.y - 0.035, hand.z], [1.1, 0.94, 0.94]).name = "C clenched meatball hand";
    const foot = new THREE.Mesh(new THREE.DodecahedronGeometry(0.24, 1), meatDark);
    foot.position.set(side * radiusX * 0.43, 0.12, 0.16);
    foot.scale.set(1.26, 0.62, 1.28);
    foot.name = "C short heavy foot";
    foot.castShadow = true;
    root.add(foot);
  });

  // A small royal crown, designed to frame rather than compete with the monster face.
  const crownY = bodyY + radiusY * 0.91;
  const crownBase = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.045, 7, 20), gold);
  crownBase.rotation.x = Math.PI / 2;
  crownBase.scale.set(1.04, 1, 0.88);
  crownBase.position.set(0, crownY, 0);
  crownBase.name = "C modest royal crown circlet";
  root.add(crownBase);
  [
    { x: -0.34, z: 0.12, h: 0.27 },
    { x: 0, z: 0.30, h: 0.40 },
    { x: 0.34, z: 0.12, h: 0.27 }
  ].forEach((slot, i) => {
    const h = slot.h * (params.crownHeight ?? 0.92);
    const pointMesh = new THREE.Mesh(new THREE.ConeGeometry(0.105, h, 5, 1), goldLight);
    pointMesh.position.set(slot.x, crownY + h * 0.47, slot.z);
    pointMesh.rotation.z = i === 0 ? -0.16 : i === 2 ? 0.16 : 0;
    pointMesh.name = "C modest crown point " + (i + 1);
    root.add(pointMesh);
  });
  addMesh(root, new THREE.SphereGeometry(0.066, 12, 10), ruby,
    [0, crownY + 0.025, 0.47], [0.9, 1.1, 0.55]).name = "C small royal ruby";

  // Tuco stays a restrained optional accent, not a bright stripe across the face.
  if (!silhouette && tucoAmount > 0.08) {
    const dripX = radiusX * 0.78;
    const dripY = bodyY - radiusY * 0.48;
    const dripZ = frontZ(dripX, dripY, 0.035);
    const sauce = new THREE.MeshPhysicalMaterial({
      color: "#8c2730", roughness: 0.22, clearcoat: 0.86, clearcoatRoughness: 0.16
    });
    addMesh(root, new THREE.SphereGeometry(0.040 + tucoAmount * 0.022, 10, 8), sauce,
      [dripX, dripY - 0.055, dripZ], [0.84, 1.48, 0.72]).name = "C tiny tuco drip";
  }

  return root;
}


function buildMeatballKingSmile(params, forceColorMode = null) {
  const silhouette = forceColorMode === "silhouette" || (forceColorMode === null && silhouetteMode);
  const root = new THREE.Group();
  root.name = "Rey Albóndiga · D v003 · Rey Chispa";
  root.userData.characterId = "meatball-king";
  root.userData.designVariant = "D v003 · Rey Chispa";
  root.userData.assetType = "boss-character";
  root.userData.role = "rey aventurero del Campeonato del Caldero";

  const rx = (params.width ?? 1.05) * 1.02;
  const ry = (params.height ?? 1.86) * 0.53;
  const rz = rx * 0.88;
  const cy = ry + 0.18;
  const base = new THREE.Color(params.baseColor ?? "#E97837");
  const light = new THREE.Color(params.lightColor ?? "#FFC451");
  const shadow = new THREE.Color(params.shadowColor ?? "#C94C46");
  const sear = THREE.MathUtils.clamp(params.searAmount ?? 0.10, 0, 0.45);
  const fat = THREE.MathUtils.clamp(params.fatAmount ?? 0.16, 0, 0.65);
  const granularity = THREE.MathUtils.clamp(params.granularity ?? 0.08, 0, 0.5);

  const mat = (color, roughness = 0.58, metalness = 0) => new THREE.MeshStandardMaterial({
    color: silhouette ? "#24262d" : color,
    roughness, metalness: silhouette ? 0 : metalness,
    flatShading: true
  });
  const gold = mat("#FFC83D", 0.34, 0.08);
  const goldLight = mat("#FFE98A", 0.30, 0.05);
  const capeEdgeMaterial = mat("#F4C84A", 0.42, 0.10);
  const bootMaterial = mat("#5F49A5", 0.62);
  const armMaterial = mat(params.shadowColor ?? "#C94C46", 0.66);
  const handMaterial = mat("#F6A044", 0.55);
  const ivory = mat("#FFF3D9", 0.38);
  const irisMaterial = mat("#23B8C3", 0.32);
  const pupilMaterial = mat("#332B42", 0.28);
  const browMaterial = mat("#8E3C36", 0.70);
  const mouthMaterial = new THREE.MeshStandardMaterial({
    color: silhouette ? "#24262d" : "#51243C",
    roughness: 0.92, flatShading: true, side: THREE.DoubleSide
  });
  const lipMaterial = mat("#C9574E", 0.56);
  const cheekMaterial = mat("#F27D83", 0.56);
  const tongueMaterial = mat("#F58A91", 0.48);

  // Main body: one clean ellipsoid. The surface is not deformed, so every facial patch
  // can use the exact same equation and cannot sink into or float away from the shell.
  const bodyGeometry = new THREE.IcosahedronGeometry(1, 4);
  const positions = bodyGeometry.attributes.position;
  const vertexColors = [];
  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i);
    const y = positions.getY(i);
    const z = positions.getZ(i);
    const crownGlow = THREE.MathUtils.smoothstep(y, -0.52, 0.96) * 0.22;
    const warmPatch = Math.max(0, Math.sin(x * 4.2 + z * 3.1 + 0.6) * Math.cos(y * 3.3 - z * 2.0));
    const toast = warmPatch * sear * 0.18;
    const fatGlow = Math.pow(Math.max(0, Math.sin(x * 6.5 + y * 4.0 - z * 3.5)), 8) * fat * 0.045;
    const underside = THREE.MathUtils.smoothstep(-y, 0.12, 0.95) * 0.13;
    const color = base.clone()
      .lerp(light, Math.min(0.34, crownGlow + fatGlow))
      .lerp(shadow, Math.min(0.22, underside + toast));
    vertexColors.push(color.r, color.g, color.b);
  }
  bodyGeometry.setAttribute("color", new THREE.Float32BufferAttribute(vertexColors, 3));
  bodyGeometry.computeVertexNormals();
  const bodyMaterial = new THREE.MeshStandardMaterial({
    color: silhouette ? "#24262d" : "#FFFFFF",
    vertexColors: !silhouette,
    roughness: params.roughness ?? 0.52,
    metalness: 0,
    flatShading: true
  });

  const surfaceZ = (x, y, lift = 0.018) => {
    const nx = x / rx;
    const ny = (y - cy) / ry;
    const nz = Math.sqrt(Math.max(0.012, 1 - nx * nx - ny * ny));
    return nz * rz + lift;
  };
  const addSurfacePatch = (shape, centerX, centerY, material, lift, name) => {
    const geometry = new THREE.ShapeGeometry(shape, 24);
    const vertices = geometry.attributes.position;
    const baseZ = surfaceZ(centerX, centerY, lift);
    for (let i = 0; i < vertices.count; i++) {
      const x = vertices.getX(i);
      const y = vertices.getY(i);
      vertices.setZ(i, surfaceZ(centerX + x, centerY + y, lift) - baseZ);
    }
    geometry.computeVertexNormals();
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(centerX, centerY, baseZ);
    mesh.name = name;
    mesh.renderOrder = 5;
    root.add(mesh);
    return mesh;
  };
  const ellipseShape = (width, height) => {
    const shape = new THREE.Shape();
    shape.absellipse(0, 0, width, height, 0, Math.PI * 2, false, 0);
    return shape;
  };

  // A single violet cape panel is attached behind the body. Its gold piping follows its edge.
  const capeLength = THREE.MathUtils.clamp(params.capeLength ?? 1.20, 0.78, 1.45);
  const capeRows = 12, capeCols = 16;
  const capeVertices = [];
  const capeIndices = [];
  for (let row = 0; row <= capeRows; row++) {
    const v = row / capeRows;
    const y = cy + 0.20 - v * 1.28 * capeLength;
    const halfWidth = 0.46 + 0.26 * v;
    for (let col = 0; col <= capeCols; col++) {
      const u = (col / capeCols) * 2 - 1;
      const x = u * halfWidth;
      const nx = x / rx, ny = (y - cy) / ry;
      const backDepth = rz * Math.sqrt(Math.max(0.025, 1 - nx * nx - ny * ny));
      const folds = 0.045 * Math.cos(u * Math.PI * 3) * v;
      const z = -backDepth - 0.075 - 0.045 * v + folds;
      capeVertices.push(x, y, z);
    }
  }
  for (let row = 0; row < capeRows; row++) {
    for (let col = 0; col < capeCols; col++) {
      const a = row * (capeCols + 1) + col;
      const b = a + 1;
      const c = a + capeCols + 1;
      const d = c + 1;
      capeIndices.push(a, c, b, b, c, d);
    }
  }
  const capeGeometry = new THREE.BufferGeometry();
  capeGeometry.setAttribute("position", new THREE.Float32BufferAttribute(capeVertices, 3));
  capeGeometry.setIndex(capeIndices);
  capeGeometry.computeVertexNormals();
  const cape = new THREE.Mesh(capeGeometry, new THREE.MeshStandardMaterial({
    color: silhouette ? "#24262d" : "#7048C8",
    roughness: 0.82, side: THREE.DoubleSide, flatShading: true
  }));
  cape.name = "D v003 single draped violet royal cape";
  root.add(cape);
  [-1, 1].forEach((side) => {
    const edgePoints = [];
    for (let row = 0; row <= capeRows; row++) {
      const v = row / capeRows;
      const y = cy + 0.20 - v * 1.28 * capeLength;
      const x = side * (0.46 + 0.26 * v);
      const nx = x / rx, ny = (y - cy) / ry;
      const backDepth = rz * Math.sqrt(Math.max(0.025, 1 - nx * nx - ny * ny));
      const z = -backDepth - 0.075 - 0.045 * v - 0.045 * v;
      edgePoints.push(point(x, y, z - 0.012));
    }
    addTube(root, edgePoints, 0.018, capeEdgeMaterial, 48, 7)
      .name = "D v003 gold cape piping";
  });

  // Compact arms and boots remain secondary to the round food silhouette.
  const armScale = 0.92 + (params.armLength ?? 0.96) * 0.08;
  [-1, 1].forEach((side) => {
    const shoulderX = side * rx * 0.80;
    const shoulderY = cy - 0.17;
    const shoulderZ = surfaceZ(shoulderX * 0.98, shoulderY, -0.045);
    const armPoints = [
      point(shoulderX, shoulderY, shoulderZ),
      point(side * rx * 0.98 * armScale, cy - 0.24, 0.20),
      point(side * rx * 1.04 * armScale, cy - 0.02, 0.24)
    ];
    addTube(root, armPoints, 0.105, armMaterial, 28, 8).name = "D v003 short rounded arm";
    const hand = armPoints[2];
    addMesh(root, new THREE.SphereGeometry(1, 16, 12), handMaterial,
      [hand.x, hand.y + 0.01, hand.z], [0.135, 0.13, 0.12]).name = "D v003 rounded mitten hand";
  });
  [-1, 1].forEach((side) => {
    addMesh(root, new THREE.SphereGeometry(1, 18, 14), bootMaterial,
      [side * 0.39, 0.105, 0.19], [0.205, 0.135, 0.205]).name = "D v003 small violet royal boot";
    addMesh(root, new THREE.SphereGeometry(1, 14, 10), gold,
      [side * 0.39, 0.185, 0.20], [0.17, 0.045, 0.17]).name = "D v003 boot gold cuff";
  });

  // The body covers the attachment roots so arms, boots and cape feel connected to one character.
  const body = addMesh(root, bodyGeometry, bodyMaterial, [0, cy, 0], [rx, ry, rz]);
  body.name = "D v003 single clean mandarin meatball body";

  // Big open eyes, each partly buried in the same ellipsoid surface.
  const eyeY = cy + 0.235;
  const eyeSpread = 0.275 * ((params.eyeSpread ?? 0.25) / 0.25);
  const eyeScale = THREE.MathUtils.clamp(params.eyeSize ?? 1.32, 0.92, 1.48);
  [-1, 1].forEach((side) => {
    const x = side * eyeSpread;
    const skinZ = surfaceZ(x, eyeY, 0);
    const whiteW = 0.164 * eyeScale;
    const whiteH = 0.205 * eyeScale;
    addMesh(root, new THREE.SphereGeometry(1, 24, 18), ivory,
      [x, eyeY, skinZ - 0.034], [whiteW, whiteH, 0.070]).name = "D v003 inset eye white";
    addMesh(root, new THREE.SphereGeometry(1, 20, 16), irisMaterial,
      [x + side * 0.008, eyeY - 0.004, skinZ + 0.018],
      [whiteW * 0.59, whiteH * 0.64, 0.037]).name = "D v003 turquoise iris";
    addMesh(root, new THREE.SphereGeometry(1, 18, 14), pupilMaterial,
      [x + side * 0.012, eyeY - 0.014, skinZ + 0.043],
      [whiteW * 0.30, whiteH * 0.40, 0.024]).name = "D v003 rounded pupil";
    if (!silhouette) {
      addMesh(root, new THREE.SphereGeometry(0.026, 12, 10),
        new THREE.MeshBasicMaterial({ color: "#FFFFFF" }),
        [x - 0.042, eyeY + 0.058, skinZ + 0.062], [1, 1, 0.55]).name = "D v003 eye catchlight";
      addMesh(root, new THREE.SphereGeometry(0.011, 8, 6),
        new THREE.MeshBasicMaterial({ color: "#FFFFFF" }),
        [x + 0.033, eyeY - 0.046, skinZ + 0.064], [1, 1, 0.55]).name = "D v003 eye sparkle";
    }

    const browY = eyeY + whiteH * 0.90 + 0.035;
    const browPoints = [
      point(x - 0.155, browY - 0.018, surfaceZ(x - 0.155, browY, 0.022)),
      point(x - 0.055, browY + 0.050, surfaceZ(x - 0.055, browY + 0.050, 0.026)),
      point(x + 0.055, browY + 0.048 + (params.browAngle ?? 0.10) * 0.035, surfaceZ(x + 0.055, browY + 0.048, 0.026)),
      point(x + 0.155, browY - 0.014, surfaceZ(x + 0.155, browY, 0.022))
    ];
    addTube(root, browPoints, 0.026, browMaterial, 28, 8).name = "D v003 soft raised eyebrow";
  });

  // Rosy blush is painted onto the skin as a curved patch, not a separate sphere.
  [-1, 1].forEach((side) => {
    const cheek = addSurfacePatch(
      ellipseShape(0.105, 0.064), side * 0.60, cy - 0.075,
      cheekMaterial, 0.014, "D v003 integrated coral cheek"
    );
    cheek.material.side = THREE.DoubleSide;
  });

  // One broad curved mouth opening, with its border sampled from the same Bezier path.
  const mouthScale = THREE.MathUtils.clamp(params.mouthSize ?? 1.26, 0.92, 1.48);
  const mouthWidth = 0.455 * mouthScale;
  const mouthHeight = 0.245 * mouthScale;
  const mouthY = cy - 0.235;
  const mouthShape = new THREE.Shape();
  mouthShape.moveTo(-mouthWidth, 0.015);
  mouthShape.quadraticCurveTo(-mouthWidth * 0.58, mouthHeight * 0.78, 0, mouthHeight * 0.70);
  mouthShape.quadraticCurveTo(mouthWidth * 0.58, mouthHeight * 0.78, mouthWidth, 0.015);
  mouthShape.quadraticCurveTo(mouthWidth * 0.91, -mouthHeight * 0.70, 0, -mouthHeight * 0.86);
  mouthShape.quadraticCurveTo(-mouthWidth * 0.91, -mouthHeight * 0.70, -mouthWidth, 0.015);
  mouthShape.closePath();
  addSurfacePatch(mouthShape, 0, mouthY, mouthMaterial, 0.028, "D v003 integrated smiling mouth");

  const lipPoints = mouthShape.getPoints(80).map((p) =>
    point(p.x, mouthY + p.y, surfaceZ(p.x, mouthY + p.y, 0.034))
  );
  addTube(root, lipPoints, 0.014, lipMaterial, 88, 7).name = "D v003 fitted coral lip line";

  // Two wide, rounded incisors sit inside the upper half of the cavity; there are no fangs.
  [-1, 1].forEach((side, index) => {
    const toothShape = new THREE.Shape();
    toothShape.moveTo(-0.067, 0.071);
    toothShape.quadraticCurveTo(-0.073, 0.015, -0.052, -0.045);
    toothShape.quadraticCurveTo(0, -0.074, 0.052, -0.045);
    toothShape.quadraticCurveTo(0.073, 0.015, 0.067, 0.071);
    toothShape.closePath();
    addSurfacePatch(
      toothShape, side * 0.073, mouthY + 0.105, ivory, 0.043,
      "D v003 embedded rounded front tooth " + (index + 1)
    );
  });
  addSurfacePatch(
    ellipseShape(mouthWidth * 0.25, 0.050),
    0, mouthY - mouthHeight * 0.60, tongueMaterial, 0.040,
    "D v003 recessed pink tongue"
  );

  // Crown: a bright curved ring with three clean tapered points and three small jewels.
  const crownPoints = [];
  for (let i = 0; i < 72; i++) {
    const a = i / 72 * Math.PI * 2;
    const x = Math.cos(a) * rx * 0.52;
    const z = Math.sin(a) * rz * 0.52;
    const nx = x / rx, nz = z / rz;
    const y = cy + ry * Math.sqrt(Math.max(0.06, 1 - nx * nx - nz * nz)) + 0.012;
    crownPoints.push(point(x, y, z));
  }
  const crownCurve = new THREE.CatmullRomCurve3(crownPoints, true, "centripetal");
  addMesh(root, new THREE.TubeGeometry(crownCurve, 100, 0.057, 9, true), gold)
    .name = "D v003 curved gold crown band";

  [
    { x: -0.335, z: rz * 0.42, h: 0.24, tilt: -0.10 },
    { x: 0, z: rz * 0.52, h: 0.32, tilt: 0 },
    { x: 0.335, z: rz * 0.42, h: 0.24, tilt: 0.10 }
  ].forEach((slot, index) => {
    const baseY = cy + ry * Math.sqrt(Math.max(0.06, 1 - (slot.x / rx) ** 2 - (slot.z / rz) ** 2));
    const height = slot.h * (params.crownHeight ?? 0.96);
    const spike = new THREE.Mesh(
      new THREE.CylinderGeometry(0.008, 0.098, height, 7, 1, false),
      gold
    );
    spike.position.set(slot.x, baseY + height * 0.46, slot.z);
    spike.rotation.z = slot.tilt;
    spike.name = "D v003 tapered crown point " + (index + 1);
    spike.castShadow = true;
    root.add(spike);
    addMesh(root, new THREE.SphereGeometry(0.052, 12, 10), goldLight,
      [slot.x, baseY + height * 0.82, slot.z + 0.018], [1, 0.9, 0.7])
      .name = "D v003 crown point highlight " + (index + 1);
  });

  [
    { x: -0.205, z: rz * 0.535, color: "#F27678" },
    { x: 0, z: rz * 0.565, color: "#32C0C4" },
    { x: 0.205, z: rz * 0.535, color: "#72C96A" }
  ].forEach((jewel) => {
    const y = cy + ry * Math.sqrt(Math.max(0.04, 1 - (jewel.x / rx) ** 2 - (jewel.z / rz) ** 2));
    addMesh(root, new THREE.SphereGeometry(0.045, 12, 10),
      mat(jewel.color, 0.32, 0.04),
      [jewel.x, y + 0.015, jewel.z + 0.012], [1, 1, 0.62])
      .name = "D v003 colored crown jewel";
  });

  // No decorative crumbs at default scale: the broad food color stays clean and readable.
  if (!silhouette && granularity > 0.20) {
    const fleckMaterial = mat("#E5A04E", 0.72);
    [[-0.72, cy - 0.43], [0.73, cy - 0.44], [-0.79, cy + 0.02], [0.79, cy + 0.02]]
      .slice(0, Math.round(granularity * 8))
      .forEach(([x, y], index) => {
        addMesh(root, new THREE.DodecahedronGeometry(0.018, 0), fleckMaterial,
          [x, y, surfaceZ(x, y, 0.008)], [1.2, 0.8, 0.7])
          .name = "D v003 tiny toasted fleck " + index;
      });
  }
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

  const roomEnvironment = new RoomEnvironment();
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  studioEnvironmentTarget = pmremGenerator.fromScene(roomEnvironment, 0.04);
  scene.environment = studioEnvironmentTarget.texture;
  scene.environmentIntensity = 1.15;
  pmremGenerator.dispose();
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
  if (state.activeCharacter === "meatball-king") {
    camera.position.set(state.activeVariant === "king-smile-d" ? 0.95 : 1.95, state.activeVariant === "king-smile-d" ? 2.25 : 2.42, state.activeVariant === "king-smile-d" ? 7.65 : 7.15);
    camera.lookAt(0, state.activeVariant === "king-smile-d" ? 1.20 : 1.30, 0);
  } else {
    camera.position.set(3.0, 2.25, 6.1);
    camera.lookAt(0, 0.98, 0);
  }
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
  modelRoot = state.activeCharacter === "meatball-king"
    ? (state.activeVariant === "king-caldero-b"
      ? buildMeatballKingCaldero(activeParams)
      : state.activeVariant === "king-smile-d"
        ? buildMeatballKingSmile(activeParams)
        : state.activeVariant === "king-costra-c"
          ? buildMeatballKingCostra(activeParams)
          : buildMeatballKing(activeParams))
    : buildSpaghetti(activeParams, state.activeVariant);
  modelRoot.rotation.y = -0.18;
  modelRoot.traverse((object) => {
    if (object.isMesh) {
      object.castShadow = true;
      object.receiveShadow = true;
    }
  });
  scene.add(modelRoot);
  if (camera && state.activeCharacter === "meatball-king" && state.activeVariant !== "king-classic") resetCamera();
  const modelBounds = new THREE.Box3().setFromObject(modelRoot);
  const modelSize = modelBounds.getSize(new THREE.Vector3());
  $("modelDimensions").textContent = modelSize.x.toFixed(1) + " × " + modelSize.y.toFixed(1) + " × " + modelSize.z.toFixed(1);
}
function animate() {
  frameHandle = requestAnimationFrame(animate);
  if (renderer && scene && camera) renderer.render(scene, camera);
}
function updateControlValues() {
  const king = state.activeCharacter === "meatball-king";
  const numeric = king
    ? ["width", "height", "eyeSize", "eyeSpread", "armLength", "roughness"]
    : ["width", "height", "strands", "strandRadius", "twist", "looseness", "eyeSize", "eyeSpread", "armLength", "roughness"];
  numeric.forEach((key) => {
    const input = $(key);
    input.value = activeParams[key];
    const output = $(key + "Value");
    output.textContent = key === "strands" ? String(Math.round(activeParams[key])) : Number(activeParams[key]).toFixed(key === "strandRadius" ? 3 : 2);
  });
  ["strandsControl", "strandRadiusControl", "twistControl", "loosenessControl"].forEach((id) => $(id).hidden = king);
  $("kingDetailsSection").hidden = !king;
  if (king) ["crownHeight", "capeLength", "browAngle"].forEach((key) => {
    $(key).value = activeParams[key];
    $(key + "Value").textContent = Number(activeParams[key]).toFixed(2);
  });
  $("kingFoodSection").hidden = !king || Number(activeParams.designVersion || 1) < 2;
  const tucoControl = $("tucoAmount").closest(".range-control");
  if (tucoControl) tucoControl.hidden = king && state.activeVariant === "king-smile-d";
  if (king && Number(activeParams.designVersion || 1) >= 2) {
    ["fatAmount", "tucoAmount", "searAmount", "granularity"].forEach((key) => {
      $(key).value = activeParams[key];
      $(key + "Value").textContent = Number(activeParams[key]).toFixed(2);
    });
  }
  if (king) {
    $("width").min = "0.72"; $("width").max = "1.08";
    $("height").min = "1.50"; $("height").max = "2.10";
  } else {
    $("width").min = "0.36"; $("width").max = "0.90";
    $("height").min = "1.25"; $("height").max = "2.25";
  }
  const mouthScale = activeParams.mouthSize ?? 1;
  $("mouthSize").value = mouthScale;
  $("mouthSizeValue").textContent = mouthScale.toFixed(2);
  $("mouthControl").hidden = !(king || ["noodle-nest", "fork-twirl"].includes(state.activeVariant));
  $("widthLabel").textContent = king ? "Ancho de la albóndiga" : "Anchura del cuerpo";
  $("heightLabel").textContent = "Altura del cuerpo";
  $("eyeSpreadLabel").textContent = "Separación de ojos";
  $("armLengthLabel").textContent = king ? "Robustez de los brazos" : "Extensión de brazos";
  $("mouthLabel").textContent = king ? "Tamaño de la boca" : "Tamaño de boca (D / E)";
  $("baseColorLabel").textContent = king ? "Carne" : "Base pasta";
  $("capeLengthLabel").textContent = !king
    ? "Largo de la capa"
    : state.activeVariant === "king-smile-d"
      ? "Largo del manto"
      : state.activeVariant === "king-costra-c"
        ? "Volumen de mandíbula"
        : state.activeVariant === "king-caldero-b"
          ? "Extensión del manto"
          : "Largo de la capa";
  const detailsHeading = $("kingDetailsSection").querySelector(".control-heading strong");
  if (detailsHeading) detailsHeading.textContent = state.activeVariant === "king-smile-d" ? "03 / Corona, manto y expresión" : "03 / Corona, capa y rostro";
  const foodHeading = $("kingFoodSection").querySelector(".control-heading strong");
  if (foodHeading) foodHeading.textContent = state.activeVariant === "king-smile-d" ? "04 / Color y acabado" : "04 / Carne y cocción";
  $("materialName").textContent = !king
    ? "Pasta cocida satinada"
    : state.activeVariant === "king-smile-d"
      ? "Mandarina y oro · manto violeta · acentos turquesa"
      : state.activeVariant === "king-costra-c"
        ? "Carne rojiza oscura · boca y dientes dominantes"
        : state.activeVariant === "king-caldero-b"
          ? "Dos volúmenes de carne · manto real"
          : "Carne tostada low-poly";
  $("materialDescription").textContent = !king
    ? "Acabado inicial propuesto · editable"
    : state.activeVariant === "king-smile-d"
      ? "Cuerpo de una pieza · rostro conformado sobre la misma elipse · corona y manto reales"
      : state.activeVariant === "king-costra-c"
        ? "Una sola masa de carne · boca profunda · encías continuas · dientes integrados · concepto editable"
        : state.activeVariant === "king-caldero-b"
          ? "Nueva silueta B · concepto alternativo editable"
          : "Superficie dorada y asada · propuesta editable";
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
  $("mouthSize").addEventListener("input", (event) => {
    if (state.activeCharacter !== "meatball-king" && !["noodle-nest", "fork-twirl"].includes(state.activeVariant)) return;
    activeParams.mouthSize = Number(event.target.value);
    updateModel();
  });
  ["crownHeight", "capeLength", "browAngle", "fatAmount", "tucoAmount", "searAmount", "granularity"].forEach((key) => $(key).addEventListener("input", (event) => {
    if (state.activeCharacter !== "meatball-king") return;
    if (!Object.prototype.hasOwnProperty.call(activeParams, key)) return;
    activeParams[key] = Number(event.target.value);
    updateModel();
  }));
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
  const host = $("variantCards");
  host.innerHTML = "";
  const keys = activeVariantKeys();
  keys.forEach((key, index) => {
    const variant = VARIANTS[key];
    const card = document.createElement("button");
    card.type = "button";
    card.className = "variant-card" + (key === state.activeVariant ? " active" : "") + (index > 1 || state.activeCharacter === "meatball-king" ? " new-variant" : "");
    card.dataset.variant = key;
    card.innerHTML = '<span class="variant-letter">' + escapeHtml(variant.letter) + '</span><span><strong>' + escapeHtml(variant.name) + '</strong><small>' + escapeHtml(variant.description) + '</small></span><b>' + (key === state.activeVariant ? "ACTIVA" : "↗") + '</b>';
    card.addEventListener("click", () => selectVariant(key));
    host.appendChild(card);
  });
  $("compareBtn").hidden = keys.length < 2;
  $("compareBtn").innerHTML = '<span>◫</span> Comparar ' + (state.activeCharacter === "meatball-king" ? "Rey A / B / C / D" : "A / B / C / D / E / F");
}
function selectCharacter(characterId) {
  if (!CHARACTERS[characterId] || characterId === state.activeCharacter) return;
  state.drafts[state.activeVariant] = clone(activeParams);
  state.iterationNote = $("iterationNote").value ?? state.iterationNote ?? "";
  state.activeCharacter = characterId;
  state.activeVariant = CHARACTERS[characterId].defaultVariant;
  const list = state.history[state.activeVariant];
  const index = Math.min(state.activeIndex[state.activeVariant] || 0, list.length - 1);
  activeParams = clone(state.drafts[state.activeVariant] || list[index].params);
  state.iterationNote = list[index].notes || "";
  $("iterationNote").value = state.iterationNote;
  document.querySelectorAll(".review-check").forEach((checkbox, i) => checkbox.checked = !!(state.checklists[state.activeVariant] || [])[i]);
  renderVariantCards();
  updateControlValues();
  drawModel();
  renderHistory();
  updateStageStatus();
  persist();
}
function selectVariant(key) {
  if (!VARIANTS[key] || variantCharacter(key) !== state.activeCharacter) return;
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
  $("historyCount").textContent = list.length + (list.length === 1 ? " versión" : " versiones") + " · " + CHARACTERS[state.activeCharacter].name + " / " + VARIANTS[state.activeVariant].name;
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
  const confirmed = window.confirm("¿Aprobar esta versión como identidad maestra de " + CHARACTERS[state.activeCharacter].name + "? Esta decisión puede revertirse creando una nueva revisión, pero la versión aprobada se conservará en el historial.");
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
  activeVariantKeys().forEach((key) => {
    const variant = VARIANTS[key];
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
    miniScene.environment = scene.environment;
    miniScene.environmentIntensity = scene.environmentIntensity || 1.15;
    miniScene.add(new THREE.HemisphereLight("#dce8ff", "#735d40", 2.0));
    const keyLight = new THREE.DirectionalLight("#fff0d1", 2.8);
    keyLight.position.set(-3, 5, 4); miniScene.add(keyLight);
    const fillLight = new THREE.DirectionalLight("#8eb1e3", 1.1);
    fillLight.position.set(4, 2, -4); miniScene.add(fillLight);
    const miniFloor = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), new THREE.MeshStandardMaterial({ color: "#28384e", roughness: 1 }));
    miniFloor.rotation.x = -Math.PI / 2; miniFloor.position.y = -0.02; miniScene.add(miniFloor);
    const miniModel = state.activeCharacter === "meatball-king"
      ? (key === "king-caldero-b"
        ? buildMeatballKingCaldero(params, "color")
        : key === "king-smile-d"
          ? buildMeatballKingSmile(params, "color")
          : key === "king-costra-c"
            ? buildMeatballKingCostra(params, "color")
            : buildMeatballKing(params, "color"))
      : buildSpaghetti(params, key, "color");
    miniModel.rotation.y = -0.18;
    miniScene.add(miniModel);
    const miniCamera = new THREE.PerspectiveCamera(34, canvas.clientWidth / canvas.clientHeight, 0.1, 30);
    if (state.activeCharacter === "meatball-king") {
      miniCamera.position.set(1.95, 2.38, 7.10);
      miniCamera.lookAt(0, 1.30, 0);
    } else {
      miniCamera.position.set(2.8, 1.9, 5.6);
      miniCamera.lookAt(0, 0.95, 0);
    }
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
    const characterSlug = state.activeCharacter === "meatball-king" ? "rey-albondiga" : "spaghetti";
    const filename = "dentopia-" + characterSlug + "-" + cleanName(state.activeVariant) + "-v" + String(entry.version).padStart(3, "0") + ".glb";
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
    const characterSlug = state.activeCharacter === "meatball-king" ? "rey-albondiga" : "spaghetti";
    downloadBlob(blob, "dentopia-" + characterSlug + "-" + cleanName(state.activeVariant) + "-v" + String(entry.version).padStart(3, "0") + ".png");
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
      if (!CHARACTERS[state.activeCharacter]) state.activeCharacter = "spaghetti";
      if (!VARIANTS[state.activeVariant] || variantCharacter(state.activeVariant) !== state.activeCharacter) state.activeVariant = CHARACTERS[state.activeCharacter].defaultVariant;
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
  $("selectSpaghettiBtn").addEventListener("click", () => selectCharacter("spaghetti"));
  $("selectKingBtn").addEventListener("click", () => selectCharacter("meatball-king"));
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