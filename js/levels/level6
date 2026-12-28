// =========================================================
// PRÉCHARGEMENT DES ASSETS DU NIVEAU 6 (APPELÉ PAR BOOTSCENE)
// =========================================================
const LEVEL6_ASSET_DIR = './images/jeu/level6';
const LEVEL6_MUSIC_PATH = `${LEVEL6_ASSET_DIR}/musique_level6.mp3`;

// RACCOURCIS DE TEST TEMPORAIRES (passer à false avant la version finale)
const LEVEL6_DEBUG_SHORTCUTS = true;

function getLevel6ActiveId(scene) {
  const fromScene =
    (scene && scene.levelConfig && scene.levelConfig.id) ||
    (scene && scene.currentLevelId) ||
    (scene && scene.levelState && scene.levelState.levelId) ||
    null;

  if (fromScene) return fromScene;

  if (typeof game !== 'undefined' && game && game.scene && Array.isArray(game.scene.scenes)) {
    const activeSc = game.scene.scenes.find((s) => s && s.sys && s.sys.isActive());
    if (activeSc) {
      return (
        (activeSc.levelConfig && activeSc.levelConfig.id) ||
        activeSc.currentLevelId ||
        (activeSc.levelState && activeSc.levelState.levelId) ||
        null
      );
    }
  }
  return null;
}

function isLevel6Active(scene) {
  if (scene && scene.sys && scene.sys.isActive && !scene.sys.isActive()) {
    return false;
  }
  const activeId = getLevel6ActiveId(scene);
  if (activeId) return activeId === 'level6';
  return !!(scene && scene.levelState && scene.levelState.isLevel6);
}

function hasValidL6Texture(scene, key) {
  if (!scene || !scene.textures || !key) return false;
  if (!scene.textures.exists(key)) return false;
  const tex = scene.textures.get(key);
  return !!(tex && tex.key !== '__MISSING');
}

function loadLevel6Assets(scene) {
  if (!scene || !scene.load) return;

  const images = [
    { key: 'l6_slide1', path: `${LEVEL6_ASSET_DIR}/slide1.jpeg` },
    { key: 'l6_slide2', path: `${LEVEL6_ASSET_DIR}/slide2.jpeg` },
    { key: 'l6_slide3', path: `${LEVEL6_ASSET_DIR}/slide3.jpeg` },
    { key: 'l6_bg',     path: `${LEVEL6_ASSET_DIR}/fond_level6.jpeg` }
  ];

  images.forEach((item) => {
    if (!scene.textures.exists(item.key)) {
      scene.load.image(item.key, item.path);
    }
  });
}

// =========================================================
// GESTION DE LA MUSIQUE DU NIVEAU 6
// =========================================================
function applyL6MusicStateToAudio(audio) {
  if (!audio) return;
  const st = (typeof window !== 'undefined' && window.__l6MusicState) || { muted: false, volume: 0.5 };
  audio.muted = !!st.muted;
  audio.volume = Phaser.Math.Clamp(typeof st.volume === 'number' ? st.volume : 0.5, 0, 1);
}

if (typeof window !== 'undefined') {
  window.__l6MusicState = window.__l6MusicState || { muted: false, volume: 0.5 };
  window.setL6MusicState = function (muted, volume) {
    if (typeof muted === 'boolean') window.__l6MusicState.muted = muted;
    if (typeof volume === 'number') {
      window.__l6MusicState.volume = Phaser.Math.Clamp(volume, 0, 1);
    }
    const lvlSt = window.__l6ActiveLevelState;
    if (lvlSt && lvlSt._l6BgmAudio) {
      applyL6MusicStateToAudio(lvlSt._l6BgmAudio);
    }
  };
}

function playL6Music(scene, restart = false) {
  try {
    if (typeof sfx !== 'undefined' && typeof sfx.stopBGM === 'function') {
      sfx.stopBGM();
    }
  } catch (e) {}

  const st = scene && scene.levelState;
  if (st && st._l6BgmAudio) {
    if (!restart) {
      applyL6MusicStateToAudio(st._l6BgmAudio);
      if (st._l6BgmAudio.paused) {
        st._l6BgmAudio.play().catch(() => {});
      }
      return;
    }
    stopL6Music(scene);
  }

  try {
    const audio = new Audio(LEVEL6_MUSIC_PATH);
    audio.loop = true;
    applyL6MusicStateToAudio(audio);
    audio.play().catch(() => {});
    if (st) {
      st._l6BgmAudio = audio;
      window.__l6ActiveLevelState = st;
    }
  } catch (e) {}
}

function stopL6Music(scene) {
  const st = scene && scene.levelState;
  if (st && st._l6BgmAudio) {
    try {
      st._l6BgmAudio.pause();
      st._l6BgmAudio.currentTime = 0;
    } catch (e) {}
    st._l6BgmAudio = null;
  }
}

