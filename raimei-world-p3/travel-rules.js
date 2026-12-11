(() => {
  'use strict';

  const MAPS = Object.freeze({
    plaza: {
      id: 'plaza',
      name: '広場',
      width: 1280,
      height: 960,
      spawns: {
        start: { x: 640, y: 480 },
        fromTestRoom: { x: 640, y: 620 }
      }
    },
    testRoom: {
      id: 'testRoom',
      name: '仮マップ2',
      width: 960,
      height: 720,
      spawns: {
        start: { x: 480, y: 520 },
        fromPlaza: { x: 480, y: 300 }
      }
    }
  });

  // P2 only: both prototype maps are open, and each has one return route.
  // A missing route is treated as unavailable, rather than allowing a free warp.
  const TRANSITIONS = Object.freeze({
    plaza: Object.freeze({
      testRoom: Object.freeze({ spawnId: 'fromPlaza' })
    }),
    testRoom: Object.freeze({
      plaza: Object.freeze({ spawnId: 'fromTestRoom' })
    })
  });

  function getAvailableDestinations(mapId) {
    const exits = TRANSITIONS[mapId];
    if (!exits || !MAPS[mapId]) return [];

    return Object.entries(exits).flatMap(([destinationId, route]) => {
      const destination = MAPS[destinationId];
      if (!destination || destinationId === mapId) return [];
      return [{
        id: destinationId,
        name: destination.name,
        spawnId: route.spawnId
      }];
    });
  }

  function getSpawnPoint(mapId, spawnId) {
    const map = MAPS[mapId];
    const spawn = map && map.spawns ? map.spawns[spawnId] : null;
    if (!spawn || !Number.isFinite(spawn.x) || !Number.isFinite(spawn.y)) {
      return null;
    }
    return { x: spawn.x, y: spawn.y };
  }

  function buildTravelPlan(fromMapId, toMapId) {
    const fromMap = MAPS[fromMapId];
    const toMap = MAPS[toMapId];
    const route = TRANSITIONS[fromMapId] && TRANSITIONS[fromMapId][toMapId];

    if (!fromMap || !toMap || fromMapId === toMapId || !route) {
      return null;
    }

    const spawn = getSpawnPoint(toMapId, route.spawnId);
    if (!spawn) return null;

    return {
      fromMapId,
      toMapId,
      spawnId: route.spawnId,
      spawn,
      loadingMs: 650
    };
  }

  globalThis.RaimeiWorldRules = Object.freeze({
    MAPS,
    TRANSITIONS,
    getAvailableDestinations,
    getSpawnPoint,
    buildTravelPlan
  });
})();