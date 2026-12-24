// =========================================================
// PRÉCHARGEMENT DES ASSETS DU NIVEAU 5 (APPELÉ PAR BOOTSCENE)
// =========================================================
const LEVEL5_PORTRAIT_KEYS = [
  'l5_tab1',
  'l5_tab2',
  'l5_tab3',
  'l5_tab4',
  'l5_tab5',
  'l5_tab6'
];
const LEVEL5_ARMOR_KEY = 'l5_armor';

// CLÉS DES FUTURS SPRITES PERSONNALISÉS (PHASES 3, 4 & 5)
// Dès qu'une image est chargée dans BootScene sous l'une de ces clés,
// elle remplace automatiquement le sprite de secours généré par le code.
const LEVEL5_FINALE_TEXTURE_KEYS = {
  skyBg: 'l5_sky_bg_v2',                   // fondnuagev2.jpeg (Phase 3)
  skyBgAlt: 'l5_sky_bg_v1',                // fondnuagev1.jpeg (variante si tu préfères v1)
  skyFallBg: 'l5_sky_fall_bg',             // fondnuagechute.jpeg (Phase 4 vertical)
  p5Bg: 'l5_p5_bg',                        // futur fond dédié à la Phase 5 (fallback: cine_terrasse_vent)
  duoTimioSide: 'l5_p3_timio_sheet',       // timio_griffon_vol.png (4 frames)
  duoCelesSide: 'l5_p3_celes_sheet',       // celes_griffon_vol.png (4 frames)
  duoGalatheaSide: 'l5_p3_galathea_sheet', // galathea_griffon_vol.png (4 frames)
  galatheaFall: 'l5_p4_galathea_sheet',    // galathea_griffonvuebas.png (4 frames)
  witchBroom: 'l5_witch_broom_sheet',      // sorciere_balai.png (4 frames)
  witchFall: 'l5_witch_fall_sheet',        // sorciere_chute.png (2 ou 4 frames)
  witchAttack: 'l5_witch_attack_sheet',    // sorciere_attaque.png (4 frames)
  timioShield: 'l5_timio_shield_sheet',    // timio_bouclier.png (4 frames)
  timioPanic: 'l5_timio_panic_sheet',      // timio_chute_comique.png (4 frames)
  celesFall: 'l5_celes_fall_sheet',        // celes_chute.png (4 frames)
  gargoyle1: 'l5_gargoyle1_sheet',         // gargouille1.png (4 frames)
  gargoyle2: 'l5_gargoyle2_sheet',         // gargouille2.png (4 frames)
  gargoyle3: 'l5_gargoyle3_sheet',         // gargouille3.png (4 frames)
  witchCat: 'l5_witch_cat_sheet',          // sorciere_chat.png (4 frames)
  cineWitchDestroyGargoyles: 'l5_cine_witch_destroy_gargoyles', // futur fond destruction des gargouilles
  cineFinalFaceoff: 'l5_cine_final_faceoff',                    // combatfinal.jpeg
  spellGreen: 'l5_spell_green_sprite',     // absent du dossier -> fallback procédural conservé
  spellReflected: 'l5_spell_reflect_sprite'// idem
};


// Orientation des planches de vol en Phase 3 (false = regarde vers la gauche, poursuivi par la sorcière)
const LEVEL5_P3_FLIP_X = {
  timio: false,
  celes: false,
  galathea: false
};


// RACCOURCIS DE TEST TEMPORAIRES (passer à false avant la version finale)
const LEVEL5_DEBUG_SHORTCUTS = true;

// PARAMÈTRES DES PHASES FINALES (3, 4 & 5)
const LEVEL5_FINALE_CFG = {
  p3MaxHits: 3,
  p3ForceHitSec: 45,
  p3BaseScroll: 420,
  p3ScrollRamp: 18,
  p3PlayerXRatio: 0.25,
  p4DurationSec: 30,
  p4Scroll: 540,
  p5ReflectsToWin: 15,
  p5Sub1Reflects: 15,
  p5Sub2Reflects: 15,
  p5Sub3Reflects: 3,
  p5ShieldActiveMs: 560,
  p5ShieldCooldownMs: 820,
  p5CharScale: 1.25 // grossissement exclusif au combat final (Phase 5)
};

// RÉGLAGE MANUEL DES ÉLÉMENTS DU COULOIR (PHASE 1 ~5900PX) :
// - type: 'portrait' (alterne tableau1..6) ou 'armor' (statue armure)
// - x: position horizontale dans le couloir (augmente pour décaler à droite)
// - offsetY: réglage fin vertical en pixels (+ = descend, - = monte)
const LEVEL5_PROPS = [
  { type: 'portrait', x: 340,  offsetY: 0 },
  { type: 'portrait', x: 685,  offsetY: 0 },
  { type: 'armor',    x: 940,  offsetY: 30 },
  { type: 'portrait', x: 1365, offsetY: 0 },
  { type: 'portrait', x: 1705, offsetY: 0 },
  { type: 'armor',    x: 1962, offsetY: 30 },
  { type: 'portrait', x: 2390, offsetY: 0 },
  { type: 'portrait', x: 2730, offsetY: 0 },
  { type: 'armor',    x: 2990, offsetY: 30 },
  { type: 'portrait', x: 3412, offsetY: 0 },
  { type: 'portrait', x: 3755, offsetY: 0 },
  { type: 'armor',    x: 4015, offsetY: 30 },
  { type: 'portrait', x: 4437, offsetY: 0 },
  { type: 'portrait', x: 4780, offsetY: 0 },
  { type: 'armor',    x: 5040, offsetY: 30 },
  { type: 'portrait', x: 5460, offsetY: 0 }
];

// RÉGLAGE FIN VERTICAL DES COMPAGNONS (en pixels, par rapport à scene.player.y)
const LEVEL5_COMPANION_FOOT_OFFSET = {
  timio: 0,
  celes: 0,
  galathea: 0
};