// =========================================================
// NETTOYAGE & RACCOURCIS DEBUG
// =========================================================
function cleanupLevel6Scene(scene) {
  stopL6Music(scene);
  if (typeof window !== 'undefined' && scene && window.__l6ActiveLevelState === scene.levelState) {
    window.__l6ActiveLevelState = null;
  }
  if (typeof sfx !== 'undefined' && typeof sfx.stopBGM === 'function') {
    sfx.stopBGM();
  }

  const st = scene && scene.levelState;
  if (st && st.isLevel6) {
    st.heroChosen = false;
    st._heroModalOpened = false;
    st.isLevel6 = false;
  }
  if (scene && scene.physics && scene.physics.world) {
    scene.physics.world.gravity.y = 900;
  }
}

function jumpToLevel6DebugPhase(scene, phase) {
  if (!LEVEL6_DEBUG_SHORTCUTS || !isLevel6Active(scene) || !scene || !scene.levelState) return;
  // À compléter dès que tu ajoutes les phases jouables du niveau 6
}

// =========================================================
// TEXTURES DE SECOURS (SOL INVISIBLE)
// =========================================================
function buildLevel6Textures(scene) {
  if (!scene.textures.exists('l6_floor_top')) {
    const c = document.createElement('canvas');
    c.width = 32;
    c.height = 32;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#251a42';
    ctx.fillRect(0, 0, 32, 32);
    scene.textures.addCanvas('l6_floor_top', c);
  }

  if (!scene.textures.exists('l6_floor_deep')) {
    const c = document.createElement('canvas');
    c.width = 32;
    c.height = 32;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#17102b';
    ctx.fillRect(0, 0, 32, 32);
    scene.textures.addCanvas('l6_floor_deep', c);
  }
}

