# DENTOPIA — Documentación de diseño

**Versión documental:** 2.5  
**Última actualización:** 2026-12-27

Esta carpeta es la referencia principal de diseño del juego. Describe la dirección actual del proyecto, el alcance del MVP y las reglas que deben guiar el prototipo.

## Cómo leer estos documentos

- Empezar por la **visión** para entender el producto.
- Revisar el **MVP** para conocer el alcance y las exclusiones.
- Leer el **loop principal** y el **sistema de combate** antes de implementar los rodillos.
- Consultar **personajes**, **enemigos**, **lore**, **NPCs**, **misiones** y **exploración** al producir contenido.
- Usar **UX**, **dirección artística** y **pipeline de assets** para producir la presentación.
- Usar **arquitectura técnica**, **plan de pruebas** y **roadmap** como guías de implementación.
- Registrar todo cambio importante en el **registro de decisiones**.

## Documentos principales

| Nº | Documento | Qué contiene |
|---:|---|---|
| 01 | [Visión del juego](01-game-vision.md) | Pitch, fantasía del jugador, pilares, público, riesgos y éxito esperado |
| 02 | [Alcance del MVP](02-mvp-scope.md) | Prototipo, MVP, funciones incluidas/excluidas y criterios de aceptación |
| 03 | [Loop principal](03-core-loop.md) | Loop de turno, combate, partida, ritmo y repetición |
| 04 | [Sistema de combate y rodillos](04-combat-system.md) | Fases, símbolos, combos, timing, control, reglas y experimentos |
| 05 | [Lore y mundo](05-lore.md) | Dentopia, Campeonato del Caldero, Rey Albóndiga y Spaghetti Monster extradimensional |
| 06 | [Personajes y criaturas](06-mvp-roster.md) | Briefs de criaturas MVP, Rey Albóndiga y jefe final futuro |
| 07 | [Dirección artística](07-art-direction.md) | 3D estilizado, materiales, siluetas, cámaras, personajes y escenas |
| 08 | [Registro de decisiones](08-decisions-log.md) | Decisiones confirmadas, propuestas, validaciones y pendientes |
| 09 | [Progresión y recompensas](09-progression-and-rewards.md) | Mejoras, recompensas, economía y derrota |
| 10 | [Enemigos y jefes](10-enemies-and-bosses.md) | Patrones, intenciones, enemigos del MVP y jefes de distintos arcos |
| 11 | [UX e interfaz](11-ux-and-screens.md) | Flujo de pantallas, HUD minimalista, rodillos y tutorial contextual |
| 12 | [Arquitectura técnica](12-technical-design.md) | Arquitectura web 3D con Three.js, GLB, lógica desacoplada y pruebas técnicas |
| 13 | [Pipeline de arte](13-art-production-pipeline.md) | Producción individual de modelos 3D, iteraciones, revisión, animación breve y GLB |
| 14 | [Plan de prototipo y pruebas](14-prototype-test-plan.md) | Experimentos de timing, sesiones, métricas y criterios de validación |
| 15 | [Roadmap 2027](15-development-roadmap.md) | Etapas, entregables, dependencias y riesgos de producción |
| 16 | [Glosario](16-glossary.md) | Vocabulario común del proyecto |
| 17 | [Combat Prototype Specification v1.0](17-combat-prototype-spec-v1.md) | Reglas implementables del primer combate: rodillos, timing, símbolos, combos, valores de prueba y aceptación |
| 18 | [Battle Screen Layout v1.1](18-battle-screen-layout.md) | Pantalla de combate minimalista: vida, intención enemiga, tres rodillos y feedback breve |
| 19 | [Estructura del primer recorrido](19-first-route-structure.md) | Introducción, encuentros, mejoras, Rey Albóndiga y límites narrativos del primer arco |
| 20 | [Biblia de especies y criaturas](20-species-and-creature-bible.md) | Reglas del mundo, identidad visual, personalidad y rol de las criaturas del elenco |
| 21 | [Origen del mundo y sociedades](21-world-origins-and-societies.md) | Origen mítico, comunidades, oficios, comercio, cultura y convivencia entre especies |
| 22 | [Regiones y geografía del mundo](22-world-regions-and-geography.md) | Distribución conceptual, paisajes, recursos, comunidades y rutas entre regiones |
| 23 | [Asentamientos y lugares memorables](23-settlements-and-landmarks.md) | Ciudades, aldeas, talleres, fortalezas, puntos de interés y ganchos para aventuras futuras |
| 24 | [Personajes secundarios y NPCs](24-npc-cast-and-roles.md) | Elenco recurrente, funciones, ganchos narrativos, uso en el MVP y límites de producción |
| 25 | [Sistema de misiones y encargos](25-missions-and-errands.md) | Objetivos principales, encargos locales, desafíos, seguimiento, recompensas y límites del MVP |
| 26 | [Exploración y estructura del mundo](26-exploration-and-world-traversal.md) | Estructura conceptual, rutas, regiones y propuesta que debe reinterpretarse en un mundo 3D |
| 27 | [Primera región explorable: Tierras de Trigo](27-first-playable-region-wheatlands.md) | Recorrido inicial, Molino Alto, NPC principal, encuentro visible, primera misión, secreto y atajo |
| 28 | [Planos de pantalla — Tierras de Trigo](28-wheatlands-screen-layouts.md) | Referencia histórica de rutas, composición, puntos de interés y conexiones para el blockout 3D |
| 29 | [Kit modular — Tierras de Trigo](29-wheatlands-modular-tileset.md) | Referencia de familias de objetos y composición; los tiles 2D quedan sustituidos por módulos 3D |
| 30 | [Guía visual — Tierras de Trigo](30-wheatlands-visual-style-guide.md) | Referencia previa de atmósfera, regiones, iluminación y composición a reinterpretar en 3D |
| 31 | [DENTOPIA Asset Studio 2D — Visión y MVP](31-dentopia-asset-studio.md) | Diseño histórico del taller 2D; conservado como legado, reemplazado por el Model Studio 3D |
| 32 | [Asset Studio 2D — Implementación](32-asset-studio-implementation-mvp-0.1.md) | Implementación histórica del taller 2D; no es la herramienta de los nuevos modelos |
| 33 | [Generación de imágenes 2D — Pollinations](33-free-image-generation-pollinations-classic.md) | Experimento previo de generación de imágenes; no genera modelos 3D |
| 34 | [Character Workshop 2D](34-character-workshop-production.md) | Flujo anterior de referencias y poses 2D; sus principios de identidad siguen como referencia |
| 35 | [Spaghetti — Ficha maestra de identidad](35-spaghetti-character-master.md) | Ficha inicial en Draft: acuerdos existentes, propuestas heredadas, reglas de consistencia, decisiones visuales pendientes y plan mínimo de poses Documento histórico de diseño 2D; conservar como referencia y no como especificación activa de modelos 3D. |
| 36 | [Spaghetti — Estudio de silueta](36-spaghetti-silhouette-study.md) | Tres alternativas de silueta, ventajas, riesgos y criterios de selección sin aprobar todavía un diseño final Documento histórico de diseño 2D; conservar como referencia y no como especificación activa de modelos 3D. |
| 37 | [Spaghetti — Anatomía y proporciones](37-spaghetti-anatomy-proportions.md) | Propuesta relativa para masa central, cara, brazos, apoyos inferiores, postura neutral y prueba monocromática Documento histórico de diseño 2D; conservar como referencia y no como especificación activa de modelos 3D. |
| 38 | [Spaghetti — Rostro y expresiones](38-spaghetti-face-and-expressions.md) | Alternativas de rostro integrado, expresiones mínimas para neutral y ataque, reacción opcional de daño y criterios de consistencia Documento histórico de diseño 2D; conservar como referencia y no como especificación activa de modelos 3D. |
| 39 | [Spaghetti — Material y superficie](39-spaghetti-material-surface.md) | Acabados posibles de la pasta, reglas de pixel clusters, luz y sombra, consistencia entre poses y prueba comparativa Documento histórico de diseño 2D; conservar como referencia y no como especificación activa de modelos 3D. |
| 40 | [Spaghetti — Estudio de paleta cromática](40-spaghetti-color-palette.md) | Paletas candidatas, funciones de color, contraste frente al Soldado Tomate y pruebas de validación en combate Documento histórico de diseño 2D; conservar como referencia y no como especificación activa de modelos 3D. |
| 41 | [Spaghetti — Especificación maestra de referencia visual](41-spaghetti-master-visual-reference.md) | Reglas unificadas para la primera referencia neutral, pose de ataque, comparación y aprobación sin convertir propuestas en canon Documento histórico de diseño 2D; conservar como referencia y no como especificación activa de modelos 3D. |
| 42 | [Spaghetti — Plan de producción de la primera referencia](42-spaghetti-reference-production-plan.md) | Procedimiento de variantes, nomenclatura, exportación, comparación, revisión y aprobación en Asset Studio Documento histórico de diseño 2D; conservar como referencia y no como especificación activa de modelos 3D. |
| 43 | [Sprite Factory — Generación y comparación multiestilo](43-sprite-factory-multi-style-production.md) | Fábrica local de sprites 2D, preset guiado por documentos, ocho estilos, proveedores gratuitos/experimentales y controles de importación y revisión Fábrica histórica de sprites; se conserva para recuperar arte anterior, no para nuevos assets. |