function getLevel5ActiveId(scene) {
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

function isLevel5Active(scene) {
  if (scene && scene.sys && scene.sys.isActive && !scene.sys.isActive()) {
    return false;
  }
  const activeId = getLevel5ActiveId(scene);
  if (activeId) return activeId === 'level5';
  return !!(scene && scene.levelState && scene.levelState.isLevel5);
}

function hasValidL5Texture(scene, key) {
  if (!scene || !scene.textures || !key) return false;
  if (!scene.textures.exists(key)) return false;
  const tex = scene.textures.get(key);
  return !!(tex && tex.key !== '__MISSING');
}

function pickL5Texture(scene, preferredKey, fallbackKey) {
  return hasValidL5Texture(scene, preferredKey) ? preferredKey : fallbackKey;
}

function safeSetL5Frame(sprite, frameIdx) {
  if (!sprite || !sprite.texture) return;
  if (sprite.texture.has(frameIdx)) {
    sprite.setFrame(frameIdx);
  } else if (sprite.texture.has(0)) {
    sprite.setFrame(0);
  }
}

function restoreL5FullLives(scene) {
  if (!scene || typeof scene.maxLives !== 'number') return;
  const prev = typeof scene.lives === 'number' ? scene.lives : scene.maxLives;
  scene.lives = scene.maxLives;
  if (typeof scene.updateHeartsUI === 'function') {
    for (let idx = 0; idx < scene.maxLives; idx++) {
      if (idx >= prev || prev !== scene.maxLives) {
        scene.updateHeartsUI(idx);
      }
    }
  }
}

function loadLevel5Assets(scene) {
  if (!scene || !scene.load) return;
  if (!scene.textures.exists('cine_terrasse_vent')) {
    scene.load.image('cine_terrasse_vent', './images/jeu/level5/terrasse_vent.jpeg');
  }
  if (!scene.textures.exists('cine_salle_potions')) {
    scene.load.image('cine_salle_potions', './images/jeu/level5/salle_potions.jpeg');
  }
  if (!scene.textures.exists('couloir_bg')) {
    scene.load.image('couloir_bg', './images/jeu/level5/couloir_bg.jpeg');
  }
    if (!scene.textures.exists('morla_portrait')) {
    scene.load.image('morla_portrait', './images/jeu/level5/morla_portrait.jpeg');
  }
  if (!scene.textures.exists('l5_cine_chain_broom')) {
    scene.load.image('l5_cine_chain_broom', './images/jeu/level5/fondchainebalai.jpeg');
  }
    if (!scene.textures.exists('l5_cine_celes_trapped')) {
    scene.load.image('l5_cine_celes_trapped', './images/jeu/level5/celespiege.jpeg');
  }
  if (!scene.textures.exists('l5_cine_timio_fall')) {
    scene.load.image('l5_cine_timio_fall', './images/jeu/level5/timiochuteair.jpeg');
  }
  if (!scene.textures.exists('l5_cine_celes_fall')) {
    scene.load.image('l5_cine_celes_fall', './images/jeu/level5/celeschuteair.jpeg');
  }
    if (!scene.textures.exists('l5_cine_galathea_horrified')) {
    scene.load.image('l5_cine_galathea_horrified', './images/jeu/level5/galatheahorrifie.jpeg');
  }
   if (!scene.textures.exists(LEVEL5_FINALE_TEXTURE_KEYS.cineWitchDestroyGargoyles)) {
    scene.load.image(LEVEL5_FINALE_TEXTURE_KEYS.cineWitchDestroyGargoyles, './images/jeu/level5/sorciere_detruit_gargouilles.jpeg');
  }
  if (!scene.textures.exists(LEVEL5_FINALE_TEXTURE_KEYS.cineFinalFaceoff)) {
    scene.load.image(LEVEL5_FINALE_TEXTURE_KEYS.cineFinalFaceoff, './images/jeu/level5/combatfinal.jpeg');
  }
  if (!scene.textures.exists(LEVEL5_FINALE_TEXTURE_KEYS.p5Bg)) {
    scene.load.image(LEVEL5_FINALE_TEXTURE_KEYS.p5Bg, './images/jeu/level5/fondcombatfinal.jpeg');
  }

  const sheetFiles = [
    { key: 'l5_tab1', path: './images/jeu/level5/tableau1.png' },
    { key: 'l5_tab2', path: './images/jeu/level5/tableau2.png' },
    { key: 'l5_tab3', path: './images/jeu/level5/tableau3.png' },
    { key: 'l5_tab4', path: './images/jeu/level5/tableau4.png' },
    { key: 'l5_tab5', path: './images/jeu/level5/tableau5.png' },
    { key: 'l5_tab6', path: './images/jeu/level5/tableau6.png' },
    { key: LEVEL5_ARMOR_KEY, path: './images/jeu/level5/armure.png' },
    { key: 'l5_spider_sheet', path: './images/jeu/level5/araignee.png' }
  ];

  const finaleAssets = [
    { key: LEVEL5_FINALE_TEXTURE_KEYS.skyBg,           path: './images/jeu/level5/fondnuagev2.jpeg' },
    { key: LEVEL5_FINALE_TEXTURE_KEYS.skyBgAlt,        path: './images/jeu/level5/fondnuagev1.jpeg' },
    { key: LEVEL5_FINALE_TEXTURE_KEYS.skyFallBg,       path: './images/jeu/level5/fondnuagechute.jpeg' },
    { key: LEVEL5_FINALE_TEXTURE_KEYS.duoTimioSide,    path: './images/jeu/level5/timio_griffon_vol.png' },
    { key: LEVEL5_FINALE_TEXTURE_KEYS.duoCelesSide,    path: './images/jeu/level5/celes_griffon_vol.png' },
    { key: LEVEL5_FINALE_TEXTURE_KEYS.duoGalatheaSide, path: './images/jeu/level5/galathea_griffon_vol.png' },
    { key: LEVEL5_FINALE_TEXTURE_KEYS.galatheaFall,    path: './images/jeu/level5/galathea_griffonvuebas.png' },
    { key: LEVEL5_FINALE_TEXTURE_KEYS.witchBroom,      path: './images/jeu/level5/sorciere_balai.png' },
    { key: LEVEL5_FINALE_TEXTURE_KEYS.witchFall,       path: './images/jeu/level5/sorciere_chute.png' },
    { key: LEVEL5_FINALE_TEXTURE_KEYS.witchAttack,     path: './images/jeu/level5/sorciere_attaque.png' },
    { key: LEVEL5_FINALE_TEXTURE_KEYS.timioShield,     path: './images/jeu/level5/timio_bouclier.png' },
    { key: LEVEL5_FINALE_TEXTURE_KEYS.timioPanic,      path: './images/jeu/level5/timio_chute_comique.png' },
    { key: LEVEL5_FINALE_TEXTURE_KEYS.celesFall,       path: './images/jeu/level5/celes_chute.png' },
    { key: LEVEL5_FINALE_TEXTURE_KEYS.gargoyle1,       path: './images/jeu/level5/gargouille1.png' },
    { key: LEVEL5_FINALE_TEXTURE_KEYS.gargoyle2,       path: './images/jeu/level5/gargouille2.png' },
    { key: LEVEL5_FINALE_TEXTURE_KEYS.gargoyle3,       path: './images/jeu/level5/gargouille3.png' },
    { key: LEVEL5_FINALE_TEXTURE_KEYS.witchCat,        path: './images/jeu/level5/sorciere_chat.png' }
  ];

  finaleAssets.forEach((item) => {
    if (!scene.textures.exists(item.key)) {
      scene.load.image(item.key, item.path);
    }
  });

  sheetFiles.forEach((item) => {
    if (!scene.textures.exists(item.key)) {
      scene.load.image(item.key, item.path);
    }
  });
}

function sliceHorizontalSheet(scene, key, cols) {
  if (!hasValidL5Texture(scene, key)) return;
  const tex = scene.textures.get(key);
  const srcImg = tex.getSourceImage();
  if (!srcImg || !srcImg.width || !srcImg.height) return;
  if (tex.has(0) && tex.has(cols - 1)) return;

  const frameW = Math.max(1, Math.floor(srcImg.width / cols));
  const frameH = Math.max(1, Math.floor(srcImg.height));
  for (let i = 0; i < cols; i++) {
    if (!tex.has(i)) {
      tex.add(i, 0, i * frameW, 0, frameW, frameH);
    }
  }
}

function ensureLevel5SpriteSheets(scene) {
  if (!scene || !scene.textures) return;
  const allKeys = [...LEVEL5_PORTRAIT_KEYS, LEVEL5_ARMOR_KEY];
  allKeys.forEach((key) => sliceHorizontalSheet(scene, key, 4));
  if (hasValidL5Texture(scene, 'l5_spider_sheet')) {
    sliceHorizontalSheet(scene, 'l5_spider_sheet', 8);
  }

  // Toutes tes planches finales en 4 colonnes
  [
    LEVEL5_FINALE_TEXTURE_KEYS.duoTimioSide,
    LEVEL5_FINALE_TEXTURE_KEYS.duoCelesSide,
    LEVEL5_FINALE_TEXTURE_KEYS.duoGalatheaSide,
    LEVEL5_FINALE_TEXTURE_KEYS.galatheaFall,
    LEVEL5_FINALE_TEXTURE_KEYS.witchBroom,
    LEVEL5_FINALE_TEXTURE_KEYS.witchAttack,
    LEVEL5_FINALE_TEXTURE_KEYS.timioShield,
    LEVEL5_FINALE_TEXTURE_KEYS.timioPanic,
    LEVEL5_FINALE_TEXTURE_KEYS.celesFall,
    LEVEL5_FINALE_TEXTURE_KEYS.gargoyle1,
    LEVEL5_FINALE_TEXTURE_KEYS.gargoyle2,
    LEVEL5_FINALE_TEXTURE_KEYS.gargoyle3,
    LEVEL5_FINALE_TEXTURE_KEYS.witchCat
  ].forEach((key) => {
    if (hasValidL5Texture(scene, key)) {
      sliceHorizontalSheet(scene, key, 4);
    }
  });

  // Détection auto 2 ou 4 frames pour sorciere_chute.png
  if (hasValidL5Texture(scene, LEVEL5_FINALE_TEXTURE_KEYS.witchFall)) {
    const tex = scene.textures.get(LEVEL5_FINALE_TEXTURE_KEYS.witchFall);
    const src = tex.getSourceImage();
    if (src && src.width && src.height && src.width >= src.height * 2.8) {
      sliceHorizontalSheet(scene, LEVEL5_FINALE_TEXTURE_KEYS.witchFall, 4);
    } else if (src && src.width && src.height && src.width >= src.height * 1.5) {
      sliceHorizontalSheet(scene, LEVEL5_FINALE_TEXTURE_KEYS.witchFall, 2);
    }
  }
}


function cleanupLevel5Finale(scene) {
  const st = scene && scene.levelState;
  const f = st && st.finale;
  if (!f) return;

  if (typeof f.slideWaitCleanup === 'function') {
    try { f.slideWaitCleanup(); } catch (e) {}
    f.slideWaitCleanup = null;
  }

  clearL5FinaleProjectiles(f);

  const destroyObj = (obj) => {
    if (!obj) return;
    try {
      if (scene && scene.tweens) scene.tweens.killTweensOf(obj);
    } catch (e) {}
    try {
      if (obj.destroy) obj.destroy();
    } catch (e) {}
  };

  destroyObj(f.terraceBg);
  destroyObj(f.transitionBg);
  destroyObj(f.bgTile);
  destroyObj(f.p5Backdrop);
  destroyObj(f.p5FloorGfx);
  destroyObj(f.playerSpr);
  destroyObj(f.witchSpr);
  destroyObj(f.fallingDuo);
  destroyObj(f.celesFallSpr);
  destroyObj(f.timioFallSpr);
  destroyObj(f.bubbleGfx);
  destroyObj(f.chainGfx);
  destroyObj(f.shieldGfx);
  destroyObj(f.shieldBarGfx);
  destroyObj(f.p5TipBg);
  destroyObj(f.p5TipText);
  destroyObj(f.hudText);
  destroyObj(f.p4HeartSpr);
  destroyObj(f.hudBg);
  destroyObj(f.lightningGfx);
  f.lightningGfx = null;
  destroyObj(f.p5StrikeGfx);
  f.p5StrikeGfx = null;
  if (Array.isArray(f.p5SkyHearts)) {
  f.p5SkyHearts.forEach((h) => {
  destroyObj(h && h.glow);
  destroyObj(h && h.sprite);
    });
  }
  f.p5SkyHearts = [];
  destroyL5BossBar(f);

  if (Array.isArray(f.gargoyles)) {
    f.gargoyles.forEach(destroyObj);
  }
  f.gargoyles = [];

  if (Array.isArray(f.tempFx)) {
    f.tempFx.forEach(destroyObj);
  }
  f.tempFx = [];

    if (
    scene &&
    f.p5TimioBaseKey &&
    typeof f._prevTimioFilter === 'number' &&
    hasValidL5Texture(scene, f.p5TimioBaseKey)
  ) {
    scene.textures.get(f.p5TimioBaseKey).setFilter(f._prevTimioFilter);
  }
    f._prevTimioFilter = null;
  if (f.bgSkyBackdrop) {
    f.bgSkyBackdrop.destroy();
    f.bgSkyBackdrop = null;
  }

  f.active = false;
  f.step = 'idle';
  f.keys = null;
  st.finale = null;

  setL5ObjectiveBannerVisible(scene, true);

  if (scene && scene.player) {
    scene.player.setVisible(true);
    if (scene.player.body) scene.player.body.enable = true;
  }
}

function applyL5MusicStateToAudio(audio) {
  if (!audio) return;
  const st = (typeof window !== 'undefined' && window.__l5MusicState) || { muted: false, volume: 0.5 };
  audio.muted = !!st.muted;
  audio.volume = Phaser.Math.Clamp(typeof st.volume === 'number' ? st.volume : 0.5, 0, 1);
}

if (typeof window !== 'undefined') {
  window.__l5MusicState = window.__l5MusicState || { muted: false, volume: 0.5 };
  window.setL5MusicState = function (muted, volume) {
    if (typeof muted === 'boolean') window.__l5MusicState.muted = muted;
    if (typeof volume === 'number') {
      window.__l5MusicState.volume = Phaser.Math.Clamp(volume, 0, 1);
    }
    const lvlSt = window.__l5ActiveLevelState;
    if (!lvlSt) return;
    ['_p3BgmAudio', '_p4BgmAudio', '_p5BgmAudio'].forEach((k) => {
      applyL5MusicStateToAudio(lvlSt[k]);
    });
  };
}

function playL5Phase3Music(scene) {
  stopL5Phase3Music(scene);
  stopL5Phase4Music(scene);
  stopL5Phase5Music(scene);
  try {
  if (typeof sfx !== 'undefined' && typeof sfx.stopBGM === 'function') {
      sfx.stopBGM();
    }
  } catch (e) {}

    try {
    const audio = new Audio('./images/jeu/level5/coursepoursuitesorciere.mp3');
    audio.loop = true;
    applyL5MusicStateToAudio(audio);
    audio.play().catch(() => {});
    if (scene && scene.levelState) {
      scene.levelState._p3BgmAudio = audio;
      window.__l5ActiveLevelState = scene.levelState;
    }
  } catch (e) {}
}

function stopL5Phase3Music(scene) {
  const st = scene && scene.levelState;
  if (st && st._p3BgmAudio) {
    try {
      st._p3BgmAudio.pause();
      st._p3BgmAudio.currentTime = 0;
    } catch (e) {}
    st._p3BgmAudio = null;
  }
}

function playL5Phase4Music(scene, restart = false) {
  stopL5Phase3Music(scene);
  stopL5Phase5Music(scene);
  try {
  if (typeof sfx !== 'undefined' && typeof sfx.stopBGM === 'function') {
      sfx.stopBGM();
    }
  } catch (e) {}

  const st = scene && scene.levelState;
  if (st && st._p4BgmAudio) {
       if (!restart) {
      applyL5MusicStateToAudio(st._p4BgmAudio);
      if (st._p4BgmAudio.paused) {
        st._p4BgmAudio.play().catch(() => {});
      }
      return;
    }
    stopL5Phase4Music(scene);
  }

  try {
    const audio = new Audio('./images/jeu/level5/chutegroupe.mp3');
    audio.loop = true;
    applyL5MusicStateToAudio(audio);
    audio.play().catch(() => {});
    if (st) {
      st._p4BgmAudio = audio;
      window.__l5ActiveLevelState = st;
    }
  } catch (e) {}
}

function stopL5Phase4Music(scene) {
  const st = scene && scene.levelState;
  if (st && st._p4BgmAudio) {
    try {
      st._p4BgmAudio.pause();
      st._p4BgmAudio.currentTime = 0;
    } catch (e) {}
    st._p4BgmAudio = null;
  }
}

function playL5Phase5Music(scene, restart = false) {
  stopL5Phase3Music(scene);
  stopL5Phase4Music(scene);
  try {
    if (typeof sfx !== 'undefined' && typeof sfx.stopBGM === 'function') {
      sfx.stopBGM();
    }
  } catch (e) {}

  const st = scene && scene.levelState;
  if (st && st._p5BgmAudio) {
    if (!restart) {
      applyL5MusicStateToAudio(st._p5BgmAudio); // <-- AJOUT 1 : réapplique le mute/volume avant de relancer
      if (st._p5BgmAudio.paused) {
        st._p5BgmAudio.play().catch(() => {});
      }
      return;
    }
    stopL5Phase5Music(scene);
  }

  try {
    const audio = new Audio('./images/jeu/level5/combatfinalsorciere.mp3');
    audio.loop = true;
    applyL5MusicStateToAudio(audio);            // <-- AJOUT 2 : remplace audio.volume = 0.5;
    audio.play().catch(() => {});
    if (st) {
      st._p5BgmAudio = audio;
      window.__l5ActiveLevelState = st;        // <-- AJOUT 3 : permet au menu Pause de retrouver la piste
    }
  } catch (e) {}
}


function stopL5Phase5Music(scene) {
  const st = scene && scene.levelState;
  if (st && st._p5BgmAudio) {
    try {
      st._p5BgmAudio.pause();
      st._p5BgmAudio.currentTime = 0;
    } catch (e) {}
    st._p5BgmAudio = null;
  }
}


function setL5ObjectiveBannerVisible(scene, visible) {
  if (!scene) return;
  const st = scene.levelState;
  if (!st) return;

    if (!visible) {
    const entries = Array.isArray(st._hiddenObjectiveEntries) ? st._hiddenObjectiveEntries : [];
    const seen = new Set();
    entries.forEach((entry) => {
      if (entry && entry.obj && entry.obj.active !== false && typeof entry.obj.setVisible === 'function') {
        seen.add(entry.obj);
        entry.obj.setVisible(false);
      }
    });

    const rememberAndHide = (obj) => {
      if (!obj || seen.has(obj) || obj.active === false || typeof obj.setVisible !== 'function') return;
      seen.add(obj);
      entries.push({ obj, wasVisible: obj.visible !== false });
      obj.setVisible(false);
    };

    const objText = scene.objectiveText || null;
    if (objText) {
      rememberAndHide(objText);
      if (objText.parentContainer && Array.isArray(objText.parentContainer.list) && objText.parentContainer.list.length <= 4) {
        const hasProtected = objText.parentContainer.list.some((c) => {
          const tk = c && c.texture && c.texture.key ? String(c.texture.key).toLowerCase() : '';
          return tk.includes('heart') || tk.includes('pause') || tk.includes('portrait') || tk.includes('sound') || tk.includes('audio');
        });
        if (!hasProtected) rememberAndHide(objText.parentContainer);
      }
    }

    Object.keys(scene).forEach((key) => {
      if (!/obj(ective)?/i.test(key) || /hearts?|pause|portrait|sound|audio/i.test(key)) return;
      const val = scene[key];
      if (!val || typeof val !== 'object') return;
      if (val === scene.levelConfig || val === scene.levelState || val === scene.player) return;
      if (typeof val.setVisible === 'function') {
        rememberAndHide(val);
      }
    });

    if (scene.children && Array.isArray(scene.children.list)) {
      const w = scene.scale ? scene.scale.width : 800;
      const h = scene.scale ? scene.scale.height : 480;
      let objBounds = null;
      if (objText && typeof objText.getBounds === 'function') {
        try { objBounds = objText.getBounds(); } catch (e) {}
      }
      let probeBounds = null;
      if (objBounds) {
        probeBounds = new Phaser.Geom.Rectangle(
          objBounds.x - 8,
          objBounds.y - 6,
          Math.max(80, objBounds.width + 16),
          Math.max(24, objBounds.height + 12)
        );
      } else if (objText) {
        probeBounds = new Phaser.Geom.Rectangle(objText.x - 8, objText.y - 6, 120, 28);
      }
      const objDepth = objText && typeof objText.depth === 'number' ? objText.depth : 100;
      const f = st.finale || {};
      const excluded = new Set([
        f.bgTile, f.terraceBg, f.transitionBg, f.p5Backdrop, f.p5FloorGfx,
        f.playerSpr, f.witchSpr, f.celesFallSpr, f.timioFallSpr,
        f.shieldGfx, f.shieldBarGfx, f.p5TipBg, f.p5TipText,
        f.hudBg, f.hudText, ...(f.gargoyles || [])
      ]);

      scene.children.list.forEach((child) => {
        if (!child || seen.has(child) || excluded.has(child) || child.active === false) return;
        if (child.scrollFactorX !== 0 || child.scrollFactorY !== 0) return;

        if (child.type === 'Text' && typeof child.text === 'string') {
          if (/^objectif\b/i.test(child.text.trim())) {
            rememberAndHide(child);
          }
          return;
        }

        if (
          probeBounds &&
          (child.type === 'Rectangle' || child.type === 'Image' || child.type === 'NineSlice' || child.type === 'Container' || child.type === 'Graphics') &&
          typeof child.getBounds === 'function' &&
          (typeof child.depth !== 'number' || child.depth <= objDepth)
        ) {
          const texKey = child.texture && child.texture.key ? String(child.texture.key).toLowerCase() : '';
          if (/heart|pause|portrait|sound|audio|mute|btn|button/.test(texKey)) return;
          let cb = null;
          try { cb = child.getBounds(); } catch (e) {}
          if (!cb) return;
          const isBanner = cb.width <= w + 4 && cb.height < h * 0.25 && cb.width > 40 && cb.height > 14;
          if (isBanner && Phaser.Geom.Rectangle.Overlaps(cb, probeBounds)) {
            rememberAndHide(child);
          }
        }
      });
    }

    st._hiddenObjectiveEntries = entries;
    return;
  }


  if (Array.isArray(st._hiddenObjectiveEntries)) {
    st._hiddenObjectiveEntries.forEach((entry) => {
      if (entry && entry.obj && entry.obj.active !== false && typeof entry.obj.setVisible === 'function') {
        entry.obj.setVisible(entry.wasVisible);
      }
    });
    st._hiddenObjectiveEntries = null;
  } else if (scene.objectiveText && typeof scene.objectiveText.setVisible === 'function') {
    scene.objectiveText.setVisible(true);
  }
}


function showL5TransitionBg(scene, f, texKey) {
  if (f.transitionBg && f.transitionBg.destroy) {
    try { f.transitionBg.destroy(); } catch (e) {}
    f.transitionBg = null;
  }
  if (!texKey || !hasValidL5Texture(scene, texKey)) return;
   const scale = typeof RENDER_SCALE === 'number' ? RENDER_SCALE : 1;
  const w = scene.scale.width / scale;
  const h = scene.scale.height / scale;
  f.transitionBg = scene.add.image(w / 2, h / 2, texKey)
    .setDisplaySize(w, h)
    .setScrollFactor(0)
    .setDepth(27);
}

function clearL5TransitionBg(f) {
  if (f && f.transitionBg && f.transitionBg.destroy) {
    try { f.transitionBg.destroy(); } catch (e) {}
  }
  if (f) f.transitionBg = null;
}

function cleanupLevel5Scene(scene) {
  stopL5Phase3Music(scene);
  stopL5Phase4Music(scene);
  stopL5Phase5Music(scene);
  if (typeof window !== 'undefined' && scene && window.__l5ActiveLevelState === scene.levelState) {
    window.__l5ActiveLevelState = null;
  }

  if (typeof sfx !== 'undefined' && typeof sfx.stopBGM === 'function') {
    sfx.stopBGM();
  }
  cleanupLevel5Finale(scene);


  const st = scene && scene.levelState;
  if (st && st.isLevel5) {
    if (Array.isArray(st.portraits)) {
      st.portraits.forEach((p) => {
        if (p && p.cone && p.cone.clear) p.cone.clear();
        if (p && p.whisper && p.whisper.setAlpha) p.whisper.setAlpha(0);
      });
    }
    if (Array.isArray(st.companions)) {
      st.companions.forEach((c) => {
        if (c && c.sprite && c.sprite.destroy) {
          try { c.sprite.destroy(); } catch (e) {}
        }
      });
      st.companions = [];
    }
    if (Array.isArray(st.spiders)) {
      st.spiders.forEach((sp) => {
        if (sp && sp.web && sp.web.destroy) {
          try { sp.web.destroy(); } catch (e) {}
        }
        if (sp && sp.sprite && sp.sprite.destroy) {
          try { sp.sprite.destroy(); } catch (e) {}
        }
      });
      st.spiders = [];
    }
    if (Array.isArray(st.hearts)) {
      st.hearts.forEach((h) => {
        if (h && h.sprite) {
          try { scene.tweens.killTweensOf(h.sprite); } catch (e) {}
          if (h.sprite.destroy) {
            try { h.sprite.destroy(); } catch (e) {}
          }
        }
      });
      st.hearts = [];
    }
    st._spiderSpawnIdx = 0;

    if (st.morlaPortrait) {
      try { scene.tweens.killTweensOf(st.morlaPortrait); } catch (e) {}
      try { if (st.morlaPortrait.destroy) st.morlaPortrait.destroy(); } catch (e) {}
      st.morlaPortrait = null;
    }
    if (st.codexGlow) {
      try { scene.tweens.killTweensOf(st.codexGlow); } catch (e) {}
      try { if (st.codexGlow.destroy) st.codexGlow.destroy(); } catch (e) {}
      st.codexGlow = null;
    }

    if (st.spidersGroup && typeof st.spidersGroup.clear === 'function') {
      try { st.spidersGroup.clear(true, true); } catch (e) {}
      st.spidersGroup = null;
    }
    st.heroChosen = false;
    st._heroModalOpened = false;
    st.isLevel5 = false;
  }
  if (scene.physics && scene.physics.world) {
    scene.physics.world.gravity.y = 900;
  }
}


function jumpToLevel5DebugPhase(scene, phase) {
  if (!LEVEL5_DEBUG_SHORTCUTS || !isLevel5Active(scene) || !scene || !scene.levelState) return;
  const st = scene.levelState;
  const floorY = scene.floorY || (scene.levelConfig && scene.levelConfig.floorY) || 424;

  // Ferme une éventuelle modale de sélection ou un dialogue affiché
  if (scene._heroModalCleanup) {
    try { scene._heroModalCleanup(); } catch (e) {}
    scene._heroModalCleanup = null;
  }
  if (scene.dialogueActive) {
    scene.dialogueActive = false;
    if (scene.dialogueBox) scene.dialogueBox.setVisible(false);
  }

  // Garantit qu'un héros est prêt si le saut part dès l'ouverture du niveau
  if (!st.heroChosen && typeof HeroCombat !== 'undefined' && typeof HeroCombat.applyHero === 'function') {
    HeroCombat.applyHero(scene, st.selectedHero || 'timio');
    st.selectedHero = st.selectedHero || 'timio';
    st.heroChosen = true;
  }

   HeroCombat.clearChainVisual(scene);
  stopL5Phase3Music(scene);
  stopL5Phase4Music(scene);
  stopL5Phase5Music(scene);
  cleanupLevel5Finale(scene);


  // Nettoie les entités de fuite éventuelles (araignées / cœurs / cônes)
  (st.spiders || []).forEach((sp) => {
    if (sp && sp.web && sp.web.destroy) { try { sp.web.destroy(); } catch (e) {} }
    if (sp && sp.sprite && sp.sprite.active) { try { sp.sprite.destroy(); } catch (e) {} }
  });
  st.spiders = [];
  if (st.spidersGroup && typeof st.spidersGroup.clear === 'function') {
    st.spidersGroup.clear(true, true);
  }
  (st.hearts || []).forEach((h) => {
    if (h && h.sprite) {
      try { scene.tweens.killTweensOf(h.sprite); } catch (e) {}
      if (h.sprite.destroy) { try { h.sprite.destroy(); } catch (e) {} }
    }
  });
  st.hearts = [];
  (st.portraits || []).forEach((p) => {
    if (p && p.cone) p.cone.clear();
    if (p && p.whisper) p.whisper.setAlpha(0);
  });

  if (phase === 'p2') {
    st.labReached = true;
    st.escapeCompleted = false;
    st.isKnockingBack = false;

    if (scene.player) {
      scene.player.setVisible(true);
      if (scene.player.body) scene.player.body.enable = true;
      scene.player.setOrigin(0.5, 1);
      scene.player.setPosition(st.doorX + 90, floorY - 20);
      scene.player.setVelocity(0, 0);
      scene.player.setFlipX(false);
    }
    if (!Array.isArray(st.companions) || st.companions.length === 0) {
      rebuildLevel5Companions(scene, st.selectedHero || 'timio', st.doorX + 90, floorY);
    } else {
      st.companions.forEach((c) => {
        if (c && c.sprite) c.sprite.setVisible(true);
      });
    }
    const cam = scene.cameras && scene.cameras.main;
    if (cam && scene.player) {
      cam.startFollow(scene.player, true);
    }
    restoreL5FullLives(scene);
    if (typeof sfx !== 'undefined' && typeof sfx.startBGM === 'function') {
      sfx.startBGM('level5');
    }
    startEscapePhase(scene);
    return;
  }

  // Préparation commune pour Phases 3, 4 (slides ou chute) et 5
  st.labReached = true;
  st.escapeCompleted = true;
  st.isKnockingBack = false;

  const cam = scene.cameras && scene.cameras.main;
  if (cam) {
    cam.stopFollow();
    cam.setScroll(0, 0);
  }
  if (scene.player) {
    scene.player.setVelocity(0, 0);
    scene.player.setVisible(false);
    if (scene.player.body) scene.player.body.enable = false;
  }
  (st.companions || []).forEach((c) => {
    if (c && c.sprite) c.sprite.setVisible(false);
  });
  if (typeof sfx !== 'undefined' && typeof sfx.stopBGM === 'function') {
    sfx.stopBGM();
  }

  const f = ensureL5FinaleState(scene);
  f.active = true;

  if (phase === 'p3') {
    enterLevel5Phase3Chase(scene);
  } else if (phase === 'p4_intro') {
    triggerLevel5Phase4Intro(scene);
  } else if (phase === 'p4') {
    enterLevel5Phase4Fall(scene);
  } else if (phase === 'p5') {
    const timioKey = typeof scene.resolveSpriteKey === 'function' ? scene.resolveSpriteKey('timio') : 'timio';
    const baseKey = pickL5Texture(scene, timioKey, 'l5_fb_timio_panic');
    const witchKey = pickL5Texture(scene, LEVEL5_FINALE_TEXTURE_KEYS.witchAttack, 'l5_fb_witch_broom');
    f.playerSpr = scene.add.sprite(0, 0, baseKey, 0).setScrollFactor(0).setDepth(24);
    f.witchSpr = scene.add.sprite(0, 0, witchKey, 0).setScrollFactor(0).setDepth(24);
    enterLevel5Phase5Duel(scene);
  }
}

// =========================================================
// NIVEAU 5 : LA TOUR NUAGE — DU COULOIR AU DUEL FINAL
// =========================================================
registerLevel({

  id: 'level5',
  order: 5,
  useDefinitiveHeroes: true,
  heroTargetHeight: 74,
  menuLabel: 'Niveau 5 : La Tour Nuage',
  hudTitle: 'TIMIO',
  initialHero: 'timio',
  initialPortrait: 0,
  initialObjective: "Avance quand les regards se ferment !",
  maxLives: 3,
  worldWidth: 12600,
  worldHeight: 480,
  floorY: 424,
  noDefaultBg: true,
  victoryBgKey: 'couloir_bg',
  noCameraFollow: false,
  cameraZoom: 1,
  spawn: { x: 110, y: 424 },

  intro: {
    header: 'NIVEAU 5 : LA TOUR NUAGE',
    text: "Le voyage vers la tour nuage débute. Nos amis décident de pénétrer dans la tour nuage par les terrasses plutôt que de frapper à la porte d'entrée.\nIls pensent que ce sera plus difficile de se faire repérer car personne ne s'attendra à trouver un groupe de 3 jeunes gens débarquer par les cieux.",
    enterLabel: '▶ ENTRER DANS LA TOUR'
  },

    cutscenes: [
    {
      title: 'LA TERRASSE DES QUATRE VENTS',
      imageKey: 'cine_terrasse_vent',
      imagePath: './images/jeu/level5/terrasse_vent.jpeg',
      lines: [
        {
          speaker: '',
          noPortrait: true,
          color: '#d8cbff',
          text:
            "Arrivés au sommet de la Tour Nuage, Timio et Galathéa montent la garde pendant que Célès projette son esprit pour repérer les lieux. Au 3ᵉ étage, elle trouve un laboratoire et une plume écrivant seule devant le portrait d'une sorcière.\n" +
            "Soudain, une sorcière sur son balai surprend Timio et Galathéa. Son esprit est impénétrable. Galathéa prétexte un malaise dû au vertige de Célès pour entrer sans éveiller les soupçons."
        }
      ]
    },
    {
      title: 'LA SALLE DES POTIONS',
      imageKey: 'cine_salle_potions',
      imagePath: './images/jeu/level5/salle_potions.jpeg',
      lines: [
        {
          speaker: '',
          noPortrait: true,
          color: '#d8cbff',
          text:
            "Guidée par la voix de sa grand-mère disparue, Célès découvre le portrait de la vraie gardienne, Morla, et comprend que la sorcière qui les a accueillis est une impostrice.\n" +
            "Timio fait diversion avec les Thunderbirds qui brisent les vitraux, mais un corbeau noir file prévenir la sorcière. Le trio s'enfuit alors dans un couloir sans retour rempli de portraits qui les laissent passer que quand ils ferment les yeux !"
        }
      ]
    }
  ],

  buildLevel(scene) {
    const lvlCfg = scene.levelConfig || {};
    const floorY = scene.floorY || lvlCfg.floorY || 424;
    const worldW = scene.worldWidth || lvlCfg.worldWidth || 12600;
    const worldH = scene.worldHeight || lvlCfg.worldHeight || 480;

    buildLevel5Textures(scene);
    ensureLevel5SpriteSheets(scene);

    // Fond couloir sans trait noir entre les répétitions (léger chevauchement de 2px + arrondi entier)
    if (hasValidL5Texture(scene, 'couloir_bg')) {
      const bgTex = scene.textures.get('couloir_bg');
      const src = bgTex.getSourceImage();
      if (src && src.width > 0 && src.height > 0) {
        const scale = worldH / src.height;
        const tileW = Math.floor(src.width * scale);
        const tileCount = Math.ceil(worldW / Math.max(1, tileW)) + 1;

        for (let i = 0; i < tileCount; i++) {
          const tileX = Math.round(i * tileW + tileW / 2);
          const bgTile = scene.add.image(tileX, worldH / 2, 'couloir_bg').setDepth(-10);
          bgTile.setDisplaySize(tileW + 2, worldH);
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

    st.isLevel5 = true;
    st.levelId = 'level5';
    st.phase = 'stealth'; // 'stealth' (Phase 1) -> 'escape' (Phase 2) -> finale (Phases 3, 4, 5)
    st.corridorLength = 5805; // Emplacement de la porte du laboratoire (fin Phase 1)
    st.exitDoorX = worldW - 46; // Sortie tout au bord droit (fin Phase 2)
    st.cycleDuration = 9.6;
    st.spottedCooldown = 0;
    st.isKnockingBack = false;
    st.labReached = false;
    st.escapeCompleted = false;
    st.spiders = [];
    st.hearts = [];
    st._spiderSpawnIdx = 0;
    st._lastWhisperAt = 0;
    st._lastEyeSoundAt = 0;
    st.spidersGroup = scene.physics.add.group();
    st.spiderSpawnTimer = 0;
    st.spidersDefeated = 0;
    st.spiderHitCooldown = 0;
    st.portraitTargets = scene.physics.add.group();
    st.finale = null;

    if (scene.checkpoint) {
      scene.checkpoint.x = 110;
      scene.checkpoint.y = floorY - 40;
    }

    if (scene.platforms) {
      for (let x = 0; x < worldW + 32; x += 32) {
        const topTile = scene.platforms.create(x + 16, floorY + 16, 'l5_floor_top');
        const deepTile = scene.platforms.create(x + 16, floorY + 48, 'l5_floor_deep');
        topTile.setVisible(false);
        deepTile.setVisible(false);
        if (topTile.body) topTile.body.updateFromGameObject();
        if (deepTile.body) deepTile.body.updateFromGameObject();
      }
    }

    st.portraits = [];
    const portraitBaseY = floorY - 104;
    const armorBaseY = floorY;
    let portraitCycleIdx = 0;

    LEVEL5_PROPS.forEach((cfg, idx) => {
      const px = cfg.x;
      const customOffsetY = cfg.offsetY || 0;
      const wantArmor = cfg.type === 'armor' && hasValidL5Texture(scene, LEVEL5_ARMOR_KEY);
      const chosenPortraitKey = LEVEL5_PORTRAIT_KEYS[portraitCycleIdx % LEVEL5_PORTRAIT_KEYS.length];
      if (!wantArmor) {
        portraitCycleIdx += 1;
      }

      const texKey = wantArmor
        ? LEVEL5_ARMOR_KEY
        : (hasValidL5Texture(scene, chosenPortraitKey) ? chosenPortraitKey : 'l5_portrait_closed');

      const hasSheetFrames = scene.textures.exists(texKey) && scene.textures.get(texKey).has(3);
      const initialTex = hasSheetFrames ? texKey : 'l5_portrait_closed';
      const initialFrame = hasSheetFrames ? (wantArmor ? 0 : 2) : undefined;

            // Décalages variés sur le cycle complet (synchro yeux ouverts / cône rouge conservée)
      const jitter = Math.sin((idx + 1) * 19.37 + px * 0.013) * 43758.5453;
      const frac = jitter - Math.floor(jitter);
      const phaseOffset = wantArmor
        ? ((st.cycleDuration * 0.5 + frac * 4.2) % st.cycleDuration)
        : (frac * st.cycleDuration);

      const propY = (wantArmor ? armorBaseY : portraitBaseY) + customOffsetY;

      const propSprite = hasSheetFrames
        ? scene.add.sprite(px, propY, initialTex, initialFrame).setDepth(-2)
        : scene.add.image(px, propY, initialTex).setDepth(-2);

      if (wantArmor) {
        propSprite.setOrigin(0.5, 1);
      }

      const targetPropH = wantArmor ? 240 : 250;
      if (typeof fitSpriteHeight === 'function') {
        fitSpriteHeight(propSprite, targetPropH);
      }

      const coneGfx = scene.add.graphics().setDepth(3);

      let whisperTxt = null;
      if (!wantArmor) {
        whisperTxt = makeSharpText(
          scene,
          px,
          propY - 56,
          '« Shchauchuooo... »',
          {
            fontSize: '11px',
            fontStyle: 'italic',
            color: '#e0aaff',
            stroke: '#0b0719',
            strokeThickness: 3
          }
        ).setOrigin(0.5).setDepth(4).setAlpha(0);
      }

      const hitY = wantArmor ? (floorY - 60 + customOffsetY) : propY;
      const hitZone = st.portraitTargets.create(px, hitY, 'sparkle').setAlpha(0.01);
      hitZone.body.setAllowGravity(false);
      hitZone.body.setSize(80, 110);
      hitZone.body.setOffset(-36, -50);

      const pObj = {
        x: px,
        y: hitY,
        isArmor: wantArmor,
        phaseOffset,
        state: 'closed',
        hasSheetFrames,
        sheetKey: texKey,
        sprite: propSprite,
        cone: coneGfx,
        whisper: whisperTxt,
        stunnedUntil: 0
      };
      hitZone.setData('portraitRef', pObj);
      st.portraits.push(pObj);
    });

    // Porte du laboratoire (fin Phase 1)
    st.doorX = st.corridorLength;
    st.labDoor = scene.add.image(st.doorX, floorY - 42, 'l5_lab_door')
      .setOrigin(0.5, 1)
      .setDepth(-1);
    st.doorAura = scene.add.circle(st.doorX, floorY - 98, 42, 0xd4af37, 0.14).setDepth(-2);
    scene.tweens.add({
      targets: st.doorAura,
      scale: 1.18,
      alpha: 0.26,
      duration: 1200,
      yoyo: true,
      repeat: -1
    });

    // Grande sortie vers la terrasse (fin Phase 2)
    st.exitDoor = scene.add.image(st.exitDoorX, floorY - 42, 'l5_lab_door')
      .setOrigin(0.5, 1)
      .setScale(1.12)
      .setDepth(-1);
    st.exitAura = scene.add.circle(st.exitDoorX, floorY - 108, 48, 0x72efdd, 0.18).setDepth(-2);
    scene.tweens.add({
      targets: st.exitAura,
      scale: 1.22,
      alpha: 0.34,
      duration: 950,
      yoyo: true,
      repeat: -1
    });

        const syncL5CompanionsPos = () => {
      const stNow = scene && scene.levelState;
      if (!stNow || !stNow.isLevel5 || !stNow.heroChosen) return;
      if (stNow.finale && stNow.finale.active) return;
      if (!scene.player || !Array.isArray(stNow.companions)) return;
      const dirSign = scene.player.flipX ? 1 : -1;
      stNow.companions.forEach((comp, idx) => {
        if (!comp || !comp.sprite || !comp.sprite.active) return;
        const spacing = idx === 0 ? 24 : 46;
        const offX = typeof comp.offsetX === 'number' ? Math.round(comp.offsetX) : dirSign * spacing;
        const footOffset = LEVEL5_COMPANION_FOOT_OFFSET[comp.id] || 0;
        comp.sprite.x = scene.player.x + offX;
        comp.sprite.y = scene.player.y + footOffset;
      });
    };
        scene.events.on('prerender', syncL5CompanionsPos);

    const onL5DebugKey = (e) => {
      if (!LEVEL5_DEBUG_SHORTCUTS) return;
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      if (!isLevel5Active(scene) || scene.isPaused || scene.isLeavingScene) return;
      const phaseByKey = {
        Digit2: 'p2', Numpad2: 'p2',
        Digit3: 'p3', Numpad3: 'p3',
        Digit4: 'p4_intro', Numpad4: 'p4_intro',
        Digit5: 'p4', Numpad5: 'p4',
        Digit6: 'p5', Numpad6: 'p5'
      };
      const targetPhase = phaseByKey[e.code];
      if (!targetPhase) return;
      e.preventDefault();
      jumpToLevel5DebugPhase(scene, targetPhase);
    };
    if (LEVEL5_DEBUG_SHORTCUTS) {
      window.addEventListener('keydown', onL5DebugKey);
    }

    const onLevel5Cleanup = () => {
      window.removeEventListener('keydown', onL5DebugKey);
      scene.events.off('prerender', syncL5CompanionsPos);
      scene.events.off('shutdown', onLevel5Cleanup);
      scene.events.off('destroy', onLevel5Cleanup);
      cleanupLevel5Scene(scene);
    };
    scene.events.once('shutdown', onLevel5Cleanup);
    scene.events.once('destroy', onLevel5Cleanup);


  },

  onAfterPlayerCreate(scene) {
    if (!isLevel5Active(scene) || !scene || !scene.player) return;
    const lvlCfg = scene.levelConfig || {};
    const spawnCfg = lvlCfg.spawn || scene.spawn || { x: 110, y: 424 };
    const floorY = scene.floorY || lvlCfg.floorY || 424;
    scene.player.setOrigin(0.5, 1);
    scene.player.setPosition(spawnCfg.x || 110, floorY - 40);
  },

  onStart(scene) {
    if (!isLevel5Active(scene)) return;
    const st = scene.levelState;
    if (st && st._heroModalOpened) return;
    if (st) st._heroModalOpened = true;

    const lvlCfg = scene.levelConfig || {};
    const spawnCfg = lvlCfg.spawn || scene.spawn || { x: 110, y: 424 };
    const floorY = scene.floorY || lvlCfg.floorY || 424;

    HeroCombat.openSelectionModal(
      scene,
      (choice) => {
        if (!isLevel5Active(scene)) return;
        if (scene.levelState) {
          scene.levelState.selectedHero = choice.key;
          scene.levelState.heroChosen = true;
        }
        rebuildLevel5Companions(scene, choice.key, spawnCfg.x || 110, floorY);
        if (scene.player) {
          scene.player.setOrigin(0.5, 1);
          scene.player.setPosition(spawnCfg.x || 110, floorY - 40);
          scene.player.setVelocity(0, 0);
        }
        if (scene.objectiveText) {
          scene.objectiveText.setText("Avance quand les regards se ferment !");
        }
        if (typeof sfx !== 'undefined' && typeof sfx.startBGM === 'function') {
          sfx.startBGM('level5');
        }
      },
      { title: 'CHOISIS TON HÉROS POUR LA TOUR NUAGE' }
    );
  },

  onAction(scene) {
    if (!isLevel5Active(scene) || !scene || scene.dialogueActive || !scene.player) return;
    const st = scene.levelState;
    if (!st || !st.isLevel5 || !st.heroChosen) return;

    if (st.finale && st.finale.active) {
      if (st.finale.step === 'p5') {
        triggerL5Phase5Shield(scene);
      }
      return;
    }

    if (st.escapeCompleted) return;

    if (st.phase === 'stealth') {
      if (st.labReached) return;
      if (Math.abs(scene.player.x - st.doorX) < 75) {
        triggerLabScene(scene);
        return;
      }
      HeroCombat.performAttack(scene, null, null);
      return;
    }

    if (st.phase === 'escape') {
      HeroCombat.performAttack(scene, st.spidersGroup, damageLevel5Spider);
    }
  },

  onUltimate(scene) {
    if (!isLevel5Active(scene) || !scene || scene.dialogueActive || !scene.player) return;
    const st = scene.levelState;
    if (!st || !st.isLevel5 || !st.heroChosen) return;

    if (st.finale && st.finale.active) {
      if (st.finale.step === 'p5') {
        triggerL5Phase5Shield(scene);
      }
      return;
    }

    if (st.escapeCompleted) return;
    if (st.phase === 'stealth' && st.labReached) return;

    if (st.phase === 'escape') {
      HeroCombat.performAttack(scene, st.spidersGroup, damageLevel5Spider);
    } else {
      HeroCombat.performAttack(scene, null, null);
    }
  },

  onUpdate(scene, time, delta, isDialogue) {
    if (!isLevel5Active(scene)) return;
    const st = scene && scene.levelState;
    if (!st || !st.isLevel5) return;

    // Phases 3, 4 & 5 prennent le relais dès la sortie du couloir
    if (st.finale && st.finale.active) {
      updateLevel5Finale(scene, time, delta, isDialogue);
      return;
    }

    if (scene.player && scene.player.originY !== 1) {
      scene.player.setOrigin(0.5, 1);
    }

    if (!st.heroChosen) {
      if (scene.player && scene.player.body) {
        scene.player.setVelocity(0, 0);
      }
      if (!st._heroModalOpened) {
        st._heroModalOpened = true;
        const lvlCfg = scene.levelConfig || {};
        const spawnCfg = lvlCfg.spawn || scene.spawn || { x: 110, y: 424 };
        const floorY = scene.floorY || lvlCfg.floorY || 424;

        HeroCombat.openSelectionModal(
          scene,
          (choice) => {
            if (!isLevel5Active(scene)) return;
            if (scene.levelState) {
              scene.levelState.selectedHero = choice.key;
              scene.levelState.heroChosen = true;
            }
            rebuildLevel5Companions(scene, choice.key, spawnCfg.x || 110, floorY);
            if (scene.player) {
              scene.player.setOrigin(0.5, 1);
              scene.player.setPosition(spawnCfg.x || 110, floorY - 40);
              scene.player.setVelocity(0, 0);
            }
            if (scene.objectiveText) {
              scene.objectiveText.setText("Avance quand les regards se ferment !");
            }
            if (typeof sfx !== 'undefined' && typeof sfx.startBGM === 'function') {
              sfx.startBGM('level5');
            }
          },
          { title: 'CHOISIS TON HÉROS POUR LA TOUR NUAGE' }
        );
      }
      return;
    }

    HeroCombat.update(scene, time);

    if (!scene.player || !scene.player.body) return;
    if (isDialogue || st.escapeCompleted || (st.phase === 'stealth' && st.labReached)) {
      scene.player.setVelocity(0, 0);
      (st.companions || []).forEach((comp) => {
        if (!comp.sprite || !comp.sprite.active) return;
        if (comp.sprite.anims && comp.sprite.anims.isPlaying) {
          comp.sprite.anims.stop();
        }
        safeSetL5Frame(comp.sprite, 0);
      });
      return;
    }

        const movingNow = Math.abs(scene.player.body.velocity.x) > 12;
    const isJumping = !scene.player.body.blocked.down;
    const dirSign = scene.player.flipX ? 1 : -1;
    const compDt = Math.min(0.05, (delta || 16) / 1000);
    const offsetEase = 1 - Math.exp(-9 * compDt);

        // Le positionnement final (x, y) est fait dans prerender pour zéro retard sur la caméra
    (st.companions || []).forEach((comp, idx) => {
      if (!comp.sprite || !comp.sprite.active) return;
      const spacing = idx === 0 ? 24 : 46;
      const targetOffset = dirSign * spacing;
      if (typeof comp.offsetX !== 'number' || Math.abs(targetOffset - comp.offsetX) < 0.5) {
        comp.offsetX = targetOffset;
      } else {
        comp.offsetX += (targetOffset - comp.offsetX) * offsetEase;
      }
      comp.sprite.setFlipX(scene.player.flipX);

      const compKey = comp.sprite.texture.key;
      if (isJumping) {
        if (scene.anims.exists(`${compKey}_jump`)) {
          if (!comp.sprite.anims.isPlaying || comp.sprite.anims.currentAnim.key !== `${compKey}_jump`) {
            comp.sprite.anims.play(`${compKey}_jump`, true);
          }
        } else {
          if (comp.sprite.anims && comp.sprite.anims.isPlaying) {
            comp.sprite.anims.stop();
          }
          safeSetL5Frame(comp.sprite, 2);
        }
      } else if (movingNow) {
        if (scene.anims.exists(`${compKey}_run`)) {
          if (!comp.sprite.anims.isPlaying || comp.sprite.anims.currentAnim.key !== `${compKey}_run`) {
            comp.sprite.anims.play(`${compKey}_run`, true);
          }
        } else {
          safeSetL5Frame(comp.sprite, (Math.floor(time / 130) + idx) % 2 === 0 ? 1 : 2);
        }
      } else {
        if (comp.sprite.anims && comp.sprite.anims.isPlaying) {
          comp.sprite.anims.stop();
        }
        safeSetL5Frame(comp.sprite, 0);
      }
    });

    if (st.phase === 'escape') {
      updateEscapePhase(scene, time, delta);
      return;
    }

    if (st.isKnockingBack) return;

    const duration = st.cycleDuration || 9.6;
    const baseSec = time / 1000;

    updatePortraitsAndArmors(scene, baseSec, duration, time);
    renderPortraitVisionCones(scene, time);

    const isMoving =
      Math.abs(scene.player.body.velocity.x) > 18 ||
      Math.abs(scene.player.body.velocity.y) > 25;

    const isInsideActiveVisionCone = (st.portraits || []).some((p) => {
      if (p.state !== 'open') return false;
      if (p.stunnedUntil && time < p.stunnedUntil) return false;
      return Math.abs(scene.player.x - p.x) <= 105;
    });

    if (isMoving && isInsideActiveVisionCone && time > st.spottedCooldown) {
      st.spottedCooldown = time + 1800;
      handleSpottedByPortraits(scene);
    }

    if (Math.abs(scene.player.x - st.doorX) < 58 && !st.labReached) {
      triggerLabScene(scene);
    }
  },

  victory: {
    title: '1ER FRAGMENT DU CODEX RÉCUPÉRÉ !',
    text: "Célès tient entre ses mains le premier fragment du codex que lui avait remis la véritable gardienne de la tour.\nLa sorcière n'est plus qu'un adorable chaton : il est enfin temps de rentrer à la cité !",
    replayLabel: '↺ REJOUER LA TOUR NUAGE'
  }
});


// =========================================================
// PHASE 2 : FUITE DANS LE COULOIR & VAGUES D'ARAIGNÉES
// =========================================================
function spawnEscapeHearts(scene) {
  const st = scene && scene.levelState;
  if (!st || !st.isLevel5) return;

  if (Array.isArray(st.hearts)) {
    st.hearts.forEach((h) => {
      if (h && h.sprite) {
        try { scene.tweens.killTweensOf(h.sprite); } catch (e) {}
        if (h.sprite.destroy) {
          try { h.sprite.destroy(); } catch (e) {}
        }
      }
    });
  }
  st.hearts = [];

  const floorY = scene.floorY || (scene.levelConfig && scene.levelConfig.floorY) || 424;
  const texKey = hasValidL5Texture(scene, 'heart_full') ? 'heart_full' : 'sparkle';
  const heartPositions = [8050, 10300];

  heartPositions.forEach((hx) => {
    const spr = scene.add.image(hx, floorY - 34, texKey)
      .setScale(texKey === 'heart_full' ? 0.46 : 2.2)
      .setDepth(9);
    scene.tweens.add({
      targets: spr,
      y: floorY - 44,
      duration: 750,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });
    st.hearts.push({ sprite: spr, collected: false });
  });
}

function startEscapePhase(scene) {
  const st = scene && scene.levelState;
  if (!st || !st.isLevel5) return;

  const nowMs = scene.time ? scene.time.now : 0;
  st.phase = 'escape';
  st.spiderSpawnTimer = 2800;
  st.spiderHitCooldown = nowMs + 1500;
  st._spiderSpawnIdx = 0;


  // Checkpoint début de Phase 2
  if (scene.checkpoint) {
    scene.checkpoint.x = st.doorX + 90;
    scene.checkpoint.y = (scene.floorY || 424) - 20;
  }

  if (st.labDoor) {
    scene.tweens.add({ targets: st.labDoor, alpha: 0.25, duration: 400 });
  }
  if (st.doorAura) {
    scene.tweens.add({ targets: st.doorAura, alpha: 0, duration: 400 });
  }

   // Disparition du tableau de la vraie Morla et de son halo au début de la Phase 2
  if (st.morlaPortrait) {
    const mPortrait = st.morlaPortrait;
    st.morlaPortrait = null;
    scene.tweens.add({
      targets: mPortrait,
      alpha: 0,
      duration: 280,
      onComplete: () => {
        if (mPortrait && mPortrait.destroy) mPortrait.destroy();
      }
    });
  }
  if (st.codexGlow) {
    scene.tweens.killTweensOf(st.codexGlow);
    st.codexGlow.destroy();
    st.codexGlow = null;
  }

  if (scene.cameras && scene.cameras.main) {
    scene.cameras.main.shake(220, 0.006);
  }

  if (scene.objectiveText) {
    scene.objectiveText.setText("Fuyez vite vers la sortie !");
  }

   spawnEscapeHearts(scene);
  spawnSpiderWave(scene, 1);
}

function restartEscapePhaseFromCheckpoint(scene) {
  const st = scene && scene.levelState;
  if (!st || !st.isLevel5) return;

  const floorY = scene.floorY || (scene.levelConfig && scene.levelConfig.floorY) || 424;
  const cpX = (scene.checkpoint && typeof scene.checkpoint.x === 'number')
    ? scene.checkpoint.x
    : (st.doorX + 90);
  const nowMs = scene.time ? scene.time.now : 0;

  HeroCombat.clearChainVisual(scene);

  // Nettoyer toutes les araignées et toiles en cours
  (st.spiders || []).forEach((sp) => {
    if (sp && sp.web && sp.web.destroy) {
      try { sp.web.destroy(); } catch (e) {}
      sp.web = null;
    }
    if (sp && sp.sprite && sp.sprite.active) {
      try { sp.sprite.destroy(); } catch (e) {}
    }
  });
  st.spiders = [];
  if (st.spidersGroup && typeof st.spidersGroup.clear === 'function') {
    st.spidersGroup.clear(true, true);
  }

  // Replacer le joueur et ses compagnons juste après le Codex
  if (scene.player) {
    scene.player.setPosition(cpX, floorY - 20);
    scene.player.setVelocity(0, 0);
    scene.player.setFlipX(false);
  }
  (st.companions || []).forEach((comp, idx) => {
    if (!comp || !comp.sprite || !comp.sprite.active) return;
    comp.offsetX = -(idx === 0 ? 24 : 46);
    comp.sprite.setFlipX(false);
  });

  // Remettre les 3 vies, les cœurs et une fenêtre tranquille pour repartir
  restoreL5FullLives(scene);
  spawnEscapeHearts(scene);
  st.phase = 'escape';
  st.escapeCompleted = false;
  st._spiderSpawnIdx = 0;
  st.spiderHitCooldown = nowMs + 1800;
  st.spiderSpawnTimer = 2800;

  if (typeof sfx !== 'undefined' && typeof sfx.hurt === 'function') sfx.hurt();
  if (scene.cameras && scene.cameras.main) {
    scene.cameras.main.flash(260, 255, 42, 85, false, null, 0.4);
    scene.cameras.main.shake(220, 0.01);
  }
  if (scene.objectiveText) {
    scene.objectiveText.setText("3 vies perdues ! Retour au début de la fuite (3 vies) !");
  }

  spawnSpiderWave(scene, 1);
}


function spawnSpiderWave(scene, count = 1) {
  const st = scene && scene.levelState;
  if (!st || !st.isLevel5 || !scene.player) return;
  if (!st.spidersGroup) {
    st.spidersGroup = scene.physics.add.group();
  }

  const floorY = scene.floorY || (scene.levelConfig && scene.levelConfig.floorY) || 424;
  for (let i = 0; i < count; i++) {
        // Alterne : devant -> plafond -> derrière (pas d'attaque par derrière tout au début près du labo)
    const pattern = (st._spiderSpawnIdx || 0) % 3;
    st._spiderSpawnIdx = (st._spiderSpawnIdx || 0) + 1;

    const canSpawnBehind = scene.player.x > st.doorX + 360;
    const mode = pattern === 1 ? 'ceiling' : (pattern === 2 && canSpawnBehind ? 'behind' : 'front');
    const fromCeiling = mode === 'ceiling';

    let spawnX;
    if (mode === 'ceiling') {
      spawnX = Phaser.Math.Clamp(scene.player.x + Phaser.Math.Between(280, 440) + i * 80, st.doorX + 160, st.exitDoorX - 90);
    } else if (mode === 'behind') {
      spawnX = Math.max(st.doorX - 260, scene.player.x - Phaser.Math.Between(360, 470) - i * 95);
    } else {
      spawnX = Math.min(st.exitDoorX - 60, scene.player.x + 440 + i * 130);
    }


    if (mode === 'front' && spawnX <= scene.player.x + 80) continue;
    if (mode === 'behind' && spawnX >= scene.player.x - 100) continue;

    const startY = fromCeiling ? 0 : floorY - 2;
    const dropSpeed = fromCeiling ? Phaser.Math.Between(120, 155) : 0;

    const spiderKey = hasValidL5Texture(scene, 'l5_spider_sheet') ? 'l5_spider_sheet' : 'l5_spider';
    const startFrame = fromCeiling ? 4 : 0;
    const spSprite = st.spidersGroup.create(spawnX, startY, spiderKey, startFrame)
      .setOrigin(0.5, 0.62)
      .setDepth(8);

    if (mode === 'behind') {
      spSprite.setFlipX(true);
    }

    if (spiderKey === 'l5_spider_sheet' && typeof fitSpriteHeight === 'function') {
      // Araignées agrandies pour être imposantes (260 -> 350)
      fitSpriteHeight(spSprite, 350);
    } else {
      spSprite.setOrigin(0.5, 1);
      spSprite.setScale(1.9);
    }

    if (spSprite.body) {
      spSprite.body.setAllowGravity(false);
      if (spiderKey === 'l5_spider_sheet') {
        const fw = spSprite.frame ? spSprite.frame.width : 120;
        const fh = spSprite.frame ? spSprite.frame.height : 120;
        // Hitbox resserrée sur le corps réel (moins de marge transparente autour)
        const bw = Math.round(fw * 0.46);
        const bh = Math.round(fh * 0.28);
        spSprite.body.setSize(bw, bh);
        spSprite.body.setOffset(Math.round((fw - bw) * 0.5), Math.round(fh * 0.46));
      } else {
        spSprite.body.setSize(34, 24);
        spSprite.body.setOffset(7, 8);
      }
      if (fromCeiling) {
        spSprite.setVelocityY(dropSpeed);
      }
    }

    const web = fromCeiling ? scene.add.graphics().setDepth(7) : null;

    const spObj = {
      sprite: spSprite,
      web,
      state: fromCeiling ? 'descending' : 'chase',
      dropSpeed,
      hp: 2,
      // Celles qui arrivent par derrière courent un peu plus vite pour mettre la pression
      speed: mode === 'behind' ? Phaser.Math.Between(148, 192) : Phaser.Math.Between(98, 142),
      bobOffset: Math.random() * Math.PI * 2,
      alive: true
    };
    spSprite.setData('spiderRef', spObj);
    st.spiders.push(spObj);
  }
}

function damageLevel5Spider(scene, target, dmg = 1) {
  const st = scene && scene.levelState;
  if (!st || !st.isLevel5 || !scene.player) return;

  const sp = target && target.getData ? target.getData('spiderRef') : null;
  if (!sp || !sp.alive || !target.active) return;

   sp.hp -= dmg;
  target.setTint(0xff595e);

  scene.time.delayedCall(120, () => {
    if (target && target.active) target.clearTint();
  });

  playL5SpiderHitSound(scene, sp.hp <= 0);


  if (sp.hp <= 0) {
    sp.alive = false;
    st.spidersDefeated += 1;
    if (sp.web && sp.web.destroy) {
      sp.web.destroy();
      sp.web = null;
    }
    const burst = scene.add.circle(target.x, target.y - 22, 18, 0xc4b0ff, 0.7).setDepth(12);
    scene.tweens.add({
      targets: burst,
      scale: 2.2,
      alpha: 0,
      duration: 240,
      onComplete: () => burst.destroy()
    });
        target.destroy();
    st.spiders = st.spiders.filter((item) => item.alive);
  }
}

function updateEscapePhase(scene, time, delta) {
  const st = scene && scene.levelState;
  if (!st || !st.isLevel5 || st.escapeCompleted) return;

  const floorY = scene.floorY || (scene.levelConfig && scene.levelConfig.floorY) || 424;

  // Ramassage des cœurs de soin (uniquement s'il manque au moins 1 vie)
  if (Array.isArray(st.hearts) && scene.lives < scene.maxLives) {
    st.hearts.forEach((h) => {
      if (!h || h.collected || !h.sprite || !h.sprite.active) return;
      const dxH = Math.abs(scene.player.x - h.sprite.x);
      const dyH = Math.abs((scene.player.y - 34) - h.sprite.y);
      if (dxH < 36 && dyH < 48) {
        h.collected = true;
        scene.lives = Math.min(scene.maxLives, scene.lives + 1);
        if (typeof scene.updateHeartsUI === 'function') {
          scene.updateHeartsUI(scene.lives - 1);
        }
        if (typeof sfx !== 'undefined' && typeof sfx.heart === 'function') {
        sfx.heart();
       }
        const healFx = scene.add.circle(h.sprite.x, h.sprite.y, 16, 0xff758f, 0.75).setDepth(12);
        scene.tweens.add({
          targets: healFx,
          scale: 2.2,
          alpha: 0,
          duration: 260,
          onComplete: () => healFx.destroy()
        });
        scene.tweens.killTweensOf(h.sprite);
        h.sprite.destroy();
      }
    });
  }

     st.spiderSpawnTimer -= delta;
  if (st.spiderSpawnTimer <= 0 && st.spiders.length < 7 && scene.player.x < st.exitDoorX - 280) {
    spawnSpiderWave(scene, scene.player.x > 9200 ? 2 : 1);
    st.spiderSpawnTimer = 2600;
  }



  for (let i = st.spiders.length - 1; i >= 0; i--) {
    const sp = st.spiders[i];
    if (!sp.alive || !sp.sprite || !sp.sprite.active) {
      if (sp.web && sp.web.destroy) {
        sp.web.destroy();
        sp.web = null;
      }
      st.spiders.splice(i, 1);
      continue;
    }

    if (scene.player.x - sp.sprite.x > 950) {
      if (sp.web && sp.web.destroy) {
        sp.web.destroy();
        sp.web = null;
      }
      sp.alive = false;
      sp.sprite.destroy();
      st.spiders.splice(i, 1);
      continue;
    }

    const dx = scene.player.x - sp.sprite.x;

    if (sp.state === 'descending') {
      if (sp.sprite.body) {
        sp.sprite.setVelocityX(0);
        sp.sprite.setVelocityY(sp.dropSpeed);
      } else {
        sp.sprite.y += (sp.dropSpeed * delta) / 1000;
      }

      if (sp.sprite.texture && sp.sprite.texture.has(5)) {
        safeSetL5Frame(sp.sprite, Math.floor(time / 160 + sp.bobOffset) % 2 === 0 ? 4 : 5);
      }

      if (sp.web) {
        sp.web.clear();
        sp.web.lineStyle(2, 0xe2e8f0, 0.78);
        sp.web.beginPath();
        sp.web.moveTo(sp.sprite.x, 0);
        sp.web.lineTo(sp.sprite.x, Math.max(0, sp.sprite.y - 34));
        sp.web.strokePath();
      }

      if (sp.sprite.y >= floorY - 2) {
        sp.sprite.y = floorY - 2;
        if (sp.sprite.body) sp.sprite.setVelocityY(0);
        sp.state = 'chase';
        if (sp.web && sp.web.destroy) {
          sp.web.destroy();
          sp.web = null;
        }
      }
    } else {
      const isCloseAttack = Math.abs(dx) < 95;
      if (sp.sprite.body) {
        sp.sprite.setVelocityX(Math.abs(dx) > 10 ? Math.sign(dx) * sp.speed : 0);
      } else if (Math.abs(dx) > 10) {
        sp.sprite.x += Math.sign(dx) * (sp.speed * delta) / 1000;
      }
      if (Math.abs(dx) > 10) {
        sp.sprite.setFlipX(dx > 0);
      }
      if (sp.sprite.texture && sp.sprite.texture.has(7)) {
        if (isCloseAttack) {
          // Garde avant d'attaquer (frames 6 et 7)
          safeSetL5Frame(sp.sprite, Math.floor(time / 130 + sp.bobOffset) % 2 === 0 ? 6 : 7);
        } else {
          // Déplacement (frames 0 à 3)
          safeSetL5Frame(sp.sprite, Math.floor(time / 105 + sp.bobOffset) % 4);
        }
      }
      sp.sprite.y = floorY - 2 - Math.abs(Math.sin(time * 0.012 + sp.bobOffset)) * 5;
    }
       if (Math.abs(dx) < 38 && Math.abs(scene.player.y - sp.sprite.y) < 58 && time > st.spiderHitCooldown) {
          if (typeof scene.lives === 'number' && scene.lives <= 1) {
      scene.lives = 0;
      if (typeof scene.updateHeartsUI === 'function') {
        scene.updateHeartsUI(0);
      }
      if (scene.player && scene.player.body) {
        scene.player.setVelocity(0, 0);
      }
      const f = ensureL5FinaleState(scene);
      f.active = true;
      showL5NoLivesCheckpointModal(scene, f, {
        subtitle: 'Tu as perdu tes 3 cœurs pendant la fuite.',
        onResume: () => {
          f.active = false;
          restartEscapePhaseFromCheckpoint(scene);
        }
      });
      return;
    }
      st.spiderHitCooldown = time + 1500;
      scene.respawnAtCheckpoint("Une araignée vous a attaqués !");
      sp.sprite.x = Phaser.Math.Clamp(
        sp.sprite.x + (dx >= 0 ? -120 : 120),
        st.doorX - 260,
        st.exitDoorX - 20
      );
      return;
    }
  }

  // Sortie atteinte -> Transition vers la terrasse & Phase 3 !
  if (scene.player.x >= st.exitDoorX - 48) {
    st.escapeCompleted = true;
    scene.player.setVelocity(0, 0);
    HeroCombat.clearChainVisual(scene);

    st.spiders.forEach((sp) => {
      if (sp.web && sp.web.destroy) {
        sp.web.destroy();
        sp.web = null;
      }
      if (sp.sprite && sp.sprite.active) sp.sprite.destroy();
    });
    st.spiders = [];
    if (st.spidersGroup && typeof st.spidersGroup.clear === 'function') {
      st.spidersGroup.clear(true, true);
    }
    if (Array.isArray(st.hearts)) {
      st.hearts.forEach((h) => {
        if (h && h.sprite) {
          scene.tweens.killTweensOf(h.sprite);
          if (h.sprite.active) h.sprite.destroy();
        }
      });
      st.hearts = [];
    }

    startLevel5Phase3TerraceIntro(scene);
  }
}


// =========================================================
// PHASE 1 : PORTRAITS, ARMURES & SONS ADOUCIS
// =========================================================
function computePropCycleState(localSec, duration, isArmor) {
  const t = ((localSec % duration) + duration) % duration;
  if (!isArmor) {
    if (t >= 7.2) return 'open';
    if (t >= 5.4) return 'warning';
    return 'closed';
  }
  if (t < 2.4) return 'open';
  if (t < 3.4) return 'warning';
  return 'closed';
}

function applyPropStateFrame(pObj, mode) {
  if (!pObj || !pObj.sprite) return;
  if (pObj.hasSheetFrames) {
    pObj.sprite.setTexture(pObj.sheetKey);
    if (pObj.isArmor) {
      if (mode === 'open') safeSetL5Frame(pObj.sprite, 3);
      else if (mode === 'warning') safeSetL5Frame(pObj.sprite, 1);
      else safeSetL5Frame(pObj.sprite, 0);
    } else {
      if (mode === 'closed') safeSetL5Frame(pObj.sprite, 2);
      else if (mode === 'warning') safeSetL5Frame(pObj.sprite, 1);
      else safeSetL5Frame(pObj.sprite, 0);
    }
  } else {
    const fallbackKey = mode === 'closed'
      ? 'l5_portrait_closed'
      : (mode === 'warning' ? 'l5_portrait_warn' : 'l5_portrait_open');
    pObj.sprite.setTexture(fallbackKey);
  }
}

function stunPortraitTarget(scene, target) {
  const portrait = target && target.getData ? target.getData('portraitRef') : null;
  if (!portrait) return;
  portrait.stunnedUntil = (scene.time ? scene.time.now : 0) + 2000;
  portrait.state = 'closed';
  applyPropStateFrame(portrait, 'closed');
  portrait.cone.clear();
  if (portrait.whisper) portrait.whisper.setAlpha(0);

  const flash = scene.add.circle(portrait.x, portrait.y, 18, 0x72efdd, 0.55).setDepth(6);
  scene.tweens.add({
    targets: flash,
    scale: 1.8,
    alpha: 0,
    duration: 220,
    onComplete: () => flash.destroy()
  });
}

function rebuildLevel5Companions(scene, chosenHero, baseX, floorY) {
  const st = scene && scene.levelState;
  if (!st || !st.isLevel5) return;

  if (Array.isArray(st.companions)) {
    st.companions.forEach((c) => {
      if (c && c.sprite && c.sprite.destroy) {
        c.sprite.destroy();
      }
    });
  }
  st.companions = [];

  const activeId = chosenHero || scene.activeHeroKey || scene.selectedHeroId || 'timio';
  scene.selectedHeroId = activeId;

  const allHeroes = [
    { id: 'timio', baseKey: 'timio' },
    { id: 'celes', baseKey: 'celes' },
    { id: 'galathea', baseKey: 'galathea' }
  ];

  allHeroes.filter((h) => h.id !== activeId).forEach((compCfg, i) => {
    const sprKey = typeof scene.resolveSpriteKey === 'function'
      ? scene.resolveSpriteKey(compCfg.baseKey)
      : compCfg.baseKey;
    if (hasValidL5Texture(scene, sprKey)) {
      const footOffset = LEVEL5_COMPANION_FOOT_OFFSET[compCfg.id] || 0;
      const compSpr = scene.add.sprite(Math.max(40, Math.round(baseX - 24 * (i + 1))), Math.round(floorY + footOffset), sprKey, 0)
        .setOrigin(0.5, 1)
        .setDepth(9 - i);
      if (typeof fitSpriteHeight === 'function') {
        fitSpriteHeight(compSpr, 74);
      }
      st.companions.push({
        id: compCfg.id,
        sprite: compSpr
      });
    }
  });
}

function getL5AudioCtx(scene) {
  const ctx =
    (typeof sfx !== 'undefined' && sfx && sfx.ctx) ||
    (scene && scene.sound && scene.sound.context) ||
    null;
  if (!ctx || ctx.state === 'closed') return null;
  if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
    try { ctx.resume(); } catch (e) {}
  }
  return ctx;
}

function playL5RescueSound(scene) {
  try {
    const ctx = getL5AudioCtx(scene);
    if (!ctx) {
      if (typeof sfx !== 'undefined' && typeof sfx.switchOn === 'function') sfx.switchOn();
      return;
    }
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5]; // Do - Mi - Sol - Do (accord de sauvetage lumineux)
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const t0 = now + idx * 0.08;
      osc.frequency.setValueAtTime(freq, t0);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(0.06, t0 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.42);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.44);
    });
  } catch (e) {}
}