// =========================================================
// NIVEAU 6
// =========================================================
registerLevel({
  id: 'level6',
  order: 6,
  useDefinitiveHeroes: true,
  heroTargetHeight: 74,
  menuLabel: 'Niveau 6',
  hudTitle: 'TIMIO',
  initialHero: 'timio',
  initialPortrait: 0,
  initialObjective: '',
  maxLives: 3,
  worldWidth: 2400, // à ajuster selon la longueur du niveau
  worldHeight: 480,
  floorY: 424,
  noDefaultBg: true,
  victoryBgKey: 'l6_bg',
  noCameraFollow: false,
  cameraZoom: 1,
  spawn: { x: 110, y: 424 },

  intro: {
    header: 'NIVEAU 6',
    text: '',
    enterLabel: '▶ COMMENCER'
  },

  // Même schéma que level5 : image de fond + texte par-dessus, rien en trop
  cutscenes: [
    {
      title: '',
      imageKey: 'l6_slide1',
      imagePath: './images/jeu/level6/slide1.jpeg',
      lines: [
        {
          speaker: '',
          noPortrait: true,
          color: '#d8cbff',
          text: "Texte slide 1 — relation entre Timio et Thayri, et révélation sur son lien avec le Grand Maître."
        }
      ]
    },
    {
      title: '',
      imageKey: 'l6_slide2',
      imagePath: './images/jeu/level6/slide2.jpeg',
      lines: [
        {
          speaker: '',
          noPortrait: true,
          color: '#d8cbff',
          text: "Texte slide 2 — rencontre entre Galathéa et Valtor."
        }
      ]
    },
    {
      title: '',
      imageKey: 'l6_slide3',
      imagePath: './images/jeu/level6/slide3.jpeg',
      lines: [
        {
          speaker: '',
          noPortrait: true,
          color: '#d8cbff',
          text: "Texte slide 3 — le souper, les révélations du Grand Maître sur les familles du trio et leurs dons, et le départ de Timio."
        }
      ]
    }
  ],

  buildLevel(scene) {
    const lvlCfg = scene.levelConfig || {};
    const floorY = scene.floorY || lvlCfg.floorY || 424;
    const worldW = scene.worldWidth || lvlCfg.worldWidth || 2400;
    const worldH = scene.worldHeight || lvlCfg.worldHeight || 480;

    buildLevel6Textures(scene);

    // Fond répété sans jointure visible (même logique que le niveau 5)
    if (hasValidL6Texture(scene, 'l6_bg')) {
      const bgTex = scene.textures.get('l6_bg');
      const src = bgTex.getSourceImage();
      if (src && src.width > 0 && src.height > 0) {
        const scale = worldH / src.height;
        const tileW = Math.floor(src.width * scale);
        const tileCount = Math.ceil(worldW / Math.max(1, tileW)) + 1;

        for (let i = 0; i < tileCount; i++) {
          const tileX = Math.round(i * tileW + tileW / 2);
          scene.add.image(tileX, worldH / 2, 'l6_bg')
            .setDepth(-10)
            .setDisplaySize(tileW + 2, worldH);
        }
      }
    } else {
      const bgGfx = scene.add.graphics().setDepth(-10);
      bgGfx.fillGradientStyle(0x0b0719, 0x0b0719, 0x1e133b, 0x1e133b, 1);
      bgGfx.fillRect(0, 0, worldW, worldH);
    }

    const st = HeroCombat.init(scene, {
      defaultTargetHeight: lvlCfg.heroTargetHeight || 74,
      timioTargetHeight: 74,
      keepOriginBottom: true
    });

    st.isLevel6 = true;
    st.levelId = 'level6';
    st.phase = 'start';

    if (scene.checkpoint) {
      scene.checkpoint.x = 110;
      scene.checkpoint.y = floorY - 40;
    }

    if (scene.platforms) {
      for (let x = 0; x < worldW + 32; x += 32) {
        const topTile = scene.platforms.create(x + 16, floorY + 16, 'l6_floor_top');
        const deepTile = scene.platforms.create(x + 16, floorY + 48, 'l6_floor_deep');
        topTile.setVisible(false);
        deepTile.setVisible(false);
        if (topTile.body) topTile.body.updateFromGameObject();
        if (deepTile.body) deepTile.body.updateFromGameObject();
      }
    }

    const onL6DebugKey = (e) => {
      if (!LEVEL6_DEBUG_SHORTCUTS) return;
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      if (!isLevel6Active(scene) || scene.isPaused || scene.isLeavingScene) return;
      const phaseByKey = {
        // Exemple : Digit2: 'p2', Numpad2: 'p2'
      };
      const targetPhase = phaseByKey[e.code];
      if (!targetPhase) return;
      e.preventDefault();
      jumpToLevel6DebugPhase(scene, targetPhase);
    };
    if (LEVEL6_DEBUG_SHORTCUTS) {
      window.addEventListener('keydown', onL6DebugKey);
    }

    const onLevel6Cleanup = () => {
      window.removeEventListener('keydown', onL6DebugKey);
      scene.events.off('shutdown', onLevel6Cleanup);
      scene.events.off('destroy', onLevel6Cleanup);
      cleanupLevel6Scene(scene);
    };
    scene.events.once('shutdown', onLevel6Cleanup);
    scene.events.once('destroy', onLevel6Cleanup);
  },

  onAfterPlayerCreate(scene) {
    if (!isLevel6Active(scene) || !scene || !scene.player) return;
    const lvlCfg = scene.levelConfig || {};
    const spawnCfg = lvlCfg.spawn || scene.spawn || { x: 110, y: 424 };
    const floorY = scene.floorY || lvlCfg.floorY || 424;
    scene.player.setOrigin(0.5, 1);
    scene.player.setPosition(spawnCfg.x || 110, floorY - 40);
  },

  onStart(scene) {
    if (!isLevel6Active(scene)) return;
    const st = scene.levelState;
    if (st && st._heroModalOpened) return;
    if (st) st._heroModalOpened = true;

    const lvlCfg = scene.levelConfig || {};
    const spawnCfg = lvlCfg.spawn || scene.spawn || { x: 110, y: 424 };
    const floorY = scene.floorY || lvlCfg.floorY || 424;

    HeroCombat.openSelectionModal(
      scene,
      (choice) => {
        if (!isLevel6Active(scene)) return;
        if (scene.levelState) {
          scene.levelState.selectedHero = choice.key;
          scene.levelState.heroChosen = true;
        }
        if (scene.player) {
          scene.player.setOrigin(0.5, 1);
          scene.player.setPosition(spawnCfg.x || 110, floorY - 40);
          scene.player.setVelocity(0, 0);
        }
        playL6Music(scene);
      },
      { title: 'CHOISIS TON HÉROS' }
    );
  },

  onAction(scene) {
    if (!isLevel6Active(scene) || !scene || scene.dialogueActive || !scene.player) return;
    const st = scene.levelState;
    if (!st || !st.isLevel6 || !st.heroChosen) return;
    HeroCombat.performAttack(scene, null, null);
  },

  onUltimate(scene) {
    if (!isLevel6Active(scene) || !scene || scene.dialogueActive || !scene.player) return;
    const st = scene.levelState;
    if (!st || !st.isLevel6 || !st.heroChosen) return;
    HeroCombat.performAttack(scene, null, null);
  },

  onUpdate(scene, time, delta, isDialogue) {
    if (!isLevel6Active(scene)) return;
    const st = scene && scene.levelState;
    if (!st || !st.isLevel6) return;

    if (scene.player && scene.player.originY !== 1) {
      scene.player.setOrigin(0.5, 1);
    }

    if (!st.heroChosen) {
      if (scene.player && scene.player.body) {
        scene.player.setVelocity(0, 0);
      }
      return;
    }

    HeroCombat.update(scene, time);

    if (isDialogue && scene.player && scene.player.body) {
      scene.player.setVelocity(0, 0);
    }
  },

  victory: {
    title: 'NIVEAU 6 TERMINÉ !',
    text: '',
    replayLabel: '↺ REJOUER'
  }
});
