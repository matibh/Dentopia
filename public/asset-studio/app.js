/* DENTOPIA Asset Studio — local-first MVP 0.1 */
(() => {
  "use strict";

  const DB_NAME = "dentopia-asset-studio";
  const DB_VERSION = 2;
  const STORES = ["assets", "palettes", "maps", "characters"];
  const STATUS = {
    brief: "Brief",
    concept: "Concept",
    revision: "En revisión",
    approved: "Aprobado",
    archived: "Archivado"
  };
  const CATEGORIES = [
    ["creature", "Criatura jugable"],
    ["enemy", "Enemigo / jefe"],
    ["npc", "NPC"],
    ["tile", "Tile / terreno"],
    ["building", "Edificio / prefab"],
    ["prop", "Objeto / prop"],
    ["effect", "Efecto visual"],
    ["symbol", "Símbolo de combate"],
    ["ui", "Interfaz / UI"],
    ["background", "Fondo / escenario"],
    ["sprite", "Sprite / frame"]
  ];
  const REGIONS = [
    ["global", "Global / sin región"],
    ["wheatlands", "Tierras de Trigo"],
    ["pasta-villages", "Aldeas de Pasta"],
    ["cheese-caves", "Cuevas de Queso"],
    ["sauce-volcanoes", "Volcanes de Salsa"],
    ["herb-forests", "Bosques de Hierbas"],
    ["cauldron-city", "Ciudad del Caldero"]
  ];
  const $ = (selector, root) => (root || document).querySelector(selector);
  const $$ = (selector, root) => Array.from((root || document).querySelectorAll(selector));
  const esc = value => String(value == null ? "" : value).replace(/[&<>"']/g, char => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[char]));
  const uid = () => (crypto.randomUUID ? crypto.randomUUID() : "id-" + Date.now() + "-" + Math.random().toString(36).slice(2));
  const slug = value => String(value || "asset").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,56) || "asset";
  const now = () => new Date().toISOString();
  const fmtDate = value => value ? new Date(value).toLocaleDateString("es-AR",{day:"2-digit",month:"short",year:"numeric"}) : "—";
  const categoryName = key => (CATEGORIES.find(x=>x[0]===key)||[key,key])[1];
  const regionName = key => (REGIONS.find(x=>x[0]===key)||[key,key])[1];
  let db = null;
  let assets = [];
  let palettes = [];
  let maps = [];
  let characters = [];
  let selectedCharacterId = null;
  let pendingCharacterUpload = null;
  let activeView = "home";
  let selectedAssetId = null;
  let libraryQuery = "";
  let libraryStatus = "all";
  let libraryCategory = "all";
  let activePaletteId = "wheatlands-v01";
  let currentPrompt = "";
  let lastGeneratedAssetId = null;
  let freeGeneratorBusy = false;
  let objectUrls = [];
  let editorDoc = null;
  let editorTool = "pencil";
  let editorColor = "#352A28";
  let editorGrid = true;
  let editorAssetId = null;
  let editorUndo = [];
  let editorRedo = [];
  let editorDrawing = false;
  let editorStart = null;
  let editorBase = null;
  let mapState = null;
  let mapBrush = "grass";
  let mapName = "Mapa sin título";
  let spriteFrameIds = [];
  let spriteTimer = null;
  let spriteFrameIndex = 0;
  let reviewChecks = {};
  let activeReviewId = null;

  const seedPalettes = [
    {
      id:"dentopia-core-v01", name:"Dentopia Core", region:"global", version:1,
      colors:[
        {name:"Ink Outline",hex:"#352A28"},{name:"Cocoa Shadow",hex:"#58423A"},
        {name:"Toasted Brown",hex:"#76513A"},{name:"Warm Cream",hex:"#FFF0D1"},
        {name:"Parchment",hex:"#E8D9B8"},{name:"Gold Accent",hex:"#D99B3D"},
        {name:"Soft Sky",hex:"#9BCBD8"},{name:"Fresh Green",hex:"#9FC365"}
      ]
    },
    {
      id:"wheatlands-v01", name:"Tierras de Trigo", region:"wheatlands", version:1,
      colors:[
        {name:"Ink Outline",hex:"#352A28"},{name:"Cocoa Shadow",hex:"#58423A"},
        {name:"Warm Cream",hex:"#FFF0D1"},{name:"Sky Base",hex:"#9BCBD8"},
        {name:"Sky Light",hex:"#C8E3DF"},{name:"Distant Green",hex:"#8DAE83"},
        {name:"Grass Deep",hex:"#3F603B"},{name:"Grass Shadow",hex:"#557A42"},
        {name:"Grass Base",hex:"#759D4F"},{name:"Grass Light",hex:"#9FC365"},
        {name:"Grass Highlight",hex:"#C2D77C"},{name:"Wheat Shadow",hex:"#98672F"},
        {name:"Wheat Toast",hex:"#B98237"},{name:"Wheat Base",hex:"#D6A64E"},
        {name:"Harvest Light",hex:"#F0C96D"},{name:"Straw Highlight",hex:"#FFE29A"},
        {name:"Earth Deep",hex:"#744B35"},{name:"Earth Shadow",hex:"#91603F"},
        {name:"Earth Base",hex:"#B47A4D"},{name:"Earth Light",hex:"#D39A65"},
        {name:"Dust",hex:"#E4BD87"},{name:"Wood Deep",hex:"#51362C"},
        {name:"Wood Shadow",hex:"#704833"},{name:"Wood Base",hex:"#95613D"},
        {name:"Wood Light",hex:"#BB8755"},{name:"Wood Highlight",hex:"#D9AB70"},
        {name:"Stone Shadow",hex:"#58645F"},{name:"Stone Base",hex:"#788579"},
        {name:"Stone Light",hex:"#A9AE98"},{name:"Metal Base",hex:"#71818A"},
        {name:"Flour Base",hex:"#E4D7B9"},{name:"Flour Light",hex:"#FFF0D4"}
      ]
    }
  ];

  const seedAssets = [
    ["spaghetti-neutral","Spaghetti · Neutral","creature","global","Brief","Protagonista; cuerpo formado por fideos unidos; silueta flexible y expresiva."],
    ["spaghetti-attack","Spaghetti · Ataque","creature","global","Brief","Pose única de ataque para reutilizar con movimiento programado."],
    ["tomato-soldier-neutral","Soldado Tomate · Neutral","enemy","global","Brief","Enemigo tutorial; tomate soldado con silueta clara y equipo sencillo."],
    ["tomato-soldier-attack","Soldado Tomate · Ataque","enemy","global","Brief","Pose de ataque del Soldado Tomate; mantener consistencia con la hoja maestra."],
    ["cheese-slug-neutral","Babosa de Queso · Neutral","enemy","wheatlands","Brief","Criatura defensiva de queso; cuerpo blando, ancho y reconocible."],
    ["bruno-trigal-neutral","Bruno Trigal · Neutral","npc","wheatlands","Brief","Molinero paciente; ropa de trabajo, herramienta y contraste respecto del trigo."],
    ["wheatlands-grass-base","Pasto base","tile","wheatlands","Brief","Tile de pasto base para las cuatro pantallas de la región."],
    ["wheatlands-dirt-path","Camino de tierra","tile","wheatlands","Brief","Pieza modular de sendero de tierra y sus bordes."],
    ["wheatlands-wheat-cluster","Grupo de trigo","tile","wheatlands","Brief","Agrupación de trigo dorado con silueta y bordes reutilizables."],
    ["wheatlands-mill-main","Molino Alto · Fachada","building","wheatlands","Brief","Prefab principal del molino; aspas como pieza independiente."],
    ["wheatlands-barn-main","Granero del Viento · Fachada","building","wheatlands","Brief","Prefab exterior del granero y cobertizo abierto."],
    ["symbol-sword","Símbolo · Espada","symbol","global","Brief","Icono de alto contraste y lectura clara en tamaño pequeño."]
  ];

  function openDatabase() {
    return new Promise((resolve,reject) => {
      if (!("indexedDB" in window)) return reject(new Error("Este navegador no ofrece IndexedDB."));
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const database = request.result;
        if (!database.objectStoreNames.contains("assets")) database.createObjectStore("assets",{keyPath:"id"});
        if (!database.objectStoreNames.contains("palettes")) database.createObjectStore("palettes",{keyPath:"id"});
        if (!database.objectStoreNames.contains("maps")) database.createObjectStore("maps",{keyPath:"id"});
        if (!database.objectStoreNames.contains("characters")) database.createObjectStore("characters",{keyPath:"id"});
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error("No se pudo abrir el almacenamiento local."));
    });
  }
  function storeRequest(store, method, value) {
    return new Promise((resolve,reject) => {
      const tx = db.transaction(store, "readwrite");
      const os = tx.objectStore(store);
      const req = method === "getAll" ? os.getAll() : method === "get" ? os.get(value) : method === "delete" ? os.delete(value) : os.put(value);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }
  async function refreshData() {
    [assets,palettes,maps,characters] = await Promise.all([
      storeRequest("assets","getAll"), storeRequest("palettes","getAll"), storeRequest("maps","getAll"), storeRequest("characters","getAll")
    ]);
    assets.sort((a,b)=>(b.updatedAt||b.createdAt||"").localeCompare(a.updatedAt||a.createdAt||""));
    if (!palettes.some(p=>p.id===activePaletteId)) activePaletteId = palettes[0] ? palettes[0].id : "wheatlands-v01";
    updateNavCounters();
  }
  async function seedDatabase() {
    const existingPalettes = await storeRequest("palettes","getAll");
    if (!existingPalettes.length) for (const palette of seedPalettes) await storeRequest("palettes","put",palette);
    const existingAssets = await storeRequest("assets","getAll");
    if (!existingAssets.length) {
      for (const row of seedAssets) {
        const asset = {
          id:row[0], title:row[1], category:row[2], region:row[3], status:"brief",
          description:row[5], prompt:"", paletteId:row[3]==="wheatlands"?"wheatlands-v01":"dentopia-core-v01",
          tags:[], dimensions:null, image:null, source:{kind:"brief",tool:"",license:"Pendiente de registrar",prompt:""},
          checklist:{silhouette:false,palette:false,scale:false,transparency:false,source:false},
          createdAt:now(),updatedAt:now(),version:1
        };
        await storeRequest("assets","put",asset);
      }
    }
  }

  function imgUrl(blob) {
    if (!blob) return "";
    const url = URL.createObjectURL(blob);
    objectUrls.push(url);
    return url;
  }
  function clearObjectUrls() {
    objectUrls.forEach(url=>URL.revokeObjectURL(url));
    objectUrls = [];
  }
  function toast(message, error) {
    const region = $("#toast-region");
    const node = document.createElement("div");
    node.className = "toast" + (error ? " error" : "");
    node.textContent = message;
    region.appendChild(node);
    setTimeout(()=>node.remove(),3300);
  }
  function updateNavCounters() {
    const count = $("#nav-asset-count");
    const review = $("#nav-review-count");
    const characterCount = $("#nav-character-count");
    if (count) count.textContent = String(assets.length);
    if (review) review.textContent = String(assets.filter(a=>["concept","revision"].includes(a.status)).length);
    if (characterCount) characterCount.textContent = String(characters.length);
  }
  function statusPill(status) {
    return '<span class="asset-status '+esc(status)+'">'+esc(STATUS[status]||status)+'</span>';
  }
  function pageHeading(eyebrow,title,description,actions) {
    return '<div class="page-heading"><div><div class="eyebrow">'+eyebrow+'</div><h1>'+title+'</h1><p>'+description+'</p></div><div class="heading-actions">'+(actions||"")+'</div></div>';
  }
  function btn(action,label,kind,extra) {
    return '<button class="btn '+(kind||"")+'" data-action="'+action+'" '+(extra||"")+'>'+label+'</button>';
  }
  function thumb(asset) {
    if (asset.image) return '<img src="'+imgUrl(asset.image)+'" alt="">';
    const initials = esc((asset.title||asset.id).split(/[\s·-]+/).slice(0,2).map(s=>s[0]||"").join("").toUpperCase());
    return '<div class="asset-placeholder">'+initials+'</div>';
  }
  function assetCard(asset) {
    return '<article class="asset-card" data-action="select-asset" data-id="'+esc(asset.id)+'"><div class="asset-thumb">'+thumb(asset)+statusPill(asset.status)+'</div><div class="asset-card-copy"><strong>'+esc(asset.title)+'</strong><small>'+esc(categoryName(asset.category))+' · '+esc(regionName(asset.region))+'</small></div></article>';
  }
  function emptyState(title,description,action,label) {
    return '<div class="empty-state"><div class="empty-icon">✦</div><h3>'+title+'</h3><p>'+description+'</p>'+(action?btn(action,label||"Crear asset","primary"):"")+'</div>';
  }
  function renderHome() {
    const approved=assets.filter(a=>a.status==="approved").length;
    const pending=assets.filter(a=>["concept","revision"].includes(a.status)).length;
    const briefs=assets.filter(a=>a.status==="brief").length;
    const recent=assets.slice(0,4);
    return pageHeading("WORKSPACE / DENTOPIA","Tu taller de producción visual","Un solo lugar para crear, corregir, revisar y exportar todos los recursos del juego.",btn("go-create","+ Nuevo asset","primary"))+
    '<div class="kpi-grid">'+
      '<div class="kpi"><div class="kpi-top">Assets registrados <span class="kpi-icon">▦</span></div><div class="kpi-value">'+assets.length+'</div><div class="kpi-foot">Biblioteca de producción</div></div>'+
      '<div class="kpi"><div class="kpi-top">Briefs pendientes <span class="kpi-icon">✦</span></div><div class="kpi-value">'+briefs+'</div><div class="kpi-foot">Por producir o importar</div></div>'+
      '<div class="kpi"><div class="kpi-top">En revisión <span class="kpi-icon">◷</span></div><div class="kpi-value">'+pending+'</div><div class="kpi-foot">Conceptos y correcciones</div></div>'+
      '<div class="kpi"><div class="kpi-top">Aprobados <span class="kpi-icon">✓</span></div><div class="kpi-value">'+approved+'</div><div class="kpi-foot">Listos para exportar</div></div>'+
    '</div>'+
    '<div class="dashboard-grid"><section class="panel"><div class="panel-head"><div><h3>Producción reciente</h3><p>Últimos assets modificados en este workspace</p></div>'+btn("go-library","Ver biblioteca","small ghost")+'</div><div class="panel-body">'+(recent.length?'<div class="asset-grid">'+recent.map(assetCard).join("")+'</div>':emptyState("Todavía no hay assets","Creá tu primer brief o importá un PNG.","go-create","Crear asset"))+'</div></section>'+
    '<section class="panel"><div class="panel-head"><div><h3>Quick start</h3><p>Flujo recomendado de producción</p></div></div><div class="panel-body"><div class="quick-list">'+
      '<div class="quick-item"><div class="quick-icon">✦</div><div><strong>Crear un brief</strong><small>Definí la silueta, función y paleta</small></div><a href="#" data-action="go-create">Abrir →</a></div>'+
      '<div class="quick-item"><div class="quick-icon">▧</div><div><strong>Editar píxeles</strong><small>Dibujá o corregí en el lienzo</small></div><a href="#" data-action="go-editor">Abrir →</a></div>'+
      '<div class="quick-item"><div class="quick-icon">◒</div><div><strong>Elegir paleta</strong><small>Usá los colores regionales</small></div><a href="#" data-action="go-palettes">Abrir →</a></div>'+
      '<div class="quick-item"><div class="quick-icon">⇧</div><div><strong>Exportar producción</strong><small>PNG, JSON, paletas y licencias</small></div><a href="#" data-action="go-export">Abrir →</a></div>'+
    '</div></div></section></div>'+
    '<div class="notice" style="margin-top:16px"><strong>Local-first.</strong> Tus proyectos y archivos se guardan en este navegador mediante IndexedDB. Exportá un backup JSON regularmente para conservar una copia transferible. El Studio no envía tus assets a ningún servidor.</div>';
  }
  function renderLibrary() {
    const query = libraryQuery;
    const filterStatus = libraryStatus;
    const filterCategory = libraryCategory;
    const filtered=assets.filter(a=>{
      const matches=(a.title+" "+a.id+" "+(a.description||"")).toLowerCase().includes(query.toLowerCase());
      return matches&&(filterStatus==="all"||a.status===filterStatus)&&(filterCategory==="all"||a.category===filterCategory);
    });
    const selected=assets.find(a=>a.id===selectedAssetId);
    const cards=filtered.length?'<div class="asset-grid">'+filtered.map(assetCard).join("")+'</div>':emptyState("No hay coincidencias","Probá otro filtro o creá un nuevo asset.","go-create","Crear asset");
    let inspector="";
    if(selected){
      inspector='<section class="panel" style="margin-top:16px"><div class="panel-head"><div><h3>Asset Inspector</h3><p>'+esc(selected.id)+'</p></div><button class="icon-button" data-action="clear-selection">×</button></div><div class="panel-body"><div class="split-grid"><div>'+(selected.image?'<div class="asset-thumb" style="height:220px;border-radius:10px;margin-bottom:12px">'+thumb(selected)+'</div>':'<div class="asset-thumb" style="height:150px;border-radius:10px;margin-bottom:12px">'+thumb(selected)+'</div>')+
      '<div class="small-text">Creado '+fmtDate(selected.createdAt)+' · Actualizado '+fmtDate(selected.updatedAt)+'</div></div><div class="form-grid">'+
      '<div class="form-group full"><label class="field-label">Nombre</label><input class="field" id="inspector-title" value="'+esc(selected.title)+'"></div>'+
      '<div class="form-group"><label class="field-label">Categoría</label><select class="select" id="inspector-category">'+CATEGORIES.map(c=>'<option value="'+c[0]+'" '+(selected.category===c[0]?"selected":"")+'>'+c[1]+'</option>').join("")+'</select></div>'+
      '<div class="form-group"><label class="field-label">Estado</label><select class="select" id="inspector-status">'+Object.keys(STATUS).map(k=>'<option value="'+k+'" '+(selected.status===k?"selected":"")+'>'+STATUS[k]+'</option>').join("")+'</select></div>'+
      '<div class="form-group full"><label class="field-label">Descripción / notas</label><textarea class="textarea" id="inspector-description">'+esc(selected.description||"")+'</textarea></div>'+
      '<div class="form-group full"><label class="field-label">Licencia / procedencia</label><input class="field" id="inspector-license" value="'+esc(selected.source&&selected.source.license||"Pendiente de registrar")+'"></div>'+
      '<div class="form-group full"><div class="heading-actions">'+btn("save-inspector","Guardar cambios","primary small")+btn("open-editor","Abrir en Pixel Editor","small","data-id=\""+esc(selected.id)+"\"")+btn("import-asset-image","Importar PNG","small","data-id=\""+esc(selected.id)+"\"")+btn("archive-asset","Archivar","small danger","data-id=\""+esc(selected.id)+"\"")+'</div></div></div></div></div></section>';
    }
    return pageHeading("LIBRARY / ASSETS","Asset Library","Biblioteca central de criaturas, enemigos, NPCs, escenarios, tiles, props, efectos y UI.",btn("import-new-image","Importar PNG","small")+btn("go-create","+ Crear brief","primary small"))+
      '<div class="toolbar"><input class="field" id="library-search" placeholder="Buscar por nombre, ID o descripción..." value="'+esc(query)+'"><select class="select" id="library-status"><option value="all">Todos los estados</option>'+Object.keys(STATUS).map(k=>'<option value="'+k+'" '+(filterStatus===k?"selected":"")+'>'+STATUS[k]+'</option>').join("")+'</select><select class="select" id="library-category"><option value="all">Todas las categorías</option>'+CATEGORIES.map(c=>'<option value="'+c[0]+'" '+(filterCategory===c[0]?"selected":"")+'>'+c[1]+'</option>').join("")+'</select><span class="small-text">'+filtered.length+' resultado(s)</span></div>'+cards+inspector;
  }

  function defaultPrompt(category,values) {
    const base = "Create a polished modern pixel-art game asset for DENTOPIA, a colorful indie creature-collection RPG. Consistent deliberate pixel clusters, crisp pixel edges, limited harmonious palette, clear readable silhouette, warm controlled lighting from upper left, subtle 3/4 top-down RPG perspective when applicable. No blur, no antialiasing, no photorealism, no vector look, no UI text, no watermark. Keep the design production-ready and consistent with the supplied reference sheet.";
    const rules = {
      creature:"Character sprite, full body, front three-quarter view, centered, neutral idle pose, transparent background, distinctive silhouette and readable facial expression. Preserve anatomy and approved character identity.",
      enemy:"Enemy creature sprite, full body, front three-quarter view, centered, transparent background, strong readable shape and clear material identity.",
      npc:"Friendly RPG NPC sprite, full body, front three-quarter view, neutral standing pose, transparent background. Props and clothing support the role without obscuring the species.",
      tile:"Seamless pixel-art environment tile, top-down 3/4 RPG perspective, orthogonal edges aligned for modular map use, no cast shadow outside tile, no perspective inconsistency.",
      building:"Modular pixel-art RPG building prefab, top-down 3/4 perspective, clear roof and facade planes, consistent upper-left lighting, separate readable base footprint.",
      prop:"Isolated pixel-art game prop, top-down 3/4 perspective, centered with transparent background, clear material, clean silhouette and a small readable contact shadow.",
      effect:"Small reusable pixel-art visual effect, crisp shapes and controlled glow, transparent background, designed to layer over a character without hiding it.",
      symbol:"Compact high-contrast pixel-art game icon, instantly readable at small size, transparent background, simple distinct silhouette.",
      ui:"Pixel-art RPG interface element, clean hierarchy, strong readability, restrained ornament, transparent background.",
      background:"Pixel-art RPG environment background, layered depth, restrained detail, clear playable foreground and consistent upper-left lighting.",
      sprite:"Pixel-art animation frame, identical proportions and palette to the approved master reference, transparent background, clean aligned silhouette."
    };
    const region = values.region==="wheatlands" ? "Region guide: Wheatlands; golden wheat, leafy green grass, warm dirt paths, honey-brown timber, soft blue sky. Palette candidates #759D4F, #D6A64E, #B47A4D, #95613D, #9BCBD8, outline #352A28. " : "";
    return base+" "+(rules[category]||rules.prop)+" "+region+
      "Asset name: "+(values.title||"Untitled")+". "+
      "Description: "+(values.description||"Follow the asset brief exactly.")+". "+
      "Palette: "+(values.paletteName||"Dentopia Core")+". "+
      "Constraints: "+(values.constraints||"Keep details minimal and the visual identity consistent.")+".";
  }
  function renderCreate() {
    const selectedPalette=palettes.find(p=>p.id===activePaletteId)||palettes[0];
    const generatedAsset=lastGeneratedAssetId?assets.find(a=>a.id===lastGeneratedAssetId):null;
    const generatedPreview=generatedAsset&&generatedAsset.image
      ? '<div class="generator-preview"><img src="'+imgUrl(generatedAsset.image)+'" alt="Concepto generado"><div class="generator-preview-copy"><strong>'+esc(generatedAsset.title)+'</strong><small>'+esc(generatedAsset.dimensions?generatedAsset.dimensions.width+" × "+generatedAsset.dimensions.height+" px":"Imagen importada")+' · Concepto no aprobado</small><div class="heading-actions">'+btn("open-editor","Abrir en Pixel Editor","small","data-id=\""+esc(generatedAsset.id)+"\"")+btn("view-generated-asset","Ver en biblioteca","small ghost","data-id=\""+esc(generatedAsset.id)+"\"")+'</div></div></div>'
      : "";
    return pageHeading("CREATE / BRIEF BUILDER","Crear un asset","Definí qué necesita el juego. El Studio arma la ficha, prepara el prompt y puede generar un primer concepto visual.", "")+
      '<div class="split-grid"><section class="panel"><div class="panel-head"><div><h3>Asset brief</h3><p>Una ficha clara antes de producir el arte</p></div><span class="pill">STEP 01</span></div><div class="panel-body"><form id="asset-form"><div class="form-grid">'+
      '<div class="form-group full"><label class="field-label">Nombre del asset *</label><input class="field" id="brief-title" required placeholder="Ej. Bruno Trigal · Neutral"></div>'+
      '<div class="form-group"><label class="field-label">Categoría</label><select class="select" id="brief-category">'+CATEGORIES.map(c=>'<option value="'+c[0]+'">'+c[1]+'</option>').join("")+'</select></div>'+
      '<div class="form-group"><label class="field-label">Región</label><select class="select" id="brief-region">'+REGIONS.map(r=>'<option value="'+r[0]+'">'+r[1]+'</option>').join("")+'</select></div>'+
      '<div class="form-group"><label class="field-label">Paleta</label><select class="select" id="brief-palette">'+palettes.map(p=>'<option value="'+esc(p.id)+'" '+(selectedPalette&&p.id===selectedPalette.id?"selected":"")+'>'+esc(p.name)+'</option>').join("")+'</select></div>'+
      '<div class="form-group"><label class="field-label">Pose / variante</label><input class="field" id="brief-pose" placeholder="Neutral, ataque, abierto..."></div>'+
      '<div class="form-group full"><label class="field-label">Descripción y función *</label><textarea class="textarea" id="brief-description" required placeholder="Qué es, para qué se usa y qué debe comunicar visualmente..."></textarea></div>'+
      '<div class="form-group full"><label class="field-label">Restricciones / elementos que no deben cambiar</label><textarea class="textarea" id="brief-constraints" placeholder="Silueta, accesorios, proporciones, orientación, elementos prohibidos..."></textarea></div>'+
      '<div class="form-group full"><div class="heading-actions"><button type="button" class="btn" id="refresh-prompt">Actualizar prompt</button><button type="submit" class="btn primary">Guardar brief en biblioteca</button></div></div></div></form></div></section>'+
      '<section class="panel"><div class="panel-head"><div><h3>Prompt & Image Generator</h3><p>Preparación y generación asistida</p></div><span class="pill blue">STEP 02</span></div><div class="panel-body"><div class="prompt-box" id="prompt-preview">Completá el brief para generar un prompt con las reglas visuales de DENTOPIA.</div><div class="heading-actions" style="margin-top:12px">'+btn("copy-prompt","Copiar prompt","small")+btn("download-prompt","Descargar .txt","small")+'</div>'+
      '<div class="generator-box"><div class="generator-title"><div><strong>Free Image Generator</strong><small>Pollinations · Free API Classic · Modelo Sana</small></div><span class="pill orange">EXPERIMENTAL</span></div>'+
      '<div class="generator-controls"><div class="form-group"><label class="field-label">Formato de salida</label><select class="select" id="free-generator-format"><option value="768x768">Cuadrado · 768 × 768</option><option value="768x512">Horizontal · 768 × 512</option><option value="512x768">Vertical · 512 × 768</option></select></div><button class="btn primary" id="generate-free-concept" data-action="generate-free-concept">✦ Generar concepto gratis</button></div>'+
      '<div id="generator-status" class="generator-status">Sin clave ni registro. Límite del servicio: una imagen nueva cada 45 segundos por IP.</div>'+
      '<div class="notice generator-notice">Al generar, el brief y el prompt se envían a Pollinations. La ruta Classic sin clave aparece en su Quick Start, pero el estado de ese hostname es contradictorio y puede haber sido retirado. La generación puede fallar; el flujo manual siempre queda disponible. Cualquier resultado se guarda como <strong>Concept</strong>, con marca de agua posible, y no se aprueba automáticamente. Revisá la licencia del modelo antes de uso comercial.</div>'+
      '<div id="free-generator-result">'+generatedPreview+'</div></div>'+
      '<div class="notice" style="margin-top:14px">La generación es opcional. El Studio sigue funcionando sin conexión y permite crear o corregir assets manualmente e importar imágenes externas.</div></div></section></div>';
  }

  function snapshotEditor() {
    if (!editorDoc) return;
    editorUndo.push({
      width:editorDoc.width,
      height:editorDoc.height,
      imageData:editorDoc.getContext("2d").getImageData(0,0,editorDoc.width,editorDoc.height)
    });
    if(editorUndo.length>40) editorUndo.shift();
    editorRedo=[];
  }
  function drawEditorToCanvas() {
    const view=$("#pixel-canvas");
    if(!view||!editorDoc)return;
    view.width=editorDoc.width;view.height=editorDoc.height;
    const ctx=view.getContext("2d");ctx.clearRect(0,0,view.width,view.height);ctx.drawImage(editorDoc,0,0);
    view.style.setProperty("--pixel-w",String(view.width));view.style.setProperty("--pixel-h",String(view.height));
    const displayScale=Math.max(1,Math.floor(Math.min(560/editorDoc.width,560/editorDoc.height,12)));
    view.style.width=(editorDoc.width*displayScale)+"px";view.style.height=(editorDoc.height*displayScale)+"px";view.style.setProperty("--pixel-size",displayScale+"px");
    view.parentElement.classList.toggle("grid-on",editorGrid);
    $("#canvas-dimensions").textContent=editorDoc.width+" × "+editorDoc.height+" px";
  }
  function newEditorDocument(w,h) {
    editorDoc=document.createElement("canvas");editorDoc.width=w;editorDoc.height=h;
    editorDoc.getContext("2d").clearRect(0,0,w,h);
    editorUndo=[];editorRedo=[];editorAssetId=null;
  }
  function resizeEditor(w,h) {
    if(!editorDoc)return;
    const fresh=document.createElement("canvas");fresh.width=w;fresh.height=h;
    const ctx=fresh.getContext("2d");ctx.imageSmoothingEnabled=false;ctx.drawImage(editorDoc,0,0,w,h);
    editorDoc=fresh;drawEditorToCanvas();
  }
  function pixelateEditorCanvas() {
    if(!editorDoc)return;
    const width=Math.max(8,Math.min(512,Number($("#pixel-target-width").value)||32));
    const height=Math.max(8,Math.min(512,Number($("#pixel-target-height").value)||32));
    const paletteId=$("#pixel-target-palette").value;
    const palette=palettes.find(p=>p.id===paletteId)||palettes.find(p=>p.id===activePaletteId)||palettes[0];
    if(!palette||!palette.colors.length){
      toast("La paleta seleccionada no tiene colores.",true);
      return;
    }
    snapshotEditor();
    const fresh=document.createElement("canvas");
    fresh.width=width;fresh.height=height;
    const ctx=fresh.getContext("2d",{willReadFrequently:true});
    ctx.imageSmoothingEnabled=false;
    ctx.drawImage(editorDoc,0,0,width,height);
    const image=ctx.getImageData(0,0,width,height);
    const data=image.data;
    const colors=palette.colors
      .filter(color=>/^#[0-9a-fA-F]{6}$/.test(color.hex))
      .map(color=>({
        r:parseInt(color.hex.slice(1,3),16),
        g:parseInt(color.hex.slice(3,5),16),
        b:parseInt(color.hex.slice(5,7),16)
      }));
    if(!colors.length){
      editorUndo.pop();
      toast("La paleta no contiene colores HEX válidos.",true);
      return;
    }
    for(let i=0;i<data.length;i+=4){
      const alpha=data[i+3];
      if(alpha===0)continue;
      const r=data[i],g=data[i+1],b=data[i+2];
      let nearest=colors[0],best=Infinity;
      for(let j=0;j<colors.length;j++){
        const candidate=colors[j];
        const dr=r-candidate.r,dg=g-candidate.g,db=b-candidate.b;
        const distance=dr*dr+dg*dg+db*db;
        if(distance<best){best=distance;nearest=candidate;}
      }
      data[i]=nearest.r;data[i+1]=nearest.g;data[i+2]=nearest.b;
      data[i+3]=alpha;
    }
    ctx.putImageData(image,0,0);
    editorDoc=fresh;
    drawEditorToCanvas();
    toast("Pixel art procesado: "+width+" × "+height+" px · "+colors.length+" colores de "+palette.name+". Deshacé si querés recuperar el original.");
  }

  async function loadAssetIntoEditor(id) {
    const asset=assets.find(a=>a.id===id);
    if(!asset||!asset.image)return;
    const url=URL.createObjectURL(asset.image);
    const image=new Image();
    image.onload=()=>{
      newEditorDocument(image.naturalWidth,image.naturalHeight);
      editorDoc.getContext("2d").drawImage(image,0,0);
      editorAssetId=id;drawEditorToCanvas();URL.revokeObjectURL(url);
    };
    image.onerror=()=>URL.revokeObjectURL(url);
    image.src=url;
  }
  function renderEditor() {
    const suggestedWidth=editorDoc?Math.max(8,Math.min(512,Math.min(64,editorDoc.width))):32;
    const suggestedHeight=editorDoc?Math.max(8,Math.min(512,Math.min(64,editorDoc.height))):32;
    return pageHeading("CREATE / PIXEL EDITOR","Pixel Editor","Dibujá desde cero, corregí imágenes y convertí conceptos grandes en pixel art de menor resolución usando una paleta controlada.",'<span class="pill">Canvas 2D · Offline</span>')+
      '<div class="editor-layout"><section class="panel editor-tools"><div class="tool-group"><div class="tool-group-title">TOOLS</div><div class="tool-grid">'+
      ["pencil","eraser","fill","line","rect","picker"].map((tool,i)=>'<button class="tool-btn '+(editorTool===tool?"active":"")+'" data-action="editor-tool" data-tool="'+tool+'">'+["✎ Lápiz","⌫ Borrar","▨ Relleno","／ Línea","□ Rect","◉ Color"][i]+'</button>').join("")+
      '</div></div><div class="tool-group"><div class="tool-group-title">CANVAS</div><div class="heading-actions">'+btn("editor-new","Nuevo lienzo","small")+'<button class="btn small" id="editor-import">Importar PNG</button></div><div class="form-grid" style="margin-top:10px"><div><label class="field-label">Ancho</label><input class="field" id="canvas-width" type="number" min="8" max="1024" value="'+(editorDoc?editorDoc.width:32)+'"></div><div><label class="field-label">Alto</label><input class="field" id="canvas-height" type="number" min="8" max="1024" value="'+(editorDoc?editorDoc.height:32)+'"></div></div><button class="btn small" style="margin-top:8px;width:100%" data-action="resize-canvas">Redimensionar</button></div><div class="tool-group"><div class="tool-group-title">HISTORY</div><div class="heading-actions">'+btn("editor-undo","↶ Deshacer","small")+btn("editor-redo","↷ Rehacer","small")+'</div></div><div class="tool-group"><div class="tool-group-title">VIEW</div><label class="check-item"><input type="checkbox" id="editor-grid" '+(editorGrid?"checked":"")+'> Mostrar grilla</label></div></section>'+
      '<section class="panel editor-center"><div class="editor-toolbar"><div class="small-text" id="canvas-dimensions">32 × 32 px</div><div class="heading-actions"><button class="btn small" data-action="editor-export">Exportar PNG</button><button class="btn primary small" data-action="editor-save">Guardar en biblioteca</button></div></div><div class="editor-stage"><div class="pixel-canvas-wrap"><canvas id="pixel-canvas" class="pixel-canvas" width="32" height="32"></canvas></div></div></section>'+
      '<section class="panel editor-inspector"><div class="panel-head"><div><h3>Inspector</h3><p>Color, paleta y procesador pixel art</p></div></div><div class="panel-body">'+
      '<label class="field-label">Color activo</label><div style="display:flex;gap:8px;align-items:center;margin-bottom:16px"><input type="color" id="editor-color" value="'+editorColor+'" style="width:42px;height:38px;background:none;border:0"><input class="field" id="editor-color-hex" value="'+editorColor+'" maxlength="7"></div>'+
      '<div class="tool-group-title">PALETA RÁPIDA</div><div class="map-brushes">'+(palettes.find(p=>p.id===activePaletteId)||palettes[0]).colors.slice(0,12).map(color=>'<button class="swatch-button" data-action="set-editor-color" data-color="'+esc(color.hex)+'"><span class="color-swatch" style="width:16px;height:16px;background:'+esc(color.hex)+'"></span>'+esc(color.hex)+'</button>').join("")+'</div>'+
      '<div class="pixel-processor"><div class="tool-group-title">PIXEL ART PROCESSOR</div><p class="small-text">Reduce una imagen grande con vecino más cercano y limita los colores a una paleta DENTOPIA.</p><div class="form-grid"><div><label class="field-label">Ancho final</label><input class="field" id="pixel-target-width" type="number" min="8" max="512" value="'+suggestedWidth+'"></div><div><label class="field-label">Alto final</label><input class="field" id="pixel-target-height" type="number" min="8" max="512" value="'+suggestedHeight+'"></div><div class="form-group full"><label class="field-label">Paleta de color</label><select class="select" id="pixel-target-palette">'+palettes.map(p=>'<option value="'+esc(p.id)+'" '+(p.id===activePaletteId?"selected":"")+'>'+esc(p.name)+'</option>').join("")+'</select></div></div><button class="btn primary small" style="width:100%;margin-top:10px" data-action="pixelate-canvas">Convertir a pixel art</button><div class="helper">Operación destructiva sobre el lienzo actual. Podés deshacerla con ↶ Deshacer. Requiere revisión manual: el procesador no convierte automáticamente una ilustración en pixel art final.</div></div>'+
      '<div class="notice" style="margin-top:16px">Tip: revisá siempre el resultado a tamaño real. El canvas es configurable y no determina el tamaño definitivo de sprites o tiles del juego.</div></div></section></div>'+
      '<input type="file" id="editor-file" accept="image/png,image/jpeg,image/webp" hidden>';
  }

  function renderPalettes() {
    const palette=palettes.find(p=>p.id===activePaletteId)||palettes[0];
    return pageHeading("ART CONTROL / PALETTES","Palette Manager","Administrá paletas globales y regionales. Los colores se guardan localmente y pueden exportarse con el proyecto.",btn("new-palette","+ Nueva paleta","primary small"))+
      '<div class="split-grid"><section class="panel"><div class="panel-head"><div><h3>Paletas del proyecto</h3><p>Seleccioná la paleta que querés editar</p></div></div><div class="panel-body">'+palettes.map(p=>'<button class="quick-item" style="width:100%;text-align:left;background:transparent;border:0;cursor:pointer" data-action="select-palette" data-id="'+esc(p.id)+'"><div class="quick-icon">◒</div><div><strong>'+esc(p.name)+'</strong><small>'+esc(regionName(p.region))+' · '+p.colors.length+' colores</small></div>'+(p.id===activePaletteId?'<span class="pill">Activa</span>':'')+'</button>').join("")+'</div></section>'+
      '<section class="panel"><div class="panel-head"><div><h3>'+(palette?esc(palette.name):"Paleta")+'</h3><p>'+(palette?esc(regionName(palette.region)):"")+'</p></div>'+btn("add-palette-color","+ Color","small")+'</div><div class="panel-body">'+(palette?'<div class="form-group" style="margin-bottom:14px"><label class="field-label">Nombre de paleta</label><input class="field" id="palette-name" value="'+esc(palette.name)+'"></div><div class="form-group" style="margin-bottom:14px"><label class="field-label">Región</label><select class="select" id="palette-region">'+REGIONS.map(r=>'<option value="'+r[0]+'" '+(palette.region===r[0]?"selected":"")+'>'+r[1]+'</option>').join("")+'</select></div><div id="palette-colors">'+palette.colors.map((c,i)=>'<div class="color-row"><input type="color" data-palette-color="'+i+'" value="'+esc(c.hex)+'"><strong>'+esc(c.name)+'</strong><input class="field mono" data-palette-hex="'+i+'" value="'+esc(c.hex)+'"><button class="icon-button" data-action="remove-palette-color" data-index="'+i+'" title="Eliminar">×</button></div>').join("")+'</div><div class="heading-actions" style="margin-top:14px">'+btn("save-palette","Guardar paleta","primary small")+btn("export-palette","Exportar JSON","small")+'</div>':"No hay paleta seleccionada.")+'</div></section></div>';
  }

  const BRUSHES = [
    ["grass","Pasto","#759D4F",false],["darkGrass","Pasto sombra","#557A42",false],["path","Camino","#B47A4D",false],
    ["lightPath","Camino claro","#D39A65",false],["wheat","Trigo","#D6A64E",true],["tallWheat","Trigo alto","#B98237",true],
    ["fence","Cerco","#95613D",true],["water","Agua","#5D9BAE",true],["stone","Piedra","#788579",true],
    ["building","Edificio","#704833",true],["empty","Borrar","#242920",false]
  ];
  const MAP_COLORS = Object.fromEntries(BRUSHES.map(b=>[b[0],b[2]]));
  function drawMap() {
    const canvas=$("#map-canvas");if(!canvas||!mapState)return;
    const ctx=canvas.getContext("2d"),cell=24;
    canvas.width=24*cell;canvas.height=14*cell;
    ctx.clearRect(0,0,canvas.width,canvas.height);
    for(let y=0;y<14;y++)for(let x=0;x<24;x++){
      const type=mapState[y*24+x]||"grass";
      ctx.fillStyle=MAP_COLORS[type]||"#759D4F";ctx.fillRect(x*cell,y*cell,cell,cell);
      if(type==="wheat"||type==="tallWheat"){ctx.fillStyle="#F0C96D";ctx.fillRect(x*cell+7,y*cell+5,3,12);ctx.fillRect(x*cell+14,y*cell+9,3,9);}
      if(type==="fence"){ctx.fillStyle="#D9AB70";ctx.fillRect(x*cell+2,y*cell+8,20,5);ctx.fillRect(x*cell+5,y*cell+3,4,16);ctx.fillRect(x*cell+15,y*cell+3,4,16);}
      if(type==="water"){ctx.fillStyle="#9BCBD8";ctx.fillRect(x*cell+5,y*cell+8,12,2);}
      ctx.strokeStyle="#18201755";ctx.lineWidth=1;ctx.strokeRect(x*cell+.5,y*cell+.5,cell,cell);
    }
    $("#map-size-label").textContent="24 × 14 · 336 celdas";
  }
  function renderMaps() {
    if(!mapState)mapState=Array(24*14).fill("grass");
    return pageHeading("WORLD BUILD / TILESET & MAPS","Tileset & Maps","Armá un blockout top-down, pintá terrenos y marcá obstáculos. El mapa se guarda como datos y también puede exportarse a PNG.",'<span class="pill">Preset Tierras de Trigo · 24×14</span>')+
      '<div class="map-layout"><section class="panel"><div class="panel-head"><div><h3>Map Canvas</h3><p id="map-size-label">24 × 14 · 336 celdas</p></div><div class="heading-actions"><button class="btn small" data-action="clear-map">Limpiar</button><button class="btn small primary" data-action="save-map">Guardar mapa</button></div></div><div class="map-stage"><canvas id="map-canvas" class="map-canvas" width="576" height="336"></canvas></div></section><section class="panel"><div class="panel-head"><div><h3>Tile palette</h3><p>Elegí el pincel activo</p></div></div><div class="panel-body"><label class="field-label">Nombre del mapa</label><input class="field" id="map-name" value="'+esc(mapName)+'"><div class="tool-group-title" style="margin-top:18px">TILES</div><div class="map-brushes">'+BRUSHES.map(b=>'<button class="brush '+(mapBrush===b[0]?"active":"")+'" data-action="map-brush" data-brush="'+b[0]+'"><span style="background:'+b[2]+'"></span>'+b[1]+'</button>').join("")+'</div><div class="notice" style="margin-top:15px">El blockout usa colores planos. No equivale al tileset final ni fija el tamaño de píxel de los tiles.</div><div class="heading-actions" style="margin-top:14px">'+btn("export-map-png","Exportar PNG","small")+btn("export-map-json","Exportar JSON","small")+'</div><div style="margin-top:20px"><div class="tool-group-title">MAPAS GUARDADOS</div>'+(maps.length?maps.map(m=>'<div class="quick-item"><div class="quick-icon">▩</div><div><strong>'+esc(m.name)+'</strong><small>'+fmtDate(m.updatedAt)+'</small></div><a href="#" data-action="load-map" data-id="'+esc(m.id)+'">Abrir</a></div>').join(""):'<div class="small-text">Todavía no hay mapas guardados.</div>')+'</div></div></section></div>';
  }

  function renderSprites() {
    const available=assets.filter(a=>a.image);
    return pageHeading("ANIMATION / SPRITE LAB","Sprite Lab","Armá tiras de animación cortas con imágenes aprobadas o conceptos importados. La vista previa y el spritesheet se generan localmente.",'<span class="pill">Frame-based · Local</span>')+
      '<div class="split-grid"><section class="panel"><div class="panel-head"><div><h3>Frames del proyecto</h3><p>Agregá imágenes desde la biblioteca</p></div></div><div class="panel-body">'+(available.length?'<div class="asset-grid" style="grid-template-columns:repeat(3,minmax(0,1fr))">'+available.map(a=>'<article class="asset-card" data-action="add-sprite-frame" data-id="'+esc(a.id)+'"><div class="asset-thumb" style="height:92px">'+thumb(a)+'</div><div class="asset-card-copy"><strong>'+esc(a.title)+'</strong><small>'+esc(categoryName(a.category))+'</small></div></article>').join("")+'</div>':emptyState("No hay imágenes importadas","Importá PNGs en la biblioteca para agregarlos como frames.","import-new-image","Importar PNG"))+'</div></section>'+
      '<section class="panel"><div class="panel-head"><div><h3>Animation Preview</h3><p>Secuencia y exportación horizontal</p></div></div><div class="panel-body"><div class="sprite-preview"><canvas id="sprite-preview-canvas" width="192" height="160"></canvas></div><div class="frame-strip" id="sprite-frames">'+(spriteFrameIds.length?spriteFrameIds.map((id,i)=>{const a=assets.find(x=>x.id===id);return a?'<div class="frame-card"><img src="'+imgUrl(a.image)+'"><small>'+(i+1)+'. '+esc(a.title)+'</small><button class="icon-button" style="margin-top:5px" data-action="remove-sprite-frame" data-index="'+i+'">×</button></div>':""}).join(""):'<div class="small-text">Agregá frames desde la biblioteca para comenzar.</div>')+'</div><div class="form-grid"><div><label class="field-label">Duración por frame (ms)</label><input class="field" id="sprite-duration" type="number" min="60" max="3000" value="220"></div><div><label class="field-label">Escala de preview</label><select class="select" id="sprite-scale"><option value="1">1×</option><option value="2" selected>2×</option><option value="3">3×</option><option value="4">4×</option></select></div></div><div class="heading-actions" style="margin-top:13px">'+btn("sprite-play","▶ Preview","small")+btn("sprite-stop","■ Stop","small")+btn("sprite-export","Exportar spritesheet","primary small")+'</div></div></section></div>';
  }

  function renderReview() {
    const pending=assets.filter(a=>["concept","revision"].includes(a.status));
    const current=pending.find(a=>a.id===activeReviewId)||pending[0];
    if(current)activeReviewId=current.id;
    return pageHeading("ART CONTROL / QUALITY","Quality Review","Revisá consistencia, legibilidad, dimensiones, transparencia y procedencia antes de aprobar un asset.",'<span class="pill orange">'+pending.length+' pendientes</span>')+
      '<div class="split-grid"><section class="panel"><div class="panel-head"><div><h3>Cola de revisión</h3><p>Los briefs sin imagen no se pueden aprobar todavía</p></div></div><div class="panel-body">'+(pending.length?pending.map(a=>'<div class="review-row" data-action="select-review" data-id="'+esc(a.id)+'"><div class="review-preview">'+(a.image?'<img src="'+imgUrl(a.image)+'">':'✦')+'</div><div class="review-copy"><strong>'+esc(a.title)+'</strong><small>'+esc(categoryName(a.category))+' · '+esc(STATUS[a.status])+'</small></div><span class="pill '+(a.status==="revision"?"orange":"blue")+'">'+(a.status==="revision"?"Revision":"Concept")+'</span></div>').join(""):emptyState("No hay assets en revisión","Importá o editá una imagen para que aparezca en esta cola.","go-library","Abrir biblioteca"))+'</div></section>'+
      '<section class="panel"><div class="panel-head"><div><h3>Quality checklist</h3><p>'+(current?esc(current.title):"Seleccioná un asset")+'</p></div></div><div class="panel-body">'+(current?'<div class="asset-thumb" style="height:180px;border-radius:10px;margin-bottom:13px">'+thumb(current)+'</div><div class="review-checks">'+[
        ["silhouette","Silueta legible"],["palette","Paleta consistente"],["scale","Escala y alineación"],["transparency","Transparencia correcta"],["source","Fuente y licencia registradas"]
      ].map(c=>'<label class="check-item"><input type="checkbox" data-review-check="'+c[0]+'" '+(current.checklist&&current.checklist[c[0]]?"checked":"")+'> '+c[1]+'</label>').join("")+'</div><div class="form-group"><label class="field-label">Notas de revisión</label><textarea class="textarea" id="review-notes" placeholder="Qué habría que corregir...">'+esc(current.reviewNotes||"")+'</textarea></div><div class="heading-actions" style="margin-top:13px">'+btn("save-review","Guardar revisión","small")+btn("mark-revision","Pedir correcciones","small")+btn("approve-asset","Aprobar asset","primary small")+'</div>': '<div class="empty-state"><h3>Sin selección</h3><p>Elegí un asset de la cola de revisión.</p></div>')+'</div></section></div>';
  }

  function renderExport() {
    const approved=assets.filter(a=>a.status==="approved");
    const withImages=approved.filter(a=>a.image);
    const missing=assets.filter(a=>a.status==="approved"&&!a.image);
    return pageHeading("DELIVERY / EXPORT","Export Manager","Prepará un paquete de producción con archivos originales, manifest, paletas, mapas y registro de procedencia.",'<span class="pill">'+withImages.length+' PNG aprobados</span>')+
      '<div class="zip-card"><div class="zip-icon">⇧</div><div class="zip-copy"><strong>DENTOPIA Production Package</strong><p>Exporta solo los assets aprobados con imagen, sus metadatos, las paletas y los mapas guardados. El ZIP se arma en tu navegador; no se sube a ningún servidor.</p></div>'+btn("export-zip","Generar ZIP","primary")+'</div>'+
      '<div class="dashboard-grid" style="margin-top:15px"><section class="panel"><div class="panel-head"><div><h3>Contenido del paquete</h3><p>Estructura estable lista para incorporar al juego</p></div></div><div class="panel-body"><div class="quick-list">'+[
        ["▧","PNG de producción",withImages.length+" imágenes aprobadas"],
        ["{ }","Manifest JSON",assets.length+" fichas de assets"],
        ["◒","Paletas",palettes.length+" paletas guardadas"],
        ["▩","Mapas",maps.length+" mapas compuestos"],
        ["©","Fuentes y licencias","Registro de procedencia por asset"]
      ].map(v=>'<div class="quick-item"><div class="quick-icon">'+v[0]+'</div><div><strong>'+v[1]+'</strong><small>'+v[2]+'</small></div></div>').join("")+'</div></div></section>'+
      '<section class="panel"><div class="panel-head"><div><h3>Backup & restore</h3><p>Copias portables del proyecto local</p></div></div><div class="panel-body"><p class="small-text" style="line-height:1.65">El navegador guarda los archivos localmente. Un backup JSON incluye los blobs como datos embebidos y permite restaurar el proyecto en otro navegador.</p><div class="heading-actions">'+btn("backup-json","Descargar backup JSON","primary small")+'<button class="btn small" id="import-backup">Importar backup</button></div><div class="notice" style="margin-top:15px">Los assets aprobados sin imagen no se incluyen en el ZIP de producción'+(missing.length?" ("+missing.length+" pendientes).":".")+' No se elimina ningún original al exportar.</div></div></section></div>';
  }

  function render() {
    clearObjectUrls();
    const labels={home:"Overview",library:"Asset Library",create:"Crear asset",editor:"Pixel Editor",sprites:"Sprite Lab",maps:"Tileset & Maps",palettes:"Palettes",review:"Quality Review",export:"Export Manager"};
    $("#breadcrumb-current").textContent=labels[activeView]||"Overview";
    $$(".nav-item").forEach(n=>n.classList.toggle("active",n.dataset.view===activeView));
    const renderers={home:renderHome,library:renderLibrary,create:renderCreate,editor:renderEditor,sprites:renderSprites,maps:renderMaps,palettes:renderPalettes,review:renderReview,export:renderExport};
    $("#page-content").innerHTML=(renderers[activeView]||renderHome)();
    if(activeView==="editor")initEditorCanvas();
    if(activeView==="maps")drawMap();
    if(activeView==="sprites")drawSpritePreview();
    if(activeView==="create")updatePromptPreview();
  }
  function navigate(view) {
    activeView=view;$("#sidebar").classList.remove("open");$("#sidebar-backdrop").classList.remove("show");
    if(spriteTimer){clearInterval(spriteTimer);spriteTimer=null;}
    render();
  }

  function initEditorCanvas() {
    const canvas=$("#pixel-canvas");
    if(!canvas)return;
    if(!editorDoc)newEditorDocument(32,32);
    drawEditorToCanvas();
    canvas.addEventListener("pointerdown",editorPointerDown);
    canvas.addEventListener("pointermove",editorPointerMove);
    canvas.addEventListener("pointerup",editorPointerUp);
    canvas.addEventListener("pointerleave",editorPointerUp);
  }
  function pointerPixel(event) {
    const canvas=$("#pixel-canvas"),rect=canvas.getBoundingClientRect();
    return {
      x:Math.max(0,Math.min(editorDoc.width-1,Math.floor((event.clientX-rect.left)/rect.width*editorDoc.width))),
      y:Math.max(0,Math.min(editorDoc.height-1,Math.floor((event.clientY-rect.top)/rect.height*editorDoc.height)))
    };
  }
  function editorPointerDown(event) {
    if(!editorDoc)return;
    event.preventDefault();const p=pointerPixel(event);
    if(editorTool==="picker"){
      const pixel=editorDoc.getContext("2d").getImageData(p.x,p.y,1,1).data;
      if(pixel[3]){editorColor="#"+[pixel[0],pixel[1],pixel[2]].map(v=>v.toString(16).padStart(2,"0")).join("");syncEditorColor();}
      return;
    }
    snapshotEditor();editorDrawing=true;editorStart=p;editorBase=editorDoc.getContext("2d").getImageData(0,0,editorDoc.width,editorDoc.height);
    if(editorTool==="pencil"||editorTool==="eraser")paintPixel(p.x,p.y);
    if(editorTool==="fill")floodFill(p.x,p.y,editorTool==="eraser"?"#00000000":editorColor);
    drawEditorToCanvas();
    try{$("#pixel-canvas").setPointerCapture(event.pointerId);}catch(_){}
  }
  function paintPixel(x,y) {
    const ctx=editorDoc.getContext("2d");
    if(editorTool==="eraser")ctx.clearRect(x,y,1,1);
    else{ctx.fillStyle=editorColor;ctx.fillRect(x,y,1,1);}
  }
  function editorPointerMove(event) {
    if(!editorDrawing||!editorDoc)return;
    const p=pointerPixel(event);
    if(editorTool==="pencil"||editorTool==="eraser"){
      paintPixel(p.x,p.y);
    }else{
      const ctx=editorDoc.getContext("2d");ctx.putImageData(editorBase,0,0);ctx.fillStyle=editorColor;ctx.strokeStyle=editorColor;ctx.lineWidth=1;
      if(editorTool==="line"){ctx.beginPath();ctx.moveTo(editorStart.x+.5,editorStart.y+.5);ctx.lineTo(p.x+.5,p.y+.5);ctx.stroke();}
      if(editorTool==="rect"){ctx.strokeRect(editorStart.x+.5,editorStart.y+.5,p.x-editorStart.x,p.y-editorStart.y);}
    }
    drawEditorToCanvas();
  }
  function editorPointerUp(event) {
    if(!editorDrawing)return;
    if(editorTool==="line"||editorTool==="rect"){
      const p=pointerPixel(event),ctx=editorDoc.getContext("2d");ctx.putImageData(editorBase,0,0);ctx.strokeStyle=editorColor;ctx.lineWidth=1;
      if(editorTool==="line"){ctx.beginPath();ctx.moveTo(editorStart.x+.5,editorStart.y+.5);ctx.lineTo(p.x+.5,p.y+.5);ctx.stroke();}
      else ctx.strokeRect(editorStart.x+.5,editorStart.y+.5,p.x-editorStart.x,p.y-editorStart.y);
    }
    editorDrawing=false;editorStart=null;editorBase=null;drawEditorToCanvas();
  }
  function floodFill(x,y,color) {
    const ctx=editorDoc.getContext("2d"),w=editorDoc.width,h=editorDoc.height,img=ctx.getImageData(0,0,w,h),data=img.data;
    const start=(y*w+x)*4,target=[data[start],data[start+1],data[start+2],data[start+3]];
    let rgba;
    if(color==="#00000000")rgba=[0,0,0,0];else rgba=[parseInt(color.slice(1,3),16),parseInt(color.slice(3,5),16),parseInt(color.slice(5,7),16),255];
    if(target.every((v,i)=>v===rgba[i]))return;
    const stack=[[x,y]],seen=new Uint8Array(w*h);
    while(stack.length){
      const point=stack.pop(),px=point[0],py=point[1];
      if(px<0||py<0||px>=w||py>=h)continue;
      const idx=py*w+px;if(seen[idx])continue;seen[idx]=1;
      const k=idx*4;
      if(data[k]!==target[0]||data[k+1]!==target[1]||data[k+2]!==target[2]||data[k+3]!==target[3])continue;
      data[k]=rgba[0];data[k+1]=rgba[1];data[k+2]=rgba[2];data[k+3]=rgba[3];
      stack.push([px+1,py],[px-1,py],[px,py+1],[px,py-1]);
    }
    ctx.putImageData(img,0,0);
  }
  function syncEditorColor() {
    const input=$("#editor-color");const hex=$("#editor-color-hex");
    if(input)input.value=editorColor;if(hex)hex.value=editorColor;
  }
  async function canvasBlob(canvas) {
    return new Promise(resolve=>canvas.toBlob(resolve,"image/png"));
  }
  async function saveEditorAsset() {
    if(!editorDoc)return;
    const blob=await canvasBlob(editorDoc);if(!blob){toast("No se pudo crear el PNG.",true);return;}
    let asset=assets.find(a=>a.id===editorAssetId);
    if(!asset){
      const title=prompt("Nombre del nuevo asset:","Nuevo sprite DENTOPIA");
      if(!title)return;
      const id=await uniqueAssetId(slug(title));
      asset={id,title,category:"sprite",region:"global",status:"concept",description:"Creado con Pixel Editor.",paletteId:activePaletteId,tags:[],source:{kind:"created-in-studio",tool:"DENTOPIA Pixel Editor",license:"Original"},checklist:{},createdAt:now(),version:1};
    }
    asset.image=blob;asset.dimensions={width:editorDoc.width,height:editorDoc.height};asset.status=asset.status==="approved"?"revision":"concept";asset.updatedAt=now();asset.version=(asset.version||1)+1;
    await storeRequest("assets","put",asset);await refreshData();editorAssetId=asset.id;toast("PNG guardado en Asset Library.");render();
  }
  async function exportEditorPNG() {
    if(!editorDoc)return;const blob=await canvasBlob(editorDoc);downloadBlob(blob,(editorAssetId||"dentopia-sprite")+".png");
  }

  function drawSpritePreview() {
    const canvas=$("#sprite-preview-canvas");if(!canvas)return;
    const frame=assets.find(a=>a.id===spriteFrameIds[spriteFrameIndex]);
    const ctx=canvas.getContext("2d");ctx.clearRect(0,0,canvas.width,canvas.height);
    if(!frame||!frame.image)return;
    const url=URL.createObjectURL(frame.image),image=new Image();
    image.onload=()=>{ctx.clearRect(0,0,canvas.width,canvas.height);const requestedScale=Number($("#sprite-scale")&&$("#sprite-scale").value)||2;const scale=Math.min(requestedScale,canvas.width/image.width,canvas.height/image.height);ctx.imageSmoothingEnabled=false;ctx.drawImage(image,(canvas.width-image.width*scale)/2,(canvas.height-image.height*scale)/2,image.width*scale,image.height*scale);URL.revokeObjectURL(url);};
    image.src=url;
  }
  function startSpritePreview() {
    if(!spriteFrameIds.length){toast("Agregá al menos un frame.",true);return;}
    if(spriteTimer)clearInterval(spriteTimer);
    spriteFrameIndex=0;drawSpritePreview();
    const duration=Math.max(60,Math.min(3000,Number($("#sprite-duration").value)||220));
    spriteTimer=setInterval(()=>{spriteFrameIndex=(spriteFrameIndex+1)%spriteFrameIds.length;drawSpritePreview();},duration);
  }
  async function exportSpriteSheet() {
    const frames=spriteFrameIds.map(id=>assets.find(a=>a.id===id)).filter(a=>a&&a.image);
    if(!frames.length){toast("No hay frames para exportar.",true);return;}
    const loaded=await Promise.all(frames.map(a=>createImageBitmap(a.image)));
    const cellW=Math.max(...loaded.map(i=>i.width)),cellH=Math.max(...loaded.map(i=>i.height));
    const canvas=document.createElement("canvas");canvas.width=cellW*loaded.length;canvas.height=cellH;
    const ctx=canvas.getContext("2d");ctx.imageSmoothingEnabled=false;
    loaded.forEach((img,index)=>ctx.drawImage(img,index*cellW+(cellW-img.width)/2,cellH-img.height,img.width,img.height));
    const blob=await canvasBlob(canvas);downloadBlob(blob,"dentopia-spritesheet.png");
    for(const img of loaded)img.close&&img.close();
  }

  function drawMapFromState(state,canvas) {
    const ctx=canvas.getContext("2d"),cell=24;canvas.width=24*cell;canvas.height=14*cell;
    for(let y=0;y<14;y++)for(let x=0;x<24;x++){
      const type=state[y*24+x]||"grass";ctx.fillStyle=MAP_COLORS[type]||"#759D4F";ctx.fillRect(x*cell,y*cell,cell,cell);
      if(type==="wheat"||type==="tallWheat"){ctx.fillStyle="#F0C96D";ctx.fillRect(x*cell+7,y*cell+5,3,12);ctx.fillRect(x*cell+14,y*cell+9,3,9);}
      if(type==="fence"){ctx.fillStyle="#D9AB70";ctx.fillRect(x*cell+2,y*cell+8,20,5);ctx.fillRect(x*cell+5,y*cell+3,4,16);ctx.fillRect(x*cell+15,y*cell+3,4,16);}
      if(type==="water"){ctx.fillStyle="#9BCBD8";ctx.fillRect(x*cell+5,y*cell+8,12,2);}
      ctx.strokeStyle="#18201755";ctx.lineWidth=1;ctx.strokeRect(x*cell+.5,y*cell+.5,cell,cell);
    }
  }
  function mapPaint(event) {
    const canvas=$("#map-canvas"),rect=canvas.getBoundingClientRect(),x=Math.floor((event.clientX-rect.left)/rect.width*24),y=Math.floor((event.clientY-rect.top)/rect.height*14);
    if(x<0||x>=24||y<0||y>=14)return;
    mapState[y*24+x]=mapBrush;drawMap();
  }

  function buildZip(files) {
    const encoder=new TextEncoder(),localParts=[],centralParts=[];let offset=0;
    const crcTable=new Uint32Array(256);
    for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=(c&1)?(0xedb88320^(c>>>1)):(c>>>1);crcTable[n]=c>>>0;}
    const crc32=data=>{let crc=0xffffffff;for(let i=0;i<data.length;i++)crc=crcTable[(crc^data[i])&0xff]^(crc>>>8);return (crc^0xffffffff)>>>0;};
    const u16=(view,pos,value)=>view.setUint16(pos,value,true),u32=(view,pos,value)=>view.setUint32(pos,value>>>0,true);
    for(const file of files){
      const name=encoder.encode(file.name),data=file.data instanceof Uint8Array?file.data:new Uint8Array(file.data),crc=crc32(data);
      const local=new Uint8Array(30+name.length),lv=new DataView(local.buffer);
      u32(lv,0,0x04034b50);u16(lv,4,20);u16(lv,6,0x0800);u16(lv,8,0);u16(lv,10,0);u16(lv,12,0);
      u32(lv,14,crc);u32(lv,18,data.length);u32(lv,22,data.length);u16(lv,26,name.length);u16(lv,28,0);local.set(name,30);
      localParts.push(local,data);
      const central=new Uint8Array(46+name.length),cv=new DataView(central.buffer);
      u32(cv,0,0x02014b50);u16(cv,4,20);u16(cv,6,20);u16(cv,8,0x0800);u16(cv,10,0);u16(cv,12,0);u16(cv,14,0);
      u32(cv,16,crc);u32(cv,20,data.length);u32(cv,24,data.length);u16(cv,28,name.length);u16(cv,30,0);u16(cv,32,0);u16(cv,34,0);u16(cv,36,0);u32(cv,38,0);u32(cv,42,offset);central.set(name,46);centralParts.push(central);
      offset+=local.length+data.length;
    }
    const centralSize=centralParts.reduce((sum,p)=>sum+p.length,0),end=new Uint8Array(22),ev=new DataView(end.buffer);
    u32(ev,0,0x06054b50);u16(ev,4,0);u16(ev,6,0);u16(ev,8,files.length);u16(ev,10,files.length);u32(ev,12,centralSize);u32(ev,16,offset);u16(ev,20,0);
    return new Blob([...localParts,...centralParts,end],{type:"application/zip"});
  }
  function downloadBlob(blob,filename) {
    if(!blob){toast("No se pudo preparar el archivo.",true);return;}
    const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=filename;a.click();
    setTimeout(()=>URL.revokeObjectURL(url),1500);
  }
  async function blobBase64(blob) {
    if(!blob)return null;
    return await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(blob);});
  }
  async function makeBackupObject() {
    const portableAssets=[];
    for(const a of assets){const copy={...a,imageData:await blobBase64(a.image)};delete copy.image;portableAssets.push(copy);}
    return {format:"dentopia-asset-studio-backup",version:2,exportedAt:now(),assets:portableAssets,palettes,maps,characters};
  }
  async function exportBackup() {
    const data=await makeBackupObject();downloadBlob(new Blob([JSON.stringify(data,null,2)],{type:"application/json"}),"dentopia-asset-studio-backup.json");
    toast("Backup JSON descargado.");
  }
  async function importBackupFile(file) {
    const data=JSON.parse(await file.text());
    if(data.format!=="dentopia-asset-studio-backup"||!Array.isArray(data.assets))throw new Error("El archivo no es un backup compatible de DENTOPIA Asset Studio.");
    for(const item of data.assets){
      const asset={...item};if(asset.imageData){const response=await fetch(asset.imageData);asset.image=await response.blob();delete asset.imageData;}
      await storeRequest("assets","put",asset);
    }
    for(const palette of data.palettes||[])await storeRequest("palettes","put",palette);
    for(const map of data.maps||[])await storeRequest("maps","put",map);
    for(const character of data.characters||[])await storeRequest("characters","put",character);
    await refreshData();toast("Backup restaurado en este navegador.");navigate("home");
  }
  async function exportProductionZip() {
    const approved=assets.filter(a=>a.status==="approved"&&a.image);
    if(!approved.length){toast("No hay assets aprobados con imagen para exportar.",true);return;}
    const files=[],manifest=assets.map(a=>{
      const copy={...a};delete copy.image;return copy;
    });
    for(const a of approved){
      const category=slug(a.category||"misc"),region=slug(a.region||"global");
      const buffer=await a.image.arrayBuffer();
      files.push({name:"assets/"+category+"/"+region+"/"+a.id+".png",data:new Uint8Array(buffer)});
    }
    files.push({name:"manifest/asset-index.json",data:new TextEncoder().encode(JSON.stringify({project:"DENTOPIA",exportedAt:now(),assets:manifest},null,2))});
    files.push({name:"manifest/palettes.json",data:new TextEncoder().encode(JSON.stringify(palettes,null,2))});
    files.push({name:"manifest/maps.json",data:new TextEncoder().encode(JSON.stringify(maps,null,2))});
    files.push({name:"manifest/characters.json",data:new TextEncoder().encode(JSON.stringify(characters,null,2))});
    const credits=["DENTOPIA ASSET STUDIO — SOURCE & LICENSE REGISTER","","Generated: "+now(),"","Only approved assets with image files are included in this package.",""];
    approved.forEach(a=>credits.push(a.id+" | "+(a.source&&a.source.kind||"unknown")+" | "+(a.source&&a.source.tool||"unspecified")+" | "+(a.source&&a.source.license||"license pending")));
    files.push({name:"SOURCES-AND-LICENSES.txt",data:new TextEncoder().encode(credits.join("\n"))});
    downloadBlob(buildZip(files),"dentopia-production-assets.zip");toast("Paquete ZIP generado con "+approved.length+" assets aprobados.");
  }

  async function uniqueAssetId(base) {
    let id=slug(base),suffix=2;
    while(assets.some(a=>a.id===id)){id=slug(base)+"-"+suffix;suffix++;}
    return id;
  }
  async function createBrief(form) {
    const title=$("#brief-title").value.trim(),category=$("#brief-category").value,region=$("#brief-region").value;
    const description=$("#brief-description").value.trim(),constraints=$("#brief-constraints").value.trim();
    if(!title||!description){toast("Completá nombre y descripción.",true);return;}
    const paletteId=$("#brief-palette").value,pose=$("#brief-pose").value.trim();
    const palette=palettes.find(p=>p.id===paletteId)||palettes[0];
    const prompt=defaultPrompt(category,{title,region,description,constraints,paletteName:palette?palette.name:"Dentopia"});
    const id=await uniqueAssetId(title+(pose?"-"+pose:""));
    const asset={id,title,category,region,status:"brief",description:description+(pose?" Pose: "+pose:""),prompt,paletteId,tags:pose?[pose]:[],image:null,dimensions:null,source:{kind:"brief",tool:"",license:"Pendiente de registrar",prompt},checklist:{},createdAt:now(),updatedAt:now(),version:1};
    await storeRequest("assets","put",asset);await refreshData();selectedAssetId=id;currentPrompt=prompt;toast("Brief guardado en Asset Library.");navigate("library");
  }
  function updatePromptPreview() {
    const title=$("#brief-title").value,category=$("#brief-category").value,region=$("#brief-region").value,description=$("#brief-description").value,constraints=$("#brief-constraints").value,palette=palettes.find(p=>p.id===$("#brief-palette").value)||palettes[0];
    currentPrompt=defaultPrompt(category,{title,region,description,constraints,paletteName:palette?palette.name:"Dentopia"});
    const box=$("#prompt-preview");if(box)box.textContent=currentPrompt;
  }

  async function generateFreeConcept() {
    if(freeGeneratorBusy)return;
    const title=$("#brief-title")?.value.trim();
    const category=$("#brief-category")?.value||"prop";
    const region=$("#brief-region")?.value||"global";
    const description=$("#brief-description")?.value.trim();
    const constraints=$("#brief-constraints")?.value.trim();
    if(!title||!description){
      toast("Completá nombre y descripción antes de generar.",true);
      return;
    }
    updatePromptPreview();
    const paletteId=$("#brief-palette")?.value||activePaletteId;
    const palette=palettes.find(p=>p.id===paletteId)||palettes[0];
    const size=$("#free-generator-format")?.value||"768x768";
    const dimensions=size.split("x").map(Number);
    const width=dimensions[0],height=dimensions[1];
    const seed=Math.floor(Math.random()*2147483647);
    const classicPrompt=currentPrompt+" Create one single centered concept image with clear margins. Keep the visual design faithful to the brief. This is a concept reference for later manual pixel-art cleanup, not a finished production sprite.";
    const url=new URL("https://image.pollinations.ai/prompt/"+encodeURIComponent(classicPrompt));
    url.searchParams.set("width",String(width));
    url.searchParams.set("height",String(height));
    url.searchParams.set("seed",String(seed));
    const button=$("#generate-free-concept");
    const status=$("#generator-status");
    freeGeneratorBusy=true;
    if(button){button.disabled=true;button.textContent="Generando concepto…";}
    if(status)status.textContent="Conectando con Pollinations Free Classic. Puede tardar unos segundos…";
    try{
      const response=await fetch(url.toString(),{method:"GET",mode:"cors",credentials:"omit",cache:"no-store"});
      const contentType=(response.headers.get("content-type")||"").toLowerCase();
      if(!response.ok||!contentType.startsWith("image/")){
        let detail="";
        try{
          const payload=await response.clone().json();
          detail=payload.error?.message||payload.message||payload.code||"";
        }catch(_){
          try{detail=(await response.clone().text()).slice(0,180);}catch(__){}
        }
        const retryAfter=response.headers.get("retry-after");
        if(response.status===402||detail.includes("FREE_LIMIT")){
          throw new Error("Se alcanzó el límite gratuito de Pollinations (una imagen cada 45 segundos por IP)."+(retryAfter?" Reintentá en "+retryAfter+" segundos.":""));
        }
        if(response.status===401||response.status===403){
          throw new Error("El endpoint Classic no está disponible o fue restringido ("+response.status+"). Podés seguir usando el Prompt Builder y la importación manual.");
        }
        throw new Error("Pollinations respondió "+response.status+". "+detail);
      }
      const blob=await response.blob();
      if(!blob.size)throw new Error("El proveedor devolvió una imagen vacía.");
      if(blob.size>15*1024*1024)throw new Error("La imagen generada supera el límite de 15 MB.");
      const bitmap=await createImageBitmap(blob);
      const actualWidth=bitmap.width,actualHeight=bitmap.height;
      bitmap.close&&bitmap.close();
      const pose=$("#brief-pose")?.value.trim();
      const assetId=await uniqueAssetId(title+"-pollinations-concept");
      const asset={
        id:assetId,
        title:title+" · Concepto IA",
        category,
        region,
        status:"concept",
        description:description+(pose?" Pose: "+pose:""),
        prompt:currentPrompt,
        paletteId,
        tags:["ai-generated","pollinations-classic","concept"],
        image:blob,
        dimensions:{width:actualWidth,height:actualHeight},
        source:{
          kind:"ai-generated",
          tool:"Pollinations Free API Classic",
          model:"sana",
          seed,
          endpoint:"https://image.pollinations.ai/prompt/",
          requestUrl:url.toString(),
          license:"Verificar la licencia específica del modelo antes de uso comercial. Puede incluir marca de agua incrustada.",
          prompt:currentPrompt,
          generatedAt:now()
        },
        checklist:{silhouette:false,palette:false,scale:false,transparency:false,source:false},
        reviewNotes:"Concepto generado automáticamente. Revisar marca de agua, fondo, licencia, silueta y consistencia antes de cualquier uso.",
        createdAt:now(),
        updatedAt:now(),
        version:1
      };
      await storeRequest("assets","put",asset);
      await refreshData();
      selectedAssetId=asset.id;
      lastGeneratedAssetId=asset.id;
      const resultBox=$("#free-generator-result");
      if(resultBox){
        resultBox.innerHTML='<div class="generator-preview"><img src="'+imgUrl(asset.image)+'" alt="Concepto generado"><div class="generator-preview-copy"><strong>'+esc(asset.title)+'</strong><small>'+actualWidth+' × '+actualHeight+' px · Concepto no aprobado</small><div class="heading-actions"><button class="btn small" data-action="open-editor" data-id="'+esc(asset.id)+'">Abrir en Pixel Editor</button><button class="btn small ghost" data-action="view-generated-asset" data-id="'+esc(asset.id)+'">Ver en biblioteca</button></div></div></div>';
      }
      if(status)status.textContent="Concepto guardado en Asset Library. La marca de agua del proveedor puede venir incrustada; revisalo antes de continuar.";
      toast("Concepto generado y guardado como Concept.");
    }catch(error){
      if(status)status.textContent=error.message||"No se pudo generar la imagen. El Prompt Builder y la importación siguen disponibles.";
      toast(error.message||"Falló la generación gratuita.",true);
    }finally{
      freeGeneratorBusy=false;
      const currentButton=$("#generate-free-concept");
      if(currentButton){currentButton.disabled=false;currentButton.textContent="✦ Generar otro concepto";}
    }
  }

  async function importImageFile(file,targetId) {
    if(!file||!file.type.startsWith("image/"))throw new Error("Seleccioná un PNG, JPG o WebP válido.");
    if(file.size>15*1024*1024)throw new Error("El archivo supera el límite de 15 MB del importador.");
    const bitmap=await createImageBitmap(file);
    const blob=file.type==="image/png"?file:await new Promise(resolve=>{
      const canvas=document.createElement("canvas");canvas.width=bitmap.width;canvas.height=bitmap.height;
      canvas.getContext("2d").drawImage(bitmap,0,0);canvas.toBlob(resolve,"image/png");
    });
    bitmap.close&&bitmap.close();
    let asset=assets.find(a=>a.id===targetId);
    if(!asset){
      const title=file.name.replace(/\.[^.]+$/,"");
      const id=await uniqueAssetId(title);
      asset={id,title,category:"prop",region:"global",status:"concept",description:"Importado desde "+file.name,paletteId:activePaletteId,tags:[],source:{kind:"imported",tool:"External",license:"Pendiente de registrar",originalFilename:file.name},checklist:{},createdAt:now(),version:1};
    }
    const img=await createImageBitmap(blob);
    asset.image=blob;asset.dimensions={width:img.width,height:img.height};img.close&&img.close();
    if(asset.status==="brief"||asset.status==="approved")asset.status="concept";
    asset.source=asset.source||{};asset.source.kind="imported";asset.source.originalFilename=file.name;asset.updatedAt=now();asset.version=(asset.version||1)+1;
    await storeRequest("assets","put",asset);await refreshData();selectedAssetId=asset.id;
    toast("Imagen importada: "+asset.title);
    if(activeView==="editor"){await loadAssetIntoEditor(asset.id);render();}else navigate("library");
  }

  async function handleClick(event) {
    const nav=event.target.closest("[data-view]");
    if(nav){navigate(nav.dataset.view);return;}
    const el=event.target.closest("[data-action]");
    if(!el)return;
    event.preventDefault();
    const action=el.dataset.action,id=el.dataset.id;
    try{
      if(action==="go-create")navigate("create");
      else if(action==="go-library")navigate("library");
      else if(action==="go-editor"){editorAssetId=null;navigate("editor");}
      else if(action==="go-palettes")navigate("palettes");
      else if(action==="go-export")navigate("export");
      else if(action==="select-asset"){selectedAssetId=id;render();}
      else if(action==="clear-selection"){selectedAssetId=null;render();}
      else if(action==="save-inspector"){
        const a=assets.find(x=>x.id===selectedAssetId);if(!a)return;
        a.title=$("#inspector-title").value.trim()||a.title;a.category=$("#inspector-category").value;a.status=$("#inspector-status").value;a.description=$("#inspector-description").value;a.source=a.source||{};a.source.license=$("#inspector-license").value;a.updatedAt=now();
        await storeRequest("assets","put",a);await refreshData();toast("Asset actualizado.");render();
      }
      else if(action==="archive-asset"){const a=assets.find(x=>x.id===id);if(a){a.status="archived";a.updatedAt=now();await storeRequest("assets","put",a);await refreshData();selectedAssetId=null;render();toast("Asset archivado.");}}
      else if(action==="open-editor"){const a=assets.find(x=>x.id===id);if(a&&a.image){await loadAssetIntoEditor(id);}else{newEditorDocument(32,32);editorAssetId=id;}navigate("editor");}
      else if(action==="import-asset-image"){window.pendingImportAsset=id;$("#image-import").click();}
      else if(action==="import-new-image"){window.pendingImportAsset=null;$("#image-import").click();}
      else if(action==="copy-prompt"){if(!currentPrompt){toast("Primero generá un prompt.",true);return;}await navigator.clipboard.writeText(currentPrompt);toast("Prompt copiado.");}
      else if(action==="download-prompt"){if(!currentPrompt){toast("Primero generá un prompt.",true);return;}downloadBlob(new Blob([currentPrompt],{type:"text/plain"}),"dentopia-asset-prompt.txt");}
      else if(action==="generate-free-concept")await generateFreeConcept();
      else if(action==="view-generated-asset"){selectedAssetId=id;navigate("library");}
      else if(action==="editor-tool"){editorTool=el.dataset.tool;render();}
      else if(action==="editor-new"){newEditorDocument(32,32);render();}
      else if(action==="resize-canvas"){const w=Math.max(8,Math.min(1024,Number($("#canvas-width").value)||32)),h=Math.max(8,Math.min(1024,Number($("#canvas-height").value)||32));snapshotEditor();resizeEditor(w,h);toast("Lienzo redimensionado.");}
      else if(action==="editor-undo"){if(editorUndo.length){editorRedo.push({width:editorDoc.width,height:editorDoc.height,imageData:editorDoc.getContext("2d").getImageData(0,0,editorDoc.width,editorDoc.height)});const snapshot=editorUndo.pop();const restored=document.createElement("canvas");restored.width=snapshot.width;restored.height=snapshot.height;restored.getContext("2d").putImageData(snapshot.imageData,0,0);editorDoc=restored;drawEditorToCanvas();}}
      else if(action==="editor-redo"){if(editorRedo.length){editorUndo.push({width:editorDoc.width,height:editorDoc.height,imageData:editorDoc.getContext("2d").getImageData(0,0,editorDoc.width,editorDoc.height)});const snapshot=editorRedo.pop();const restored=document.createElement("canvas");restored.width=snapshot.width;restored.height=snapshot.height;restored.getContext("2d").putImageData(snapshot.imageData,0,0);editorDoc=restored;drawEditorToCanvas();}}
      else if(action==="pixelate-canvas")pixelateEditorCanvas();
      else if(action==="editor-save")await saveEditorAsset();
      else if(action==="editor-export")await exportEditorPNG();
      else if(action==="set-editor-color"){editorColor=el.dataset.color;syncEditorColor();toast("Color activo actualizado.");}
      else if(action==="select-palette"){activePaletteId=id;render();}
      else if(action==="new-palette"){
        const name=prompt("Nombre de la nueva paleta:","Nueva paleta DENTOPIA");if(!name)return;
        const base=palettes.find(p=>p.id===activePaletteId)||palettes[0];
        const palette={id:await uniquePaletteId(name),name,region:"global",version:1,colors:base?base.colors.map(c=>({...c})):[]};
        await storeRequest("palettes","put",palette);await refreshData();activePaletteId=palette.id;render();toast("Paleta creada.");
      }
      else if(action==="add-palette-color"){
        const p=palettes.find(p=>p.id===activePaletteId);if(!p)return;p.colors.push({name:"Nuevo color",hex:"#FFFFFF"});await storeRequest("palettes","put",p);await refreshData();render();
      }
      else if(action==="remove-palette-color"){
        const p=palettes.find(p=>p.id===activePaletteId);if(!p)return;p.colors.splice(Number(el.dataset.index),1);await storeRequest("palettes","put",p);await refreshData();render();
      }
      else if(action==="save-palette"){
        const p=palettes.find(p=>p.id===activePaletteId);if(!p)return;
        p.name=$("#palette-name").value.trim()||p.name;p.region=$("#palette-region").value;
        $$("[data-palette-hex]").forEach(input=>{const c=p.colors[Number(input.dataset.paletteHex)];if(c&&/^#[0-9a-fA-F]{6}$/.test(input.value))c.hex=input.value;});
        $$("[data-palette-color]").forEach(input=>{const c=p.colors[Number(input.dataset.paletteColor)];if(c)c.hex=input.value;});
        await storeRequest("palettes","put",p);await refreshData();render();toast("Paleta guardada.");
      }
      else if(action==="export-palette"){const p=palettes.find(p=>p.id===activePaletteId);if(p)downloadBlob(new Blob([JSON.stringify(p,null,2)],{type:"application/json"}),p.id+".json");}
      else if(action==="map-brush"){mapBrush=el.dataset.brush;render();}
      else if(action==="clear-map"){mapState=Array(24*14).fill("grass");drawMap();toast("Mapa limpiado.");}
      else if(action==="save-map"){
        mapName=$("#map-name").value.trim()||"Mapa sin título";const map={id:uid(),name:mapName,width:24,height:14,tiles:[...mapState],updatedAt:now(),createdAt:now(),paletteId:"wheatlands-v01"};
        await storeRequest("maps","put",map);await refreshData();render();toast("Mapa guardado.");
      }
      else if(action==="load-map"){const m=maps.find(x=>x.id===id);if(m){mapState=[...m.tiles];mapName=m.name;render();}}
      else if(action==="export-map-json"){const data={name:mapName,width:24,height:14,tiles:mapState,updatedAt:now()};downloadBlob(new Blob([JSON.stringify(data,null,2)],{type:"application/json"}),slug(mapName)+".json");}
      else if(action==="export-map-png"){const canvas=document.createElement("canvas");drawMapFromState(mapState,canvas);const blob=await canvasBlob(canvas);downloadBlob(blob,slug(mapName)+".png");}
      else if(action==="add-sprite-frame"){if(!spriteFrameIds.includes(id)){spriteFrameIds.push(id);render();}}
      else if(action==="remove-sprite-frame"){spriteFrameIds.splice(Number(el.dataset.index),1);render();}
      else if(action==="sprite-play")startSpritePreview();
      else if(action==="sprite-stop"){if(spriteTimer)clearInterval(spriteTimer);spriteTimer=null;}
      else if(action==="sprite-export")await exportSpriteSheet();
      else if(action==="select-review"){activeReviewId=id;render();}
      else if(action==="save-review"||action==="mark-revision"||action==="approve-asset"){
        const a=assets.find(x=>x.id===activeReviewId);if(!a)return;
        a.checklist=a.checklist||{};$$("[data-review-check]").forEach(c=>a.checklist[c.dataset.reviewCheck]=c.checked);
        a.reviewNotes=$("#review-notes").value;a.updatedAt=now();
        if(action==="mark-revision")a.status="revision";
        if(action==="approve-asset"){
          const complete=Object.values(a.checklist).filter(Boolean).length>=5;
          if(!a.image){toast("No se puede aprobar un brief sin imagen.",true);return;}
          if(!complete){toast("Completá los cinco puntos del checklist antes de aprobar.",true);return;}
          a.status="approved";
        }
        await storeRequest("assets","put",a);await refreshData();toast(action==="approve-asset"?"Asset aprobado.":"Revisión guardada.");render();
      }
      else if(action==="export-zip")await exportProductionZip();
      else if(action==="backup-json")await exportBackup();
    }catch(error){console.error(error);toast(error.message||"Ocurrió un error.",true);}
  }
  async function uniquePaletteId(name) {
    let id=slug(name),n=2;while(palettes.some(p=>p.id===id)){id=slug(name)+"-"+n;n++;}return id;
  }

  document.addEventListener("click",handleClick);
  document.addEventListener("submit",event=>{
    if(event.target.id==="asset-form"){event.preventDefault();createBrief(event.target).catch(e=>toast(e.message,true));}
  });
  document.addEventListener("input",event=>{
    if(["brief-title","brief-category","brief-region","brief-description","brief-constraints","brief-pose","brief-palette"].includes(event.target.id))updatePromptPreview();
    if(event.target.id==="library-search"){
      libraryQuery=event.target.value;
      const caret=event.target.selectionStart;
      render();
      const next=$("#library-search");
      if(next){next.focus();next.setSelectionRange(caret,caret);}
    }
  });
  document.addEventListener("change",event=>{
    if(event.target.id==="library-status"){libraryStatus=event.target.value;render();}
    if(event.target.id==="library-category"){libraryCategory=event.target.value;render();}
    if(event.target.id==="editor-grid"){editorGrid=event.target.checked;drawEditorToCanvas();}
    if(event.target.id==="sprite-scale")drawSpritePreview();
    if(event.target.id==="editor-color"){editorColor=event.target.value;syncEditorColor();}
    if(event.target.id==="editor-color-hex"&&/^#[0-9a-fA-F]{6}$/.test(event.target.value)){editorColor=event.target.value;syncEditorColor();}
    if(event.target.id==="image-import"){
      const file=event.target.files&&event.target.files[0];
      if(file)importImageFile(file,window.pendingImportAsset).catch(e=>toast(e.message,true));
      event.target.value="";
    }
    if(event.target.id==="editor-file"){
      const file=event.target.files&&event.target.files[0];
      if(file){
        const url=URL.createObjectURL(file),img=new Image();
        img.onload=()=>{newEditorDocument(img.naturalWidth,img.naturalHeight);editorDoc.getContext("2d").drawImage(img,0,0);drawEditorToCanvas();URL.revokeObjectURL(url);};
        img.src=url;
      }
      event.target.value="";
    }
  });
  document.addEventListener("pointerdown",event=>{
    if(event.target.id==="map-canvas"){event.preventDefault();mapPaint(event);}
  });
  document.addEventListener("pointermove",event=>{if(event.buttons&&event.target.id==="map-canvas")mapPaint(event);});
  document.addEventListener("change",event=>{
    if(event.target.matches("[data-palette-hex]")){
      const p=palettes.find(p=>p.id===activePaletteId),color=p&&p.colors[Number(event.target.dataset.paletteHex)];
      if(color&&/^#[0-9a-fA-F]{6}$/.test(event.target.value)){color.hex=event.target.value;storeRequest("palettes","put",p).then(refreshData);}
    }
    if(event.target.matches("[data-palette-color]")){
      const p=palettes.find(p=>p.id===activePaletteId),color=p&&p.colors[Number(event.target.dataset.paletteColor)];
      if(color){color.hex=event.target.value;storeRequest("palettes","put",p).then(refreshData);}
    }
  });
  $("#open-sidebar").addEventListener("click",()=>{$("#sidebar").classList.add("open");$("#sidebar-backdrop").classList.add("show");});
  $("#close-sidebar").addEventListener("click",()=>{$("#sidebar").classList.remove("open");$("#sidebar-backdrop").classList.remove("show");});
  $("#sidebar-backdrop").addEventListener("click",()=>{$("#sidebar").classList.remove("open");$("#sidebar-backdrop").classList.remove("show");});
  $("#backup-project").addEventListener("click",()=>exportBackup().catch(e=>toast(e.message,true)));
  $("#global-import").addEventListener("change",event=>{
    const file=event.target.files&&event.target.files[0];if(file)importBackupFile(file).catch(e=>toast(e.message,true));event.target.value="";
  });
  document.addEventListener("click",event=>{
    if(event.target.id==="editor-import")$("#editor-file").click();
    if(event.target.id==="import-backup")$("#global-import").click();
    if(event.target.id==="refresh-prompt")updatePromptPreview();
  });

  async function boot() {
    try{
      db=await openDatabase();await seedDatabase();await refreshData();render();
      if("serviceWorker" in navigator)navigator.serviceWorker.register("./sw.js").catch(()=>{});
      if(location.hash==="#library")navigate("library");
    }catch(error){
      $("#page-content").innerHTML='<div class="empty-state"><div class="empty-icon">!</div><h3>No se pudo iniciar el almacenamiento local</h3><p>'+esc(error.message)+' Revisá que el navegador permita IndexedDB y almacenamiento para este sitio.</p></div>';
      console.error(error);
    }
  }
  boot();
})();