function playL5CodexRewardSound(scene) {
  try {
    const ctx = getL5AudioCtx(scene);
    if (!ctx) {
      if (typeof sfx !== 'undefined' && typeof sfx.switchOn === 'function') sfx.switchOn();
      return;
    }
    const now = ctx.currentTime;
    const notes = [587.33, 783.99, 987.77, 1174.66]; // Accord de récompense
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      const t0 = now + idx * 0.08;
      osc.frequency.setValueAtTime(freq, t0);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(0.18, t0 + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.42);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.45);
    });
  } catch (e) {}
}

function playL5SpiderHitSound(scene, isKill = false) {
  try {
    const ctx = getL5AudioCtx(scene);
    if (!ctx) {
      if (typeof sfx !== 'undefined' && typeof sfx.hurt === 'function') sfx.hurt();
      return;
    }

    const now = ctx.currentTime;
    const dur = isKill ? 0.22 : 0.12;

    // Impact sourd qui descend (différent du son de récompense / vie)
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = isKill ? 'sawtooth' : 'triangle';
    osc.frequency.setValueAtTime(isKill ? 230 : 190, now);
    osc.frequency.exponentialRampToValueAtTime(isKill ? 52 : 72, now + dur);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(isKill ? 0.22 : 0.17, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);

    // Petit craquement sec
    const nDur = isKill ? 0.14 : 0.07;
    const nLen = Math.max(1, Math.floor(ctx.sampleRate * nDur));
    const nBuf = ctx.createBuffer(1, nLen, ctx.sampleRate);
    const nData = nBuf.getChannelData(0);
    for (let i = 0; i < nLen; i++) {
      nData[i] = (Math.random() * 2 - 1) * 0.6;
    }
    const nSrc = ctx.createBufferSource();
    nSrc.buffer = nBuf;
    const nFilter = ctx.createBiquadFilter();
    nFilter.type = 'lowpass';
    nFilter.frequency.setValueAtTime(isKill ? 1200 : 1800, now);
    nFilter.frequency.exponentialRampToValueAtTime(260, now + nDur);
    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.0001, now);
    nGain.gain.linearRampToValueAtTime(isKill ? 0.2 : 0.13, now + 0.01);
    nGain.gain.exponentialRampToValueAtTime(0.0001, now + nDur);

    nSrc.connect(nFilter);
    nFilter.connect(nGain);
    nGain.connect(ctx.destination);
    nSrc.start(now);
    nSrc.stop(now + nDur + 0.02);
  } catch (e) {}
}

function playGentleL5Whisper(scene, volScale = 1, isArmor = false) {
  try {
    const ctx = getL5AudioCtx(scene);
    if (!ctx) return;

    const now = ctx.currentTime;
    const duration = isArmor ? 0.58 : 0.72;
    const sampleCount = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buf = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < sampleCount; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.55;
    }

    const src = ctx.createBufferSource();
    src.buffer = buf;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(isArmor ? 540 : 980, now);
    filter.frequency.exponentialRampToValueAtTime(isArmor ? 290 : 540, now + duration);
    filter.Q.value = isArmor ? 1.9 : 2.6;

    const gain = ctx.createGain();
    const peak = (isArmor ? 0.24 : 0.32) * Phaser.Math.Clamp(volScale, 0.55, 1.25);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
    src.stop(now + duration + 0.03);
  } catch (e) {}
}

function playSoftL5EyesOpen(scene, volScale = 1, isArmor = false) {
  try {
    const ctx = getL5AudioCtx(scene);
    if (!ctx) {
      if (typeof sfx !== 'undefined' && sfx.playTone) {
        sfx.playTone(isArmor ? 210 : 420, isArmor ? 320 : 680, 0.26, 'triangle', 0.28 * volScale);
      }
      return;
    }

    const now = ctx.currentTime;
    const peak = (isArmor ? 0.28 : 0.36) * Phaser.Math.Clamp(volScale, 0.6, 1.25);

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    const startFreq = isArmor ? 210 : 430;
    const endFreq = isArmor ? 330 : 720;
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + 0.24);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.44);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.46);

    const over = ctx.createOscillator();
    const oGain = ctx.createGain();
    over.type = 'sawtooth';
    over.frequency.setValueAtTime(startFreq * 1.5, now);
    over.frequency.exponentialRampToValueAtTime(endFreq * 1.5, now + 0.22);

    oGain.gain.setValueAtTime(0.0001, now);
    oGain.gain.linearRampToValueAtTime(peak * 0.28, now + 0.035);
    oGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.32);

    over.connect(oGain);
    oGain.connect(ctx.destination);
    over.start(now);
    over.stop(now + 0.34);
  } catch (e) {}
}

function updatePortraitsAndArmors(scene, nowSec, duration, time) {
  const st = scene && scene.levelState;
  if (!st || !st.isLevel5 || !Array.isArray(st.portraits)) return;

  const gw = typeof GAME_WIDTH !== 'undefined' ? GAME_WIDTH : scene.scale.width;
  const camX = scene.cameras && scene.cameras.main ? scene.cameras.main.scrollX : 0;
  const refX = scene.player ? scene.player.x : (camX + gw * 0.5);

  st.portraits.forEach((p) => {
    if (p.stunnedUntil && time < p.stunnedUntil) {
      p.state = 'closed';
      applyPropStateFrame(p, 'closed');
      if (p.whisper) p.whisper.setAlpha(0);
      return;
    }

    const nextState = computePropCycleState(nowSec + (p.phaseOffset || 0), duration, p.isArmor);
    if (nextState !== p.state) {
      p.state = nextState;
      applyPropStateFrame(p, nextState);

      const isVisible = Math.abs(p.x - (camX + gw * 0.5)) <= gw * 0.75;
      const volFactor = Phaser.Math.Clamp(1 - Math.abs(p.x - refX) / (gw * 0.85), 0.25, 1);

            if (nextState === 'closed') {
        if (p.whisper) p.whisper.setAlpha(0);
      } else if (nextState === 'warning') {
        if (p.whisper) p.whisper.setAlpha(0.95);
        if (isVisible && time - (p._lastSoundAt || 0) > 450 && time - (st._lastWhisperAt || 0) > 140) {
          p._lastSoundAt = time;
          st._lastWhisperAt = time;
          playGentleL5Whisper(scene, volFactor, p.isArmor);
        }
      } else if (nextState === 'open') {
        if (p.whisper) p.whisper.setAlpha(0.6);
        if (isVisible && time - (p._lastSoundAt || 0) > 450 && time - (st._lastEyeSoundAt || 0) > 120) {
          p._lastSoundAt = time;
          st._lastEyeSoundAt = time;
          playSoftL5EyesOpen(scene, volFactor, p.isArmor);
        }
      }
    }
  });
}

function renderPortraitVisionCones(scene, time) {
  const st = scene && scene.levelState;
  if (!st || !st.isLevel5 || !Array.isArray(st.portraits)) return;
  const gw = typeof GAME_WIDTH !== 'undefined' ? GAME_WIDTH : scene.scale.width;
  const floorY = scene.floorY || (scene.levelConfig && scene.levelConfig.floorY) || 424;
  const camX = scene.cameras && scene.cameras.main ? scene.cameras.main.scrollX : 0;

  st.portraits.forEach((p) => {
    p.cone.clear();
    if (p.state !== 'open') return;
    if (p.stunnedUntil && time < p.stunnedUntil) return;
    if (p.x < camX - 180 || p.x > camX + gw + 180) return;

    const pulse = 0.14 + Math.sin(time * 0.01 + p.x) * 0.04;
    p.cone.fillStyle(0xff2a55, pulse);
    p.cone.beginPath();
    p.cone.moveTo(p.x, p.y - 4);
    p.cone.lineTo(p.x - 105, floorY);
    p.cone.lineTo(p.x + 105, floorY);
    p.cone.closePath();
    p.cone.fillPath();
  });
}

function handleSpottedByPortraits(scene) {
  const st = scene && scene.levelState;
  if (!isLevel5Active(scene) || !scene || !st || !st.isLevel5 || scene.isGameOver || scene.isLeavingScene || st.isKnockingBack) return;

  HeroCombat.clearChainVisual(scene);
  st.isKnockingBack = true;
  if (typeof sfx !== 'undefined') {
    if (typeof sfx.hurt === 'function') sfx.hurt();
    else if (typeof sfx.locked === 'function') sfx.locked();
  }

  if (scene.cameras && scene.cameras.main) {
    scene.cameras.main.flash(180, 255, 42, 85, false, null, 0.35);
    scene.cameras.main.shake(180, 0.009);
  }

  if (typeof scene.lives === 'number') {
    scene.lives = Math.max(0, scene.lives - 1);
    if (typeof scene.updateHeartsUI === 'function') {
      scene.updateHeartsUI(scene.lives);
    }
    if (scene.lives <= 0 && typeof scene.triggerLevelGameOver === 'function') {
      st.isKnockingBack = false;
      scene.triggerLevelGameOver();
      return;
    }
  }

  const knockbackX = Math.max(110, scene.player.x - 220);
  scene.player.setVelocity(0, 0);

  scene.tweens.add({
    targets: scene.player,
    x: knockbackX,
    duration: 300,
    ease: 'Cubic.easeOut',
    onComplete: () => {
      st.isKnockingBack = false;
    }
  });

  const livesTag = typeof scene.lives === 'number'
    ? ` (${scene.lives} ${scene.lives > 1 ? 'vies' : 'vie'})`
    : '';
  if (scene.objectiveText) {
    scene.objectiveText.setText(`Repéré ! Le couloir te repousse en arrière !${livesTag}`);
  }
}

function triggerLabScene(scene) {
  const st = scene && scene.levelState;
  if (!isLevel5Active(scene) || !st || !st.isLevel5 || st.labReached) return;
  st.labReached = true;

  HeroCombat.clearChainVisual(scene);
  const floorY = scene.floorY || (scene.levelConfig && scene.levelConfig.floorY) || 424;
  if (scene.player) scene.player.setVelocity(0, 0);

  (st.portraits || []).forEach((p) => {
    p.cone.clear();
    if (p.whisper) p.whisper.setAlpha(0);
  });

   if (scene.cameras && scene.cameras.main) {
    scene.cameras.main.flash(450, 255, 255, 255);
  }

  const morlaTex = hasValidL5Texture(scene, 'morla_portrait') ? 'morla_portrait' : 'l5_morla_frame';
  if (st.morlaPortrait && st.morlaPortrait.destroy) st.morlaPortrait.destroy();
  const portraitMorla = scene.add.image(st.doorX - 120, floorY - 125, morlaTex).setDepth(5);
  st.morlaPortrait = portraitMorla;
  if (morlaTex === 'morla_portrait' && typeof fitSpriteHeight === 'function') {
    fitSpriteHeight(portraitMorla, 90);
  }
  if (st.codexGlow && st.codexGlow.destroy) st.codexGlow.destroy();
  const codexGlow = scene.add.circle(st.doorX - 120, floorY - 125, 34, 0xffbe0b, 0.35).setDepth(4);
  st.codexGlow = codexGlow;

  scene.tweens.add({
    targets: codexGlow,
    scale: 1.3,
    alpha: 0.65,
    duration: 800,
    yoyo: true,
    repeat: -1
  });

  if (scene.objectiveText) {
    scene.objectiveText.setText("Vous êtes entrés dans le laboratoire secret de la véritable Morla !");
  }

  const morlaDialogue = [
    {
      speaker: 'CÉLÈS',
      portraitFrame: 2,
      color: '#e0aaff',
      text: "Vite, fouillons cet endroit ! Regardez ce tableau, c'est celui de la vraie gardienne de la Tour Nuage et... Elle a bougé !"
    },
    {
      speaker: 'VRAIE MORLA (TABLEAU)',
      portraitKey: 'morla_portrait',
      color: '#ffd166',
      text: "Bas les pattes ! Qui êtes-vous et que venez-vous faire dans mon laboratoire ?! Une impostrice se fait déjà passer pour moi dans cette tour..."
    },
    {
      speaker: 'TIMIO',
      portraitFrame: 0,
      color: '#72efdd',
      text: "On vient de la Terre ! On... on cherche un Codex pour sauver Terraria et rentrer chez nous, sur Terre."
    },
    {
      speaker: 'VRAIE MORLA (TABLEAU)',
      portraitKey: 'morla_portrait',
      color: '#ffd166',
      text: "La Terre... J'ai déjà reçu la visite d'une femme magnifique et courageuse qui m'a sauvé la vie autrefois. Elle te ressemblait, jeune fille aux cheveux blancs argentés. Je suis sûre que c'était ta grand-mère... Célès !"
    },
    {
      speaker: 'CÉLÈS',
      portraitFrame: 2,
      color: '#e0aaff',
      text: "Ma grand-mère... Vanessa est venue ici ?! C'était donc bien sa voix que j'entendais..."
    },
    {
      speaker: 'VRAIE MORLA (TABLEAU)',
      portraitKey: 'morla_portrait',
      color: '#ffd166',
      text: "Je lui dois tout, c'était une personne extraordinaire. Prenez ce premier fragment du Codex caché derrière mon portrait, et fuyez vite par les escaliers avant que l'impostrice ne revienne !"
    }
  ];

    const beginEscape = () => {
    playL5CodexRewardSound(scene);

    const codexSprite = scene.add.image(st.doorX - 120, floorY - 125, 'l5_codex_page')
      .setDepth(7)
      .setScale(0.45)
      .setAlpha(0);

    const burst = scene.add.circle(st.doorX - 120, floorY - 135, 22, 0xffe66d, 0.75).setDepth(6);
    scene.tweens.add({
      targets: burst,
      scale: 3.1,
      alpha: 0,
      duration: 550,
      onComplete: () => burst.destroy()
    });

    scene.tweens.add({
      targets: codexSprite,
      y: floorY - 160,
      scale: 1.05,
      alpha: 1,
      duration: 550,
      ease: 'Back.easeOut',
      onComplete: () => {
        scene.time.delayedCall(650, () => {
          if (codexSprite && codexSprite.active) codexSprite.destroy();
          if (st.codexGlow) {
            scene.tweens.killTweensOf(st.codexGlow);
            st.codexGlow.destroy();
            st.codexGlow = null;
          }
          if (!isLevel5Active(scene)) return;

          const celesLine = [
            {
              speaker: 'CÉLÈS',
              portraitFrame: 2,
              color: '#e0aaff',
              text: "Maintenant qu'on possède le Codex, il est temps de rentrer."
            }
          ];

          if (typeof scene.startDialogue === 'function') {
            scene.startDialogue(celesLine, () => startEscapePhase(scene));
          } else {
            startEscapePhase(scene);
          }
        });
      }
    });
  };


  if (typeof scene.startDialogue === 'function') {
    scene.startDialogue(morlaDialogue, beginEscape);
  } else {
    beginEscape();
  }
}


