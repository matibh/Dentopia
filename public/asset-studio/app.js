/* DENTOPIA Asset Studio — local-first MVP 0.6 */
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
  let spriteFactoryCharacterId = "__spaghetti_docs__";
  let spriteFactoryStyleId = "modern-pixel";
  let spriteFactoryProvider = "aihorde";
  let spriteFactoryPose = "neutral";
  let spriteFactorySilhouette = "vertical-knot";
  let spriteFactoryFace = "expressive";
  let spriteFactoryMaterial = "cooked-satin";
  let spriteFactoryPaletteId = "spaghetti-golden-study-v01";
  let spriteFactorySize = "512x512";
  let spriteFactoryExtra = "";
  let spriteFactoryStatus = "Listo para probar. La salida siempre se guarda como Concept.";
  let spriteFactoryBusy = false;
  let spriteFactoryHordeModels = [];
  let spriteFactoryHordeStatus = "Modelos no consultados.";
  let spriteFactoryBatchProviders = ["aihorde","pollinations"];
  let spriteFactoryBatchStyles = ["modern-pixel"];
  let spriteFactoryBatchPoses = ["neutral"];
  let spriteFactoryBatchCount = 4;
  let spriteFactoryReferenceAssetId = "";
  let spriteFactoryRunwareApiKey = ""; // Solo memoria de esta pestaña.
  let spriteFactoryNvidiaApiKey = ""; // Solo memoria de esta pestaña.
  let spriteFactoryPollinationsLastRequestAt = 0;
  let spriteFactoryPollinationsApiKey = ""; // Solo memoria de esta pestaña; nunca persistir.
  let spriteFactoryProxyUrl = localStorage.getItem("dentopia-sprite-proxy-url") || "";
  let spriteFactoryProxyStatus = "Conectá el Worker seguro para habilitar SpriteAI y Sprite Fusion.";
  let spriteFactoryBatch = null;
  let spriteFactoryBatchPaused = false;
  let spriteFactoryBatchCancelled = false;
  let spriteFactoryBatchRunner = false;
  let spriteFactoryBatchClock = null;

  let spriteFactoryHordeModel = "";
  let spriteFactoryHordeApiKey = ""; // Optional free AI Horde key; memory only.
  let spriteFactoryCloudflareAccount = "";
  let spriteFactoryCloudflareToken = ""; // Solo memoria de esta pestaña; nunca se persiste.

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
    const existingSpaghettiPalette = existingPalettes.find(p=>p.id==="spaghetti-golden-study-v01");
    if(!existingSpaghettiPalette){
      await storeRequest("palettes","put",{
        id:"spaghetti-golden-study-v01",name:"Spaghetti · Dorado provisional",region:"global",version:1,
        colors:[
          {name:"Pasta Highlight",hex:"#FFF0B8"},
          {name:"Pasta Light",hex:"#F6D77A"},
          {name:"Pasta Base",hex:"#DDA642"},
          {name:"Pasta Shadow",hex:"#A96B2D"},
          {name:"Deep Shadow",hex:"#70452B"},
          {name:"Face Ink",hex:"#38251F"}
        ]
      });
    }
    const spaghettiPaletteCandidates = [
      {id:"spaghetti-cream-study-v01",name:"Spaghetti · Crema provisional",colors:[
        {name:"Pasta Highlight",hex:"#FFF4D8"},{name:"Pasta Light",hex:"#F2DDAA"},{name:"Pasta Base",hex:"#D8B879"},
        {name:"Pasta Shadow",hex:"#A98250"},{name:"Deep Shadow",hex:"#654A35"},{name:"Face Ink",hex:"#30231D"}]},
      {id:"spaghetti-amber-study-v01",name:"Spaghetti · Ámbar provisional",colors:[
        {name:"Pasta Highlight",hex:"#FFE0A0"},{name:"Pasta Light",hex:"#F4B95F"},{name:"Pasta Base",hex:"#C98235"},
        {name:"Pasta Shadow",hex:"#8F512A"},{name:"Deep Shadow",hex:"#593323"},{name:"Face Ink",hex:"#2C1E1A"}]}
    ];
    for(const candidate of spaghettiPaletteCandidates){
      if(!existingPalettes.some(p=>p.id===candidate.id)){
        await storeRequest("palettes","put",{...candidate,region:"global",version:1});
      }
    }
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
    await seedCharacterRoster();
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
      '<div class="quick-item"><div class="quick-icon">♟</div><div><strong>Bloquear identidad</strong><small>Creá la ficha maestra y sus poses</small></div><a href="#" data-view="characters">Abrir →</a></div>'+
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

  const CHARACTER_POSES = [
    {key:"idle",title:"Neutral / Idle",description:"Standing neutral pose, stable readable silhouette, relaxed expression."},
    {key:"attack",title:"Attack",description:"A single clear attack pose. Preserve the same anatomy, face, proportions, materials and accessories."},
    {key:"hurt",title:"Damage / Hurt",description:"A compact hit reaction that keeps the character recognizable and does not deform its canonical proportions."},
    {key:"victory",title:"Victory",description:"A simple victory pose with a readable expression and minimal silhouette changes."}
  ];
  const CHARACTER_CHECKS = [
    ["silhouette","Silueta maestra conservada"],
    ["proportions","Proporciones y anatomía consistentes"],
    ["materials","Materiales y texturas consistentes"],
    ["palette","Paleta y valores de color consistentes"],
    ["features","Rasgos distintivos conservados"],
    ["reference","Referencia maestra disponible y revisada"]
  ];
  const CHARACTER_STATUS = {draft:"Borrador",revision:"En revisión",approved:"Aprobado",archived:"Archivado"};
  const characterCategory = character => character.kind==="enemy"?"enemy":character.kind==="npc"?"npc":"creature";
  const characterStatusName = status => CHARACTER_STATUS[status]||"Borrador";
  const defaultCharacterPoses = () => CHARACTER_POSES.map(p=>({...p,assetId:null,createdAt:now()}));
  function characterPrompt(character,pose) {
    const palette=palettes.find(p=>p.id===character.paletteId)||palettes[0];
    const paletteText=palette?palette.colors.map(color=>color.name+" "+color.hex).join(", "):"Use the approved project palette.";
    return [
      "Create one production concept for DENTOPIA using the supplied MASTER CHARACTER REFERENCE as the source of truth.",
      "Do not redesign, reinterpret, evolve, simplify or replace the character. It must be recognizably the exact same character.",
      "Character name: "+character.name+". Species: "+character.species+". Role: "+character.role+".",
      "Canonical identity: "+character.identity+".",
      "Material and surface: "+character.materials+".",
      "Silhouette: "+character.silhouette+".",
      "Anatomy and proportions: "+character.proportions+".",
      "Expression and personality: "+character.expression+".",
      "Signature features that must remain identical: "+character.signatureFeatures+".",
      "Hard rules: "+character.nonNegotiables+".",
      "Never add or change: "+character.avoid+".",
      "Scale reference: "+character.scale+".",
      "Palette name: "+(palette?palette.name:"Dentopia Core")+". Palette colors: "+paletteText+".",
      "Requested pose: "+pose.title+". "+pose.description,
      "Keep camera angle, pixel cluster style, outline thickness, light direction and rendering density consistent with the master reference.",
      "Modern detailed colorful pixel art, crisp pixel clusters, no blur, no antialiasing, no photorealism, no 3D render, no text, no watermark. Full body, centered, transparent background.",
      "This is one static pose reference, not an animation strip. Use as few visual changes as possible."
    ].join("\n");
  }
  async function uniqueCharacterId(base) {
    let id=slug(base),suffix=2;
    while(characters.some(character=>character.id===id)){id=slug(base)+"-"+suffix;suffix++;}
    return id;
  }
  function renderCharacterCard(character) {
    const master=assets.find(a=>a.id===character.masterAssetId&&a.image);
    const poseCount=(character.poses||[]).filter(p=>p.assetId).length;
    return '<button class="character-list-card '+(character.id===selectedCharacterId?"active":"")+'" data-action="select-character" data-id="'+esc(character.id)+'">'+
      '<span class="character-avatar">'+(master?'<img src="'+imgUrl(master.image)+'" alt="">':esc((character.name||"?").slice(0,1).toUpperCase()))+'</span>'+
      '<span class="character-card-copy"><strong>'+esc(character.name)+'</strong><small>'+esc(character.species)+' · '+esc(categoryName(characterCategory(character)))+'</small><small>'+poseCount+' / '+(character.poses||[]).length+' poses vinculadas</small></span>'+
      '<span class="character-card-status '+esc(character.status||"draft")+'">'+esc(characterStatusName(character.status))+'</span></button>';
  }
  function renderCharacterPose(character,pose) {
    const asset=assets.find(a=>a.id===pose.assetId);
    const copyAttrs='data-pose="'+esc(pose.key)+'"';
    return '<article class="pose-card"><div class="pose-preview">'+(asset&&asset.image?'<img src="'+imgUrl(asset.image)+'" alt="">':'<span>✦</span>')+'</div>'+
      '<div class="pose-copy"><strong>'+esc(pose.title)+'</strong><small>'+(asset?esc(STATUS[asset.status]||asset.status)+(asset.dimensions?" · "+asset.dimensions.width+"×"+asset.dimensions.height:""):"Sin asset vinculado")+'</small>'+
      '<p>'+esc(pose.description||"Pose de personaje.")+'</p>'+
      '<div class="pose-actions">'+
      (asset?btn("open-character-pose",asset.image?"Editar PNG":"Abrir brief","small",'data-id="'+esc(asset.id)+'"'):btn("create-character-pose","Crear brief","small primary",copyAttrs))+
      btn("import-character-pose",asset?"Reemplazar PNG":"Importar PNG","small",copyAttrs+(asset?' data-id="'+esc(asset.id)+'"':""))+
      btn("copy-character-pose-prompt","Copiar prompt","small ghost",copyAttrs)+
      '</div></div></article>';
  }
  function renderCharacters() {
    const selected=characters.find(character=>character.id===selectedCharacterId)||null;
    const character=selected||{
      id:"",name:"",kind:"creature",species:"",role:"",region:"global",identity:"",
      materials:"",silhouette:"",proportions:"",expression:"",signatureFeatures:"",
      nonNegotiables:"",avoid:"",scale:"Use the same reference scale as the DENTOPIA character roster.",
      paletteId:activePaletteId,masterAssetId:"",status:"draft",poses:defaultCharacterPoses(),checks:{}
    };
    const masterAssets=assets.filter(a=>a.image&&["creature","enemy","npc","sprite"].includes(a.category));
    const master=assets.find(a=>a.id===character.masterAssetId);
    const poses=character.poses||defaultCharacterPoses();
    const approved=character.status==="approved";
    const left=characters.length
      ? '<div class="character-list">'+characters.filter(c=>c.status!=="archived").sort((a,b)=>a.name.localeCompare(b.name)).map(renderCharacterCard).join("")+'</div>'
      : emptyState("Todavía no hay personajes maestros","Creá una ficha para establecer la identidad visual de Spaghetti, Soldado Tomate y el resto del roster.","new-character","+ Crear personaje");
    return pageHeading("CHARACTER PRODUCTION / IDENTITY CONTROL","Character Workshop","Una ficha maestra por personaje. Guardá su identidad, fijá lo que no puede cambiar y producí unas pocas poses reutilizables sin rediseñar la criatura.",'<span class="pill">'+characters.length+' personajes</span>'+btn("new-character","+ Nuevo personaje","primary small"))+
      '<div class="character-layout"><section class="panel character-list-panel"><div class="panel-head"><div><h3>Roster / Character Bible</h3><p>Identidades maestras del proyecto</p></div><span class="pill">'+characters.length+'</span></div><div class="panel-body">'+left+'</div></section>'+
      '<section class="character-editor">'+
      (!selected?'<div class="notice character-intro"><strong>Flujo de identidad:</strong> 1) Crear ficha. 2) Importar o crear una referencia maestra. 3) Bloquear silueta, proporciones, materiales y paleta. 4) Crear solo las poses necesarias. 5) Revisar antes de aprobar.</div>':"")+
      '<section class="panel"><div class="panel-head"><div><h3>'+(selected?"Character Identity Sheet":"Nueva ficha maestra")+'</h3><p>'+(selected?esc(character.id)+" · Actualizado "+fmtDate(character.updatedAt):"Los conceptos iniciales no se consideran canon hasta revisarlos.")+'</p></div><span class="pill '+(approved?"":"orange")+'">'+esc(characterStatusName(character.status))+'</span></div>'+
      '<div class="panel-body"><form id="character-form"><input type="hidden" id="char-id" value="'+esc(character.id)+'"><div class="form-grid">'+
      '<div class="form-group"><label class="field-label">Nombre del personaje *</label><input class="field" id="char-name" required maxlength="70" placeholder="Spaghetti" value="'+esc(character.name)+'"></div>'+
      '<div class="form-group"><label class="field-label">Especie *</label><input class="field" id="char-species" required maxlength="70" placeholder="Criatura de pasta / spaghetti" value="'+esc(character.species)+'"></div>'+
      '<div class="form-group"><label class="field-label">Tipo en el juego</label><select class="select" id="char-kind">'+[["creature","Criatura jugable"],["enemy","Enemigo / jefe"],["npc","NPC"]].map(row=>'<option value="'+row[0]+'" '+(character.kind===row[0]?"selected":"")+'>'+row[1]+'</option>').join("")+'</select></div>'+
      '<div class="form-group"><label class="field-label">Región / comunidad</label><select class="select" id="char-region">'+REGIONS.map(r=>'<option value="'+r[0]+'" '+(character.region===r[0]?"selected":"")+'>'+r[1]+'</option>').join("")+'</select></div>'+
      '<div class="form-group full"><label class="field-label">Rol narrativo / gameplay</label><input class="field" id="char-role" placeholder="Protagonista, defensor, rival..." value="'+esc(character.role)+'"></div>'+
      '<div class="form-group full"><label class="field-label">Identidad en una frase *</label><textarea class="textarea" id="char-identity" required placeholder="Qué lo hace reconocible y distinto de cualquier otro personaje...">'+esc(character.identity)+'</textarea></div>'+
      '<div class="form-group"><label class="field-label">Materiales y superficie</label><textarea class="textarea" id="char-materials" placeholder="Fideos, queso, tomate, tela, metal...">'+esc(character.materials)+'</textarea></div>'+
      '<div class="form-group"><label class="field-label">Silueta maestra</label><textarea class="textarea" id="char-silhouette" placeholder="Forma exterior, proporción general, puntos de lectura...">'+esc(character.silhouette)+'</textarea></div>'+
      '<div class="form-group"><label class="field-label">Anatomía y proporciones</label><textarea class="textarea" id="char-proportions" placeholder="Cabeza, cuerpo, extremidades, relación de tamaños...">'+esc(character.proportions)+'</textarea></div>'+
      '<div class="form-group"><label class="field-label">Rostro, expresión y personalidad</label><textarea class="textarea" id="char-expression" placeholder="Ojos, boca, expresión base, energía...">'+esc(character.expression)+'</textarea></div>'+
      '<div class="form-group full"><label class="field-label">Rasgos distintivos que siempre deben permanecer</label><textarea class="textarea" id="char-signature" placeholder="Marcas, forma de los fideos, accesorio fijo, detalle único...">'+esc(character.signatureFeatures)+'</textarea></div>'+
      '<div class="form-group full"><label class="field-label">Reglas innegociables de diseño</label><textarea class="textarea" id="char-rules" placeholder="No alterar la silueta, no quitar el rasgo principal, mantener proporciones...">'+esc(character.nonNegotiables)+'</textarea></div>'+
      '<div class="form-group"><label class="field-label">Elementos que no deben aparecer</label><textarea class="textarea" id="char-avoid" placeholder="Accesorios, colores, extremidades o cambios no permitidos...">'+esc(character.avoid)+'</textarea></div>'+
      '<div class="form-group"><label class="field-label">Referencia de escala</label><textarea class="textarea" id="char-scale" placeholder="Altura relativa frente a otros personajes...">'+esc(character.scale)+'</textarea></div>'+
      '<div class="form-group"><label class="field-label">Paleta vinculada</label><select class="select" id="char-palette">'+palettes.map(p=>'<option value="'+esc(p.id)+'" '+(p.id===character.paletteId?"selected":"")+'>'+esc(p.name)+'</option>').join("")+'</select></div>'+
      '<div class="form-group"><label class="field-label">Referencia maestra de biblioteca</label><select class="select" id="char-master-asset"><option value="">Sin referencia maestra</option>'+masterAssets.map(a=>'<option value="'+esc(a.id)+'" '+(a.id===character.masterAssetId?"selected":"")+'>'+esc(a.title)+' · '+esc(STATUS[a.status]||a.status)+'</option>').join("")+'</select></div>'+
      '<div class="form-group full"><div class="master-reference">'+(master&&master.image?'<img src="'+imgUrl(master.image)+'" alt="Referencia maestra">':'<div class="master-reference-placeholder">MASTER<br>REFERENCE</div>')+'<div><strong>Referencia maestra</strong><small>'+(master?esc(master.title)+" · "+(master.dimensions?master.dimensions.width+" × "+master.dimensions.height+" px":"Dimensiones sin registrar"):"Elegí un asset existente o importá una imagen de referencia.")+'</small><div class="heading-actions">'+btn("import-character-master",master?"Reemplazar referencia":"Importar referencia maestra","small",(!selected?"disabled":""))+btn("open-character-master","Abrir en biblioteca","small ghost",'data-id="'+esc(master?master.id:"")+'" '+(!master?"disabled":""))+'</div></div></div></div>'+
      '<div class="form-group full"><div class="heading-actions"><button class="btn primary" type="submit">Guardar ficha maestra</button>'+
      (selected?btn("export-character-json","Exportar ficha JSON","small")+btn("export-character-pack","Exportar Character Pack ZIP","small")+btn("export-character-sheet","Exportar hoja visual PNG","small"):"")+
      '</div></div></div></form></div></section>'+
      (selected?'<section class="panel" style="margin-top:14px"><div class="panel-head"><div><h3>Identity Lock / Control de consistencia</h3><p>La aprobación exige referencia maestra y los seis controles.</p></div><span class="pill">'+CHARACTER_CHECKS.filter(row=>character.checks&&character.checks[row[0]]).length+' / 6</span></div><div class="panel-body"><div class="character-check-grid">'+CHARACTER_CHECKS.map(row=>'<label class="check-item"><input type="checkbox" data-character-check="'+row[0]+'" '+(character.checks&&character.checks[row[0]]?"checked":"")+'> '+row[1]+'</label>').join("")+'</div><label class="field-label">Notas de revisión / historial visual</label><textarea class="textarea" id="char-review-notes" placeholder="Qué se validó, qué debe corregirse y por qué...">'+esc(character.reviewNotes||"")+'</textarea><div class="heading-actions" style="margin-top:12px">'+btn("save-character-review","Guardar controles","small")+btn("review-character","Solicitar correcciones","small")+btn("approve-character","Aprobar identidad maestra","primary small")+'</div></div></section>'+
      '<section class="panel" style="margin-top:14px"><div class="panel-head"><div><h3>Pose Library / Variantes controladas</h3><p>Set mínimo recomendado: neutral, ataque, daño y victoria. Evitar hojas con docenas de frames.</p></div>'+btn("add-character-pose","+ Pose personalizada","small")+'</div><div class="panel-body"><div class="pose-grid">'+poses.map(p=>renderCharacterPose(character,p)).join("")+'</div></div></section>':"")+
      '</section></div>';
  }
  function readCharacterForm() {
    return {
      name:$("#char-name").value.trim(),species:$("#char-species").value.trim(),kind:$("#char-kind").value,
      region:$("#char-region").value,role:$("#char-role").value.trim(),identity:$("#char-identity").value.trim(),
      materials:$("#char-materials").value.trim(),silhouette:$("#char-silhouette").value.trim(),
      proportions:$("#char-proportions").value.trim(),expression:$("#char-expression").value.trim(),
      signatureFeatures:$("#char-signature").value.trim(),nonNegotiables:$("#char-rules").value.trim(),
      avoid:$("#char-avoid").value.trim(),scale:$("#char-scale").value.trim(),
      paletteId:$("#char-palette").value,masterAssetId:$("#char-master-asset").value||null
    };
  }
  async function saveCharacter(form) {
    const values=readCharacterForm();
    if(!values.name||!values.species||!values.identity){toast("Completá nombre, especie e identidad.",true);return;}
    const existing=characters.find(c=>c.id===$("#char-id").value);
    const id=existing?existing.id:await uniqueCharacterId(values.name);
    const identityChanged=!!existing&&["name","species","kind","region","role","identity","materials","silhouette","proportions","expression","signatureFeatures","nonNegotiables","avoid","scale","paletteId","masterAssetId"].some(key=>existing[key]!==values[key]);
    const character={
      ...(existing||{}),...values,id,
      status:existing?(existing.status==="approved"&&identityChanged?"revision":existing.status):"draft",
      poses:existing&&existing.poses?existing.poses:defaultCharacterPoses(),
      checks:existing&&existing.checks?existing.checks:{},
      reviewNotes:existing?existing.reviewNotes:"",
      createdAt:existing?existing.createdAt:now(),
      updatedAt:now(),version:(existing&&existing.version||0)+1
    };
    if(existing&&existing.status==="approved"&&identityChanged){delete character.approvedAt;character.reviewNotes=(character.reviewNotes?character.reviewNotes+"\n":"")+"Identity fields changed; approval reset to revision."; }
    await storeRequest("characters","put",character);
    await refreshData();selectedCharacterId=id;
    toast(existing?"Ficha maestra actualizada.":"Personaje creado en Character Workshop.");
    render();
  }
  async function createCharacterPose(poseKey) {
    const character=characters.find(c=>c.id===selectedCharacterId);
    if(!character)return;
    const pose=(character.poses||[]).find(p=>p.key===poseKey);
    if(!pose)return;
    const linked=assets.find(a=>a.id===pose.assetId);
    if(linked){selectedAssetId=linked.id;navigate("library");return;}
    const promptText=characterPrompt(character,pose);
    const assetId=await uniqueAssetId(character.name+"-"+pose.key);
    const asset={
      id:assetId,title:character.name+" · "+pose.title,category:characterCategory(character),
      region:character.region||"global",status:"brief",
      description:"Pose vinculada a la identidad maestra "+character.name+". "+pose.description,
      prompt:promptText,paletteId:character.paletteId||activePaletteId,
      tags:["character-pose",character.id,pose.key],characterId:character.id,poseKey:pose.key,
      dimensions:null,image:null,
      source:{kind:"character-workshop-brief",tool:"DENTOPIA Character Workshop",license:"Pendiente de registrar",prompt:promptText},
      checklist:{silhouette:false,palette:false,scale:false,transparency:false,source:false},
      createdAt:now(),updatedAt:now(),version:1
    };
    pose.assetId=assetId;pose.prompt=promptText;pose.updatedAt=now();character.updatedAt=now();
    await storeRequest("assets","put",asset);await storeRequest("characters","put",character);
    await refreshData();toast("Brief de pose creado y vinculado a "+character.name+".");render();
  }
  async function attachCharacterUpload(file,targetAssetId,attachment) {
    const character=characters.find(c=>c.id===attachment.characterId);
    if(!character)throw new Error("No se encontró el personaje de destino.");
    const pose=attachment.kind==="pose"?(character.poses||[]).find(p=>p.key===attachment.poseKey):null;
    if(attachment.kind==="pose"&&!pose)throw new Error("No se encontró la pose a actualizar.");
    if(file.size>15*1024*1024)throw new Error("El archivo supera el límite de 15 MB.");
    const bitmap=await createImageBitmap(file);
    const width=bitmap.width,height=bitmap.height;
    const blob=file.type==="image/png"?file:await new Promise(resolve=>{
      const canvas=document.createElement("canvas");canvas.width=width;canvas.height=height;
      canvas.getContext("2d").drawImage(bitmap,0,0);canvas.toBlob(resolve,"image/png");
    });
    bitmap.close&&bitmap.close();
    if(!blob)throw new Error("No se pudo convertir la imagen.");
    const title=attachment.kind==="master"?character.name+" · Master Reference":character.name+" · "+pose.title;
    const id=targetAssetId||await uniqueAssetId(title);
    const old=assets.find(a=>a.id===id);
    const asset={
      ...(old||{}),id,title:old?old.title:title,category:characterCategory(character),
      region:character.region||"global",status:old&&old.status==="approved"?"revision":"concept",
      description:old?old.description:"Referencia de personaje vinculada desde Character Workshop.",
      prompt:old?old.prompt:"",paletteId:character.paletteId||activePaletteId,
      tags:[...new Set([...(old&&old.tags||[]),"character-reference",character.id,attachment.kind==="master"?"master-reference":pose.key])],
      characterId:character.id,poseKey:attachment.kind==="pose"?pose.key:null,
      image:blob,dimensions:{width,height},
      source:{...(old&&old.source||{}),kind:"character-workshop-import",tool:"User import",license:old&&old.source&&old.source.license||"Pendiente de registrar",originalFilename:file.name},
      checklist:old&&old.checklist||{},createdAt:old&&old.createdAt||now(),updatedAt:now(),version:(old&&old.version||0)+1
    };
    await storeRequest("assets","put",asset);
    if(attachment.kind==="master")character.masterAssetId=id;
    else{pose.assetId=id;pose.updatedAt=now();}
    character.updatedAt=now();character.status=character.status==="approved"?"revision":character.status;
    await storeRequest("characters","put",character);await refreshData();
    selectedCharacterId=character.id;toast(attachment.kind==="master"?"Referencia maestra importada y vinculada.":"Imagen de pose importada y vinculada.");
    navigate("characters");
  }
  async function saveCharacterReview(action) {
    const character=characters.find(c=>c.id===selectedCharacterId);
    if(!character)return;
    character.checks=character.checks||{};
    $$("[data-character-check]").forEach(input=>character.checks[input.dataset.characterCheck]=input.checked);
    character.reviewNotes=$("#char-review-notes").value;
    character.updatedAt=now();
    if(action==="review-character")character.status="revision";
    if(action==="approve-character"){
      const complete=CHARACTER_CHECKS.every(row=>character.checks[row[0]]);
      const master=assets.find(a=>a.id===character.masterAssetId&&a.image);
      if(!master){toast("No se puede aprobar sin una referencia maestra con imagen.",true);return;}
      if(master.status!=="approved"){toast("Primero aprobá la referencia maestra en Quality Review; después aprobá la identidad del personaje.",true);return;}
      if(!complete){toast("Completá los seis controles de identidad antes de aprobar.",true);return;}
      character.status="approved";character.approvedAt=now();
    }
    await storeRequest("characters","put",character);await refreshData();
    toast(action==="approve-character"?"Identidad maestra aprobada.":"Controles de identidad guardados.");render();
  }
  async function exportCharacterJson() {
    const character=characters.find(c=>c.id===selectedCharacterId);if(!character)return;
    const poseAssets=(character.poses||[]).map(p=>{
      const asset=assets.find(a=>a.id===p.assetId);
      return {...p,asset:asset?{id:asset.id,title:asset.title,status:asset.status,dimensions:asset.dimensions,source:asset.source}:null};
    });
    downloadBlob(new Blob([JSON.stringify({...character,poseAssets},null,2)],{type:"application/json"}),slug(character.name)+"-character.json");
  }
  async function buildCharacterSheetBlob(character) {
    const canvas=document.createElement("canvas");canvas.width=1200;canvas.height=820;
    const ctx=canvas.getContext("2d");
    ctx.fillStyle="#171a15";ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle="#d7ef75";ctx.font="bold 30px system-ui";ctx.fillText("DENTOPIA · CHARACTER MASTER SHEET",40,54);
    ctx.fillStyle="#f2f0e8";ctx.font="bold 27px system-ui";ctx.fillText(character.name,40,105);
    ctx.fillStyle="#aeb7a4";ctx.font="15px system-ui";
    ctx.fillText("Species: "+character.species+"   |   Role: "+(character.role||"—")+"   |   Region: "+regionName(character.region),40,137);
    ctx.fillText("Status: "+characterStatusName(character.status)+"   |   Palette: "+((palettes.find(p=>p.id===character.paletteId)||{}).name||"—"),40,164);
    ctx.fillStyle="#2b3027";ctx.fillRect(35,190,350,570);ctx.fillRect(410,190,755,570);
    ctx.fillStyle="#d7ef75";ctx.font="bold 18px system-ui";ctx.fillText("MASTER REFERENCE",55,225);
    ctx.fillText("POSE LIBRARY",435,225);
    const master=assets.find(a=>a.id===character.masterAssetId&&a.image);
    if(master){
      const bitmap=await createImageBitmap(master.image);
      const scale=Math.min(300/bitmap.width,480/bitmap.height);
      ctx.drawImage(bitmap,55+(300-bitmap.width*scale)/2,250+(480-bitmap.height*scale)/2,bitmap.width*scale,bitmap.height*scale);
      bitmap.close&&bitmap.close();
    }else{ctx.fillStyle="#89917d";ctx.font="14px system-ui";ctx.fillText("Sin referencia maestra",70,480);}
    ctx.fillStyle="#f2f0e8";ctx.font="14px system-ui";
    ctx.fillText((character.identity||"").slice(0,120),55,755);
    const poses=character.poses||[];
    for(let i=0;i<Math.min(poses.length,4);i++){
      const pose=poses[i],x=435+(i%2)*365,y=250+Math.floor(i/2)*250;
      ctx.fillStyle="#1f241d";ctx.fillRect(x,y,335,225);
      ctx.fillStyle="#d7ef75";ctx.font="bold 15px system-ui";ctx.fillText(pose.title,x+14,y+25);
      const asset=assets.find(a=>a.id===pose.assetId&&a.image);
      if(asset){
        const bitmap=await createImageBitmap(asset.image);
        const scale=Math.min(290/bitmap.width,155/bitmap.height);
        ctx.drawImage(bitmap,x+22+(290-bitmap.width*scale)/2,y+42+(155-bitmap.height*scale)/2,bitmap.width*scale,bitmap.height*scale);
        bitmap.close&&bitmap.close();
      }else{ctx.fillStyle="#89917d";ctx.font="12px system-ui";ctx.fillText("Pose pendiente",x+24,y+120);}
      ctx.fillStyle="#aeb7a4";ctx.font="11px system-ui";ctx.fillText((assets.find(a=>a.id===pose.assetId)||{}).status||"Sin asset",x+14,y+210);
    }
    return canvasBlob(canvas);
  }
  async function exportCharacterSheet() {
    const character=characters.find(c=>c.id===selectedCharacterId);if(!character)return;
    const blob=await buildCharacterSheetBlob(character);
    downloadBlob(blob,slug(character.name)+"-character-sheet.png");
  }
  async function exportCharacterPack() {
    const character=characters.find(c=>c.id===selectedCharacterId);if(!character)return;
    const files=[];
    const characterAssets=[character.masterAssetId,...(character.poses||[]).map(p=>p.assetId)].filter(Boolean).map(id=>assets.find(a=>a.id===id)).filter(Boolean);
    const manifest={...character,assets:characterAssets.map(a=>({id:a.id,title:a.title,status:a.status,category:a.category,region:a.region,poseKey:a.poseKey,dimensions:a.dimensions,source:a.source}))};
    files.push({name:"character.json",data:new TextEncoder().encode(JSON.stringify(manifest,null,2))});
    for(const asset of characterAssets){
      if(!asset.image)continue;
      const isMaster=asset.id===character.masterAssetId;
      const pose=(character.poses||[]).find(p=>p.assetId===asset.id);
      const fileName=isMaster?"references/master-reference.png":"poses/"+slug(pose?pose.key:asset.poseKey||asset.id)+".png";
      files.push({name:fileName,data:new Uint8Array(await asset.image.arrayBuffer())});
    }
    const sheet=await buildCharacterSheetBlob(character);
    if(sheet)files.push({name:"character-sheet.png",data:new Uint8Array(await sheet.arrayBuffer())});
    downloadBlob(buildZip(files),slug(character.name)+"-character-pack.zip");
    toast("Character Pack exportado.");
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


  const SPRITE_FACTORY_STYLES = [
    {key:"modern-pixel",name:"Pixel art moderno",label:"DIRECCIÓN ACTUAL",desc:"Pixel clusters limpios, paleta limitada y gran lectura.",prompt:"Modern detailed colorful 2D pixel-art game sprite, crisp pixel clusters aligned to a visible pixel grid, limited harmonious palette, controlled 1-pixel outlines, deliberate highlights and shadows, no antialiasing, no blur."},
    {key:"16bit-rpg",name:"Pixel art 16-bit RPG",label:"RETRO",desc:"Sensación de RPG clásico, formas compactas y sombras por bloques.",prompt:"Classic 16-bit Japanese RPG pixel sprite aesthetic, compact readable silhouette, carefully clustered pixels, restrained 16 to 24 color palette, clear stepped shading, authentic retro game sprite craft."},
    {key:"handheld-pixel",name:"Pixel art portátil",label:"BAJA RESOLUCIÓN",desc:"Pocos colores, masas simples y lectura inmediata.",prompt:"Handheld-era pixel-art game sprite, low-resolution visual design, very economical color count, chunky pixel clusters, simplified readable shapes, intentional dithering only where useful."},
    {key:"hd-pixel",name:"Pixel art HD indie",label:"DETALLADO",desc:"Más detalle y textura, sin perder bordes de píxel.",prompt:"High-definition indie pixel-art character sprite, refined dense pixel clusters, subtle material texture built from pixels, crisp pixel edges, rich but controlled palette, polished professional 2D game asset."},
    {key:"2d-cartoon",name:"Cartoon 2D",label:"NO PIXEL",desc:"Contorno claro, formas redondeadas y sombreado por planos.",prompt:"Polished hand-drawn 2D cartoon game sprite, bold clean ink outline, rounded expressive shapes, flat colors with restrained cel shading, clean contour, professional animation-game character design, not 3D."},
    {key:"2d-cel",name:"Cel-shaded 2D",label:"NO PIXEL",desc:"Volumen gráfico y sombras definidas, estilo animación.",prompt:"Stylized 2D cel-shaded game character sprite, confident clean linework, two or three graphic shadow planes, saturated controlled colors, expressive readable silhouette, traditional 2D animation look, not a 3D render."},
    {key:"2d-painted",name:"Ilustrado 2D",label:"NO PIXEL",desc:"Acabado pintado a mano, textura suave y volumen.",prompt:"Hand-painted 2D fantasy game character sprite, painterly brush texture, warm illustrated lighting, appealing stylized proportions, clean isolated silhouette, polished 2D concept-art finish, not 3D."},
    {key:"2d-vector",name:"Vectorial 2D",label:"NO PIXEL",desc:"Siluetas limpias, colores planos y geometría simple.",prompt:"Clean vector-inspired 2D game sprite, bold simple shapes, smooth precise contours, flat saturated color blocks, minimal gradient shading, strong iconic silhouette, no 3D rendering."}
  ];
  const SPAGHETTI_DOC_PRESET = {
    name:"Spaghetti",species:"Criatura de pasta larga formada por hebras agrupadas",kind:"creature",region:"global",
    role:"Protagonista jugable del primer prototipo de combate",
    identity:"Una criatura fantástica formada por hebras de pasta que se agrupan para formar un cuerpo flexible. Las hebras son su anatomía, no cabello sobre un cuerpo humano.",
    materials:"Pasta cocida; probar acabado satinado moderado frente a mate seco y suave/fresco. Ningún acabado aprobado.",
    silhouette:"Estudiar tres alternativas: nudo vertical de hebras (primera candidata), haz suelto y espiral enrollada. Ninguna silueta está aprobada.",
    proportions:"Probar masa central compacta, cara integrada y extremidades cortas conectadas directamente al cuerpo. Proporciones relativas pendientes de validación.",
    expression:"Curioso, valiente, impulsivo y persistente. Probar dos ojos ovalados y una boca pequeña integrada, sin dar por aprobada su forma.",
    signatureFeatures:"Hebras largas visibles y agrupadas; lectura de criatura de pasta antes que cualquier accesorio.",
    nonNegotiables:"No confundir Spaghetti con Spaghetti Monster. Mantener las hebras como anatomía. No aprobar ninguna propuesta visual sin revisión. La referencia neutral debe gobernar las poses derivadas una vez aprobada.",
    avoid:"No es una versión pequeña, evolución, fragmento, descendiente ni miembro de la especie de Spaghetti Monster. Evitar cuerpo humano con peluca de fideos, cabeza separada, nariz, accesorios, ropa, armas o adornos no aprobados.",
    paletteId:"spaghetti-golden-study-v01",
    palette:[
      ["Pasta Highlight","#FFF0B8"],["Pasta Light","#F6D77A"],["Pasta Base","#DDA642"],
      ["Pasta Shadow","#A96B2D"],["Deep Shadow","#70452B"],["Face Ink","#38251F"]
    ]
  };

  const DENTOPIA_STARTER_ROSTER = [
    SPAGHETTI_DOC_PRESET,
    {
      name:"Ravioli",species:"Criatura de pasta rellena",kind:"creature",region:"global",
      role:"Criatura jugable defensiva; protección y recuperación.",
      identity:"A living ravioli creature whose entire body is one compact square stuffed-pasta pocket. It is a creature of Dentopia, not a plated meal or a human wearing a pasta costume.",
      materials:"Cooked stuffed pasta with a warm golden dough surface, subtle toasted edges and a small controlled glimpse of filling along the crimped seam.",
      silhouette:"Low, broad square body with unmistakably scalloped crimped edges; short simple appendages emerge directly from the ravioli body. The square pasta pocket is the dominant silhouette.",
      proportions:"Body width about 1.15 times its height; low center of gravity; short arms and supports; no separate head, neck or human torso.",
      expression:"Patient, firm, proud and dependable; calm eyes and a determined small mouth integrated into the upper face of the pasta pocket.",
      signatureFeatures:"Square stuffed-pasta body, wavy crimped perimeter, restrained filling detail at the seams, compact defensive stance.",
      nonNegotiables:"The body itself must read as one ravioli. Preserve the square low silhouette and crimped edge. Keep filling detail subtle. No bowl, plate or food serving.",
      avoid:"Do not turn it into a human, pillow, cheese block, dumpling with a separate head or generic square slime. No oversized shield covering the body.",
      paletteId:"dentopia-core-v01"
    },
    {
      name:"Fusilli",species:"Criatura de pasta espiralada",kind:"creature",region:"global",
      role:"Criatura jugable técnica; velocidad y golpes críticos.",
      identity:"A living fusilli pasta creature whose anatomy is built from one compact spiral-ridged pasta form. Its spiral structure is the character's body, not a shell carried by another creature.",
      materials:"Firm cooked fusilli with golden wheat tones, clear curved ridges and warm highlights in the grooves.",
      silhouette:"Compact upright corkscrew or helical pasta body, with a few broad readable spiral turns and tiny integrated appendages. The spiral must remain visible in silhouette.",
      proportions:"Shorter and more compact than Spaghetti; one central coiled body, short arms and lower supports; avoid a long thin noodle shape.",
      expression:"Confident, restless, competitive and slightly unpredictable; alert eyes and a quick mischievous smile.",
      signatureFeatures:"Prominent spiral ridges, compact coiled body and a clear twisted pasta profile.",
      nonNegotiables:"Fusilli must read as a spiral pasta creature, not long spaghetti, a snail or a seashell. Do not obscure the spiral ridges.",
      avoid:"No shell, snail foot, separate human head, loose spaghetti hair, mechanical springs or extra random curls.",
      paletteId:"dentopia-core-v01"
    },
    {
      name:"Soldado Tomate",species:"Criatura tomate",kind:"enemy",region:"global",
      role:"Enemigo introductorio; enseña los fundamentos del combate.",
      identity:"A small disciplined tomato creature serving as a guard soldier in Dentopia. The tomato is the whole body, with visible green calyx leaves and simple, readable soldier equipment.",
      materials:"Smooth ripe tomato skin with controlled red-orange highlights, darker red shadow clusters and fresh green leaf details.",
      silhouette:"Round tomato body with a visible leafy crown, compact stance and simple armor shapes. Recognizable as a tomato even without its equipment.",
      proportions:"Small enemy, approximately the same battle footprint as the playable creatures; round main body and short simple limbs.",
      expression:"Disciplined, proud and slightly clumsy; serious brows and a determined mouth with a hint of comic self-importance.",
      signatureFeatures:"Round tomato body, green calyx leaves, one simple shoulder guard and a small soldier helmet or chest plate.",
      nonNegotiables:"Tomato anatomy must remain obvious. Equipment is secondary and must not hide the tomato shape or leaves. Friendly fantasy tone, not horror.",
      avoid:"No realistic human soldier, no full human body inside a tomato suit, no firearms, no gore, no excessive military equipment.",
      paletteId:"dentopia-core-v01"
    },
    {
      name:"Babosa de Queso",species:"Criatura babosa de queso",kind:"enemy",region:"global",
      role:"Enemigo defensivo y lento; enseña paciencia y ventanas ofensivas.",
      identity:"A slow living creature formed from a broad mass of cheese. It is a fantasy cheese slug with its own personality, not a melted puddle or a worm with a cheese costume.",
      materials:"Dense semi-soft cheese with warm buttery yellow and cream tones, a few tiny holes and restrained glossy highlights.",
      silhouette:"Very wide, low flattened slug body with a rounded front and a smooth tapered rear; almost no separate limbs, with tiny integrated feelers or facial details only.",
      proportions:"Width at least twice the height; low center of gravity; heavy and stable.",
      expression:"Lazy, stubborn and difficult to move; sleepy half-lidded eyes and a stubborn mouth.",
      signatureFeatures:"Wide low cheese-slug silhouette, buttery yellow body, a few subtle cheese holes.",
      nonNegotiables:"Keep the body wide and low. Cheese texture must be controlled and readable, not noisy. Distinguish it from a round meatball.",
      avoid:"No humanoid torso, no legs, no melted cheese puddle, no pizza slice shape, no meatball texture or crown.",
      paletteId:"dentopia-core-v01"
    },
    {
      name:"Duende de Pimienta",species:"Criatura de pimienta y especias",kind:"enemy",region:"global",
      role:"Enemigo rápido; introduce presión y un posible estado de picor.",
      identity:"A tiny mischievous spice goblin native to Dentopia, with a body inspired by a pointed pepper pod and a few clear spice details. It should feel like a creature, not a human dressed as a vegetable.",
      materials:"Firm pepper skin in warm red and orange tones with dark green stem accents; a small dry spice pouch with restrained texture.",
      silhouette:"Small tapered pepper-shaped body, pointed upper tip, short agile arms and feet, narrow profile and a lively forward-leaning stance.",
      proportions:"Noticeably smaller and slimmer than the playable creatures; compact central body with short agile appendages.",
      expression:"Provocative, nervous, cheeky and quick; bright alert eyes and a mischievous grin.",
      signatureFeatures:"Pointed pepper-pod body, green stem accent, tiny spice pouch attached at the side.",
      nonNegotiables:"The pepper shape must form the body. Keep the pouch small and secondary. Preserve a friendly, humorous fantasy look.",
      avoid:"No realistic human goblin with pepper clothing, no horns, no large weapon, no smoke cloud, no flames covering the body.",
      paletteId:"dentopia-core-v01"
    },
    {
      name:"Rey Albóndiga",species:"Criatura albóndiga real",kind:"enemy",region:"global",
      role:"Jefe del Campeonato del Caldero y del primer gran recorrido.",
      identity:"A large robust living meatball king, theatrical and proud. His entire body is a monumental round meatball creature; a recognizable crown and royal cape communicate his status without hiding the round silhouette.",
      materials:"Cooked browned meatball surface with rich toasted-brown pixel clusters, warm caramel highlights and a few restrained tomato-sauce accents.",
      silhouette:"Large heavy near-spherical meatball body, broad royal crown above the body and a short cape falling behind the sides. Strong face sits directly on the meatball surface.",
      proportions:"Boss scale: about 1.7 times the height and width of a normal creature in the same scene. Heavy rounded body, short sturdy limbs, wide stable stance.",
      expression:"Proud, authoritarian, theatrical and self-assured; strong brows, confident eyes and a commanding mouth.",
      signatureFeatures:"Large round meatball body, unmistakable gold crown, short royal cape and restrained sauce accents.",
      nonNegotiables:"This is the King Meatball boss of the first major arc, not the final boss of the whole adventure. Crown, cape and spherical meatball body must remain readable.",
      avoid:"No human king wearing a meatball costume, no humanoid body with a meatball head, no spaghetti monster, no grotesque horror, no huge weapon obscuring the body.",
      paletteId:"dentopia-core-v01"
    }
  ];

  async function seedCharacterRoster() {
    const stored = await storeRequest("characters","getAll");
    const existingNames = new Set(stored.map(character=>slug(character.name)));
    const usedIds = new Set(stored.map(character=>character.id));
    for (const preset of DENTOPIA_STARTER_ROSTER) {
      const key=slug(preset.name);
      if (existingNames.has(key)) continue;
      let id=key,suffix=2;
      while(usedIds.has(id)){id=key+"-"+suffix;suffix++;}
      const character={
        ...preset,id,
        masterAssetId:null,status:"draft",poses:defaultCharacterPoses(),
        checks:{},reviewNotes:"Ficha inicial del roster oficial MVP. Identidad propuesta; requiere diseño maestro y revisión antes de aprobar.",
        createdAt:now(),updatedAt:now(),version:1
      };
      await storeRequest("characters","put",character);
      existingNames.add(key);usedIds.add(id);
    }
  }

  const SPRITE_FACTORY_POSES = {
    neutral:{name:"Neutral / referencia maestra",description:"Neutral idle stance, balanced and relaxed, full body, both feet or supports visible, arms resting naturally, front three-quarter view."},
    attack:{name:"Ataque",description:"Single static attack-impact pose derived from the exact same body and anatomy, a compact clear forward action, no new accessories or powers."},
    hurt:{name:"Daño (opcional)",description:"Small readable hurt reaction derived from the same anatomy, subtle recoil, no deformation and no new details. Optional study only."}
  };
  function spriteFactoryCharacter() {
    if(spriteFactoryCharacterId==="__spaghetti_docs__")return SPAGHETTI_DOC_PRESET;
    return characters.find(c=>c.id===spriteFactoryCharacterId)||SPAGHETTI_DOC_PRESET;
  }
  const SPAGHETTI_SILHOUETTES = {
    "vertical-knot":{name:"A · Nudo vertical",prompt:"A compact, vertical, slightly asymmetrical living bundle of long pasta strands. The strands cross and gather around one integrated central body. The main volume is taller than wide, no separate head or human torso, few clearly grouped strand ends, short strand-built arms and lower supports. Keep the silhouette like an organized living skein, not a humanoid with noodle hair."},
    "loose-bundle":{name:"B · Haz suelto",prompt:"A more expressive, loose bundle of long pasta strands with a wider or balanced central mass, a few large strand ends opening in different directions, deliberate asymmetry, and short appendages emerging from the bundle. Avoid dozens of thin loose noodles, visual noise, hair-like bangs or a human torso. Keep a strong compact central mass."},
    "spiral":{name:"C · Espiral enrollada",prompt:"A dynamic body organized around one broad curved or S-shaped pasta strand flow, with a few connected strands wrapping partially around the central mass. Integrate the face into the body volume and keep appendages simple. It must still read as long pasta creature anatomy, not a decorative coil, fusilli pasta, or a separate spiral shell."}
  };
  const SPAGHETTI_FACES = {
    "expressive":{name:"A · Simple y expresivo",prompt:"Two clearly readable oval eyes with simple pupils directed toward the enemy, plus one small mouth below. Integrate them directly into the upper-front surface of the pasta body. No separate head, no nose, no ears, no teeth and no tongue. It must look embedded in the creature, not like a sticker."},
    "minimal":{name:"B · Ojos pequeños y rostro mínimo",prompt:"Two small simple eyes and an almost imperceptible tiny mouth. Keep attention on the pasta silhouette and use very few facial pixels/shapes. The eyes must still remain readable at the actual battle scale; do not make them so tiny that they disappear."},
    "integrated":{name:"C · Rostro entre las hebras",prompt:"Integrate the eyes and small mouth into a natural open area created by crossed pasta strands, without drawing a separate face patch, mask, head or skin area. Keep every strand away from obscuring the eyes and mouth; the expression must remain clear in a small thumbnail."}
  };
  const SPAGHETTI_MATERIALS = {
    "cooked-satin":{name:"A · Pasta cocida satinada",prompt:"Cooked flexible pasta strands with a smooth warm surface and very restrained satin highlights. Rounded strand volumes, a few clean highlight clusters on upper curves, warm contact shadows where strands overlap. Never oily, wet, candy-like, plastic or metallic."},
    "dry-matte":{name:"B · Pasta seca mate",prompt:"Firm dry uncooked pasta strands with a matte low-reflection finish, subtle value variation and clear firm strand contours. Texture must be very restrained and built from a few deliberate clusters, never pixel noise. Do not resemble wood, cardboard or rigid sticks."},
    "fresh-soft":{name:"C · Pasta fresca suave",prompt:"Soft fresh pasta strands with smooth compact curves, gentle rounded shadows and barely visible soft highlights. Flexible and alive, but not liquid, dough, putty, rubber or gelatin. Individual grouped strands must remain identifiable."}
  };
  function isSpaghettiFactoryCharacter(character) {
    return character.name==="Spaghetti"||character.species===SPAGHETTI_DOC_PRESET.species;
  }
  function spriteFactoryPalette(character) {
    return palettes.find(p=>p.id===spriteFactoryPaletteId)
      ||palettes.find(p=>p.id===character.paletteId)
      ||(isSpaghettiFactoryCharacter(character)?palettes.find(p=>p.id==="spaghetti-golden-study-v01"):palettes.find(p=>p.id===activePaletteId))
      ||palettes[0];
  }
  function spriteFactoryPrompt() {
    const character=spriteFactoryCharacter();
    const style=SPRITE_FACTORY_STYLES.find(s=>s.key===spriteFactoryStyleId)||SPRITE_FACTORY_STYLES[0];
    const pose=SPRITE_FACTORY_POSES[spriteFactoryPose]||SPRITE_FACTORY_POSES.neutral;
    const spaghetti=isSpaghettiFactoryCharacter(character);
    const palette=spriteFactoryPalette(character);
    const paletteText=palette&&palette.colors?palette.colors.map(c=>c.name+" "+c.hex).join(", "):(character.palette||[]).map(c=>c[0]+" "+c[1]).join(", ");
    const silhouette=SPAGHETTI_SILHOUETTES[spriteFactorySilhouette]||SPAGHETTI_SILHOUETTES["vertical-knot"];
    const face=SPAGHETTI_FACES[spriteFactoryFace]||SPAGHETTI_FACES.expressive;
    const material=SPAGHETTI_MATERIALS[spriteFactoryMaterial]||SPAGHETTI_MATERIALS["cooked-satin"];
    const spaghettiAnatomy=spriteFactorySilhouette==="vertical-knot"
      ? "Relative anatomy guide only (not pixel dimensions): total height 100 imaginary units; upper strand contour 0–15; dominant body mass 15–82; lower supports 82–100. Main mass approximately 68–78 units wide, overall maximum width including strands and arms 90–100. These are proportions to guide shape, not canvas dimensions."
      : "Keep one unified central mass with short strand-built appendages and lower supports. No human neck, waist, shoulders, long legs, knees or separated human feet. These are anatomy rules, not pixel dimensions.";
    const identity=[
      "Character: "+character.name+". Species: "+(character.species||"Not specified")+". Role: "+(character.role||"Not specified")+".",
      "Identity: "+(character.identity||"Follow the character brief exactly")+".",
      "Material: "+(spaghetti?material.prompt:(character.materials||"Follow the approved character material"))+".",
      "Silhouette: "+(spaghetti?silhouette.prompt:(character.silhouette||"Follow the character master reference"))+".",
      "Anatomy and proportions: "+(character.proportions||"Preserve the character master proportions")+". "+(spaghetti?spaghettiAnatomy:""),
      "Face and personality: "+(spaghetti?face.prompt:(character.expression||"Keep facial design consistent with the character master"))+".",
      "Signature features: "+(character.signatureFeatures||"Preserve the character identity")+".",
      "Hard rules: "+(character.nonNegotiables||"Do not invent canonical details")+".",
      "Forbidden changes: "+(character.avoid||"No unapproved accessories, clothes, weapons or extra anatomy")+"."
    ].join("\n");
    const spaghettiGuard=spaghetti
      ? "DENTOPIA SPAGHETTI DOCUMENT LOCK (documents 35–42): This playable Spaghetti creature is completely separate from Spaghetti Monster, the gigantic extradimensional final boss. Never depict the monster, its miniature, evolution, relative, fragment or species. Pasta strands form the creature's anatomy; they are not hair on a humanoid body. The selected silhouette, face, material and palette are independent test variables, all remain unapproved proposals. Do not blend the three silhouette candidates into one design. No separate human head, nose, ears, clothing, weapon, hat, shoes or decorative accessories."
      : "Use the current Character Workshop fields as the design brief. Do not invent new canonical identity features.";
    const artState=style.key==="modern-pixel"
      ? "This style matches the current DENTOPIA art-direction decision: modern pixel art. Keep crisp pixels, no blur and no antialiasing."
      : "This is an exploratory style comparison only. It does NOT replace or change DENTOPIA's current modern-pixel-art direction.";
    const base=[
      "Create ONE single full-body 2D game character sprite, centered and isolated, as a visual production concept for DENTOPIA.",
      identity,spaghettiGuard,
      spaghetti?"Selected Spaghetti study variables: "+silhouette.name+"; "+face.name+"; "+material.name+". Do not combine unused candidates.":"",
      "Requested pose: "+pose.name+". "+pose.description,
      "Style under test: "+style.name+". "+style.prompt,
      artState,
      "Palette: "+(palette?palette.name:"Project palette")+": "+paletteText+". Preserve these color roles and HEX values where possible; for non-pixel styles do not change the chosen color family.",
      "Composition: full body visible, facing right toward the enemy in a consistent front three-quarter view, centered with margin, transparent background requested, no cast shadow disconnected from the feet.",
      "Output one static image only. NOT a spritesheet, NOT multiple views, NOT a character lineup, NOT a comic panel, NOT a UI mockup.",
      "No text, captions, logos, signatures or watermark. Do not show a second character.",
      "Maintain the selected silhouette and anatomy in this single image. Optimize for strong readability at small game-sprite scale."
    ].filter(Boolean);
    const reference=assets.find(a=>a.id===spriteFactoryReferenceAssetId&&a.image);
    if(reference)base.push("A visual master reference is attached as Reference Image 1 for reference-capable providers. Preserve the exact same character identity, silhouette, strand layout, face placement, proportions, material and colors. Only change the requested pose or view; do not redesign.");
    if(spriteFactoryExtra.trim())base.push("Additional art direction requested by the user: "+spriteFactoryExtra.trim());
    return base.join("\n\n");
  }

  const SPRITE_FACTORY_PROVIDER_META = {
    aihorde:{name:"AI Horde",note:"Gratis y sin cuenta; GPUs de voluntarios en la nube comunitaria. La cola puede ser extensa.",kind:"free",location:"GPU voluntaria remota"},
    pollinations:{name:"Pollinations API",note:"API actual con clave secreta; el coste depende del modelo y del presupuesto de tu cuenta. Sin clave usa Classic como respaldo limitado.",kind:"api",location:"Servicio remoto Pollinations"},
    cloudflare:{name:"Cloudflare Workers AI",note:"10.000 Neurons diarios en el plan Free; requiere cuenta, Account ID y token.",kind:"daily",location:"Infraestructura Cloudflare"},
    runware:{name:"Runware · FLUX 3 Image Klein",note:"Referencia visual y hasta 20 resultados por llamada. Crédito promocional inicial limitado; después es pago.",kind:"trial",location:"Infraestructura Runware"},
    nvidia:{name:"NVIDIA NIM · FLUX 3 Image Klein",note:"API Preview para desarrollo y pruebas; requiere clave y puede tener límites/indisponibilidad por cuenta.",kind:"prototype",location:"NVIDIA NIM cloud preview"}
  };
  function spriteFactoryProviderConfigured(provider) {
    if(provider==="aihorde"||provider==="pollinations")return true;
    if(provider==="cloudflare")return !!(spriteFactoryCloudflareAccount.trim()&&spriteFactoryCloudflareToken.trim());
    if(provider==="runware")return !!spriteFactoryRunwareApiKey.trim();
    if(provider==="nvidia")return !!spriteFactoryNvidiaApiKey.trim();
    return false;
  }
  function spriteFactoryProviderLabel(provider) {
    return (SPRITE_FACTORY_PROVIDER_META[provider]||{}).name||provider;
  }
  function saveSpriteFactoryBatchState() {
    if(!spriteFactoryBatch)return;
    try{
      const safe={
        ...spriteFactoryBatch,
        jobs:spriteFactoryBatch.jobs.map(job=>({...job,referenceDataUri:undefined}))
      };
      localStorage.setItem("dentopia-asset-studio-sprite-batch",JSON.stringify(safe));
    }catch(error){console.warn("No se pudo guardar el estado del lote localmente.",error);}
  }
  function loadSpriteFactoryBatchState() {
    try{
      const raw=localStorage.getItem("dentopia-asset-studio-sprite-batch");
      if(!raw)return;
      const batch=JSON.parse(raw);
      if(!batch||!Array.isArray(batch.jobs))return;
      spriteFactoryBatch=batch;
      spriteFactoryBatchPaused=!!batch.paused;
      spriteFactoryBatchCancelled=!!batch.cancelled;
      for(const job of batch.jobs){
        if(job.status==="running"||job.status==="waiting"){
          if(job.provider==="aihorde"&&job.requestId){
            job.status="queued";
            job.statusText="Retomando una solicitud existente de AI Horde…";
          }else{
            job.status="failed";
            job.error="La pestaña se cerró durante esta solicitud. Podés reintentarla.";
          }
        }
      }
      saveSpriteFactoryBatchState();
    }catch(error){console.warn("No se pudo recuperar el lote anterior.",error);}
  }
  function spriteFactoryFormatSeconds(value) {
    const n=Math.max(0,Math.floor(Number(value)||0));
    const h=Math.floor(n/3600),m=Math.floor((n%3600)/60),s=n%60;
    if(h)return h+" h "+String(m).padStart(2,"0")+" min";
    if(m)return m+" min "+String(s).padStart(2,"0")+" s";
    return s+" s";
  }
  function spriteFactoryJobElapsed(job) {
    if(!job.startedAt)return "—";
    const end=job.finishedAt||Date.now();
    return spriteFactoryFormatSeconds((end-job.startedAt)/1000);
  }
  function renderSpriteFactoryBatchMonitor() {
    const batch=spriteFactoryBatch;
    if(!batch)return '<div class="batch-empty"><strong>No hay ningún lote iniciado.</strong><small>Elegí proveedores, estilos y cantidad. El Studio mantendrá cada motor en su propia cola.</small></div>';
    const expected=batch.jobs.reduce((sum,j)=>sum+(j.count||0),0);
    const saved=batch.jobs.reduce((sum,j)=>sum+(j.completed||0),0);
    const remote=batch.jobs.reduce((sum,j)=>sum+(j.remoteFinished||0),0);
    const inQueue=batch.jobs.filter(j=>["queued","waiting"].includes(j.status)).length;
    const running=batch.jobs.filter(j=>j.status==="running").length;
    const failed=batch.jobs.filter(j=>["failed","blocked","cancelled"].includes(j.status)).length;
    const done=batch.jobs.filter(j=>j.status==="done").length;
    const reported=batch.jobs.reduce((sum,j)=>sum+Math.max(j.completed||0,j.remoteFinished||0),0);
    const percent=expected?Math.min(100,Math.round(reported/expected*100)):0;
    const state=batch.cancelled?"Cancelado":spriteFactoryBatchPaused?"Pausado (terminan los trabajos activos)":failed&&!running&&!inQueue?"Terminado con errores":done===batch.jobs.length?"Completado":running?"En producción":"En cola";
    const hasActiveJobs=batch.jobs.some(job=>!["done","failed","blocked","cancelled"].includes(job.status));
    const buttons='<div class="heading-actions">'+
      (hasActiveJobs?(spriteFactoryBatchPaused&&!batch.cancelled?btn("factory-resume-batch","▶ Reanudar","small primary"):btn("factory-pause-batch","Ⅱ Pausar nuevos trabajos","small")):"")+
      (hasActiveJobs&&!batch.cancelled?btn("factory-cancel-batch","Cancelar lote","small danger"):"")+
      (failed?btn("factory-retry-batch","↻ Reintentar fallidos / cancelados","small"):"")+
      '</div>';
    const rows=batch.jobs.map(job=>{
      const statusLabels={queued:"Pendiente",waiting:"En cola externa",running:"Procesando",done:"Completado",failed:"Falló",blocked:"Falta configurar",cancelled:"Cancelado"};
      const statusText=job.statusText||statusLabels[job.status]||job.status;
      const poseName=(SPRITE_FACTORY_POSES[job.poseKey]||{}).name||job.poseKey;
      const progress=job.count?Math.min(100,Math.round(Math.max(job.completed||0,job.remoteFinished||0)/job.count*100)):0;
      const queue=job.queuePosition!=null?" · posición #"+job.queuePosition:"";
      const eta=job.waitSeconds!=null?" · ETA aprox. "+spriteFactoryFormatSeconds(job.waitSeconds):"";
      const workers=job.eligibleWorkers!=null?" · "+job.eligibleWorkers+" workers compatibles":"";
      const phase=job.processing?" · "+job.processing+" procesando":"";
      const waiting=job.waiting?" · "+job.waiting+" esperando":"";
      const error=job.error?'<small class="batch-error">'+esc(job.error)+'</small>':"";
      const ref=job.referenceAssetId?" · referencia visual":"";
      const ttl=job.provider==="aihorde"&&job.ttlRemainingSeconds!=null?" · vence en "+spriteFactoryFormatSeconds(job.ttlRemainingSeconds):"";
      const providerMeta=SPRITE_FACTORY_PROVIDER_META[job.provider]||{};
      const modelText=job.lastModel||job.model||"modelo automático";
      const destination=providerMeta.location||"proveedor remoto";
      const workerText=job.lastWorker?" · worker: "+job.lastWorker:"";
      const costText=job.totalCost!=null?" · costo reportado: $"+Number(job.totalCost).toFixed(4):"";
      return '<article class="batch-job '+esc(job.status)+'"><div class="batch-job-top"><div><strong>'+esc(spriteFactoryProviderLabel(job.provider))+'</strong><small>'+esc(destination)+' · '+esc(modelText)+esc(workerText)+esc(costText)+'</small><small>'+esc((SPRITE_FACTORY_STYLES.find(s=>s.key===job.styleKey)||{}).name||job.styleKey)+' · '+esc(poseName)+' · '+job.count+' imágenes'+ref+'</small></div><span class="batch-status '+esc(job.status)+'">'+esc(statusLabels[job.status]||job.status)+'</span></div><div class="batch-progress-track"><span style="width:'+progress+'%"></span></div><div class="batch-job-bottom"><small>'+esc(statusText)+esc(queue)+esc(eta)+esc(workers)+esc(phase)+esc(waiting)+esc(ttl)+'</small><small>'+Math.max(job.completed||0,job.remoteFinished||0)+'/'+job.count+' · '+esc(spriteFactoryJobElapsed(job))+'</small></div>'+error+'</article>';
    }).join("");
    return '<div class="batch-monitor-summary"><div><strong>'+saved+' / '+expected+'</strong><small>imágenes guardadas</small></div><div><strong>'+inQueue+'</strong><small>lotes en espera</small></div><div><strong>'+running+'</strong><small>motores procesando</small></div><div><strong>'+failed+'</strong><small>lotes con error</small></div></div>'+
      '<div class="batch-main-progress"><div><strong>'+esc(state)+'</strong><span>'+percent+'% · '+remote+' resultados reportados por proveedores</span></div><div class="batch-progress-track"><span style="width:'+percent+'%"></span></div></div>'+
      '<div class="batch-controls-row">'+buttons+'<small>Inicio: '+esc(new Date(batch.createdAt).toLocaleString("es-AR"))+' · '+esc(spriteFactoryFormatSeconds((Date.now()-batch.createdAt)/1000))+' transcurridos</small></div>'+
      '<div class="batch-job-list">'+rows+'</div>';
  }
  function updateSpriteFactoryBatchMonitor() {
    const host=$("#factory-batch-monitor");
    if(host)host.innerHTML=renderSpriteFactoryBatchMonitor();
    updateSpriteFactoryBatchEstimate();
  }
  function updateSpriteFactoryBatchEstimate() {
    const host=$("#factory-batch-estimate");
    if(!host)return;
    const providers=$$("[data-factory-provider]").filter(el=>el.checked).map(el=>el.dataset.factoryProvider);
    const count=Math.max(1,Math.min(20,Number($("#factory-batch-count")?.value)||spriteFactoryBatchCount||4));
    const styles=spriteFactoryBatchStyles.length?spriteFactoryBatchStyles.length:1;
    const poses=spriteFactoryBatchPoses.length?spriteFactoryBatchPoses.length:1;
    const total=providers.length*styles*poses*count;
    const notes=[];
    if(providers.includes("aihorde"))notes.push("AI Horde: cada solicitud en cola tiene normalmente 20 min de vigencia; el monitor cancelará cuando la ETA supere la vigencia restante.");
    if(providers.includes("pollinations"))notes.push(spriteFactoryPollinationsApiKey.trim()?"Pollinations API: el límite y coste dependen del modelo y del presupuesto de tu cuenta.":"Pollinations Classic: espera mínima de 45 s entre llamadas por IP.");
    if(providers.includes("cloudflare"))notes.push("Cloudflare: 10.000 Neurons/día compartidos; el máximo real depende del tamaño y pasos.");
    if(providers.includes("runware"))notes.push("Runware: opcional y de pago por uso tras el crédito promocional; confirmarás el lote antes de consumir saldo.");
    if(providers.includes("nvidia"))notes.push("NVIDIA NIM: Preview sin costo para prototipos sujeto a habilitación, cupos y rate limits de la cuenta.");
    host.textContent=total+" imágenes planeadas · "+providers.length+" proveedores · "+styles+" estilos · "+poses+" poses · "+count+" por combinación. "+notes.join(" ");
  }
  function persistBatchAndRefresh() {
    if(!spriteFactoryBatch)return;
    spriteFactoryBatch.updatedAt=Date.now();
    spriteFactoryBatch.paused=spriteFactoryBatchPaused;
    spriteFactoryBatch.cancelled=spriteFactoryBatchCancelled;
    saveSpriteFactoryBatchState();
    updateSpriteFactoryBatchMonitor();
  }
  function sleepSpriteFactory(ms) {return new Promise(resolve=>setTimeout(resolve,ms));}
  async function spriteFactoryBlobToDataUri(blob) {
    return new Promise((resolve,reject)=>{
      const reader=new FileReader();
      reader.onload=()=>resolve(String(reader.result));
      reader.onerror=()=>reject(reader.error||new Error("No se pudo leer la referencia visual."));
      reader.readAsDataURL(blob);
    });
  }
  async function storeSpriteFactoryBatchImage(job,result,index) {
    const blob=result.blob;
    if(!blob||!blob.size)throw new Error("El proveedor devolvió una imagen vacía.");
    if(blob.size>15*1024*1024)throw new Error("La imagen supera el límite de 15 MB.");
    const bitmap=await createImageBitmap(blob);
    const dimensions={width:bitmap.width,height:bitmap.height};
    bitmap.close&&bitmap.close();
    const character=job.character;
    const style=SPRITE_FACTORY_STYLES.find(s=>s.key===job.styleKey)||SPRITE_FACTORY_STYLES[0];
    const pose=SPRITE_FACTORY_POSES[job.poseKey]||SPRITE_FACTORY_POSES.neutral;
    const id=await uniqueAssetId(character.name+"-"+job.poseKey+"-"+job.styleKey+"-"+job.provider+"-"+(index+1));
    const asset={
      id,title:character.name+" · "+pose.name+" · "+style.name+" · "+spriteFactoryProviderLabel(job.provider)+" #"+String(index+1).padStart(2,"0"),
      category:characterCategory(character),region:character.region||"global",status:"concept",
      description:"Sprite Factory Batch · "+style.name+" · "+pose.name+". Candidato visual; no aprobado ni canónico.",
      prompt:job.prompt,paletteId:job.paletteId||character.paletteId||"",
      tags:["sprite-factory","sprite-batch","ai-generated","concept","style-"+job.styleKey,"provider-"+job.provider,"pose-"+job.poseKey,"character-"+slug(character.name)],
      characterId:character.id&&characters.some(c=>c.id===character.id)?character.id:null,
      poseKey:job.poseKey,styleKey:job.styleKey,providerKey:job.provider,
      silhouetteKey:job.silhouetteKey||"",faceKey:job.faceKey||"",materialKey:job.materialKey||"",paletteKey:job.paletteId||"",
      referenceAssetId:job.referenceAssetId||null,
      batchId:spriteFactoryBatch.id,image:blob,dimensions,
      source:{
        kind:"ai-generated",tool:result.provider||spriteFactoryProviderLabel(job.provider),model:result.model||"",
        seed:result.seed||null,worker:result.worker||"",requestId:result.requestId||job.requestId||"",
        endpoint:result.endpoint||"",cost:result.cost??null,style:job.styleKey,
        silhouette:job.silhouetteKey||"",face:job.faceKey||"",material:job.materialKey||"",
        paletteId:job.paletteId||"",referenceAssetId:job.referenceAssetId||null,
        license:result.license||"Revisar las condiciones y licencia del proveedor/modelo antes de uso comercial.",
        prompt:job.prompt,generatedAt:now()
      },
      checklist:{silhouette:false,palette:false,scale:false,transparency:false,source:false},
      reviewNotes:"Candidato recibido en lote. Comparar identidad, silueta, transparencia, escala, pixelado y licencia. No aprobar automáticamente.",
      createdAt:now(),updatedAt:now(),version:1
    };
    await storeRequest("assets","put",asset);
    await refreshData();
    job.lastModel=result.model||job.lastModel||"";
    job.lastWorker=result.worker||job.lastWorker||"";
    if(result.cost!=null)job.totalCost=(Number(job.totalCost)||0)+Number(result.cost);
    job.completed=(job.completed||0)+1;
    job.assetIds=job.assetIds||[];job.assetIds.push(asset.id);
    persistBatchAndRefresh();
    return asset;
  }
  async function requestSpriteFactoryRunwareBatch(job) {
    const remaining=Math.max(0,job.count-(job.completed||0));
    if(!remaining)return;
    const tasks=[];
    const taskUUID=uid();
    const payload={
      taskType:"imageInference",taskUUID,model:"bfl:flux@3-image-klein",
      positivePrompt:job.prompt,width:job.width,height:job.height,
      numberResults:remaining,outputFormat:"PNG",outputType:"base64Data",
      deliveryMethod:"sync",includeCost:true,ttl:86400
    };
    if(job.referenceAssetId){
      const reference=assets.find(a=>a.id===job.referenceAssetId&&a.image);
      if(!reference)throw new Error("La imagen de referencia ya no está en Asset Library.");
      payload.inputs={referenceImages:[await spriteFactoryBlobToDataUri(reference.image)]};
      delete payload.width;delete payload.height; // Reference mode and explicit dimensions are mutually exclusive for this model.
    }
    tasks.push(payload);
    job.status="running";job.statusText="Runware generando "+remaining+" variaciones en una sola solicitud.";
    job.processing=remaining;persistBatchAndRefresh();
    const response=await fetch("https://api.runware.ai/v1",{
      method:"POST",headers:{"Authorization":"Bearer "+spriteFactoryRunwareApiKey.trim(),"Content-Type":"application/json"},
      body:JSON.stringify(tasks)
    });
    const data=await response.json().catch(()=>null);
    if(!response.ok||!data||(!Array.isArray(data.data)||!data.data.length)){
      const errorText=data?.errors?.map(e=>e.message).join("; ")||"Comprobá la API key y los créditos disponibles.";
      throw new Error("Runware respondió "+response.status+": "+errorText);
    }
    const outputs=Array.isArray(data.data)?data.data.filter(x=>x.taskType==="imageInference"||x.imageURL||x.imageBase64):[];
    if(!outputs.length)throw new Error("Runware no devolvió resultados de imagen.");
    for(const output of outputs){
      if(spriteFactoryBatchCancelled)break;
      let blob;
      if(output.imageURL){
        const img=await fetch(output.imageURL,{mode:"cors",credentials:"omit",cache:"no-store"});
        if(!img.ok)throw new Error("Runware generó una imagen, pero no se pudo descargar.");
        blob=await img.blob();
      }else if(output.imageBase64){
        blob=spriteFactoryBlobFromBase64(output.imageBase64,"image/png");
      }else if(output.imageData){
        blob=spriteFactoryBlobFromBase64(output.imageData,"image/png");
      }else continue;
      await storeSpriteFactoryBatchImage(job,{blob,provider:"Runware",model:"bfl:flux@3-image-klein",requestId:output.taskUUID||taskUUID,cost:output.cost,endpoint:"https://api.runware.ai/v1"},job.completed||0);
      job.processing=Math.max(0,remaining-(job.completed||0));persistBatchAndRefresh();
    }
    if(!job.completed)throw new Error("Runware devolvió tareas pero ninguna imagen descargable.");
  }
  async function requestSpriteFactoryHordeBatch(job) {
    const remaining=Math.max(0,job.count-(job.completed||0));
    if(!remaining)return;
    const seed=Math.floor(Math.random()*2147483647);
    if(!job.requestId){
      const body={
        prompt:job.prompt+" ### photorealistic, 3d render, blurry, text, letters, watermark, signature, multiple characters, sprite sheet, antialiased pixels",
        params:{width:job.width,height:job.height,steps:25,cfg_scale:7,seed:String(seed),sampler_name:"k_euler",karras:true,n:remaining},
        nsfw:false,censor_nsfw:true,r2:true,replacement_filter:true
      };
      if(spriteFactoryHordeModel)body.models=[spriteFactoryHordeModel];
      const headers={"Content-Type":"application/json","apikey":spriteFactoryHordeApiKey.trim()||"0000000000","Client-Agent":"DENTOPIA-Asset-Studio:0.4:https://github.com/matibh/Dentopia"};
      const submit=await fetch("https://aihorde.net/api/v2/generate/async",{method:"POST",headers,body:JSON.stringify(body)});
      if(!submit.ok){
        let detail="";try{const payload=await submit.json();detail=payload.message||payload.errors?.[0]?.message||"";}catch(_){}
        throw new Error("AI Horde respondió "+submit.status+". "+detail);
      }
      const accepted=await submit.json();
      if(!accepted.id)throw new Error("AI Horde no devolvió un ID de solicitud.");
      job.requestId=accepted.id;job.requestSeed=seed;job.endpoint="https://aihorde.net/api/v2/generate/async";
      job.status="waiting";job.startedAt=Date.now();job.requestCreatedAt=Date.now();job.ttlDeadline=Date.now()+20*60*1000;
      job.hasBeenAssigned=false;job.statusText="Solicitud aceptada. AI Horde dispone normalmente de 20 minutos de vida en cola; la consulta periódica no renueva ese plazo.";
      persistBatchAndRefresh();
    }
    const headers={"apikey":spriteFactoryHordeApiKey.trim()||"0000000000","Client-Agent":"DENTOPIA-Asset-Studio:0.4:https://github.com/matibh/Dentopia"};
    let check=null;
    while(!spriteFactoryBatchCancelled){
      const poll=await fetch("https://aihorde.net/api/v2/generate/check/"+encodeURIComponent(job.requestId),{headers,cache:"no-store"});
      if(!poll.ok)throw new Error("AI Horde no pudo consultar el trabajo ("+poll.status+"). Es posible que la solicitud haya caducado o haya sido eliminada.");
      check=await poll.json();
      job.queuePosition=check.queue_position??null;
      job.waitSeconds=check.wait_time??null;
      job.waiting=Number(check.waiting)||0;
      job.processing=Number(check.processing)||0;
      job.remoteFinished=Number(check.finished)||0;
      job.eligibleWorkers=check.eligible_workers??null;
      job.isPossible=check.is_possible??null;
      job.mightStall=!!check.might_stall;
      job.hasBeenAssigned=!!job.hasBeenAssigned||job.processing>0||job.remoteFinished>0;
      job.ttlRemainingSeconds=job.hasBeenAssigned?null:Math.max(0,Math.ceil(((job.ttlDeadline||((job.requestCreatedAt||Date.now())+20*60*1000))-Date.now())/1000));
      job.status=job.processing>0?"running":"waiting";
      if(job.processing>0)job.statusText="Un worker ya aceptó parte del lote.";
      else if(check.is_possible===false)job.statusText="No hay worker compatible ahora; la solicitud sigue sujeta a caducidad.";
      else if(check.might_stall)job.statusText="La cola puede estancarse; ETA no confiable.";
      else job.statusText="Esperando worker disponible.";
      persistBatchAndRefresh();
      if(check.done||check.faulted)break;
      if(!job.hasBeenAssigned){
        const eta=Number(check.wait_time);
        const remainingLife=Number(job.ttlRemainingSeconds)||0;
        if((Number.isFinite(eta)&&eta>=remainingLife-30)||remainingLife<=30){
          try{await fetch("https://aihorde.net/api/v2/generate/status/"+encodeURIComponent(job.requestId),{method:"DELETE",headers});}catch(_){}
          throw new Error("AI Horde estima "+(Number.isFinite(eta)?spriteFactoryFormatSeconds(eta):"una espera desconocida")+", pero la solicitud tiene "+spriteFactoryFormatSeconds(remainingLife)+" de vigencia restante. Se canceló para evitar que expire sin generar. Probá un modelo con más workers o priorizá Cloudflare / Runware.");
        }
      }
      await sleepSpriteFactory(2200);
    }
    if(spriteFactoryBatchCancelled){
      try{await fetch("https://aihorde.net/api/v2/generate/status/"+encodeURIComponent(job.requestId),{method:"DELETE",headers});}catch(_){}
      job.status="cancelled";job.statusText="Solicitud cancelada.";return;
    }
    const resultResponse=await fetch("https://aihorde.net/api/v2/generate/status/"+encodeURIComponent(job.requestId),{headers,cache:"no-store"});
    if(!resultResponse.ok)throw new Error("AI Horde terminó sin poder recuperar el resultado ("+resultResponse.status+").");
    const result=await resultResponse.json();
    const generations=Array.isArray(result.generations)?result.generations:[];
    for(const generation of generations){
      if(spriteFactoryBatchCancelled)break;
      if(!generation.img)continue;
      let blob;
      if(String(generation.img).startsWith("data:")){
        const parts=generation.img.split(",");
        const mime=(parts[0].match(/data:([^;]+)/)||[])[1]||"image/png";
        blob=spriteFactoryBlobFromBase64(parts[1],mime);
      }else{
        const img=await fetch(generation.img,{mode:"cors",credentials:"omit",cache:"no-store"});
        if(!img.ok)throw new Error("No se pudo descargar un resultado de AI Horde.");
        blob=await img.blob();
      }
      await storeSpriteFactoryBatchImage(job,{blob,provider:"AI Horde",model:generation.model||spriteFactoryHordeModel||"Automático",seed:generation.seed||job.requestSeed,worker:generation.worker_name||"",requestId:job.requestId,endpoint:job.endpoint},job.completed||0);
    }
    if(check?.faulted||result.faulted)throw new Error(generations.length?"AI Horde entregó resultados parciales y luego marcó el lote como fallido.":"AI Horde marcó el lote como fallido.");
    if(!job.completed)throw new Error("AI Horde terminó sin imágenes descargables.");
  }
  async function requestSpriteFactoryCloudflareBatch(job) {
    for(let i=job.completed||0;i<job.count&&!spriteFactoryBatchCancelled;i++){
      job.status="running";job.statusText="Imagen "+(i+1)+" de "+job.count+" · Cloudflare Workers AI.";
      job.processing=1;persistBatchAndRefresh();
      const result=await requestSpriteFromCloudflare(job.prompt);
      if(spriteFactoryBatchCancelled)break;
      await storeSpriteFactoryBatchImage(job,{...result,provider:"Cloudflare Workers AI"},i);
      job.processing=0;
    }
  }
  async function requestSpriteFactoryPollinationsBatch(job) {
    for(let i=job.completed||0;i<job.count&&!spriteFactoryBatchCancelled;i++){
      let waitMs=spriteFactoryPollinationsApiKey.trim()?0:Math.max(0,45000-(Date.now()-spriteFactoryPollinationsLastRequestAt));
      while(waitMs>0&&!spriteFactoryBatchCancelled){
        const seconds=Math.ceil(waitMs/1000);
        job.status="waiting";job.waitSeconds=seconds;job.statusText="Límite compartido: esperando "+seconds+" s para la siguiente llamada a Pollinations Classic.";
        persistBatchAndRefresh();await sleepSpriteFactory(Math.min(1000,waitMs));
        waitMs=Math.max(0,45000-(Date.now()-spriteFactoryPollinationsLastRequestAt));
      }
      if(spriteFactoryBatchCancelled)break;
      job.status="running";job.statusText="Generando imagen "+(i+1)+" de "+job.count+" en Pollinations Classic.";
      job.waitSeconds=null;persistBatchAndRefresh();
      spriteFactoryPollinationsLastRequestAt=Date.now();
      const result=await requestSpriteFromPollinations(job.prompt,job.width,job.height);
      if(spriteFactoryBatchCancelled)break;
      await storeSpriteFactoryBatchImage(job,{...result,provider:"Pollinations Classic"},i);
    }
  }
  async function requestSpriteFactoryNvidiaBatch(job) {
    for(let i=job.completed||0;i<job.count&&!spriteFactoryBatchCancelled;i++){
      job.status="running";job.statusText="NVIDIA NIM Preview generando imagen "+(i+1)+" de "+job.count+".";
      job.processing=1;persistBatchAndRefresh();
      const response=await fetch("https://ai.api.nvidia.com/v1/genai/black-forest-labs/flux-3-image-klein",{
        method:"POST",
        headers:{"Authorization":"Bearer "+spriteFactoryNvidiaApiKey.trim(),"Content-Type":"application/json","Accept":"application/json"},
        body:JSON.stringify({prompt:job.prompt,width:job.width,height:job.height,steps:28,samples:1})
      });
      const data=await response.json().catch(()=>null);
      if(!response.ok||!data){
        const detail=data?.detail?.[0]?.msg||data?.error||data?.message||"La API de prototipo puede no estar habilitada para esta cuenta/modelo.";
        throw new Error("NVIDIA NIM respondió "+response.status+": "+detail);
      }
      const artifact=data.artifacts?.[0];
      if(!artifact?.base64||artifact.finishReason==="ERROR"||artifact.finishReason==="CONTENT_FILTERED"){
        throw new Error("NVIDIA NIM no generó imagen ("+(artifact?.finishReason||"sin resultado")+").");
      }
      const blob=spriteFactoryBlobFromBase64(artifact.base64,"image/jpeg");
      if(spriteFactoryBatchCancelled)break;
      await storeSpriteFactoryBatchImage(job,{blob,provider:"NVIDIA NIM Preview",model:"black-forest-labs/flux-3-image-klein",endpoint:"https://ai.api.nvidia.com/v1/genai/black-forest-labs/flux-3-image-klein"},i);
      job.processing=0;
    }
  }
  async function processSpriteFactoryBatchJob(job) {
    if(job.status==="done"||job.status==="cancelled")return;
    if(spriteFactoryBatchCancelled){job.status="cancelled";job.statusText="Cancelado antes de iniciar.";persistBatchAndRefresh();return;}
    if(!spriteFactoryProviderConfigured(job.provider)){
      job.status="blocked";
      job.error=job.provider==="cloudflare"?"Ingresá Account ID y token de Cloudflare en la configuración.":job.provider==="runware"?"Ingresá una API key de Runware.":"Ingresá una API key de NVIDIA NIM.";
      job.statusText="Falta configurar el proveedor.";
      persistBatchAndRefresh();return;
    }
    job.status="running";job.startedAt=job.startedAt||Date.now();job.error="";
    job.statusText="Conectando con "+spriteFactoryProviderLabel(job.provider)+"…";persistBatchAndRefresh();
    try{
      if(job.provider==="aihorde")await requestSpriteFactoryHordeBatch(job);
      else if(job.provider==="cloudflare")await requestSpriteFactoryCloudflareBatch(job);
      else if(job.provider==="pollinations")await requestSpriteFactoryPollinationsBatch(job);
      else if(job.provider==="runware")await requestSpriteFactoryRunwareBatch(job);
      else if(job.provider==="nvidia")await requestSpriteFactoryNvidiaBatch(job);
      if(spriteFactoryBatchCancelled){
        job.status="cancelled";job.statusText="Cancelado. Se conservaron los resultados ya recibidos.";
      }else if(job.completed>=job.count){
        job.status="done";job.statusText="Lote finalizado: "+job.completed+" imágenes guardadas.";
      }else{
        job.status="failed";job.error="Se guardaron "+job.completed+" de "+job.count+" imágenes solicitadas.";
        job.statusText="Lote incompleto; podés reintentar solo las imágenes faltantes.";
      }
    }catch(error){
      job.status=spriteFactoryBatchCancelled?"cancelled":"failed";
      job.error=error.message||"Error de proveedor.";
      job.statusText=job.status==="cancelled"?"Cancelado.":"El proveedor no pudo completar este lote.";
    }finally{
      job.processing=0;job.finishedAt=Date.now();persistBatchAndRefresh();
    }
  }
  async function runSpriteFactoryBatchWorkers() {
    if(spriteFactoryBatchRunner||!spriteFactoryBatch)return;
    spriteFactoryBatchRunner=true;
    if(spriteFactoryBatchClock)clearInterval(spriteFactoryBatchClock);
    spriteFactoryBatchClock=setInterval(updateSpriteFactoryBatchMonitor,1000);
    const providers=[...new Set(spriteFactoryBatch.jobs.filter(j=>["queued","waiting","running"].includes(j.status)).map(j=>j.provider))];
    await Promise.all(providers.map(async provider=>{
      const jobs=spriteFactoryBatch.jobs.filter(j=>j.provider===provider);
      const concurrency=provider==="aihorde"?Math.min(4,jobs.length):provider==="runware"?Math.min(2,jobs.length):1;
      let cursor=0;
      const worker=async()=>{
        while(cursor<jobs.length&&!spriteFactoryBatchCancelled){
          while(spriteFactoryBatchPaused&&!spriteFactoryBatchCancelled)await sleepSpriteFactory(1000);
          if(spriteFactoryBatchCancelled)break;
          const job=jobs[cursor++];
          if(["done","cancelled","failed","blocked"].includes(job.status))continue;
          await processSpriteFactoryBatchJob(job);
        }
      };
      await Promise.all(Array.from({length:Math.max(1,concurrency)},()=>worker()));
    }));
    spriteFactoryBatchRunner=false;
    const allTerminal=spriteFactoryBatch.jobs.every(j=>["done","failed","blocked","cancelled"].includes(j.status));
    if(allTerminal&&!spriteFactoryBatchPaused){
      if(spriteFactoryBatchClock){clearInterval(spriteFactoryBatchClock);spriteFactoryBatchClock=null;}
      spriteFactoryBatch.status=spriteFactoryBatchCancelled?"cancelled":"completed";
    }else if(spriteFactoryBatchPaused)spriteFactoryBatch.status="paused";
    else spriteFactoryBatch.status="running";
    persistBatchAndRefresh();
  }
  async function startSpriteFactoryBatch() {
    if(spriteFactoryBatchRunner){toast("Ya hay un lote en ejecución.",true);return;}
    const providers=$$("[data-factory-provider]").filter(el=>el.checked).map(el=>el.dataset.factoryProvider);
    const styles=spriteFactoryBatchStyles.length?spriteFactoryBatchStyles:[spriteFactoryStyleId];
    const poses=spriteFactoryBatchPoses.length?spriteFactoryBatchPoses:[spriteFactoryPose];
    const count=Math.max(1,Math.min(20,Number($("#factory-batch-count")?.value)||4));
    if(!providers.length){toast("Seleccioná al menos un proveedor.",true);return;}
    if(!styles.length){toast("Seleccioná al menos un estilo.",true);return;}
    if(!poses.length){toast("Seleccioná al menos una pose.",true);return;}
    const total=providers.length*styles.length*poses.length*count;
    if(total>120&&!confirm("Vas a encolar "+total+" imágenes. Algunas APIs pueden consumir créditos o tardar bastante. ¿Querés continuar?"))return;
    if(providers.includes("runware")&&spriteFactoryRunwareApiKey.trim()&&!confirm("Runware no es gratuito de forma permanente. Las solicitudes consumirán el saldo de la cuenta asociada a tu API key. El costo depende del modelo y tamaño. ¿Querés incluir Runware en este lote?"))return;
    const character=spriteFactoryCharacter();
    const referenceId=spriteFactoryReferenceAssetId||character.masterAssetId||"";
    const palette=spriteFactoryPalette(character);
    const jobs=[];
    for(const provider of providers){
      for(const styleKey of styles){
        for(const poseKey of poses){
          const previousStyle=spriteFactoryStyleId,previousPose=spriteFactoryPose;
          spriteFactoryStyleId=styleKey;spriteFactoryPose=poseKey;
          const prompt=spriteFactoryPrompt();
          spriteFactoryStyleId=previousStyle;spriteFactoryPose=previousPose;
          jobs.push({
            id:uid(),provider,styleKey,count,width:Number(spriteFactorySize.split("x")[0])||512,height:Number(spriteFactorySize.split("x")[1])||512,
            model:provider==="aihorde"?(spriteFactoryHordeModel||"Automático"):provider==="runware"?"bfl:flux@3-image-klein":provider==="cloudflare"?"@cf/black-forest-labs/flux-1-schnell":provider==="nvidia"?"black-forest-labs/flux-3-image-klein":"sana (Classic)",
            poseKey,silhouetteKey:isSpaghettiFactoryCharacter(character)?spriteFactorySilhouette:"",
            faceKey:isSpaghettiFactoryCharacter(character)?spriteFactoryFace:"",
            materialKey:isSpaghettiFactoryCharacter(character)?spriteFactoryMaterial:"",
            paletteId:palette?palette.id:"",referenceAssetId:referenceId||null,
            prompt,character:{id:characters.some(c=>c.id===spriteFactoryCharacterId)?spriteFactoryCharacterId:null,name:character.name,species:character.species,kind:character.kind,region:character.region,role:character.role,paletteId:character.paletteId},
            status:"queued",statusText:"Pendiente en la cola local.",completed:0,remoteFinished:0,assetIds:[],requestId:null,
            queuePosition:null,waitSeconds:null,createdAt:Date.now()
          });
        }
      }
    }
    spriteFactoryBatch={id:uid(),createdAt:Date.now(),updatedAt:Date.now(),status:"queued",paused:false,cancelled:false,requestedImages:total,jobs};
    spriteFactoryBatchPaused=false;spriteFactoryBatchCancelled=false;
    saveSpriteFactoryBatchState();updateSpriteFactoryBatchMonitor();
    toast("Lote creado: "+total+" imágenes en "+jobs.length+" combinaciones de proveedor, estilo y pose.");
    runSpriteFactoryBatchWorkers();
  }
  function pauseSpriteFactoryBatch() {
    if(!spriteFactoryBatch)return;
    spriteFactoryBatchPaused=true;spriteFactoryBatch.paused=true;spriteFactoryBatch.status="paused";
    persistBatchAndRefresh();toast("Pausados los nuevos trabajos. Los trabajos ya enviados siguen su curso.");
  }
  function resumeSpriteFactoryBatch() {
    if(!spriteFactoryBatch)return;
    spriteFactoryBatchPaused=false;spriteFactoryBatch.paused=false;spriteFactoryBatchCancelled=false;spriteFactoryBatch.cancelled=false;
    for(const job of spriteFactoryBatch.jobs){
      if(job.status==="blocked"&&spriteFactoryProviderConfigured(job.provider)){job.status="queued";job.error="";job.statusText="Configuración disponible; listo para reintentar.";}
    }
    persistBatchAndRefresh();runSpriteFactoryBatchWorkers();toast("Lote reanudado.");
  }
  async function cancelSpriteFactoryBatch() {
    if(!spriteFactoryBatch)return;
    spriteFactoryBatchCancelled=true;spriteFactoryBatch.cancelled=true;spriteFactoryBatchPaused=false;
    for(const job of spriteFactoryBatch.jobs){
      if(job.provider==="aihorde"&&job.requestId&&["running","waiting"].includes(job.status)){
        try{await fetch("https://aihorde.net/api/v2/generate/status/"+encodeURIComponent(job.requestId),{method:"DELETE",headers:{"apikey":spriteFactoryHordeApiKey.trim()||"0000000000","Client-Agent":"DENTOPIA-Asset-Studio:0.4:https://github.com/matibh/Dentopia"}});}catch(_){}
      }
      if(job.status==="queued")job.status="cancelled";
    }
    persistBatchAndRefresh();toast("Cancelación solicitada. Las llamadas síncronas que ya están en curso pueden terminar.");
  }
  function retrySpriteFactoryBatch() {
    if(!spriteFactoryBatch)return;
    spriteFactoryBatchCancelled=false;spriteFactoryBatch.cancelled=false;spriteFactoryBatchPaused=false;spriteFactoryBatch.paused=false;
    for(const job of spriteFactoryBatch.jobs){
      if(["failed","blocked","cancelled"].includes(job.status)&&job.completed<job.count){
        job.status="queued";job.error="";job.statusText="Pendiente de reintento.";job.requestId=null;job.remoteFinished=0;
        job.startedAt=null;job.finishedAt=null;job.queuePosition=null;job.waitSeconds=null;
      }
    }
    persistBatchAndRefresh();runSpriteFactoryBatchWorkers();toast("Se reintentará cada trabajo fallido/configurado.");
  }
  function restoreSpriteFactoryBatch() {
    loadSpriteFactoryBatchState();
    if(!spriteFactoryBatch)return;
    updateSpriteFactoryBatchMonitor();
    if(spriteFactoryBatch.jobs.some(j=>["queued","waiting"].includes(j.status))&&!spriteFactoryBatchPaused&&!spriteFactoryBatchCancelled){
      runSpriteFactoryBatchWorkers();
    }
  }

  function renderSpriteFactory() {
    if(spriteFactoryCharacterId==="__spaghetti_docs__"){
      const existingSpaghetti=characters.find(c=>c.name.toLowerCase()==="spaghetti");
      if(existingSpaghetti)spriteFactoryCharacterId=existingSpaghetti.id;
    }
    const character=spriteFactoryCharacter();
    const isSpaghetti=isSpaghettiFactoryCharacter(character);
    const palette=spriteFactoryPalette(character);
    const spaghettiExists=characters.some(c=>c.name.toLowerCase()==="spaghetti");
    if(!spriteFactoryReferenceAssetId&&character.masterAssetId)spriteFactoryReferenceAssetId=character.masterAssetId;
    const history=assets.filter(a=>(a.tags||[]).includes("sprite-factory"));
    const historyHtml=history.length?'<div class="factory-results-grid">'+history.map(a=>{
      const styleName=(SPRITE_FACTORY_STYLES.find(s=>s.key===a.styleKey)||{}).name||a.styleKey||"Estilo";
      const poseName=(SPRITE_FACTORY_POSES[a.poseKey]||{}).name||a.poseKey||"Pose";
      const linkedCharacter=characters.find(c=>c.id===spriteFactoryCharacterId);
      const canLink=!!linkedCharacter&&(!a.characterId||a.characterId===linkedCharacter.id);
      const linkAction=canLink
        ? (a.poseKey==="neutral"?btn("factory-link-master","Usar como Master","small ghost","data-id=\""+esc(a.id)+"\""):btn("factory-link-pose","Vincular pose","small ghost","data-id=\""+esc(a.id)+"\""))
        : (linkedCharacter?'<small>Creado para otro personaje</small>':btn("factory-create-spaghetti","Crear ficha para vincular","small ghost"));
      const studyMeta=[
        (SPAGHETTI_SILHOUETTES[a.silhouetteKey]||{}).name,
        (SPAGHETTI_FACES[a.faceKey]||{}).name,
        (SPAGHETTI_MATERIALS[a.materialKey]||{}).name,
        (palettes.find(p=>p.id===a.paletteKey)||{}).name
      ].filter(Boolean).join(" · ");
      return '<article class="factory-result-card"><div class="factory-result-image"><img src="'+imgUrl(a.image)+'" alt="'+esc(a.title)+'"></div><div class="factory-result-copy"><strong>'+esc(a.title)+'</strong><small>'+esc(styleName)+' · '+esc(poseName)+' · '+esc((a.source||{}).tool||"")+'</small><small>'+esc(studyMeta)+' · '+esc(a.dimensions?a.dimensions.width+" × "+a.dimensions.height+" px":"Imagen")+' · Concept</small><div class="factory-result-actions">'+btn("open-editor","Pixel Editor","small","data-id=\""+esc(a.id)+"\"")+btn("view-generated-asset","Biblioteca","small ghost","data-id=\""+esc(a.id)+"\"")+btn("factory-add-to-sprite-lab","Usar como frame","small ghost","data-id=\""+esc(a.id)+"\"")+linkAction+'</div></div></article>';
    }).join("")+'</div>':'<div class="empty-state compact"><div class="empty-icon">✦</div><h3>Todavía no hay sprites de prueba</h3><p>Los resultados de todos los proveedores y estilos aparecerán aquí, guardados como Concept.</p></div>';
    const selectedCharacterId=spriteFactoryCharacterId==="__spaghetti_docs__"?"__spaghetti_docs__":spriteFactoryCharacterId;
    const charactersOptions=['<option value="__spaghetti_docs__" '+(selectedCharacterId==="__spaghetti_docs__"?"selected":"")+'>Spaghetti · preset de documentos 35–42</option>'].concat(characters.filter(c=>c.status!=="archived").map(c=>'<option value="'+esc(c.id)+'" '+(selectedCharacterId===c.id?"selected":"")+'>'+esc(c.name)+' · '+esc(c.species||c.kind||"Character")+'</option>')).join("");
    const createDraftButton=!spaghettiExists&&selectedCharacterId==="__spaghetti_docs__"?btn("factory-create-spaghetti","Crear ficha Draft en Character Workshop","small"):"";
    const referenceAssets=assets.filter(a=>a.image&&(!character.id||!a.characterId||a.characterId===character.id));
    const referenceOptions=['<option value="">Sin referencia visual</option>'].concat(referenceAssets.map(a=>'<option value="'+esc(a.id)+'" '+(spriteFactoryReferenceAssetId===a.id?"selected":"")+'>'+esc(a.title)+' · '+esc(a.dimensions?a.dimensions.width+"×"+a.dimensions.height:"imagen")+'</option>')).join("");
    const hordeOptions=['<option value="">Automático · cualquier modelo activo</option>'].concat(spriteFactoryHordeModels.map(m=>'<option value="'+esc(m.name)+'" '+(spriteFactoryHordeModel===m.name?"selected":"")+'>'+esc(m.name)+' · '+Number(m.count||0)+' workers · cola '+Number(m.queued||0)+'</option>')).join("");
    const providerCards=[
      ["aihorde","AI Horde","Gratis, sin cuenta","Cola de voluntarios; 20 min de vida normal por solicitud."],
      ["pollinations","Pollinations Classic","Sin clave · Experimental","Límite compartido; endpoint legado."],
      ["cloudflare","Cloudflare Workers AI","Cuota gratuita diaria","10.000 Neurons/día; requiere token."],
      ["runware","Runware · FLUX 3 Klein","Crédito inicial limitado","Referencia visual; hasta 20 resultados por llamada."],
      ["nvidia","NVIDIA NIM · FLUX 3 Klein","Prototipo sin costo sujeto a acceso","Requiere API key; habilitación del endpoint puede variar."]
    ].map(([id,name,tag,desc])=>'<label class="provider-option"><input type="checkbox" data-factory-provider="'+id+'" '+(spriteFactoryBatchProviders.includes(id)?"checked":"")+'><span><strong>'+name+'</strong><small>'+tag+' · '+desc+'</small></span></label>').join("");
    const styleCards=SPRITE_FACTORY_STYLES.map(s=>'<button type="button" class="factory-style-card '+(spriteFactoryBatchStyles.includes(s.key)?"active":"")+'" data-action="factory-style" data-style="'+esc(s.key)+'"><span class="factory-style-label">'+(spriteFactoryBatchStyles.includes(s.key)?"✓ ":"")+esc(s.label)+'</span><strong>'+esc(s.name)+'</strong><small>'+esc(s.desc)+'</small></button>').join("");
    const poseCards=Object.entries(SPRITE_FACTORY_POSES).map(([key,pose])=>'<label class="provider-option pose-option"><input type="checkbox" data-factory-pose="'+key+'" '+(spriteFactoryBatchPoses.includes(key)?"checked":"")+'><span><strong>'+esc(pose.name)+'</strong><small>'+esc(pose.description)+'</small></span></label>').join("");
    const pollinationsFields='<div class="form-grid provider-credentials"><div class="form-group full"><label class="field-label">Pollinations API key</label><input class="field" type="password" id="factory-pollinations-key" autocomplete="off" value="'+esc(spriteFactoryPollinationsApiKey)+'" placeholder="sk_..."></div><div class="form-group full"><small class="small-text">La API actual necesita una clave secreta para generar imágenes nuevas. Se usa solo desde esta pestaña y no se guarda en el proyecto, backups ni almacenamiento local. La solicitud sale desde tu navegador y la clave puede verse en las herramientas de red de esa misma sesión. El consumo depende del modelo y del presupuesto configurado en tu cuenta; revisá el límite antes de generar lotes.</small></div></div>';
    const cloudflareFields='<div class="form-grid provider-credentials"><div class="form-group"><label class="field-label">Cloudflare Account ID</label><input class="field" id="factory-cf-account" autocomplete="off" spellcheck="false" value="'+esc(spriteFactoryCloudflareAccount)+'" placeholder="Account ID"></div><div class="form-group"><label class="field-label">Cloudflare API token</label><input class="field" type="password" id="factory-cf-token" autocomplete="off" value="'+esc(spriteFactoryCloudflareToken)+'" placeholder="Token Workers AI"></div><div class="form-group full"><small class="small-text">Token solo en memoria de esta pestaña; no se guarda en IndexedDB, backups ni GitHub. FLUX Schnell usa la cuota diaria gratuita antes de requerir un plan pago.</small></div></div>';
    const runwareFields='<div class="form-grid provider-credentials"><div class="form-group full"><label class="field-label">Runware API key</label><input class="field" type="password" id="factory-runware-key" autocomplete="off" value="'+esc(spriteFactoryRunwareApiKey)+'" placeholder="API key de Runware"></div><div class="form-group full"><small class="small-text">Es un servicio pago por uso, no gratuito permanente. El crédito promocional de bienvenida depende de la cuenta (por ejemplo, oferta inicial para correo empresarial). FLUX 3 Klein cuesta aproximadamente USD 0,0012 por imagen 512×512 en ejemplos medidos; el proveedor devuelve el costo real. La key queda solo en memoria de la pestaña, pero la llamada se hace desde tu navegador y es visible en DevTools/red; no la uses en un equipo compartido ni en un Studio público.</small></div></div>';
    const nvidiaFields='<div class="form-grid provider-credentials"><div class="form-group full"><label class="field-label">NVIDIA API key</label><input class="field" type="password" id="factory-nvidia-key" autocomplete="off" value="'+esc(spriteFactoryNvidiaApiKey)+'" placeholder="API key de NVIDIA Developer"></div><div class="form-group full"><small class="small-text">Endpoint Preview para desarrollo. La página del modelo indica prototipo gratuito, pero su disponibilidad pública puede variar por cuenta y modelo; si devuelve 403/404, no se cobrará un plan automáticamente. Esta ruta de Preview solo admite imágenes de ejemplo predefinidas como entrada, no tu imagen maestra. La key se usa desde el navegador y permanece solo en memoria de esta pestaña.</small></div></div>';

    return pageHeading("FÁBRICA DE SPRITES / GENERACIÓN POR LOTES","Fábrica de sprites","Configurá el personaje, elegí cómo querés verlo y generá candidatos para comparar. Después podés elegir una imagen maestra y crear sus poses.",'<span class="pill blue">LOTES · COLAS EN VIVO</span>')+
      '<div class="factory-guide" aria-label="Cómo usar la fábrica">'+
        '<div class="factory-guide-step"><span>1</span><div><strong>Definí la identidad</strong><small>Elegí el personaje y el estilo visual.</small></div></div>'+
        '<div class="factory-guide-step"><span>2</span><div><strong>Elegí los motores</strong><small>Podés empezar con los que no piden clave.</small></div></div>'+
        '<div class="factory-guide-step"><span>3</span><div><strong>Prepará el lote</strong><small>Indicá referencia, poses y cantidad.</small></div></div>'+
        '<div class="factory-guide-step"><span>4</span><div><strong>Compará resultados</strong><small>Elegí una imagen maestra y seguí con Sprite Lab.</small></div></div>'+
      '</div>'+
      '<div class="factory-layout"><section class="factory-controls">'+
        '<section class="panel"><div class="panel-head"><div><h3>01 · Personaje base</h3><p>La generación respetará la ficha y las reglas visuales de este personaje.</p></div><span class="pill">DESIGN LOCK</span></div><div class="panel-body">'+
          '<div class="form-group"><label class="field-label">Personaje</label><select class="select" id="factory-character">'+charactersOptions+'</select></div>'+
          '<div class="factory-identity-summary"><strong>'+esc(character.name)+'</strong><small>'+esc(character.species||"Especie pendiente")+' · '+esc(character.role||"Rol pendiente")+'</small><p>'+esc(character.identity||SPAGHETTI_DOC_PRESET.identity)+'</p><small>Spaghetti Monster sigue siendo un personaje distinto: el prompt prohíbe confundirlos.</small></div>'+
          '<div class="heading-actions" style="margin-top:12px">'+createDraftButton+btn("go-characters","Abrir Character Workshop","small ghost")+'</div>'+
        '</div></section>'+
        '<section class="panel"><div class="panel-head"><div><h3>02 · Estilo visual</h3><p>Elegí uno o varios estilos para comparar. Pixel Art moderno es la dirección visual principal del juego.</p></div><span class="pill">'+spriteFactoryBatchStyles.length+' / '+SPRITE_FACTORY_STYLES.length+' seleccionados</span></div><div class="panel-body"><div class="heading-actions" style="margin-bottom:12px">'+btn("factory-select-all-styles","Seleccionar todos los estilos","small ghost")+'</div><div class="factory-style-grid">'+styleCards+'</div></div></section>'+
        (isSpaghetti
          ? '<section class="panel"><div class="panel-head"><div><h3>03 · Variantes del personaje</h3><p>Controles independientes de los documentos 36–40.</p></div><span class="pill orange">PROPUESTAS</span></div><div class="panel-body"><div class="form-grid">'+
            '<div class="form-group"><label class="field-label">Silueta · doc. 36</label><select class="select" id="factory-silhouette">'+Object.entries(SPAGHETTI_SILHOUETTES).map(([key,v])=>'<option value="'+key+'" '+(spriteFactorySilhouette===key?"selected":"")+'>'+esc(v.name)+'</option>').join("")+'</select></div>'+
            '<div class="form-group"><label class="field-label">Rostro · doc. 38</label><select class="select" id="factory-face">'+Object.entries(SPAGHETTI_FACES).map(([key,v])=>'<option value="'+key+'" '+(spriteFactoryFace===key?"selected":"")+'>'+esc(v.name)+'</option>').join("")+'</select></div>'+
            '<div class="form-group"><label class="field-label">Material · doc. 39</label><select class="select" id="factory-material">'+Object.entries(SPAGHETTI_MATERIALS).map(([key,v])=>'<option value="'+key+'" '+(spriteFactoryMaterial===key?"selected":"")+'>'+esc(v.name)+'</option>').join("")+'</select></div>'+
            '<div class="form-group"><label class="field-label">Paleta · doc. 40</label><select class="select" id="factory-palette">'+palettes.filter(p=>p.id.startsWith("spaghetti-")).map(p=>'<option value="'+esc(p.id)+'" '+(palette&&palette.id===p.id?"selected":"")+'>'+esc(p.name)+'</option>').join("")+'</select></div>'+
          '</div><div class="notice" style="margin-top:12px">Cada combinación queda registrada en el historial. A/B/C siguen siendo estudios no aprobados.</div></div></section>'
          : '<section class="panel"><div class="panel-body"><strong>Identidad de Character Workshop</strong><p class="small-text">Para otros personajes se usan los campos de su ficha maestra. Los selectores especiales de Spaghetti no se aplican.</p></div></section>')+
        '<section class="panel"><div class="panel-head"><div><h3>04 · Motores de generación</h3><p>Activá uno o varios motores. Los que necesiten una cuenta o clave se indicarán por separado.</p></div><span class="pill">MULTI-PROVIDER</span></div><div class="panel-body"><div class="provider-grid">'+providerCards+'</div>'+
          '<div class="heading-actions" style="margin-top:12px">'+btn("factory-select-all-providers","Seleccionar todos los motores","small ghost")+btn("factory-refresh-models","Consultar modelos de AI Horde","small ghost")+'</div>'+
          '<div class="factory-provider-start"><strong>Para empezar con costo controlado</strong><span>AI Horde puede usar tu cuenta gratuita o modo anónimo. Cloudflare depende de su cuota diaria; Pollinations y NVIDIA pueden tener límites, créditos o cargos según tu cuenta y modelo.</span></div>'+
          '<details class="provider-credential-section"><summary>Pollinations API <span>Clave secreta · puede consumir presupuesto</span></summary>'+pollinationsFields+'</details>'+
          '<details class="provider-credential-section"><summary>Cloudflare Workers AI <span>Necesita Account ID y API Token</span></summary>'+cloudflareFields+'</details>'+
          '<details class="provider-credential-section"><summary>Runware · FLUX 3 Image Klein <span>Puede generar costos</span></summary>'+runwareFields+'</details>'+
          '<details class="provider-credential-section"><summary>NVIDIA NIM · FLUX 3 Image Klein Preview <span>Necesita API key</span></summary>'+nvidiaFields+'</details>'+
          '<details class="provider-credential-section"><summary>AI Horde · prioridad y modelo <span>Clave opcional</span></summary><div class="form-group"><label class="field-label">API key gratuita (opcional)</label><input class="field" id="factory-horde-key" type="password" autocomplete="off" value="'+esc(spriteFactoryHordeApiKey)+'" placeholder="Dejá vacío para usar el modo anónimo"><small class="small-text">El modo anónimo funciona sin clave. Una cuenta gratuita puede darte mayor prioridad. La clave queda solo en memoria de esta pestaña.</small></div><div class="heading-actions" style="margin-top:9px"><select class="select" id="factory-horde-model">'+hordeOptions+'</select><small class="small-text">'+esc(spriteFactoryHordeStatus)+'</small></div></details>'+
          '<div class="notice factory-provider-note">AI Horde es voluntario y gratuito. Pollinations requiere la clave para generar imágenes nuevas con su API actual. Cloudflare y NVIDIA dependen de las cuotas, permisos y condiciones vigentes de cada cuenta. Las claves se introducen en esta pestaña, no en GitHub.</div>'+
        '</div></section>'+
        '<section class="panel"><div class="panel-head"><div><h3>05 · Referencia y salida</h3><p>Definí la imagen guía, las poses y el tamaño de cada candidato.</p></div><span class="pill blue">REFERENCE LOCK</span></div><div class="panel-body"><div class="form-grid">'+
          '<div class="form-group full"><label class="field-label">Imagen maestra / referencia</label><select class="select" id="factory-reference">'+referenceOptions+'</select><small class="small-text">Runware FLUX 3 Image Klein recibe la imagen como referencia. AI Horde, Cloudflare y Pollinations Classic usan solo texto. NVIDIA NIM Preview solo acepta imágenes de ejemplo predefinidas, no este archivo.</small></div>'+
          '<div class="form-group full"><label class="field-label">Poses para generar juntas</label><div class="heading-actions" style="margin:8px 0">'+btn("factory-select-all-poses","Seleccionar Neutral + Attack + Hurt","small ghost")+'</div><div class="provider-grid">'+poseCards+'</div><small class="small-text">Cada pose genera imágenes individuales con las mismas reglas de identidad y referencia. Después podés elegir un Neutral y un Attack para componer la hoja.</small></div>'+
          '<div class="form-group"><label class="field-label">Cantidad por proveedor / estilo</label><input class="field" id="factory-batch-count" type="number" min="1" max="20" value="'+spriteFactoryBatchCount+'"><small class="small-text">1 a 20 imágenes por combinación.</small></div>'+
          '<div class="form-group"><label class="field-label">Tamaño</label><select class="select" id="factory-size"><option value="512x512" '+(spriteFactorySize==="512x512"?"selected":"")+'>512 × 512</option><option value="768x768" '+(spriteFactorySize==="768x768"?"selected":"")+'>768 × 768</option><option value="768x512" '+(spriteFactorySize==="768x512"?"selected":"")+'>768 × 512</option></select></div>'+
          '<div class="form-group"><label class="field-label">Instrucciones adicionales</label><textarea class="textarea" id="factory-extra" rows="3" placeholder="Ej. silueta más compacta, conservar la cara...">'+esc(spriteFactoryExtra)+'</textarea></div>'+
        '</div><details class="factory-prompt-details"><summary>Ver el prompt completo <span>Se construye automáticamente con la ficha y los ajustes elegidos.</span></summary><div class="factory-prompt-head"><strong>Prompt que recibirán los motores</strong><div class="heading-actions">'+btn("factory-copy-prompt","Copiar prompt","small ghost")+btn("factory-download-prompt","Descargar TXT","small ghost")+'</div></div><pre class="factory-prompt-preview" id="factory-prompt-preview">'+esc(spriteFactoryPrompt())+'</pre></details>'+
          '<div class="batch-estimate" id="factory-batch-estimate">Seleccioná proveedores y estilos para calcular la cantidad.</div>'+
          '<div class="factory-generation-bar"><div><strong>¿Todo listo?</strong><small>Los motores seleccionados trabajan en paralelo. Mantené esta pestaña abierta para ver el avance.</small></div><button class="btn primary" data-action="factory-start-batch">✦ Generar lote</button></div>'+
        '</div></section></section>'+
        '<section class="panel factory-batch-panel"><div class="panel-head"><div><h3>06 · Lotes en marcha</h3><p>Acá vas a ver qué motor está trabajando, cuánto lleva, qué falta y cuántas imágenes se guardaron.</p></div><span class="pill blue">LIVE MONITOR</span></div><div class="panel-body"><div id="factory-batch-monitor">'+renderSpriteFactoryBatchMonitor()+'</div></div></section></div>'+
      '<section class="panel factory-specialist-panel"><div class="panel-head"><div><h3>08 · Motores especializados de pixel art</h3><p>SpriteAI crea la identidad del personaje; Sprite Fusion explora y edita sprites usando una referencia visual.</p></div><span class="pill blue">PIXEL ART 32×32</span></div><div class="panel-body">'+
          '<div class="notice">Las claves se guardan como Secrets en Cloudflare Worker. El navegador solo conoce la URL del Worker; nunca recibe las API keys de los proveedores.</div>'+
          '<div class="form-grid"><div class="form-group full"><label class="field-label">URL del Worker seguro de DENTOPIA</label><input class="field" id="factory-proxy-url" value="'+esc(spriteFactoryProxyUrl)+'" placeholder="https://dentopia-sprite-proxy.tu-cuenta.workers.dev"><small class="small-text">Desplegá el Worker incluido en el repositorio y cargá allí SPRITEAI_API_KEY y SPRITE_FUSION_API_KEY como Secrets.</small></div></div>'+
          '<div class="heading-actions" style="margin:12px 0"><button class="btn small" data-action="factory-check-proxy">Verificar conexión</button><span class="small-text" id="factory-specialist-status">'+esc(spriteFactoryProxyStatus)+'</span></div>'+
          '<div class="specialist-actions"><div class="specialist-action-card"><strong>SpriteAI · identidad del personaje</strong><p>Genera cuatro alternativas del personaje seleccionado, en pixel art de 32 px. Consulta el precio antes de generar.</p><button class="btn primary" data-action="factory-spriteai-generate">✦ Generar 4 candidatos con SpriteAI</button></div>'+
          '<div class="specialist-action-card"><strong>Sprite Fusion · exploración y poses</strong><p>Genera doce candidatos del personaje seleccionado o edita su referencia para crear una pose Attack conservando su identidad.</p><div class="heading-actions"><button class="btn primary" data-action="factory-spritefusion-generate">✦ Generar 12 candidatos</button><button class="btn" data-action="factory-spritefusion-attack">↗ Crear Attack desde referencia</button></div></div></div>'+
          '<div class="specialist-roster-action"><div><strong>Producción inicial · roster MVP completo</strong><p>Prepara cuatro candidatos de Spaghetti, Ravioli, Fusilli, Soldado Tomate, Babosa de Queso, Duende de Pimienta y Rey Albóndiga. Primero cotiza todos los packs y muestra el costo total; después genera uno por uno y guarda los resultados como Concept.</p></div><button class="btn primary" data-action="factory-spriteai-roster">✦ Generar candidatos de todo el roster</button></div>'+
        '</div></section>'+
      '<section class="panel factory-history"><div class="panel-head"><div><h3>07 · Candidatos generados</h3><p>Revisá las imágenes, elegí tus favoritas y enviá las seleccionadas al Character Workshop o al Sprite Lab.</p></div><span class="pill">'+history.length+' resultados recientes</span></div><div class="panel-body">'+historyHtml+'</div></section>';
  }
  function setSpriteFactoryStatus(message) {
    spriteFactoryStatus=message;
    const el=$("#factory-status");
    if(el)el.textContent=message;
  }
  async function loadSpriteFactoryModels() {
    spriteFactoryHordeStatus="Consultando modelos con workers activos…";
    const status=$("#factory-status");if(status)status.textContent=spriteFactoryHordeStatus;
    try{
      const response=await fetch("https://aihorde.net/api/v2/status/models",{method:"GET",headers:{"apikey":spriteFactoryHordeApiKey.trim()||"0000000000","Client-Agent":"DENTOPIA-Asset-Studio:0.4:https://github.com/matibh/Dentopia"},cache:"no-store"});
      if(!response.ok)throw new Error("AI Horde respondió "+response.status);
      const data=await response.json();
      spriteFactoryHordeModels=Array.isArray(data)?data.filter(m=>Number(m.count)>0).sort((a,b)=>Number(b.count)-Number(a.count)).slice(0,80):[];
      spriteFactoryHordeStatus=spriteFactoryHordeModels.length?("Modelos activos: "+spriteFactoryHordeModels.length+". La disponibilidad puede cambiar."):"No hay workers activos en el listado; se puede intentar el modo automático.";
      if(spriteFactoryHordeModel&&!spriteFactoryHordeModels.some(m=>m.name===spriteFactoryHordeModel))spriteFactoryHordeModel="";
    }catch(error){
      spriteFactoryHordeModels=[];
      spriteFactoryHordeStatus="No se pudo consultar la lista de modelos (CORS o servicio). El modo automático puede seguir funcionando.";
    }
    render();
  }
  function spriteFactoryBlobFromBase64(base64,mimeType) {
    const binary=atob(base64);
    const bytes=new Uint8Array(binary.length);
    for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);
    return new Blob([bytes],{type:mimeType||"image/jpeg"});
  }
  async function requestSpriteFromHorde(promptText,width,height) {
    const seed=Math.floor(Math.random()*2147483647);
    const authKey=spriteFactoryHordeApiKey.trim()||"0000000000";
    const body={
      prompt:promptText+" ### photorealistic, 3d render, blurry, text, letters, watermark, signature, multiple characters, sprite sheet, antialiased pixels",
      params:{width,height,steps:25,cfg_scale:7,seed:String(seed),sampler_name:"k_euler",karras:true,n:1},
      nsfw:false,censor_nsfw:true,r2:true,replacement_filter:true
    };
    if(spriteFactoryHordeModel)body.models=[spriteFactoryHordeModel];
    const headers={"Content-Type":"application/json","apikey":authKey,"Client-Agent":"DENTOPIA-Asset-Studio:0.6:https://github.com/matibh/Dentopia"};
    const submit=await fetch("https://aihorde.net/api/v2/generate/async",{method:"POST",headers,body:JSON.stringify(body)});
    if(!submit.ok){
      let message="AI Horde respondió "+submit.status;
      try{const data=await submit.json();message+=" · "+(data.message||data.errors?.[0]?.message||"No se pudo iniciar la solicitud.");}catch(_){}
      throw new Error(message);
    }
    const queued=await submit.json();
    if(!queued.id)throw new Error("AI Horde no devolvió un ID de generación.");
    const started=Date.now();
    let check=null;
    while(Date.now()-started<300000){
      await new Promise(resolve=>setTimeout(resolve,2400));
      const poll=await fetch("https://aihorde.net/api/v2/generate/check/"+encodeURIComponent(queued.id),{headers:{"apikey":authKey,"Client-Agent":headers["Client-Agent"]},cache:"no-store"});
      if(!poll.ok)throw new Error("No se pudo consultar la cola de AI Horde ("+poll.status+").");
      check=await poll.json();
      const queue=check.queue_position!=null?" · posición en cola "+check.queue_position:"";
      const estimate=check.wait_time!=null?" · espera estimada "+Math.ceil(check.wait_time)+" s":"";
      setSpriteFactoryStatus((check.done?"Generación terminada. Recuperando imagen…":"AI Horde está trabajando"+queue+estimate));
      if(check.faulted)throw new Error("AI Horde marcó el trabajo como fallido. Probá otro modelo o reducí el tamaño.");
      if(check.done)break;
    }
    if(!check||!check.done)throw new Error("La cola de AI Horde superó los cinco minutos. Podés volver a intentar con otro modelo.");
    const resultResponse=await fetch("https://aihorde.net/api/v2/generate/status/"+encodeURIComponent(queued.id),{headers:{"apikey":authKey,"Client-Agent":headers["Client-Agent"]},cache:"no-store"});
    if(!resultResponse.ok)throw new Error("No se pudo recuperar el resultado de AI Horde ("+resultResponse.status+").");
    const result=await resultResponse.json();
    const generation=result.generations&&result.generations[0];
    if(!generation||!generation.img)throw new Error("AI Horde terminó sin devolver una imagen.");
    let blob;
    if(String(generation.img).startsWith("data:")){
      const parts=generation.img.split(",");
      const mime=(parts[0].match(/data:([^;]+)/)||[])[1]||"image/png";
      blob=spriteFactoryBlobFromBase64(parts[1],mime);
    }else{
      const imageResponse=await fetch(generation.img,{mode:"cors",credentials:"omit",cache:"no-store"});
      if(!imageResponse.ok)throw new Error("No se pudo descargar la imagen generada desde el worker.");
      blob=await imageResponse.blob();
    }
    return {blob,provider:"AI Horde",model:generation.model||spriteFactoryHordeModel||"Auto (worker asignado)",seed:generation.seed||seed,worker:generation.worker_name||"",requestId:queued.id,endpoint:"https://aihorde.net/api/v2/generate/async"};
  }
  async function requestSpriteFromPollinations(promptText,width,height) {
    const seed=Math.floor(Math.random()*2147483647);
    const apiKey=spriteFactoryPollinationsApiKey.trim();
    if(apiKey){
      const prompt=promptText+" Create one single isolated 2D game sprite, not a spritesheet.";
      const url=new URL("https://gen.pollinations.ai/image/"+encodeURIComponent(prompt));
      url.searchParams.set("model","black-forest-labs/flux.1-schnell");
      url.searchParams.set("width",String(width));url.searchParams.set("height",String(height));url.searchParams.set("seed",String(seed));
      const response=await fetch(url.toString(),{method:"GET",headers:{"Authorization":"Bearer "+apiKey},mode:"cors",credentials:"omit",cache:"no-store"});
      if(!response.ok){
        let detail="";try{detail=(await response.text()).slice(0,300);}catch(_){}
        throw new Error("Pollinations API respondió "+response.status+". "+(detail||"Revisá la clave, el presupuesto y los permisos del modelo."));
      }
      const type=(response.headers.get("content-type")||"").toLowerCase();
      if(!type.startsWith("image/"))throw new Error("Pollinations API no devolvió un archivo de imagen.");
      return {blob:await response.blob(),provider:"Pollinations API",model:"black-forest-labs/flux.1-schnell",seed,endpoint:url.toString(),requestId:""};
    }
    const url=new URL("https://image.pollinations.ai/prompt/"+encodeURIComponent(promptText+" Create one single isolated 2D game sprite, not a spritesheet."));
    url.searchParams.set("width",String(width));url.searchParams.set("height",String(height));url.searchParams.set("seed",String(seed));
    const response=await fetch(url.toString(),{method:"GET",mode:"cors",credentials:"omit",cache:"no-store"});
    if(!response.ok){
      const detail=response.status===429||response.status===402?"Se alcanzó un límite de uso. Pollinations Classic limita la frecuencia por IP.":"";
      throw new Error("Pollinations Classic respondió "+response.status+". "+detail);
    }
    const type=(response.headers.get("content-type")||"").toLowerCase();
    if(!type.startsWith("image/"))throw new Error("Pollinations Classic no devolvió un archivo de imagen.");
    return {blob:await response.blob(),provider:"Pollinations Classic (fallback)",model:"sana (Classic)",seed,endpoint:url.toString(),requestId:""};
  }
  async function requestSpriteFromCloudflare(promptText) {
    const account=spriteFactoryCloudflareAccount.trim(),token=spriteFactoryCloudflareToken.trim();
    if(!account||!token)throw new Error("Completá el Account ID y el token personal de Cloudflare.");
    const endpoint="https://api.cloudflare.com/client/v4/accounts/"+encodeURIComponent(account)+"/ai/run/@cf/black-forest-labs/flux-1-schnell";
    const seed=Math.floor(Math.random()*2147483647);
    const response=await fetch(endpoint,{method:"POST",headers:{"Authorization":"Bearer "+token,"Content-Type":"application/json"},body:JSON.stringify({prompt:promptText,steps:4,seed})});
    const data=await response.json().catch(()=>null);
    if(!response.ok||!data||data.success===false){
      const reason=data&&data.errors&&data.errors[0]?data.errors[0].message:"Revisá el token, los permisos, la cuota gratuita y la configuración de acceso.";
      throw new Error("Cloudflare Workers AI respondió "+response.status+". "+reason);
    }
    const encoded=data.result&&data.result.image;
    if(!encoded)throw new Error("Cloudflare no devolvió el campo result.image.");
    return {blob:spriteFactoryBlobFromBase64(encoded,"image/jpeg"),provider:"Cloudflare Workers AI",model:"@cf/black-forest-labs/flux-1-schnell",seed,endpoint,requestId:""};
  }
  async function requestSpriteFromNvidia(promptText,width,height) {
    const apiKey=spriteFactoryNvidiaApiKey.trim();
    if(!apiKey)throw new Error("Completá la API key de NVIDIA.");
    const endpoint="https://ai.api.nvidia.com/v1/genai/black-forest-labs/flux-3-image-klein";
    const seed=Math.floor(Math.random()*2147483647);
    const response=await fetch(endpoint,{method:"POST",headers:{"Authorization":"Bearer "+apiKey,"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify({prompt:promptText,width,height,steps:28,samples:1,seed})});
    const data=await response.json().catch(()=>null);
    if(!response.ok||!data){
      const detail=data?.detail?.[0]?.msg||data?.error||data?.message||"Comprobá el acceso de prueba, el modelo y los límites de la cuenta.";
      throw new Error("NVIDIA NIM respondió "+response.status+": "+detail);
    }
    const artifact=data.artifacts?.[0];
    if(!artifact?.base64||artifact.finishReason==="ERROR"||artifact.finishReason==="CONTENT_FILTERED")throw new Error("NVIDIA NIM no generó imagen ("+(artifact?.finishReason||"sin resultado")+").");
    return {blob:spriteFactoryBlobFromBase64(artifact.base64,"image/jpeg"),provider:"NVIDIA NIM Preview",model:"black-forest-labs/flux-3-image-klein",seed,endpoint,requestId:""};
  }

  async function spriteFactoryProxyFetch(provider,path,options={}) {
    const base=spriteFactoryProxyUrl.trim().replace(/\/$/,"");
    if(!base)throw new Error("Configurá primero la URL del Worker seguro de DENTOPIA.");
    const response=await fetch(base+"/"+provider+path,{method:options.method||"GET",headers:{"Content-Type":"application/json",...(options.headers||{})},body:options.body?JSON.stringify(options.body):undefined,cache:"no-store"});
    if(!response.ok){
      const raw=await response.text().catch(()=>"");
      let detail=raw;try{const data=JSON.parse(raw);detail=data.error?.message||data.message||data.error||raw;}catch(_){}
      throw new Error((provider==="spriteai"?"SpriteAI: ":"Sprite Fusion: ")+response.status+" · "+String(detail).slice(0,260));
    }
    return response;
  }
  async function spriteFactoryFetchMedia(url) {
    const base=spriteFactoryProxyUrl.trim().replace(/\/+$/,"");
    if(!base)throw new Error("Falta la URL del Worker seguro.");
    const response=await fetch(base+"/media?url="+encodeURIComponent(url),{cache:"no-store"});
    if(!response.ok)throw new Error("No se pudo descargar el archivo de imagen ("+response.status+").");
    return response.blob();
  }
  async function checkSpriteFactoryProxy() {
    spriteFactoryProxyStatus="Verificando conexión segura…";const el=$("#factory-specialist-status");if(el)el.textContent=spriteFactoryProxyStatus;
    try{
      const base=spriteFactoryProxyUrl.trim().replace(/\/$/,"");if(!base)throw new Error("Pegá la URL de tu Cloudflare Worker.");
      const response=await fetch(base+"/health",{cache:"no-store"});
      const data=await response.json();if(!response.ok||!data.ok)throw new Error(data.message||"El Worker no respondió correctamente.");
      spriteFactoryProxyStatus="Worker conectado · SpriteAI "+(data.providers?.spriteai?"configurado":"sin clave")+" · Sprite Fusion "+(data.providers?.spritefusion?"configurado":"sin clave")+".";
      if(el)el.textContent=spriteFactoryProxyStatus;toast(spriteFactoryProxyStatus,!data.providers?.spriteai&&!data.providers?.spritefusion);
      return data;
    }catch(error){spriteFactoryProxyStatus=error.message||"No se pudo conectar con el Worker.";if(el)el.textContent=spriteFactoryProxyStatus;toast(spriteFactoryProxyStatus,true);throw error;}
  }
  function spriteFactoryShortSpecialistPrompt(poseKey) {
    const character=spriteFactoryCharacter(),spaghetti=isSpaghettiFactoryCharacter(character);
    const silhouette=SPAGHETTI_SILHOUETTES[spriteFactorySilhouette]||SPAGHETTI_SILHOUETTES["vertical-knot"];
    const face=SPAGHETTI_FACES[spriteFactoryFace]||SPAGHETTI_FACES.expressive;
    const material=SPAGHETTI_MATERIALS[spriteFactoryMaterial]||SPAGHETTI_MATERIALS["cooked-satin"];
    const pose=SPRITE_FACTORY_POSES[poseKey||spriteFactoryPose]||SPRITE_FACTORY_POSES.neutral;
    const palette=spriteFactoryPalette(character);
    const text=[
      "Create one full-body 2D game sprite of "+character.name+".",
      spaghetti?"A living creature made entirely from grouped long spaghetti strands; pasta is its anatomy, never hair on a humanoid. "+silhouette.prompt+" "+face.prompt+" "+material.prompt:"Follow this exact character identity: "+(character.identity||"preserve the character design")+". Silhouette: "+(character.silhouette||"preserve existing proportions")+".",
      "Pose: "+pose.description,
      "Modern polished pixel art, true 32x32 pixel grid, crisp pixel clusters, limited colors, clean outline, no antialiasing, no blur, transparent or plain isolated background.",
      "Front three-quarter view facing right. Full body centered and readable. No text, watermark, extra characters, spritesheet, grid or multiple views.",
      "Strictly preserve the same anatomy and identity. Preserve signature items explicitly named in this character brief; do not add unlisted clothes, weapons, accessories or extra limbs.",
      spaghetti?"This playable Spaghetti is NOT Spaghetti Monster. Never depict the gigantic extradimensional final boss.":""
    ];
    if(palette&&palette.colors)text.push("Color family: "+palette.colors.map(c=>c.hex).join(", ")+".");
    if(spriteFactoryExtra.trim())text.push("Additional direction: "+spriteFactoryExtra.trim());
    return text.filter(Boolean).join(" ").slice(0,990);
  }
  async function spriteFactorySaveExternalAsset(blob,meta) {
    if(!blob||!blob.size)throw new Error("El proveedor devolvió una imagen vacía.");
    if(blob.size>15*1024*1024)throw new Error("La imagen supera el límite de importación de 15 MB.");
    const character=spriteFactoryCharacter(),style=SPRITE_FACTORY_STYLES.find(x=>x.key===spriteFactoryStyleId)||SPRITE_FACTORY_STYLES[0];
    const bitmap=await createImageBitmap(blob),dimensions={width:bitmap.width,height:bitmap.height};bitmap.close&&bitmap.close();
    const id=await uniqueAssetId(character.name+"-"+(meta.poseKey||spriteFactoryPose)+"-"+meta.provider);
    const characterId=characters.some(c=>c.id===spriteFactoryCharacterId)?spriteFactoryCharacterId:null;
    const asset={
      id,title:character.name+" · "+(meta.title||"Candidato")+" · "+(meta.providerLabel||meta.provider),
      category:characterCategory(character),region:character.region||"global",status:"concept",
      description:"Sprite Factory · proveedor especializado "+meta.providerLabel+". Estudio experimental; no representa una decisión aprobada del diseño.",
      prompt:meta.prompt||spriteFactoryShortSpecialistPrompt(meta.poseKey||spriteFactoryPose),
      paletteId:spriteFactoryPalette(character)?.id||character.paletteId||"",
      tags:["sprite-factory","ai-generated","concept","provider-"+meta.provider,"pose-"+(meta.poseKey||spriteFactoryPose),"character-"+slug(character.name),"specialist-api"],
      characterId,poseKey:meta.poseKey||spriteFactoryPose,styleKey:spriteFactoryStyleId,providerKey:meta.provider,
      silhouetteKey:isSpaghettiFactoryCharacter(character)?spriteFactorySilhouette:"",
      faceKey:isSpaghettiFactoryCharacter(character)?spriteFactoryFace:"",
      materialKey:isSpaghettiFactoryCharacter(character)?spriteFactoryMaterial:"",
      paletteKey:spriteFactoryPalette(character)?.id||"",image:blob,dimensions,
      source:{kind:"ai-generated",tool:meta.providerLabel,model:meta.model||"provider-managed",endpoint:meta.endpoint||"",requestId:meta.requestId||"",externalAssetId:meta.externalAssetId||"",spriteAiCharacterId:meta.spriteAiCharacterId||"",lookId:meta.lookId||"",candidateIndex:meta.candidateIndex??null,license:"Revisar condiciones y licencia del proveedor antes de uso comercial.",prompt:meta.prompt||"",generatedAt:now()},
      checklist:{silhouette:false,palette:false,scale:false,transparency:false,source:false},
      reviewNotes:"Concepto generado por API especializada. Revisar identidad, silueta, tamaño real, transparencia, paleta y licencia antes de aprobar.",
      createdAt:now(),updatedAt:now(),version:1
    };
    await storeRequest("assets","put",asset);return asset;
  }
  function spriteFactoryCollectImageEntries(value,entries=[],seen=new Set()) {
    if(!value||typeof value!=="object"||seen.has(value))return entries;seen.add(value);
    if(Array.isArray(value)){value.forEach(item=>spriteFactoryCollectImageEntries(item,entries,seen));return entries;}
    const urlKeys=["url","src","imageUrl","image_url","assetUrl","fileUrl","downloadUrl","previewUrl"];
    for(const key of urlKeys){const url=value[key];if(typeof url==="string"&&/^https:\/\//i.test(url)&&/\.(png|jpe?g|webp|gif)(?:[?#]|$)/i.test(url))entries.push({url,lookId:value.look||value.lookId||value.id||""});}
    Object.values(value).forEach(item=>spriteFactoryCollectImageEntries(item,entries,seen));return entries;
  }
  async function runSpriteAiCandidates() {
    if(spriteFactoryBusy)return;
    const prompt=spriteFactoryShortSpecialistPrompt("neutral");
    const base={name:spriteFactoryCharacter().name||"Spaghetti",words:prompt,style:"pixel",pixel_size:32,camera_angle:"auto",candidates:4,quality:"fast",dry_run:true};
    spriteFactoryBusy=true;const button=$('[data-action="factory-spriteai-generate"]');if(button){button.disabled=true;button.textContent="Consultando precio…";}
    try{
      const quoteResponse=await spriteFactoryProxyFetch("spriteai","/api/v1/characters",{method:"POST",body:base});
      const quote=await quoteResponse.json();const credits=Number(quote.credits??quote.price?.credits??quote.estimate?.credits??quote.cost??6);
      if(!confirm("SpriteAI va a crear 4 candidatos de "+spriteFactoryCharacter().name+" en pixel art de 32 px. Precio estimado: "+credits+" créditos Fast. ¿Continuar?"))return;
      if(button)button.textContent="Generando 4 candidatos de "+spriteFactoryCharacter().name+"…";
      const payload={...base,dry_run:false,operation_id:uid(),max_credits:credits,wait_seconds:90};
      const createResponse=await spriteFactoryProxyFetch("spriteai","/api/v1/characters",{method:"POST",body:payload,headers:{"Idempotency-Key":payload.operation_id}});
      const created=await createResponse.json();const characterId=created.id||created.character?.id;
      const jobId=created.job?.id||created.id;
      if(!characterId)throw new Error("SpriteAI no devolvió el ID del personaje.");
      setSpriteFactoryStatus("SpriteAI creó el personaje "+characterId+". Esperando candidatos…");
      let job=created.job||{};
      for(let attempt=0;attempt<30&&jobId&&["queued","submitting","running","saving","processing"].includes(job.status);attempt++){
        await new Promise(resolve=>setTimeout(resolve,3000));
        const poll=await spriteFactoryProxyFetch("spriteai","/api/v1/jobs/"+encodeURIComponent(jobId));
        job=await poll.json();
        setSpriteFactoryStatus("SpriteAI · "+(job.status||"procesando")+" · consulta "+(attempt+1)+"/30");
      }
      if(job.status==="failed"||job.status==="cancelled"||job.status==="canceled")throw new Error(job.message||job.error?.message||"SpriteAI no pudo completar la generación.");
      const detailResponse=await spriteFactoryProxyFetch("spriteai","/api/v1/characters/"+encodeURIComponent(characterId)+"?detail=full");
      const detail=await detailResponse.json();
      let entries=spriteFactoryCollectImageEntries(detail);
      if(!entries.length)entries=spriteFactoryCollectImageEntries(job);
      entries=[...new Map(entries.map(item=>[item.url,item])).values()].slice(0,4);
      if(!entries.length)throw new Error("SpriteAI terminó, pero no encontré URLs de imagen en la ficha. Revisá el personaje "+characterId+" en tu cuenta.");
      let saved=0;
      for(let i=0;i<entries.length;i++){
        const imageBlob=await spriteFactoryFetchMedia(entries[i].url);
        const asset=await spriteFactorySaveExternalAsset(imageBlob,{provider:"spriteai",providerLabel:"SpriteAI.io",title:"Candidato "+(i+1),prompt,poseKey:"neutral",spriteAiCharacterId:characterId,lookId:entries[i].lookId,candidateIndex:i+1,endpoint:"https://spriteai.io/api/v1/characters/"+characterId});
        selectedAssetId=asset.id;saved++;
        setSpriteFactoryStatus("SpriteAI · "+saved+"/"+entries.length+" candidatos guardados.");
      }
      await refreshData();render();toast("SpriteAI guardó "+saved+" candidatos de "+spriteFactoryCharacter().name+" como Concept.");
    }catch(error){setSpriteFactoryStatus(error.message||"Falló SpriteAI.");toast(error.message||"Falló SpriteAI.",true);console.error(error);}
    finally{spriteFactoryBusy=false;const b=$('[data-action="factory-spriteai-generate"]');if(b){b.disabled=false;b.textContent="✦ Generar 4 candidatos con SpriteAI";}}
  }

  async function runSpriteAiRosterBatch() {
    if(spriteFactoryBusy)return;
    const roster=characters.filter(character=>character.status!=="archived").sort((a,b)=>{
      const order=["spaghetti","ravioli","fusilli","soldado-tomate","babosa-de-queso","duende-de-pimienta","rey-albondiga"];
      return order.indexOf(slug(a.name))-order.indexOf(slug(b.name));
    });
    if(!roster.length)throw new Error("No hay personajes en el Character Workshop.");
    const pending=roster.filter(character=>{
      const saved=assets.filter(asset=>asset.characterId===character.id&&asset.providerKey==="spriteai"&&asset.poseKey==="neutral").length;
      return saved<4;
    });
    if(!pending.length){toast("El roster ya tiene cuatro candidatos SpriteAI por personaje.");return;}
    const originalCharacterId=spriteFactoryCharacterId;
    const originalPaletteId=spriteFactoryPaletteId;
    let keepFinalSelection=false;
    const button=$('[data-action="factory-spriteai-roster"]');
    spriteFactoryBusy=true;
    if(button){button.disabled=true;button.textContent="Consultando costos del roster…";}
    try{
      const health=await checkSpriteFactoryProxy();
      if(!health.providers?.spriteai)throw new Error("SpriteAI no está configurado como Secret en el Worker.");
      const quotes=[];
      for(let i=0;i<pending.length;i++){
        const character=pending[i];
        spriteFactoryCharacterId=character.id;
        spriteFactoryPaletteId=character.paletteId||"dentopia-core-v01";
        const prompt=spriteFactoryShortSpecialistPrompt("neutral");
        const base={name:character.name,words:prompt,style:"pixel",pixel_size:32,camera_angle:"auto",candidates:4,quality:"fast",dry_run:true};
        const response=await spriteFactoryProxyFetch("spriteai","/api/v1/characters",{method:"POST",body:base});
        const quote=await response.json();
        const credits=Number(quote.credits??quote.price?.credits??quote.estimate?.credits??quote.cost??6);
        quotes.push({character,credits,prompt});
        setSpriteFactoryStatus("Cotizando roster · "+(i+1)+"/"+pending.length+" · "+character.name);
      }
      const totalCredits=quotes.reduce((sum,item)=>sum+item.credits,0);
      const imageCount=quotes.length*4;
      const names=quotes.map(item=>item.character.name).join(", ");
      if(!confirm("Se generarán "+imageCount+" candidatos ("+quotes.length+" personajes × 4) con SpriteAI: "+names+". Costo estimado total: "+totalCredits+" créditos Fast. Los resultados se guardarán como Concept y NO serán aprobados automáticamente. ¿Continuar?"))return;
      let totalSaved=0,failed=[];
      for(let i=0;i<quotes.length;i++){
        const item=quotes[i],character=item.character;
        spriteFactoryCharacterId=character.id;
        spriteFactoryPaletteId=character.paletteId||"dentopia-core-v01";
        const payload={name:character.name,words:item.prompt,style:"pixel",pixel_size:32,camera_angle:"auto",candidates:4,quality:"fast",dry_run:false,operation_id:uid(),max_credits:item.credits,wait_seconds:90};
        setSpriteFactoryStatus("Generando roster · "+(i+1)+"/"+quotes.length+" · "+character.name+" · hasta 4 candidatos");
        try{
          const createResponse=await spriteFactoryProxyFetch("spriteai","/api/v1/characters",{method:"POST",body:payload,headers:{"Idempotency-Key":payload.operation_id}});
          const created=await createResponse.json();
          const characterId=created.id||created.character?.id;
          const jobId=created.job?.id||created.id;
          if(!characterId)throw new Error("SpriteAI no devolvió el ID del personaje.");
          let job=created.job||{};
          for(let attempt=0;attempt<30&&jobId&&["queued","submitting","running","saving","processing"].includes(job.status);attempt++){
            await new Promise(resolve=>setTimeout(resolve,3000));
            const poll=await spriteFactoryProxyFetch("spriteai","/api/v1/jobs/"+encodeURIComponent(jobId));
            job=await poll.json();
            setSpriteFactoryStatus("Roster · "+character.name+" · "+(job.status||"procesando")+" · consulta "+(attempt+1)+"/30");
          }
          if(job.status==="failed"||job.status==="cancelled"||job.status==="canceled")throw new Error(job.message||job.error?.message||"SpriteAI no pudo completar la generación.");
          const detailResponse=await spriteFactoryProxyFetch("spriteai","/api/v1/characters/"+encodeURIComponent(characterId)+"?detail=full");
          const detail=await detailResponse.json();
          let entries=spriteFactoryCollectImageEntries(detail);
          if(!entries.length)entries=spriteFactoryCollectImageEntries(job);
          entries=[...new Map(entries.map(item=>[item.url,item])).values()].slice(0,4);
          if(!entries.length)throw new Error("La ficha de SpriteAI no devolvió URLs de imagen.");
          for(let j=0;j<entries.length;j++){
            const imageBlob=await spriteFactoryFetchMedia(entries[j].url);
            await spriteFactorySaveExternalAsset(imageBlob,{provider:"spriteai",providerLabel:"SpriteAI.io",title:"Candidato "+(j+1),prompt:item.prompt,poseKey:"neutral",spriteAiCharacterId:characterId,lookId:entries[j].lookId,candidateIndex:j+1,endpoint:"https://spriteai.io/api/v1/characters/"+characterId});
            totalSaved++;
          }
          setSpriteFactoryStatus("Roster · "+character.name+" completado · "+entries.length+"/4 candidatos.");
        }catch(error){
          failed.push(character.name+": "+(error.message||"error desconocido"));
          setSpriteFactoryStatus("Roster · "+character.name+" falló: "+(error.message||"error"));
        }
      }
      await refreshData();
      const finalCharacter=characters.find(character=>character.name==="Spaghetti")||pending[0];
      spriteFactoryCharacterId=finalCharacter.id;
      spriteFactoryPaletteId=finalCharacter.paletteId||"spaghetti-golden-study-v01";
      render();
      const summary="Roster SpriteAI: "+totalSaved+" candidatos guardados; "+failed.length+" personaje(s) con errores.";
      toast(summary,failed.length>0);
      setSpriteFactoryStatus(summary+(failed.length?" "+failed.join(" | "):""));
      keepFinalSelection=true;
    }catch(error){
      spriteFactoryCharacterId=originalCharacterId;
      spriteFactoryPaletteId=originalPaletteId;
      setSpriteFactoryStatus(error.message||"Falló la generación del roster.");
      toast(error.message||"Falló la generación del roster.",true);
      console.error(error);
    }finally{
      if(!keepFinalSelection){
        spriteFactoryCharacterId=originalCharacterId;
        spriteFactoryPaletteId=originalPaletteId;
      }
      spriteFactoryBusy=false;
      const b=$('[data-action="factory-spriteai-roster"]');
      if(b){b.disabled=false;b.textContent="✦ Generar candidatos de todo el roster";}
    }
  }

  async function runSpriteFusionGeneration(mode) {
    if(spriteFactoryBusy)return;
    const reference=assets.find(a=>a.id===spriteFactoryReferenceAssetId&&a.image);
    if(mode==="edit"&&!reference)throw new Error("Elegí primero una imagen maestra en Referencia y salida.");
    const character=spriteFactoryCharacter();
    const prompt=mode==="edit"
      ? "Keep the exact same "+character.name+" character from the first image: preserve its exact silhouette, anatomy, face placement, proportions, materials, colors and all signature features or items specified in its identity brief. Change ONLY the pose to a compact readable forward attack pose facing right. A single static full-body game sprite, no motion blur, no unlisted accessories, no new anatomy, no sheet or grid. Do not redesign or reinterpret the character."
      : spriteFactoryShortSpecialistPrompt("neutral");
    const creditsResponse=await spriteFactoryProxyFetch("spritefusion","/credits");
    const creditData=await creditsResponse.json();const credits=Number(creditData.credits||0),cost=15;
    const title=mode==="edit"?"Pose Attack desde Master Reference":"12 candidatos Neutral";
    if(credits<cost)throw new Error("Sprite Fusion tiene "+credits+" créditos; esta operación requiere aproximadamente "+cost+".");
    if(!confirm("Sprite Fusion: "+title+". Costo estimado: "+cost+" créditos. Saldo actual: "+credits+". ¿Continuar?"))return;
    spriteFactoryBusy=true;const button=$('[data-action="'+(mode==="edit"?"factory-spritefusion-attack":"factory-spritefusion-generate")+'"]');if(button){button.disabled=true;button.textContent="Generando…";}
    try{
      const body={operation:mode==="edit"?"edit":"generate",prompt,tags:["dentopia",slug(character.name)],...(mode==="edit"?{inputs:[{data_url:await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(reference.image);})}]}:{size:32})};
      const response=await spriteFactoryProxyFetch("spritefusion","/generate",{method:"POST",body});
      if(!(response.headers.get("content-type")||"").includes("text/event-stream"))throw new Error("Sprite Fusion no devolvió un stream SSE válido.");
      const reader=response.body.getReader(),decoder=new TextDecoder();let buffer="",saved=0,completed=false;
      const processLine=async line=>{
        if(!line.startsWith("data:"))return;
        const raw=line.slice(5).trim();if(!raw)return;
        let event;try{event=JSON.parse(raw);}catch(_){return;}
        if(event.type==="progress")setSpriteFactoryStatus("Sprite Fusion · "+(event.message||"Generando")+" · "+saved+" resultados recibidos.");
        if(event.type==="output"&&event.asset?.assetUrl){
          const imageBlob=await spriteFactoryFetchMedia(event.asset.assetUrl);
          const asset=await spriteFactorySaveExternalAsset(imageBlob,{provider:"spritefusion",providerLabel:"Sprite Fusion",title:(mode==="edit"?"Attack":"Neutral")+" · candidato "+(saved+1),prompt,poseKey:mode==="edit"?"attack":"neutral",externalAssetId:event.asset.id,endpoint:"https://www.spritefusion.com/api/v1/generate"});
          selectedAssetId=asset.id;saved++;setSpriteFactoryStatus("Sprite Fusion · "+saved+" candidatos guardados…");
        }
        if(event.type==="completed"){completed=true;if(event.status!=="succeeded")throw new Error("Sprite Fusion finalizó con estado "+event.status+".");}
      };
      while(true){
        const {value,done}=await reader.read();if(done)break;
        buffer+=decoder.decode(value,{stream:true});
        const lines=buffer.split(/\r?\n/);buffer=lines.pop()||"";
        for(const line of lines)await processLine(line);
      }
      if(buffer)await processLine(buffer);
      if(!completed)throw new Error("El stream de Sprite Fusion terminó sin evento completed. Revisá los assets en tu cuenta antes de reintentar para evitar duplicar créditos.");
      if(!saved)throw new Error("Sprite Fusion terminó sin devolver imágenes.");
      await refreshData();render();toast("Sprite Fusion guardó "+saved+" resultados como Concept.");
    }finally{spriteFactoryBusy=false;const b=$('[data-action="'+(mode==="edit"?"factory-spritefusion-attack":"factory-spritefusion-generate")+'"]');if(b){b.disabled=false;b.textContent=mode==="edit"?"↗ Crear Attack desde referencia":"✦ Generar 12 candidatos con Sprite Fusion";}}
  }
  async function generateSpriteFactory() {
    if(spriteFactoryBusy)return;
    const character=spriteFactoryCharacter();
    const style=SPRITE_FACTORY_STYLES.find(s=>s.key===spriteFactoryStyleId)||SPRITE_FACTORY_STYLES[0];
    const pose=SPRITE_FACTORY_POSES[spriteFactoryPose]||SPRITE_FACTORY_POSES.neutral;
    const selectedPalette=spriteFactoryPalette(character);
    const spaghetti=isSpaghettiFactoryCharacter(character);
    const size=spriteFactorySize.split("x").map(Number);
    const width=size[0]||512,height=size[1]||512;
    const promptText=spriteFactoryPrompt();
    spriteFactoryBusy=true;
    const button=$('[data-action="factory-generate"]');if(button){button.disabled=true;button.textContent="Generando…";}
    setSpriteFactoryStatus("Enviando solicitud a "+(spriteFactoryProvider==="aihorde"?"AI Horde":spriteFactoryProvider==="pollinations"?"Pollinations Classic":"Cloudflare Workers AI")+"…");
    try{
      let result;
      if(spriteFactoryProvider==="aihorde")result=await requestSpriteFromHorde(promptText,width,height);
      else if(spriteFactoryProvider==="pollinations")result=await requestSpriteFromPollinations(promptText,width,height);
      else if(spriteFactoryProvider==="nvidia")result=await requestSpriteFromNvidia(promptText,width,height);
      else result=await requestSpriteFromCloudflare(promptText);
      if(!result.blob||!result.blob.size)throw new Error("El proveedor devolvió una imagen vacía.");
      if(result.blob.size>15*1024*1024)throw new Error("La imagen supera el límite de importación de 15 MB.");
      const bitmap=await createImageBitmap(result.blob);
      const dimensions={width:bitmap.width,height:bitmap.height};bitmap.close&&bitmap.close();
      const id=await uniqueAssetId(character.name+"-"+spriteFactoryPose+"-"+style.key);
      const characterId=characters.some(c=>c.id===spriteFactoryCharacterId)?spriteFactoryCharacterId:null;
      const asset={
        id,title:character.name+" · "+pose.name+" · "+style.name,category:characterCategory(character),
        region:character.region||"global",status:"concept",
        description:"Sprite Factory · "+style.name+" · "+pose.name+". Variante visual experimental; no representa una decisión aprobada del diseño.",
        prompt:promptText,paletteId:selectedPalette?selectedPalette.id:(character.paletteId||""),
        tags:["sprite-factory","ai-generated","concept","style-"+style.key,"provider-"+spriteFactoryProvider,"pose-"+spriteFactoryPose,"character-"+slug(character.name)],
        characterId,poseKey:spriteFactoryPose,styleKey:style.key,providerKey:spriteFactoryProvider,
        silhouetteKey:spaghetti?spriteFactorySilhouette:"",
        faceKey:spaghetti?spriteFactoryFace:"",
        materialKey:spaghetti?spriteFactoryMaterial:"",
        paletteKey:selectedPalette?selectedPalette.id:"",
        image:result.blob,dimensions,
        source:{kind:"ai-generated",tool:result.provider,model:result.model,seed:result.seed,worker:result.worker||"",requestId:result.requestId||"",endpoint:result.endpoint,style:style.key,silhouette:spaghetti?spriteFactorySilhouette:"",face:spaghetti?spriteFactoryFace:"",material:spaghetti?spriteFactoryMaterial:"",paletteId:selectedPalette?selectedPalette.id:"",license:"Revisar la licencia del modelo y las condiciones del proveedor antes de cualquier uso comercial.",prompt:promptText,generatedAt:now()},
        checklist:{silhouette:false,palette:false,scale:false,transparency:false,source:false},
        reviewNotes:"Concepto generado por Sprite Factory. Revisar identidad, silueta, fondo/transparencia, píxeles, licencia y contraste antes de uso.",
        createdAt:now(),updatedAt:now(),version:1
      };
      await storeRequest("assets","put",asset);await refreshData();selectedAssetId=asset.id;lastGeneratedAssetId=asset.id;
      spriteFactoryStatus="Guardado como Concept: "+asset.title+" · "+dimensions.width+"×"+dimensions.height+".";
      render();
      toast("Sprite de prueba guardado como Concept.");
    }catch(error){
      const message=error instanceof TypeError?"No se pudo conectar con el proveedor. Puede ser un bloqueo CORS, una caída temporal o un endpoint no disponible.":(error.message||"Falló la generación.");
      setSpriteFactoryStatus(message);toast(message,true);console.error(error);
    }finally{
      spriteFactoryBusy=false;
      const button=$('[data-action="factory-generate"]');if(button){button.disabled=false;button.textContent="✦ Generar este estilo";}
    }
  }
  async function createSpaghettiDraft() {
    const existing=characters.find(c=>c.name.toLowerCase()==="spaghetti");
    if(existing){spriteFactoryCharacterId=existing.id;selectedCharacterId=existing.id;spriteFactoryReferenceAssetId=existing.masterAssetId||"";render();toast("Ya existe la ficha de Spaghetti; la seleccioné.");return;}
    const palette=palettes.find(p=>p.id==="spaghetti-golden-study-v01");
    const character={
      id:await uniqueCharacterId("Spaghetti"),name:SPAGHETTI_DOC_PRESET.name,species:SPAGHETTI_DOC_PRESET.species,kind:"creature",
      region:"global",role:SPAGHETTI_DOC_PRESET.role,identity:SPAGHETTI_DOC_PRESET.identity,
      materials:SPAGHETTI_DOC_PRESET.materials,silhouette:SPAGHETTI_DOC_PRESET.silhouette,
      proportions:SPAGHETTI_DOC_PRESET.proportions,expression:SPAGHETTI_DOC_PRESET.expression,
      signatureFeatures:SPAGHETTI_DOC_PRESET.signatureFeatures,nonNegotiables:SPAGHETTI_DOC_PRESET.nonNegotiables,
      avoid:SPAGHETTI_DOC_PRESET.avoid,scale:"Pendiente: fijar escala al comparar la primera composición real de combate.",
      paletteId:palette?palette.id:"",masterAssetId:null,status:"draft",poses:defaultCharacterPoses(),checks:{},
      reviewNotes:"Ficha inicial creada desde los documentos de diseño 35–42. Silueta, anatomía, rostro, material y paleta continúan como propuestas.",
      createdAt:now(),updatedAt:now(),version:1
    };
    await storeRequest("characters","put",character);await refreshData();
    spriteFactoryCharacterId=character.id;selectedCharacterId=character.id;spriteFactoryReferenceAssetId="";
    toast("Ficha Draft de Spaghetti creada en Character Workshop.");
    navigate("characters");
  }
  async function linkSpriteFactoryAsset(id,kind) {
    const character=characters.find(c=>c.id===spriteFactoryCharacterId);
    const asset=assets.find(a=>a.id===id);
    if(!character||!asset){toast("Elegí una ficha real de Character Workshop antes de vincular el asset.",true);return;}
    if(asset.characterId&&asset.characterId!==character.id){toast("Este concepto fue generado para otro personaje. No lo vincules a una identidad distinta.",true);return;}
    if(kind==="master"){
      character.masterAssetId=asset.id;
      spriteFactoryReferenceAssetId=asset.id;
      if(character.status==="approved"){character.status="revision";delete character.approvedAt;}
      character.updatedAt=now();character.version=(character.version||1)+1;
      asset.tags=[...new Set([...(asset.tags||[]),"character-master-candidate",character.id])];
      asset.characterId=character.id;
      await storeRequest("assets","put",asset);await storeRequest("characters","put",character);
      await refreshData();toast("Referencia vinculada como candidata. Sigue sin aprobar.");
    }else{
      const pose=(character.poses||[]).find(p=>p.key===asset.poseKey);
      if(!pose){toast("No existe una pose "+asset.poseKey+" en esta ficha. Creala primero en Character Workshop.",true);return;}
      pose.assetId=asset.id;pose.prompt=asset.prompt;pose.updatedAt=now();
      asset.characterId=character.id;asset.tags=[...new Set([...(asset.tags||[]),character.id,"character-pose"])];
      await storeRequest("assets","put",asset);await storeRequest("characters","put",character);
      await refreshData();toast("Concepto vinculado a la pose "+pose.title+".");
    }
    render();
  }

  function renderSprites() {
    const available=assets.filter(a=>a.image);
    return pageHeading("ANIMATION / SPRITE LAB","Sprite Lab","Armá tiras de animación cortas con imágenes aprobadas o conceptos importados. La vista previa y el spritesheet se generan localmente.",'<span class="pill">Frame-based · Local</span>')+
      '<div class="split-grid"><section class="panel"><div class="panel-head"><div><h3>Frames del proyecto</h3><p>Agregá imágenes desde la biblioteca</p></div></div><div class="panel-body">'+(available.length?'<div class="asset-grid" style="grid-template-columns:repeat(3,minmax(0,1fr))">'+available.map(a=>'<article class="asset-card" data-action="add-sprite-frame" data-id="'+esc(a.id)+'"><div class="asset-thumb" style="height:92px">'+thumb(a)+'</div><div class="asset-card-copy"><strong>'+esc(a.title)+'</strong><small>'+esc(categoryName(a.category))+'</small></div></article>').join("")+'</div>':emptyState("No hay imágenes importadas","Importá PNGs en la biblioteca para agregarlos como frames.","import-new-image","Importar PNG"))+'</div></section>'+
      '<section class="panel"><div class="panel-head"><div><h3>Animation Preview</h3><p>Secuencia y exportación horizontal</p></div></div><div class="panel-body"><div class="sprite-preview"><canvas id="sprite-preview-canvas" width="192" height="160"></canvas></div><div class="frame-strip" id="sprite-frames">'+(spriteFrameIds.length?spriteFrameIds.map((id,i)=>{const a=assets.find(x=>x.id===id);return a?'<div class="frame-card"><img src="'+imgUrl(a.image)+'"><small>'+(i+1)+'. '+esc(a.title)+'</small><button class="icon-button" style="margin-top:5px" data-action="remove-sprite-frame" data-index="'+i+'">×</button></div>':""}).join(""):'<div class="small-text">Agregá frames desde la biblioteca para comenzar.</div>')+'</div><div class="form-grid"><div><label class="field-label">Duración por frame (ms)</label><input class="field" id="sprite-duration" type="number" min="60" max="3000" value="220"></div><div><label class="field-label">Escala de preview</label><select class="select" id="sprite-scale"><option value="1">1×</option><option value="2" selected>2×</option><option value="3">3×</option><option value="4">4×</option></select></div></div><div class="heading-actions" style="margin-top:13px">'+btn("sprite-play","▶ Preview","small")+btn("sprite-stop","■ Stop","small")+btn("sprite-export","Exportar spritesheet","small")+btn("sprite-export-bundle","Exportar ZIP: hoja + PNG individuales","primary small")+'</div></div></section></div>';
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
    const labels={home:"Inicio",library:"Biblioteca",characters:"Personajes",factory:"Fábrica de sprites",create:"Crear asset",editor:"Editor de píxeles",sprites:"Sprite Lab",maps:"Mapas y tilesets",palettes:"Paletas",review:"Control de calidad",export:"Exportar"};
    $("#breadcrumb-current").textContent=labels[activeView]||"Overview";
    $$(".nav-item").forEach(n=>n.classList.toggle("active",n.dataset.view===activeView));
    const renderers={home:renderHome,library:renderLibrary,characters:renderCharacters,factory:renderSpriteFactory,create:renderCreate,editor:renderEditor,sprites:renderSprites,maps:renderMaps,palettes:renderPalettes,review:renderReview,export:renderExport};
    $("#page-content").innerHTML=(renderers[activeView]||renderHome)();
    if(activeView==="editor")initEditorCanvas();
    if(activeView==="maps")drawMap();
    if(activeView==="sprites")drawSpritePreview();
    if(activeView==="create")updatePromptPreview();
    if(activeView==="factory"){updateSpriteFactoryBatchEstimate();updateSpriteFactoryBatchMonitor();}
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

  async function exportSpriteBundle() {
    const frames=spriteFrameIds.map(id=>assets.find(a=>a.id===id)).filter(a=>a&&a.image);
    if(!frames.length){toast("No hay frames para exportar.",true);return;}
    const loaded=await Promise.all(frames.map(a=>createImageBitmap(a.image)));
    const cellW=Math.max(...loaded.map(i=>i.width)),cellH=Math.max(...loaded.map(i=>i.height));
    const canvas=document.createElement("canvas");canvas.width=cellW*loaded.length;canvas.height=cellH;
    const ctx=canvas.getContext("2d");ctx.imageSmoothingEnabled=false;
    const manifest=[],files=[];
    for(let index=0;index<frames.length;index++){
      const asset=frames[index],img=loaded[index];
      const x=index*cellW+Math.floor((cellW-img.width)/2),y=cellH-img.height;
      ctx.drawImage(img,x,y,img.width,img.height);
      const mime=(asset.image.type||"").toLowerCase();
      const imageExt=mime.includes("webp")?"webp":(mime.includes("jpeg")||mime.includes("jpg"))?"jpg":"png";
      const imageFile="individual/"+String(index+1).padStart(2,"0")+"-"+slug(asset.title)+"."+imageExt;
      manifest.push({index,assetId:asset.id,name:asset.title,imageFile,x,y,width:img.width,height:img.height,cellX:index*cellW,cellY:0,cellWidth:cellW,cellHeight:cellH,pose:asset.poseKey||null,style:asset.styleKey||null,provider:asset.providerKey||null});
      files.push({name:imageFile,data:new Uint8Array(await asset.image.arrayBuffer())});
    }
    const sheetBlob=await canvasBlob(canvas);
    files.unshift({name:"spritesheet.png",data:new Uint8Array(await sheetBlob.arrayBuffer())});
    files.push({name:"frames.json",data:new TextEncoder().encode(JSON.stringify({project:"DENTOPIA",layout:"horizontal-single-row",frameCount:frames.length,cellWidth:cellW,cellHeight:cellH,sheetWidth:canvas.width,sheetHeight:canvas.height,alignment:"center-bottom",transparentPadding:true,frames:manifest},null,2))});
    const zip=buildZip(files);
    downloadBlob(zip,"dentopia-sprite-bundle.zip");
    for(const img of loaded)img.close&&img.close();
    toast("Exportado bundle: "+frames.length+" PNG individuales + spritesheet + frames.json.");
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

  async function importImageFile(file,targetId,characterAttachment) {
    if(!file||!file.type.startsWith("image/"))throw new Error("Seleccioná un PNG, JPG o WebP válido.");
    if(characterAttachment){await attachCharacterUpload(file,targetId,characterAttachment);return;}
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
      else if(action==="factory-style"){
        const key=el.dataset.style||"modern-pixel";
        if(spriteFactoryBatchStyles.includes(key))spriteFactoryBatchStyles=spriteFactoryBatchStyles.filter(x=>x!==key);
        else spriteFactoryBatchStyles.push(key);
        if(spriteFactoryBatchStyles.length===0)spriteFactoryBatchStyles=[key];
        spriteFactoryStyleId=key;
        render();
      }
      else if(action==="factory-start-batch"||action==="factory-generate")await startSpriteFactoryBatch();
      else if(action==="factory-select-all-styles"){spriteFactoryBatchStyles=SPRITE_FACTORY_STYLES.map(s=>s.key);render();}
      else if(action==="factory-select-all-poses"){spriteFactoryBatchPoses=Object.keys(SPRITE_FACTORY_POSES);render();}
      else if(action==="factory-select-all-providers"){
        spriteFactoryBatchProviders=["aihorde","pollinations","cloudflare","runware","nvidia"];
        $$("[data-factory-provider]").forEach(input=>input.checked=true);
        updateSpriteFactoryBatchEstimate();
      }
      else if(action==="factory-pause-batch")pauseSpriteFactoryBatch();
      else if(action==="factory-resume-batch")resumeSpriteFactoryBatch();
      else if(action==="factory-cancel-batch")await cancelSpriteFactoryBatch();
      else if(action==="factory-retry-batch")retrySpriteFactoryBatch();
      else if(action==="factory-refresh-models")await loadSpriteFactoryModels();
      else if(action==="factory-check-proxy")await checkSpriteFactoryProxy();
      else if(action==="factory-spriteai-generate")await runSpriteAiCandidates();
      else if(action==="factory-spriteai-roster")await runSpriteAiRosterBatch();
      else if(action==="factory-spritefusion-generate")await runSpriteFusionGeneration("generate");
      else if(action==="factory-spritefusion-attack")await runSpriteFusionGeneration("edit");
      else if(action==="factory-create-spaghetti")await createSpaghettiDraft();
      else if(action==="factory-copy-prompt"){await navigator.clipboard.writeText(spriteFactoryPrompt());toast("Prompt completo copiado.");}
      else if(action==="factory-download-prompt"){downloadBlob(new Blob([spriteFactoryPrompt()],{type:"text/plain"}),"dentopia-"+slug(spriteFactoryCharacter().name)+"-"+spriteFactoryStyleId+"-prompt.txt");toast("Prompt descargado.");}
      else if(action==="factory-link-master")await linkSpriteFactoryAsset(id,"master");
      else if(action==="factory-link-pose")await linkSpriteFactoryAsset(id,"pose");
      else if(action==="go-characters")navigate("characters");
      else if(action==="view-generated-asset"){selectedAssetId=id;navigate("library");}
      else if(action==="factory-add-to-sprite-lab"){if(!spriteFrameIds.includes(id))spriteFrameIds.push(id);navigate("sprites");toast("Imagen agregada a Sprite Lab. Ordená los frames y exportá la hoja.");}

      else if(action==="new-character"){selectedCharacterId=null;navigate("characters");}
      else if(action==="select-character"){selectedCharacterId=id;render();}
      else if(action==="import-character-master"){
        const character=characters.find(x=>x.id===selectedCharacterId);
        if(!character){toast("Guardá primero la ficha maestra.",true);return;}
        pendingCharacterUpload={characterId:character.id,kind:"master"};
        window.pendingImportAsset=character.masterAssetId||null;
        $("#image-import").click();
      }
      else if(action==="open-character-master"){
        if(id){selectedAssetId=id;navigate("library");}
      }
      else if(action==="create-character-pose")await createCharacterPose(el.dataset.pose);
      else if(action==="open-character-pose"){
        const asset=assets.find(a=>a.id===id);
        if(asset&&asset.image){await loadAssetIntoEditor(id);navigate("editor");}
        else{selectedAssetId=id;navigate("library");}
      }
      else if(action==="import-character-pose"){
        const character=characters.find(x=>x.id===selectedCharacterId);
        if(!character){toast("Guardá primero la ficha maestra.",true);return;}
        pendingCharacterUpload={characterId:character.id,kind:"pose",poseKey:el.dataset.pose};
        window.pendingImportAsset=id||null;
        $("#image-import").click();
      }
      else if(action==="copy-character-pose-prompt"){
        const character=characters.find(x=>x.id===selectedCharacterId);
        const pose=character&&(character.poses||[]).find(p=>p.key===el.dataset.pose);
        if(!character||!pose)return;
        await navigator.clipboard.writeText(characterPrompt(character,pose));
        toast("Prompt de pose copiado con las reglas de identidad.");
      }
      else if(action==="add-character-pose"){
        const character=characters.find(x=>x.id===selectedCharacterId);
        if(!character)return;
        const title=prompt("Nombre de la nueva pose o variante:","Pose especial");
        if(!title)return;
        const description=prompt("Descripción breve de la pose:","Mantener exactamente la identidad y las proporciones maestras.")||"Pose adicional con identidad maestra bloqueada.";
        const key=slug(title);
        if((character.poses||[]).some(p=>p.key===key)){toast("Ya existe una pose con ese nombre.",true);return;}
        character.poses.push({key,title:title.trim(),description,assetId:null,createdAt:now()});
        character.updatedAt=now();
        await storeRequest("characters","put",character);await refreshData();render();
      }
      else if(action==="save-character-review"||action==="review-character"||action==="approve-character")await saveCharacterReview(action);
      else if(action==="export-character-json")await exportCharacterJson();
      else if(action==="export-character-pack")await exportCharacterPack();
      else if(action==="export-character-sheet")await exportCharacterSheet();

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
      else if(action==="sprite-export-bundle")await exportSpriteBundle();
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
    if(event.target.id==="character-form"){event.preventDefault();saveCharacter(event.target).catch(e=>toast(e.message,true));}
  });
  document.addEventListener("input",event=>{
    if(event.target.id==="factory-extra"){spriteFactoryExtra=event.target.value;const p=$("#factory-prompt-preview");if(p)p.textContent=spriteFactoryPrompt();}
    if(event.target.id==="factory-proxy-url"){spriteFactoryProxyUrl=event.target.value.trim();try{localStorage.setItem("dentopia-sprite-proxy-url",spriteFactoryProxyUrl);}catch(_){}}
    if(event.target.id==="factory-cf-account")spriteFactoryCloudflareAccount=event.target.value;
    if(event.target.id==="factory-cf-token")spriteFactoryCloudflareToken=event.target.value;
    if(event.target.id==="factory-runware-key")spriteFactoryRunwareApiKey=event.target.value;
    if(event.target.id==="factory-nvidia-key")spriteFactoryNvidiaApiKey=event.target.value;
    if(event.target.id==="factory-horde-key")spriteFactoryHordeApiKey=event.target.value;
    if(event.target.id==="factory-pollinations-key")spriteFactoryPollinationsApiKey=event.target.value;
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
    if(event.target.id==="factory-character"){
      spriteFactoryCharacterId=event.target.value;
      const nextCharacter=spriteFactoryCharacter();
      spriteFactoryPaletteId=isSpaghettiFactoryCharacter(nextCharacter)?"spaghetti-golden-study-v01":(nextCharacter.paletteId||activePaletteId);
      spriteFactoryReferenceAssetId=nextCharacter.masterAssetId||"";
      render();
    }
    if(event.target.id==="factory-silhouette"){spriteFactorySilhouette=event.target.value;const p=$("#factory-prompt-preview");if(p)p.textContent=spriteFactoryPrompt();}
    if(event.target.id==="factory-face"){spriteFactoryFace=event.target.value;const p=$("#factory-prompt-preview");if(p)p.textContent=spriteFactoryPrompt();}
    if(event.target.id==="factory-material"){spriteFactoryMaterial=event.target.value;const p=$("#factory-prompt-preview");if(p)p.textContent=spriteFactoryPrompt();}
    if(event.target.id==="factory-palette"){spriteFactoryPaletteId=event.target.value;const p=$("#factory-prompt-preview");if(p)p.textContent=spriteFactoryPrompt();}
    if(event.target.matches("[data-factory-pose]")){
      const key=event.target.dataset.factoryPose;
      if(event.target.checked&&!spriteFactoryBatchPoses.includes(key))spriteFactoryBatchPoses.push(key);
      else spriteFactoryBatchPoses=spriteFactoryBatchPoses.filter(x=>x!==key);
      if(!spriteFactoryBatchPoses.length){spriteFactoryBatchPoses=["neutral"];const neutral=$('[data-factory-pose="neutral"]');if(neutral)neutral.checked=true;}
      spriteFactoryPose=spriteFactoryBatchPoses[0];
      const p=$("#factory-prompt-preview");if(p)p.textContent=spriteFactoryPrompt();
      updateSpriteFactoryBatchEstimate();
    }
    if(event.target.id==="factory-reference"){spriteFactoryReferenceAssetId=event.target.value;const p=$("#factory-prompt-preview");if(p)p.textContent=spriteFactoryPrompt();}
    if(event.target.id==="factory-size"){spriteFactorySize=event.target.value;}
    if(event.target.id==="factory-batch-count"){spriteFactoryBatchCount=Math.max(1,Math.min(20,Number(event.target.value)||4));updateSpriteFactoryBatchEstimate();}
    if(event.target.id==="factory-horde-model"){spriteFactoryHordeModel=event.target.value;}
    if(event.target.matches("[data-factory-provider]")){
      spriteFactoryBatchProviders=$$("[data-factory-provider]").filter(input=>input.checked).map(input=>input.dataset.factoryProvider);
      updateSpriteFactoryBatchEstimate();
    }
    if(event.target.id==="library-status"){libraryStatus=event.target.value;render();}
    if(event.target.id==="library-category"){libraryCategory=event.target.value;render();}
    if(event.target.id==="editor-grid"){editorGrid=event.target.checked;drawEditorToCanvas();}
    if(event.target.id==="sprite-scale")drawSpritePreview();
    if(event.target.id==="editor-color"){editorColor=event.target.value;syncEditorColor();}
    if(event.target.id==="editor-color-hex"&&/^#[0-9a-fA-F]{6}$/.test(event.target.value)){editorColor=event.target.value;syncEditorColor();}
    if(event.target.id==="image-import"){
      const file=event.target.files&&event.target.files[0];
      if(file)importImageFile(file,window.pendingImportAsset,pendingCharacterUpload).catch(e=>toast(e.message,true));
      pendingCharacterUpload=null;window.pendingImportAsset=null;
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
      db=await openDatabase();await seedDatabase();await refreshData();loadSpriteFactoryBatchState();render();
      if(spriteFactoryBatch)restoreSpriteFactoryBatch();
      if("serviceWorker" in navigator)navigator.serviceWorker.register("./sw.js").catch(()=>{});
      if(location.hash==="#library")navigate("library");
    }catch(error){
      $("#page-content").innerHTML='<div class="empty-state"><div class="empty-icon">!</div><h3>No se pudo iniciar el almacenamiento local</h3><p>'+esc(error.message)+' Revisá que el navegador permita IndexedDB y almacenamiento para este sitio.</p></div>';
      console.error(error);
    }
  }
  boot();
})();