# DENTOPIA — Arquitectura técnica para el prototipo 3D

**Versión:** 1.0  
**Estado:** dirección técnica elegida para el prototipo web; migración del juego en curso  
**Fecha:** 27 de diciembre de 2026

---

## 1. Objetivo

Construir un RPG web 3D que pueda alojarse en GitHub Pages, con una arquitectura mantenible para una persona y un presupuesto objetivo USD 0.

El juego debe separar reglas de combate, datos, modelos 3D, animación y presentación. El Studio de modelos es una aplicación estática separada del runtime del juego.

## 2. Stack de trabajo

- **Three.js:** renderizado 3D del prototipo web.
- **React + TypeScript + Vite:** estructura de la aplicación de juego existente.
- **GitHub Pages:** alojamiento estático y despliegue desde GitHub Actions.
- **glTF/GLB:** formato preferido para modelos, materiales y futuras animaciones.
- **localStorage / IndexedDB:** persistencia local solo donde sea necesaria; no se requiere backend en el primer MVP.

El proyecto ya utiliza Vite, React, TypeScript y Three.js. El prototipo anterior no es el diseño de juego definitivo y debe migrarse por etapas.

## 3. Separación de responsabilidades

### Reglas y estado del juego

Resolver:
- Fases y turnos.
- Símbolos y resultados de rodillos.
- Efectos, combos y habilidades.
- Vida, daño, defensa y curación.
- Intención enemiga.
- Victoria y derrota.

Las reglas no deben depender de geometría, animaciones ni componentes visuales.

### Presentación 3D

Resolver:
- Carga de modelos GLB.
- Escena, cámara, luces y materiales.
- Posición, orientación y escala de personajes.
- Animaciones y efectos.
- HUD, botones y feedback.
- Transiciones entre pantallas y estados.

La presentación muestra el resultado de las reglas; no decide daño ni resultados.

### Datos y assets

Contener definiciones de:
- Criaturas.
- Enemigos y jefes.
- Modelos GLB y metadatos.
- Materiales y paletas.
- Símbolos, efectos y UI.
- Escenarios y prefabs.

Los identificadores de criaturas no deben depender del nombre del archivo GLB.

## 4. Modelos 3D

El runtime debe cargar modelos mediante GLTFLoader y mantener cada criatura en una entidad lógica propia. Separar el modelo visible de sus datos de combate.

Estructura conceptual:

```ts
type CreatureAsset = {
  id: string;
  model: string;       // Ruta al GLB
  scale: number;
  pivot: [number, number, number];
  materialOverrides?: Record<string, string>;
  animations?: {
    idle?: string;
    attack?: string;
    hurt?: string;
  };
};
```

El contrato se ajustará al integrar el primer GLB real.

No asumir que todos los personajes tienen la misma geometría, pivote, tamaño ni número de materiales. La escala debe validarse en la composición real de combate.

## 5. Animación

Para el primer combate, priorizar animaciones breves:
- Ataque: anticipación, desplazamiento, impacto y retorno.
- Daño: retroceso, pequeña sacudida y destello.
- Idle: movimiento mínimo.
- Defensa y curación: efectos reutilizables.

Usar transformaciones programadas mientras alcancen. Introducir AnimationMixer, esqueletos, clips o morph targets solo cuando haya un modelo que realmente los necesite.

## 6. Arquitectura de escenas

Separar escenas o módulos para:
- Menú y navegación.
- Selección de criatura.
- Combate.
- Escenario de prueba.
- Exploración 3D futura.
- Herramientas de desarrollo.

La escena de combate puede utilizar una cámara fija de tres cuartos. La cámara de exploración se definirá con un blockout 3D independiente.

## 7. Estructura de assets

Propuesta:

```
public/
  assets/
    characters/
      playable/
        spaghetti/
          spaghetti-master.glb
          metadata.json
      enemies/
        tomato-soldier/
      bosses/
        king-meatball/
    world/
      regions/
      buildings/
      props/
    materials/
    effects/
    ui/
  model-studio/
```

Los archivos fuente y los backups del Model Studio se conservan por separado de los modelos exportados para el runtime.

## 8. Rendimiento

- Mantener geometría y materiales moderados.
- Reutilizar materiales cuando sea apropiado.
- Evitar luces y sombras costosas en cada objeto.
- Cargar únicamente los modelos necesarios para la escena.
- Evitar generar mallas nuevas por frame.
- Disponer geometrías, materiales y texturas al descargar escenas.
- Probar en navegador de escritorio y hardware integrado.

La optimización se ajustará después de tener dos modelos reales y una escena de combate.

## 9. Persistencia

El primer prototipo puede guardar preferencias y progreso local. No construir cuentas, multijugador, backend ni sincronización en nube sin una necesidad validada.

El Model Studio guarda iteraciones en el navegador y permite exportar backup JSON. El GLB exportado se incorpora al repositorio como archivo de producción cuando la versión sea aprobada.

## 10. Pruebas técnicas

Antes de ampliar el roster:
- Cargar Spaghetti.glb sin errores.
- Cargar SoldadoTomate.glb sin errores.
- Comparar escala, pivote y orientación.
- Mostrar ambos modelos en la cámara de combate.
- Reproducir ataque y daño mediante movimientos cortos.
- Verificar rendimiento y memoria.
- Comprobar que las reglas de rodillos no dependen del renderer.
- Confirmar despliegue en GitHub Pages.

## 11. Qué no construir todavía

- Backend, cuentas o multijugador.
- Mundo abierto de gran tamaño.
- Rigging avanzado para todos los personajes.
- Simulación física compleja.
- Destructibilidad.
- Editor de niveles completo.
- Generación 3D por IA como dependencia obligatoria.

El primer objetivo sigue siendo un combate 3D manual por turnos que funcione con dos personajes bien construidos.