// =========================================================
// PHASES 3, 4 & 5 : FUITE AÉRIENNE, CHUTE LIBRE & DUEL FINAL
// =========================================================
function ensureL5FinaleState(scene) {
  const st = scene.levelState;
  if (!st.finale) {
    let keys = null;
    if (scene.input && scene.input.keyboard) {
      keys = scene.input.keyboard.addKeys({
        up: Phaser.Input.Keyboard.KeyCodes.UP,
        down: Phaser.Input.Keyboard.KeyCodes.DOWN,
        left: Phaser.Input.Keyboard.KeyCodes.LEFT,
        right: Phaser.Input.Keyboard.KeyCodes.RIGHT,
        space: Phaser.Input.Keyboard.KeyCodes.SPACE,
        w: Phaser.Input.Keyboard.KeyCodes.W,
        s: Phaser.Input.Keyboard.KeyCodes.S,
        a: Phaser.Input.Keyboard.KeyCodes.A,
        d: Phaser.Input.Keyboard.KeyCodes.D,
        z: Phaser.Input.Keyboard.KeyCodes.Z,
        q: Phaser.Input.Keyboard.KeyCodes.Q,
        e: Phaser.Input.Keyboard.KeyCodes.E,
        f: Phaser.Input.Keyboard.KeyCodes.F,
        x: Phaser.Input.Keyboard.KeyCodes.X,
        shift: Phaser.Input.Keyboard.KeyCodes.SHIFT
      });
    }

    st.finale = {
      active: false,
      step: 'idle', // 'terrace' | 'p3' | 'p4_intro' | 'p4' | 'p4_gargoyles' | 'p5' | 'done'
      checkpointStep: 'p3',
      timer: 0,
      wasDialogue: false,
      dialogueEndedAt: -99999,
      p3Hits: 0,
      p3HitCooldown: 0,
      p3ForceNextHit: false,
      p3ForcedShotSpawned: false,
      p3ShotTimer: 0.9,
      p4ShotTimer: 0.85,
      p4ShotCount: 0,
      p4HitCooldown: 0,
      p5ShotTimer: 1.0,
      p5ShotCount: 0,
      p5HitCooldown: 0,
      p5Reflects: 0,
      p5Vy: 0,
      p5OnGround: true,
      p5FloorY: 418,
      shieldUntil: 0,
      shieldCooldownUntil: 0,
      playerX: 210,
      playerY: 240,
      bgScale: 1,
      keys,
      slideWaitCleanup: null,
      terraceBg: null,
      transitionBg: null,
      bgTile: null,
      p5Backdrop: null,
      p5FloorGfx: null,
      playerSpr: null,
      witchSpr: null,
      fallingDuo: null,
      celesFallSpr: null,
      timioFallSpr: null,
      bubbleGfx: null,
      chainGfx: null,
      shieldGfx: null,
      shieldBarGfx: null,
      p5TipBg: null,
      p5TipText: null,
      _prevPadJump: false,
      hudBg: null,
      hudText: null,
      gargoyles: [],
      projectiles: [],
      tempFx: [],
      witchCastUntil: 0,
      lightningGfx: null,
      _noLivesModalOpen: false,
      p5TimioBaseKey: 'timio',
      p5SubPhase: 1,
      p5SubTransition: false,
      p5Facing: 1,
      p5TeleCount: 0,
      p5Teleporting: false,
      p5TeleportUntil: 0,
      p5TeleportTargetX: 0,
      p5StrikeGfx: null,
      p5Strikes: [],
      p5Sub3Step: 'lightning',
      p5Sub3GreenLeft: 0,
      p5Sub3Cycle: 0,
      p5Sub3Timer: 0,
      p5ChargeUntil: 0,
      _p5BurstLeft: 0,
      p5SkyHearts: [],
      p5Sub1HeartDropped: false
    };

  }
  return st.finale;
}

// =========================================================
// BARRE DE VIE DE BOSS (PHASE 5 - SORCIÈRE)
// =========================================================
function destroyL5BossBar(f) {
  if (!f || !f.bossBar) return;
  const bar = f.bossBar;
  f.bossBar = null;
  if (bar.container && bar.container.destroy) {
    try { bar.container.destroy(true); } catch (e) {}
  }
}

function positionL5BossBar(scene, f) {
  const bar = f && f.bossBar;
  const target = bar && bar.target;
  if (!bar || !bar.container || !bar.container.active) return;
  if (!target || !target.active || !target.visible) {
    bar.container.setVisible(false);
    return;
  }
  bar.container.setVisible(true);

  const scale = typeof RENDER_SCALE === 'number' ? RENDER_SCALE : 1;
  const w = ((scene && scene.scale && scene.scale.width) || 854) / scale;
  const halfW = bar.barW / 2 + 4;
  const dispW = target.displayWidth || 0;
  const dispH = target.displayHeight || 96;
  const originX = typeof target.originX === 'number' ? target.originX : 0.5;
  const originY = typeof target.originY === 'number' ? target.originY : 1;

  const centerX = target.x + (0.5 - originX) * dispW;
  const topY = target.y - originY * dispH;

  const clampedX = Math.round(Math.max(halfW, Math.min(w - halfW, centerX)));
  const clampedY = Math.round(Math.max(10, topY - bar.offsetY));
  bar.container.setPosition(clampedX, clampedY);
}

function createL5BossBar(scene, f, name, maxHp, targetSprite, offsetY = 10) {
  if (!scene || !f) return;
  destroyL5BossBar(f);

  const barW = 68;
  const barH = 6;
  const left = -barW / 2;
  const top = -barH / 2;

  const container = scene.add.container(0, 0).setScrollFactor(0).setDepth(45);

  const frameGfx = scene.add.graphics();
  frameGfx.fillStyle(0x0b0719, 0.8);
  frameGfx.fillRoundedRect(left - 2, top - 2, barW + 4, barH + 4, 4);
  frameGfx.lineStyle(1, 0xffd166, 0.7);
  frameGfx.strokeRoundedRect(left - 2, top - 2, barW + 4, barH + 4, 4);

  const fillGfx = scene.add.graphics();
  container.add([frameGfx, fillGfx]);

  f.bossBar = {
    container,
    fillGfx,
    target: targetSprite,
    offsetY,
    left,
    top,
    barW,
    barH,
    maxHp: Math.max(1, maxHp)
  };

  updateL5BossBar(f, maxHp, maxHp);
  positionL5BossBar(scene, f);
}

function updateL5BossBar(f, currentHp, maxHp) {
  const bar = f && f.bossBar;
  if (!bar || !bar.fillGfx || !bar.fillGfx.active) return;

  const max = Math.max(1, maxHp || bar.maxHp);
  const hp = Math.max(0, Math.min(max, currentHp));
  const ratio = hp / max;
  const fillW = Math.round(bar.barW * ratio);

  const color = ratio > 0.5 ? 0x70e000 : ratio > 0.25 ? 0xffbe0b : 0xff2a55;
  const shineColor = ratio > 0.5 ? 0xd8f3dc : 0xfff3b0;

  bar.fillGfx.clear();
  if (fillW > 0) {
    bar.fillGfx.fillStyle(color, 1);
    if (fillW >= 4) {
      bar.fillGfx.fillRoundedRect(bar.left, bar.top, fillW, bar.barH, Math.min(3, fillW / 2));
      if (fillW > 6) {
        bar.fillGfx.fillStyle(shineColor, 0.3);
        bar.fillGfx.fillRect(bar.left + 1, bar.top + 1, fillW - 2, 2);
      }
    } else {
      bar.fillGfx.fillRect(bar.left, bar.top, fillW, bar.barH);
    }
  }
}
function clearL5FinaleProjectiles(f) {
  if (!f || !Array.isArray(f.projectiles)) return;
  f.projectiles.forEach((p) => {
    if (p && p.spr && p.spr.destroy) {
      try { p.spr.destroy(); } catch (e) {}
    }
  });
  f.projectiles = [];
}

function getL5PadJumpPressed() {
  const pads = navigator.getGamepads ? navigator.getGamepads() : [];
  for (let i = 0; i < pads.length; i++) {
    const pad = pads[i];
    if (pad && pad.connected && pad.buttons && pad.buttons[0] && pad.buttons[0].pressed) {
      return true;
    }
  }
  return false;
}

function readL5FinaleInput(scene, f) {
  let vx = 0;
  let vy = 0;
  let jumpPressed = false;
  let shieldPressed = false;

  const k = f.keys;
  if (scene.cursors) {
    if (scene.cursors.left.isDown) vx -= 1;
    if (scene.cursors.right.isDown) vx += 1;
    if (scene.cursors.up.isDown) vy -= 1;
    if (scene.cursors.down.isDown) vy += 1;
  }
  if (k) {
    if (k.left.isDown || k.a.isDown || k.q.isDown) vx -= 1;
    if (k.right.isDown || k.d.isDown) vx += 1;
    if (k.up.isDown || k.w.isDown || k.z.isDown) vy -= 1;
    if (k.down.isDown || k.s.isDown) vy += 1;

    if (
      Phaser.Input.Keyboard.JustDown(k.up) ||
      Phaser.Input.Keyboard.JustDown(k.w) ||
      Phaser.Input.Keyboard.JustDown(k.z) ||
      (k.space && Phaser.Input.Keyboard.JustDown(k.space))
    ) {
      jumpPressed = true;
    }
    if (
      Phaser.Input.Keyboard.JustDown(k.e) ||
      Phaser.Input.Keyboard.JustDown(k.f) ||
      Phaser.Input.Keyboard.JustDown(k.x) ||
      Phaser.Input.Keyboard.JustDown(k.shift)
    ) {
      shieldPressed = true;
    }
  }
   if (typeof controls !== 'undefined' && controls) {
    if (controls.left) vx -= 1;
    if (controls.right) vx += 1;
    if (controls.up) vy -= 1;
    if (controls.down) vy += 1;
  }

  const padJumpNow = getL5PadJumpPressed() || !!(typeof controls !== 'undefined' && controls && controls.jumpJustPressed);
  if (padJumpNow && !f._prevPadJump) {
    jumpPressed = true;
  }
  f._prevPadJump = padJumpNow;

  return {
    vx: Phaser.Math.Clamp(vx, -1, 1),
    vy: Phaser.Math.Clamp(vy, -1, 1),
    jumpPressed,
    shieldPressed
  };
}

function updateL5FinaleHud(scene, f, label) {
  const scale = typeof RENDER_SCALE === 'number' ? RENDER_SCALE : 1;
  const w = scene.scale.width / scale;
  if (f.hudBg) {
    f.hudBg.clear();
    f.hudBg.destroy();
    f.hudBg = null;
  }
  if (!f.hudText) {
    f.hudText = makeSharpText(scene, Math.round(w * 0.5), 24, '', {
      fontSize: '14px',
      fontStyle: 'bold',
      color: '#ffe66d',
      stroke: '#0b0719',
      strokeThickness: 4
    }).setOrigin(0.5, 0.5).setScrollFactor(0).setDepth(29);
  }

  f.hudText.setPosition(Math.round(w * 0.5), 24);
  f.hudText.setText(label || '');
}

function buildL5SeamlessSkyKey(scene, bgKey, axis = 'x', fadeTopRatio = 0) {
  if (!scene || !scene.textures || !bgKey || bgKey === 'l5_fb_sky_clouds') return bgKey;
  const fadeTag = fadeTopRatio > 0 ? `_ft${Math.round(fadeTopRatio * 100)}` : '';
  const seamlessKey = `${bgKey}_seamless_${axis}${fadeTag}`;
  if (scene.textures.exists(seamlessKey)) return seamlessKey;

  try {
    const tex = scene.textures.get(bgKey);
    const src = tex && tex.getSourceImage ? tex.getSourceImage() : null;
    const W = src ? (src.naturalWidth || src.width || 0) : 0;
    const H = src ? (src.naturalHeight || src.height || 0) : 0;
    if (W < 16 || H < 16) return bgKey;

    const out = document.createElement('canvas');
    out.width = W;
    out.height = H;
    const outCtx = out.getContext('2d');

    const overlay = document.createElement('canvas');
    overlay.width = W;
    overlay.height = H;
    const ovCtx = overlay.getContext('2d');
    ovCtx.drawImage(src, 0, 0, W, H);

    const mask = document.createElement('canvas');
    mask.width = W;
    mask.height = H;
    const mCtx = mask.getContext('2d');

    const makeCosineStops = (grad, startNorm, endNorm, fromAlpha, toAlpha) => {
      const steps = 6;
      for (let s = 0; s <= steps; s++) {
        const u = s / steps;
        const pos = startNorm + (endNorm - startNorm) * u;
        const ease = 0.5 - 0.5 * Math.cos(Math.PI * u);
        const a = fromAlpha + (toAlpha - fromAlpha) * ease;
        grad.addColorStop(Phaser.Math.Clamp(pos, 0, 1), `rgba(0,0,0,${a.toFixed(4)})`);
      }
    };

    const stepPx = 4;

    if (axis === 'y') {
      // Phase 4 (vertical) : décalage de 50 % + fondu ondulé
      const hh = Math.floor(H / 2);
      outCtx.drawImage(src, 0, hh, W, H - hh, 0, 0, W, H - hh);
      outCtx.drawImage(src, 0, 0, W, hh, 0, H - hh, W, hh);

      const seamY = H - hh;
      const coreHalf = H * 0.08;
      const halfBand = H * 0.34; // ajuste entre 0.22 (plus court) et 0.38 (plus fondu)

      for (let x = 0; x < W; x += stepPx) {
        const sw = Math.min(stepPx, W - x);
        const nx = (x / W) * Math.PI * 2;
        const wave = (Math.sin(nx * 2) * 0.045 + Math.sin(nx * 5 + 1.7) * 0.02) * H;
        const cy = seamY + wave;
        const topOut = Math.max(H * 0.04, cy - halfBand);
        const botOut = Math.min(H * 0.96, cy + halfBand);
        const topCore = Math.max(topOut + 2, Math.min(seamY - 2, cy - coreHalf));
        const botCore = Math.min(botOut - 2, Math.max(seamY + 2, cy + coreHalf));
        const span = Math.max(1, botOut - topOut);

        const grad = mCtx.createLinearGradient(0, topOut, 0, botOut);
        makeCosineStops(grad, 0, (topCore - topOut) / span, 0, 1);
        makeCosineStops(grad, (botCore - topOut) / span, 1, 1, 0);
        mCtx.fillStyle = grad;
        mCtx.fillRect(x, topOut, sw, span);
      }
    } else {
      // Phase 3 (horizontal) : décalage de 50 % + fondu ondulé
      const hw = Math.floor(W / 2);
      outCtx.drawImage(src, hw, 0, W - hw, H, 0, 0, W - hw, H);
      outCtx.drawImage(src, 0, 0, hw, H, W - hw, 0, hw, H);

      const seamX = W - hw;
      const coreHalf = W * 0.08;
      const halfBand = W * 0.34; // ajuste entre 0.22 (plus court) et 0.38 (plus fondu)

      for (let y = 0; y < H; y += stepPx) {
        const sh = Math.min(stepPx, H - y);
        const ny = (y / H) * Math.PI * 2;
        const wave = (Math.sin(ny * 2) * 0.045 + Math.sin(ny * 5 + 1.7) * 0.02) * W;
        const cx = seamX + wave;
        const leftOut = Math.max(W * 0.04, cx - halfBand);
        const rightOut = Math.min(W * 0.96, cx + halfBand);
        const leftCore = Math.max(leftOut + 2, Math.min(seamX - 2, cx - coreHalf));
        const rightCore = Math.min(rightOut - 2, Math.max(seamX + 2, cx + coreHalf));
        const span = Math.max(1, rightOut - leftOut);

        const grad = mCtx.createLinearGradient(leftOut, 0, rightOut, 0);
        makeCosineStops(grad, 0, (leftCore - leftOut) / span, 0, 1);
        makeCosineStops(grad, (rightCore - leftOut) / span, 1, 1, 0);
        mCtx.fillStyle = grad;
        mCtx.fillRect(leftOut, y, span, sh);
      }
    }

    ovCtx.globalCompositeOperation = 'destination-in';
    ovCtx.drawImage(mask, 0, 0);
    ovCtx.globalCompositeOperation = 'source-over';

       outCtx.drawImage(overlay, 0, 0);

    // Fondu doux en haut uniquement quand la Phase 3 est dézoomée (image large 16:9)
    if (axis === 'x' && fadeTopRatio > 0) {
      const fadeH = Math.max(4, Math.round(H * fadeTopRatio));
      outCtx.save();
      outCtx.globalCompositeOperation = 'destination-out';
      const topFade = outCtx.createLinearGradient(0, 0, 0, fadeH);
      topFade.addColorStop(0, 'rgba(0,0,0,1)');
      topFade.addColorStop(1, 'rgba(0,0,0,0)');
      outCtx.fillStyle = topFade;
      outCtx.fillRect(0, 0, W, fadeH);
      outCtx.restore();
    }

    scene.textures.addCanvas(seamlessKey, out);
    return seamlessKey;
  } catch (e) {
    return bgKey;
  }
}

function sampleL5TopSkyColor(scene, bgKey) {
  try {
    const tex = scene.textures.get(bgKey);
    const src = tex && tex.getSourceImage ? tex.getSourceImage() : null;
    if (!src) return 0x5d649d;
    const W = src.naturalWidth || src.width || 0;
    const H = src.naturalHeight || src.height || 0;
    if (W < 4 || H < 4) return 0x5d649d;

    const cv = document.createElement('canvas');
    cv.width = 16;
    cv.height = 1;
    const ctx = cv.getContext('2d');
    ctx.drawImage(src, 0, Math.min(2, H - 1), W, 1, 0, 0, 16, 1);
    const d = ctx.getImageData(0, 0, 16, 1).data;

    let r = 0, g = 0, b = 0, n = 0;
    for (let i = 0; i < d.length; i += 4) {
      if (d[i + 3] > 20) {
        r += d[i]; g += d[i + 1]; b += d[i + 2]; n++;
      }
    }
    if (!n) return 0x5d649d;
    return ((Math.round(r / n) & 255) << 16) | ((Math.round(g / n) & 255) << 8) | (Math.round(b / n) & 255);
  } catch (e) {
    return 0x5d649d;
  }
}

function ensureL5SkyTileBackground(scene, f, preferredKey = LEVEL5_FINALE_TEXTURE_KEYS.skyBg) {
  const w = scene.scale.width;
  const h = scene.scale.height;
  const rawBgKey = pickL5Texture(scene, preferredKey, 'l5_fb_sky_clouds');
  const seamlessAxis = preferredKey === LEVEL5_FINALE_TEXTURE_KEYS.skyFallBg ? 'y' : 'x';

  if (f.bgSkyBackdrop) {
    f.bgSkyBackdrop.destroy();
    f.bgSkyBackdrop = null;
  }
  if (f.bgTile) {
    f.bgTile.destroy();
    f.bgTile = null;
  }

  const rawTex = scene.textures.get(rawBgKey);
  const rawSrc = rawTex && rawTex.getSourceImage ? rawTex.getSourceImage() : null;
  const rawW = rawSrc ? (rawSrc.naturalWidth || rawSrc.width || 0) : 0;
  const rawH = rawSrc ? (rawSrc.naturalHeight || rawSrc.height || 0) : 0;
  const imgRatio = rawH > 0 ? rawW / rawH : 16 / 9;

  // Phase 3 : affiche toute la hauteur (et si déjà large type 16:9, dézoome encore à 0.65)
  // Phase 4 : affiche toute la largeur sans recadrer les côtés
  const isPhase3Horiz = seamlessAxis === 'x' && rawBgKey !== 'l5_fb_sky_clouds';
  const dezoomFactor = isPhase3Horiz && imgRatio > 1.25 ? 0.65 : 1; // ajuste entre 0.55 et 0.85 si besoin
  const fadeTopRatio = dezoomFactor < 1 ? 0.18 : 0;

  const bgKey = buildL5SeamlessSkyKey(scene, rawBgKey, seamlessAxis, fadeTopRatio);
  const tex = scene.textures.get(bgKey);
  const src = tex && tex.getSourceImage ? tex.getSourceImage() : null;
  const srcW = src ? (src.naturalWidth || src.width || 0) : rawW;
  const srcH = src ? (src.naturalHeight || src.height || 0) : rawH;

  let scale = 1;
  if (srcW > 0 && srcH > 0) {
    scale = seamlessAxis === 'y'
      ? (w / srcW)
      : (h / srcH) * dezoomFactor;
  }
  f.bgScale = scale;

  const tileH = srcH > 0 ? Math.min(h, Math.ceil(srcH * scale)) : h;
  const tileY = seamlessAxis === 'x' ? h - tileH / 2 : h / 2;

  if (tileH < h) {
    const topColor = sampleL5TopSkyColor(scene, rawBgKey);
    f.bgSkyBackdrop = scene.add.rectangle(w / 2, h / 2, w, h, topColor)
      .setScrollFactor(0)
      .setDepth(18);
  }

  f.bgTile = scene.add.tileSprite(w / 2, tileY, w, tileH, bgKey)
    .setScrollFactor(0)
    .setDepth(19);
  f.bgTile.setTileScale(scale, scale);
}

function getL5SideDuoKey(scene) {
  const chosen =
    (scene.levelState && scene.levelState.selectedHero) ||
    scene.selectedHeroId ||
    'timio';

  if (chosen === 'celes') {
    return pickL5Texture(scene, LEVEL5_FINALE_TEXTURE_KEYS.duoCelesSide, 'l5_fb_duo_celes');
  }
  if (chosen === 'galathea') {
    return pickL5Texture(scene, LEVEL5_FINALE_TEXTURE_KEYS.duoGalatheaSide, 'l5_fb_duo_galathea');
  }
  return pickL5Texture(scene, LEVEL5_FINALE_TEXTURE_KEYS.duoTimioSide, 'l5_fb_duo_timio');
}

function startLevel5Phase3TerraceIntro(scene) {
  const f = ensureL5FinaleState(scene);
  f.active = true;
  f.step = 'terrace';
  f.checkpointStep = 'p3';

  const rScale = typeof RENDER_SCALE === 'number' ? RENDER_SCALE : 1;
  const w = scene.scale.width / rScale;
  const h = scene.scale.height / rScale;
  const cam = scene.cameras && scene.cameras.main;
  if (cam) {
    cam.stopFollow();
    cam.setScroll(0, 0);
  }

  if (scene.player) {
    scene.player.setVelocity(0, 0);
    scene.player.setVisible(false);
    if (scene.player.body) scene.player.body.enable = false;
  }
  (scene.levelState.companions || []).forEach((c) => {
    if (c && c.sprite) c.sprite.setVisible(false);
  });
  (scene.levelState.portraits || []).forEach((p) => {
    if (p && p.cone) p.cone.clear();
    if (p && p.whisper) p.whisper.setAlpha(0);
  });

  const terraceKey = pickL5Texture(scene, 'cine_terrasse_vent', 'l5_fb_sky_clouds');
  f.terraceBg = scene.add.image(w / 2, h / 2, terraceKey)
    .setDisplaySize(w, h)
    .setScrollFactor(0)
    .setDepth(18);

  if (scene.objectiveText) {
    scene.objectiveText.setText("Sur la terrasse des quatre vents...");
  }

  const lines = [
    {
      speaker: 'CÉLÈS',
      portraitFrame: 2,
      color: '#e0aaff',
      text: "Vite ! On décolle tout de suite pour retourner à la cité ! La sorcière est à nos trousses !"
    },
    {
      speaker: 'TIMIO',
      portraitFrame: 0,
      color: '#72efdd',
      text: "Tous sur les griffons, plein gaz vers la cité ! "
    }
  ];

  const goPhase3 = () => {
    if (!isLevel5Active(scene) || !f.active) return;
    enterLevel5Phase3Chase(scene);
  };

  if (typeof scene.startDialogue === 'function') {
    scene.startDialogue(lines, goPhase3);
  } else {
    goPhase3();
  }
}

function enterLevel5Phase3Chase(scene) {
  const f = ensureL5FinaleState(scene);
  f.step = 'p3';
  f.checkpointStep = 'p3';
  f.timer = 0;
  f.p3Hits = 0;
  f.p3HitCooldown = 0;
  f.p3ForceNextHit = false;
  f.p3ForcedShotSpawned = false;
  f.p3ShotTimer = 0.95;
  clearL5FinaleProjectiles(f);
  restoreL5FullLives(scene);

  const rScale = typeof RENDER_SCALE === 'number' ? RENDER_SCALE : 1;
  const w = scene.scale.width / rScale;
  const h = scene.scale.height / rScale;

  if (f.terraceBg) {
    f.terraceBg.destroy();
    f.terraceBg = null;
  }

  ensureL5SkyTileBackground(scene, f, LEVEL5_FINALE_TEXTURE_KEYS.skyBg);

  f.playerX = Math.round(w * LEVEL5_FINALE_CFG.p3PlayerXRatio);
  f.playerY = Math.round(h * 0.5);

  const duoKey = getL5SideDuoKey(scene);
  const chosen = (scene.levelState && scene.levelState.selectedHero) || scene.selectedHeroId || 'timio';
  if (f.playerSpr) f.playerSpr.destroy();
  f.playerSpr = scene.add.sprite(f.playerX, f.playerY, duoKey, 0)
    .setScrollFactor(0)
    .setDepth(24);
  f.playerSpr.setFlipX(!!LEVEL5_P3_FLIP_X[chosen]);
   
  const witchKey = pickL5Texture(scene, LEVEL5_FINALE_TEXTURE_KEYS.witchBroom, 'l5_fb_witch_broom');
  if (f.witchSpr) f.witchSpr.destroy();
  f.witchSpr = scene.add.sprite(w * 0.85, h * 0.5, witchKey, 0)
    .setScrollFactor(0)
    .setDepth(24)
    .setOrigin(0.5, 0.5)
    .setScale(1);

  if (typeof fitSpriteHeight === 'function') {
    fitSpriteHeight(f.playerSpr, 128);
    fitSpriteHeight(f.witchSpr, 96);
  }


  if (scene.objectiveText) {
    scene.objectiveText.setText("Esquive les sortilèges de la sorcière !");
  }
  updateL5FinaleHud(scene, f, '');
  playL5Phase3Music(scene);
}

function waitForL5SlideInput(scene, f, onReveal, expectedStep = 'p4_intro') {
    if (!scene || !f) {
    if (typeof onReveal === 'function') onReveal();
    return;
  }

  if (typeof f.slideWaitCleanup === 'function') {
    try { f.slideWaitCleanup(); } catch (e) {}
    f.slideWaitCleanup = null;
  }

  const rScale = typeof RENDER_SCALE === 'number' ? RENDER_SCALE : 1;
  const h = scene.scale.height / rScale;
  const label = '× / ESPACE / Clic · Afficher le texte';
  const hintText = makeSharpText(scene, 24, h - 20, label, {
    fontSize: '11px',
    fontStyle: 'bold',
    color: '#ffe66d',
    stroke: '#0b0719',
    strokeThickness: 3
  }).setOrigin(0, 0.5).setScrollFactor(0).setDepth(31);

  const padX = 10;
  const bw = Math.ceil(hintText.displayWidth || hintText.width) + padX * 2;
  const bh = 24;
  const hintBg = scene.add.graphics().setScrollFactor(0).setDepth(30);
  hintBg.fillStyle(0x0b0719, 0.72);
  hintBg.fillRoundedRect(24 - padX, h - 20 - bh / 2, bw, bh, 7);
  hintBg.lineStyle(1.2, 0xffbe0b, 0.75);
  hintBg.strokeRoundedRect(24 - padX, h - 20 - bh / 2, bw, bh, 7);

  scene.tweens.add({
    targets: hintText,
    alpha: { from: 0.65, to: 1 },
    duration: 700,
    yoyo: true,
    repeat: -1
  });

  let closed = false;
  const openedAt = performance.now();
  let padReleasedOnce = false;
  let padPressedAfterRelease = false;
  let pollTimer = null;

  const cleanup = () => {
    if (closed) return;
    closed = true;
    window.removeEventListener('keydown', onKeyDown, true);
    if (scene.input) scene.input.off('pointerdown', onPointerDown);
    if (scene.events) scene.events.off('shutdown', cleanup);
    if (pollTimer && typeof pollTimer.remove === 'function') {
      try { pollTimer.remove(false); } catch (e) {}
    }
    try { scene.tweens.killTweensOf(hintText); } catch (e) {}
    try { hintText.destroy(); } catch (e) {}
    try { hintBg.destroy(); } catch (e) {}
    if (f.slideWaitCleanup === cleanup) {
      f.slideWaitCleanup = null;
    }
  };

  const triggerReveal = () => {
    if (closed || !isLevel5Active(scene) || !f.active) return;
    cleanup();
    if (typeof sfx !== 'undefined' && typeof sfx.blip === 'function') {
      try { sfx.blip(); } catch (e) {}
    }
    if (typeof onReveal === 'function') {
            if (scene.time) {
        scene.time.delayedCall(30, () => {
          if (isLevel5Active(scene) && f.active && f.step === expectedStep) {
            onReveal();
          }
        });
      } else {
        onReveal();
      }
    }
  };

  const onKeyDown = (e) => {
    if (closed || scene.isPaused || scene.dialogueActive) return;
    if (e.repeat) return;
    if (
      e.code === 'Space' ||
      e.code === 'Enter' ||
      e.code === 'KeyX' ||
      e.code === 'KeyE'
    ) {
      e.preventDefault();
      e.stopPropagation();
      if (performance.now() - openedAt < 280) return;
      triggerReveal();
    }
  };

  const onPointerDown = (pointer, currentlyOver) => {
    if (closed || scene.isPaused || scene.dialogueActive) return;
    if (performance.now() - openedAt < 280) return;
    if (currentlyOver && currentlyOver.length > 0) return;
    triggerReveal();
  };

  window.addEventListener('keydown', onKeyDown, true);
  if (scene.input) scene.input.on('pointerdown', onPointerDown);
  if (scene.events) scene.events.once('shutdown', cleanup);

  pollTimer = scene.time.addEvent({
    delay: 30,
    loop: true,
    callback: () => {
      if (closed || !scene.sys || !scene.sys.isActive()) {
        cleanup();
        return;
      }
      if (scene.isPaused || scene.dialogueActive) return;

      const pads = navigator.getGamepads ? navigator.getGamepads() : [];
      let pad = null;
      for (let i = 0; i < pads.length; i++) {
        if (pads[i] && pads[i].connected) {
          pad = pads[i];
          break;
        }
      }
      if (!pad) return;

      const confirmNow = !!(
        (pad.buttons[0] && pad.buttons[0].pressed) ||
        (pad.buttons[2] && pad.buttons[2].pressed)
      );

      if (!confirmNow) {
        if (padPressedAfterRelease) {
          triggerReveal();
          return;
        }
        padReleasedOnce = true;
      } else if (padReleasedOnce && performance.now() - openedAt >= 280) {
        padPressedAfterRelease = true;
      }
    }
  });

  f.slideWaitCleanup = cleanup;
}

