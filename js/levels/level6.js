// =========================================================
// CONFIGURATION & ASSETS DU NIVEAU 6
// « Voyage vers le royaume des glaces »
// =========================================================
const LEVEL6_ASSET_DIR = './images/jeu/level6';
const LEVEL6_MUSIC_PATH = `${LEVEL6_ASSET_DIR}/musique_level6.mp3`;

// RACCOURCIS DE TEST TEMPORAIRES (passer à false avant la version finale)
// Touche 2 : aller directement au combat du Kraken (Phase 1)
// Touche 3 : aller directement à Willy l'orque (Phase 2)
// Touche 4 : aller directement au mini-jeu RCP (Phase 3)
const LEVEL6_DEBUG_SHORTCUTS = true;

// Passer à true UNIQUEMENT quand tu auras ajouté les 8 nouvelles images dans images/jeu/level6/
// Tant que c'est sur false, le jeu utilise automatiquement les décors & sprites provisoires dessinés en code
// (zéro erreur 404 dans la console !).
const LEVEL6_LOAD_FUTURE_IMAGES = false;

// Durée de la traversée à dos de Willy (en millisecondes) — 45000 = 45 secondes
const LEVEL6_WILLY_DURATION_MS = 45000;

// 4 slides plein écran : uniquement l'image de fond + le texte affiché au clic
const LEVEL6_SLIDES = [
  {
    imageKey: 'l6_slide1',
    fallbackLabel: 'sallegenerateur.jpeg',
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
    fallbackLabel: 'refugevaltor.jpeg',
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
    fallbackLabel: 'repas.jpeg',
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
  },
  {
    imageKey: 'l6_slide4',
    fallbackLabel: 'depart_port.jpeg',
    lines: [
      {
        speaker: '',
        portraitKey: null,
        portraitFrame: null,
        noPortrait: true,
        color: '#d8cbff',
        text:
          "Le Grand Maître leur révèle enfin où se cache la seconde page du codex : au Royaume des glaces, au-delà des Eaux interdites. Pour les y conduire, il affrète un navire mené par un équipage de pirates maudits — des âmes presque mortes-vivantes qui ne peuvent jamais quitter la mer.\n" +
          "Sur le quai, Valtor et Dolios sont venus saluer les trois amis avant la traversée. Mais au milieu de l'agitation du départ, Timio cherche Thayri du regard : il n'est pas venu… Une absence étrange qui le serre légèrement au cœur tandis que le navire quitte le port."
      }
    ]
  }
];

const LEVEL6_TRITON_SLIDE = {
  imageKey: 'l6_triton',
  fallbackLabel: 'triton.jpeg',
  lines: [
    {
      speaker: '',
      portraitKey: null,
      portraitFrame: null,
      noPortrait: true,
      color: '#a8ecff',
      text:
        "Vaincu, le Kraken recule dans un grondement sourd — et surgit alors de sa tête le roi Triton, armé de son trident. Furieux, il accuse d'abord Célès d'avoir volé le bijou qu'elle porte au cou… mais en reconnaissant l'anneau de son fils Dolios, sa colère s'apaise aussitôt.\n" +
        "« Puisque mon fils te fait confiance, vous êtes sous ma protection. »\n\n" +
        "Pendant ce temps, envoûté par le chant des sirènes, Timio a glissé par-dessus bord ! Heureusement, Willy — un orque fidèle à Dolios — le rattrape sur son dos et file déjà en direction du Royaume des glaces…"
    }
  ]
};

// =========================================================
// UTILITAIRES GÉNÉRAUX
// =========================================================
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

function getL6ViewSize(scene) {
  const rScale = typeof RENDER_SCALE === 'number' ? RENDER_SCALE : 1;
  return {
    w: (scene && scene.scale ? scene.scale.width : 800) / rScale,
    h: (scene && scene.scale ? scene.scale.height : 480) / rScale
  };
}

function loadLevel6Assets(scene) {
  if (!scene || !scene.load) return;

  const images = [
    // Tes 3 images déjà en ligne :
    { key: 'l6_slide1', path: `${LEVEL6_ASSET_DIR}/sallegenerateur.jpeg` },
    { key: 'l6_slide2', path: `${LEVEL6_ASSET_DIR}/refugevaltor.jpeg` },
    { key: 'l6_slide3', path: `${LEVEL6_ASSET_DIR}/repas.jpeg` }
  ];

  if (LEVEL6_LOAD_FUTURE_IMAGES) {
    images.push(
      { key: 'l6_slide4',      path: `${LEVEL6_ASSET_DIR}/depart_port.jpeg` },
      { key: 'l6_deck_bg',     path: `${LEVEL6_ASSET_DIR}/pont_bateau.jpeg` },
      { key: 'l6_triton',      path: `${LEVEL6_ASSET_DIR}/triton.jpeg` },
      { key: 'l6_sea_bg',      path: `${LEVEL6_ASSET_DIR}/mer_glaces.jpeg` },
      { key: 'l6_rcp_bg',      path: `${LEVEL6_ASSET_DIR}/rcp_galathea.jpeg` },
      { key: 'l6_kraken',      path: `${LEVEL6_ASSET_DIR}/kraken.png` },
      { key: 'l6_timio_orque', path: `${LEVEL6_ASSET_DIR}/timio_orque.png` },
      { key: 'l6_rock',        path: `${LEVEL6_ASSET_DIR}/rocher_glace.png` }
      // Optionnel : { key: 'l6_tentacle', path: `${LEVEL6_ASSET_DIR}/tentacule.png` }
    );
  }

  images.forEach((item) => {
    if (!scene.textures.exists(item.key)) {
      scene.load.image(item.key, item.path);
    }
  });
}

// =========================================================
// GESTION DE LA MUSIQUE & PETITS BRUITAGES SYNTHÉTIQUES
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

function playL6Tone(freqStart, freqEnd, durationSec, type = 'sine', vol = 0.08) {
  try {
    if (typeof window !== 'undefined' && window.__l6MusicState && window.__l6MusicState.muted) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!window.__l6AudioCtx) {
      window.__l6AudioCtx = new AudioCtx();
    }
    const ctx = window.__l6AudioCtx;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(40, freqStart), now);
    if (freqEnd && freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + durationSec);
    }
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + durationSec);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + durationSec + 0.02);
  } catch (e) {}
}

// =========================================================
// GESTION DES OBJETS DE PHASE & NETTOYAGE
// =========================================================
function trackL6Obj(st, obj) {
  if (st && obj) {
    if (!Array.isArray(st.phaseObjects)) st.phaseObjects = [];
    st.phaseObjects.push(obj);
  }
  return obj;
}

function trackL6Timer(st, timer) {
  if (st && timer) {
    if (!Array.isArray(st.phaseTimers)) st.phaseTimers = [];
    st.phaseTimers.push(timer);
  }
  return timer;
}

function trackL6Cleanup(st, fn) {
  if (st && typeof fn === 'function') {
    if (!Array.isArray(st.phaseCleanups)) st.phaseCleanups = [];
    st.phaseCleanups.push(fn);
  }
}

function clearL6PhaseObjects(scene, st) {
  if (!st) return;

  if (Array.isArray(st.phaseCleanups)) {
    st.phaseCleanups.forEach((fn) => {
      try { fn(); } catch (e) {}
    });
  }
  st.phaseCleanups = [];

  if (Array.isArray(st.phaseTimers)) {
    st.phaseTimers.forEach((t) => {
      if (t && typeof t.remove === 'function') {
        try { t.remove(false); } catch (e) {}
      }
    });
  }
  st.phaseTimers = [];

  if (Array.isArray(st.phaseObjects)) {
    st.phaseObjects.forEach((obj) => {
      if (!obj) return;
      try { if (scene && scene.tweens) scene.tweens.killTweensOf(obj); } catch (e) {}
      try { if (typeof obj.destroy === 'function') obj.destroy(); } catch (e) {}
    });
  }
  st.phaseObjects = [];
}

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

