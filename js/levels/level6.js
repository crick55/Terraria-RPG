// =========================================================
// PRÉCHARGEMENT DES ASSETS DU NIVEAU 6 (APPELÉ PAR BOOTSCENE)
// =========================================================
const LEVEL6_ASSET_DIR = './images/jeu/level6';
const LEVEL6_MUSIC_PATH = `${LEVEL6_ASSET_DIR}/musique_level6.mp3`;

// RACCOURCIS DE TEST TEMPORAIRES (passer à false avant la version finale)
const LEVEL6_DEBUG_SHORTCUTS = true;

// 3 slides plein écran : uniquement l'image de fond + le texte affiché au clic
const LEVEL6_SLIDES = [
  {
    imageKey: 'l6_slide1',
    lines: [
      {
        speaker: '',
        portraitKey: null,
        portraitFrame: null,
        noPortrait: true,
        color: '#d8cbff',
        text:
          "Dans le silence de la salle du générateur, loin des rondes et du tumulte de la cité, les masques tombent. Au fil de cette infiltration partagée, quelque chose de fort s'est installé entre Timio et Thayri — un lien évident, plus profond que l'amitié, qui ne demande plus qu'à éclore.\n" +
          "Mais avant de retrouver les autres pour le souper, Thayri finit par livrer le secret qu'il retenait encore : il n'est pas un simple habitant de Terraria… il est le fils du Grand Maître. Une confidence qui bouleverse soudain tout ce que Timio croyait savoir avant même le début de la soirée."
      }
    ]
  },
  {
    imageKey: 'l6_slide2',
    lines: [
      {
        speaker: '',
        portraitKey: null,
        portraitFrame: null,
        noPortrait: true,
        color: '#d8cbff',
        text:
          "Pendant ce temps, aux abords de la cité, Galathéa fait une rencontre qui comptera plus qu'elle ne l'imagine : celle de Valtor, un habitant de Terraria aussi calme qu'énigmatique, aux côtés duquel elle croise également Astro, le loup à la crinière verte.\n" +
          "Malgré les zones d'ombre qui entourent encore Valtor, le courant passe vite entre eux. Un nouvel allié se dessine dans l'ombre de la cité — et son chemin ne tardera pas à recroiser celui du groupe."
      }
    ]
  },
  {
    imageKey: 'l6_slide3',
    lines: [
      {
        speaker: '',
        portraitKey: null,
        portraitFrame: null,
        noPortrait: true,
        color: '#d8cbff',
        text:
          "Réunis à table, les trois amis apprennent enfin la vérité : la grand-mère de Célès, le père de Timio et les parents biologiques de Galathéa avaient tous déjà foulé ce monde. Le Grand Maître éclaire aussi Célès sur l'évolution de son don : en projetant son esprit hors de son corps, elle accède au plan astral et peut contacter l'au-delà grâce à un objet lié au défunt, comme son pendentif.\n" +
          "Mais l'ambiance se fige aussitôt. Les proches de nos trois héros avaient exigé de couper les ponts entre la Terre et Terraria afin de protéger leurs enfants. Mais le Grand Maître n'a pas suivi leur demande car seuls des humains pouvaient franchir le bouclier et sauver la cité piégée. La colère de Timio explose alors :\n" +
          "« Vous nous avez envoyés dans une guerre qui n'est pas la nôtre, juste pour vous sauver, quitte à risquer nos vies ! »\n\n" +
          "Convaincu que le Grand Maître s'est servi d'eux, Timio se lève devant une table glacée et quitte la pièce."
      }
    ]
  }
];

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
    { key: 'l6_slide1', path: `images/jeu/level6/sallegenerateur.jpeg` }, // salle du générateur
    { key: 'l6_slide2', path: `images/jeu/level6/refugevaltor.jpeg` }, // Galathéa, Valtor & Astro
    { key: 'l6_slide3', path: `images/jeu/level6/repas.jpeg` }, // le trio face au Grand Maître à table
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
// SLIDES PLEIN ÉCRAN (IMAGE SEULE PUIS TEXTE AU CLIC)
// =========================================================
function setL6ObjectiveBannerVisible(scene, visible) {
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
      const excluded = new Set([st.transitionBg, scene.dialogueBox]);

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

function showL6TransitionBg(scene, st, texKey) {
  clearL6TransitionBg(st);
  const rScale = typeof RENDER_SCALE === 'number' ? RENDER_SCALE : 1;
  const w = scene.scale.width / rScale;
  const h = scene.scale.height / rScale;

  if (texKey && hasValidL6Texture(scene, texKey)) {
    st.transitionBg = scene.add.image(w / 2, h / 2, texKey)
      .setDisplaySize(w, h)
      .setScrollFactor(0)
      .setDepth(27);
  } else {
    st.transitionBg = scene.add.rectangle(w / 2, h / 2, w, h, 0x0b0719, 1)
      .setScrollFactor(0)
      .setDepth(27);
  }
}

function clearL6TransitionBg(st) {
  if (st && st.transitionBg && st.transitionBg.destroy) {
    try { st.transitionBg.destroy(); } catch (e) {}
  }
  if (st) st.transitionBg = null;
}

function waitForL6SlideInput(scene, st, onReveal) {
  if (!scene || !st) {
    if (typeof onReveal === 'function') onReveal();
    return;
  }

  if (typeof st.slideWaitCleanup === 'function') {
    try { st.slideWaitCleanup(); } catch (e) {}
    st.slideWaitCleanup = null;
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
    if (st.slideWaitCleanup === cleanup) {
      st.slideWaitCleanup = null;
    }
  };

  const triggerReveal = () => {
    if (closed || !isLevel6Active(scene) || !st.introSlidesActive) return;
    cleanup();
    if (typeof sfx !== 'undefined' && typeof sfx.blip === 'function') {
      try { sfx.blip(); } catch (e) {}
    }
    if (typeof onReveal === 'function') {
      if (scene.time) {
        scene.time.delayedCall(30, () => {
          if (isLevel6Active(scene) && st.introSlidesActive) {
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

  st.slideWaitCleanup = cleanup;
}

function finishLevel6IntroSlides(scene) {
  const st = scene && scene.levelState;
  if (!st) return;

  if (typeof st.slideWaitCleanup === 'function') {
    try { st.slideWaitCleanup(); } catch (e) {}
    st.slideWaitCleanup = null;
  }
  clearL6TransitionBg(st);
  st.introSlidesActive = false;
  st.phase = 'start';

  setL6ObjectiveBannerVisible(scene, true);

  if (scene.player) {
    scene.player.setVisible(true);
    if (scene.player.body) scene.player.body.enable = true;
  }
  const lvlCfg = scene.levelConfig || {};
  const cam = scene.cameras && scene.cameras.main;
  if (cam && scene.player && !lvlCfg.noCameraFollow) {
    cam.startFollow(scene.player, true);
  }
}

function playLevel6IntroSlides(scene, onDone) {
  const st = scene && scene.levelState;
  if (!st) {
    if (typeof onDone === 'function') onDone();
    return;
  }

  st.introSlidesActive = true;
  st.phase = 'intro_slides';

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

  setL6ObjectiveBannerVisible(scene, false);
  playL6Music(scene);

  const showSlideAt = (index) => {
    if (!isLevel6Active(scene) || !st.introSlidesActive) return;

    if (index >= LEVEL6_SLIDES.length) {
      finishLevel6IntroSlides(scene);
      if (typeof onDone === 'function') onDone();
      return;
    }

    const slide = LEVEL6_SLIDES[index];
    showL6TransitionBg(scene, st, slide.imageKey);

    waitForL6SlideInput(scene, st, () => {
      if (!isLevel6Active(scene) || !st.introSlidesActive) return;
      if (typeof scene.startDialogue === 'function') {
        scene.startDialogue(slide.lines, () => showSlideAt(index + 1));
      } else {
        showSlideAt(index + 1);
      }
    });
  };

  showSlideAt(0);
}

function openLevel6HeroSelection(scene) {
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
    if (typeof st.slideWaitCleanup === 'function') {
      try { st.slideWaitCleanup(); } catch (e) {}
      st.slideWaitCleanup = null;
    }
    clearL6TransitionBg(st);
    setL6ObjectiveBannerVisible(scene, true);
    if (scene && scene.player) {
      scene.player.setVisible(true);
      if (scene.player.body) scene.player.body.enable = true;
    }
    st.introSlidesActive = false;
    st._introStarted = false;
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
  const st = scene.levelState;

  if (phase === 'skip_intro' && st.introSlidesActive) {
    if (scene.dialogueActive) {
      scene.dialogueActive = false;
      if (scene.dialogueBox) scene.dialogueBox.setVisible(false);
    }
    finishLevel6IntroSlides(scene);
    openLevel6HeroSelection(scene);
  }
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

  // Vide volontairement : les 3 slides sont gérées en 2 temps (fond seul puis texte au clic)
  cutscenes: [],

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
    st.introSlidesActive = false;
    st._introStarted = false;
    st.transitionBg = null;
    st.slideWaitCleanup = null;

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
        Digit2: 'skip_intro', Numpad2: 'skip_intro'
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
    if (!st || st._introStarted) return;
    st._introStarted = true;

    playLevel6IntroSlides(scene, () => {
      openLevel6HeroSelection(scene);
    });
  },

  onAction(scene) {
    if (!isLevel6Active(scene) || !scene || scene.dialogueActive || !scene.player) return;
    const st = scene.levelState;
    if (!st || !st.isLevel6 || st.introSlidesActive || !st.heroChosen) return;
    HeroCombat.performAttack(scene, null, null);
  },

  onUltimate(scene) {
    if (!isLevel6Active(scene) || !scene || scene.dialogueActive || !scene.player) return;
    const st = scene.levelState;
    if (!st || !st.isLevel6 || st.introSlidesActive || !st.heroChosen) return;
    HeroCombat.performAttack(scene, null, null);
  },

  onUpdate(scene, time, delta, isDialogue) {
    if (!isLevel6Active(scene)) return;
    const st = scene && scene.levelState;
    if (!st || !st.isLevel6) return;

    if (st.introSlidesActive) {
      if (scene.player && scene.player.body) {
        scene.player.setVelocity(0, 0);
      }
      return;
    }

    if (!st._introStarted) {
      st._introStarted = true;
      playLevel6IntroSlides(scene, () => {
        openLevel6HeroSelection(scene);
      });
      return;
    }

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