function triggerLevel5Phase4Intro(scene) {
  const f = ensureL5FinaleState(scene);
  if (f.step === 'p4_intro' || f.step === 'p4') return;
  f.step = 'p4_intro';
  clearL5FinaleProjectiles(f);

  // On retire les sprites de vol figés pour ne pas gêner les images de transition
  if (f.playerSpr) f.playerSpr.setVisible(false);
  if (f.witchSpr) f.witchSpr.setVisible(false);
  if (f.bubbleGfx) { f.bubbleGfx.destroy(); f.bubbleGfx = null; }
  if (f.chainGfx) { f.chainGfx.destroy(); f.chainGfx = null; }

  updateL5FinaleHud(scene, f, '');
  stopL5Phase3Music(scene);
  playL5Phase4Music(scene, true);

    setL5ObjectiveBannerVisible(scene, false);


  const playStepWithBg = (bgKey, seqLines, onDone) => {
    if (bgKey) {
      showL5TransitionBg(scene, f, bgKey);
      waitForL5SlideInput(scene, f, () => {
        if (!isLevel5Active(scene) || !f.active || f.step !== 'p4_intro') return;
        if (typeof scene.startDialogue === 'function') {
          scene.startDialogue(seqLines, onDone);
        } else if (typeof onDone === 'function') {
          onDone();
        }
      });
      return;
    }
    if (typeof scene.startDialogue === 'function') {
      scene.startDialogue(seqLines, onDone);
    } else if (typeof onDone === 'function') {
      onDone();
    }
  };

  const goFall = () => {
    if (!isLevel5Active(scene) || !f.active) return;
    clearL5TransitionBg(f);
    enterLevel5Phase4Fall(scene);
  };

  const witchLine = [
    {
      speaker: 'SORCIÈRE',
      portraitKey: 'morla_portrait',
      noPortrait: false,
      color: '#ff758f',
      text: "Touché ! HAHA ! Maintenant Célès est prisonnière de ma bulle verte, elle ne peut plus rien faire !"
    }
  ];

  const timioLine = [
    {
      speaker: '',
      portraitKey: null,
      portraitFrame: null,
      noPortrait: true,
      color: '#d8cbff',
      text: "La chaîne de Timio brise le manche du balai de la sorcière, et se prend de plein fouet la sorcière, qui bascule dans le vide !"
    }
  ];

  const timioFallLine = [
    {
      speaker: '',
      portraitKey: null,
      portraitFrame: null,
      noPortrait: true,
      color: '#d8cbff',
      text: "Déséquilibré par la violence du choc, Condor est blessé et dérive dans les cieux étourdi, pendant que Timio chute et tombe dans le vide à son tour !"
    }
  ];

  const celesFallLine = [
    {
      speaker: '',
      portraitKey: null,
      portraitFrame: null,
      noPortrait: true,
      color: '#d8cbff',
      text: "Dans sa chute, la sorcière perce la bulle verte de Célès, qui chavire vers une mort certaine..."
    }
  ];

  const galatheaLine = [
    {
      speaker: 'GALATHÉA',
      portraitFrame: 1,
      noPortrait: false,
      color: '#ff9ebb',
      text: "Mon Dieu ! Tout le monde tombe ! Artax, il faut les sauver !"
    }
  ];

  playStepWithBg('l5_cine_celes_trapped', witchLine, () => {
    playStepWithBg('l5_cine_chain_broom', timioLine, () => {
      playStepWithBg('l5_cine_timio_fall', timioFallLine, () => {
        playStepWithBg('l5_cine_celes_fall', celesFallLine, () => {
          playStepWithBg('l5_cine_galathea_horrified', galatheaLine, goFall);
        });
      });
    });
  });
}


function enterLevel5Phase4Fall(scene, fromCheckpoint = false) {
  const f = ensureL5FinaleState(scene);
  f.step = 'p4';
  f.checkpointStep = 'p4';
  f.timer = 0;
  f.p4ShotTimer = 0.8;
  f.p4ShotCount = 0;
    f.p4HitCooldown = fromCheckpoint ? ((scene.time ? scene.time.now : 0) + 1200) : 0;
  scene.isGameOver = false;
  clearL5FinaleProjectiles(f);
  restoreL5FullLives(scene);
  playL5Phase4Music(scene, false);
  setL5ObjectiveBannerVisible(scene, false);

  // Bascule le héros actif sur Galathéa pour la Phase 4 tout en gardant scene.player caché
  if (typeof HeroCombat !== 'undefined' && typeof HeroCombat.applyHero === 'function') {
    HeroCombat.applyHero(scene, 'galathea');
  }
  if (scene.player) {
    scene.player.setVisible(false);
    if (scene.player.body) scene.player.body.enable = false;
  }

  const rScale = typeof RENDER_SCALE === 'number' ? RENDER_SCALE : 1;
  const w = scene.scale.width / rScale;
  const h = scene.scale.height / rScale;

  ensureL5SkyTileBackground(scene, f, LEVEL5_FINALE_TEXTURE_KEYS.skyFallBg);


  // 1) Galathéa tout en haut (contrôlée Gauche / Droite)
  f.playerX = Math.round(w * 0.5);
  f.playerY = Math.round(h * 0.16);
  const galaKey = pickL5Texture(scene, LEVEL5_FINALE_TEXTURE_KEYS.galatheaFall, 'l5_fb_duo_galathea');
  if (f.playerSpr) f.playerSpr.destroy();
  f.playerSpr = scene.add.sprite(f.playerX, f.playerY, galaKey, 0)
    .setScrollFactor(0)
    .setDepth(24);
  f.playerSpr.setFlipX(false);
  f.playerSpr.setAngle(0);
  if (typeof fitSpriteHeight === 'function') fitSpriteHeight(f.playerSpr, 98);

  // 2) Célès seule dans son coin (un peu à gauche et un peu plus haut, figée sur la frame 0)
  if (f.fallingDuo) { f.fallingDuo.destroy(); f.fallingDuo = null; }
  if (f.celesFallSpr) { f.celesFallSpr.destroy(); f.celesFallSpr = null; }
  if (f.timioFallSpr) { f.timioFallSpr.destroy(); f.timioFallSpr = null; }

  const celesKey = pickL5Texture(scene, LEVEL5_FINALE_TEXTURE_KEYS.celesFall, 'l5_fb_celes_fall');
  f.celesFallSpr = scene.add.sprite(Math.round(w * 0.22), Math.round(h * 0.36), celesKey, 0)
    .setScrollFactor(0)
    .setDepth(23);
  safeSetL5Frame(f.celesFallSpr, 0);
  if (typeof fitSpriteHeight === 'function') fitSpriteHeight(f.celesFallSpr, 72);

  // 3) Timio séparé au centre-droit (en panique)
  const timioPanicKey = pickL5Texture(scene, LEVEL5_FINALE_TEXTURE_KEYS.timioPanic, 'l5_fb_timio_panic');
  f.timioFallSpr = scene.add.sprite(Math.round(w * 0.54), Math.round(h * 0.45), timioPanicKey, 0)
    .setScrollFactor(0)
    .setDepth(23);
  if (typeof fitSpriteHeight === 'function') fitSpriteHeight(f.timioFallSpr, 76);

  // 4) Sorcière tout en bas, immobile horizontalement, visant Galathéa
  const fallWitchKey = pickL5Texture(scene, LEVEL5_FINALE_TEXTURE_KEYS.witchFall, 'l5_fb_witch_fall');
  if (f.witchSpr) f.witchSpr.destroy();
  f.witchSpr = scene.add.sprite(Math.round(w * 0.5), Math.round(h * 0.85), fallWitchKey, 0)
    .setScrollFactor(0)
    .setDepth(24);
  f.witchSpr.setAngle(0);
  if (typeof fitSpriteHeight === 'function') {
    fitSpriteHeight(f.witchSpr, 88);
  }

  updateL5FinaleHud(scene, f, `CHUTE · ${LEVEL5_FINALE_CFG.p4DurationSec}s`);

  if (f.p4HeartSpr) {
  try { f.p4HeartSpr.destroy(); } catch (e) {}
  f.p4HeartSpr = null;
  }
  f.p4HeartSpawned = false;
  f.p4HeartCollected = false;

  
  if (fromCheckpoint) {
    if (scene.cameras && scene.cameras.main) {
      scene.cameras.main.flash(240, 255, 65, 85, false, null, 0.38);
      scene.cameras.main.shake(220, 0.01);
    }
    const cpMsg = makeSharpText(scene, Math.round(w * 0.5), Math.round(h * 0.28), "0 cœur ! Retour au début de la chute...", {
      fontSize: '15px',
      fontStyle: 'bold',
      color: '#ffe66d',
      stroke: '#0b0719',
      strokeThickness: 4
    }).setOrigin(0.5).setScrollFactor(0).setDepth(30);
    f.tempFx.push(cpMsg);
    scene.tweens.add({
      targets: cpMsg,
      alpha: 0,
      y: cpMsg.y - 16,
      delay: 950,
      duration: 600,
      onComplete: () => {
        try { cpMsg.destroy(); } catch (e) {}
      }
    });
  }
}


function triggerLevel5GargoylesAndPhase5(scene) {
  const f = ensureL5FinaleState(scene);
  if (f.step === 'p4_gargoyles' || f.step === 'p5') return;
  f.step = 'p4_gargoyles';
  clearL5FinaleProjectiles(f);
  updateL5FinaleHud(scene, f, '');

  const lines = [
    {
      speaker: '',
      noPortrait: true,
      color: '#d8cbff',
      text: "Le sol approche dangereusement... Tout à coup, le pouvoir de Célès résonne dans son esprit."
    },
    {
      speaker: 'GRAND-MÈRE DE CÉLÈS',
      portraitKey: null,
      noPortrait: true,
      color: '#ffd166',
      text: "Célès, n'aie pas peur ! Appelle les gargouilles de la Tour Nuage, elles sauveront tes amis !"
    },
    {
      speaker: 'CÉLÈS',
      portraitFrame: 2,
      color: '#e0aaff',
      text: "« Expergiscimini custodes et obedite mihi ! »"
    }
  ];

  const afterSpell = () => {
    if (!isLevel5Active(scene) || !f.active) return;
    spawnL5GargoyleRescueSequence(scene, () => {
      if (!isLevel5Active(scene) || !f.active) return;
      enterLevel5Phase5Duel(scene);
    });
  };

  if (typeof scene.startDialogue === 'function') {
    scene.startDialogue(lines, afterSpell);
  } else {
    afterSpell();
  }
}

function spawnL5GargoyleRescueSequence(scene, onComplete) {
  const f = ensureL5FinaleState(scene);
  const rScale = typeof RENDER_SCALE === 'number' ? RENDER_SCALE : 1;
  const w = scene.scale.width / rScale;
  const h = scene.scale.height / rScale;

  const celesX = f.celesFallSpr ? f.celesFallSpr.x : w * 0.22;
  const celesY = f.celesFallSpr ? f.celesFallSpr.y : h * 0.36;
  const timioX = f.timioFallSpr ? f.timioFallSpr.x : w * 0.54;
  const timioY = f.timioFallSpr ? f.timioFallSpr.y : h * 0.45;
  const witchX = f.witchSpr ? f.witchSpr.x : w * 0.5;
  const witchY = f.witchSpr ? f.witchSpr.y : h * 0.85;

  // Une gargouille pour Célès, une pour Timio, et une pour la sorcière
  const targets = [
    { sx: -60,    sy: celesY - 40, tx: celesX, ty: celesY },
    { sx: w + 60, sy: timioY - 40, tx: timioX, ty: timioY },
    { sx: -60,    sy: witchY,      tx: witchX, ty: witchY - 8 }
  ];


  const gargKeys = [
    pickL5Texture(scene, LEVEL5_FINALE_TEXTURE_KEYS.gargoyle1, 'l5_fb_gargoyle'),
    pickL5Texture(scene, LEVEL5_FINALE_TEXTURE_KEYS.gargoyle2, 'l5_fb_gargoyle'),
    pickL5Texture(scene, LEVEL5_FINALE_TEXTURE_KEYS.gargoyle3, 'l5_fb_gargoyle')
  ];

  f.gargoyles = [];
  targets.forEach((cfg, idx) => {
    const g = scene.add.sprite(cfg.sx, cfg.sy, gargKeys[idx % gargKeys.length], 0)
      .setScrollFactor(0)
      .setDepth(26);
    if (typeof fitSpriteHeight === 'function') fitSpriteHeight(g, 82);
    if (cfg.sx < w * 0.5) g.setFlipX(true);
    f.gargoyles.push(g);

    scene.tweens.add({
      targets: g,
      x: cfg.tx,
      y: cfg.ty,
      duration: 550,
      ease: 'Cubic.easeOut'
    });
  });

  // Bruit sympa de sauvetage / réussite
  playL5RescueSound(scene);

  // Une fois le groupe sauvé, la sorcière fait exploser les gargouilles
  scene.time.delayedCall(950, () => {
    if (!f.active || f.step !== 'p4_gargoyles') return;

    if (scene.cameras && scene.cameras.main) {
      scene.cameras.main.flash(360, 140, 255, 165, false, null, 0.55);
      scene.cameras.main.shake(320, 0.015);
    }
    if (typeof sfx !== 'undefined' && typeof sfx.switchOn === 'function') sfx.switchOn();

    f.gargoyles.forEach((g) => {
      if (!g || !g.active) return;
      const boom = scene.add.circle(g.x, g.y, 18, 0x80ed99, 0.9)
        .setScrollFactor(0)
        .setDepth(27);
      f.tempFx.push(boom);
      scene.tweens.add({
        targets: boom,
        scale: 3.4,
        alpha: 0,
        duration: 420,
        onComplete: () => boom.destroy()
      });
      g.destroy();
    });
    f.gargoyles = [];

       const witchLine = [
      {
        speaker: 'SORCIÈRE',
        portraitKey: 'morla_portrait',
        noPortrait: false,
        color: '#ff758f',
        text: "Tes cailloux ailés ne t'aideront pas ! À nous deux, gamin !"
      }
    ];

    const timioLine = [
      {
        speaker: 'TIMIO',
        portraitFrame: 0,
        noPortrait: false,
        color: '#72efdd',
        text: "Les filles, restez derrière moi ! Il est grand temps qu'on en finisse !"
      }
    ];

    const finishGargoyleSeq = () => {
      clearL5TransitionBg(f);
      if (typeof onComplete === 'function') onComplete();
    };

    const showFaceoffSlide = () => {
      if (!isLevel5Active(scene) || !f.active || f.step !== 'p4_gargoyles') return;
      const runTimioLine = () => {
        if (!isLevel5Active(scene) || !f.active || f.step !== 'p4_gargoyles') return;
        if (typeof scene.startDialogue === 'function') {
          scene.startDialogue(timioLine, finishGargoyleSeq);
        } else {
          finishGargoyleSeq();
        }
      };

      const faceoffKey = LEVEL5_FINALE_TEXTURE_KEYS.cineFinalFaceoff;
      if (hasValidL5Texture(scene, faceoffKey)) {
        showL5TransitionBg(scene, f, faceoffKey);
        waitForL5SlideInput(scene, f, runTimioLine, 'p4_gargoyles');
      } else {
        runTimioLine();
      }
    };

    const startWitchLine = () => {
      if (!isLevel5Active(scene) || !f.active || f.step !== 'p4_gargoyles') return;
      if (typeof scene.startDialogue === 'function') {
        scene.startDialogue(witchLine, showFaceoffSlide);
      } else {
        showFaceoffSlide();
      }
    };

    const destroyKey = LEVEL5_FINALE_TEXTURE_KEYS.cineWitchDestroyGargoyles;
    if (hasValidL5Texture(scene, destroyKey)) {
      showL5TransitionBg(scene, f, destroyKey);
      waitForL5SlideInput(scene, f, startWitchLine, 'p4_gargoyles');
    } else {
      startWitchLine();
    }
  });
}


function ensureL5VioletSpellTexture(scene) {
  if (scene.textures.exists('l5_fb_spell_violet')) return 'l5_fb_spell_violet';
  const c = document.createElement('canvas');
  c.width = 56;
  c.height = 56;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(28, 28, 4, 28, 28, 26);
  g.addColorStop(0, '#ffffff');
  g.addColorStop(0.28, '#f3d5ff');
  g.addColorStop(0.55, '#c77dff');
  g.addColorStop(0.82, 'rgba(123, 44, 191, 0.72)');
  g.addColorStop(1, 'rgba(123, 44, 191, 0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(28, 28, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#ff9ebb';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(28, 28, 17, 0, Math.PI * 2);
  ctx.stroke();
  scene.textures.addCanvas('l5_fb_spell_violet', c);
  return 'l5_fb_spell_violet';
}

function playL5ThunderSound(scene) {
  try {
    const ctx = getL5AudioCtx(scene);
    if (!ctx) {
      if (typeof sfx !== 'undefined' && typeof sfx.hurt === 'function') sfx.hurt();
      return;
    }
    const now = ctx.currentTime;
    const dur = 0.42;
    const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 1.4);
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, now);
    filter.frequency.exponentialRampToValueAtTime(110, now + dur);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.32, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
    src.stop(now + dur + 0.03);
  } catch (e) {}
}

function spawnL5WitchSmoke(scene, f, x, y, color = 0xc77dff) {
  for (let i = 0; i < 6; i++) {
    const ang = (Math.PI * 2 * i) / 6;
    const puff = scene.add.circle(x, y, Phaser.Math.Between(12, 22), color, 0.72)
      .setScrollFactor(0)
      .setDepth(27);
    if (f && Array.isArray(f.tempFx)) f.tempFx.push(puff);
    scene.tweens.add({
      targets: puff,
      x: x + Math.cos(ang) * Phaser.Math.Between(24, 52),
      y: y + Math.sin(ang) * Phaser.Math.Between(18, 42),
      scale: 1.85,
      alpha: 0,
      duration: 460,
      ease: 'Cubic.easeOut',
      onComplete: () => { try { puff.destroy(); } catch (e) {} }
    });
  }
}

function showL5Phase5Banner(scene, f, tipMsg, durationMs = 5200, borderColor = 0xffd166) {
  const rScale = typeof RENDER_SCALE === 'number' ? RENDER_SCALE : 1;
  const w = scene.scale.width / rScale;
  if (f.p5TipBg) {
    try { scene.tweens.killTweensOf(f.p5TipBg); } catch (e) {}
    try { f.p5TipBg.destroy(); } catch (e) {}
    f.p5TipBg = null;
  }
  if (f.p5TipText) {
    try { scene.tweens.killTweensOf(f.p5TipText); } catch (e) {}
    try { f.p5TipText.destroy(); } catch (e) {}
    f.p5TipText = null;
  }

  const tipText = makeSharpText(scene, Math.round(w * 0.5), 62, tipMsg, {
    fontSize: '13px',
    fontStyle: 'bold',
    color: '#ffe66d',
    align: 'center',
    stroke: '#0b0719',
    strokeThickness: 3,
    lineSpacing: 4
  }).setOrigin(0.5).setScrollFactor(0).setDepth(30);

  const padX = 16;
  const padY = 9;
  const bw = Math.ceil(tipText.displayWidth || tipText.width) + padX * 2;
  const bh = Math.ceil(tipText.displayHeight || tipText.height) + padY * 2;
  const bx = Math.round(w * 0.5 - bw / 2);
  const by = Math.round(62 - bh / 2);

  const tipBg = scene.add.graphics().setScrollFactor(0).setDepth(29);
  tipBg.fillStyle(0x0b0719, 0.8);
  tipBg.fillRoundedRect(bx, by, bw, bh, 9);
  tipBg.lineStyle(1.5, borderColor, 0.9);
  tipBg.strokeRoundedRect(bx, by, bw, bh, 9);

  f.p5TipBg = tipBg;
  f.p5TipText = tipText;

  scene.tweens.add({
    targets: [tipBg, tipText],
    alpha: 0,
    delay: durationMs,
    duration: 650,
    onComplete: () => {
      if (f.p5TipBg === tipBg) f.p5TipBg = null;
      if (f.p5TipText === tipText) f.p5TipText = null;
      try { tipBg.destroy(); } catch (e) {}
      try { tipText.destroy(); } catch (e) {}
    }
  });
}

function showL5FloatingLabel(scene, f, x, y, text, color = '#e0aaff') {
  const lbl = makeSharpText(scene, x, y, text, {
    fontSize: '15px',
    fontStyle: 'bold',
    color,
    stroke: '#0b0719',
    strokeThickness: 4
  }).setOrigin(0.5).setScrollFactor(0).setDepth(34);
  if (f && Array.isArray(f.tempFx)) f.tempFx.push(lbl);
  scene.tweens.add({
    targets: lbl,
    y: y - 34,
    alpha: 0,
    delay: 150,
    duration: 650,
    onComplete: () => { try { lbl.destroy(); } catch (e) {} }
  });
}

function clearL5P5SkyHearts(scene, f) {
  if (!f || !Array.isArray(f.p5SkyHearts)) return;
  f.p5SkyHearts.forEach((h) => {
    if (!h) return;
    try { if (h.glow) { scene.tweens.killTweensOf(h.glow); h.glow.destroy(); } } catch (e) {}
    try { if (h.sprite) { scene.tweens.killTweensOf(h.sprite); h.sprite.destroy(); } } catch (e) {}
  });
  f.p5SkyHearts = [];
}

function spawnL5P5SkyHeart(scene, f) {
  if (!scene || !f) return;
  if (!Array.isArray(f.p5SkyHearts)) f.p5SkyHearts = [];
  const rScale = typeof RENDER_SCALE === 'number' ? RENDER_SCALE : 1;
  const w = scene.scale.width / rScale;
  const texKey = hasValidL5Texture(scene, 'heart_full') ? 'heart_full' : 'sparkle';
  const hx = Phaser.Math.Clamp(
    Math.round(f.playerX + Phaser.Math.Between(-110, 110)),
    85,
    w - 85
  );
  const landY = f.p5FloorY - 26;

  const glow = scene.add.circle(hx, -28, 22, 0xff758f, 0.35)
    .setScrollFactor(0)
    .setDepth(27);
  const spr = scene.add.image(hx, -28, texKey)
    .setScrollFactor(0)
    .setDepth(28)
    .setScale(texKey === 'heart_full' ? 0.56 : 2.3);

  f.p5SkyHearts.push({
    sprite: spr,
    glow,
    baseX: hx,
    y: -28,
    vy: 160,
    landY,
    state: 'falling',
    collected: false
  });
}

function updateL5P5SkyHearts(scene, f, dt, time) {
  if (!f || !Array.isArray(f.p5SkyHearts) || f.p5SkyHearts.length === 0) return;

  for (let i = f.p5SkyHearts.length - 1; i >= 0; i--) {
    const hObj = f.p5SkyHearts[i];
    if (!hObj || hObj.collected || !hObj.sprite || !hObj.sprite.active) {
      f.p5SkyHearts.splice(i, 1);
      continue;
    }

    if (hObj.state === 'falling') {
      hObj.vy += 2100 * dt;
      hObj.y += hObj.vy * dt;

      if (hObj.y >= hObj.landY) {
        hObj.y = hObj.landY;
        // Rebond à chaque impact tant que la vitesse est suffisante
        if (hObj.vy > 320) {
          hObj.vy = -hObj.vy * 0.38;
        } else {
          hObj.vy = 0;
          hObj.state = 'ground';
        }
      }

      hObj.sprite.setPosition(hObj.baseX, hObj.y);
      if (hObj.glow && hObj.glow.active) {
        hObj.glow.setPosition(hObj.baseX, hObj.y);
      }
    } else {
      hObj.sprite.setPosition(hObj.baseX, hObj.landY);
      hObj.sprite.setAlpha(1);
      if (hObj.glow && hObj.glow.active) {
        hObj.glow.setPosition(hObj.baseX, hObj.landY);
        hObj.glow.setAlpha(0.25 + Math.sin(time * 0.008) * 0.12);
      }
    }

    // Ramassable uniquement s'il manque au moins 1 cœur (sinon reste en place)
    if (typeof scene.lives === 'number' && scene.lives < scene.maxLives) {
      const dxH = Math.abs(f.playerX - hObj.sprite.x);
      const dyH = Math.abs((f.playerY - 46) - hObj.sprite.y);
      if (dxH < 44 && dyH < 72) {
        hObj.collected = true;
        scene.lives = Math.min(scene.maxLives, scene.lives + 1);
        if (typeof scene.updateHeartsUI === 'function') {
          scene.updateHeartsUI(scene.lives - 1);
        }
        if (typeof sfx !== 'undefined' && typeof sfx.heart === 'function') {
          sfx.heart();
        }
        const burst = scene.add.circle(hObj.sprite.x, hObj.sprite.y, 18, 0xff758f, 0.78)
          .setScrollFactor(0)
          .setDepth(29);
        if (Array.isArray(f.tempFx)) f.tempFx.push(burst);
        scene.tweens.add({
          targets: burst,
          scale: 2.3,
          alpha: 0,
          duration: 280,
          onComplete: () => { try { burst.destroy(); } catch (e) {} }
        });
        try { if (hObj.glow) hObj.glow.destroy(); } catch (e) {}
        try { hObj.sprite.destroy(); } catch (e) {}
        f.p5SkyHearts.splice(i, 1);
      }
    }
  }
}

function spawnL5GroundLightning(scene, f, targetX, warnMs = 1050) {
  const rScale = typeof RENDER_SCALE === 'number' ? RENDER_SCALE : 1;
  const w = scene.scale.width / rScale;
  const clampedX = Phaser.Math.Clamp(Math.round(targetX), 58, w - 58);
  if (!Array.isArray(f.p5Strikes)) f.p5Strikes = [];
  f.p5Strikes.push({
    x: clampedX,
    halfW: 36,
    warnMs,
    strikeMs: 300,
    elapsed: 0,
    struck: false,
    didHit: false
  });
}

function triggerL5SubPhaseTransition(scene, f, nextSub) {
  if (!f || f.p5SubTransition) return;
  f.p5SubTransition = true;
  f.p5Teleporting = false;
  f.p5Strikes = [];
  f._p5BurstLeft = 0;
  clearL5FinaleProjectiles(f);
  if (f.p5StrikeGfx) f.p5StrikeGfx.clear();

  const s = LEVEL5_FINALE_CFG.p5CharScale || 1;
  const w = scene.scale.width;

  if (f.witchSpr) {
    f.witchSpr.setVisible(true);
    f.witchSpr.setTint(0xff758f);
    spawnL5WitchSmoke(scene, f, f.witchSpr.x, f.witchSpr.y - Math.round(44 * s), 0xff758f);
  }
  if (scene.cameras && scene.cameras.main) {
    scene.cameras.main.flash(320, 200, 120, 255, false, null, 0.45);
    scene.cameras.main.shake(300, 0.013);
  }
    spawnL5P5SkyHeart(scene, f);

  scene.time.delayedCall(1900, () => {
    if (!isLevel5Active(scene) || !f.active || f.step !== 'p5') return;
    f.p5SubTransition = false;
    f.p5SubPhase = nextSub;
    f.p5Reflects = 0;
    f.p5TeleCount = 0;
    f.p5ShotTimer = 1.05;
    f._p5BurstLeft = 0;

    if (f.witchSpr) {
      f.witchSpr.clearTint();
      f.witchSpr.setVisible(true);
    }

    if (nextSub === 2) {
      createL5BossBar(scene, f, 'SORCIÈRE', LEVEL5_FINALE_CFG.p5Sub2Reflects, f.witchSpr, 16);
    } else {
      f.p5Sub3Cycle = 0;
      f.p5Sub3Step = 'lightning';
      f.p5Sub3GreenLeft = 0;
      f.p5Sub3Timer = 0.7;
      createL5BossBar(scene, f, 'SORCIÈRE', LEVEL5_FINALE_CFG.p5Sub3Reflects, f.witchSpr, 16);
    }
  });
}

function buildL5CrispDownscaledSheet(scene, srcKey, cols = 4, targetFrameH = 320) {
  if (!hasValidL5Texture(scene, srcKey)) return srcKey;
  const outKey = `${srcKey}_crisp_${targetFrameH}`;
  if (hasValidL5Texture(scene, outKey)) return outKey;

  try {
    const tex = scene.textures.get(srcKey);
    const src = tex && tex.getSourceImage ? tex.getSourceImage() : null;
    if (!src) return srcKey;

    const first = tex.has(0) ? tex.get(0) : null;
    const srcFW = first ? first.cutWidth : Math.floor((src.naturalWidth || src.width) / cols);
    const srcFH = first ? first.cutHeight : (src.naturalHeight || src.height);
    if (!srcFW || !srcFH || srcFH <= targetFrameH * 1.4) return srcKey;

    const outFH = targetFrameH;
    const outFW = Math.max(1, Math.round(srcFW * (outFH / srcFH)));
    const out = document.createElement('canvas');
    out.width = outFW * cols;
    out.height = outFH;
    const outCtx = out.getContext('2d');
    outCtx.imageSmoothingEnabled = true;
    outCtx.imageSmoothingQuality = 'high';

    for (let i = 0; i < cols; i++) {
      const fr = tex.has(i) ? tex.get(i) : null;
      const sx = fr ? fr.cutX : i * srcFW;
      const sy = fr ? fr.cutY : 0;
      const sw = fr ? fr.cutWidth : srcFW;
      const sh = fr ? fr.cutHeight : srcFH;

      let curW = sw;
      let curH = sh;
      let cur = document.createElement('canvas');
      cur.width = curW;
      cur.height = curH;
      cur.getContext('2d').drawImage(src, sx, sy, sw, sh, 0, 0, curW, curH);

      // Réduction progressive ÷2 pour éviter le flou et le crénelage (1024 -> 512 -> 320)
      while (curH * 0.5 >= outFH) {
        const nextW = Math.max(1, Math.round(curW * 0.5));
        const nextH = Math.max(1, Math.round(curH * 0.5));
        const step = document.createElement('canvas');
        step.width = nextW;
        step.height = nextH;
        const sCtx = step.getContext('2d');
        sCtx.imageSmoothingEnabled = true;
        sCtx.imageSmoothingQuality = 'high';
        sCtx.drawImage(cur, 0, 0, curW, curH, 0, 0, nextW, nextH);
        cur = step;
        curW = nextW;
        curH = nextH;
      }

      outCtx.drawImage(cur, 0, 0, curW, curH, i * outFW, 0, outFW, outFH);
    }

    scene.textures.addCanvas(outKey, out);
    sliceHorizontalSheet(scene, outKey, cols);
    return outKey;
  } catch (e) {
    return srcKey;
  }
}

function measureL5FrameBounds(scene, texKey, frameIdx = 0) {
  const cacheKey = `${texKey}#${frameIdx}`;
  if (!scene._l5FrameBoundsCache) scene._l5FrameBoundsCache = {};
  if (scene._l5FrameBoundsCache[cacheKey]) return scene._l5FrameBoundsCache[cacheKey];

  const fallback = { frameW: 0, frameH: 0, contentH: 0, bottomPad: 0 };
  if (!hasValidL5Texture(scene, texKey)) return fallback;

  try {
    const tex = scene.textures.get(texKey);
    const src = tex && tex.getSourceImage ? tex.getSourceImage() : null;
    if (!src) return fallback;

    const fr = tex.has(frameIdx) ? tex.get(frameIdx) : (tex.has(0) ? tex.get(0) : null);
    const sx = fr ? fr.cutX : 0;
    const sy = fr ? fr.cutY : 0;
    const sw = fr ? fr.cutWidth : (src.naturalWidth || src.width || 0);
    const sh = fr ? fr.cutHeight : (src.naturalHeight || src.height || 0);
    if (sw < 2 || sh < 2) return fallback;

    const sampleH = Math.min(sh, 256);
    const sampleW = Math.max(1, Math.round(sw * (sampleH / sh)));
    const cv = document.createElement('canvas');
    cv.width = sampleW;
    cv.height = sampleH;
    const ctx = cv.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(src, sx, sy, sw, sh, 0, 0, sampleW, sampleH);
    const data = ctx.getImageData(0, 0, sampleW, sampleH).data;

    let top = sampleH;
    let bottom = -1;
    for (let y = 0; y < sampleH; y++) {
      const rowStart = y * sampleW * 4;
      for (let x = 0; x < sampleW; x++) {
        if (data[rowStart + x * 4 + 3] > 48) {
          if (y < top) top = y;
          if (y > bottom) bottom = y;
          break;
        }
      }
    }

    const ratio = sh / sampleH;
    const res = bottom >= top
      ? {
          frameW: sw,
          frameH: sh,
          contentH: Math.max(1, (bottom - top + 1) * ratio),
          bottomPad: Math.max(0, (sampleH - 1 - bottom) * ratio)
        }
      : { frameW: sw, frameH: sh, contentH: sh, bottomPad: 0 };

    scene._l5FrameBoundsCache[cacheKey] = res;
    return res;
  } catch (e) {
    return fallback;
  }
}