## Etapa activa: producción 3D

La dirección actual es un videojuego 3D estilizado. El primer objetivo de producción es completar los modelos maestros de Spaghetti y Soldado Tomate antes de migrar el combate.

- [44 — Decisión de dirección artística 3D](44-3d-art-direction-decision.md): cambio oficial de 2D a 3D.
- [45 — DENTOPIA 3D Model Studio](45-3d-model-studio.md): diseño, funciones y límites de la herramienta.
- [46 — Producción 3D de Spaghetti](46-spaghetti-3d-character-production.md): identidad, variantes y criterios de aprobación.

**Abrir [DENTOPIA 3D Model Studio](https://matibh.github.io/Dentopia/model-studio/)** · [código](../../public/model-studio/) · [guía](../../public/model-studio/README.md).

## Documentación histórica

Los documentos 31–43 corresponden a la etapa de producción 2D (Asset Studio, pixel art, sprites y propuestas visuales de Spaghetti). Se conservan para recuperar decisiones de lore y conceptos, pero no son especificaciones activas para producir assets nuevos. El prototipo anterior de combate automático 3 contra 3 con Three.js se resume en [docs/history/prototype-0.2.md](../history/prototype-0.2.md).

## Convención de estado

- **DECIDIDO:** dirección acordada explícitamente.
- **PROPUESTA:** recomendación que puede cambiar.
- **PENDIENTE:** falta tomar una decisión.
- **VALIDAR:** requiere prototipo o prueba.

Los números, probabilidades, ventanas de timing y parámetros de balance no deben tratarse como definitivos hasta probarlos en una versión jugable.

## Principio rector

**Aprobar primero los modelos 3D de Spaghetti y Soldado Tomate.** Después se integran en la cámara de combate y se implementa la batalla manual con rodillos, siguiendo [Battle Screen Layout v1.1](18-battle-screen-layout.md).

La exploración de [Tierras de Trigo](27-first-playable-region-wheatlands.md) se retomará después del prototipo de combate. Los planos y guías 2D existentes conservan rutas y composición como material de referencia para el blockout 3D. La producción visual nueva se centraliza en [DENTOPIA 3D Model Studio](45-3d-model-studio.md), con presupuesto objetivo USD 0.