// =========================================================
// TEXTURES PROVISOIRES (UTILISÉES TANT QUE LES PNG NE SONT PAS AJOUTÉS)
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

  // Kraken provisoire
  if (!scene.textures.exists('l6_kraken_ph')) {
    const c = document.createElement('canvas');
    c.width = 240;
    c.height = 290;
    const ctx = c.getContext('2d');

    // Tentacules arrière
    ctx.strokeStyle = '#38153b';
    ctx.lineWidth = 22;
    ctx.lineCap = 'round';
    [
      [70, 210, 20, 140, 42, 70],
      [170, 210, 224, 150, 204, 82],
      [84, 240, 16, 260, 10, 208],
      [158, 240, 222, 262, 228, 218]
    ].forEach(([x0, y0, cx, cy, x1, y1]) => {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo(cx, cy, x1, y1);
      ctx.stroke();
    });

    // Ventouses
    ctx.fillStyle = '#b45a8b';
    [[34, 140], [42, 108], [208, 144], [202, 114]].forEach(([sx, sy]) => {
      ctx.beginPath();
      ctx.arc(sx, sy, 4.5, 0, Math.PI * 2);
      ctx.fill();
    });

    // Corps / manteau
    const grad = ctx.createLinearGradient(120, 26, 120, 230);
    grad.addColorStop(0, '#7c2d6e');
    grad.addColorStop(0.55, '#4b1c57');
    grad.addColorStop(1, '#261030');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(120, 22);
    ctx.bezierCurveTo(192, 34, 204, 118, 178, 178);
    ctx.lineTo(164, 242);
    ctx.lineTo(76, 242);
    ctx.lineTo(62, 178);
    ctx.bezierCurveTo(36, 118, 48, 34, 120, 22);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#ff92c2';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Tête / yeux luminescents
    ctx.fillStyle = '#ffdd57';
    ctx.shadowColor = '#ff7b00';
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.ellipse(94, 162, 14, 9, -0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(146, 162, 14, 9, 0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Pupilles fendues
    ctx.fillStyle = '#180514';
    ctx.beginPath();
    ctx.ellipse(94, 162, 4, 8, -0.1, 0, Math.PI * 2);
    ctx.ellipse(146, 162, 4, 8, 0.1, 0, Math.PI * 2);
    ctx.fill();

    // Bec menaçant
    ctx.fillStyle = '#1c0c24';
    ctx.beginPath();
    ctx.moveTo(106, 198);
    ctx.lineTo(120, 222);
    ctx.lineTo(134, 198);
    ctx.closePath();
    ctx.fill();

    // Tentacules avant
    ctx.strokeStyle = '#5c2164';
    ctx.lineWidth = 18;
    [
      [90, 232, 62, 266, 36, 280],
      [120, 236, 118, 268, 122, 282],
      [150, 232, 178, 266, 206, 280]
    ].forEach(([x0, y0, cx, cy, x1, y1]) => {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo(cx, cy, x1, y1);
      ctx.stroke();
    });

    scene.textures.addCanvas('l6_kraken_ph', c);
  }

  // Tentacule provisoire
  if (!scene.textures.exists('l6_tentacle_ph')) {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 180;
    const ctx = c.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 64, 0);
    grad.addColorStop(0, '#2a0f36');
    grad.addColorStop(0.5, '#6b246c');
    grad.addColorStop(1, '#2a0f36');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(12, 0);
    ctx.quadraticCurveTo(6, 110, 24, 172);
    ctx.quadraticCurveTo(32, 180, 40, 172);
    ctx.quadraticCurveTo(58, 110, 52, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#e084b2';
    for (let y = 26; y < 160; y += 26) {
      ctx.beginPath();
      ctx.ellipse(32, y, 10, 5, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    scene.textures.addCanvas('l6_tentacle_ph', c);
  }

  // Willy l'orque + Timio provisoire (tourné vers la droite)
  if (!scene.textures.exists('l6_timio_orque_ph')) {
    const c = document.createElement('canvas');
    c.width = 160;
    c.height = 104;
    const ctx = c.getContext('2d');

    // Écharpe de Timio au vent
    ctx.strokeStyle = '#ff6b6b';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(76, 36);
    ctx.quadraticCurveTo(54, 24, 34, 34);
    ctx.stroke();

    // Timio accroché sur le dos
    ctx.fillStyle = '#2d4a8a'; // manteau
    ctx.beginPath();
    ctx.roundRect(68, 32, 24, 22, 6);
    ctx.fill();
    ctx.fillStyle = '#f6cfa9'; // visage
    ctx.beginPath();
    ctx.arc(82, 22, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#3b2416'; // cheveux
    ctx.beginPath();
    ctx.arc(80, 18, 10, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#181818'; // oeil
    ctx.beginPath();
    ctx.arc(87, 22, 1.8, 0, Math.PI * 2);
    ctx.fill();

    // Queue de l'orque
    ctx.fillStyle = '#0d1526';
    ctx.beginPath();
    ctx.moveTo(22, 68);
    ctx.lineTo(4, 52);
    ctx.lineTo(14, 72);
    ctx.lineTo(4, 88);
    ctx.lineTo(28, 76);
    ctx.closePath();
    ctx.fill();

    // Nageoire dorsale
    ctx.fillStyle = '#0d1526';
    ctx.beginPath();
    ctx.moveTo(68, 52);
    ctx.quadraticCurveTo(56, 26, 48, 32);
    ctx.quadraticCurveTo(56, 48, 86, 52);
    ctx.closePath();
    ctx.fill();

    // Corps de l'orque
    ctx.fillStyle = '#111a2e';
    ctx.beginPath();
    ctx.ellipse(84, 68, 62, 26, 0, 0, Math.PI * 2);
    ctx.fill();

    // Ventre blanc
    ctx.fillStyle = '#eef6ff';
    ctx.beginPath();
    ctx.ellipse(90, 82, 46, 13, -0.05, 0, Math.PI * 2);
    ctx.fill();

    // Tache blanche iconique près de l'œil
    ctx.beginPath();
    ctx.ellipse(116, 59, 10, 5, -0.25, 0, Math.PI * 2);
    ctx.fill();

    // Nageoire pectorale
    ctx.fillStyle = '#0a101f';
    ctx.beginPath();
    ctx.ellipse(94, 86, 16, 7, 0.35, 0, Math.PI * 2);
    ctx.fill();

    // Œil
    ctx.fillStyle = '#0a101f';
    ctx.beginPath();
    ctx.arc(130, 66, 2.6, 0, Math.PI * 2);
    ctx.fill();

    // Contour lumineux discret
    ctx.strokeStyle = '#9cd9ff';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(84, 68, 62, 26, 0, Math.PI * 1.05, Math.PI * 1.95);
    ctx.stroke();

    scene.textures.addCanvas('l6_timio_orque_ph', c);
  }

  // Rocher / Iceberg provisoire
  if (!scene.textures.exists('l6_rock_ph')) {
    const c = document.createElement('canvas');
    c.width = 96;
    c.height = 110;
    const ctx = c.getContext('2d');

    // Corps du rocher de glace
    const grad = ctx.createLinearGradient(0, 10, 96, 110);
    grad.addColorStop(0, '#c6f1ff');
    grad.addColorStop(0.45, '#59a7d8');
    grad.addColorStop(1, '#1d4c7a');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(6, 108);
    ctx.lineTo(18, 48);
    ctx.lineTo(44, 6);
    ctx.lineTo(66, 36);
    ctx.lineTo(82, 24);
    ctx.lineTo(92, 108);
    ctx.closePath();
    ctx.fill();

    // Facette d'ombre
    ctx.fillStyle = 'rgba(14, 38, 70, 0.42)';
    ctx.beginPath();
    ctx.moveTo(44, 6);
    ctx.lineTo(66, 36);
    ctx.lineTo(82, 24);
    ctx.lineTo(92, 108);
    ctx.lineTo(54, 108);
    ctx.closePath();
    ctx.fill();

    // Neige / arêtes blanches
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(18, 48);
    ctx.lineTo(44, 6);
    ctx.lineTo(52, 46);
    ctx.stroke();

    scene.textures.addCanvas('l6_rock_ph', c);
  }

  // Particule ronde blanche pour les éclaboussures/bulles/étincelles
  if (!scene.textures.exists('l6_dot')) {
    const c = document.createElement('canvas');
    c.width = 16;
    c.height = 16;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(8, 8, 7, 0, Math.PI * 2);
    ctx.fill();
    scene.textures.addCanvas('l6_dot', c);
  }
}

function addL6DebugImageNote(scene, parentArr, filename, x, y) {
  if (!LEVEL6_DEBUG_SHORTCUTS) return null;
  const note = makeSharpText(scene, x, y, `[Image provisoire · future : ${filename}]`, {
    fontSize: '10px',
    color: '#c9d7ff',
    stroke: '#06050c',
    strokeThickness: 2
  }).setOrigin(1, 0).setScrollFactor(0).setDepth(35).setAlpha(0.7);
  if (Array.isArray(parentArr)) parentArr.push(note);
  return note;
}

// =========================================================
// SLIDES PLEIN ÉCRAN (IMAGE SEULE PUIS TEXTE AU CLIC)
// =========================================================
function clearL6TransitionBg(st) {
  if (!st) return;
  if (st.transitionBg && st.transitionBg.destroy) {
    try { st.transitionBg.destroy(); } catch (e) {}
  }
  st.transitionBg = null;

  if (Array.isArray(st.transitionExtras)) {
    st.transitionExtras.forEach((obj) => {
      try { if (obj && obj.destroy) obj.destroy(); } catch (e) {}
    });
  }
  st.transitionExtras = [];
}

function showL6TransitionBg(scene, st, texKey, fallbackLabel) {
  clearL6TransitionBg(st);
  const { w, h } = getL6ViewSize(scene);
  st.transitionExtras = [];

  if (texKey && hasValidL6Texture(scene, texKey)) {
    st.transitionBg = scene.add.image(w / 2, h / 2, texKey)
      .setDisplaySize(w, h)
      .setScrollFactor(0)
      .setDepth(27);
    return;
  }

  // Visuels provisoires stylisés pour les slides dont l'image n'est pas encore ajoutée
  const gfx = scene.add.graphics().setScrollFactor(0).setDepth(27);
  if (texKey === 'l6_slide4') {
    gfx.fillGradientStyle(0x0c1430, 0x0c1430, 0x2a3b68, 0x162442, 1);
    gfx.fillRect(0, 0, w, h);
    // Lune froide
    gfx.fillStyle(0xe8f4ff, 0.9);
    gfx.fillCircle(w * 0.78, h * 0.22, 34);
    gfx.fillStyle(0xc6e2ff, 0.16);
    gfx.fillCircle(w * 0.78, h * 0.22, 68);
    // Mer
    gfx.fillStyle(0x0e1d36, 1);
    gfx.fillRect(0, h * 0.62, w, h * 0.38);
    // Quai de bois
    gfx.fillStyle(0x3a261c, 1);
    gfx.fillRect(0, h * 0.64, w * 0.36, h * 0.08);
    // Navire fantôme en silhouette
    gfx.fillStyle(0x131826, 1);
    gfx.beginPath();
    gfx.moveTo(w * 0.44, h * 0.62);
    gfx.lineTo(w * 0.80, h * 0.62);
    gfx.lineTo(w * 0.74, h * 0.70);
    gfx.lineTo(w * 0.50, h * 0.70);
    gfx.closePath();
    gfx.fillPath();
    gfx.fillRect(w * 0.56, h * 0.34, 8, h * 0.28);
    gfx.fillRect(w * 0.68, h * 0.38, 7, h * 0.24);
    gfx.fillStyle(0x283652, 0.9);
    gfx.fillRect(w * 0.50, h * 0.37, w * 0.11, h * 0.17);
    gfx.fillRect(w * 0.63, h * 0.41, w * 0.09, h * 0.14);
    // Lanternes chaudes sur le quai et le bateau
    gfx.fillStyle(0xffcb66, 0.9);
    gfx.fillCircle(w * 0.18, h * 0.61, 6);
    gfx.fillCircle(w * 0.26, h * 0.61, 6);
    gfx.fillCircle(w * 0.77, h * 0.59, 5);
    // Titre ambiance
    const t = makeSharpText(scene, w / 2, h * 0.16, 'DÉPART DU PORT DE TERRARIA', {
      fontSize: '20px',
      fontStyle: 'bold',
      color: '#dce8ff',
      stroke: '#060a1c',
      strokeThickness: 4
    }).setOrigin(0.5).setScrollFactor(0).setDepth(28);
    st.transitionExtras.push(t);
  } else if (texKey === 'l6_triton') {
    gfx.fillGradientStyle(0x04243b, 0x04243b, 0x0d5478, 0x08344c, 1);
    gfx.fillRect(0, 0, w, h);
    // Halo cyan de Triton
    gfx.fillStyle(0x4ee6ff, 0.14);
    gfx.fillCircle(w / 2, h * 0.44, 150);
    gfx.fillStyle(0x9ff5ff, 0.18);
    gfx.fillCircle(w / 2, h * 0.44, 92);
    // Trident doré stylisé
    gfx.fillStyle(0xffdf7a, 0.95);
    gfx.fillRect(w / 2 - 5, h * 0.28, 10, h * 0.44);
    gfx.fillRect(w / 2 - 42, h * 0.28, 84, 9);
    gfx.fillRect(w / 2 - 42, h * 0.15, 9, h * 0.14);
    gfx.fillRect(w / 2 - 5, h * 0.11, 10, h * 0.18);
    gfx.fillRect(w / 2 + 33, h * 0.15, 9, h * 0.14);
    // Anneau lumineux
    gfx.lineStyle(4, 0x9ef7ff, 0.95);
    gfx.strokeCircle(w * 0.50, h * 0.52, 22);
    const t = makeSharpText(scene, w / 2, h * 0.80, 'LE ROI TRITON RECONNAÎT L\'ANNEAU DE DOLIOS', {
      fontSize: '18px',
      fontStyle: 'bold',
      color: '#c9f6ff',
      stroke: '#031524',
      strokeThickness: 4
    }).setOrigin(0.5).setScrollFactor(0).setDepth(28);
    st.transitionExtras.push(t);
  } else {
    gfx.fillStyle(0x0b0719, 1);
    gfx.fillRect(0, 0, w, h);
  }

  st.transitionBg = gfx;
  if (fallbackLabel) {
    addL6DebugImageNote(scene, st.transitionExtras, fallbackLabel, w - 12, 12);
  }
}

function waitForL6SlideInput(scene, st, onReveal, canTriggerFn) {
  if (!scene || !st) {
    if (typeof onReveal === 'function') onReveal();
    return;
  }

  if (typeof st.slideWaitCleanup === 'function') {
    try { st.slideWaitCleanup(); } catch (e) {}
    st.slideWaitCleanup = null;
  }

  const { h } = getL6ViewSize(scene);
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

  const isAllowed = () => (typeof canTriggerFn === 'function' ? canTriggerFn() : true);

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
    if (closed || !isLevel6Active(scene) || !isAllowed()) return;
    cleanup();
    if (typeof sfx !== 'undefined' && typeof sfx.blip === 'function') {
      try { sfx.blip(); } catch (e) {}
    }
    if (typeof onReveal === 'function') {
      if (scene.time) {
        scene.time.delayedCall(30, () => {
          if (isLevel6Active(scene) && isAllowed()) {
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
  st.tritonSlideActive = false;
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
    showL6TransitionBg(scene, st, slide.imageKey, slide.fallbackLabel);

    waitForL6SlideInput(
      scene,
      st,
      () => {
        if (!isLevel6Active(scene) || !st.introSlidesActive) return;
        if (typeof scene.startDialogue === 'function') {
          scene.startDialogue(slide.lines, () => showSlideAt(index + 1));
        } else {
          showSlideAt(index + 1);
        }
      },
      () => st.introSlidesActive
    );
  };

  showSlideAt(0);
}

function showL6TritonSlide(scene) {
  const st = scene && scene.levelState;
  if (!st || !isLevel6Active(scene)) return;

  clearL6PhaseObjects(scene, st);
  st.phase = 'triton_slide';
  st.tritonSlideActive = true;

  if (scene.player) {
    scene.player.setVelocity(0, 0);
    scene.player.setVisible(false);
    if (scene.player.body) scene.player.body.enable = false;
  }
  setL6ObjectiveBannerVisible(scene, false);

  showL6TransitionBg(scene, st, LEVEL6_TRITON_SLIDE.imageKey, LEVEL6_TRITON_SLIDE.fallbackLabel);

  waitForL6SlideInput(
    scene,
    st,
    () => {
      if (!isLevel6Active(scene) || !st.tritonSlideActive) return;
      const proceed = () => {
        clearL6TransitionBg(st);
        st.tritonSlideActive = false;
        startLevel6WillyPhase(scene);
      };
      if (typeof scene.startDialogue === 'function') {
        scene.startDialogue(LEVEL6_TRITON_SLIDE.lines, proceed);
      } else {
        proceed();
      }
    },
    () => st.tritonSlideActive
  );
}

// =========================================================
// UTILITAIRE DE FIN DE NIVEAU & PARTICULES
// =========================================================
function spawnL6Burst(scene, st, x, y, color, count = 10, speedMin = 60, speedMax = 210) {
  if (!scene || !hasValidL6Texture(scene, 'l6_dot')) return;
  for (let i = 0; i < count; i++) {
    const p = trackL6Obj(st, scene.add.image(x, y, 'l6_dot')
      .setTint(color)
      .setScale(Phaser.Math.FloatBetween(0.35, 0.9))
      .setScrollFactor(0)
      .setDepth(22));
    const ang = Phaser.Math.FloatBetween(0, Math.PI * 2);
    const spd = Phaser.Math.FloatBetween(speedMin, speedMax);
    const dur = Phaser.Math.Between(260, 520);
    scene.tweens.add({
      targets: p,
      x: x + Math.cos(ang) * spd * 0.45,
      y: y + Math.sin(ang) * spd * 0.45,
      alpha: 0,
      scale: 0.1,
      duration: dur,
      onComplete: () => {
        try { p.destroy(); } catch (e) {}
      }
    });
  }
}

function showL6RetryOverlay(scene, st, titleText, subtitleText, btnLabel, onRetry) {
  const { w, h } = getL6ViewSize(scene);
  const bg = trackL6Obj(st, scene.add.rectangle(w / 2, h / 2, w, h, 0x05030d, 0.72)
    .setScrollFactor(0).setDepth(45));
  const title = trackL6Obj(st, makeSharpText(scene, w / 2, h * 0.36, titleText, {
    fontSize: '26px',
    fontStyle: 'bold',
    color: '#ff96a6',
    stroke: '#09030f',
    strokeThickness: 5
  }).setOrigin(0.5).setScrollFactor(0).setDepth(46));

  const sub = trackL6Obj(st, makeSharpText(scene, w / 2, h * 0.47, subtitleText, {
    fontSize: '14px',
    color: '#e6e0ff',
    align: 'center'
  }).setOrigin(0.5).setScrollFactor(0).setDepth(46));

  const btnW = 240;
  const btnH = 44;
  const btnBg = trackL6Obj(st, scene.add.rectangle(w / 2, h * 0.62, btnW, btnH, 0x5c36c4, 1)
    .setStrokeStyle(2, 0xd8cbff, 0.95)
    .setScrollFactor(0)
    .setDepth(46)
    .setInteractive({ useHandCursor: true }));
  const btnTxt = trackL6Obj(st, makeSharpText(scene, w / 2, h * 0.62, btnLabel, {
    fontSize: '15px',
    fontStyle: 'bold',
    color: '#ffffff'
  }).setOrigin(0.5).setScrollFactor(0).setDepth(47));

  let triggered = false;
  const go = () => {
    if (triggered || !isLevel6Active(scene)) return;
    triggered = true;
    playL6Tone(420, 620, 0.12, 'triangle', 0.08);
    if (typeof onRetry === 'function') onRetry();
  };

  btnBg.on('pointerdown', go);
  const onKey = (e) => {
    if (e.code === 'Space' || e.code === 'Enter') {
      e.preventDefault();
      go();
    }
  };
  window.addEventListener('keydown', onKey);
  trackL6Cleanup(st, () => window.removeEventListener('keydown', onKey));

  // Garde les variables référencées proprement
  void bg; void title; void sub; void btnTxt;
}

function finishLevel6(scene) {
  const st = scene && scene.levelState;
  if (!scene || (st && st._levelFinished)) return;
  if (st) st._levelFinished = true;
  scene.isLeavingScene = true;
  stopL6Music(scene);
  setL6ObjectiveBannerVisible(scene, true);

  if (typeof scene.triggerVictory === 'function') {
    scene.triggerVictory();
  } else if (typeof scene.onVictory === 'function') {
    scene.onVictory();
  } else if (typeof scene.winLevel === 'function') {
    scene.winLevel();
  } else if (scene.scene && typeof scene.scene.start === 'function') {
    scene.scene.start('VictoryScene', {
      levelId: 'level6',
      id: 'level6',
      levelConfig: scene.levelConfig,
      lives: typeof scene.lives === 'number' ? scene.lives : 3,
      maxLives: 3
    });
  }
}

// =========================================================
// PHASE 1 — COMBAT : CÉLÈS VS LE KRAKEN (SUR LE PONT)
// =========================================================
function drawL6DeckFallback(scene, st, w, h, floorY) {
  const bg = trackL6Obj(st, scene.add.graphics().setScrollFactor(0).setDepth(-8));
  // Ciel d'orage
  bg.fillGradientStyle(0x090a1d, 0x090a1d, 0x1e2c52, 0x121933, 1);
  bg.fillRect(0, 0, w, floorY);
  // Lune voilée
  bg.fillStyle(0xdde9ff, 0.85);
  bg.fillCircle(w * 0.25, h * 0.20, 30);
  bg.fillStyle(0x88b4ff, 0.14);
  bg.fillCircle(w * 0.25, h * 0.20, 62);
  // Vagues sombres au fond
  bg.fillStyle(0x0d213d, 1);
  bg.fillRect(0, floorY - 125, w, 125);
  bg.fillStyle(0x16355c, 0.9);
  for (let x = -20; x < w + 60; x += 64) {
    bg.fillEllipse(x + 28, floorY - 120, 82, 20);
  }
  // Mât & cordages
  bg.fillStyle(0x2a1b14, 1);
  bg.fillRect(190, 20, 18, floorY - 40);
  bg.fillRect(92, 92, 214, 10);
  bg.fillStyle(0x252d44, 0.72);
  bg.beginPath();
  bg.moveTo(106, 102);
  bg.lineTo(292, 102);
  bg.lineTo(270, 224);
  bg.lineTo(124, 214);
  ctxStrokeArc();
  bg.closePath();
  bg.fillPath();
  function ctxStrokeArc() {}
  // Rambarde du pont
  bg.fillStyle(0x472d1f, 1);
  bg.fillRect(0, floorY - 52, w * 0.72, 10);
  for (let rx = 24; rx < w * 0.72; rx += 56) {
    bg.fillRect(rx, floorY - 52, 8, 52);
  }
  // Plancher du pont
  bg.fillStyle(0x3a2419, 1);
  bg.fillRect(0, floorY, w, h - floorY);
  bg.fillStyle(0x523424, 1);
  bg.fillRect(0, floorY, w, 8);
  bg.lineStyle(1.5, 0x24140d, 0.85);
  for (let px = 0; px < w; px += 48) {
    bg.beginPath();
    bg.moveTo(px, floorY);
    bg.lineTo(px - 12, h);
    bg.strokePath();
  }
  addL6DebugImageNote(scene, st.phaseObjects, 'pont_bateau.jpeg + kraken.png', w - 12, 12);
}

function updateL6KrakenHud(st) {
  if (!st || !st.p1Hud) return;
  const ratio = Phaser.Math.Clamp(st.p1KrakenHp / st.p1KrakenMaxHp, 0, 1);
  if (st.p1Hud.hpFill) {
    st.p1Hud.hpFill.setSize(Math.max(0, st.p1Hud.barW * ratio), st.p1Hud.barH);
  }
  if (st.p1Hud.hpText) {
    st.p1Hud.hpText.setText(`KRAKEN  ·  ${Math.max(0, Math.ceil(st.p1KrakenHp))} / ${st.p1KrakenMaxHp}`);
  }
  if (Array.isArray(st.p1Hud.hearts)) {
    st.p1Hud.hearts.forEach((hObj, idx) => {
      hObj.setText(idx < st.p1Hearts ? '♥' : '♡');
      hObj.setColor(idx < st.p1Hearts ? '#ff5c7c' : '#635675');
    });
  }
}

function fireCelesKrakenBolt(scene, isUltimate = false) {
  const st = scene && scene.levelState;
  if (!st || st.phase !== 'kraken' || st.p1Failed || st.p1Defeated) return;
  if (!scene.player || scene.dialogueActive || scene.isPaused) return;

  const now = performance.now();
  if (isUltimate) {
    if (now - (st.p1LastUltMs || 0) < 4200) return;
    st.p1LastUltMs = now;
  } else {
    if (now - (st.p1LastShotMs || 0) < 260) return;
    st.p1LastShotMs = now;
  }

  // Joue l'animation / SFX standard de Célès si disponible
  try {
    if (typeof HeroCombat !== 'undefined' && typeof HeroCombat.performAttack === 'function') {
      HeroCombat.performAttack(scene, null, null);
    }
  } catch (e) {}

  const px = scene.player.x + 26;
  const py = scene.player.y - 38;

  if (isUltimate) {
    playL6Tone(260, 740, 0.25, 'sawtooth', 0.08);
    [-16, 0, 16].forEach((offsetY) => {
      const bolt = trackL6Obj(st, scene.add.ellipse(px, py + offsetY, 34, 14, 0x7ef2ff, 0.95)
        .setStrokeStyle(2, 0xffffff, 1)
        .setScrollFactor(0)
        .setDepth(16));
      st.p1Bolts.push({ obj: bolt, vx: 660, vy: offsetY * 1.4, dmg: 16, ult: true });
    });
    if (scene.cameras && scene.cameras.main) scene.cameras.main.shake(140, 0.006);
  } else {
    playL6Tone(460, 680, 0.09, 'triangle', 0.055);
    const bolt = trackL6Obj(st, scene.add.ellipse(px, py, 24, 10, 0xb5e2ff, 0.95)
      .setStrokeStyle(2, 0x62b6ff, 0.95)
      .setScrollFactor(0)
      .setDepth(16));
    st.p1Bolts.push({ obj: bolt, vx: 620, vy: 0, dmg: 14, ult: false });
  }
}

function damageL6Kraken(scene, st, dmg, hitX, hitY) {
  if (!st || st.p1Defeated) return;
  st.p1KrakenHp = Math.max(0, st.p1KrakenHp - dmg);
  updateL6KrakenHud(st);
  spawnL6Burst(scene, st, hitX, hitY, 0x8be9ff, 8, 50, 160);
  playL6Tone(190, 95, 0.1, 'square', 0.05);

  if (st.p1KrakenSprite) {
    if (typeof st.p1KrakenSprite.setTint === 'function') {
      st.p1KrakenSprite.setTint(0xff9eb5);
      const t = scene.time.delayedCall(90, () => {
        if (st.p1KrakenSprite && st.p1KrakenSprite.active && typeof st.p1KrakenSprite.clearTint === 'function') {
          st.p1KrakenSprite.clearTint();
        }
      });
      trackL6Timer(st, t);
    }
    st.p1KrakenHitShake = 0.14;
  }

  if (st.p1KrakenHp <= 0) {
    st.p1Defeated = true;
    // Nettoie les attaques en cours
    st.p1Hazards.forEach((hz) => {
      try { if (hz.obj && hz.obj.destroy) hz.obj.destroy(); } catch (e) {}
      try { if (hz.warn && hz.warn.destroy) hz.warn.destroy(); } catch (e) {}
    });
    st.p1Hazards = [];
    st.p1Bolts.forEach((b) => {
      try { if (b.obj && b.obj.destroy) b.obj.destroy(); } catch (e) {}
    });
    st.p1Bolts = [];

    if (scene.cameras && scene.cameras.main) scene.cameras.main.shake(420, 0.015);
    playL6Tone(140, 48, 0.55, 'sawtooth', 0.1);
    spawnL6Burst(scene, st, st.p1KrakenBaseX, st.p1KrakenBaseY - 70, 0xffd166, 22, 80, 260);

    if (st.p1KrakenSprite) {
      scene.tweens.add({
        targets: st.p1KrakenSprite,
        y: st.p1KrakenBaseY + 260,
        alpha: 0.25,
        duration: 1100,
        ease: 'Sine.easeIn'
      });
    }

    trackL6Timer(st, scene.time.delayedCall(1250, () => {
      if (isLevel6Active(scene) && st.phase === 'kraken') {
        showL6TritonSlide(scene);
      }
    }));
  }
}

function damageL6Celes(scene, st) {
  if (!st || st.p1InvulnTimer > 0 || st.p1Defeated || st.p1Failed) return;
  st.p1Hearts = Math.max(0, st.p1Hearts - 1);
  st.p1InvulnTimer = 1.35;
  updateL6KrakenHud(st);
  playL6Tone(150, 65, 0.22, 'sawtooth', 0.11);

  if (scene.cameras && scene.cameras.main) scene.cameras.main.shake(240, 0.013);
  if (scene.player) {
    spawnL6Burst(scene, st, scene.player.x, scene.player.y - 36, 0xff5c7c, 12, 60, 180);
    if (typeof scene.player.setTint === 'function') {
      scene.player.setTint(0xff6b81);
      trackL6Timer(st, scene.time.delayedCall(180, () => {
        if (scene.player && scene.player.active && typeof scene.player.clearTint === 'function') {
          scene.player.clearTint();
        }
      }));
    }
  }

  if (st.p1Hearts <= 0) {
    st.p1Failed = true;
    showL6RetryOverlay(
      scene,
      st,
      'CÉLÈS A ÉTÉ TOUCHÉE…',
      'Esquive les tentacules et les jets d\'encre, puis contre-attaque !',
      '↻ RECOMMENCER',
      () => startLevel6KrakenPhase(scene, false)
    );
  }
}

function spawnL6KrakenAttack(scene, st) {
  const { w } = getL6ViewSize(scene);
  const floorY = scene.floorY || 424;
  const enraged = st.p1KrakenHp <= st.p1KrakenMaxHp * 0.5;
  const pick = Phaser.Math.Between(0, 2);

  if (pick === 0) {
    // 1. Frappe verticale de tentacule sur la position actuelle de Célès
    const targetX = scene.player ? Phaser.Math.Clamp(scene.player.x, 70, w - 260) : 200;
    const warn = trackL6Obj(st, scene.add.rectangle(targetX, floorY - 120, 52, 240, 0xff3b5c, 0.22)
      .setStrokeStyle(2, 0xff6b88, 0.9)
      .setScrollFactor(0)
      .setDepth(8));
    const exclam = trackL6Obj(st, makeSharpText(scene, targetX, floorY - 210, '!', {
      fontSize: '28px',
      fontStyle: 'bold',
      color: '#ffeb66',
      stroke: '#30050e',
      strokeThickness: 4
    }).setOrigin(0.5).setScrollFactor(0).setDepth(9));

    st.p1Hazards.push({
      kind: 'slam',
      x: targetX,
      y: floorY,
      state: 'warn',
      timer: enraged ? 0.68 : 0.85,
      warn,
      exclam,
      obj: null
    });
  } else if (pick === 1) {
    // 2. Balayage bas à sauter
    const warn = trackL6Obj(st, scene.add.rectangle(w * 0.42, floorY - 20, w * 0.78, 32, 0xff3b5c, 0.22)
      .setStrokeStyle(2, 0xff6b88, 0.85)
      .setScrollFactor(0)
      .setDepth(8));
    const arrow = trackL6Obj(st, makeSharpText(scene, w * 0.62, floorY - 24, '◄ SAUTE !', {
      fontSize: '14px',
      fontStyle: 'bold',
      color: '#ffe66d',
      stroke: '#30050e',
      strokeThickness: 3
    }).setOrigin(0.5).setScrollFactor(0).setDepth(9));

    st.p1Hazards.push({
      kind: 'sweep',
      x: w + 120,
      y: floorY - 22,
      vx: enraged ? -520 : -430,
      state: 'warn',
      timer: enraged ? 0.68 : 0.82,
      warn,
      exclam: arrow,
      obj: null
    });
  } else {
    // 3. Orbes d'encre violette
    const count = enraged ? 3 : 2;
    for (let i = 0; i < count; i++) {
      trackL6Timer(st, scene.time.delayedCall(i * 320, () => {
        if (!isLevel6Active(scene) || st.phase !== 'kraken' || st.p1Defeated || st.p1Failed || scene.isPaused) return;
        const startX = st.p1KrakenBaseX - 64;
        const startY = st.p1KrakenBaseY - 125 + (i % 2) * 32;
        const targetY = i % 2 === 0 ? floorY - 28 : floorY - 78;
        const orb = trackL6Obj(st, scene.add.circle(startX, startY, 13, 0x9b2fae, 0.95)
          .setStrokeStyle(2.5, 0xff9ef0, 1)
          .setScrollFactor(0)
          .setDepth(14));
        const dx = (scene.player ? scene.player.x : 160) - startX;
        const dy = targetY - startY;
        const len = Math.max(1, Math.hypot(dx, dy));
        const spd = enraged ? 330 : 275;
        st.p1Hazards.push({
          kind: 'orb',
          x: startX,
          y: startY,
          vx: (dx / len) * spd,
          vy: (dy / len) * spd * 0.65,
          state: 'active',
          timer: 4.5,
          obj: orb
        });
        playL6Tone(220, 140, 0.12, 'sine', 0.05);
      }));
    }
  }
}

function startLevel6KrakenPhase(scene, withIntroDialogue = true) {
  const st = scene && scene.levelState;
  if (!st || !isLevel6Active(scene)) return;

  clearL6TransitionBg(st);
  clearL6PhaseObjects(scene, st);

  const { w, h } = getL6ViewSize(scene);
  const floorY = scene.floorY || 424;

  st.introSlidesActive = false;
  st.tritonSlideActive = false;
  st.phase = 'kraken';
  st.selectedHero = 'celes';
  st.heroChosen = true;
  st.p1KrakenMaxHp = 220;
  st.p1KrakenHp = 220;
  st.p1Hearts = 3;
  st.p1InvulnTimer = 0;
  st.p1AttackTimer = 1.6;
  st.p1Bolts = [];
  st.p1Hazards = [];
  st.p1Defeated = false;
  st.p1Failed = false;
  st.p1KrakenHitShake = 0;
  st.p1LastShotMs = 0;
  st.p1LastUltMs = 0;

  setL6ObjectiveBannerVisible(scene, false);
  playL6Music(scene);

  const cam = scene.cameras && scene.cameras.main;
  if (cam) {
    cam.stopFollow();
    cam.setScroll(0, 0);
  }

  // Décor du pont du bateau
  if (hasValidL6Texture(scene, 'l6_deck_bg')) {
    trackL6Obj(st, scene.add.image(w / 2, h / 2, 'l6_deck_bg')
      .setDisplaySize(w, h)
      .setScrollFactor(0)
      .setDepth(-8));
  } else {
    drawL6DeckFallback(scene, st, w, h, floorY);
  }

  // Lignes de pluie légères pour l'ambiance tempête
  for (let i = 0; i < 20; i++) {
    const rx = Phaser.Math.Between(0, w);
    const ry = Phaser.Math.Between(0, h);
    const rain = trackL6Obj(st, scene.add.rectangle(rx, ry, 2, 16, 0xbfdfff, 0.25)
      .setAngle(14)
      .setScrollFactor(0)
      .setDepth(5));
    scene.tweens.add({
      targets: rain,
      x: rx - 70,
      y: ry + 260,
      repeat: -1,
      duration: Phaser.Math.Between(480, 820)
    });
  }

  // Kraken à droite
  const krakenTex = hasValidL6Texture(scene, 'l6_kraken') ? 'l6_kraken' : 'l6_kraken_ph';
  st.p1KrakenBaseX = w - 125;
  st.p1KrakenBaseY = floorY + 26;
  const kraken = trackL6Obj(st, scene.add.image(st.p1KrakenBaseX, st.p1KrakenBaseY, krakenTex)
    .setOrigin(0.5, 1)
    .setScrollFactor(0)
    .setDepth(10));
  // Ajuste à une belle taille de boss (~280 px de haut)
  if (kraken.height > 0) {
    const s = 280 / kraken.height;
    kraken.setScale(s);
  }
  st.p1KrakenSprite = kraken;

  // Positionne Célès sur le pont
  if (scene.player) {
    scene.player.setVisible(true);
    scene.player.setAlpha(1);
    scene.player.setOrigin(0.5, 1);
    scene.player.setPosition(140, floorY);
    scene.player.setVelocity(0, 0);
    if (scene.player.body) scene.player.body.enable = true;
  }

  // HUD Boss en haut au centre
  const barW = 340;
  const barH = 16;
  const barX = w / 2;
  const barY = 44;
  trackL6Obj(st, scene.add.rectangle(barX, barY, barW + 8, barH + 8, 0x0b0719, 0.85)
    .setStrokeStyle(2, 0xb89cff, 0.9)
    .setScrollFactor(0)
    .setDepth(32));
  const hpFill = trackL6Obj(st, scene.add.rectangle(barX - barW / 2, barY, barW, barH, 0xff476f, 1)
    .setOrigin(0, 0.5)
    .setScrollFactor(0)
    .setDepth(33));
  const hpText = trackL6Obj(st, makeSharpText(scene, barX, barY - 20, 'KRAKEN', {
    fontSize: '12px',
    fontStyle: 'bold',
    color: '#ffe6ea',
    stroke: '#0b0719',
    strokeThickness: 3
  }).setOrigin(0.5).setScrollFactor(0).setDepth(33));

  // Cœurs de la Phase 1 en bas à gauche (ne gêne pas le HUD en haut)
  const hearts = [];
  for (let i = 0; i < 3; i++) {
    const hObj = trackL6Obj(st, makeSharpText(scene, 26 + i * 26, h - 24, '♥', {
      fontSize: '22px',
      color: '#ff5c7c',
      stroke: '#0b0719',
      strokeThickness: 3
    }).setOrigin(0, 0.5).setScrollFactor(0).setDepth(33));
    hearts.push(hObj);
  }

  trackL6Obj(st, makeSharpText(scene, w - 18, h - 22, 'Attaquer : Action / Clic · Esquiver : Flèches / Saut', {
    fontSize: '11px',
    fontStyle: 'bold',
    color: '#e0d6ff',
    stroke: '#0b0719',
    strokeThickness: 3
  }).setOrigin(1, 0.5).setScrollFactor(0).setDepth(33));

  st.p1Hud = { barW, barH, hpFill, hpText, hearts };
  updateL6KrakenHud(st);

  // Clic sur la zone de jeu = tir de Célès (en plus du bouton Action normal)
  const onP1PointerDown = (pointer, currentlyOver) => {
    if (st.phase !== 'kraken' || scene.isPaused || scene.dialogueActive || st.p1Failed || st.p1Defeated) return;
    if (currentlyOver && currentlyOver.length > 0) return;
    fireCelesKrakenBolt(scene, false);
  };
  if (scene.input) scene.input.on('pointerdown', onP1PointerDown);
  trackL6Cleanup(st, () => {
    if (scene.input) scene.input.off('pointerdown', onP1PointerDown);
  });

  // Courte intro dialoguée
  if (withIntroDialogue && typeof scene.startDialogue === 'function') {
    scene.startDialogue([
      {
        speaker: '',
        portraitKey: null,
        portraitFrame: null,
        noPortrait: true,
        color: '#b8e6ff',
        text: "Au cœur des Eaux interdites, le chant envoûtant des sirènes retentit soudain ! Timio, pris dans leur emprise, glisse par-dessus bord…"
      },
      {
        speaker: 'Célès',
        portraitKey: null,
        portraitFrame: null,
        noPortrait: true,
        color: '#ffd4eb',
        text: "Timio ! Accroche-toi ! — Et voilà qu'un Kraken géant surgit des flots… Je vais devoir le repousser !"
      }
    ]);
  }
}

function updateLevel6Kraken(scene, st, time, dt) {
  const { w } = getL6ViewSize(scene);
  const floorY = scene.floorY || 424;

  // Contraintes & clignotement d'invulnérabilité de Célès
  if (scene.player) {
    if (scene.player.originY !== 1) scene.player.setOrigin(0.5, 1);
    const clampedX = Phaser.Math.Clamp(scene.player.x, 48, Math.min(w - 220, 560));
    if (scene.player.x !== clampedX) scene.player.x = clampedX;

    if (st.p1InvulnTimer > 0) {
      st.p1InvulnTimer = Math.max(0, st.p1InvulnTimer - dt);
      scene.player.setAlpha(Math.floor(st.p1InvulnTimer * 18) % 2 === 0 ? 0.35 : 1);
    } else if (scene.player.alpha !== 1) {
      scene.player.setAlpha(1);
    }
  }

  // Respiration du Kraken
  if (st.p1KrakenSprite && !st.p1Defeated) {
    const shakeX = st.p1KrakenHitShake > 0 ? Math.sin(time * 0.08) * 7 : 0;
    if (st.p1KrakenHitShake > 0) st.p1KrakenHitShake = Math.max(0, st.p1KrakenHitShake - dt);
    st.p1KrakenSprite.x = st.p1KrakenBaseX + shakeX;
    st.p1KrakenSprite.y = st.p1KrakenBaseY + Math.sin(time * 0.0025) * 9;
  }

  if (st.p1Defeated || st.p1Failed) return;

  // Mise à jour des tirs de Célès
  const kLeft = st.p1KrakenBaseX - 95;
  const kRight = st.p1KrakenBaseX + 95;
  const kTop = st.p1KrakenBaseY - 265;
  const kBot = st.p1KrakenBaseY;

  for (let i = st.p1Bolts.length - 1; i >= 0; i--) {
    const b = st.p1Bolts[i];
    if (!b || !b.obj || !b.obj.active) {
      st.p1Bolts.splice(i, 1);
      continue;
    }
    b.obj.x += b.vx * dt;
    b.obj.y += b.vy * dt;

    if (b.obj.x >= kLeft && b.obj.x <= kRight && b.obj.y >= kTop && b.obj.y <= kBot) {
      const hx = b.obj.x;
      const hy = b.obj.y;
      try { b.obj.destroy(); } catch (e) {}
      st.p1Bolts.splice(i, 1);
      damageL6Kraken(scene, st, b.dmg, hx, hy);
      continue;
    }

    if (b.obj.x > w + 60) {
      try { b.obj.destroy(); } catch (e) {}
      st.p1Bolts.splice(i, 1);
    }
  }

  // Programmation des attaques du Kraken
  st.p1AttackTimer -= dt;
  if (st.p1AttackTimer <= 0) {
    spawnL6KrakenAttack(scene, st);
    st.p1AttackTimer = st.p1KrakenHp <= st.p1KrakenMaxHp * 0.5 ? 2.05 : 2.65;
  }

  // Boîte de collision de Célès (légèrement indulgente)
  const pRect = scene.player
    ? new Phaser.Geom.Rectangle(scene.player.x - 16, scene.player.y - 60, 32, 56)
    : null;

  // Mise à jour des dangers du Kraken
  for (let i = st.p1Hazards.length - 1; i >= 0; i--) {
    const hz = st.p1Hazards[i];
    hz.timer -= dt;

    if (hz.kind === 'slam') {
      if (hz.state === 'warn' && hz.timer <= 0) {
        if (hz.warn) { try { hz.warn.destroy(); } catch (e) {} hz.warn = null; }
        if (hz.exclam) { try { hz.exclam.destroy(); } catch (e) {} hz.exclam = null; }
        const tKey = hasValidL6Texture(scene, 'l6_tentacle') ? 'l6_tentacle' : 'l6_tentacle_ph';
        hz.obj = trackL6Obj(st, scene.add.image(hz.x, floorY - 300, tKey)
          .setOrigin(0.5, 1)
          .setDisplaySize(54, 240)
          .setScrollFactor(0)
          .setDepth(14));
        scene.tweens.add({ targets: hz.obj, y: floorY + 6, duration: 110, ease: 'Quad.easeIn' });
        if (scene.cameras && scene.cameras.main) scene.cameras.main.shake(150, 0.008);
        playL6Tone(120, 48, 0.18, 'triangle', 0.09);
        spawnL6Burst(scene, st, hz.x, floorY - 12, 0xc9ebff, 8, 50, 140);
        hz.state = 'active';
        hz.timer = 0.42;
      } else if (hz.state === 'active') {
        if (pRect && hz.timer > 0.12 && hz.obj) {
          const hRect = new Phaser.Geom.Rectangle(hz.x - 20, floorY - 210, 40, 210);
          if (Phaser.Geom.Intersects.RectangleToRectangle(pRect, hRect)) {
            damageL6Celes(scene, st);
          }
        }
        if (hz.timer <= 0) {
          if (hz.obj) { try { hz.obj.destroy(); } catch (e) {} }
          st.p1Hazards.splice(i, 1);
        }
      }
    } else if (hz.kind === 'sweep') {
      if (hz.state === 'warn' && hz.timer <= 0) {
        if (hz.warn) { try { hz.warn.destroy(); } catch (e) {} hz.warn = null; }
        if (hz.exclam) { try { hz.exclam.destroy(); } catch (e) {} hz.exclam = null; }
        const tKey = hasValidL6Texture(scene, 'l6_tentacle') ? 'l6_tentacle' : 'l6_tentacle_ph';
        hz.obj = trackL6Obj(st, scene.add.image(hz.x, hz.y, tKey)
          .setOrigin(0.5, 0.5)
          .setAngle(-90)
          .setDisplaySize(32, 165)
          .setScrollFactor(0)
          .setDepth(14));
        playL6Tone(160, 75, 0.22, 'sawtooth', 0.06);
        hz.state = 'active';
        hz.timer = 3.0;
      } else if (hz.state === 'active') {
        hz.x += hz.vx * dt;
        if (hz.obj) hz.obj.x = hz.x;
        if (pRect) {
          const hRect = new Phaser.Geom.Rectangle(hz.x - 74, hz.y - 12, 148, 24);
          if (Phaser.Geom.Intersects.RectangleToRectangle(pRect, hRect)) {
            damageL6Celes(scene, st);
          }
        }
        if (hz.x < -160 || hz.timer <= 0) {
          if (hz.obj) { try { hz.obj.destroy(); } catch (e) {} }
          st.p1Hazards.splice(i, 1);
        }
      }
    } else if (hz.kind === 'orb') {
      hz.x += hz.vx * dt;
      hz.y += hz.vy * dt;
      if (hz.obj) {
        hz.obj.x = hz.x;
        hz.obj.y = hz.y;
      }
      if (pRect) {
        const hRect = new Phaser.Geom.Rectangle(hz.x - 10, hz.y - 10, 20, 20);
        if (Phaser.Geom.Intersects.RectangleToRectangle(pRect, hRect)) {
          try { if (hz.obj) hz.obj.destroy(); } catch (e) {}
          st.p1Hazards.splice(i, 1);
          damageL6Celes(scene, st);
          continue;
        }
      }
      if (hz.x < -40 || hz.y > floorY + 20 || hz.timer <= 0) {
        try { if (hz.obj) hz.obj.destroy(); } catch (e) {}
        st.p1Hazards.splice(i, 1);
      }
    }
  }
}

// =========================================================
// PHASE 2 — TIMIO SUR LE DOS DE WILLY L'ORQUE (SAUTER LES ROCHERS)
// =========================================================
function drawL6ArcticFallback(scene, st, w, h, waterY) {
  const sky = trackL6Obj(st, scene.add.graphics().setScrollFactor(0).setDepth(-10));
  sky.fillGradientStyle(0x061028, 0x061028, 0x163963, 0x0e2342, 1);
  sky.fillRect(0, 0, w, waterY);

  // Aurore boréale douce
  sky.fillStyle(0x4bf5c5, 0.14);
  sky.fillEllipse(w * 0.35, waterY * 0.32, 420, 72);
  sky.fillStyle(0x6eb8ff, 0.12);
  sky.fillEllipse(w * 0.68, waterY * 0.24, 360, 56);

  // Étoiles
  sky.fillStyle(0xeaf6ff, 0.75);
  for (let i = 0; i < 28; i++) {
    sky.fillCircle(Phaser.Math.Between(12, w - 12), Phaser.Math.Between(12, waterY - 80), Phaser.Math.FloatBetween(1, 2.2));
  }

  // Glaciers lointains défilants (parallaxe)
  st.p2Peaks = [];
  for (let i = 0; i < 4; i++) {
    const g = trackL6Obj(st, scene.add.graphics().setScrollFactor(0).setDepth(-6));
    g.fillStyle(0x214c78, 0.85);
    g.beginPath();
    g.moveTo(0, waterY);
    g.lineTo(110, waterY - 90 - (i % 2) * 30);
    g.lineTo(240, waterY);
    g.closePath();
    g.fillPath();
    g.fillStyle(0xb9e7ff, 0.35);
    g.beginPath();
    g.moveTo(110, waterY - 90 - (i % 2) * 30);
    g.lineTo(155, waterY - 38);
    g.lineTo(115, waterY - 34);
    g.closePath();
    g.fillPath();
    g.x = i * 260;
    st.p2Peaks.push(g);
  }

  // Océan glacé
  const sea = trackL6Obj(st, scene.add.graphics().setScrollFactor(0).setDepth(-4));
  sea.fillGradientStyle(0x0c3c61, 0x0c3c61, 0x05182b, 0x05182b, 1);
  sea.fillRect(0, waterY, w, h - waterY);

  addL6DebugImageNote(scene, st.phaseObjects, 'mer_glaces.jpeg + timio_orque.png + rocher_glace.png', w - 12, 12);
}

function updateL6WillyHud(st) {
  if (!st || !st.p2Hud) return;
  const pct = Phaser.Math.Clamp(st.p2ElapsedMs / LEVEL6_WILLY_DURATION_MS, 0, 1);
  if (st.p2Hud.progFill) {
    st.p2Hud.progFill.setSize(Math.max(0, st.p2Hud.barW * pct), st.p2Hud.barH);
  }
  if (st.p2Hud.progIcon) {
    st.p2Hud.progIcon.x = st.p2Hud.barX - st.p2Hud.barW / 2 + st.p2Hud.barW * pct;
  }
  if (st.p2Hud.pctText) {
    st.p2Hud.pctText.setText(`ROYAUME DES GLACES  ·  ${Math.round(pct * 100)}%`);
  }
  if (Array.isArray(st.p2Hud.hearts)) {
    st.p2Hud.hearts.forEach((hObj, idx) => {
      hObj.setText(idx < st.p2Hearts ? '♥' : '♡');
      hObj.setColor(idx < st.p2Hearts ? '#ff5c7c' : '#635675');
    });
  }
}

function triggerL6WillyJump(scene) {
  const st = scene && scene.levelState;
  if (!st || st.phase !== 'willy' || st.p2Failed || st.p2Drowning || scene.isPaused || scene.dialogueActive) return;
  st.p2JumpBuffer = 0.14;
}

function spawnL6WillyObstacle(scene, st) {
  const { w } = getL6ViewSize(scene);
  const progress = st.p2ElapsedMs / LEVEL6_WILLY_DURATION_MS;
  const rockTex = hasValidL6Texture(scene, 'l6_rock') ? 'l6_rock' : 'l6_rock_ph';
  const tall = progress > 0.25 && Math.random() < 0.42;
  const height = tall ? Phaser.Math.Between(72, 86) : Phaser.Math.Between(50, 64);
  const width = tall ? Phaser.Math.Between(56, 68) : Phaser.Math.Between(46, 56);

  const rock = trackL6Obj(st, scene.add.image(w + 70, st.p2WaterY + 18, rockTex)
    .setOrigin(0.5, 1)
    .setDisplaySize(width, height)
    .setScrollFactor(0)
    .setDepth(11));
  st.p2Obstacles.push({ obj: rock, x: w + 70, w: width, h: height, isFinal: false });

  // Petit duo de rochers bas après 40% pour varier le rythme (franchissable en un seul saut)
  if (!tall && progress > 0.4 && Math.random() < 0.3) {
    const rock2 = trackL6Obj(st, scene.add.image(w + 114, st.p2WaterY + 18, rockTex)
      .setOrigin(0.5, 1)
      .setDisplaySize(44, 48)
      .setScrollFactor(0)
      .setDepth(11));
    st.p2Obstacles.push({ obj: rock2, x: w + 114, w: 44, h: 48, isFinal: false });
  }
}

function startLevel6WillyDrowning(scene, st) {
  if (st.p2Drowning) return;
  st.p2Drowning = true;

  const { w, h } = getL6ViewSize(scene);
  if (scene.cameras && scene.cameras.main) scene.cameras.main.shake(480, 0.018);
  playL6Tone(150, 42, 0.6, 'sawtooth', 0.11);
  spawnL6Burst(scene, st, st.p2WillyX + 24, st.p2WillyY - 26, 0xe8f8ff, 26, 90, 290);

  // Petite silhouette de Timio éjectée dans l'eau
  const ejected = trackL6Obj(st, scene.add.circle(st.p2WillyX, st.p2WillyY - 40, 12, 0x2d4a8a, 1)
    .setStrokeStyle(2, 0xff6b6b, 1)
    .setScrollFactor(0)
    .setDepth(15));
  scene.tweens.add({
    targets: ejected,
    x: st.p2WillyX + 120,
    y: st.p2WaterY + 85,
    alpha: 0,
    duration: 950,
    ease: 'Quad.easeIn'
  });

  if (st.p2WillySprite) {
    scene.tweens.add({
      targets: st.p2WillySprite,
      angle: -22,
      y: st.p2WaterY + 42,
      alpha: 0.4,
      duration: 900
    });
  }

  // Voile bleu abyssal + bulles
  const fade = trackL6Obj(st, scene.add.rectangle(w / 2, h / 2, w, h, 0x031126, 0)
    .setScrollFactor(0)
    .setDepth(38));
  scene.tweens.add({
    targets: fade,
    alpha: 0.92,
    duration: 1350,
    ease: 'Sine.easeInOut'
  });

  for (let i = 0; i < 14; i++) {
    const bx = Phaser.Math.Between(w * 0.2, w * 0.8);
    const bubble = trackL6Obj(st, scene.add.circle(bx, h + 20, Phaser.Math.Between(4, 10), 0xaee8ff, 0.45)
      .setStrokeStyle(1.5, 0xffffff, 0.65)
      .setScrollFactor(0)
      .setDepth(39));
    scene.tweens.add({
      targets: bubble,
      y: -30,
      x: bx + Phaser.Math.Between(-25, 25),
      duration: Phaser.Math.Between(1000, 1700),
      delay: Phaser.Math.Between(0, 450)
    });
  }

  trackL6Timer(st, scene.time.delayedCall(1500, () => {
    if (!isLevel6Active(scene) || st.phase !== 'willy') return;
    const goRcp = () => startLevel6RcpPhase(scene);
    if (typeof scene.startDialogue === 'function') {
      scene.startDialogue([
        {
          speaker: '',
          portraitKey: null,
          portraitFrame: null,
          noPortrait: true,
          color: '#a8d8ff',
          text: "À l'approche du rivage gelé, une vague monstrueuse projette Timio contre un iceberg ! Il coule dans les eaux glaciales… avant qu'une tentacule géante ne le dépose, inanimé, sur le pont du navire."
        },
        {
          speaker: 'Galathéa',
          portraitKey: null,
          portraitFrame: null,
          noPortrait: true,
          color: '#b8ffd6',
          text: "Il ne respire plus ! Tiens bon Timio, ne me lâche pas… je vais te réanimer !"
        }
      ], goRcp);
    } else {
      goRcp();
    }
  }));
}

function startLevel6WillyPhase(scene) {
  const st = scene && scene.levelState;
  if (!st || !isLevel6Active(scene)) return;

  clearL6TransitionBg(st);
  clearL6PhaseObjects(scene, st);

  const { w, h } = getL6ViewSize(scene);
  const waterY = Math.round(h * 0.72); // ~346 px

  st.introSlidesActive = false;
  st.tritonSlideActive = false;
  st.phase = 'willy';
  st.p2WaterY = waterY;
  st.p2WillyX = 165;
  st.p2WillyY = waterY + 12;
  st.p2WillyVy = 0;
  st.p2Grounded = true;
  st.p2CoyoteTimer = 0;
  st.p2JumpBuffer = 0;
  st.p2Hearts = 3;
  st.p2InvulnTimer = 0;
  st.p2ElapsedMs = 0;
  st.p2Speed = 305;
  st.p2SpawnTimer = 1.45;
  st.p2Obstacles = [];
  st.p2Waves = [];
  st.p2Peaks = [];
  st.p2Failed = false;
  st.p2Drowning = false;
  st.p2FinalSpawned = false;

  setL6ObjectiveBannerVisible(scene, false);
  playL6Music(scene);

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

  // Fond marin arctique
  if (hasValidL6Texture(scene, 'l6_sea_bg')) {
    const bgA = trackL6Obj(st, scene.add.image(0, 0, 'l6_sea_bg')
      .setOrigin(0, 0)
      .setDisplaySize(w, h)
      .setScrollFactor(0)
      .setDepth(-10));
    const bgB = trackL6Obj(st, scene.add.image(w, 0, 'l6_sea_bg')
      .setOrigin(0, 0)
      .setDisplaySize(w, h)
      .setScrollFactor(0)
      .setDepth(-10));
    st.p2ScrollBgs = [bgA, bgB];
  } else {
    st.p2ScrollBgs = null;
    drawL6ArcticFallback(scene, st, w, h, waterY);
  }

  // Écume / crêtes de vagues devant l'horizon
  for (let i = 0; i < 12; i++) {
    const crest = trackL6Obj(st, scene.add.ellipse(i * 80, waterY + 6, 92, 16, 0xa8e8ff, 0.55)
      .setScrollFactor(0)
      .setDepth(13));
    st.p2Waves.push(crest);
  }

  // Sprite Willy + Timio
  const willyTex = hasValidL6Texture(scene, 'l6_timio_orque') ? 'l6_timio_orque' : 'l6_timio_orque_ph';
  const willy = trackL6Obj(st, scene.add.image(st.p2WillyX, st.p2WillyY, willyTex)
    .setOrigin(0.5, 0.9)
    .setScrollFactor(0)
    .setDepth(12));
  if (willy.height > 0) {
    willy.setScale(86 / willy.height);
  }
  st.p2WillySprite = willy;

  // HUD barre de progression
  const barW = 340;
  const barH = 12;
  const barX = w / 2;
  const barY = 44;
  trackL6Obj(st, scene.add.rectangle(barX, barY, barW + 6, barH + 6, 0x061224, 0.85)
    .setStrokeStyle(1.8, 0x8de2ff, 0.9)
    .setScrollFactor(0)
    .setDepth(32));
  const progFill = trackL6Obj(st, scene.add.rectangle(barX - barW / 2, barY, 0, barH, 0x4ee6ff, 1)
    .setOrigin(0, 0.5)
    .setScrollFactor(0)
    .setDepth(33));
  const progIcon = trackL6Obj(st, scene.add.circle(barX - barW / 2, barY, 7, 0xffffff, 1)
    .setScrollFactor(0)
    .setDepth(34));
  const pctText = trackL6Obj(st, makeSharpText(scene, barX, barY - 20, 'ROYAUME DES GLACES  ·  0%', {
    fontSize: '12px',
    fontStyle: 'bold',
    color: '#d9f7ff',
    stroke: '#061224',
    strokeThickness: 3
  }).setOrigin(0.5).setScrollFactor(0).setDepth(33));

  const hearts = [];
  for (let i = 0; i < 3; i++) {
    const hObj = trackL6Obj(st, makeSharpText(scene, 26 + i * 26, h - 24, '♥', {
      fontSize: '22px',
      color: '#ff5c7c',
      stroke: '#061224',
      strokeThickness: 3
    }).setOrigin(0, 0.5).setScrollFactor(0).setDepth(33));
    hearts.push(hObj);
  }

  trackL6Obj(st, makeSharpText(scene, w - 18, h - 22, 'ESPACE / Flèche Haut / Clic · Sauter', {
    fontSize: '11px',
    fontStyle: 'bold',
    color: '#ffe66d',
    stroke: '#061224',
    strokeThickness: 3
  }).setOrigin(1, 0.5).setScrollFactor(0).setDepth(33));

  st.p2Hud = { barX, barW, barH, progFill, progIcon, pctText, hearts };
  updateL6WillyHud(st);

  // Contrôles Clavier & Tactile/Souris
  const onP2KeyDown = (e) => {
    if (st.phase !== 'willy' || e.repeat) return;
    if (
      e.code === 'Space' ||
      e.code === 'ArrowUp' ||
      e.code === 'KeyW' ||
      e.code === 'KeyZ' ||
      e.code === 'KeyX' ||
      e.code === 'Enter'
    ) {
      e.preventDefault();
      triggerL6WillyJump(scene);
    }
  };
  const onP2PointerDown = (pointer, currentlyOver) => {
    if (st.phase !== 'willy') return;
    if (currentlyOver && currentlyOver.length > 0) return;
    triggerL6WillyJump(scene);
  };
  window.addEventListener('keydown', onP2KeyDown);
  if (scene.input) scene.input.on('pointerdown', onP2PointerDown);
  trackL6Cleanup(st, () => {
    window.removeEventListener('keydown', onP2KeyDown);
    if (scene.input) scene.input.off('pointerdown', onP2PointerDown);
  });
}

function updateLevel6Willy(scene, st, time, dt) {
  if (st.p2Failed || st.p2Drowning) return;

  const { w } = getL6ViewSize(scene);
  st.p2ElapsedMs += dt * 1000;
  const progress = Phaser.Math.Clamp(st.p2ElapsedMs / LEVEL6_WILLY_DURATION_MS, 0, 1);
  st.p2Speed = 305 + progress * 125;

  // Défilement du fond
  if (Array.isArray(st.p2ScrollBgs)) {
    const bgSpd = st.p2Speed * 0.25;
    st.p2ScrollBgs.forEach((bg) => {
      bg.x -= bgSpd * dt;
      if (bg.x <= -w) bg.x += w * 2;
    });
  }
  if (Array.isArray(st.p2Peaks)) {
    st.p2Peaks.forEach((pk) => {
      pk.x -= st.p2Speed * 0.22 * dt;
      if (pk.x < -250) pk.x += 1040;
    });
  }
  if (Array.isArray(st.p2Waves)) {
    st.p2Waves.forEach((wv) => {
      wv.x -= st.p2Speed * 0.85 * dt;
      wv.y = st.p2WaterY + 6 + Math.sin(time * 0.008 + wv.x * 0.05) * 3;
      if (wv.x < -90) wv.x += 960;
    });
  }

  // Coyote time + buffer de saut + physique verticale
  if (st.p2Grounded) {
    st.p2CoyoteTimer = 0.1;
  } else {
    st.p2CoyoteTimer = Math.max(0, st.p2CoyoteTimer - dt);
  }
  st.p2JumpBuffer = Math.max(0, st.p2JumpBuffer - dt);

  if (st.p2JumpBuffer > 0 && st.p2CoyoteTimer > 0) {
    st.p2WillyVy = -610;
    st.p2Grounded = false;
    st.p2CoyoteTimer = 0;
    st.p2JumpBuffer = 0;
    playL6Tone(220, 410, 0.14, 'sine', 0.06);
    spawnL6Burst(scene, st, st.p2WillyX + 10, st.p2WaterY + 4, 0xd8f6ff, 8, 45, 130);
  }

  const groundY = st.p2WaterY + 12;
  if (!st.p2Grounded) {
    st.p2WillyVy += 1520 * dt;
    st.p2WillyY += st.p2WillyVy * dt;
    if (st.p2WillyY >= groundY) {
      st.p2WillyY = groundY;
      st.p2WillyVy = 0;
      st.p2Grounded = true;
      spawnL6Burst(scene, st, st.p2WillyX + 14, st.p2WaterY + 6, 0xcff2ff, 6, 35, 95);
    }
  } else {
    st.p2WillyY = groundY + Math.sin(time * 0.009) * 3;
  }

  if (st.p2WillySprite) {
    st.p2WillySprite.y = st.p2WillyY;
    const targetAngle = st.p2Grounded ? Math.sin(time * 0.008) * 3 : Phaser.Math.Clamp(st.p2WillyVy * 0.045, -24, 24);
    st.p2WillySprite.angle = targetAngle;

    if (st.p2InvulnTimer > 0) {
      st.p2InvulnTimer = Math.max(0, st.p2InvulnTimer - dt);
      st.p2WillySprite.setAlpha(Math.floor(st.p2InvulnTimer * 18) % 2 === 0 ? 0.35 : 1);
    } else if (st.p2WillySprite.alpha !== 1) {
      st.p2WillySprite.setAlpha(1);
    }
  }

  // Apparition des obstacles normaux ou de l'iceberg final
  if (progress < 0.96) {
    st.p2SpawnTimer -= dt;
    if (st.p2SpawnTimer <= 0) {
      spawnL6WillyObstacle(scene, st);
      const minGap = Math.max(1.08, 1.75 - progress * 0.55);
      const maxGap = Math.max(1.48, 2.25 - progress * 0.65);
      st.p2SpawnTimer = Phaser.Math.FloatBetween(minGap, maxGap);
    }
  } else if (!st.p2FinalSpawned) {
    st.p2FinalSpawned = true;
    const rockTex = hasValidL6Texture(scene, 'l6_rock') ? 'l6_rock' : 'l6_rock_ph';
    const big = trackL6Obj(st, scene.add.image(w + 130, st.p2WaterY + 26, rockTex)
      .setOrigin(0.5, 1)
      .setDisplaySize(160, 210)
      .setTint(0xcff6ff)
      .setScrollFactor(0)
      .setDepth(12));
    st.p2Obstacles.push({ obj: big, x: w + 130, w: 160, h: 210, isFinal: true });
  }

  // Collisions indulgentes
  const wRect = new Phaser.Geom.Rectangle(st.p2WillyX - 42, st.p2WillyY - 50, 82, 42);
  for (let i = st.p2Obstacles.length - 1; i >= 0; i--) {
    const ob = st.p2Obstacles[i];
    ob.x -= st.p2Speed * dt;
    if (ob.obj) ob.obj.x = ob.x;

    if (ob.isFinal) {
      if (ob.x <= st.p2WillyX + 78) {
        updateL6WillyHud(st);
        startLevel6WillyDrowning(scene, st);
        return;
      }
      continue;
    }

    const rRect = new Phaser.Geom.Rectangle(ob.x - ob.w / 2 + 10, st.p2WaterY + 18 - ob.h + 10, ob.w - 20, ob.h - 14);
    if (st.p2InvulnTimer <= 0 && Phaser.Geom.Intersects.RectangleToRectangle(wRect, rRect)) {
      st.p2Hearts = Math.max(0, st.p2Hearts - 1);
      st.p2InvulnTimer = 1.35;
      playL6Tone(140, 58, 0.25, 'sawtooth', 0.11);
      if (scene.cameras && scene.cameras.main) scene.cameras.main.shake(220, 0.013);
      spawnL6Burst(scene, st, ob.x, st.p2WaterY - 22, 0xffffff, 12, 60, 170);
      updateL6WillyHud(st);

      if (st.p2Hearts <= 0) {
        st.p2Failed = true;
        showL6RetryOverlay(
          scene,
          st,
          'WILLY A HEURTÉ UN ICEBERG…',
          'Saute au bon moment pour guider Timio jusqu\'au Royaume des glaces !',
          '↻ RECOMMENCER',
          () => startLevel6WillyPhase(scene)
        );
        return;
      }
    }

    if (ob.x < -120) {
      try { if (ob.obj) ob.obj.destroy(); } catch (e) {}
      st.p2Obstacles.splice(i, 1);
    }
  }

  updateL6WillyHud(st);
}

// =========================================================
// PHASE 3 — MINI-JEU RCP (GALATHÉA RÉANIME TIMIO)
// =========================================================
function drawL6RcpFallback(scene, st, w, h) {
  const bg = trackL6Obj(st, scene.add.graphics().setScrollFactor(0).setDepth(-8));
  bg.fillGradientStyle(0x0b0e1e, 0x0b0e1e, 0x1d1a2e, 0x120e1e, 1);
  bg.fillRect(0, 0, w, h);

  // Plancher du pont
  bg.fillStyle(0x2d1d16, 1);
  bg.fillRect(0, h * 0.62, w, h * 0.38);

  // Halo chaud de lanterne
  bg.fillStyle(0xffcb66, 0.12);
  bg.fillCircle(w / 2, h * 0.54, 210);
  bg.fillStyle(0xffdb8a, 0.12);
  bg.fillCircle(w / 2, h * 0.54, 120);

  // Silhouette de Timio allongé
  const fig = trackL6Obj(st, scene.add.graphics().setScrollFactor(0).setDepth(-4));
  fig.fillStyle(0x243b6b, 1);
  fig.fillRoundedRect(w / 2 - 90, h * 0.60, 180, 34, 16);
  fig.fillStyle(0xeac4a4, 1);
  fig.fillCircle(w / 2 + 88, h * 0.59, 18);

  // Silhouette de Galathéa penchée à ses côtés
  fig.fillStyle(0x265947, 1);
  fig.fillRoundedRect(w / 2 - 48, h * 0.44, 54, 72, 20);
  fig.fillStyle(0xd94f8f, 1); // cheveux magenta de Galathéa
  fig.fillCircle(w / 2 - 20, h * 0.40, 22);
  fig.fillStyle(0xf2cbb0, 1);
  fig.fillCircle(w / 2 - 12, h * 0.42, 16);

  st.p3FallbackFig = fig;
  addL6DebugImageNote(scene, st.phaseObjects, 'rcp_galathea.jpeg', w - 12, 12);
}

function showL6RcpFeedback(scene, st, label, color) {
  const { w, h } = getL6ViewSize(scene);
  const txt = trackL6Obj(st, makeSharpText(scene, w / 2, h * 0.60, label, {
    fontSize: '20px',
    fontStyle: 'bold',
    color,
    stroke: '#07050f',
    strokeThickness: 4
  }).setOrigin(0.5).setScrollFactor(0).setDepth(38));
  scene.tweens.add({
    targets: txt,
    y: h * 0.52,
    alpha: 0,
    duration: 560,
    ease: 'Cubic.easeOut',
    onComplete: () => {
      try { txt.destroy(); } catch (e) {}
    }
  });
}

function setL6RcpStepConfig(st) {
  if (st.p3Step === 'comp1') {
    st.p3ZoneCenter = 0.50;
    st.p3ZoneHalf = 0.145;
    st.p3GoldHalf = 0.05;
    st.p3Speed = 1.08;
    if (st.p3StepLabel) st.p3StepLabel.setText('ÉTAPE 1/3 · COMPRESSIONS THORACIQUES (Reste dans le vert !)');
    if (st.p3ZoneRect) st.p3ZoneRect.setFillStyle(0x2ecc71, 0.72);
    if (st.p3GoldRect) st.p3GoldRect.setFillStyle(0xffe066, 0.92);
  } else if (st.p3Step === 'breath') {
    st.p3ZoneCenter = 0.50;
    st.p3ZoneHalf = 0.17;
    st.p3GoldHalf = 0.06;
    st.p3Speed = 0.92;
    if (st.p3StepLabel) st.p3StepLabel.setText(`ÉTAPE 2/3 · BOUCHE-À-BOUCHE (${st.p3Breaths}/2 · Vise le bleu !)`);
    if (st.p3ZoneRect) st.p3ZoneRect.setFillStyle(0x38d9ff, 0.74);
    if (st.p3GoldRect) st.p3GoldRect.setFillStyle(0xffffff, 0.92);
  } else {
    st.p3ZoneCenter = 0.50;
    st.p3ZoneHalf = 0.125;
    st.p3GoldHalf = 0.045;
    st.p3Speed = 1.32;
    if (st.p3StepLabel) st.p3StepLabel.setText('ÉTAPE 3/3 · DERNIÈRES COMPRESSIONS (Plus vite !)');
    if (st.p3ZoneRect) st.p3ZoneRect.setFillStyle(0x2ecc71, 0.76);
    if (st.p3GoldRect) st.p3GoldRect.setFillStyle(0xffe066, 0.95);
  }

  if (st.p3ZoneRect && st.p3BarW) {
    st.p3ZoneRect.setSize(st.p3BarW * st.p3ZoneHalf * 2, 26);
    st.p3ZoneRect.x = st.p3BarX - st.p3BarW / 2 + st.p3BarW * st.p3ZoneCenter;
  }
  if (st.p3GoldRect && st.p3BarW) {
    st.p3GoldRect.setSize(st.p3BarW * st.p3GoldHalf * 2, 26);
    st.p3GoldRect.x = st.p3BarX - st.p3BarW / 2 + st.p3BarW * st.p3ZoneCenter;
  }
}

function triggerL6RcpAction(scene) {
  const st = scene && scene.levelState;
  if (!st || st.phase !== 'rcp' || st.p3Failed || st.p3Won || scene.isPaused || scene.dialogueActive) return;

  const now = performance.now();
  if (now - st.p3OpenedAt < 320) return;
  if (now - (st.p3LastTapMs || 0) < 210) return;
  st.p3LastTapMs = now;

  const { w, h } = getL6ViewSize(scene);
  const dist = Math.abs(st.p3NeedlePos - st.p3ZoneCenter);

  // Petit rebond visuel de l'image à chaque compression
  if (st.p3BgSprite) {
    scene.tweens.add({
      targets: st.p3BgSprite,
      scaleX: st.p3BgBaseScaleX * 1.028,
      scaleY: st.p3BgBaseScaleY * 1.028,
      duration: 75,
      yoyo: true
    });
  }

  if (dist <= st.p3ZoneHalf) {
    const perfect = dist <= st.p3GoldHalf;

    if (st.p3Step === 'breath') {
      st.p3Breaths += 1;
      st.p3Progress = Math.min(100, st.p3Progress + (perfect ? 8 : 6));
      st.p3Vitals = Math.min(100, st.p3Vitals + 3);
      playL6Tone(260, 460, 0.24, 'sine', 0.08);
      spawnL6Burst(scene, st, w / 2, h * 0.68, 0x62f2ff, 12, 60, 180);
      showL6RcpFeedback(scene, st, perfect ? 'INSUFFLATION PARFAITE !' : 'SOUFFLE RÉUSSI !', '#7ef4ff');

      if (st.p3Breaths >= 2) {
        st.p3Step = 'comp2';
        st.p3Progress = Math.max(st.p3Progress, 58);
      }
      setL6RcpStepConfig(st);
    } else {
      st.p3Progress = Math.min(100, st.p3Progress + (perfect ? 15 : 11));
      st.p3Vitals = Math.min(100, st.p3Vitals + (perfect ? 2.5 : 1));
      if (perfect) {
        playL6Tone(160, 82, 0.12, 'triangle', 0.09);
        playL6Tone(660, 880, 0.12, 'sine', 0.06);
        showL6RcpFeedback(scene, st, 'PARFAIT !', '#ffe66d');
        spawnL6Burst(scene, st, w / 2, h * 0.68, 0xffe066, 14, 70, 210);
      } else {
        playL6Tone(145, 75, 0.11, 'triangle', 0.08);
        showL6RcpFeedback(scene, st, 'BIEN !', '#7dffb3');
        spawnL6Burst(scene, st, w / 2, h * 0.68, 0x2ecc71, 9, 50, 150);
      }

      if (st.p3Step === 'comp1' && st.p3Progress >= 45) {
        st.p3Step = 'breath';
        st.p3Breaths = 0;
        setL6RcpStepConfig(st);
      }
    }

    if (st.p3Progress >= 100) {
      st.p3Won = true;
      playL6Tone(880, 880, 0.18, 'sine', 0.09);
      trackL6Timer(st, scene.time.delayedCall(260, () => playL6Tone(1046, 1046, 0.22, 'sine', 0.08)));

      const flash = trackL6Obj(st, scene.add.rectangle(w / 2, h / 2, w, h, 0xffffff, 0.55)
        .setScrollFactor(0).setDepth(42));
      scene.tweens.add({ targets: flash, alpha: 0, duration: 550 });

      const winBanner = trackL6Obj(st, makeSharpText(scene, w / 2, h * 0.54, 'TIMIO REPREND SON SOUFFLE !', {
        fontSize: '24px',
        fontStyle: 'bold',
        color: '#8effc1',
        stroke: '#061a12',
        strokeThickness: 5
      }).setOrigin(0.5).setScrollFactor(0).setDepth(44));
      scene.tweens.add({
        targets: winBanner,
        scale: { from: 0.85, to: 1.05 },
        duration: 380,
        yoyo: true,
        repeat: 1
      });

      trackL6Timer(st, scene.time.delayedCall(1500, () => {
        if (!isLevel6Active(scene) || st.phase !== 'rcp') return;
        // Petit sifflement d'oreille très discret quand Timio réalise qu'il n'entend plus
        playL6Tone(1720, 1680, 1.0, 'sine', 0.025);
        const endLevel = () => finishLevel6(scene);
        if (typeof scene.startDialogue === 'function') {
          scene.startDialogue([
            {
              speaker: '',
              portraitKey: null,
              portraitFrame: null,
              noPortrait: true,
              color: '#d8cbff',
              text: "Dans un grand hoquet, Timio recrache l'eau glacée de ses poumons et ouvre péniblement les yeux…"
            },
            {
              speaker: 'Timio',
              portraitKey: null,
              portraitFrame: null,
              noPortrait: true,
              color: '#a9d0ff',
              text: "… Oh non ! Pitié, c'est pas possible… Je n'entends plus rien, je suis sourd !"
            },
            {
              speaker: 'Galathéa',
              portraitKey: null,
              portraitFrame: null,
              noPortrait: true,
              color: '#b8ffd6',
              text: "Du Timio tout craché, une vraie princesse… Tu vas retrouver l'audition très vite ! Ne refais plus jamais ça !"
            },
            {
              speaker: 'Célès',
              portraitKey: null,
              portraitFrame: null,
              noPortrait: true,
              color: '#ffd4eb',
              text: "Merci Galathéa, tu lui as sauvé la vie. Et regardez devant nous… le Royaume des glaces est droit devant !"
            }
          ], endLevel);
        } else {
          endLevel();
        }
      }));
    }
  } else {
    st.p3Vitals = Math.max(0, st.p3Vitals - 5);
    playL6Tone(125, 92, 0.14, 'sawtooth', 0.07);
    if (scene.cameras && scene.cameras.main) scene.cameras.main.shake(120, 0.008);
    showL6RcpFeedback(scene, st, 'HORS RYTHME !', '#ff7b89');
  }
}

function drawL6Ecg(st, time) {
  const g = st.p3EcgGfx;
  if (!g) return;
  g.clear();

  const bx = st.p3EcgX;
  const by = st.p3EcgY;
  const bw = st.p3EcgW;
  const bh = st.p3EcgH;
  const midY = by + bh / 2;
  const color = st.p3Won ? 0x3dff8b : (st.p3Progress > 50 ? 0xffe066 : 0xff4d6d);
  const amp = st.p3Won ? 24 : (st.p3Progress > 50 ? 18 : (st.p3Progress > 15 ? 8 : 2));
  const phase = (time * 0.0024) % 1;

  g.lineStyle(2.5, color, 0.95);
  g.beginPath();
  for (let i = 0; i <= 64; i++) {
    const u = i / 64;
    const x = bx + u * bw;
    const d = Math.abs(u - phase);
    let yOff = 0;
    if (d < 0.025) yOff = -amp;
    else if (d < 0.05) yOff = amp * 0.65;
    else if (d < 0.08) yOff = -amp * 0.28;
    if (i === 0) g.moveTo(x, midY + yOff);
    else g.lineTo(x, midY + yOff);
  }
  g.strokePath();
}

function startLevel6RcpPhase(scene) {
  const st = scene && scene.levelState;
  if (!st || !isLevel6Active(scene)) return;

  clearL6TransitionBg(st);
  clearL6PhaseObjects(scene, st);

  const { w, h } = getL6ViewSize(scene);

  st.introSlidesActive = false;
  st.tritonSlideActive = false;
  st.phase = 'rcp';
  st.p3Step = 'comp1';
  st.p3Breaths = 0;
  st.p3Progress = 0;
  st.p3Vitals = 100;
  st.p3NeedlePos = 0.05;
  st.p3NeedleDir = 1;
  st.p3Failed = false;
  st.p3Won = false;
  st.p3OpenedAt = performance.now();
  st.p3LastTapMs = 0;
  st.p3BgSprite = null;

  setL6ObjectiveBannerVisible(scene, false);
  playL6Music(scene);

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

  // Image de fond RCP (ou illustration provisoire)
  if (hasValidL6Texture(scene, 'l6_rcp_bg')) {
    const img = trackL6Obj(st, scene.add.image(w / 2, h / 2, 'l6_rcp_bg')
      .setDisplaySize(w, h)
      .setScrollFactor(0)
      .setDepth(-8));
    st.p3BgSprite = img;
    st.p3BgBaseScaleX = img.scaleX;
    st.p3BgBaseScaleY = img.scaleY;
  } else {
    drawL6RcpFallback(scene, st, w, h);
  }

  // Voile sombre discret pour une lisibilité parfaite du mini-jeu
  trackL6Obj(st, scene.add.rectangle(w / 2, h * 0.78, w, h * 0.44, 0x05040c, 0.55)
    .setScrollFactor(0)
    .setDepth(28));

  // Titre & ECG
  trackL6Obj(st, makeSharpText(scene, w / 2, 34, 'RÉANIMATION DE TIMIO', {
    fontSize: '18px',
    fontStyle: 'bold',
    color: '#ffe6ea',
    stroke: '#06050c',
    strokeThickness: 4
  }).setOrigin(0.5).setScrollFactor(0).setDepth(32));

  st.p3EcgW = 260;
  st.p3EcgH = 56;
  st.p3EcgX = w / 2 - st.p3EcgW / 2;
  st.p3EcgY = 54;
  trackL6Obj(st, scene.add.rectangle(w / 2, st.p3EcgY + st.p3EcgH / 2, st.p3EcgW + 10, st.p3EcgH + 6, 0x071219, 0.85)
    .setStrokeStyle(1.8, 0x4ee6ff, 0.65)
    .setScrollFactor(0)
    .setDepth(31));
  st.p3EcgGfx = trackL6Obj(st, scene.add.graphics().setScrollFactor(0).setDepth(32));

  // Barre de rythme principale
  const barW = 460;
  const barX = w / 2;
  const barY = h - 108;
  st.p3BarW = barW;
  st.p3BarX = barX;

  st.p3StepLabel = trackL6Obj(st, makeSharpText(scene, barX, barY - 30, '', {
    fontSize: '13px',
    fontStyle: 'bold',
    color: '#fff1b8',
    stroke: '#07050f',
    strokeThickness: 3
  }).setOrigin(0.5).setScrollFactor(0).setDepth(34));

  trackL6Obj(st, scene.add.rectangle(barX, barY, barW + 8, 34, 0x0c0a18, 0.92)
    .setStrokeStyle(2, 0xd8cbff, 0.9)
    .setScrollFactor(0)
    .setDepth(32));

  st.p3ZoneRect = trackL6Obj(st, scene.add.rectangle(barX, barY, 120, 26, 0x2ecc71, 0.72)
    .setScrollFactor(0)
    .setDepth(33));
  st.p3GoldRect = trackL6Obj(st, scene.add.rectangle(barX, barY, 44, 26, 0xffe066, 0.92)
    .setScrollFactor(0)
    .setDepth(34));
  st.p3Needle = trackL6Obj(st, scene.add.rectangle(barX - barW / 2, barY, 8, 42, 0xffffff, 1)
    .setStrokeStyle(1.5, 0x0a0714, 1)
    .setScrollFactor(0)
    .setDepth(35));

  // Barres doubles en bas : Pouls (progression) & Temps restant
  const subW = 210;
  const subY = h - 54;

  // Pouls
  trackL6Obj(st, makeSharpText(scene, w / 2 - 125, subY - 16, 'POULS DE TIMIO', {
    fontSize: '11px',
    fontStyle: 'bold',
    color: '#9effc8'
  }).setOrigin(0.5).setScrollFactor(0).setDepth(33));
  trackL6Obj(st, scene.add.rectangle(w / 2 - 125, subY, subW + 4, 14, 0x090714, 0.9)
    .setStrokeStyle(1.5, 0x7dffb3, 0.7)
    .setScrollFactor(0)
    .setDepth(32));
  st.p3ProgFill = trackL6Obj(st, scene.add.rectangle(w / 2 - 125 - subW / 2, subY, 0, 10, 0x2ecc71, 1)
    .setOrigin(0, 0.5)
    .setScrollFactor(0)
    .setDepth(33));

  // Urgence
  trackL6Obj(st, makeSharpText(scene, w / 2 + 125, subY - 16, 'TEMPS RESTANT', {
    fontSize: '11px',
    fontStyle: 'bold',
    color: '#ff9fae'
  }).setOrigin(0.5).setScrollFactor(0).setDepth(33));
  trackL6Obj(st, scene.add.rectangle(w / 2 + 125, subY, subW + 4, 14, 0x090714, 0.9)
    .setStrokeStyle(1.5, 0xff7b89, 0.7)
    .setScrollFactor(0)
    .setDepth(32));
  st.p3VitalFill = trackL6Obj(st, scene.add.rectangle(w / 2 + 125 - subW / 2, subY, subW, 10, 0xff5c7c, 1)
    .setOrigin(0, 0.5)
    .setScrollFactor(0)
    .setDepth(33));
  st.p3SubW = subW;

  trackL6Obj(st, makeSharpText(scene, w / 2, h - 18, 'ESPACE / Clic / Tactile · Appuie quand le curseur est dans la zone !', {
    fontSize: '11px',
    fontStyle: 'bold',
    color: '#ffe66d',
    stroke: '#07050f',
    strokeThickness: 3
  }).setOrigin(0.5).setScrollFactor(0).setDepth(33));

  setL6RcpStepConfig(st);

  // Contrôles Clavier & Tactile/Souris
  const onP3KeyDown = (e) => {
    if (st.phase !== 'rcp' || e.repeat) return;
    if (
      e.code === 'Space' ||
      e.code === 'Enter' ||
      e.code === 'KeyE' ||
      e.code === 'KeyX'
    ) {
      e.preventDefault();
      triggerL6RcpAction(scene);
    }
  };
  const onP3PointerDown = (pointer, currentlyOver) => {
    if (st.phase !== 'rcp') return;
    if (currentlyOver && currentlyOver.length > 0) return;
    triggerL6RcpAction(scene);
  };
  window.addEventListener('keydown', onP3KeyDown);
  if (scene.input) scene.input.on('pointerdown', onP3PointerDown);
  trackL6Cleanup(st, () => {
    window.removeEventListener('keydown', onP3KeyDown);
    if (scene.input) scene.input.off('pointerdown', onP3PointerDown);
  });
}

function updateLevel6Rcp(scene, st, time, dt) {
  drawL6Ecg(st, time);
  if (st.p3Failed || st.p3Won) return;

  // Oscillation linéaire (facile et juste à lire)
  st.p3NeedlePos += st.p3NeedleDir * st.p3Speed * dt;
  if (st.p3NeedlePos >= 1) {
    st.p3NeedlePos = 1;
    st.p3NeedleDir = -1;
  } else if (st.p3NeedlePos <= 0) {
    st.p3NeedlePos = 0;
    st.p3NeedleDir = 1;
  }

  if (st.p3Needle) {
    st.p3Needle.x = st.p3BarX - st.p3BarW / 2 + st.p3BarW * st.p3NeedlePos;
  }

  // Jauge d'urgence douce (~46 secondes de marge)
  st.p3Vitals = Math.max(0, st.p3Vitals - 2.15 * dt);

  if (st.p3ProgFill) {
    st.p3ProgFill.setSize(st.p3SubW * Phaser.Math.Clamp(st.p3Progress / 100, 0, 1), 10);
  }
  if (st.p3VitalFill) {
    st.p3VitalFill.setSize(st.p3SubW * Phaser.Math.Clamp(st.p3Vitals / 100, 0, 1), 10);
  }

  if (st.p3Vitals <= 0) {
    st.p3Failed = true;
    showL6RetryOverlay(
      scene,
      st,
      'TIMIO NE RÉPOND PLUS…',
      'Reprends le rythme des compressions pour faire repartir son cœur !',
      '↻ RÉESSAYER LA RCP',
      () => startLevel6RcpPhase(scene)
    );
  }
}

// =========================================================
// NETTOYAGE & RACCOURCIS DEBUG (2, 3, 4)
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
    clearL6PhaseObjects(scene, st);
    clearL6TransitionBg(st);
    setL6ObjectiveBannerVisible(scene, true);
    if (scene && scene.player) {
      scene.player.setVisible(true);
      scene.player.setAlpha(1);
      if (scene.player.body) scene.player.body.enable = true;
    }
    st.introSlidesActive = false;
    st.tritonSlideActive = false;
    st._introStarted = false;
    st.heroChosen = false;
    st._levelFinished = false;
    st.isLevel6 = false;
  }
  if (scene && scene.physics && scene.physics.world) {
    scene.physics.world.gravity.y = 900;
  }
}

function jumpToLevel6DebugPhase(scene, targetPhase) {
  if (!LEVEL6_DEBUG_SHORTCUTS || !isLevel6Active(scene) || !scene || !scene.levelState) return;
  const st = scene.levelState;

  if (scene.dialogueActive) {
    scene.dialogueActive = false;
    if (scene.dialogueBox) scene.dialogueBox.setVisible(false);
  }
  finishLevel6IntroSlides(scene);
  st._introStarted = true;

  if (targetPhase === 'kraken') startLevel6KrakenPhase(scene, false);
  else if (targetPhase === 'willy') startLevel6WillyPhase(scene);
  else if (targetPhase === 'rcp') startLevel6RcpPhase(scene);
}

// =========================================================
// DÉCLARATION DU NIVEAU 6
// =========================================================
registerLevel({
  id: 'level6',
  order: 6,
  useDefinitiveHeroes: true,
  heroTargetHeight: 74,
  menuLabel: 'Niveau 6',
  hudTitle: 'CÉLÈS',
  initialHero: 'celes',
  initialPortrait: 1, // à ajuster (0, 1 ou 2) selon le portrait de Célès
  initialObjective: '',
  maxLives: 3,
  worldWidth: 800,
  worldHeight: 480,
  floorY: 424,
  noDefaultBg: true,
  victoryBgKey: 'l6_slide3', // à remplacer par 'l6_rcp_bg' quand l'image sera ajoutée
  noCameraFollow: true,
  cameraZoom: 1,
  spawn: { x: 140, y: 424 },

  intro: {
    header: 'NIVEAU 6',
    text: 'Voyage vers le royaume des glaces',
    enterLabel: '▶ COMMENCER'
  },

  // Gérées manuellement en 2 temps (image seule puis texte au clic)
  cutscenes: [],

  buildLevel(scene) {
    const lvlCfg = scene.levelConfig || {};
    const floorY = scene.floorY || lvlCfg.floorY || 424;
    const { w: viewW } = getL6ViewSize(scene);
    const platW = Math.max(scene.worldWidth || lvlCfg.worldWidth || 800, viewW);

    buildLevel6Textures(scene);

    const st = HeroCombat.init(scene, {
      defaultTargetHeight: lvlCfg.heroTargetHeight || 74,
      timioTargetHeight: 74,
      keepOriginBottom: true
    });

    st.isLevel6 = true;
    st.levelId = 'level6';
    st.phase = 'start';
    st.selectedHero = 'celes';
    st.heroChosen = true;
    st.introSlidesActive = false;
    st.tritonSlideActive = false;
    st._introStarted = false;
    st._levelFinished = false;
    st.transitionBg = null;
    st.transitionExtras = [];
    st.slideWaitCleanup = null;
    st.phaseObjects = [];
    st.phaseTimers = [];
    st.phaseCleanups = [];

    if (scene.checkpoint) {
      scene.checkpoint.x = 140;
      scene.checkpoint.y = floorY - 40;
    }

    // Sol invisible pour la Phase 1 (Célès)
    if (scene.platforms) {
      for (let x = 0; x < platW + 64; x += 32) {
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
        Digit2: 'kraken', Numpad2: 'kraken',
        Digit3: 'willy',  Numpad3: 'willy',
        Digit4: 'rcp',    Numpad4: 'rcp'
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
    const spawnCfg = lvlCfg.spawn || scene.spawn || { x: 140, y: 424 };
    const floorY = scene.floorY || lvlCfg.floorY || 424;
    scene.player.setOrigin(0.5, 1);
    scene.player.setPosition(spawnCfg.x || 140, floorY - 40);
  },

  onStart(scene) {
    if (!isLevel6Active(scene)) return;
    const st = scene.levelState;
    if (!st || st._introStarted) return;
    st._introStarted = true;

    playLevel6IntroSlides(scene, () => {
      startLevel6KrakenPhase(scene, true);
    });
  },

  onAction(scene) {
    if (!isLevel6Active(scene) || !scene || scene.dialogueActive || scene.isPaused) return;
    const st = scene.levelState;
    if (!st || !st.isLevel6 || st.introSlidesActive || st.tritonSlideActive) return;

    if (st.phase === 'kraken') fireCelesKrakenBolt(scene, false);
    else if (st.phase === 'willy') triggerL6WillyJump(scene);
    else if (st.phase === 'rcp') triggerL6RcpAction(scene);
  },

  onUltimate(scene) {
    if (!isLevel6Active(scene) || !scene || scene.dialogueActive || scene.isPaused) return;
    const st = scene.levelState;
    if (!st || !st.isLevel6 || st.introSlidesActive || st.tritonSlideActive) return;

    if (st.phase === 'kraken') fireCelesKrakenBolt(scene, true);
    else if (st.phase === 'willy') triggerL6WillyJump(scene);
    else if (st.phase === 'rcp') triggerL6RcpAction(scene);
  },

  onUpdate(scene, time, delta, isDialogue) {
    if (!isLevel6Active(scene)) return;
    const st = scene && scene.levelState;
    if (!st || !st.isLevel6) return;

    if (st.introSlidesActive || st.tritonSlideActive) {
      if (scene.player && scene.player.body) {
        scene.player.setVelocity(0, 0);
      }
      return;
    }

    if (!st._introStarted) {
      st._introStarted = true;
      playLevel6IntroSlides(scene, () => {
        startLevel6KrakenPhase(scene, true);
      });
      return;
    }

    if (scene.isPaused) return;

    if (isDialogue || scene.dialogueActive) {
      if (scene.player && scene.player.body) {
        scene.player.setVelocity(0, 0);
      }
      return;
    }

    const dt = Math.min(delta || 16, 50) / 1000;

    if (st.phase === 'kraken') {
      HeroCombat.update(scene, time);
      updateLevel6Kraken(scene, st, time, dt);
    } else if (st.phase === 'willy') {
      updateLevel6Willy(scene, st, time, dt);
    } else if (st.phase === 'rcp') {
      updateLevel6Rcp(scene, st, time, dt);
    }
  },

  victory: {
    title: 'NIVEAU 6 TERMINÉ !',
    text: 'Le Royaume des glaces est en vue…',
    replayLabel: '↺ REJOUER'
  }
});