function enterLevel5Phase5Duel(scene, startSubPhase = 1) {
  const s = LEVEL5_FINALE_CFG.p5CharScale || 1;
  const f = ensureL5FinaleState(scene);
  f.step = 'p5';
  f.checkpointStep = 'p5';
  f.p5SubPhase = startSubPhase;
  f.p5SubTransition = false;
  f.p5Facing = 1;
  f.p5TeleCount = 0;
  f.p5Teleporting = false;
  f.p5TeleportUntil = 0;
  f.p5TeleportTargetX = 0;
  f.p5Sub1HeartDropped = false;
  clearL5P5SkyHearts(scene, f);
  f.p5Strikes = [];
  f.p5Sub3Step = 'lightning';
  f.p5Sub3GreenLeft = 0;
  f.p5Sub3Cycle = 0;
  f.p5Sub3Timer = 0.85;
  f._p5BurstLeft = 0;
  f.p5Reflects = 0;
  f.p5ShotTimer = 0.95;
  f.p5ShotCount = 0;
  f.p5HitCooldown = 0;
  f.p5Vy = 0;
  f.p5OnGround = true;
  f.shieldUntil = 0;
  f.shieldCooldownUntil = 0;
  clearL5FinaleProjectiles(f);
  stopL5Phase4Music(scene);
  playL5Phase5Music(scene, false);
  restoreL5FullLives(scene);
  f._prevPadJump = getL5PadJumpPressed();

  if (typeof HeroCombat !== 'undefined' && typeof HeroCombat.applyHero === 'function') {
    HeroCombat.applyHero(scene, 'timio');
  }
  if (scene.player) {
    scene.player.setVisible(false);
    if (scene.player.body) scene.player.body.enable = false;
  }

  const rScale = typeof RENDER_SCALE === 'number' ? RENDER_SCALE : 1;
  const w = scene.scale.width / rScale;
  const h = scene.scale.height / rScale;
  f.p5FloorY = h - 54;

  if (f.fallingDuo) { f.fallingDuo.destroy(); f.fallingDuo = null; }
  if (f.celesFallSpr) { f.celesFallSpr.destroy(); f.celesFallSpr = null; }
  if (f.timioFallSpr) { f.timioFallSpr.destroy(); f.timioFallSpr = null; }
  if (f.bgTile) { f.bgTile.destroy(); f.bgTile = null; }

  const duelBgKey = pickL5Texture(
    scene,
    LEVEL5_FINALE_TEXTURE_KEYS.p5Bg,
    pickL5Texture(scene, 'cine_terrasse_vent', 'l5_fb_sky_clouds')
  );
  if (f.p5Backdrop) f.p5Backdrop.destroy();
    f.p5Backdrop = scene.add.image(w / 2, h / 2 - 12, duelBgKey)
    .setDisplaySize(w * 1.15, h * 1.15)
    .setScrollFactor(0)
    .setDepth(18);

  if (f.p5FloorGfx) {
    f.p5FloorGfx.destroy();
    f.p5FloorGfx = null;
  }

  f.playerX = Math.round(w * 0.22);
  f.playerY = f.p5FloorY;
  const timioKey = typeof scene.resolveSpriteKey === 'function' ? scene.resolveSpriteKey('timio') : 'timio';

    f.witchCastUntil = 0;
  f.p5TimioBaseKey = hasValidL5Texture(scene, timioKey) ? timioKey : 'l5_fb_timio_panic';

  // Timio (138 px natifs) : NEAREST + 138 px logiques = pile 2× (276 px) dans le canvas HD
  if (hasValidL5Texture(scene, f.p5TimioBaseKey)) {
    const tTex = scene.textures.get(f.p5TimioBaseKey);
    if (typeof f._prevTimioFilter !== 'number' && tTex.source && tTex.source[0]) {
      f._prevTimioFilter = tTex.source[0].scaleMode;
    }
    tTex.setFilter(Phaser.Textures.FilterMode.NEAREST);
  }

   const shieldFrameH = Math.round(86 * s);
  const timioBaseBounds = measureL5FrameBounds(scene, f.p5TimioBaseKey, 0);
  const shieldBounds = measureL5FrameBounds(scene, LEVEL5_FINALE_TEXTURE_KEYS.timioShield, 0);

  // Calcule la hauteur de frame pour que Timio debout ait exactement la même taille visible que pendant le bouclier
  f.p5TimioBaseH = (
    timioBaseBounds.contentH > 0 && timioBaseBounds.frameH > 0 &&
    shieldBounds.contentH > 0 && shieldBounds.frameH > 0
  )
    ? Math.round(
        shieldFrameH *
        (shieldBounds.contentH / shieldBounds.frameH) *
        (timioBaseBounds.frameH / timioBaseBounds.contentH)
      )
    : Math.round(68 * s);

  if (f.playerSpr) {
    f.playerSpr.setTexture(f.p5TimioBaseKey, 0);
    f.playerSpr.setOrigin(0.5, 1);
    f.playerSpr.setPosition(f.playerX, f.playerY);
    f.playerSpr.setFlipX(false);
    f.playerSpr.setAngle(0);
    f.playerSpr.setAlpha(1);
    f.playerSpr.setVisible(true);
    if (typeof fitSpriteHeight === 'function') fitSpriteHeight(f.playerSpr, f.p5TimioBaseH);
  }

  const rawWitchKey = pickL5Texture(scene, LEVEL5_FINALE_TEXTURE_KEYS.witchAttack, 'l5_fb_witch_broom');
  const witchKey = rawWitchKey === LEVEL5_FINALE_TEXTURE_KEYS.witchAttack
    ? buildL5CrispDownscaledSheet(scene, rawWitchKey, 4, 320)
    : rawWitchKey;
  const witchFrameH = Math.round(98 * s);
  const witchBounds = measureL5FrameBounds(scene, witchKey, 0);

  // Compense la différence de marge transparente sous les bottes entre Timio et la sorcière
  const timioPadPx = timioBaseBounds.frameH > 0
    ? Math.round(f.p5TimioBaseH * (timioBaseBounds.bottomPad / timioBaseBounds.frameH))
    : 0;
  const witchPadPx = witchBounds.frameH > 0
    ? Math.round(witchFrameH * (witchBounds.bottomPad / witchBounds.frameH))
    : 0;
  f.p5WitchFloorY = f.p5FloorY + (witchPadPx - timioPadPx);

  if (f.witchSpr) {
    f.witchSpr.setTexture(witchKey, 0);
    f.witchSpr.setOrigin(0.5, 1);
    f.witchSpr.setPosition(Math.round(w * 0.78), f.p5WitchFloorY);
    f.witchSpr.setFlipX(false);
    f.witchSpr.setAngle(0);
    f.witchSpr.setAlpha(1);
    f.witchSpr.setVisible(true);
    f.witchSpr.clearTint();
    if (typeof fitSpriteHeight === 'function') fitSpriteHeight(f.witchSpr, witchFrameH);
  }

  if (f.shieldGfx) f.shieldGfx.destroy();
  f.shieldGfx = scene.add.graphics().setScrollFactor(0).setDepth(26).setVisible(false);

  if (f.p5StrikeGfx) f.p5StrikeGfx.clear();
  else f.p5StrikeGfx = scene.add.graphics().setScrollFactor(0).setDepth(27);

  if (f.shieldBarGfx) {
    f.shieldBarGfx.destroy();
    f.shieldBarGfx = null;
  }

  setL5ObjectiveBannerVisible(scene, false);
  updateL5FinaleHud(scene, f, '');

  const maxHp = startSubPhase === 3
    ? LEVEL5_FINALE_CFG.p5Sub3Reflects
    : (startSubPhase === 2 ? LEVEL5_FINALE_CFG.p5Sub2Reflects : LEVEL5_FINALE_CFG.p5Sub1Reflects);
  createL5BossBar(scene, f, 'SORCIÈRE', maxHp, f.witchSpr, 16);

  if (startSubPhase === 1) {
    showL5Phase5Banner(scene, f, "Attaque spéciale de Timio débloquée !\nTouche Rond (O) pour lancer le bouclier", 5500, 0xffd166);
  }
 }

function triggerL5Phase5Shield(scene) {
  const f = scene && scene.levelState && scene.levelState.finale;
  if (!f || f.step !== 'p5' || scene.dialogueActive) return;

  const now = scene.time.now;
  if (now - (f.dialogueEndedAt || -99999) < 180) return;
  if (now < f.shieldCooldownUntil) return;

  f.shieldUntil = now + LEVEL5_FINALE_CFG.p5ShieldActiveMs;
  f.shieldCooldownUntil = now + LEVEL5_FINALE_CFG.p5ShieldCooldownMs;
  playSoftL5EyesOpen(scene, 0.9, false);
}

function spawnL5Spell(scene, f, x, y, vx, vy, forced = false, sizeOverride = null, kind = 'green') {
  const isViolet = kind === 'violet';
  const spellKey = isViolet
    ? ensureL5VioletSpellTexture(scene)
    : pickL5Texture(scene, LEVEL5_FINALE_TEXTURE_KEYS.spellGreen, 'l5_fb_spell_green');

  const spr = scene.add.sprite(x, y, spellKey, 0)
    .setScrollFactor(0)
    .setDepth(isViolet ? 26 : 25);

  if (typeof fitSpriteHeight === 'function') {
    fitSpriteHeight(spr, sizeOverride || (isViolet ? 46 : (forced ? 34 : 26)));
  }
  if (!isViolet && forced) {
    spr.setTint(0xb7e4c7);
  }
  f.projectiles.push({
    spr,
    vx,
    vy,
    fromWitch: true,
    reflected: false,
    forced,
    kind
  });
}

function triggerL5WitchToCatVictory(scene, f) {
  const s = LEVEL5_FINALE_CFG.p5CharScale || 1;
  f.step = 'done';
  clearL5FinaleProjectiles(f);
  if (f.shieldGfx) f.shieldGfx.setVisible(false);
  if (f.shieldBarGfx) f.shieldBarGfx.clear();
  if (f.p5StrikeGfx) f.p5StrikeGfx.clear();
  f.p5Strikes = [];
  
  clearL5P5SkyHearts(scene, f);
  const wx = f.witchSpr ? f.witchSpr.x : scene.scale.width * 0.78;
  const wy = f.witchSpr ? f.witchSpr.y : f.p5FloorY - 24;

  // Boum magique + transformation en petit chat tout mignon
  if (scene.cameras && scene.cameras.main) {
    scene.cameras.main.flash(420, 255, 240, 200, false, null, 0.65);
    scene.cameras.main.shake(220, 0.008);
  }
  const puff = scene.add
    .circle(wx, wy - Math.round(36 * s), Math.round(22 * s), 0xffe66d, 0.9)
    .setScrollFactor(0)
    .setDepth(27);
  f.tempFx.push(puff);
  scene.tweens.add({
    targets: puff,
    scale: 4.2,
    alpha: 0,
    duration: 520,
    onComplete: () => puff.destroy()
  });

  const catKey = pickL5Texture(scene, LEVEL5_FINALE_TEXTURE_KEYS.witchCat, 'l5_fb_witch_cat');
  if (f.witchSpr) {
    f.witchSpr.setTexture(catKey, 0);
    f.witchSpr.setOrigin(0.5, 1);
    f.witchSpr.setPosition(wx, f.p5FloorY);
    f.witchSpr.clearTint();
    if (typeof fitSpriteHeight === 'function') fitSpriteHeight(f.witchSpr, 98);

    scene.time.delayedCall(320, () => {
      if (f.witchSpr && f.witchSpr.active) safeSetL5Frame(f.witchSpr, 1);
    });
    scene.time.delayedCall(720, () => {
      if (f.witchSpr && f.witchSpr.active) safeSetL5Frame(f.witchSpr, 2);
    });
    scene.time.delayedCall(1200, () => {
      if (f.witchSpr && f.witchSpr.active) safeSetL5Frame(f.witchSpr, 3);
    });
  }

  const meowTxt = makeSharpText(scene, wx, f.p5FloorY - Math.round(76 * s), '« Miaou ! »', {
    fontSize: '16px',
    fontStyle: 'bold',
    color: '#ffe66d',
    stroke: '#0b0719',
    strokeThickness: 4
  }).setOrigin(0.5).setScrollFactor(0).setDepth(28);
  f.tempFx.push(meowTxt);

  destroyL5BossBar(f);
  updateL5FinaleHud(scene, f, 'VICTOIRE !');
  if (scene.objectiveText) {
    scene.objectiveText.setText("La sorcière est transformée en petit chat ! Niveau 5 terminé !");
  }

    const winLines = [
    {
      speaker: 'SORCIÈRE (CHAT)',
      portraitKey: 'morla_portrait',
      noPortrait: false,
      color: '#ffd166',
      text: "Miaou... ?! Meow ! (Impossible ! Mon propre sortilège m'a changée en chaton !)"
    },
    {
      speaker: 'TIMIO',
      portraitFrame: 0,
      noPortrait: false,
      color: '#72efdd',
      text: "Ha ! Pas si menaçante en boule de poils ! On tient le premier fragment du Codex, en route vers la cité !"
    }
  ];

  const finishLevel = () => {
    stopL5Phase5Music(scene);
    if (typeof sfx !== 'undefined' && typeof sfx.stopBGM === 'function') sfx.stopBGM();
    if (typeof sfx !== 'undefined' && typeof sfx.victory === 'function') sfx.victory();

    scene.time.delayedCall(550, () => {
      if (scene.sys && scene.sys.isActive() && isLevel5Active(scene) && !scene.isLeavingScene) {
        scene.scene.start('VictoryScene', { levelId: 'level5' });
      }
    });
  };

  scene.time.delayedCall(2500, () => {
    if (typeof scene.startDialogue === 'function') {
      scene.startDialogue(winLines, finishLevel);
    } else {
      finishLevel();
    }
  });
}

function buildL5LightningPath(x0, y0, x1, y1, depth, spread) {
  let pts = [{ x: x0, y: y0 }, { x: x1, y: y1 }];
  let disp = spread;
  for (let d = 0; d < depth; d++) {
    const next = [pts[0]];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len;
      const ny = dx / len;
      const jitter = (Math.random() - 0.5) * 2 * disp;
      next.push({
        x: (a.x + b.x) * 0.5 + nx * jitter,
        y: (a.y + b.y) * 0.5 + ny * jitter
      });
      next.push(b);
    }
    pts = next;
    disp *= 0.55;
  }
  return pts;
}

function drawL5LightningBolt(g, pts, alpha, widthScale = 1, taperTip = false) {
  if (!pts || pts.length < 2 || alpha <= 0.02) return;

  const strokeAll = (lw, col, a) => {
    g.lineStyle(lw, col, a);
    g.beginPath();
    g.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) g.lineTo(pts[i].x, pts[i].y);
    g.strokePath();
  };

  // 1) Halo bleu électrique (reste net même sur les nuages clairs)
  strokeAll(4.2 * widthScale, 0x0077ff, 0.24 * alpha);
  // 2) Aura cyan vive
  strokeAll(2.0 * widthScale, 0x38d9ff, 0.56 * alpha);

  // 3) Cœur blanc glacé effilé (plus fin aux pointes)
  const segCount = pts.length - 1;
  for (let i = 0; i < segCount; i++) {
    const t = (i + 0.5) / segCount;
    const taper = taperTip
      ? Math.max(0.28, 1 - t * 0.72)
      : (0.42 + 0.58 * Math.sin(t * Math.PI));
    g.lineStyle(Math.max(0.55, 1.15 * widthScale * taper), 0xf4ffff, 0.96 * alpha);
    g.beginPath();
    g.moveTo(pts[i].x, pts[i].y);
    g.lineTo(pts[i + 1].x, pts[i + 1].y);
    g.strokePath();
  }
}

function updateL5LightningAura(scene, f, time, targetSpr, radiusX = 34, radiusY = 24) {
  if (!scene || !f) return;
  if (!f.lightningGfx) {
    f.lightningGfx = scene.add.graphics().setScrollFactor(0).setDepth(26);
  }
  const g = f.lightningGfx;
  g.clear();
  if (!targetSpr || !targetSpr.active || !targetSpr.visible) return;

  if (
    !Array.isArray(f._lightningBolts) ||
    !Array.isArray(f._lightningSparks) ||
    f._lightningStep !== f.step ||
    !f._lightningLastTime ||
    time < f._lightningLastTime ||
    time - f._lightningLastTime > 400
  ) {
    f._lightningBolts = [];
    f._lightningSparks = [];
    f._lightningNextSpawn = time;
    f._lightningSparkNext = time;
    f._lightningStep = f.step;
    f._lightningLastTime = time;
  }

  const dtSec = Math.min(0.05, Math.max(0, (time - f._lightningLastTime) / 1000));
  f._lightningLastTime = time;

  const isVertical = f.step === 'p4';
  const cx = targetSpr.x;
  const cy = targetSpr.y - (targetSpr.originY === 1 ? (targetSpr.displayHeight || 80) * 0.48 : 0) + (isVertical ? 0 : 8);
  const rx = Math.max(radiusX, (targetSpr.displayWidth || 96) * 0.42);
  const ry = Math.max(radiusY, (targetSpr.displayHeight || 80) * 0.28);

  const windX = isVertical ? 0 : 120;
  const windY = isVertical ? -155 : 0;

  if (time >= f._lightningNextSpawn && f._lightningBolts.length < 5) {
    const a1 = Math.random() * Math.PI * 2;
    const span = (Math.random() < 0.5 ? 1 : -1) * (0.75 + Math.random() * 1.15);
    const a2 = a1 + span;
    const rScale1 = 0.52 + Math.random() * 0.48;
    const rScale2 = 0.52 + Math.random() * 0.48;

    const x0 = Math.cos(a1) * rx * rScale1;
    const y0 = Math.sin(a1) * ry * rScale1;
    const x1 = Math.cos(a2) * rx * rScale2;
    const y1 = Math.sin(a2) * ry * rScale2;
    const segLen = Math.hypot(x1 - x0, y1 - y0);

    const pts = buildL5LightningPath(x0, y0, x1, y1, 3, Math.max(4, segLen * 0.22));
    const branches = [];

    if (Math.random() < 0.65 && pts.length > 4) {
      const idx = 2 + Math.floor(Math.random() * (pts.length - 4));
      const root = pts[idx];
      const baseAng = Math.atan2(y1 - y0, x1 - x0) + (Math.random() < 0.5 ? 0.72 : -0.72);
      const bLen = segLen * (0.32 + Math.random() * 0.25);
      branches.push(
        buildL5LightningPath(
          root.x,
          root.y,
          root.x + Math.cos(baseAng) * bLen,
          root.y + Math.sin(baseAng) * bLen,
          2,
          Math.max(2.5, bLen * 0.26)
        )
      );
    }

    f._lightningBolts.push({
      born: time,
      life: 90 + Math.random() * 95,
      ox: 0,
      oy: 0,
      pts,
      branches,
      width: 0.78 + Math.random() * 0.34,
      anchorIdx: Math.floor(pts.length * 0.5)
    });

    f._lightningNextSpawn = time + 48 + Math.random() * 75;
  }

  if (time >= f._lightningSparkNext && f._lightningSparks.length < 10) {
    const ang = Math.random() * Math.PI * 2;
    f._lightningSparks.push({
      born: time,
      life: 160 + Math.random() * 140,
      x: cx + Math.cos(ang) * rx * (0.4 + Math.random() * 0.55),
      y: cy + Math.sin(ang) * ry * (0.4 + Math.random() * 0.55),
      vx: windX * (0.65 + Math.random() * 0.6) + (Math.random() - 0.5) * 45,
      vy: windY * (0.65 + Math.random() * 0.6) + (Math.random() - 0.5) * 45
    });
    f._lightningSparkNext = time + 45 + Math.random() * 55;
  }

  for (let i = f._lightningBolts.length - 1; i >= 0; i--) {
    const b = f._lightningBolts[i];
    const age = time - b.born;
    if (age >= b.life) {
      f._lightningBolts.splice(i, 1);
      continue;
    }

    b.ox += windX * 0.1 * dtSec;
    b.oy += windY * 0.1 * dtSec;

    const p = age / b.life;
    const fade = p < 0.2 ? 1 : Math.pow(1 - (p - 0.2) / 0.8, 1.3);
    const flicker = 0.72 + 0.28 * Math.sin(time * 0.09 + i * 3.1);
    const alpha = fade * flicker;

    if (p < 0.28) {
      const mid = b.pts[b.anchorIdx] || b.pts[0];
      g.fillStyle(0x72efdd, (1 - p / 0.28) * 0.24);
      g.fillCircle(cx + mid.x + b.ox, cy + mid.y + b.oy, 9);
    }

    const offsetPts = b.pts.map((pt) => ({ x: cx + pt.x + b.ox, y: cy + pt.y + b.oy }));
    drawL5LightningBolt(g, offsetPts, alpha, b.width, false);

    b.branches.forEach((br) => {
      const brPts = br.map((pt) => ({ x: cx + pt.x + b.ox, y: cy + pt.y + b.oy }));
      drawL5LightningBolt(g, brPts, alpha * 0.88, b.width * 0.62, true);
    });
  }

  for (let i = f._lightningSparks.length - 1; i >= 0; i--) {
    const sp = f._lightningSparks[i];
    const age = time - sp.born;
    if (age >= sp.life) {
      f._lightningSparks.splice(i, 1);
      continue;
    }
    sp.x += sp.vx * dtSec;
    sp.y += sp.vy * dtSec;
    const a = 1 - age / sp.life;
    const tailX = sp.x - sp.vx * 0.025;
    const tailY = sp.y - sp.vy * 0.025;

    g.lineStyle(2.2, 0x0077ff, 0.28 * a);
    g.beginPath();
    g.moveTo(tailX, tailY);
    g.lineTo(sp.x, sp.y);
    g.strokePath();

    g.lineStyle(1.0, 0xe8ffff, 0.92 * a);
    g.beginPath();
    g.moveTo(tailX, tailY);
    g.lineTo(sp.x, sp.y);
    g.strokePath();
  }
}

function showL5NoLivesCheckpointModal(scene, f, options = {}) {
  if (!scene || !f || f._noLivesModalOpen) return;
  f._noLivesModalOpen = true;
  clearL5FinaleProjectiles(f);
  if (f.lightningGfx) f.lightningGfx.clear();

  const subtitle = options.subtitle || 'Tu as perdu tes 3 cœurs pendant la chute.';
  const onResume = typeof options.onResume === 'function'
    ? options.onResume
    : () => enterLevel5Phase4Fall(scene, true);

  const rScale = typeof RENDER_SCALE === 'number' ? RENDER_SCALE : 1;
  const w = scene.scale.width / rScale;
  const h = scene.scale.height / rScale;

  const backdrop = scene.add.rectangle(w / 2, h / 2, w, h, 0x070412, 0.78)

    .setScrollFactor(0)
    .setDepth(60)
    .setInteractive();

  const panelW = 410;
  const panelH = 188;
  const panel = scene.add.graphics().setScrollFactor(0).setDepth(61);
  panel.fillStyle(0x191138, 0.96);
  panel.fillRoundedRect(w / 2 - panelW / 2, h / 2 - panelH / 2, panelW, panelH, 13);
  panel.lineStyle(2, 0xffbe0b, 0.92);
  panel.strokeRoundedRect(w / 2 - panelW / 2, h / 2 - panelH / 2, panelW, panelH, 13);

  const title = makeSharpText(scene, w / 2, h / 2 - 54, 'PLUS DE VIE', {
    fontSize: '21px',
    fontStyle: 'bold',
    color: '#ffe66d',
    stroke: '#0b0719',
    strokeThickness: 4
  }).setOrigin(0.5).setScrollFactor(0).setDepth(62);

  const sub = makeSharpText(scene, w / 2, h / 2 - 16, subtitle, {
    fontSize: '13px',
    color: '#e2e8f0',
    stroke: '#0b0719',
    strokeThickness: 3
  }).setOrigin(0.5).setScrollFactor(0).setDepth(62);

  const btnW = 264;
  const btnH = 42;
  const btnY = h / 2 + 42;
  const btnBg = scene.add.graphics().setScrollFactor(0).setDepth(62);
  btnBg.fillStyle(0x0b0719, 0.92);
  btnBg.fillRoundedRect(w / 2 - btnW / 2, btnY - btnH / 2, btnW, btnH, 10);
  btnBg.lineStyle(2, 0x72efdd, 0.95);
  btnBg.strokeRoundedRect(w / 2 - btnW / 2, btnY - btnH / 2, btnW, btnH, 10);

  const btnLabel = makeSharpText(scene, w / 2, btnY, '↺ Reprendre au checkpoint', {
    fontSize: '14px',
    fontStyle: 'bold',
    color: '#72efdd',
    stroke: '#0b0719',
    strokeThickness: 3
  }).setOrigin(0.5).setScrollFactor(0).setDepth(63);

  const hitZone = scene.add.rectangle(w / 2, btnY, btnW, btnH, 0xffffff, 0)
    .setScrollFactor(0)
    .setDepth(64)
    .setInteractive({ useHandCursor: true });

  let pollTimer = null;
  const closeAndResume = () => {
    if (!f._noLivesModalOpen) return;
    f._noLivesModalOpen = false;
    window.removeEventListener('keydown', onKey, true);
    if (pollTimer && pollTimer.remove) pollTimer.remove(false);
    [backdrop, panel, title, sub, btnBg, btnLabel, hitZone].forEach((o) => {
      try { if (o && o.destroy) o.destroy(); } catch (e) {}
    });
    if (!isLevel5Active(scene)) return;
    onResume();
  };

  const onKey = (e) => {
    if (e.repeat) return;
    if (e.code === 'Space' || e.code === 'Enter' || e.code === 'KeyX') {
      e.preventDefault();
      e.stopPropagation();
      closeAndResume();
    }
  };

  hitZone.on('pointerdown', closeAndResume);
  window.addEventListener('keydown', onKey, true);

  const openedAt = performance.now();
  pollTimer = scene.time.addEvent({
    delay: 40,
    loop: true,
    callback: () => {
      if (!f._noLivesModalOpen) return;
      if (performance.now() - openedAt < 260) return;
      const pads = navigator.getGamepads ? navigator.getGamepads() : [];
      for (let i = 0; i < pads.length; i++) {
        const pad = pads[i];
        if (pad && pad.connected && pad.buttons && (
          (pad.buttons[0] && pad.buttons[0].pressed) ||
          (pad.buttons[2] && pad.buttons[2].pressed)
        )) {
          closeAndResume();
          return;
        }
      }
    }
  });
}


function updateLevel5Finale(scene, time, delta, isDialogue) {
  const f = scene.levelState && scene.levelState.finale;
  if (!f || !f.active) return;

  const dialogueNow = !!(isDialogue || scene.dialogueActive);
  if (f.wasDialogue && !dialogueNow) {
    f.dialogueEndedAt = time;
  }
    f.wasDialogue = dialogueNow;
    if (dialogueNow) {
    if (f.step === 'p5') {
      f._prevPadJump = getL5PadJumpPressed() || !!(typeof controls !== 'undefined' && controls && controls.jump);
    }
    return;
  }
  if (scene.isGameOver || f._noLivesModalOpen) return;


  const dt = Math.min(0.05, (delta || 16) / 1000);
  const rScale = typeof RENDER_SCALE === 'number' ? RENDER_SCALE : 1;
  const w = scene.scale.width / rScale;
  const h = scene.scale.height / rScale;
  const input = readL5FinaleInput(scene, f);

  if (f.step === 'p4_gargoyles') {
    const gFrame = Math.floor(time / 110) % 4;
    (f.gargoyles || []).forEach((g) => { if (g && g.active) safeSetL5Frame(g, gFrame); });
    return;
  }

  // ---------------- PHASE 3 : FUITE HORIZONTALE ----------------
  if (f.step === 'p3') {
    f.timer += dt;
    const scrollPxPerSec = Math.min(
      1250,
      LEVEL5_FINALE_CFG.p3BaseScroll + f.timer * LEVEL5_FINALE_CFG.p3ScrollRamp
    );
        if (f.bgTile) {
      f.bgTile.tilePositionX -= (scrollPxPerSec * dt) / (f.bgScale || 1);
    }

    // Joueur verrouillé à ~25% X : Haut / Bas uniquement
    f.playerX = Math.round(w * LEVEL5_FINALE_CFG.p3PlayerXRatio);
    f.playerY = Phaser.Math.Clamp(f.playerY + input.vy * 305 * dt, 78, h - 66);

    if (f.playerSpr) {
      const bob = Math.sin(time * 0.015) * 4;
      f.playerSpr.setPosition(f.playerX, f.playerY + bob);
      f.playerSpr.setAngle(input.vy * 10);
      safeSetL5Frame(f.playerSpr, Math.floor(time / 115) % 4);
      updateL5LightningAura(scene, f, time, f.playerSpr, 38, 22);
    }

    // La sorcière suit doucement la hauteur du joueur pour tenter de le toucher
    if (f.witchSpr) {
      const targetWitchY = Phaser.Math.Clamp(f.playerY + Math.sin(time * 0.0022) * 28, 86, h - 76);
      const nextWitchY = Phaser.Math.Linear(f.witchSpr.y, targetWitchY, Math.min(1, dt * 2.4));
      f.witchSpr.setPosition(w * 0.84, nextWitchY);
      safeSetL5Frame(f.witchSpr, Math.floor(time / 140) % 4);
    }

    // Au bout de 45s sans 3 touches, déclencher un tir guidé garanti pour passer en Phase 4
    if (f.timer >= LEVEL5_FINALE_CFG.p3ForceHitSec && !f.p3ForceNextHit) {
      f.p3ForceNextHit = true;
    }

    if (f.p3ForceNextHit && !f.p3ForcedShotSpawned) {
      f.p3ForcedShotSpawned = true;
      const wy = f.witchSpr ? f.witchSpr.y : f.playerY;
      spawnL5Spell(scene, f, w * 0.8, wy, -520, 0, true);
    } else {
      f.p3ShotTimer -= dt;
      if (f.p3ShotTimer <= 0) {
        f.p3ShotTimer = Math.max(0.42, 1.15 - f.timer * 0.015);
        const wy = f.witchSpr ? f.witchSpr.y : h * 0.5;
        const speed = -(340 + f.timer * 7.5);
        spawnL5Spell(scene, f, w * 0.8, wy, speed, 0, false);

        if (f.timer > 16 && Math.random() < 0.36) {
          const drift = f.playerY > wy ? 72 : -72;
          spawnL5Spell(scene, f, w * 0.8, wy, speed * 0.92, drift, false);
        }
      }
    }

    for (let i = f.projectiles.length - 1; i >= 0; i--) {
      const p = f.projectiles[i];
      if (!p || !p.spr || !p.spr.active) {
        f.projectiles.splice(i, 1);
        continue;
      }

      if (p.forced) {
        const dy = f.playerY - p.spr.y;
        p.vy = Phaser.Math.Clamp(dy * 7.5, -460, 460);
      }

      p.spr.x += p.vx * dt;
      p.spr.y += p.vy * dt;
      p.spr.angle += 240 * dt;

      const hitDist = Math.hypot(p.spr.x - f.playerX, p.spr.y - f.playerY);
      const canHit = p.forced || time > f.p3HitCooldown;

      if (hitDist < (p.forced ? 42 : 34) && canHit) {
        p.spr.destroy();
        f.projectiles.splice(i, 1);
        f.p3HitCooldown = time + 920;
        f.p3Hits = p.forced ? LEVEL5_FINALE_CFG.p3MaxHits : f.p3Hits + 1;

        if (typeof sfx !== 'undefined' && typeof sfx.hurt === 'function') sfx.hurt();
        if (scene.cameras && scene.cameras.main) {
          scene.cameras.main.shake(180, 0.01);
          scene.cameras.main.flash(140, 112, 224, 0, false, null, 0.25);
        }
        if (f.playerSpr) {
          f.playerSpr.setTint(0x80ed99);
          scene.time.delayedCall(200, () => {
            if (f.playerSpr && f.playerSpr.active) f.playerSpr.clearTint();
          });
        }

                if (typeof scene.lives === 'number') {
          scene.lives = Math.max(0, scene.lives - (p.forced ? scene.lives : 1));
          if (typeof scene.updateHeartsUI === 'function') {
            scene.updateHeartsUI(scene.lives);
          }
        }

        if (f.p3Hits >= LEVEL5_FINALE_CFG.p3MaxHits || (typeof scene.lives === 'number' && scene.lives <= 0)) {
          triggerLevel5Phase4Intro(scene);
          return;
        }
      } else if (p.spr.x < -50 || p.spr.y < -60 || p.spr.y > h + 60) {
        if (p.forced) f.p3ForcedShotSpawned = false;
        p.spr.destroy();
        f.projectiles.splice(i, 1);
      }
    }

    return;
  }

  // ---------------- PHASE 4 : CHUTE LIBRE VERTICALE ----------------
  if (f.step === 'p4') {
    f.timer += dt;
    if (f.bgTile) {
      f.bgTile.tilePositionY += (LEVEL5_FINALE_CFG.p4Scroll * dt) / (f.bgScale || 1);
    }

    // Galathéa tout en haut : esquive Gauche / Droite uniquement
    f.playerX = Phaser.Math.Clamp(f.playerX + input.vx * 320 * dt, 70, w - 70);
    f.playerY = Math.round(h * 0.16);

    if (f.playerSpr) {
      f.playerSpr.setPosition(f.playerX, f.playerY);
      f.playerSpr.setAngle(input.vx * 14);
      safeSetL5Frame(f.playerSpr, Math.floor(time / 115) % 4);
      updateL5LightningAura(scene, f, time, f.playerSpr, 30, 26);
    }

      // Célès seule à gauche/plus haut, figée à la frame 0 + léger balancement gauche-droite
    if (f.celesFallSpr) {
      f.celesFallSpr.x = Math.round(w * 0.22 + Math.sin(time * 0.0024) * 10);
      f.celesFallSpr.y = Math.round(h * 0.36 + Math.sin(time * 0.0055) * 3);
      f.celesFallSpr.setAngle(Math.sin(time * 0.003) * 3);
      safeSetL5Frame(f.celesFallSpr, 0);
    }

    // Timio au centre-droit, frames accélérées (panique)
    if (f.timioFallSpr) {
      f.timioFallSpr.x = Math.round(w * 0.54 + Math.sin(time * 0.0028) * 34);
      f.timioFallSpr.y = Math.round(h * 0.45 + Math.sin(time * 0.014) * 9);
      f.timioFallSpr.setAngle(Math.sin(time * 0.028) * 18);
      safeSetL5Frame(f.timioFallSpr, Math.floor(time / 65) % 4);
    }

    // Sorcière immobile horizontalement tout en bas
    if (f.witchSpr) {
      f.witchSpr.setPosition(Math.round(w * 0.5), Math.round(h * 0.85 + Math.cos(time * 0.013) * 3));
      f.witchSpr.setAngle(0);
      const witchFrames = f.witchSpr.texture.has(3) ? 4 : 2;
      safeSetL5Frame(f.witchSpr, Math.floor(time / 140) % witchFrames);
    }

    // Cœur de vie unique vers le milieu de la chute (entre 11s et 15s)
if (!f.p4HeartSpawned && f.timer >= 11) {
  f.p4HeartSpawned = true;
  const heartKey = hasValidL5Texture(scene, 'heart_full') ? 'heart_full' : 'sparkle';
  const hx = Phaser.Math.Between(110, w - 110);
  f.p4HeartSpr = scene.add.image(hx, h + 30, heartKey)
    .setScrollFactor(0)
    .setDepth(25)
    .setScale(heartKey === 'heart_full' ? 0.5 : 2.2);
}
if (f.p4HeartSpr && f.p4HeartSpr.active && !f.p4HeartCollected) {
  f.p4HeartSpr.y -= 175 * dt;
  f.p4HeartSpr.x += Math.sin(time * 0.008) * 35 * dt;

  if (Math.hypot(f.p4HeartSpr.x - f.playerX, f.p4HeartSpr.y - f.playerY) < 42) {
    f.p4HeartCollected = true;
    if (typeof scene.lives === 'number' && scene.lives < scene.maxLives) {
      scene.lives = Math.min(scene.maxLives, scene.lives + 1);
      if (typeof scene.updateHeartsUI === 'function') {
        scene.updateHeartsUI(scene.lives - 1);
      }
    }
if (typeof sfx !== 'undefined' && typeof sfx.heart === 'function') sfx.heart();
    f.p4HeartSpr.destroy();
    f.p4HeartSpr = null;
  } else if (f.p4HeartSpr.y < -40) {
    f.p4HeartSpr.destroy();
    f.p4HeartSpr = null;
  }
}


     // Tirs de la sorcière : vitesse conservée, mais moins de rafales et de triples
  f.p4ShotTimer -= dt;
  if (f.p4ShotTimer <= 0) {
    f.p4ShotCount += 1;

    if (!f._p4BurstLeft) {
      f._p4IsFastBurst = Math.random() < 0.28;
      f._p4BurstLeft = f._p4IsFastBurst ? 2 : 1;
    }

    f._p4BurstLeft -= 1;
    if (f._p4BurstLeft > 0) {
      f.p4ShotTimer = Phaser.Math.FloatBetween(0.38, 0.56);
    } else {
      f.p4ShotTimer = Phaser.Math.FloatBetween(1.05, 1.75);
    }

    const sx = f.witchSpr ? f.witchSpr.x : w * 0.5;
    const sy = h * 0.78;
    const isSniper = Math.random() < 0.28;
    const targetX = isSniper
      ? f.playerX
      : Phaser.Math.Clamp(f.playerX + Phaser.Math.Between(-45, 45), 40, w - 40);
    const dx = targetX - sx;
    const dy = f.playerY - sy;
    const baseAngle = Math.atan2(dy, dx);
    const speed = (360 + f.timer * 5.2 + Phaser.Math.Between(0, 65)) * (isSniper ? 1.15 : 1);

    const roll = Math.random();
    const ballCount = roll < 0.62 ? 1 : (roll < 0.89 ? 2 : 3);
    const offsets = ballCount === 1
      ? [0]
      : (ballCount === 2 ? [-0.15, 0.15] : [-0.23, 0, 0.23]);

    offsets.forEach((off) => {
      const ang = baseAngle + off;
      spawnL5Spell(scene, f, sx, sy, Math.cos(ang) * speed, Math.sin(ang) * speed, false);
    });
  }

    for (let i = f.projectiles.length - 1; i >= 0; i--) {
      const p = f.projectiles[i];
      if (!p || !p.spr || !p.spr.active) {
        f.projectiles.splice(i, 1);
        continue;
      }

      p.spr.x += p.vx * dt;
      p.spr.y += p.vy * dt;
      p.spr.angle -= 220 * dt;

      if (Math.hypot(p.spr.x - f.playerX, p.spr.y - f.playerY) < 36 && time > f.p4HitCooldown) {
        p.spr.destroy();
        f.projectiles.splice(i, 1);
        f.p4HitCooldown = time + 850;
        if (typeof sfx !== 'undefined' && typeof sfx.hurt === 'function') sfx.hurt();
        if (scene.cameras && scene.cameras.main) {
          scene.cameras.main.flash(160, 255, 42, 85, false, null, 0.35);
          scene.cameras.main.shake(160, 0.01);
        }
        if (f.playerSpr) {
          f.playerSpr.setTint(0xff595e);
          scene.time.delayedCall(200, () => {
            if (f.playerSpr && f.playerSpr.active) f.playerSpr.clearTint();
          });
        }
               if (typeof scene.lives === 'number') {
          scene.lives = Math.max(0, scene.lives - 1);
          if (typeof scene.updateHeartsUI === 'function') {
            scene.updateHeartsUI(scene.lives);
          }
          if (scene.lives <= 0) {
           showL5NoLivesCheckpointModal(scene, f, {
             subtitle: 'Tu as perdu tes 3 cœurs pendant la chute.',
             onResume: () => enterLevel5Phase4Fall(scene, true)
           });
           return;
         }

        }
      } else if (p.spr.y < -50 || p.spr.x < -50 || p.spr.x > w + 50) {
        p.spr.destroy();
        f.projectiles.splice(i, 1);
      }
    }

    const leftSec = Math.max(0, Math.ceil(LEVEL5_FINALE_CFG.p4DurationSec - f.timer));
    updateL5FinaleHud(scene, f, `CHUTE · ${leftSec}s`);

    if (f.timer >= LEVEL5_FINALE_CFG.p4DurationSec) {
      triggerLevel5GargoylesAndPhase5(scene);
    }
    return;
  }
  if (f.lightningGfx) f.lightningGfx.clear();

    // ---------------- PHASE 5 : DUEL FINAL EN 3 MINI-PHASES ----------------
  if (f.step === 'p5') {
    const s = LEVEL5_FINALE_CFG.p5CharScale || 1;
    if (input.shieldPressed && !f.p5SubTransition) {
      triggerL5Phase5Shield(scene);
    }

    // Déplacement libre sur toute la largeur de l'arène + saut
    f.playerX = Phaser.Math.Clamp(f.playerX + input.vx * 290 * dt, 64, w - 64);
    if (input.jumpPressed && f.p5OnGround) {
      f.p5Vy = -560;
      f.p5OnGround = false;
      if (typeof sfx !== 'undefined' && typeof sfx.jump === 'function') sfx.jump();
    }

    f.p5Vy += 1180 * dt;
    f.playerY += f.p5Vy * dt;
    if (f.playerY >= f.p5FloorY) {
      f.playerY = f.p5FloorY;
      f.p5Vy = 0;
      f.p5OnGround = true;
    }

    const shieldOn = time < f.shieldUntil;
    const hasShieldSheet = hasValidL5Texture(scene, LEVEL5_FINALE_TEXTURE_KEYS.timioShield);

    // Orientation de Timio (suit le mouvement, ou se tourne face à la sorcière au bouclier / à l'arrêt)
    if (shieldOn && !f.p5Teleporting && f.witchSpr) {
      f.p5Facing = f.witchSpr.x >= f.playerX ? 1 : -1;
    } else if (Math.abs(input.vx) > 0.1) {
      f.p5Facing = input.vx > 0 ? 1 : -1;
    } else if (!f.p5Teleporting && f.witchSpr) {
      f.p5Facing = f.witchSpr.x >= f.playerX ? 1 : -1;
    }

    if (f.playerSpr) {
      f.playerSpr.setPosition(Math.round(f.playerX), Math.round(f.playerY));
      f.playerSpr.setFlipX(f.p5Facing < 0);
      const targetKey = (shieldOn && hasShieldSheet)
        ? LEVEL5_FINALE_TEXTURE_KEYS.timioShield
        : f.p5TimioBaseKey;

       if (f.playerSpr.texture.key !== targetKey) {
        if (f.playerSpr.anims && f.playerSpr.anims.isPlaying) f.playerSpr.anims.stop();
        f.playerSpr.setTexture(targetKey, 0);
        f.playerSpr.setOrigin(0.5, 1);
        const targetH = (targetKey === f.p5TimioBaseKey && f.p5TimioBaseH)
          ? f.p5TimioBaseH
          : Math.round(86 * s);
        if (typeof fitSpriteHeight === 'function') fitSpriteHeight(f.playerSpr, targetH);
      }

      if (shieldOn && hasShieldSheet) {
        const prog = Phaser.Math.Clamp(1 - (f.shieldUntil - time) / LEVEL5_FINALE_CFG.p5ShieldActiveMs, 0, 1);
        const sFrame = prog < 0.16 ? 0 : (prog < 0.32 ? 1 : (Math.floor(time / 90) % 2 === 0 ? 2 : 3));
        safeSetL5Frame(f.playerSpr, sFrame);
      } else if (!f.p5OnGround) {
        if (scene.anims.exists(`${targetKey}_jump`)) f.playerSpr.anims.play(`${targetKey}_jump`, true);
        else safeSetL5Frame(f.playerSpr, 2);
      } else if (Math.abs(input.vx) > 0.1) {
        if (scene.anims.exists(`${targetKey}_run`)) f.playerSpr.anims.play(`${targetKey}_run`, true);
        else safeSetL5Frame(f.playerSpr, Math.floor(time / 130) % 2 === 0 ? 1 : 2);
      } else {
        if (f.playerSpr.anims && f.playerSpr.anims.isPlaying) f.playerSpr.anims.stop();
        safeSetL5Frame(f.playerSpr, 0);
      }
    }

    // Mise à jour de la téléportation (Mini-phase 2)
    if (f.p5Teleporting) {
      if (f.p5StrikeGfx) {
        f.p5StrikeGfx.clear();
        const pulse = 0.3 + Math.abs(Math.sin(time * 0.02)) * 0.45;
        f.p5StrikeGfx.fillStyle(0xc77dff, pulse * 0.45);
        f.p5StrikeGfx.fillEllipse(f.p5TeleportTargetX, f.p5FloorY - 4, 78, 22);
        f.p5StrikeGfx.lineStyle(2.5, 0xe0aaff, pulse);
        f.p5StrikeGfx.strokeEllipse(f.p5TeleportTargetX, f.p5FloorY - 4, 78, 22);
      }
      if (time >= f.p5TeleportUntil) {
        f.p5Teleporting = false;
        if (f.p5StrikeGfx) f.p5StrikeGfx.clear();
        if (f.witchSpr) {
          f.witchSpr.setPosition(f.p5TeleportTargetX, f.p5FloorY);
          f.witchSpr.setVisible(true);
          spawnL5WitchSmoke(scene, f, f.p5TeleportTargetX, f.p5FloorY - Math.round(44 * s), 0xc77dff);
        }
        playGentleL5Whisper(scene, 0.9, false);
        f._p5BurstLeft = 0;
        f.p5ShotTimer = 0.95; // Laisse le temps au joueur de se retourner / bouger !
      }
    }

    const witchLookRight = !!(f.witchSpr && f.playerX > f.witchSpr.x);
    const witchDir = witchLookRight ? 1 : -1;

    if (f.witchSpr) {
      if (!f.p5Teleporting) {
        f.witchSpr.setFlipX(witchLookRight);
        if (f.p5SubPhase === 3 && f.p5Sub3Step === 'charge_violet') {
          f.witchSpr.y = f.p5FloorY - 14 - Math.sin(time * 0.022) * 5;
        } else {
          f.witchSpr.y = f.p5FloorY;
        }
        const wFrame = time < f.witchCastUntil
          ? (f.witchCastUntil - time > 160 ? 2 : 3)
          : (f.p5ShotTimer < 0.35 ? 1 : 0);
        safeSetL5Frame(f.witchSpr, wFrame);
      }
      positionL5BossBar(scene, f);
    }

    const shieldCenterX = f.playerX + f.p5Facing * Math.round(42 * s);
    const shieldCenterY = f.playerY - Math.round(40 * s);
    if (f.shieldGfx) {
      f.shieldGfx.setVisible(shieldOn && !hasShieldSheet);
      f.shieldGfx.clear();
    }
    if (f.shieldBarGfx) {
      f.shieldBarGfx.clear();
    }

    updateL5P5SkyHearts(scene, f, dt, time);

    // Attaques selon la mini-phase en cours (suspendues pendant la transition)
    if (!f.p5SubTransition) {
      if (f.p5SubPhase === 1 || f.p5SubPhase === 2) {
        if (!f.p5Teleporting) {
          const subMax = f.p5SubPhase === 1
            ? LEVEL5_FINALE_CFG.p5Sub1Reflects
            : LEVEL5_FINALE_CFG.p5Sub2Reflects;
          const prog = Phaser.Math.Clamp(f.p5Reflects / subMax, 0, 1);

          f.p5ShotTimer -= dt;
          if (f.p5ShotTimer <= 0) {
            f.p5ShotCount += 1;
            if (!f._p5BurstLeft) {
              const burstChance = f.p5SubPhase === 1 ? 0.25 + prog * 0.28 : 0.32 + prog * 0.35;
              f._p5BurstLeft = Math.random() < burstChance ? 2 : 1;
            }
            f._p5BurstLeft -= 1;

            if (f._p5BurstLeft > 0) {
              f.p5ShotTimer = Phaser.Math.FloatBetween(0.32, 0.48);
            } else {
              const minDelay = (f.p5SubPhase === 1 ? 1.05 : 0.92) - prog * 0.28;
              const maxDelay = (f.p5SubPhase === 1 ? 1.55 : 1.35) - prog * 0.35;
              f.p5ShotTimer = Phaser.Math.FloatBetween(minDelay, maxDelay);
            }

            const sx = f.witchSpr ? f.witchSpr.x + witchDir * Math.round(32 * s) : w * 0.74;
            const heightChoices = [
              f.p5FloorY - Math.round(30 * s),
              f.p5FloorY - Math.round(64 * s),
              f.p5FloorY - Math.round(108 * s)
            ];
            const sy = heightChoices[Phaser.Math.Between(0, heightChoices.length - 1)];
            const speed = witchDir * (450 + prog * 190 + (f.p5SubPhase === 2 ? 40 : 0) + Phaser.Math.Between(0, 75));
            const vy = Math.random() < (0.28 + prog * 0.22) ? Phaser.Math.Between(-50, 50) : 0;
            spawnL5Spell(scene, f, sx, sy, speed, vy, false, Math.round(26 * s), 'green');
            f.witchCastUntil = time + 220;
          }
        }
      } else if (f.p5SubPhase === 3) {
        if (f.p5StrikeGfx) f.p5StrikeGfx.clear();

        // Dessin et collision des éclairs au sol (imparables au bouclier !)
        for (let i = f.p5Strikes.length - 1; i >= 0; i--) {
          const stObj = f.p5Strikes[i];
          stObj.elapsed += dt * 1000;

          if (!stObj.struck) {
            const pr = Phaser.Math.Clamp(stObj.elapsed / stObj.warnMs, 0, 1);
            if (f.p5StrikeGfx) {
              const alpha = 0.22 + pr * 0.55;
              const col = pr > 0.7 ? 0xff2a55 : 0xffe66d;
              // Faisceau fin d'annonce depuis le ciel
              f.p5StrikeGfx.fillStyle(col, 0.08 + pr * 0.16);
              f.p5StrikeGfx.fillRect(stObj.x - stObj.halfW * (1 - pr * 0.45), 0, stObj.halfW * 2 * (1 - pr * 0.45), f.p5FloorY);
              // Zone de danger au sol
              f.p5StrikeGfx.fillStyle(col, alpha * 0.5);
              f.p5StrikeGfx.fillEllipse(stObj.x, f.p5FloorY - 4, stObj.halfW * 2, 22);
              f.p5StrikeGfx.lineStyle(2.5, col, Math.min(1, alpha + 0.25));
              f.p5StrikeGfx.strokeEllipse(stObj.x, f.p5FloorY - 4, stObj.halfW * 2, 22);
            }
            if (stObj.elapsed >= stObj.warnMs) {
              stObj.struck = true;
              playL5ThunderSound(scene);
              if (scene.cameras && scene.cameras.main) {
                scene.cameras.main.shake(190, 0.013);
                scene.cameras.main.flash(95, 235, 220, 255, false, null, 0.45);
              }
            }
          } else {
            const boltProg = (stObj.elapsed - stObj.warnMs) / stObj.strikeMs;
            const boltAlpha = Math.max(0, 1 - boltProg);
            if (f.p5StrikeGfx && boltAlpha > 0) {
              const pts = [];
              const segs = 7;
              for (let k = 0; k <= segs; k++) {
                const py = (f.p5FloorY * k) / segs;
                const jitter = (k === 0 || k === segs) ? 0 : Math.sin(time * 0.08 + k * 4.3 + stObj.x) * 18;
                pts.push({ x: stObj.x + jitter, y: py });
              }
              f.p5StrikeGfx.lineStyle(18, 0x9d4edd, boltAlpha * 0.55);
              f.p5StrikeGfx.beginPath();
              f.p5StrikeGfx.moveTo(pts[0].x, pts[0].y);
              for (let k = 1; k < pts.length; k++) f.p5StrikeGfx.lineTo(pts[k].x, pts[k].y);
              f.p5StrikeGfx.strokePath();

              f.p5StrikeGfx.lineStyle(6, 0xffffff, boltAlpha);
              f.p5StrikeGfx.beginPath();
              f.p5StrikeGfx.moveTo(pts[0].x, pts[0].y);
              for (let k = 1; k < pts.length; k++) f.p5StrikeGfx.lineTo(pts[k].x, pts[k].y);
              f.p5StrikeGfx.strokePath();

              f.p5StrikeGfx.fillStyle(0xe0fbfc, boltAlpha * 0.75);
              f.p5StrikeGfx.fillEllipse(stObj.x, f.p5FloorY - 4, stObj.halfW * 2.3, 24);
            }

            // Dégât même avec le bouclier levé !
            if (!stObj.didHit && stObj.elapsed - stObj.warnMs <= 165) {
              if (Math.abs(f.playerX - stObj.x) < stObj.halfW + Math.round(14 * s) && time > f.p5HitCooldown) {
                stObj.didHit = true;
                f.p5HitCooldown = time + 1100;
                if (typeof sfx !== 'undefined' && typeof sfx.hurt === 'function') sfx.hurt();
                if (scene.cameras && scene.cameras.main) {
                  scene.cameras.main.flash(180, 255, 42, 85, false, null, 0.4);
                  scene.cameras.main.shake(180, 0.011);
                }
                if (typeof scene.lives === 'number') {
                  scene.lives = Math.max(0, scene.lives - 1);
                  if (typeof scene.updateHeartsUI === 'function') scene.updateHeartsUI(scene.lives);
                  if (scene.lives <= 0) {
                    stopL5Phase5Music(scene);
                    showL5NoLivesCheckpointModal(scene, f, {
                      subtitle: 'Tu as perdu tes 3 cœurs pendant la phase finale.',
                      onResume: () => enterLevel5Phase5Duel(scene, f.p5SubPhase)
                    });
                    return;
                  }
                }
              }
            }

            if (stObj.elapsed >= stObj.warnMs + stObj.strikeMs) {
              f.p5Strikes.splice(i, 1);
            }
          }
        }

                // Cycle : 1 éclair -> sorts verts (5-6 / 6-8 / 8-10) -> 1 sort chargé violet
         if (f.p5Sub3Step === 'lightning') {
         const c = Math.min(2, f.p5Sub3Cycle);
         const warnMs = c === 0 ? 1020 : (c === 1 ? 940 : 880);
         f.p5Sub3BoltsLeft = c === 0 ? 3 : (c === 1 ? 4 : 5);
         spawnL5GroundLightning(scene, f, f.playerX, warnMs);
         if (c >= 2) {
           const sideOffset = (f.playerX < w * 0.5 ? 1 : -1) * Phaser.Math.Between(145, 225);
           spawnL5GroundLightning(scene, f, f.playerX + sideOffset, warnMs);
         }
         f.p5Sub3BoltsLeft -= 1;
         f.p5Sub3Timer = c === 0 ? 0.58 : (c === 1 ? 0.52 : 0.48);
         f.p5Sub3Step = 'lightning_wait';
       } else if (f.p5Sub3Step === 'lightning_wait') {
         f.p5Sub3Timer -= dt;
         if (f.p5Sub3Timer <= 0) {
           const c = Math.min(2, f.p5Sub3Cycle);
           if ((f.p5Sub3BoltsLeft || 0) > 0) {
             const warnMs = c === 0 ? 1020 : (c === 1 ? 940 : 880);
             spawnL5GroundLightning(scene, f, f.playerX, warnMs);
             if (c >= 1 && f.p5Sub3BoltsLeft === 2) {
               const sideOffset = (f.playerX < w * 0.5 ? 1 : -1) * Phaser.Math.Between(145, 225);
               spawnL5GroundLightning(scene, f, f.playerX + sideOffset, warnMs);
             }
             f.p5Sub3BoltsLeft -= 1;
             f.p5Sub3Timer = f.p5Sub3BoltsLeft > 0
               ? (c === 0 ? 0.58 : (c === 1 ? 0.52 : 0.48))
               : (warnMs / 1000 + 0.5);
           } else {
             f.p5Sub3GreenLeft = c === 0
               ? Phaser.Math.Between(5, 6)
               : (c === 1 ? Phaser.Math.Between(6, 8) : Phaser.Math.Between(8, 10));
             f.p5Sub3Step = 'green';
             f.p5Sub3Timer = 0.28;
           }
         }
        } else if (f.p5Sub3Step === 'green') {
          f.p5Sub3Timer -= dt;
          if (f.p5Sub3Timer <= 0 && f.p5Sub3GreenLeft > 0) {
            const c = Math.min(2, f.p5Sub3Cycle);
            const heightChoices = [
              f.p5FloorY - Math.round(30 * s),
              f.p5FloorY - Math.round(64 * s),
              f.p5FloorY - Math.round(108 * s)
            ];
            const sy = heightChoices[Phaser.Math.Between(0, heightChoices.length - 1)];
            const sx = f.witchSpr ? f.witchSpr.x + witchDir * Math.round(32 * s) : w * 0.74;
            const speed = witchDir * (490 + c * 55 + Phaser.Math.Between(0, 70));
            spawnL5Spell(scene, f, sx, sy, speed, 0, false, Math.round(26 * s), 'green');
            f.witchCastUntil = time + 180;
            f.p5Sub3GreenLeft -= 1;
            if (f.p5Sub3GreenLeft <= 0) {
              f.p5Sub3Step = 'green_wait';
              f.p5Sub3Timer = 0.9;
            } else {
              f.p5Sub3Timer = Phaser.Math.FloatBetween(0.46, Math.max(0.56, 0.74 - c * 0.06));
            }
          }
        } else if (f.p5Sub3Step === 'green_wait') {
          f.p5Sub3Timer -= dt;
          if (f.p5Sub3Timer <= 0) {
            f.p5Sub3Step = 'charge_violet';
            f.p5Sub3Timer = 1.3;
            playGentleL5Whisper(scene, 1.0, true);
          }
        } else if (f.p5Sub3Step === 'charge_violet') {
          f.p5Sub3Timer -= dt;
          const chargeProg = Phaser.Math.Clamp(1 - f.p5Sub3Timer / 1.3, 0, 1);
          if (f.witchSpr) {
            f.witchSpr.setTint(chargeProg > 0.5 ? 0xe0aaff : 0xc77dff);
            if (f.p5StrikeGfx) {
              const orbX = f.witchSpr.x + witchDir * Math.round(32 * s);
              const orbY = f.witchSpr.y - Math.round(48 * s);
              f.p5StrikeGfx.fillStyle(0xc77dff, 0.4 + chargeProg * 0.4);
              f.p5StrikeGfx.fillCircle(orbX, orbY, 12 + chargeProg * 28);
              f.p5StrikeGfx.lineStyle(3, 0xffffff, 0.75);
              f.p5StrikeGfx.strokeCircle(orbX, orbY, 10 + chargeProg * 24);
            }
          }
          if (f.p5Sub3Timer <= 0) {
            if (f.witchSpr) f.witchSpr.clearTint();
            const c = Math.min(2, f.p5Sub3Cycle);
            const sx = f.witchSpr ? f.witchSpr.x + witchDir * Math.round(32 * s) : w * 0.74;
            const sy = f.p5FloorY - Math.round(48 * s);
            // 1.5x plus rapide que la moyenne des sorts verts (remplace 1.5 par 2 si tu veux 2x)
            const vSpeed = witchDir * Math.round((525 + c * 55) * 1.5);
            spawnL5Spell(scene, f, sx, sy, vSpeed, 0, false, Math.round(46 * s), 'violet');
            f.witchCastUntil = time + 260;
            f.p5Sub3Step = 'wait_violet';
          }
        } else if (f.p5Sub3Step === 'pause') {
          f.p5Sub3Timer -= dt;
          if (f.p5Sub3Timer <= 0) {
            f.p5Sub3Step = 'lightning';
          }
         }
        }
       }
    
    const reflectTex = pickL5Texture(scene, LEVEL5_FINALE_TEXTURE_KEYS.spellReflected, 'l5_fb_spell_reflect');

    for (let i = f.projectiles.length - 1; i >= 0; i--) {
      const p = f.projectiles[i];
      if (!p || !p.spr || !p.spr.active) {
        f.projectiles.splice(i, 1);
        continue;
      }

      p.spr.x += p.vx * dt;
      p.spr.y += p.vy * dt;
      p.spr.angle += (p.reflected ? -380 : 240) * dt;

      if (p.fromWitch && !p.reflected) {
        const shieldRangeX = p.kind === 'violet' ? Math.round(48 * s) : Math.round(42 * s);
        const shieldRangeY = p.kind === 'violet' ? Math.round(58 * s) : Math.round(52 * s);
        const hitShield =
          shieldOn &&
          Math.abs(p.spr.x - shieldCenterX) < shieldRangeX &&
          Math.abs(p.spr.y - shieldCenterY) < shieldRangeY;

        if (hitShield) {
          p.reflected = true;
          const dirToWitch = (f.witchSpr && f.witchSpr.x < p.spr.x) ? -1 : 1;
          p.vx = dirToWitch * (p.kind === 'violet' ? 920 : 560);
          p.vy = 0;
          if (p.kind !== 'violet') {
            p.spr.setTexture(reflectTex, 0);
            if (typeof fitSpriteHeight === 'function') fitSpriteHeight(p.spr, Math.round(32 * s));
          } else {
            if (typeof fitSpriteHeight === 'function') fitSpriteHeight(p.spr, Math.round(52 * s));
          }
          f.shieldCooldownUntil = time + 260;
          playSoftL5EyesOpen(scene, 1, p.kind === 'violet');
          if (scene.cameras && scene.cameras.main) {
            scene.cameras.main.shake(p.kind === 'violet' ? 140 : 90, p.kind === 'violet' ? 0.008 : 0.005);
          }
          continue;
        }

        const hitRangeX = p.kind === 'violet' ? Math.round(30 * s) : Math.round(26 * s);
        const hitTimio =
          Math.abs(p.spr.x - f.playerX) < hitRangeX &&
          Math.abs(p.spr.y - (f.playerY - Math.round(42 * s))) < Math.round(38 * s);

        if (hitTimio && time > f.p5HitCooldown) {
          p.spr.destroy();
          f.projectiles.splice(i, 1);
          if (p.kind === 'violet' && f.p5SubPhase === 3 && f.p5Sub3Step === 'wait_violet') {
            f.p5Sub3Step = 'pause';
            f.p5Sub3Timer = 1.0;
          }
          f.p5HitCooldown = time + 1100;
          if (typeof sfx !== 'undefined' && typeof sfx.hurt === 'function') sfx.hurt();
          if (scene.cameras && scene.cameras.main) {
            scene.cameras.main.flash(180, 255, 42, 85, false, null, 0.35);
            scene.cameras.main.shake(180, 0.009);
          }
          if (typeof scene.lives === 'number') {
            scene.lives = Math.max(0, scene.lives - 1);
            if (typeof scene.updateHeartsUI === 'function') {
              scene.updateHeartsUI(scene.lives);
            }
            if (scene.lives <= 0) {
              stopL5Phase5Music(scene);
              showL5NoLivesCheckpointModal(scene, f, {
                subtitle: 'Tu as perdu tes 3 cœurs pendant le duel final.',
                onResume: () => enterLevel5Phase5Duel(scene, f.p5SubPhase)
              });
              return;
            }
          }
          continue;
        }
      } else if (p.reflected && f.witchSpr && !f.p5Teleporting) {
        const hitWitch =
          Math.abs(p.spr.x - f.witchSpr.x) < Math.round(42 * s) &&
          Math.abs(p.spr.y - (f.witchSpr.y - Math.round(44 * s))) < Math.round(58 * s);

        if (hitWitch) {
          p.spr.destroy();
          f.projectiles.splice(i, 1);

          // En mini-phase 3, les sorts verts renvoyés sont bloqués sans blesser la sorcière
          if (f.p5SubPhase === 3 && p.kind !== 'violet') {
            f.witchSpr.setTint(0xb7e4c7);
            scene.time.delayedCall(120, () => {
              if (f.witchSpr && f.witchSpr.active && f.step === 'p5') f.witchSpr.clearTint();
            });
            continue;
          }

          f.p5Reflects += 1;
          const maxHp = f.p5SubPhase === 3
            ? LEVEL5_FINALE_CFG.p5Sub3Reflects
            : (f.p5SubPhase === 2 ? LEVEL5_FINALE_CFG.p5Sub2Reflects : LEVEL5_FINALE_CFG.p5Sub1Reflects);
          const hpLeft = Math.max(0, maxHp - f.p5Reflects);
          updateL5BossBar(f, hpLeft, maxHp);

          if (typeof sfx !== 'undefined' && typeof sfx.switchOn === 'function') sfx.switchOn();
          if (scene.cameras && scene.cameras.main) {
            scene.cameras.main.shake(p.kind === 'violet' ? 280 : 170, p.kind === 'violet' ? 0.016 : 0.01);
            if (p.kind === 'violet') {
              scene.cameras.main.flash(240, 210, 140, 255, false, null, 0.5);
            }
          }
          f.witchSpr.setTint(p.kind === 'violet' ? 0xe0aaff : 0x72efdd);
          scene.time.delayedCall(220, () => {
            if (f.witchSpr && f.witchSpr.active && f.step === 'p5') f.witchSpr.clearTint();
          });

          if (f.p5SubPhase === 1 && !f.p5Sub1HeartDropped && f.p5Reflects >= 7) {
            f.p5Sub1HeartDropped = true;
            spawnL5P5SkyHeart(scene, f);
          }

          if (f.p5SubPhase === 1 && f.p5Reflects >= LEVEL5_FINALE_CFG.p5Sub1Reflects) {
            triggerL5SubPhaseTransition(scene, f, 2);
            return;
          }
          if (f.p5SubPhase === 2) {
            if (f.p5Reflects >= LEVEL5_FINALE_CFG.p5Sub2Reflects) {
              triggerL5SubPhaseTransition(scene, f, 3);
              return;
            }
            const tpThresholds = [4, 9, 13];
            if (f.p5TeleCount < tpThresholds.length && f.p5Reflects >= tpThresholds[f.p5TeleCount] && !f.p5Teleporting) {
              f.p5Teleporting = true;
              f.p5TeleCount += 1;
              f.p5TeleportUntil = time + 850;
                           const minWall = 64;
             const maxWall = w - 64;
             const witchWasRight = f.witchSpr.x >= f.playerX;
             const spaceBehind = witchWasRight ? (f.playerX - minWall) : (maxWall - f.playerX);
             let targetX;
             if (spaceBehind >= 95) {
               targetX = witchWasRight
                 ? Phaser.Math.Clamp(f.playerX - 250, minWall, f.playerX - 95)
                 : Phaser.Math.Clamp(f.playerX + 250, f.playerX + 95, maxWall);
             } else {
               // Cas rare : si Timio est collé au mur, la sorcière surgit tout près devant lui
               targetX = witchWasRight
                 ? Phaser.Math.Clamp(f.playerX + 260, minWall, maxWall)
                 : Phaser.Math.Clamp(f.playerX - 260, minWall, maxWall);
             }
             f.p5TeleportTargetX = targetX;
              spawnL5WitchSmoke(scene, f, f.witchSpr.x, f.witchSpr.y - Math.round(44 * s), 0xc77dff);
              f.witchSpr.setVisible(false);
              playGentleL5Whisper(scene, 0.9, false);
            }
          }
          if (f.p5SubPhase === 3 && p.kind === 'violet') {
            if (f.p5Reflects >= LEVEL5_FINALE_CFG.p5Sub3Reflects) {
              triggerL5WitchToCatVictory(scene, f);
              return;
            }
            f.p5Sub3Cycle += 1;
            f.p5Sub3Step = 'pause';
            f.p5Sub3Timer = 1.15;
          }
          continue;
        }
      }

      if (p.spr.x < -80 || p.spr.x > w + 80) {
        if (p.kind === 'violet' && f.p5SubPhase === 3 && f.p5Sub3Step === 'wait_violet') {
          f.p5Sub3Step = 'pause';
          f.p5Sub3Timer = 0.9;
        }
        p.spr.destroy();
        f.projectiles.splice(i, 1);
      }
    }
  }
}


// =========================================================
// TEXTURES PROCÉDURALES DU NIVEAU 5 + PLACEHOLDERS PHASES 3/4/5
// =========================================================
function buildLevel5Textures(scene) {
  if (!scene.textures.exists('l5_floor_top')) {
    const c = document.createElement('canvas');
    c.width = 32;
    c.height = 32;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    ctx.fillStyle = '#251a42';
    ctx.fillRect(0, 0, 32, 32);
    ctx.fillStyle = '#9d7cd8';
    ctx.fillRect(0, 0, 32, 3);
    ctx.fillStyle = '#ffd166';
    ctx.fillRect(2, 0, 12, 1);
    ctx.fillRect(18, 0, 12, 1);
    ctx.fillStyle = '#332459';
    ctx.fillRect(1, 5, 14, 12);
    ctx.fillRect(17, 5, 14, 12);
    ctx.fillRect(8, 19, 16, 11);
    scene.textures.addCanvas('l5_floor_top', c);
  }

  if (!scene.textures.exists('l5_floor_deep')) {
    const c = document.createElement('canvas');
    c.width = 32;
    c.height = 32;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#17102b';
    ctx.fillRect(0, 0, 32, 32);
    ctx.fillStyle = '#22183d';
    ctx.fillRect(2, 2, 12, 12);
    ctx.fillRect(18, 16, 12, 12);
    scene.textures.addCanvas('l5_floor_deep', c);
  }

  if (!scene.textures.exists('l5_spider')) {
    const c = document.createElement('canvas');
    c.width = 48;
    c.height = 34;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    ctx.strokeStyle = '#1e1633';
    ctx.lineWidth = 3;
    const legPairs = [
      [18, 18, 6, 10, 2, 22],
      [18, 20, 8, 16, 4, 30],
      [30, 18, 42, 10, 46, 22],
      [30, 20, 40, 16, 44, 30]
    ];
    legPairs.forEach(([x0, y0, x1, y1, x2, y2]) => {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    });

    ctx.fillStyle = '#2b1b42';
    ctx.beginPath();
    ctx.ellipse(24, 20, 11, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#4c2f75';
    ctx.beginPath();
    ctx.ellipse(24, 18, 6, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ff2a55';
    ctx.fillRect(19, 18, 3, 3);
    ctx.fillRect(26, 18, 3, 3);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(20, 18, 1, 1);
    ctx.fillRect(27, 18, 1, 1);

    scene.textures.addCanvas('l5_spider', c);
  }

  if (!scene.textures.exists('l5_tower_exit')) {
    const c = document.createElement('canvas');
    c.width = 96;
    c.height = 162;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    ctx.fillStyle = '#261e36';
    ctx.fillRect(2, 34, 92, 128);
    ctx.beginPath();
    ctx.arc(48, 38, 46, Math.PI, 0, false);
    ctx.fill();

    ctx.strokeStyle = '#3d3054';
    ctx.lineWidth = 3;
    ctx.strokeRect(4, 38, 88, 122);

    ctx.fillStyle = '#120e21';
    ctx.fillRect(12, 42, 72, 120);
    ctx.beginPath();
    ctx.arc(48, 42, 36, Math.PI, 0, false);
    ctx.fill();

    const grad = ctx.createLinearGradient(0, 20, 0, 162);
    grad.addColorStop(0, '#c8fff8');
    grad.addColorStop(0.5, '#72efdd');
    grad.addColorStop(1, '#1b6ca8');
    ctx.fillStyle = grad;
    ctx.fillRect(18, 46, 60, 116);
    ctx.beginPath();
    ctx.arc(48, 46, 30, Math.PI, 0, false);
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.fillRect(36, 46, 24, 116);

    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(48, 42, 36, Math.PI, 0, false);
    ctx.moveTo(12, 42);
    ctx.lineTo(12, 162);
    ctx.moveTo(84, 42);
    ctx.lineTo(84, 162);
    ctx.stroke();

    ctx.fillStyle = '#3d2312';
    ctx.fillRect(12, 44, 14, 118);
    ctx.fillRect(70, 44, 14, 118);
    ctx.fillStyle = '#1c2029';
    [60, 128].forEach((sy) => {
      ctx.fillRect(11, sy, 16, 6);
      ctx.fillRect(69, sy, 16, 6);
    });

    ctx.fillStyle = '#d4af37';
    ctx.fillRect(42, 2, 12, 16);
    ctx.fillStyle = '#ffe66d';
    ctx.fillRect(45, 5, 6, 10);

    scene.textures.addCanvas('l5_tower_exit', c);
  }

  ['closed', 'warn', 'open'].forEach((mode) => {
    const key = `l5_portrait_${mode}`;
    if (scene.textures.exists(key)) return;
    const c = document.createElement('canvas');
    c.width = 56;
    c.height = 72;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    ctx.fillStyle = '#8f6b32';
    ctx.fillRect(0, 0, 56, 72);
    ctx.fillStyle = '#ffd166';
    ctx.fillRect(2, 2, 52, 68);
    ctx.fillStyle = '#160f29';
    ctx.fillRect(6, 6, 44, 60);

    ctx.fillStyle = '#3b2d5e';
    ctx.fillRect(16, 38, 24, 28);
    ctx.fillStyle = '#c8b8db';
    ctx.fillRect(20, 18, 16, 20);

    if (mode === 'closed') {
      ctx.fillStyle = '#160f29';
      ctx.fillRect(22, 26, 4, 2);
      ctx.fillRect(30, 26, 4, 2);
    } else if (mode === 'warn') {
      ctx.fillStyle = '#ffe66d';
      ctx.fillRect(22, 24, 4, 4);
      ctx.fillRect(30, 24, 4, 4);
    } else {
      ctx.fillStyle = '#ff2a55';
      ctx.fillRect(21, 23, 5, 5);
      ctx.fillRect(30, 23, 5, 5);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(22, 24, 2, 2);
      ctx.fillRect(31, 24, 2, 2);
    }

    scene.textures.addCanvas(key, c);
  });

  if (!scene.textures.exists('l5_lab_door')) {
    const c = document.createElement('canvas');
    c.width = 74;
    c.height = 118;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    ctx.fillStyle = '#261e36';
    ctx.fillRect(4, 14, 66, 104);
    ctx.beginPath();
    ctx.arc(37, 22, 33, Math.PI, 0, false);
    ctx.fill();

    ctx.fillStyle = '#141021';
    ctx.fillRect(10, 22, 54, 96);
    ctx.beginPath();
    ctx.arc(37, 22, 27, Math.PI, 0, false);
    ctx.fill();

    ctx.strokeStyle = '#9c7c44';
    ctx.lineWidth = 2;
    ctx.strokeRect(12, 24, 50, 94);

    ctx.fillStyle = '#4a2c18';
    ctx.fillRect(14, 26, 46, 92);

    const panels = [
      { x: 19, y: 31, w: 36, h: 34 },
      { x: 19, y: 72, w: 36, h: 38 }
    ];
    panels.forEach((p) => {
      ctx.fillStyle = '#2c180c';
      ctx.fillRect(p.x - 1, p.y - 1, p.w + 2, p.h + 2);
      ctx.fillStyle = '#5c371e';
      ctx.fillRect(p.x, p.y, p.w, p.h);
      ctx.fillStyle = '#754829';
      ctx.fillRect(p.x + 1, p.y + 1, p.w - 2, 2);
      ctx.fillRect(p.x + 1, p.y + 1, 2, p.h - 2);
      ctx.fillStyle = '#361e0f';
      ctx.fillRect(p.x + 1, p.y + p.h - 2, p.w - 2, 2);
      ctx.fillRect(p.x + p.w - 2, p.y + 1, 2, p.h - 2);

      ctx.fillStyle = '#3d2312';
      for (let ly = p.y + 6; ly < p.y + p.h - 4; ly += 6) {
        ctx.fillRect(p.x + 4, ly, p.w - 8, 1);
      }
    });

    ctx.fillStyle = '#1f1008';
    ctx.fillRect(36, 26, 2, 92);

    [37, 88].forEach((sy) => {
      ctx.fillStyle = '#1c2029';
      ctx.fillRect(12, sy, 50, 6);
      ctx.fillStyle = '#566075';
      ctx.fillRect(13, sy + 1, 48, 1);
      ctx.fillStyle = '#101318';
      ctx.fillRect(13, sy + 4, 48, 1);

      ctx.fillStyle = '#2d3442';
      ctx.fillRect(59, sy - 1, 4, 8);
      ctx.fillRect(62, sy + 1, 3, 4);

      [17, 27, 46, 56].forEach((rx) => {
        ctx.fillStyle = '#aeb8cc';
        ctx.fillRect(rx, sy + 2, 2, 2);
      });
    });

    ctx.fillStyle = '#262b36';
    ctx.fillRect(43, 62, 8, 11);
    ctx.fillStyle = '#8b95a8';
    ctx.fillRect(44, 63, 6, 1);
    ctx.fillStyle = '#d4af37';
    ctx.fillRect(46, 66, 2, 4);
    ctx.strokeStyle = '#9aa4b8';
    ctx.lineWidth = 2;
    ctx.strokeRect(44, 71, 6, 5);

    scene.textures.addCanvas('l5_lab_door', c);
  }

  if (!scene.textures.exists('l5_morla_frame')) {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 80;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#d4af37';
    ctx.fillRect(0, 0, 64, 80);
    ctx.fillStyle = '#2b1647';
    ctx.fillRect(6, 6, 52, 68);
    ctx.fillStyle = '#f8f9fa';
    ctx.fillRect(18, 16, 28, 22);
    ctx.fillStyle = '#e0aaff';
    ctx.fillRect(22, 22, 20, 16);
    ctx.fillStyle = '#72efdd';
    ctx.fillRect(24, 27, 3, 3);
    ctx.fillRect(37, 27, 3, 3);
    scene.textures.addCanvas('l5_morla_frame', c);
  }

    if (!scene.textures.exists('l5_codex_page')) {
    const c = document.createElement('canvas');
    c.width = 84;
    c.height = 102;
    const ctx = c.getContext('2d');

    // Halo doré/violet autour du parchemin
    const halo = ctx.createRadialGradient(42, 51, 8, 42, 51, 46);
    halo.addColorStop(0, 'rgba(255, 230, 109, 0.55)');
    halo.addColorStop(0.55, 'rgba(199, 125, 255, 0.25)');
    halo.addColorStop(1, 'rgba(199, 125, 255, 0)');
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, 84, 102);

    // Ombre portée du parchemin
    ctx.fillStyle = 'rgba(11, 7, 25, 0.45)';
    ctx.fillRect(16, 19, 56, 70);

    // Corps du parchemin vieilli
    const parch = ctx.createLinearGradient(14, 16, 70, 86);
    parch.addColorStop(0, '#fff9db');
    parch.addColorStop(0.5, '#f4dfa6');
    parch.addColorStop(1, '#d9b56c');
    ctx.fillStyle = parch;
    ctx.fillRect(14, 16, 56, 70);

    // Ombres légères sur les bords verticaux
    ctx.fillStyle = 'rgba(139, 94, 52, 0.22)';
    ctx.fillRect(14, 16, 4, 70);
    ctx.fillRect(66, 16, 4, 70);

    // Rouleaux dorés en haut et en bas
    const drawRod = (y) => {
      const rodGrad = ctx.createLinearGradient(0, y, 0, y + 7);
      rodGrad.addColorStop(0, '#ffe066');
      rodGrad.addColorStop(0.5, '#d4af37');
      rodGrad.addColorStop(1, '#8c6219');
      ctx.fillStyle = rodGrad;
      ctx.fillRect(10, y, 64, 7);
      ctx.fillStyle = '#fff3b0';
      ctx.fillRect(12, y + 1, 60, 1.5);
      // Embouts sculptés
      ctx.fillStyle = '#b08924';
      ctx.fillRect(7, y - 1, 4, 9);
      ctx.fillRect(73, y - 1, 4, 9);
      ctx.fillStyle = '#72efdd';
      ctx.fillRect(8, y + 2, 2, 3);
      ctx.fillRect(74, y + 2, 2, 3);
    };
    drawRod(10);
    drawRod(85);

    // Double bordure enluminée dorée
    ctx.strokeStyle = '#9e721b';
    ctx.lineWidth = 2;
    ctx.strokeRect(17, 19, 50, 64);
    ctx.strokeStyle = '#ffd166';
    ctx.lineWidth = 1;
    ctx.strokeRect(20, 22, 44, 58);

    // Coins ornés
    ctx.fillStyle = '#d4af37';
    [[20, 22], [64, 22], [20, 80], [64, 80]].forEach(([x, y]) => {
      ctx.beginPath();
      ctx.arc(x, y, 2.5, 0, Math.PI * 2);
      ctx.fill();
    });

    // Fines lignes de runes calligraphiées
    ctx.fillStyle = '#5a189a';
    ctx.fillRect(25, 27, 34, 2);
    ctx.fillRect(28, 32, 28, 1.5);
    ctx.fillStyle = '#7b2cbf';
    ctx.fillRect(25, 69, 24, 1.5);
    ctx.fillRect(25, 74, 20, 1.5);

    // Médaillon magique central (cercle + étoile à 8 branches + gemme)
    ctx.fillStyle = 'rgba(90, 24, 154, 0.16)';
    ctx.beginPath();
    ctx.arc(42, 51, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#9e721b';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(42, 51, 13, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#ffd166';
    ctx.beginPath();
    for (let i = 0; i < 16; i++) {
      const ang = (i * Math.PI) / 8 - Math.PI / 2;
      const r = i % 2 === 0 ? 14 : 4.5;
      const px = 42 + Math.cos(ang) * r;
      const py = 51 + Math.sin(ang) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();

    // Cœur lumineux du sceau
    ctx.fillStyle = '#72efdd';
    ctx.beginPath();
    ctx.arc(42, 51, 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(41, 50, 1.8, 0, Math.PI * 2);
    ctx.fill();

    // Sceau de cire rouge + rubans en bas à droite
    ctx.fillStyle = '#9d0208';
    ctx.beginPath();
    ctx.moveTo(55, 78);
    ctx.lineTo(52, 91);
    ctx.lineTo(57, 87);
    ctx.lineTo(60, 91);
    ctx.lineTo(61, 78);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#c1121f';
    ctx.beginPath();
    ctx.arc(58, 76, 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#660708';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(58, 76, 4.8, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#ff758f';
    ctx.beginPath();
    ctx.arc(55.5, 73.5, 1.7, 0, Math.PI * 2);
    ctx.fill();

    // Petites étincelles autour
    const drawSparkle = (sx, sy, sz, col) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(sx, sy - sz);
      ctx.lineTo(sx + sz * 0.3, sy - sz * 0.3);
      ctx.lineTo(sx + sz, sy);
      ctx.lineTo(sx + sz * 0.3, sy + sz * 0.3);
      ctx.lineTo(sx, sy + sz);
      ctx.lineTo(sx - sz * 0.3, sy + sz * 0.3);
      ctx.lineTo(sx - sz, sy);
      ctx.lineTo(sx - sz * 0.3, sy - sz * 0.3);
      ctx.closePath();
      ctx.fill();
    };
    drawSparkle(10, 28, 4.5, '#ffe66d');
    drawSparkle(74, 32, 3.8, '#72efdd');
    drawSparkle(11, 72, 3.4, '#e0aaff');
    drawSparkle(73, 66, 4.2, '#ffe66d');

    scene.textures.addCanvas('l5_codex_page', c);
  }


  // ---- Placeholders propres Phases 3, 4 & 5 ----
  if (!scene.textures.exists('l5_fb_sky_clouds')) {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 256;
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, '#10102b');
    g.addColorStop(0.55, '#2b2d6e');
    g.addColorStop(1, '#574b90');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 256);

    ctx.fillStyle = 'rgba(255,255,255,0.2)';
    const clouds = [
      [80, 62, 56, 18], [260, 48, 70, 22], [430, 86, 62, 20],
      [140, 152, 82, 24], [350, 178, 76, 22], [48, 210, 58, 18], [460, 218, 60, 18]
    ];
    clouds.forEach(([x, y, rx, ry]) => {
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(x - rx * 0.4, y + 6, rx * 0.65, ry * 0.85, 0, 0, Math.PI * 2);
      ctx.fill();
    });
    scene.textures.addCanvas('l5_fb_sky_clouds', c);
  }

  // Duos sur griffon vus de côté (4 frames avec battement d'ailes)
  [
    { key: 'l5_fb_duo_timio', cape: '#48bfe3', hair: '#ffd166', griffon: '#c9a66b' },
    { key: 'l5_fb_duo_celes', cape: '#c77dff', hair: '#f1f5f9', griffon: '#d6ccc2' },
    { key: 'l5_fb_duo_galathea', cape: '#ff758f', hair: '#3c096c', griffon: '#b08968' }
  ].forEach((cfg) => {
    if (scene.textures.exists(cfg.key)) return;
    const fw = 96;
    const fh = 72;
    const c = document.createElement('canvas');
    c.width = fw * 4;
    c.height = fh;
    const ctx = c.getContext('2d');
    const wingOffsets = [-18, -6, 12, 0];

    for (let i = 0; i < 4; i++) {
      const ox = i * fw;
      const wy = wingOffsets[i];
      ctx.fillStyle = '#8f7245';
      ctx.beginPath();
      ctx.moveTo(ox + 34, 38);
      ctx.lineTo(ox + 18, 22 + wy);
      ctx.lineTo(ox + 54, 24 + wy * 0.6);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = cfg.griffon;
      ctx.beginPath();
      ctx.ellipse(ox + 48, 44, 24, 12, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(ox + 10, 42, 16, 4);
      ctx.fillStyle = '#f8f9fa';
      ctx.beginPath();
      ctx.arc(ox + 72, 34, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffbe0b';
      ctx.beginPath();
      ctx.moveTo(ox + 79, 32);
      ctx.lineTo(ox + 89, 35);
      ctx.lineTo(ox + 79, 38);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = cfg.cape;
      ctx.fillRect(ox + 36, 22, 18, 18);
      ctx.fillStyle = '#ffddd2';
      ctx.beginPath();
      ctx.arc(ox + 47, 17, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = cfg.hair;
      ctx.fillRect(ox + 40, 11, 12, 5);
      ctx.fillStyle = '#e6ccb2';
      ctx.beginPath();
      ctx.moveTo(ox + 42, 40);
      ctx.lineTo(ox + 28, 18 + wy);
      ctx.lineTo(ox + 60, 26 + wy * 0.6);
      ctx.closePath();
      ctx.fill();
    }

    scene.textures.addCanvas(cfg.key, c);
    sliceHorizontalSheet(scene, cfg.key, 4);
  });

  if (!scene.textures.exists('l5_fb_witch_broom')) {
    const fw = 88;
    const fh = 84;
    const c = document.createElement('canvas');
    c.width = fw * 4;
    c.height = fh;
    const ctx = c.getContext('2d');
    for (let i = 0; i < 4; i++) {
      const ox = i * fw;
      const bob = Math.sin((i / 4) * Math.PI * 2) * 3;
      ctx.fillStyle = '#6c4322';
      ctx.fillRect(ox + 16, 54 + bob, 60, 5);
      ctx.fillStyle = '#d4a373';
      ctx.beginPath();
      ctx.moveTo(ox + 68, 56 + bob);
      ctx.lineTo(ox + 86, 44 + bob);
      ctx.lineTo(ox + 86, 68 + bob);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#2b0f42';
      ctx.beginPath();
      ctx.moveTo(ox + 40, 28 + bob);
      ctx.lineTo(ox + 24, 58 + bob);
      ctx.lineTo(ox + 62, 58 + bob);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#b7e4c7';
      ctx.beginPath();
      ctx.arc(ox + 40, 24 + bob, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1b0729';
      ctx.beginPath();
      ctx.moveTo(ox + 26, 20 + bob);
      ctx.lineTo(ox + 42, 2 + bob);
      ctx.lineTo(ox + 56, 20 + bob);
      ctx.closePath();
      ctx.fill();
      ctx.fillRect(ox + 22, 18 + bob, 36, 4);
      ctx.fillStyle = i % 2 === 0 ? '#70e000' : '#ccff33';
      ctx.beginPath();
      ctx.arc(ox + 18, 42 + bob, 5, 0, Math.PI * 2);
      ctx.fill();
    }
    scene.textures.addCanvas('l5_fb_witch_broom', c);
    sliceHorizontalSheet(scene, 'l5_fb_witch_broom', 4);
  }

  if (!scene.textures.exists('l5_fb_witch_fall')) {
    const fw = 84;
    const fh = 84;
    const c = document.createElement('canvas');
    c.width = fw * 2;
    c.height = fh;
    const ctx = c.getContext('2d');
    for (let i = 0; i < 2; i++) {
      const ox = i * fw;
      ctx.fillStyle = '#6c4322';
      ctx.fillRect(ox + 12, 18 + i * 3, 28, 4);
      ctx.fillRect(ox + 48, 28 - i * 3, 26, 4);
      ctx.fillStyle = '#2b0f42';
      ctx.beginPath();
      ctx.moveTo(ox + 42, 34);
      ctx.lineTo(ox + 22, 68);
      ctx.lineTo(ox + 62, 68);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#b7e4c7';
      ctx.beginPath();
      ctx.arc(ox + 42, 30, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1b0729';
      ctx.fillRect(ox + 28, 18, 28, 4);
      ctx.fillStyle = '#70e000';
      ctx.beginPath();
      ctx.arc(ox + 22, 18 + i * 5, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(ox + 62, 22 - i * 5, 5, 0, Math.PI * 2);
      ctx.fill();
    }
    scene.textures.addCanvas('l5_fb_witch_fall', c);
    sliceHorizontalSheet(scene, 'l5_fb_witch_fall', 2);
  }

  if (!scene.textures.exists('l5_fb_timio_panic')) {
    const fw = 60;
    const fh = 64;
    const c = document.createElement('canvas');
    c.width = fw * 2;
    c.height = fh;
    const ctx = c.getContext('2d');
    for (let i = 0; i < 2; i++) {
      const ox = i * fw;
      ctx.fillStyle = '#48bfe3';
      ctx.fillRect(ox + 22, 26, 16, 20);
      ctx.fillStyle = '#ffddd2';
      ctx.beginPath();
      ctx.arc(ox + 30, 18, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0b0719';
      ctx.fillRect(ox + 26, 15, 3, 3);
      ctx.fillRect(ox + 32, 15, 3, 3);
      ctx.fillRect(ox + 28, 20, 4, 3);
      ctx.fillStyle = '#ffd166';
      ctx.fillRect(ox + 21, 7, 18, 6);
      ctx.strokeStyle = '#ffddd2';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(ox + 22, 29);
      ctx.lineTo(ox + (i === 0 ? 6 : 10), i === 0 ? 12 : 40);
      ctx.moveTo(ox + 38, 29);
      ctx.lineTo(ox + (i === 0 ? 52 : 50), i === 0 ? 38 : 10);
      ctx.stroke();
      ctx.strokeStyle = '#1d3557';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(ox + 26, 46);
      ctx.lineTo(ox + (i === 0 ? 14 : 24), 60);
      ctx.moveTo(ox + 34, 46);
      ctx.lineTo(ox + (i === 0 ? 44 : 36), 60);
      ctx.stroke();
    }
    scene.textures.addCanvas('l5_fb_timio_panic', c);
    sliceHorizontalSheet(scene, 'l5_fb_timio_panic', 2);
  }

  if (!scene.textures.exists('l5_fb_celes_fall')) {
    const c = document.createElement('canvas');
    c.width = 52;
    c.height = 56;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#f1f5f9';
    ctx.fillRect(16, 4, 20, 14);
    ctx.fillStyle = '#ffddd2';
    ctx.beginPath();
    ctx.arc(26, 20, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#c77dff';
    ctx.beginPath();
    ctx.moveTo(26, 26);
    ctx.lineTo(10, 48);
    ctx.lineTo(42, 48);
    ctx.closePath();
    ctx.fill();
    scene.textures.addCanvas('l5_fb_celes_fall', c);
  }

  if (!scene.textures.exists('l5_fb_gargoyle')) {
    const c = document.createElement('canvas');
    c.width = 88;
    c.height = 68;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#6c757d';
    ctx.beginPath();
    ctx.moveTo(42, 34);
    ctx.lineTo(6, 8);
    ctx.lineTo(22, 44);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(46, 34);
    ctx.lineTo(82, 8);
    ctx.lineTo(66, 44);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#495057';
    ctx.beginPath();
    ctx.ellipse(44, 38, 16, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#adb5bd';
    ctx.fillRect(36, 12, 4, 10);
    ctx.fillRect(48, 12, 4, 10);
    ctx.fillStyle = '#e0aaff';
    ctx.fillRect(38, 28, 4, 4);
    ctx.fillRect(46, 28, 4, 4);
    scene.textures.addCanvas('l5_fb_gargoyle', c);
  }

  if (!scene.textures.exists('l5_fb_spell_green')) {
    const c = document.createElement('canvas');
    c.width = 32;
    c.height = 32;
    const ctx = c.getContext('2d');
    ctx.fillStyle = 'rgba(112, 224, 0, 0.35)';
    ctx.beginPath();
    ctx.arc(16, 16, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#70e000';
    ctx.beginPath();
    ctx.arc(16, 16, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#eeffdb';
    ctx.beginPath();
    ctx.arc(14, 14, 4, 0, Math.PI * 2);
    ctx.fill();
    scene.textures.addCanvas('l5_fb_spell_green', c);
  }

  if (!scene.textures.exists('l5_fb_spell_reflect')) {
    const c = document.createElement('canvas');
    c.width = 34;
    c.height = 34;
    const ctx = c.getContext('2d');
    ctx.fillStyle = 'rgba(114, 239, 221, 0.4)';
    ctx.beginPath();
    ctx.arc(17, 17, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#72efdd';
    ctx.beginPath();
    ctx.arc(17, 17, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(15, 15, 4.5, 0, Math.PI * 2);
    ctx.fill();
    scene.textures.addCanvas('l5_fb_spell_reflect', c);
  }

  if (!scene.textures.exists('l5_fb_witch_cat')) {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 60;
    const ctx = c.getContext('2d');
    ctx.strokeStyle = '#3c096c';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(42, 46);
    ctx.quadraticCurveTo(60, 42, 54, 26);
    ctx.stroke();
    ctx.fillStyle = '#3c096c';
    ctx.beginPath();
    ctx.ellipse(32, 42, 16, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(32, 24, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(19, 17);
    ctx.lineTo(18, 4);
    ctx.lineTo(28, 12);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(45, 17);
    ctx.lineTo(46, 4);
    ctx.lineTo(36, 12);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ff9ebb';
    ctx.beginPath();
    ctx.moveTo(21, 14);
    ctx.lineTo(21, 8);
    ctx.lineTo(26, 13);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(43, 14);
    ctx.lineTo(43, 8);
    ctx.lineTo(38, 13);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#80ed99';
    ctx.beginPath();
    ctx.arc(26, 24, 4.2, 0, Math.PI * 2);
    ctx.arc(38, 24, 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0b0719';
    ctx.beginPath();
    ctx.arc(26, 24, 2.2, 0, Math.PI * 2);
    ctx.arc(38, 24, 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(24, 22, 2, 2);
    ctx.fillRect(36, 22, 2, 2);
    ctx.fillStyle = '#ff9ebb';
    ctx.fillRect(30, 28, 4, 2);
    ctx.fillStyle = '#ffbe0b';
    ctx.fillRect(26, 35, 12, 4);
    ctx.beginPath();
    ctx.arc(32, 37, 3, 0, Math.PI * 2);
    ctx.fill();
    scene.textures.addCanvas('l5_fb_witch_cat', c);
  }
}
