// =========================================================
// CONFIGURATION & ASSETS DU NIVEAU 6
// « Voyage vers le royaume des glaces »
// =========================================================
const LEVEL6_ASSET_DIR = './images/jeu/level6';
// const LEVEL6_MUSIC_PATH = `${LEVEL6_ASSET_DIR}/musique_level6.mp3`;

const LEVEL6_MUSIC_TRACKS = {
 // intro: `${LEVEL6_ASSET_DIR}/musique_level6.mp3`,   // 4 slides d'intro
  siren: `${LEVEL6_ASSET_DIR}/timio_sirene.mp3`,      // Phase 1 : chant des sirènes
  kraken: `${LEVEL6_ASSET_DIR}/combat_kraken.mp3`,    // Phase 2 : combat du Kraken
 // triton: `${LEVEL6_ASSET_DIR}/musique_level6.mp3`,   // Slide du roi Triton
  willy: `${LEVEL6_ASSET_DIR}/willy.mp3`,             // Phase 3 : traversée à dos de Willy
  rcp: `${LEVEL6_ASSET_DIR}/reanimation_timio.mp3`    // Phase 4 : mini-jeu RCP
};


// RACCOURCIS DE TEST TEMPORAIRES (passer à false avant la version finale)
// Touche 1 : aller directement au chant des sirènes (Phase 1)
// Touche 2 : aller directement au combat du Kraken (Phase 2)
// Touche 3 : aller directement à Willy l'orque (Phase 3)
// Touche 4 : aller directement au mini-jeu RCP (Phase 4)
const LEVEL6_DEBUG_SHORTCUTS = true;

// Toutes les images sont dans images/jeu/level6/
// (les fallbacks dessinés en code restent disponibles en secours si une image manque)
const LEVEL6_LOAD_FUTURE_IMAGES = true;

// Durée de la traversée à dos de Willy (en millisecondes) — 120000 = 120 secondes (2 min)
const LEVEL6_WILLY_DURATION_MS = 120000;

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
        "Hélas, dans le chaos du combat, le chant des sirènes a fini par reprendre le dessus : Timio a glissé par-dessus bord ! Heureusement, Willy — un orque fidèle à Dolios — le rattrape sur son dos et file déjà en direction du Royaume des glaces…"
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

function hasValidL6Frame(scene, key, frameName) {
  if (!hasValidL6Texture(scene, key)) return false;
  const tex = scene.textures.get(key);
  return tex.has(String(frameName));
}

function getL6ViewSize(scene) {
  const rScale = typeof RENDER_SCALE === 'number' ? RENDER_SCALE : 1;
  return {
    w: (scene && scene.scale ? scene.scale.width : 800) / rScale,
    h: (scene && scene.scale ? scene.scale.height : 480) / rScale
  };
}

// Synchronise le nombre de cœurs avec le HUD principal en haut à gauche
function syncLevel6HudLives(scene, livesCount) {
  if (!scene) return;
  const maxL = (scene.levelConfig && scene.levelConfig.maxLives) || 3;
  const clamped = Phaser.Math.Clamp(livesCount, 0, maxL);
  scene.lives = clamped;

  let refreshed = false;
  const lifeMethods = [
    'updateLivesUI',
    'updateLives',
    'updateHeartsUI',
    'updateHearts',
    'refreshHearts',
    'drawHearts'
  ];
  for (let i = 0; i < lifeMethods.length; i++) {
    const fnName = lifeMethods[i];
    if (typeof scene[fnName] === 'function') {
      try {
        scene[fnName]();
        refreshed = true;
      } catch (e) {}
    }
  }

    if (!refreshed) {
    ['refreshHUD', 'updateHUD'].forEach((fnName) => {
      if (typeof scene[fnName] === 'function') {
        try { scene[fnName](); } catch (e) {}
      }
    });
  }
}

// Synchronise le nom et le portrait du héros dans le HUD en haut à gauche
// (0 = Timio, 1 = Galathéa, 2 = Célès)
function syncLevel6HudHero(scene, heroName, portraitFrame) {
  if (!scene) return;
  const st = scene.levelState;

  if (scene.levelConfig) {
    if (st && st._origHudTitle === undefined) {
      st._origHudTitle = scene.levelConfig.hudTitle;
      st._origInitialPortrait = scene.levelConfig.initialPortrait;
    }
    if (typeof heroName === 'string') scene.levelConfig.hudTitle = heroName;
    if (typeof portraitFrame === 'number') scene.levelConfig.initialPortrait = portraitFrame;
  }

  const { w, h } = getL6ViewSize(scene);
  const heroRegex = /^(CÉLÈS|CELES|TIMIO|GALATHÉA|GALATHEA)$/i;
  const numFrame = Number(portraitFrame);
  const strFrame = String(portraitFrame);

  const applyFrameSafe = (obj) => {
    if (!obj || typeof obj.setFrame !== 'function' || !obj.texture) return false;
    const tex = obj.texture;
    if (typeof tex.has === 'function') {
      if (tex.has(numFrame)) {
        obj.setFrame(numFrame);
        return true;
      }
      if (tex.has(strFrame)) {
        obj.setFrame(strFrame);
        return true;
      }
    }
    return false;
  };

  let nameUpdated = false;
  let portraitUpdated = false;
  const topLeftImages = [];

  const scanNode = (node) => {
    if (!node || node.active === false) return;

    if (node.type === 'Container' && Array.isArray(node.list)) {
      node.list.forEach(scanNode);
      return;
    }

    if (typeof node.getBounds !== 'function') return;
    let b = null;
    try { b = node.getBounds(); } catch (e) { return; }
    if (!b || b.x > w * 0.35 || b.y > h * 0.25) return;

    if (!nameUpdated && node.type === 'Text' && typeof node.text === 'string') {
      if (heroRegex.test(node.text.trim())) {
        node.setText(heroName);
        nameUpdated = true;
      }
      return;
    }

    if (node.type === 'Image' || node.type === 'Sprite') {
      const tk = node.texture && node.texture.key ? String(node.texture.key).toLowerCase() : '';
      if (/heart|vie|life|pause|sound|audio|mute|btn|button|panel|bg|dot/.test(tk)) return;

      if (!portraitUpdated && tk.includes('portrait')) {
        if (applyFrameSafe(node)) portraitUpdated = true;
        return;
      }

      if (b.centerX < w * 0.12 && b.width > 12 && b.height > 12 && b.width < w * 0.15) {
        const ratio = b.width / b.height;
        const total = node.texture ? (node.texture.frameTotal || 0) : 0;
        if (ratio >= 0.6 && ratio <= 1.5 && total >= 4) {
          topLeftImages.push(node);
        }
      }
    }
  };

  if (scene.children && Array.isArray(scene.children.list)) {
    scene.children.list.forEach((child) => {
      if (!child || child.active === false) return;
      if (child.scrollFactorX !== 0 || child.scrollFactorY !== 0) return;
      scanNode(child);
    });
  }

  if (!portraitUpdated && topLeftImages.length > 0) {
    applyFrameSafe(topLeftImages[0]);
  }
}


// Découpe une planche horizontale PNG à fond transparent en N frames.
function ensureL6StripFrames(scene, key, frameCount, options = {}) {
  if (!hasValidL6Texture(scene, key) || frameCount <= 0) return null;
  const tex = scene.textures.get(key);
  if (tex.__l6Meta && tex.has('0')) {
    return tex.__l6Meta;
  }

  const src = tex.getSourceImage();
  if (!src || !src.width || !src.height) return null;

  const totalW = src.width;
  const totalH = src.height;
  const trimY = options.trimY !== false;
  const perFrameBottomTrim = !!options.perFrameBottomTrim;
  const perFrameTrim = !!options.perFrameTrim;
  const alphaThreshold = 20;

  const rawSlices = [];
  for (let i = 0; i < frameCount; i++) {
    const x0 = Math.round((i * totalW) / frameCount);
    const x1 = Math.round(((i + 1) * totalW) / frameCount);
    rawSlices.push({
      x: x0,
      y: 0,
      w: Math.max(1, x1 - x0),
      h: totalH
    });
  }

  let finalSlices = rawSlices.map((s) => ({ ...s }));

  if (trimY || perFrameBottomTrim || perFrameTrim) {
    try {
      const canvas = document.createElement('canvas');
      canvas.width = totalW;
      canvas.height = totalH;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (ctx) {
        ctx.drawImage(src, 0, 0);
        const imgData = ctx.getImageData(0, 0, totalW, totalH).data;

        const bounds = rawSlices.map((sl) => {
          let minX = sl.x + sl.w;
          let maxX = sl.x - 1;
          let minY = totalH;
          let maxY = -1;

          for (let y = 0; y < totalH; y++) {
            const rowOffset = y * totalW * 4;
            for (let x = sl.x; x < sl.x + sl.w; x++) {
              const a = imgData[rowOffset + x * 4 + 3];
              if (a > alphaThreshold) {
                if (x < minX) minX = x;
                if (x > maxX) maxX = x;
                if (y < minY) minY = y;
                if (y > maxY) maxY = y;
              }
            }
          }

          if (maxY < minY || maxX < minX) {
            return { x: sl.x, y: 0, w: sl.w, h: totalH, valid: false };
          }
          return {
            x: minX,
            y: minY,
            w: maxX - minX + 1,
            h: maxY - minY + 1,
            valid: true
          };
        });

        const validBounds = bounds.filter((b) => b.valid);
        if (validBounds.length > 0) {
          if (perFrameTrim) {
            finalSlices = bounds.map((b, idx) => (
              b.valid
                ? { x: b.x, y: b.y, w: b.w, h: b.h }
                : { ...rawSlices[idx] }
            ));
          } else if (perFrameBottomTrim) {
            finalSlices = bounds.map((b, idx) => (
              b.valid
                ? { x: rawSlices[idx].x, y: b.y, w: rawSlices[idx].w, h: b.h }
                : { ...rawSlices[idx] }
            ));
          } else if (trimY) {
            const globalMinY = Math.min(...validBounds.map((b) => b.y));
            const globalMaxY = Math.max(...validBounds.map((b) => b.y + b.h - 1));
            const globalH = Math.max(1, globalMaxY - globalMinY + 1);
            finalSlices = rawSlices.map((sl) => ({
              x: sl.x,
              y: globalMinY,
              w: sl.w,
              h: globalH
            }));
          }
        }
      }
    } catch (e) {
      finalSlices = rawSlices.map((s) => ({ ...s }));
    }
  }

  finalSlices.forEach((sl, idx) => {
    const fName = String(idx);
    if (!tex.has(fName)) {
      tex.add(fName, 0, sl.x, sl.y, sl.w, sl.h);
    }
  });

  const meta = {
    frameCount,
    frames: finalSlices.map((s) => ({ w: s.w, h: s.h })),
    baseW: finalSlices[0] ? finalSlices[0].w : 1,
    baseH: finalSlices[0] ? finalSlices[0].h : 1,
    maxW: Math.max(...finalSlices.map((s) => s.w)),
    maxH: Math.max(...finalSlices.map((s) => s.h))
  };
  tex.__l6Meta = meta;
  return meta;
}

// Découpe une grille PNG (ex. kraken.png en 2 colonnes × 2 lignes) avec recadrage transparent par frame
function ensureL6GridFrames(scene, key, cols, rows, options = {}) {
  if (!hasValidL6Texture(scene, key) || cols <= 0 || rows <= 0) return null;
  const tex = scene.textures.get(key);
  if (tex.__l6GridMeta && tex.has('0')) {
    return tex.__l6GridMeta;
  }

  const src = tex.getSourceImage();
  if (!src || !src.width || !src.height) return null;

  const totalW = src.width;
  const totalH = src.height;
  const trim = options.trim !== false;
  const alphaThreshold = 20;

  const rawCells = [];
  for (let r = 0; r < rows; r++) {
    const y0 = Math.round((r * totalH) / rows);
    const y1 = Math.round(((r + 1) * totalH) / rows);
    for (let c = 0; c < cols; c++) {
      const x0 = Math.round((c * totalW) / cols);
      const x1 = Math.round(((c + 1) * totalW) / cols);
      rawCells.push({
        x: x0,
        y: y0,
        w: Math.max(1, x1 - x0),
        h: Math.max(1, y1 - y0)
      });
    }
  }

  let finalCells = rawCells.map((cell) => ({ ...cell }));

  if (trim) {
    try {
      const canvas = document.createElement('canvas');
      canvas.width = totalW;
      canvas.height = totalH;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (ctx) {
        ctx.drawImage(src, 0, 0);
        const imgData = ctx.getImageData(0, 0, totalW, totalH).data;

        finalCells = rawCells.map((cell) => {
          let minX = cell.x + cell.w;
          let maxX = cell.x - 1;
          let minY = cell.y + cell.h;
          let maxY = cell.y - 1;

          for (let y = cell.y; y < cell.y + cell.h; y++) {
            const rowOffset = y * totalW * 4;
            for (let x = cell.x; x < cell.x + cell.w; x++) {
              const a = imgData[rowOffset + x * 4 + 3];
              if (a > alphaThreshold) {
                if (x < minX) minX = x;
                if (x > maxX) maxX = x;
                if (y < minY) minY = y;
                if (y > maxY) maxY = y;
              }
            }
          }

          if (maxY < minY || maxX < minX) {
            return { ...cell };
          }
          return {
            x: minX,
            y: minY,
            w: maxX - minX + 1,
            h: maxY - minY + 1
          };
        });
      }
    } catch (e) {
      finalCells = rawCells.map((cell) => ({ ...cell }));
    }
  }

  finalCells.forEach((cell, idx) => {
    const fName = String(idx);
    if (!tex.has(fName)) {
      tex.add(fName, 0, cell.x, cell.y, cell.w, cell.h);
    }
  });

  const meta = {
    frameCount: cols * rows,
    cols,
    rows,
    frames: finalCells.map((f) => ({ w: f.w, h: f.h })),
    baseW: finalCells[0] ? finalCells[0].w : 1,
    baseH: finalCells[0] ? finalCells[0].h : 1
  };
  tex.__l6GridMeta = meta;
  return meta;
}

function loadLevel6Assets(scene) {
  if (!scene || !scene.load) return;

  const images = [
    { key: 'l6_slide1', path: `${LEVEL6_ASSET_DIR}/sallegenerateur.jpeg` },
    { key: 'l6_slide2', path: `${LEVEL6_ASSET_DIR}/refugevaltor.jpeg` },
    { key: 'l6_slide3', path: `${LEVEL6_ASSET_DIR}/repas.jpeg` }
  ];

  if (LEVEL6_LOAD_FUTURE_IMAGES) {
    images.push(
      { key: 'l6_slide4',      path: `${LEVEL6_ASSET_DIR}/depart_port.jpeg` },
      { key: 'l6_siren_bg',    path: `${LEVEL6_ASSET_DIR}/chant_sirene.jpeg` },
      { key: 'l6_siren_strip', path: `${LEVEL6_ASSET_DIR}/timio_celes_chant.png` },
      { key: 'l6_deck_bg',     path: `${LEVEL6_ASSET_DIR}/pont_bateau.jpeg` },
      { key: 'l6_triton',      path: `${LEVEL6_ASSET_DIR}/triton.jpeg` },
      { key: 'l6_sea_bg',      path: `${LEVEL6_ASSET_DIR}/mer_glaces.jpeg` },
      { key: 'l6_deck_close',  path: `${LEVEL6_ASSET_DIR}/gros_plan_bateau.jpeg` },
      { key: 'l6_rcp_strip',   path: `${LEVEL6_ASSET_DIR}/massage_cardiaque.png` },
      { key: 'l6_rcp_close',   path: `${LEVEL6_ASSET_DIR}/massage_cardiaque_gros_plan.png` },
      { key: 'l6_ice_bg',      path: `${LEVEL6_ASSET_DIR}/royaumes_glaces.jpeg` },
      { key: 'l6_kraken',      path: `${LEVEL6_ASSET_DIR}/kraken.png` },
      { key: 'l6_tentacle',    path: `${LEVEL6_ASSET_DIR}/tentacules.png` },
      { key: 'l6_willy_swim',  path: `${LEVEL6_ASSET_DIR}/willy.png` },
      { key: 'l6_willy_jump',  path: `${LEVEL6_ASSET_DIR}/willy_saute.png` },
      { key: 'l6_rock',        path: `${LEVEL6_ASSET_DIR}/rocher_glace.png` }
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

function playL6Music(scene, trackKeyOrRestart = 'intro', restart = false) {
  try {
    if (typeof sfx !== 'undefined' && typeof sfx.stopBGM === 'function') {
      sfx.stopBGM();
    }
  } catch (e) {}

  const st = scene && scene.levelState;
  let trackKey = 'intro';
  let forceRestart = !!restart;

  if (typeof trackKeyOrRestart === 'boolean') {
    forceRestart = trackKeyOrRestart;
    trackKey = (st && st._l6BgmTrackKey) || 'intro';
  } else if (typeof trackKeyOrRestart === 'string' && trackKeyOrRestart) {
    trackKey = trackKeyOrRestart;
  }

  const trackPath =
  (typeof LEVEL6_MUSIC_TRACKS === 'object' && LEVEL6_MUSIC_TRACKS[trackKey]) ||
  null;

if (!trackPath) return;


  if (st && st._l6BgmAudio && st._l6BgmTrackKey === trackKey) {
    if (!forceRestart) {
      applyL6MusicStateToAudio(st._l6BgmAudio);
      if (st._l6BgmAudio.paused) {
        st._l6BgmAudio.play().catch(() => {});
      }
      return;
    }
    stopL6Music(scene);
  } else if (st && st._l6BgmAudio) {
    stopL6Music(scene);
  }

  try {
    const audio = new Audio(trackPath);
    audio.loop = true;
    audio.preload = 'auto';

    // Sécurité supplémentaire : relance au début si l'événement 'ended' se déclenche
    const onEnded = () => {
      if (!st || st._l6BgmAudio !== audio) return;
      try {
        audio.currentTime = 0;
        audio.play().catch(() => {});
      } catch (e) {}
    };
    audio.addEventListener('ended', onEnded);

    applyL6MusicStateToAudio(audio);
    audio.play().catch(() => {});
    if (st) {
      st._l6BgmAudio = audio;
      st._l6BgmTrackKey = trackKey;
      st._l6BgmEndedHandler = onEnded;
      window.__l6ActiveLevelState = st;
    }
  } catch (e) {}
}

function stopL6Music(scene) {
  const st = scene && scene.levelState;
  if (st && st._l6BgmAudio) {
    const audio = st._l6BgmAudio;
    if (st._l6BgmEndedHandler) {
      try { audio.removeEventListener('ended', st._l6BgmEndedHandler); } catch (e) {}
    }
    try {
      audio.pause();
      audio.currentTime = 0;
    } catch (e) {}
    st._l6BgmAudio = null;
    st._l6BgmTrackKey = null;
    st._l6BgmEndedHandler = null;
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
  st.p3ReleaseTimer = null;
  st.p3EcgPulseAt = 0;
  st.p3EcgPulsePower = 0;

  if (st.p2WaterGfx) {
    try { st.p2WaterGfx.destroy(); } catch (e) {}
    st.p2WaterGfx = null;
  }
  st.p2WavesHidden = false;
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
// TEXTURES PROVISOIRES (SECOURS) & DÉCOUPAGE DES PLANCHES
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

  // Kraken provisoire (secours)
  if (!scene.textures.exists('l6_kraken_ph')) {
    const c = document.createElement('canvas');
    c.width = 240;
    c.height = 290;
    const ctx = c.getContext('2d');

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

    ctx.fillStyle = '#b45a8b';
    [[34, 140], [42, 108], [208, 144], [202, 114]].forEach(([sx, sy]) => {
      ctx.beginPath();
      ctx.arc(sx, sy, 4.5, 0, Math.PI * 2);
      ctx.fill();
    });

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

    ctx.fillStyle = '#180514';
    ctx.beginPath();
    ctx.ellipse(94, 162, 4, 8, -0.1, 0, Math.PI * 2);
    ctx.ellipse(146, 162, 4, 8, 0.1, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#1c0c24';
    ctx.beginPath();
    ctx.moveTo(106, 198);
    ctx.lineTo(120, 222);
    ctx.lineTo(134, 198);
    ctx.closePath();
    ctx.fill();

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

  // Tentacule provisoire (secours)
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

  // Willy l'orque + Timio provisoire (secours)
  if (!scene.textures.exists('l6_timio_orque_ph')) {
    const c = document.createElement('canvas');
    c.width = 160;
    c.height = 104;
    const ctx = c.getContext('2d');

    ctx.strokeStyle = '#ff6b6b';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(76, 36);
    ctx.quadraticCurveTo(54, 24, 34, 34);
    ctx.stroke();

    ctx.fillStyle = '#2d4a8a';
    ctx.beginPath();
    ctx.roundRect(68, 32, 24, 22, 6);
    ctx.fill();
    ctx.fillStyle = '#f6cfa9';
    ctx.beginPath();
    ctx.arc(82, 22, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#3b2416';
    ctx.beginPath();
    ctx.arc(80, 18, 10, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#181818';
    ctx.beginPath();
    ctx.arc(87, 22, 1.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#0d1526';
    ctx.beginPath();
    ctx.moveTo(22, 68);
    ctx.lineTo(4, 52);
    ctx.lineTo(14, 72);
    ctx.lineTo(4, 88);
    ctx.lineTo(28, 76);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#0d1526';
    ctx.beginPath();
    ctx.moveTo(68, 52);
    ctx.quadraticCurveTo(56, 26, 48, 32);
    ctx.quadraticCurveTo(56, 48, 86, 52);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#111a2e';
    ctx.beginPath();
    ctx.ellipse(84, 68, 62, 26, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#eef6ff';
    ctx.beginPath();
    ctx.ellipse(90, 82, 46, 13, -0.05, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(116, 59, 10, 5, -0.25, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#0a101f';
    ctx.beginPath();
    ctx.ellipse(94, 86, 16, 7, 0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(130, 66, 2.6, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#9cd9ff';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(84, 68, 62, 26, 0, Math.PI * 1.05, Math.PI * 1.95);
    ctx.stroke();

    scene.textures.addCanvas('l6_timio_orque_ph', c);
  }

  // Rocher / Iceberg provisoire (secours)
  if (!scene.textures.exists('l6_rock_ph')) {
    const c = document.createElement('canvas');
    c.width = 96;
    c.height = 110;
    const ctx = c.getContext('2d');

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

    ctx.fillStyle = 'rgba(14, 38, 70, 0.42)';
    ctx.beginPath();
    ctx.moveTo(44, 6);
    ctx.lineTo(66, 36);
    ctx.lineTo(82, 24);
    ctx.lineTo(92, 108);
    ctx.lineTo(54, 108);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(18, 48);
    ctx.lineTo(44, 6);
    ctx.lineTo(52, 46);
    ctx.stroke();

    scene.textures.addCanvas('l6_rock_ph', c);
  }

  // Particule ronde blanche pour éclaboussures / étincelles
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

  // Pré-découpage automatique des planches PNG transparentes
  ensureL6StripFrames(scene, 'l6_siren_strip', 4);
  ensureL6GridFrames(scene, 'l6_kraken', 2, 2);
  ensureL6StripFrames(scene, 'l6_tentacle', 4);
  ensureL6StripFrames(scene, 'l6_willy_swim', 4);
  ensureL6StripFrames(scene, 'l6_willy_jump', 4, { perFrameBottomTrim: true });
  ensureL6StripFrames(scene, 'l6_rcp_strip', 4);
  ensureL6StripFrames(scene, 'l6_rcp_close', 4, { perFrameTrim: true });
  ensureL6StripFrames(scene, 'l6_rock', 3, { perFrameTrim: true });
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

  const gfx = scene.add.graphics().setScrollFactor(0).setDepth(27);
  if (texKey === 'l6_slide4') {
    gfx.fillGradientStyle(0x0c1430, 0x0c1430, 0x2a3b68, 0x162442, 1);
    gfx.fillRect(0, 0, w, h);
    gfx.fillStyle(0xe8f4ff, 0.9);
    gfx.fillCircle(w * 0.78, h * 0.22, 34);
    gfx.fillStyle(0x0e1d36, 1);
    gfx.fillRect(0, h * 0.62, w, h * 0.38);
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
    gfx.fillStyle(0x4ee6ff, 0.14);
    gfx.fillCircle(w / 2, h * 0.44, 150);
    const t = makeSharpText(scene, w / 2, h * 0.80, "LE ROI TRITON RECONNAÎT L'ANNEAU DE DOLIOS", {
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

function isL6PointerOnHudButton(scene, e) {
  if (!e) return false;
  const tgt = e.target;
  if (tgt && typeof tgt.closest === 'function' && tgt.closest('button, a, input, select, [role="button"]')) {
    return true;
  }
  const canvas = scene && scene.game && scene.game.canvas;
  if (canvas && canvas.getBoundingClientRect && typeof e.clientX === 'number' && typeof e.clientY === 'number') {
    const rect = canvas.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      const relX = (e.clientX - rect.left) / rect.width;
      const relY = (e.clientY - rect.top) / rect.height;
      // Ignore le bouton PAUSE en haut à droite
      if (relX > 0.84 && relY >= 0 && relY < 0.22) return true;
    }
  }
  return false;
}

function getL6DialogueSnapshot(scene) {
  if (!scene) return null;
  const txtObj = scene.dialogueText || scene.dialogText || null;
  const rawText = txtObj && typeof txtObj.text === 'string' ? txtObj.text : '';
  return {
    active: !!scene.dialogueActive,
    idx:
      typeof scene.dialogueIndex === 'number' ? scene.dialogueIndex :
      typeof scene.currentDialogueIndex === 'number' ? scene.currentDialogueIndex :
      typeof scene.dialogueLineIndex === 'number' ? scene.dialogueLineIndex : null,
    queueLen:
      Array.isArray(scene.dialogueQueue) ? scene.dialogueQueue.length :
      Array.isArray(scene.dialogueLines) ? scene.dialogueLines.length : null,
    fullText: typeof scene.dialogueFullText === 'string' ? scene.dialogueFullText : null,
    textLen: rawText.length,
    text: rawText
  };
}

function didL6DialogueProgress(before, after) {
  if (!before || !after) return false;
  if (before.active !== after.active) return true;
  if (before.idx !== null && after.idx !== null && before.idx !== after.idx) return true;
  if (before.queueLen !== null && after.queueLen !== null && before.queueLen !== after.queueLen) return true;
  if (before.fullText !== null && after.fullText !== null && before.fullText !== after.fullText) return true;
  if (before.text !== after.text && !after.text.startsWith(before.text)) return true;
  if (after.textLen - before.textLen > 12) return true;
  return false;
}

function advanceL6ActiveDialogue(scene, st) {
  if (!scene || !st || !isLevel6Active(scene) || scene.isPaused || !scene.dialogueActive) return;

  const methods = [
    'advanceDialogue',
    'nextDialogue',
    'stepDialogue',
    'continueDialogue',
    'progressDialogue',
    'onDialogueNext',
    'onDialogueConfirm'
  ];
  for (let i = 0; i < methods.length; i++) {
    const fn = methods[i];
    if (typeof scene[fn] === 'function') {
      try {
        scene[fn]();
        return;
      } catch (e) {}
    }
  }

  if (
    scene.dialogueBox &&
    typeof scene.dialogueBox.listenerCount === 'function' &&
    scene.dialogueBox.listenerCount('pointerdown') > 0
  ) {
    try {
      scene.dialogueBox.emit('pointerdown');
      return;
    } catch (e) {}
  }

    st._l6ForwardingDialogueKey = true;
  try {
  window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', bubbles: true, cancelable: true }));
  } catch (e) {}
  st._l6ForwardingDialogueKey = false;
}

function setupLevel6UnifiedInput(scene, st) {
  if (!scene || !st) return;
  if (typeof st.unifiedInputCleanup === 'function') {
    try { st.unifiedInputCleanup(); } catch (e) {}
    st.unifiedInputCleanup = null;
  }

  let wasDialogueActive = !!scene.dialogueActive;
  let dialogueOpenedAt = wasDialogueActive ? performance.now() : 0;
  let lastAdvanceMs = 0;
  let padWasReleased = false;

  const scheduleDialogueAdvance = (waitForEngineFirst) => {
    const now = performance.now();
    if (!isLevel6Active(scene) || scene.isPaused || !scene.dialogueActive) return;
    if (now - dialogueOpenedAt < 280) return;
    if (now - lastAdvanceMs < 260) return;
    lastAdvanceMs = now;

    if (!waitForEngineFirst) {
      advanceL6ActiveDialogue(scene, st);
      return;
    }

    const snapBefore = getL6DialogueSnapshot(scene);
    setTimeout(() => {
      if (!isLevel6Active(scene) || scene.isPaused || !scene.dialogueActive) return;
      if (didL6DialogueProgress(snapBefore, getL6DialogueSnapshot(scene))) return;
      advanceL6ActiveDialogue(scene, st);
    }, 120);
  };

  const onUnifiedKeyDown = (e) => {
    if (st._l6ForwardingDialogueKey) return;
    if (!isLevel6Active(scene) || scene.isPaused || !scene.dialogueActive) return;
    if (e.repeat) return;
    if (
      e.code === 'Space' ||
      e.key === ' ' ||
      e.code === 'Enter' ||
      e.code === 'KeyE'
    ) {
      scheduleDialogueAdvance(true);
    }
  };

  const onUnifiedPointerDown = (e) => {
    if (!isLevel6Active(scene) || scene.isPaused || !scene.dialogueActive) return;
    if (isL6PointerOnHudButton(scene, e)) return;
    scheduleDialogueAdvance(true);
  };

  window.addEventListener('keydown', onUnifiedKeyDown, true);
  window.addEventListener('pointerdown', onUnifiedPointerDown, false);

  const pollTimer = scene.time.addEvent({
    delay: 30,
    loop: true,
    callback: () => {
      if (!scene.sys || !scene.sys.isActive() || !isLevel6Active(scene)) return;

      const isNow = !!scene.dialogueActive;
      if (isNow && !wasDialogueActive) {
        dialogueOpenedAt = performance.now();
        padWasReleased = false;
      }
      wasDialogueActive = isNow;

      if (!isNow || scene.isPaused) return;

      const pads = navigator.getGamepads ? navigator.getGamepads() : [];
      let pad = null;
      for (let i = 0; i < pads.length; i++) {
        if (pads[i] && pads[i].connected) {
          pad = pads[i];
          break;
        }
      }
      if (!pad) return;

      const confirmNow = !!(pad.buttons[0] && pad.buttons[0].pressed); // Croix × DualSense
      if (!confirmNow) {
        padWasReleased = true;
      } else if (padWasReleased && performance.now() - dialogueOpenedAt >= 280) {
        padWasReleased = false;
      }
    }
  });

  st.unifiedInputCleanup = () => {
    window.removeEventListener('keydown', onUnifiedKeyDown, true);
    window.removeEventListener('pointerdown', onUnifiedPointerDown, false);
    if (pollTimer && typeof pollTimer.remove === 'function') {
      try { pollTimer.remove(false); } catch (e) {}
    }
  };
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
  let padWasReleased = false;
  let pollTimer = null;

  const isAllowed = () => (typeof canTriggerFn === 'function' ? canTriggerFn() : true);

  const cleanup = () => {
    if (closed) return;
    closed = true;
    window.removeEventListener('keydown', onKeyDown, true);
    window.removeEventListener('pointerdown', onPointerDown, true);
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
      e.key === ' ' ||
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

  const onPointerDown = (e) => {
    if (closed || scene.isPaused || scene.dialogueActive) return;
    if (performance.now() - openedAt < 280) return;
    if (isL6PointerOnHudButton(scene, e)) return;
    triggerReveal();
  };

  window.addEventListener('keydown', onKeyDown, true);
  window.addEventListener('pointerdown', onPointerDown, true);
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

      const confirmNow = !!(pad.buttons[0] && pad.buttons[0].pressed); // Croix × DualSense
      if (!confirmNow) {
        padWasReleased = true;
      } else if (padWasReleased && performance.now() - openedAt >= 280) {
        padWasReleased = false;
        triggerReveal();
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
  playL6Music(scene, 'intro');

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

 const { h } = getL6ViewSize(scene);
const deckY = st.p1DeckY || Math.round(h * 0.704); // ≈ 338 px
const celesX = 160;

if (scene.player) {
  scene.player.setVelocity(0, 0);
  if (scene.player.body) scene.player.body.enable = false;
  scene.player.setOrigin(0.5, 1);
  scene.player.setPosition(celesX, deckY - 2);
  scene.player.setFlipX(false); // tournée vers la droite, face à Triton
  scene.player.setAlpha(1);
  scene.player.setDepth(29); // devant le fond triton.jpeg (depth 27)
  scene.player.setVisible(true);
  if (typeof scene.playHeroAnim === 'function') {
    try { scene.playHeroAnim('idle'); } catch (e) {}
  }
}
playL6Music(scene, 'triton');

  if (scene.player && Array.isArray(st.transitionExtras)) {
  const sh = scene.add.ellipse(celesX, deckY - 1, 44, 11, 0x100805, 0.44)
    .setScrollFactor(0)
    .setDepth(28.5);
  st.transitionExtras.push(sh);
}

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
  if (!scene || scene.isGameOver) return;
  scene.isGameOver = true;
  scene.isClimbing = false;
  scene.dialogueActive = false;
  if (scene.dialogueBox && typeof scene.dialogueBox.setVisible === 'function') {
    scene.dialogueBox.setVisible(false);
  }

  if (typeof scene.resetJoystick === 'function') scene.resetJoystick();
  if (typeof controls !== 'undefined' && controls) {
    controls.left = false;
    controls.right = false;
    controls.up = false;
    controls.down = false;
  }

  // Met la musique L6 en pause pour laisser le jingle de défaite ressortir proprement
  // (elle reprendra automatiquement via playL6Music au redémarrage de la phase)
  if (st && st._l6BgmAudio && !st._l6BgmAudio.paused) {
    try { st._l6BgmAudio.pause(); } catch (e) {}
  }

  if (typeof sfx !== 'undefined' && typeof sfx.gameOver === 'function') {
    try { sfx.gameOver(); } catch (e) {}
  }
  if (scene.cameras && scene.cameras.main) {
    scene.cameras.main.shake(360, 0.018);
  }

  let didPause = false;
  if (scene.physics && scene.physics.world) {
    scene.physics.world.pause();
    didPause = true;
  }
  if (scene.anims && typeof scene.anims.pauseAll === 'function') {
    scene.anims.pauseAll();
  }

  const { w, h } = getL6ViewSize(scene);
  const cx = (typeof GAME_WIDTH === 'number' ? GAME_WIDTH : w) / 2;
  const cy = (typeof GAME_HEIGHT === 'number' ? GAME_HEIGHT : h) / 2;

  const titleStr = titleText || 'PLUS DE VIES !';
  const bodyStr = subtitleText || 'Tu as perdu tes 3 cœurs...\nAppuie sur × ou clique pour recommencer.';
  const buttonStr = btnLabel || '↺ RECOMMENCER';
  const isLongTitle = titleStr.length > 16 || titleStr.includes('\n');

  const backdrop = scene.add.rectangle(cx, cy, cx * 2, cy * 2, 0x05040c, 0.86)
    .setScrollFactor(0).setDepth(130);

  const panel = makeHDPanel(scene, cx, cy, 504, 250, {
    topColor: '#260e38',
    bottomColor: '#12061c',
    borderColor: '#ff3b5c',
    borderWidth: 2.8,
    radius: 16,
    alpha: 0.98
  }).setScrollFactor(0).setDepth(131);

  const titleTxt = makeSharpText(scene, cx, isLongTitle ? cy - 68 : cy - 78, titleStr, {
    isTitle: true,
    fontSize: isLongTitle ? '19px' : '27px',
    color: '#ff595e',
    align: 'center',
    lineSpacing: 4,
    wordWrap: { width: 452 }
  }).setOrigin(0.5).setScrollFactor(0).setDepth(132);

  const bodyTxt = makeSharpText(scene, cx, isLongTitle ? cy + 2 : cy - 22, bodyStr, {
    fontSize: '15px',
    fontStyle: 'bold',
    color: '#ffffff',
    align: 'center',
    lineSpacing: isLongTitle ? 5 : 6,
    wordWrap: { width: 448 }
  }).setOrigin(0.5).setScrollFactor(0).setDepth(132);

  const btnY = isLongTitle ? cy + 72 : cy + 62;
  const restartBtn = makeHDPanel(scene, cx, btnY, 330, 52, {
    topColor: '#8338ec',
    bottomColor: '#4c1182',
    borderColor: '#f3d9fa',
    borderWidth: 2.2,
    radius: 13,
    alpha: 0.98
  })
    .setScrollFactor(0)
    .setDepth(133)
    .setInteractive({ useHandCursor: true });
  restartBtn.hdRadius = 13;

  const restartTxt = makeSharpText(scene, cx, btnY, buttonStr, {
    fontSize: '16px',
    fontStyle: 'bold',
    color: '#ffffff'
  }).setOrigin(0.5).setScrollFactor(0).setDepth(134);

      scene.gameOverElements = [backdrop, panel, titleTxt, bodyTxt, restartBtn, restartTxt];

  const RESTART_LOCK_MS = 1000;
  const openedAt = performance.now();
  let cleaned = false;
  let handled = false;
  let unlockTimer = null;
  let padPollTimer = null;
  let padWasReleased = false;

  restartBtn.setAlpha(0.55);
  restartTxt.setAlpha(0.65);

  const onRetryKeyDown = (e) => {
    if (cleaned || handled || scene.isPaused || !isLevel6Active(scene)) return;
    const isRestartKey =
      e.code === 'Enter' ||
      e.code === 'Space' ||
      e.key === ' ' ||
      e.code === 'KeyX' ||
      (typeof e.key === 'string' && e.key.toLowerCase() === 'x');
    if (!isRestartKey) return;

    e.preventDefault();
    e.stopPropagation();
    if (e.repeat || performance.now() - openedAt < RESTART_LOCK_MS) return;
    confirmRestart();
  };

  const cleanupModal = () => {
    if (cleaned) return;
    cleaned = true;

    if (unlockTimer !== null) {
      window.clearTimeout(unlockTimer);
      unlockTimer = null;
    }
    if (padPollTimer !== null) {
      window.clearInterval(padPollTimer);
      padPollTimer = null;
    }

    window.removeEventListener('keydown', onRetryKeyDown, true);

    try { restartBtn.disableInteractive(); } catch (e) {}

    if (scene.gameOverNav) {
      try { scene.gameOverNav.destroy(); } catch (e) {}
      scene.gameOverNav = null;
    }
    if (Array.isArray(scene.gameOverElements)) {
      scene.gameOverElements.forEach((el) => {
        if (el && typeof el.destroy === 'function') {
          try { el.destroy(); } catch (e) {}
        }
      });
      scene.gameOverElements = [];
    }

    try {
      if (scene.anims && typeof scene.anims.resumeAll === 'function') scene.anims.resumeAll();
      if (didPause && scene.physics && scene.physics.world) scene.physics.world.resume();
    } catch (e) {}

    scene.isGameOver = false;
  };

  const confirmRestart = () => {
    if (handled || cleaned || scene.isLeavingScene || !isLevel6Active(scene)) return;
    if (performance.now() - openedAt < RESTART_LOCK_MS) return;
    handled = true;

    cleanupModal();

    if (typeof sfx !== 'undefined') {
      if (typeof sfx.init === 'function') sfx.init();
      if (typeof sfx.blip === 'function') sfx.blip();
    }
    if (typeof scene.resetJustPressed === 'function') scene.resetJustPressed();

    if (typeof onRetry === 'function') {
      onRetry();
    } else {
      scene.isLeavingScene = true;
      scene.scene.restart({ levelId: scene.levelId, selectedHeroId: scene.selectedHeroId });
    }
  };

  restartBtn.on('pointerup', confirmRestart);
  window.addEventListener('keydown', onRetryKeyDown, true);

  if (typeof GamepadMenuNavigator === 'function') {
    scene.gameOverNav = new GamepadMenuNavigator(scene, [
      { rect: restartBtn, text: restartTxt, onActivate: confirmRestart }
    ]);
    scene.gameOverNav.resetInputLatch();
  }

  // Polling direct de la Croix × (DualSense buttons[0]), indépendant de GamepadMenuNavigator
  padPollTimer = window.setInterval(() => {
    if (cleaned || handled || scene.isLeavingScene || !isLevel6Active(scene) || scene.isPaused) return;
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    let pad = null;
    for (let i = 0; i < pads.length; i++) {
      if (pads[i] && pads[i].connected) {
        pad = pads[i];
        break;
      }
    }
    if (!pad) return;

    const confirmNow = !!(pad.buttons[0] && pad.buttons[0].pressed);
    if (performance.now() - openedAt < RESTART_LOCK_MS) {
      // Si × est maintenu pendant le verrou, il faudra le relâcher avant de valider
      padWasReleased = !confirmNow;
      return;
    }
    if (!confirmNow) {
      padWasReleased = true;
    } else if (padWasReleased) {
      padWasReleased = false;
      confirmRestart();
    }
  }, 30);

  unlockTimer = window.setTimeout(() => {
    unlockTimer = null;
    if (cleaned || handled || !isLevel6Active(scene)) return;
    try {
      restartBtn.setAlpha(1);
      restartTxt.setAlpha(1);
    } catch (e) {}
  }, RESTART_LOCK_MS);

  // Nettoie aussi la modale si tu quittes via Pause ou appuies sur 1/2/3/4 (debug)
  trackL6Cleanup(st, cleanupModal);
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
// PHASE 1 — LE CHANT DES SIRÈNES (CÉLÈS RETIENT TIMIO)
// =========================================================
function drawL6SirenFallback(scene, st, w, h) {
  const bg = trackL6Obj(st, scene.add.graphics().setScrollFactor(0).setDepth(-8));
  bg.fillGradientStyle(0x0b1228, 0x0b1228, 0x162f4f, 0x0f1f38, 1);
  bg.fillRect(0, 0, w, h * 0.62);
  bg.fillStyle(0x0e344c, 1);
  bg.fillRect(0, h * 0.42, w, h * 0.25);
  bg.fillStyle(0x4ef5d6, 0.22);
  bg.fillCircle(w * 0.85, h * 0.48, 86);
  bg.fillStyle(0x3a2419, 1);
  bg.fillRect(0, h * 0.60, w * 0.78, h * 0.40);
  addL6DebugImageNote(scene, st.phaseObjects, 'chant_sirene.jpeg + timio_celes_chant.png', w - 12, 12);
}

function triggerL6SirenPull(scene) {
  const st = scene && scene.levelState;
  if (!st || st.phase !== 'siren' || st.p0Failed || st.p0Won || scene.isPaused || scene.dialogueActive) return;

  // Anti-rebond : empêche le double déclenchement si keydown + onAction tirent sur la même pression
  const now = performance.now();
  if (now - (st.p0LastPullMs || 0) < 95) return;
  st.p0LastPullMs = now;

  const { h } = getL6ViewSize(scene);
  st.p0Pos = Math.max(0, st.p0Pos - 0.020);
  st.p0AnimBoost = 0.28;
  st.p0Shake = 0.09;
  playL6Tone(300, 440, 0.07, 'triangle', 0.06);

  if (st.p0Sprite) {
    spawnL6Burst(scene, st, st.p0Sprite.x - 16, h * 0.72 - 20, 0x9be7ff, 5, 40, 120);
  }
}


function startLevel6SirenPhase(scene, withIntroDialogue = true) {
  const st = scene && scene.levelState;
  if (!st || !isLevel6Active(scene)) return;

  clearL6TransitionBg(st);
  clearL6PhaseObjects(scene, st);

  const { w, h } = getL6ViewSize(scene);

  st.introSlidesActive = false;
  st.tritonSlideActive = false;
  st.phase = 'siren';
  st.p0Pos = 0.46; // 0 = sauvé (gauche), 1 = tombé à l'eau (droite)
  st.p0Title = null;
  st.p0AnimTime = 0;
  st.p0AnimBoost = 0;
  st.p0Shake = 0;
  st.p0LastPullMs = 0;
  st.p0Sprite = null;
  st.p0FallbackFig = null;
  st.p0Failed = false;
  st.p0Won = false;

  setL6ObjectiveBannerVisible(scene, false);
  syncLevel6HudHero(scene, 'CÉLÈS', 2);
  syncLevel6HudLives(scene, 3);
  playL6Music(scene, 'siren');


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

  // Fond chant_sirene.jpeg (avec fallback si manquant)
  if (hasValidL6Texture(scene, 'l6_siren_bg')) {
    trackL6Obj(st, scene.add.image(w / 2, h / 2, 'l6_siren_bg')
      .setDisplaySize(w, h)
      .setScrollFactor(0)
      .setDepth(-8));
  } else {
    drawL6SirenFallback(scene, st, w, h);
  }

  // Petite lueur des sirènes côté mer droite
  const sirenGlow = trackL6Obj(st, scene.add.circle(w * 0.88, h * 0.56, 70, 0x52ffde, 0.16)
    .setScrollFactor(0)
    .setDepth(4));
  scene.tweens.add({
    targets: sirenGlow,
    alpha: { from: 0.10, to: 0.28 },
    scale: { from: 0.9, to: 1.15 },
    duration: 1200,
    yoyo: true,
    repeat: -1
  });

      // Sprite Célès + Timio (4 frames) — décalée de +40 px à droite et -20 px en haut
  const sirenMeta = ensureL6StripFrames(scene, 'l6_siren_strip', 4);
  if (hasValidL6Frame(scene, 'l6_siren_strip', '0')) {
    const spr = trackL6Obj(st, scene.add.image(w * 0.46 + 40, h * 0.84 - 20, 'l6_siren_strip', '0')
      .setOrigin(0.5, 1)
      .setScrollFactor(0)
      .setDepth(12));
    const refH = (sirenMeta && sirenMeta.baseH) || spr.height || 1;
    spr.setScale(178 / refH);
    st.p0Sprite = spr;
  } else {
    const ph = trackL6Obj(st, scene.add.rectangle(w * 0.46 + 40, h * 0.72 - 20, 120, 90, 0x62b6ff, 0.85)
      .setStrokeStyle(2, 0xffffff, 1)
      .setScrollFactor(0)
      .setDepth(12));
    st.p0FallbackFig = ph;
  }

  // HUD Jauge de force en haut
  const barW = 360;
  const barX = w / 2;
  const barY = 52;
  trackL6Obj(st, makeSharpText(scene, barX, barY - 24, 'RETIENS TIMIO !', {
    fontSize: '15px',
    fontStyle: 'bold',
    color: '#ffe66d',
    stroke: '#07050f',
    strokeThickness: 4
  }).setOrigin(0.5).setScrollFactor(0).setDepth(32));

  trackL6Obj(st, scene.add.rectangle(barX, barY, barW + 8, 22, 0x0b0719, 0.88)
    .setStrokeStyle(2, 0x8de2ff, 0.9)
    .setScrollFactor(0)
    .setDepth(31));
  st.p0FillLeft = trackL6Obj(st, scene.add.rectangle(barX - barW / 2, barY, barW * 0.5, 16, 0x3ec6ff, 1)
    .setOrigin(0, 0.5)
    .setScrollFactor(0)
    .setDepth(32));
  st.p0Marker = trackL6Obj(st, scene.add.rectangle(barX, barY, 10, 28, 0xffffff, 1)
    .setStrokeStyle(1.5, 0x090714, 1)
    .setScrollFactor(0)
    .setDepth(33));

  trackL6Obj(st, makeSharpText(scene, barX - barW / 2, barY + 20, '◄ SAUVÉ', {
    fontSize: '11px',
    fontStyle: 'bold',
    color: '#7ef4ff',
    stroke: '#07050f',
    strokeThickness: 3
  }).setOrigin(0, 0.5).setScrollFactor(0).setDepth(32));

  trackL6Obj(st, makeSharpText(scene, barX + barW / 2, barY + 20, 'MER ►', {
    fontSize: '11px',
    fontStyle: 'bold',
    color: '#ff7b89',
    stroke: '#07050f',
    strokeThickness: 3
  }).setOrigin(1, 0.5).setScrollFactor(0).setDepth(32));

  st.p0BarW = barW;
  st.p0BarX = barX;

  const onP0KeyDown = (e) => {
    if (st.phase !== 'siren' || e.repeat || scene.isPaused || scene.dialogueActive) return;
    if (e.code === 'KeyX' || e.code === 'Space' || e.code === 'Enter') {
      e.preventDefault();
      triggerL6SirenPull(scene);
    }
  };
  const onP0PointerDown = (pointer, currentlyOver) => {
    if (st.phase !== 'siren' || scene.isPaused || scene.dialogueActive) return;
    if (currentlyOver && currentlyOver.length > 0) return;
    triggerL6SirenPull(scene);
  };
  window.addEventListener('keydown', onP0KeyDown);
  if (scene.input) scene.input.on('pointerdown', onP0PointerDown);
  trackL6Cleanup(st, () => {
    window.removeEventListener('keydown', onP0KeyDown);
    if (scene.input) scene.input.off('pointerdown', onP0PointerDown);
  });

  if (withIntroDialogue && typeof scene.startDialogue === 'function') {
    scene.startDialogue([
      {
        speaker: '',
        portraitKey: null,
        portraitFrame: null,
        noPortrait: true,
        color: '#9ef7ff',
        text: "Au cœur des Eaux interdites, un chant envoûtant s'élève des vagues… Les sirènes appellent Timio !"
      },
      {
        speaker: 'Célès',
        portraitKey: null,
        portraitFrame: null,
        noPortrait: true,
        color: '#ffd4eb',
        text: "Timio ! Réveille-toi ! Ne t'approche pas du bord !"
      }
    ]);
  }
}

function updateLevel6Siren(scene, st, time, dt) {
  if (st.p0Failed || st.p0Won) return;

  const { w, h } = getL6ViewSize(scene);

  // Traction des sirènes avec effet de vagues (sans limite de temps)
  const sirenPull = 0.082 + Math.sin(time * 0.0028) * 0.020;
  st.p0Pos = Math.min(1, st.p0Pos + sirenPull * dt);
  st.p0AnimBoost = Math.max(0, st.p0AnimBoost - dt);
  st.p0Shake = Math.max(0, st.p0Shake - dt);

  // +35 px sur la course pour tomber pile sur w * 0.46 + 40 (408 px) au départ sans à-coup
  const minX = w * 0.25 + 35;
  const maxX = w * 0.72 + 35;
  const jitter = st.p0Shake > 0 ? Math.sin(time * 0.09) * 5 : 0;
  const curX = Phaser.Math.Linear(minX, maxX, st.p0Pos) + jitter;

  if (st.p0Sprite && hasValidL6Frame(scene, 'l6_siren_strip', '0')) {
    const fps = st.p0AnimBoost > 0 ? 11 : 6;
    st.p0AnimTime += dt * fps;
    const frameIdx = String(Math.floor(st.p0AnimTime) % 4);
    if (hasValidL6Frame(scene, 'l6_siren_strip', frameIdx)) {
      st.p0Sprite.setFrame(frameIdx);
    }
    st.p0Sprite.x = curX;
    st.p0Sprite.y = h * 0.84 - 20 + Math.sin(time * 0.008) * 2;
  } else if (st.p0FallbackFig) {
    st.p0FallbackFig.x = curX;
  }

  if (st.p0FillLeft) {
    st.p0FillLeft.setSize(st.p0BarW * Phaser.Math.Clamp(1 - st.p0Pos, 0, 1), 16);
    st.p0FillLeft.setFillStyle(
      st.p0Pos > 0.7 ? 0xff476f : (st.p0Pos < 0.35 ? 0x3dff8b : 0x3ec6ff),
      1
    );
  }
  if (st.p0Marker) {
    st.p0Marker.x = st.p0BarX - st.p0BarW / 2 + st.p0BarW * st.p0Pos;
  }

  // Victoire immédiate quand on atteint le bout gauche « SAUVÉ »
  if (st.p0Pos <= 0.02) {
    st.p0Won = true;
    if (st.p0Title) st.p0Title.setText('TIMIO EST SAUVÉ !');
    playL6Tone(520, 880, 0.25, 'triangle', 0.09);
    spawnL6Burst(scene, st, curX, h * 0.68 - 20, 0x8effc1, 18, 70, 220);

    const next = () => startLevel6KrakenPhase(scene, true);
    trackL6Timer(st, scene.time.delayedCall(600, () => {
      if (!isLevel6Active(scene) || st.phase !== 'siren') return;
      if (typeof scene.startDialogue === 'function') {
        scene.startDialogue([
          {
            speaker: 'Célès',
            portraitKey: null,
            portraitFrame: null,
            noPortrait: true,
            color: '#ffd4eb',
            text: "Ouf… je t'ai retenu de justesse ! — Mais l'eau se soulève… un Kraken géant surgit des flots !"
          }
        ], next);
      } else {
        next();
      }
    }));
    return;
  }

  if (st.p0Pos >= 1) {
    st.p0Failed = true;
      showL6RetryOverlay(
      scene,
      st,
      'TIMIO A ÉTÉ ATTIRÉ\nPAR LES SIRÈNES…',
      'Martèle [X] ou [ESPACE] plus vite pour le retenir loin du bord !',
      '↺ RECOMMENCER',
      () => startLevel6SirenPhase(scene, false)
    );
  }
}


// =========================================================
// PHASE 2 — COMBAT : CÉLÈS VS LE KRAKEN (SUR LE PONT)
// =========================================================
function drawL6DeckFallback(scene, st, w, h, floorY) {
  const bg = trackL6Obj(st, scene.add.graphics().setScrollFactor(0).setDepth(-8));
  bg.fillGradientStyle(0x090a1d, 0x090a1d, 0x1e2c52, 0x121933, 1);
  bg.fillRect(0, 0, w, floorY);
  bg.fillStyle(0xdde9ff, 0.85);
  bg.fillCircle(w * 0.25, h * 0.20, 30);
  bg.fillStyle(0x88b4ff, 0.14);
  bg.fillCircle(w * 0.25, h * 0.20, 62);
  bg.fillStyle(0x0d213d, 1);
  bg.fillRect(0, floorY - 125, w, 125);
  bg.fillStyle(0x16355c, 0.9);
  for (let x = -20; x < w + 60; x += 64) {
    bg.fillEllipse(x + 28, floorY - 120, 82, 20);
  }
  bg.fillStyle(0x2a1b14, 1);
  bg.fillRect(190, 20, 18, floorY - 40);
  bg.fillRect(92, 92, 214, 10);
  bg.fillStyle(0x252d44, 0.72);
  bg.beginPath();
  bg.moveTo(106, 102);
  bg.lineTo(292, 102);
  bg.lineTo(270, 224);
  bg.lineTo(124, 214);
  bg.closePath();
  bg.fillPath();
  bg.fillStyle(0x472d1f, 1);
  bg.fillRect(0, floorY - 52, w * 0.72, 10);
  for (let rx = 24; rx < w * 0.72; rx += 56) {
    bg.fillRect(rx, floorY - 52, 8, 52);
  }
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

function updateL6KrakenHud(scene, st) {
  if (!st || !st.p1Hud) return;
  const ratio = Phaser.Math.Clamp(st.p1KrakenHp / st.p1KrakenMaxHp, 0, 1);
  if (st.p1Hud.hpFill) {
    st.p1Hud.hpFill.setSize(Math.max(0, st.p1Hud.barW * ratio), st.p1Hud.barH);
  }
  if (st.p1Hud.hpText) {
    st.p1Hud.hpText.setText('KRAKEN');
  }
  syncLevel6HudLives(scene, st.p1Hearts);
}

function getL6ConnectedGamepad() {
  const pads = navigator.getGamepads ? navigator.getGamepads() : [];
  for (let i = 0; i < pads.length; i++) {
    if (pads[i] && pads[i].connected) return pads[i];
  }
  return null;
}

function fireCelesDaggerAttack(scene) {
  const st = scene && scene.levelState;
  if (!st || st.phase !== 'kraken' || st.p1Failed || st.p1Defeated) return;
  if (!scene.player || scene.dialogueActive || scene.isPaused) return;

  try {
    if (typeof HeroCombat !== 'undefined' && typeof HeroCombat.performAttack === 'function') {
      HeroCombat.performAttack(scene, null, null);
    }
  } catch (e) {}
}

function fireCelesKrakenBolt(scene, isUltimate = false) {
  if (isUltimate) return; // Ultime bloqué tant qu'il n'est pas débloqué
  const st = scene && scene.levelState;
  if (!st || st.phase !== 'kraken' || st.p1Failed || st.p1Defeated) return;
  if (!scene.player || scene.dialogueActive || scene.isPaused) return;

  const now = performance.now();
  if (now - (st.p1LastShotMs || 0) < 260) return;
  st.p1LastShotMs = now;

   // Sprite / pose d'attaque de Célès via HeroCombat, sans lancer la dague
  if (typeof HeroCombat !== 'undefined' && typeof HeroCombat.performAttack === 'function') {
    HeroCombat.performAttack(scene, null, null, { skipProjectile: true });
  }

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
  updateL6KrakenHud(scene, st);
  spawnL6Burst(scene, st, hitX, hitY, 0x8be9ff, 10, 55, 175);
  playL6Tone(190, 95, 0.1, 'square', 0.055);

  if (st.p1KrakenSprite) {
    if (typeof st.p1KrakenSprite.setTint === 'function') {
      st.p1KrakenSprite.setTint(0xffcce0);
      trackL6Timer(st, scene.time.delayedCall(95, () => {
        if (st.p1KrakenSprite && st.p1KrakenSprite.active && typeof st.p1KrakenSprite.clearTint === 'function') {
          st.p1KrakenSprite.clearTint();
        }
      }));
    }
    st.p1KrakenHitShake = 0.16;
    st.p1KrakenRecoil = 1.0;
  }

  // Déclenchement de la phase furie à 50 % PV
  if (!st.p1Enraged && st.p1KrakenHp > 0 && st.p1KrakenHp <= st.p1KrakenMaxHp * 0.5) {
    st.p1Enraged = true;
    playL6Tone(175, 58, 0.36, 'sawtooth', 0.09);
    spawnL6Burst(scene, st, st.p1KrakenBaseX - 18, st.p1KrakenBaseY - 125, 0xff4dff, 20, 80, 240);
    if (!st.p1HeartDropped) {
      st.p1HeartDropped = true;
      spawnL6HeartPickup(scene, st);
    }
  }

  if (st.p1KrakenHp <= 0) {
    st.p1Defeated = true;
    destroyL6HeartPickup(st);
    st.p1Hazards.forEach((hz) => destroyL6Hazard(hz));
    st.p1Hazards = [];
    st.p1Bolts.forEach((b) => {
      try { if (b.obj && b.obj.destroy) b.obj.destroy(); } catch (e) {}
    });
    st.p1Bolts = [];

    playL6Tone(140, 48, 0.55, 'sawtooth', 0.1);
    spawnL6Burst(scene, st, st.p1KrakenBaseX, st.p1KrakenBaseY - 90, 0xffd166, 24, 90, 270);

    if (st.p1KrakenSprite) {
      scene.tweens.add({
        targets: st.p1KrakenSprite,
        y: st.p1KrakenBaseY + 260,
        alpha: 0.2,
        angle: 8,
        duration: 1100,
        ease: 'Sine.easeIn'
      });
    }
    if (st.p1KrakenAura) {
      scene.tweens.add({
        targets: st.p1KrakenAura,
        y: st.p1KrakenBaseY + 140,
        alpha: 0,
        duration: 800,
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
  updateL6KrakenHud(scene, st);
  playL6Tone(150, 65, 0.22, 'sawtooth', 0.11);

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
      'PLUS DE VIES !',
      'Tu as perdu tes 3 cœurs...\nAppuie sur × ou clique pour recommencer.',
      '↺ RECOMMENCER',
      () => startLevel6KrakenPhase(scene, false)
    );
  }
}

// =========================================================
// OUTILS DE PHASE 2 (COLLIDER PONT, ORBES, TENTACULES, VAGUES)
// =========================================================
function setL6FloorColliderY(scene, targetY) {
  if (
    !scene ||
    !scene.platforms ||
    !scene.platforms.children ||
    !Array.isArray(scene.platforms.children.entries)
  ) {
    return;
  }
  try {
    scene.platforms.getChildren().forEach((tile) => {
      if (!tile || !tile.active || !tile.texture) return;
      if (tile.texture.key === 'l6_floor_top') {
        tile.y = targetY + 16;
        if (tile.body && typeof tile.body.updateFromGameObject === 'function') tile.body.updateFromGameObject();
      } else if (tile.texture.key === 'l6_floor_deep') {
        tile.y = targetY + 48;
        if (tile.body && typeof tile.body.updateFromGameObject === 'function') tile.body.updateFromGameObject();
      }
    });
  } catch (e) {}
}

// =========================================================
// TEXTURES PROPRES : CRACHATS D'ENCRE & DÉCOUPAGE TENTACULES
// =========================================================
function ensureL6InkSpitTextures(scene) {
  if (!scene || !scene.textures) return;

  // Missile d'encre effilé orienté vers la GAUCHE (nez à x≈5, queue à x≈68)
  if (!scene.textures.exists('l6_ink_spit')) {
    const c = document.createElement('canvas');
    c.width = 74;
    c.height = 30;
    const ctx = c.getContext('2d');

    // Léger halo violet sombre autour de la tête
    const halo = ctx.createRadialGradient(18, 15, 2, 18, 15, 16);
    halo.addColorStop(0, 'rgba(204, 72, 255, 0.52)');
    halo.addColorStop(0.65, 'rgba(84, 18, 118, 0.22)');
    halo.addColorStop(1, 'rgba(20, 4, 30, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.ellipse(20, 15, 18, 12, 0, 0, Math.PI * 2);
    ctx.fill();

    // Silhouette extérieure sombre (contour pixel-art cohérent avec le Kraken)
    ctx.fillStyle = '#0d0418';
    ctx.beginPath();
    ctx.moveTo(4, 15);
    ctx.quadraticCurveTo(14, 5, 28, 7);
    ctx.quadraticCurveTo(42, 9, 54, 13);
    ctx.lineTo(44, 15);
    ctx.lineTo(56, 17);
    ctx.quadraticCurveTo(40, 21, 27, 23);
    ctx.quadraticCurveTo(14, 25, 4, 15);
    ctx.closePath();
    ctx.fill();

    // Corps d'encre abyssal (noir indigo -> violet saturé)
    const grad = ctx.createLinearGradient(5, 8, 52, 22);
    grad.addColorStop(0, '#8f29b8');
    grad.addColorStop(0.35, '#461066');
    grad.addColorStop(0.75, '#1d0730');
    grad.addColorStop(1, '#0d0418');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(7, 15);
    ctx.quadraticCurveTo(16, 7.5, 28, 9.2);
    ctx.quadraticCurveTo(40, 11, 50, 14);
    ctx.lineTo(41, 15);
    ctx.lineTo(51, 16.5);
    ctx.quadraticCurveTo(39, 19.5, 27, 21);
    ctx.quadraticCurveTo(16, 22.5, 7, 15);
    ctx.closePath();
    ctx.fill();

    // Gouttes d'encre détachées en traînée
    [
      [56, 11, 3.6, 2.2],
      [62, 16, 4.4, 2.5],
      [69, 14, 2.5, 1.8],
      [50, 22, 2.8, 1.7]
    ].forEach(([dx, dy, rx, ry]) => {
      ctx.fillStyle = '#0d0418';
      ctx.beginPath();
      ctx.ellipse(dx, dy, rx + 1, ry + 1, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#531575';
      ctx.beginPath();
      ctx.ellipse(dx, dy, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
    });

    // Reflet brillant huileux sur le dessus + pointe lumineuse
    ctx.fillStyle = '#df9eff';
    ctx.beginPath();
    ctx.ellipse(19, 11.2, 8.5, 2.0, -0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(13.5, 11.6, 3.4, 1.2, -0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ff85f5';
    ctx.beginPath();
    ctx.arc(8.5, 15, 1.8, 0, Math.PI * 2);
    ctx.fill();

    scene.textures.addCanvas('l6_ink_spit', c);
  }

  // Petite flaque d'encre sur le pont lors d'un impact
  if (!scene.textures.exists('l6_ink_splat')) {
    const c = document.createElement('canvas');
    c.width = 56;
    c.height = 18;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#180624';
    ctx.beginPath();
    ctx.ellipse(28, 10, 19, 5.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#471263';
    ctx.beginPath();
    ctx.ellipse(27, 9.2, 13, 3.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#b969e8';
    ctx.beginPath();
    ctx.ellipse(21, 8.2, 4.2, 1.2, 0, 0, Math.PI * 2);
    ctx.fill();
    [[8, 12, 3.5, 1.8], [48, 11, 3.8, 1.9], [41, 14, 2.6, 1.4], [14, 14, 2.4, 1.3]].forEach(([x, y, rx, ry]) => {
      ctx.fillStyle = '#1c072b';
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
    });
    scene.textures.addCanvas('l6_ink_splat', c);
  }

  // Aura radiale douce (teintée dynamiquement derrière le Kraken)
  if (!scene.textures.exists('l6_soft_aura')) {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    const grad = ctx.createRadialGradient(128, 128, 8, 128, 128, 126);
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
    grad.addColorStop(0.38, 'rgba(255, 255, 255, 0.55)');
    grad.addColorStop(0.72, 'rgba(255, 255, 255, 0.16)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
    scene.textures.addCanvas('l6_soft_aura', c);
  }

  // Cœur de soin apparu à 50 % PV du Kraken
  if (!scene.textures.exists('l6_heart_pickup')) {
    const c = document.createElement('canvas');
    c.width = 36;
    c.height = 34;
    const ctx = c.getContext('2d');

    const glow = ctx.createRadialGradient(18, 17, 3, 18, 17, 16);
    glow.addColorStop(0, 'rgba(255, 110, 150, 0.6)');
    glow.addColorStop(1, 'rgba(255, 50, 95, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 36, 34);

    ctx.beginPath();
    ctx.moveTo(18, 28);
    ctx.bezierCurveTo(6, 20, 4, 11, 10, 6.5);
    ctx.bezierCurveTo(13.5, 4, 17, 6.5, 18, 9.5);
    ctx.bezierCurveTo(19, 6.5, 22.5, 4, 26, 6.5);
    ctx.bezierCurveTo(32, 11, 30, 20, 18, 28);
    ctx.closePath();

    const hGrad = ctx.createLinearGradient(18, 5, 18, 28);
    hGrad.addColorStop(0, '#ff85a2');
    hGrad.addColorStop(0.5, '#ff2e63');
    hGrad.addColorStop(1, '#b5123b');
    ctx.fillStyle = hGrad;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#3d0617';
    ctx.stroke();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
    ctx.beginPath();
    ctx.ellipse(12.2, 11.4, 2.8, 1.7, -0.5, 0, Math.PI * 2);
    ctx.fill();

    scene.textures.addCanvas('l6_heart_pickup', c);
  }
}

function destroyL6HeartPickup(st) {
  if (!st || !st.p1HeartPickup) return;
  const hp = st.p1HeartPickup;
  if (hp.glow && typeof hp.glow.destroy === 'function') {
    try { hp.glow.destroy(); } catch (e) {}
  }
  if (hp.obj && typeof hp.obj.destroy === 'function') {
    try { hp.obj.destroy(); } catch (e) {}
  }
  st.p1HeartPickup = null;
}

function healL6Celes(scene, st) {
  if (!st || st.p1Defeated || st.p1Failed) return;
  const prev = st.p1Hearts;
  st.p1Hearts = Math.min(3, st.p1Hearts + 1);
  updateL6KrakenHud(scene, st);
  playL6Tone(523, 880, 0.24, 'triangle', 0.085);

  const px = scene.player ? scene.player.x : 220;
  const py = scene.player ? scene.player.y : (st.p1DeckY || 338);
  spawnL6Burst(scene, st, px, py - 38, prev < 3 ? 0xff7b9c : 0xffe66d, 14, 55, 165);

  const label = trackL6Obj(st, makeSharpText(scene, px, py - 74, prev < 3 ? '+1 ♥' : 'VIE MAX !', {
    fontSize: '16px',
    fontStyle: 'bold',
    color: prev < 3 ? '#ff99b8' : '#ffe66d',
    stroke: '#16040e',
    strokeThickness: 3
  }).setOrigin(0.5).setScrollFactor(0).setDepth(30));
  scene.tweens.add({
    targets: label,
    y: py - 108,
    alpha: 0,
    duration: 720,
    ease: 'Cubic.easeOut',
    onComplete: () => { try { label.destroy(); } catch (e) {} }
  });
}

function spawnL6HeartPickup(scene, st) {
  if (!scene || !st || st.p1Defeated || st.p1Failed) return;
  destroyL6HeartPickup(st);

  const deckY = st.p1DeckY || 338;
  const minX = (st.p1DeckMinX || 96) + 42;
  const maxX = (st.p1DeckMaxX || 436) - 42;
  const centerX = Math.round((minX + maxX) * 0.5);
  const px = scene.player ? scene.player.x : centerX;
  const targetX = Phaser.Math.Clamp(px < centerX ? centerX + 55 : centerX - 55, minX, maxX);
  const restY = deckY - 30;
  const startY = deckY - 140;

  const glowTex = hasValidL6Texture(scene, 'l6_soft_aura') ? 'l6_soft_aura' : 'l6_dot';
  const glow = trackL6Obj(st, scene.add.image(targetX, startY, glowTex)
    .setTint(0xff4d7d)
    .setBlendMode(Phaser.BlendModes.ADD)
    .setAlpha(0.52)
    .setScale(0.28)
    .setScrollFactor(0)
    .setDepth(11.4));

  const heartTex = hasValidL6Texture(scene, 'l6_heart_pickup') ? 'l6_heart_pickup' : 'l6_dot';
  const obj = trackL6Obj(st, scene.add.image(targetX, startY, heartTex)
    .setScale(heartTex === 'l6_heart_pickup' ? 1.0 : 1.5)
    .setScrollFactor(0)
    .setDepth(11.5));

  st.p1HeartPickup = {
    obj,
    glow,
    x: targetX,
    y: startY,
    startY,
    restY,
    age: 0,
    dropDur: 0.55
  };

  playL6Tone(440, 740, 0.22, 'sine', 0.075);
  spawnL6Burst(scene, st, targetX, startY, 0xff99b8, 12, 45, 130);
}

function updateL6HeartPickup(scene, st, time, dt) {
  const hp = st && st.p1HeartPickup;
  if (!hp || !hp.obj || !hp.obj.active) return;

  hp.age += dt;
  if (hp.age < hp.dropDur) {
    const t = hp.age / hp.dropDur;
    const ease = t < 0.72
      ? Math.pow(t / 0.72, 2)
      : 1 - Math.sin(((t - 0.72) / 0.28) * Math.PI) * 0.16;
    hp.y = Phaser.Math.Linear(hp.startY, hp.restY, ease);
  } else {
    hp.y = hp.restY + Math.sin((hp.age - hp.dropDur) * 4.2) * 5;
  }

  const pulse = 1 + Math.sin(time * 0.008) * 0.09;
  hp.obj.setPosition(hp.x, hp.y).setScale(pulse);
  if (hp.glow && hp.glow.active) {
    hp.glow.setPosition(hp.x, hp.y).setScale(0.28 * pulse).setAlpha(0.42 + Math.sin(time * 0.008) * 0.14);
  }

  if (scene.player && hp.age > 0.22) {
    const pRect = new Phaser.Geom.Rectangle(scene.player.x - 18, scene.player.y - 62, 36, 58);
    const hRect = new Phaser.Geom.Rectangle(hp.x - 18, hp.y - 18, 36, 36);
    if (Phaser.Geom.Intersects.RectangleToRectangle(pRect, hRect)) {
      destroyL6HeartPickup(st);
      healL6Celes(scene, st);
    }
  }
}

// Découpe automatiquement frame 0 de tentacules.png :
// - l6_tentacle_clean_0 : tentacule pur SANS portail rouge ni étincelles (pour sweep & whip)
// - l6_tentacle_rise_0  : même tentacule prolongé jusqu'au centre du trou (montée fluide depuis le sol)
// - l6_tentacle_portal_back / _front : moitiés arrière et avant du portail rouge posé sur le bois
function ensureL6CleanTentacleMeta(scene) {
  if (!scene || !hasValidL6Frame(scene, 'l6_tentacle', '0')) return null;
  const tex = scene.textures.get('l6_tentacle');
  if (tex.__l6CleanMeta && scene.textures.exists('l6_tentacle_clean_0')) {
    return tex.__l6CleanMeta;
  }

  try {
    const fr = tex.get('0');
    const src = tex.getSourceImage();
    const fw = fr.cutWidth || fr.width;
    const fh = fr.cutHeight || fr.height;
    if (!src || !fw || !fh) return null;

    const tmp = document.createElement('canvas');
    tmp.width = fw;
    tmp.height = fh;
    const tCtx = tmp.getContext('2d', { willReadFrequently: true });
    if (!tCtx) return null;
    tCtx.drawImage(src, fr.cutX, fr.cutY, fw, fh, 0, 0, fw, fh);

    const img = tCtx.getImageData(0, 0, fw, fh);
    const d = img.data;
    const isPortalRed = (r, g, b, a) => a > 40 && r > 150 && r > g * 1.75 && r > b * 1.65;

    // 1) Détecte le bord supérieur et le centre vertical du portail rouge
    let portalTopY = -1;
    let redSumY = 0;
    let redCountTotal = 0;
    let pMinX = fw, pMaxX = 0, pMaxY = 0;

    for (let y = Math.floor(fh * 0.65); y < fh; y++) {
      let rowRed = 0;
      const rowOff = y * fw * 4;
      for (let x = 0; x < fw; x++) {
        const i = rowOff + x * 4;
        if (isPortalRed(d[i], d[i + 1], d[i + 2], d[i + 3])) {
          rowRed++;
        }
      }
      if (rowRed >= fw * 0.14) {
        if (portalTopY === -1) portalTopY = y;
        for (let x = 0; x < fw; x++) {
          const i = rowOff + x * 4;
          if (isPortalRed(d[i], d[i + 1], d[i + 2], d[i + 3])) {
            redSumY += y;
            redCountTotal++;
            if (x < pMinX) pMinX = x;
            if (x > pMaxX) pMaxX = x;
            if (y > pMaxY) pMaxY = y;
          }
        }
      }
    }

    if (portalTopY === -1) portalTopY = Math.round(fh * 0.80);
    const portalCenterY = redCountTotal > 0
      ? Math.round(redSumY / redCountTotal)
      : Math.round((portalTopY + fh) * 0.5);
    const portalW = pMaxX > pMinX ? (pMaxX - pMinX) : Math.round(fw * 0.82);
    const portalH = pMaxY > portalTopY ? (pMaxY - portalTopY) : Math.round(fh * 0.14);

    // 2) Tentacule propre sans portail (pour sweep et whip)
    const cutBottom = Math.max(Math.round(fh * 0.60), portalTopY - 2);
    const cleanData = new Uint8ClampedArray(d);
    for (let y = Math.floor(cutBottom * 0.66); y < cutBottom; y++) {
      const rowOff = y * fw * 4;
      for (let x = 0; x < fw; x++) {
        const i = rowOff + x * 4;
        if (isPortalRed(cleanData[i], cleanData[i + 1], cleanData[i + 2], cleanData[i + 3])) {
          cleanData[i + 3] = 0;
        }
      }
    }

    let cMinX = fw, cMaxX = -1, cMinY = cutBottom, cMaxY = -1;
    for (let y = 0; y < cutBottom; y++) {
      const rowOff = y * fw * 4;
      for (let x = 0; x < fw; x++) {
        if (cleanData[rowOff + x * 4 + 3] > 28) {
          if (x < cMinX) cMinX = x;
          if (x > cMaxX) cMaxX = x;
          if (y < cMinY) cMinY = y;
          if (y > cMaxY) cMaxY = y;
        }
      }
    }

    if (cMaxX < cMinX || cMaxY < cMinY) return null;
    const cropW = cMaxX - cMinX + 1;
    const cropH = cMaxY - cMinY + 1;

    // Centre horizontal exact de la base du tentacule
    let baseSumX = 0;
    let baseCnt = 0;
    for (let y = Math.max(cMinY, cMaxY - 12); y <= cMaxY; y++) {
      const rowOff = y * fw * 4;
      for (let x = cMinX; x <= cMaxX; x++) {
        if (cleanData[rowOff + x * 4 + 3] > 40) {
          baseSumX += (x - cMinX);
          baseCnt++;
        }
      }
    }
    const baseOriginX = baseCnt > 0 ? Phaser.Math.Clamp(baseSumX / baseCnt / cropW, 0.25, 0.75) : 0.5;

    if (!scene.textures.exists('l6_tentacle_clean_0')) {
      const cc = document.createElement('canvas');
      cc.width = cropW;
      cc.height = cropH;
      const cCtx = cc.getContext('2d');
      const fullClean = new ImageData(cleanData, fw, fh);
      const hold = document.createElement('canvas');
      hold.width = fw;
      hold.height = fh;
      hold.getContext('2d').putImageData(fullClean, 0, 0);
      cCtx.drawImage(hold, cMinX, cMinY, cropW, cropH, 0, 0, cropW, cropH);
      scene.textures.addCanvas('l6_tentacle_clean_0', cc);
    }

    // 3) Version de montée prolongeant le pied du tentacule jusqu'au centre du portail
    const riseEnd = Math.min(fh, portalCenterY + 6);
    if (!scene.textures.exists('l6_tentacle_rise_0')) {
      const riseData = new Uint8ClampedArray(d);
      for (let y = Math.floor(portalTopY * 0.80); y < riseEnd; y++) {
        const rowOff = y * fw * 4;
        for (let x = 0; x < fw; x++) {
          const i = rowOff + x * 4;
          const r = riseData[i], g = riseData[i + 1], b = riseData[i + 2], a = riseData[i + 3];
          // Retire uniquement le rouge pur du portail/étincelles, pas la tige violette
          if (isPortalRed(r, g, b, a) || (y >= portalTopY - 2 && (x < pMinX + fw * 0.16 || x > pMaxX - fw * 0.16))) {
            riseData[i + 3] = 0;
          }
        }
      }
      const rc = document.createElement('canvas');
      rc.width = fw;
      rc.height = riseEnd;
      const holdR = document.createElement('canvas');
      holdR.width = fw;
      holdR.height = fh;
      holdR.getContext('2d').putImageData(new ImageData(riseData, fw, fh), 0, 0);
      rc.getContext('2d').drawImage(holdR, 0, 0, fw, riseEnd, 0, 0, fw, riseEnd);
      scene.textures.addCanvas('l6_tentacle_rise_0', rc);
    }

    // 4) Moitiés arrière & avant du portail rouge (pour une éruption parfaitement encastrée dans le bois)
    const pBackH = Math.max(2, portalCenterY - portalTopY);
    if (!scene.textures.exists('l6_tentacle_portal_back')) {
      const bc = document.createElement('canvas');
      bc.width = fw;
      bc.height = pBackH;
      bc.getContext('2d').drawImage(tmp, 0, portalTopY, fw, pBackH, 0, 0, fw, pBackH);
      scene.textures.addCanvas('l6_tentacle_portal_back', bc);
    }
    const pFrontH = Math.max(2, fh - portalCenterY);
    if (!scene.textures.exists('l6_tentacle_portal_front')) {
      const fc = document.createElement('canvas');
      fc.width = fw;
      fc.height = pFrontH;
      fc.getContext('2d').drawImage(tmp, 0, portalCenterY, fw, pFrontH, 0, 0, fw, pFrontH);
      scene.textures.addCanvas('l6_tentacle_portal_front', fc);
    }

    const meta = {
      fw,
      fh,
      portalTopY,
      portalCenterY,
      portalOriginY: portalCenterY / fh,
      portalW,
      portalH,
      pBackH,
      pFrontH,
      riseEnd,
      cleanW: cropW,
      cleanH: cropH,
      baseOriginX
    };
    tex.__l6CleanMeta = meta;
    return meta;
  } catch (e) {
    return null;
  }
}

function drawL6KrakenWaves(st, time, w, h) {
  const g = st.p1WaveGfx;
  if (!g) return;
  g.clear();

  const startX = Math.round(w * 0.655);
  const step = 6;
  const waveY = (x, baseY, amp1, amp2, phase) => {
    const blend = Phaser.Math.Clamp((x - startX) / 68, 0, 1);
    const smooth = blend * blend * (3 - 2 * blend);
    return baseY - smooth * 16
      + smooth * (
        Math.sin(x * 0.068 + time * 0.0028 + phase) * amp1
        + Math.sin(x * 0.145 - time * 0.0046 + phase * 1.7) * amp2
      );
  };

  // Couche 1 : nappe arrière (bleu-gris sombre raccordé à l'océan)
  g.fillStyle(0x132b38, 0.78);
  g.beginPath();
  g.moveTo(startX, h + 4);
  for (let x = startX; x <= w + step; x += step) {
    g.lineTo(x, waveY(x, 444, 5.2, 2.2, 0.2));
  }
  g.lineTo(w + step, h + 4);
  g.closePath();
  g.fillPath();

  // Crête fine arrière (pointillés/segments courts pour éviter l'effet plastique)
  g.lineStyle(1.4, 0x9ec9d8, 0.42);
  for (let x = startX + 18; x < w - 6; x += 22) {
    const y0 = waveY(x, 444, 5.2, 2.2, 0.2);
    const y1 = waveY(x + 11, 444, 5.2, 2.2, 0.2);
    g.beginPath();
    g.moveTo(x, y0);
    g.lineTo(x + 11, y1);
    g.strokePath();
  }

  // Couche 2 : vague médiane avec micro-dentelures
  g.fillStyle(0x0f2532, 0.90);
  g.beginPath();
  g.moveTo(startX, h + 4);
  for (let x = startX; x <= w + step; x += step) {
    const chop = Math.abs(Math.sin(x * 0.11 + time * 0.0035)) * 2.4;
    g.lineTo(x, waveY(x, 454, 4.4, 2.0, 1.4) - chop * 0.55);
  }
  g.lineTo(w + step, h + 4);
  g.closePath();
  g.fillPath();

  // Couche 3 : premier plan sombre + liseré d'écume fin
  g.fillStyle(0x0a1b26, 0.96);
  g.beginPath();
  g.moveTo(startX, h + 4);
  for (let x = startX; x <= w + step; x += step) {
    g.lineTo(x, waveY(x, 463, 3.6, 1.8, 2.5));
  }
  g.lineTo(w + step, h + 4);
  g.closePath();
  g.fillPath();

  g.lineStyle(1.3, 0xd8eff7, 0.62);
  g.beginPath();
  for (let x = startX + 8; x <= w + step; x += step) {
    const y = waveY(x, 463, 3.6, 1.8, 2.5);
    if (x === startX + 8) g.moveTo(x, y);
    else g.lineTo(x, y);
  }
  g.strokePath();

  // Micro-écume et embruns (petits points/traits fins animés)
  for (let i = 0; i < 28; i++) {
    const seed = i * 37.3;
    const fx = startX + 16 + ((seed * 11 + time * 0.022) % Math.max(40, w - startX - 24));
    const fy = waveY(fx, 459, 4.2, 1.9, i * 0.7) + ((i % 3) * 5.5);
    const alpha = 0.25 + 0.35 * Math.sin(time * 0.006 + seed);
    g.fillStyle(i % 4 === 0 ? 0xffffff : 0xbce6f5, Phaser.Math.Clamp(alpha, 0.12, 0.72));
    if (i % 3 === 0) {
      g.fillRect(fx, fy, 4, 1.5);
    } else {
      g.fillCircle(fx, fy, 1.4);
    }
  }
}


function spawnL6InkSplat(scene, st, x, y) {
  if (!scene || !st || !hasValidL6Texture(scene, 'l6_ink_splat')) return;
  const splat = trackL6Obj(st, scene.add.image(x, y, 'l6_ink_splat')
    .setScale(Phaser.Math.FloatBetween(0.75, 1.05))
    .setAlpha(0.92)
    .setScrollFactor(0)
    .setDepth(11.05));
  scene.tweens.add({
    targets: splat,
    alpha: 0,
    delay: 650,
    duration: 420,
    onComplete: () => { try { splat.destroy(); } catch (e) {} }
  });
}

function destroyL6Hazard(hz) {
  if (!hz) return;
  ['obj', 'ghost', 'portalBack', 'portalFront', 'riseObj', 'fullObj', 'ring', 'hole', 'puff', 'gfx', 'shadow', 'halo', 'warn', 'exclam'].forEach((k) => {
    if (hz[k] && typeof hz[k].destroy === 'function') {
      try { hz[k].destroy(); } catch (e) {}
      hz[k] = null;
    }
  });
}

// Spawn d'un portail + sprite tentacules.png (4 frames d'origine) sur le sol en bois
function spawnL6FloorTentacle(scene, st, targetX, extraDelay = 0) {
  const deckY = st.p1DeckY || 338;
  const enraged = !!st.p1Enraged;
  const meta = st.p1TentacleCleanMeta;
  const portalY = deckY + 4;
  const targetH = 205;

  const createIt = () => {
    if (!isLevel6Active(scene) || st.phase !== 'kraken' || st.p1Defeated || st.p1Failed) return;
    const warnDur = enraged ? 0.58 : 0.74;
    const holeW = meta ? Math.round((meta.portalW * targetH) / meta.fh) : 92;
    const holeH = meta ? Math.round((meta.portalH * targetH) / meta.fh) : 26;

    const hole = trackL6Obj(st, scene.add.ellipse(targetX, portalY, holeW * 0.25, holeH * 0.25, 0x160208, 0.92)
      .setScrollFactor(0)
      .setDepth(11.08));
    const ring = trackL6Obj(st, scene.add.ellipse(targetX, portalY, holeW * 0.3, holeH * 0.3, 0x000000, 0)
      .setStrokeStyle(3, 0xff4252, 0.95)
      .setScrollFactor(0)
      .setDepth(11.12));

    st.p1Hazards.push({
      kind: 'floor',
      x: targetX,
      portalY,
      targetH,
      holeW,
      holeH,
      state: 'warn',
      timer: warnDur,
      warnDur,
      sparkCd: 0,
      hasSheet: hasValidL6Frame(scene, 'l6_tentacle', '0') && !!meta,
      hole,
      ring,
      portalBack: null,
      portalFront: null,
      riseObj: null,
      fullObj: null,
      animT: 0,
      shookSplash: false
    });
    playL6Tone(110, 175, 0.24, 'sawtooth', 0.05);
  };

  if (extraDelay > 0) {
    trackL6Timer(st, scene.time.delayedCall(extraDelay, createIt));
  } else {
    createIt();
  }
}

function spawnL6KrakenAttack(scene, st) {
  const { w } = getL6ViewSize(scene);
  const deckY = st.p1DeckY || 338;
  const minX = st.p1DeckMinX || 96;
  const maxX = st.p1DeckMaxX || 436;
  const enraged = !!st.p1Enraged;

  // Cycle d'alternance net : sol -> crachats -> balayage -> sol -> crachats -> coup fouetté
  const pattern = ['floor', 'spit', 'sweep', 'floor', 'spit', 'whip'];
  const pick = pattern[st.p1PatternIdx % pattern.length];
  st.p1PatternIdx = (st.p1PatternIdx + 1) % pattern.length;

  st.p1KrakenAction = 'charge';
  st.p1KrakenActionTimer = 0.42;

  if (pick === 'floor') {
    const px = scene.player ? scene.player.x : 220;
    const x1 = Phaser.Math.Clamp(px + Phaser.Math.Between(-18, 18), minX + 26, maxX - 16);
    spawnL6FloorTentacle(scene, st, x1, 0);

    // En furie (< 50 % PV), deuxième tentacule décalé sur le pont
    if (enraged) {
      const offset = x1 > (minX + maxX) * 0.5 ? -135 : 135;
      const x2 = Phaser.Math.Clamp(x1 + offset, minX + 26, maxX - 16);
      if (Math.abs(x2 - x1) > 75) {
        spawnL6FloorTentacle(scene, st, x2, 340);
      }
    }
  } else if (pick === 'spit') {
    // Salve de crachats d'encre style petit missile depuis le bec du Kraken
    const count = enraged ? 3 : 2;
    const stepMs = enraged ? 300 : 390;

    for (let i = 0; i < count; i++) {
      trackL6Timer(st, scene.time.delayedCall(i * stepMs, () => {
        if (!isLevel6Active(scene) || st.phase !== 'kraken' || st.p1Defeated || st.p1Failed || scene.isPaused) return;
        const startX = (st.p1KrakenSprite ? st.p1KrakenSprite.x : st.p1KrakenBaseX) - 58;
        const startY = deckY - 34;

        // Petite boule de charge sombre juste avant le départ du jet
        const puff = trackL6Obj(st, scene.add.circle(startX, startY, 6, 0x26083b, 0.9)
          .setStrokeStyle(2, 0xc766ff, 0.85)
          .setScrollFactor(0)
          .setDepth(13.8));
        scene.tweens.add({
          targets: puff,
          scale: 2.1,
          alpha: 0,
          duration: 180,
          onComplete: () => { try { puff.destroy(); } catch (e) {} }
        });

        trackL6Timer(st, scene.time.delayedCall(150, () => {
          if (!isLevel6Active(scene) || st.phase !== 'kraken' || st.p1Defeated || st.p1Failed || scene.isPaused) return;
          const sx = (st.p1KrakenSprite ? st.p1KrakenSprite.x : st.p1KrakenBaseX) - 62;
          const sy = i === 1 ? deckY - 46 : deckY - 22;
          const missile = trackL6Obj(st, scene.add.image(sx, sy, 'l6_ink_spit')
            .setScale(0.92)
            .setScrollFactor(0)
            .setDepth(14));

          const baseSpd = i === 0 ? 455 : (i === 1 ? 495 : 530);
          const vx = -(enraged ? baseSpd + 35 : baseSpd);
          // 2e missile en légère cloche qui plonge vers le pont
          const vy = i === 1 ? -62 : 0;
          const grav = i === 1 ? 145 : 0;

          missile.angle = Phaser.Math.RadToDeg(Math.atan2(vy, vx)) + 180;
          spawnL6Burst(scene, st, sx, sy, 0x240736, 5, 40, 120);
          playL6Tone(300, 115, 0.12, 'sawtooth', 0.055);

          st.p1Hazards.push({
            kind: 'spit',
            x: sx,
            y: sy,
            vx,
            vy,
            grav,
            state: 'active',
            timer: 3.2,
            trailCd: 0,
            obj: missile
          });
        }));
      }));
    }
        } else if (pick === 'sweep') {
    // Balayage horizontal fin, court et caché dans le corps du Kraken (pas de bord coupé visible)
    const useClean = hasValidL6Texture(scene, 'l6_tentacle_clean_0') && !!st.p1TentacleCleanMeta;
    const warnDur = enraged ? 0.58 : 0.74;
    const anchorX = (st.p1KrakenSprite ? st.p1KrakenSprite.x : st.p1KrakenBaseX) + 52;
    const anchorY = deckY - 12;
    const length = 420; // ~2× plus court que l'ancien 525
    const obj = trackL6Obj(st, useClean
      ? scene.add.image(anchorX, anchorY, 'l6_tentacle_clean_0')
      : scene.add.image(anchorX, anchorY, 'l6_tentacle_ph'));

    const ox = useClean ? st.p1TentacleCleanMeta.baseOriginX : 0.5;
    const texW = obj.width || 1;
    const texH = obj.height || 1;
    const scLen = length / texH;
    // Largeur réduite (très fine, proportionnelle au Kraken)
    const baseScX = scLen * 0.48;
    const baseScY = scLen;

    obj.setOrigin(ox, 1).setAngle(-90).setScale(baseScX, baseScY).setScrollFactor(0).setDepth(10.6);
    if (useClean) {
      obj.setCrop(0, 0, texW, 2);
      obj.x = anchorX + (texH - 2) * baseScY;
    }

    const ghost = trackL6Obj(st, scene.add.image(anchorX + 12, anchorY, obj.texture.key)
      .setOrigin(ox, 1)
      .setAngle(-90)
      .setScale(baseScX, baseScY)
      .setTint(0xd782ff)
      .setAlpha(0)
      .setScrollFactor(0)
      .setDepth(10.5));
    if (useClean) {
      ghost.setCrop(0, 0, texW, 2);
      ghost.x = anchorX + (texH - 2) * baseScY + 12;
    }

    const shadow = trackL6Obj(st, scene.add.ellipse(470, deckY - 2, 90, 8, 0x0c0414, 0)
      .setScrollFactor(0)
      .setDepth(10.45));

    st.p1Hazards.push({
      kind: 'sweep',
      useClean,
      texW,
      texH,
      anchorX,
      anchorY,
      curLen: 2,
      tipX: anchorX,
      length,
      baseScX,
      baseScY,
      spd: enraged ? 620 : 520,
      state: 'warn',
      timer: warnDur,
      warnDur,
      holdDur: 0.14,
      retractT: 0,
      retractStartLen: length,
      splashCd: 0,
      obj,
      ghost,
      shadow
    });
    playL6Tone(180, 115, 0.25, 'triangle', 0.055);
  } else {
    // Coup fouetté fin, court et ancré derrière la silhouette du Kraken
    const useClean = hasValidL6Texture(scene, 'l6_tentacle_clean_0') && !!st.p1TentacleCleanMeta;
    const warnDur = enraged ? 0.58 : 0.72;
    const anchorX = (st.p1KrakenSprite ? st.p1KrakenSprite.x : st.p1KrakenBaseX) + 42;
    const anchorY = (st.p1KrakenSprite ? st.p1KrakenSprite.y : st.p1KrakenBaseY) - 72;
    const length = 395; // ~2× plus court que l'ancien 365
    const obj = trackL6Obj(st, useClean
      ? scene.add.image(anchorX, anchorY, 'l6_tentacle_clean_0')
      : scene.add.image(anchorX, anchorY, 'l6_tentacle_ph'));

    const ox = useClean ? st.p1TentacleCleanMeta.baseOriginX : 0.5;
    obj.setOrigin(ox, 1).setAngle(-20).setScrollFactor(0).setDepth(10.6);
    const scLen = length / (obj.height || 1);
    const baseScX = scLen * 0.62;
    const baseScY = scLen;
    obj.setScale(baseScX, baseScY);

    const ghost = trackL6Obj(st, scene.add.image(anchorX, anchorY, obj.texture.key)
      .setOrigin(ox, 1)
      .setAngle(-20)
      .setScale(baseScX, baseScY)
      .setTint(0xee9eff)
      .setAlpha(0)
      .setScrollFactor(0)
      .setDepth(10.5));

    const shadow = trackL6Obj(st, scene.add.ellipse(460, deckY - 2, 95, 9, 0x0c0414, 0)
      .setScrollFactor(0)
      .setDepth(10.45));

    st.p1Hazards.push({
      kind: 'whip',
      anchorX,
      anchorY,
      length,
      baseScX,
      baseScY,
      angleDeg: -20,
      state: 'warn',
      timer: warnDur,
      warnDur,
      slamDur: 0.14,
      holdDur: 0.24,
      retractDur: 0.28,
      splashCd: 0,
      obj,
      ghost,
      shadow
    });
    playL6Tone(145, 225, 0.26, 'sine', 0.055);
   }
  }


function startLevel6KrakenPhase(scene, withIntroDialogue = true) {
  const st = scene && scene.levelState;
  if (!st || !isLevel6Active(scene)) return;

  clearL6TransitionBg(st);
  clearL6PhaseObjects(scene, st);

  const { w, h } = getL6ViewSize(scene);
  const deckY = Math.round(h * 0.704); // ≈ 338 px sur 480
  const deckMinX = Math.round(w * 0.12);  // ≈ 96 px
  const deckMaxX = Math.round(w * 0.545); // ≈ 436 px

  st.introSlidesActive = false;
  st.tritonSlideActive = false;
  st.phase = 'kraken';
  st.selectedHero = 'celes';
  st.heroChosen = true;
  st.p1DeckY = deckY;
  st.p1DeckMinX = deckMinX;
  st.p1DeckMaxX = deckMaxX;
  st.p1KrakenMaxHp = 220;
  st.p1KrakenHp = 220;
  st.p1Enraged = false;
  st.p1HeartDropped = false;
  st.p1HeartPickup = null;
  st.p1Hearts = 3;
  st.p1InvulnTimer = 0;
  st.p1AttackTimer = 1.4;
  st.p1PatternIdx = 0;
  st.p1Bolts = [];
  st.p1Hazards = [];
  st.p1Defeated = false;
  st.p1Failed = false;
  st.p1KrakenHitShake = 0;
  st.p1KrakenRecoil = 0;
  st.p1KrakenAction = 'idle';
  st.p1KrakenActionTimer = 0;
  st.p1KrakenAnimTime = 0;
  st.p1LastShotMs = 0;
  st.p1LastUltMs = 0;

  setL6FloorColliderY(scene, deckY);
  ensureL6InkSpitTextures(scene);
  st.p1TentacleMeta = ensureL6StripFrames(scene, 'l6_tentacle', 4);
  st.p1TentacleCleanMeta = ensureL6CleanTentacleMeta(scene);

  setL6ObjectiveBannerVisible(scene, false);
  syncLevel6HudHero(scene, 'CÉLÈS', 2);
  playL6Music(scene, 'kraken');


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
    drawL6DeckFallback(scene, st, w, h, deckY);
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

  // Découpe de la planche Kraken (grille 2×2)
  const krakenMeta = ensureL6GridFrames(scene, 'l6_kraken', 2, 2);
  st.p1KrakenIsGrid = hasValidL6Frame(scene, 'l6_kraken', '0');

  st.p1KrakenBaseX = w - 132;
  st.p1KrakenBaseY = 442;

  // Aura radiale douce d'anticipation / rage derrière le Kraken
  const auraTexKey = hasValidL6Texture(scene, 'l6_soft_aura') ? 'l6_soft_aura' : 'l6_dot';
  st.p1KrakenAura = trackL6Obj(st, scene.add.image(st.p1KrakenBaseX - 6, st.p1KrakenBaseY - 124, auraTexKey)
    .setTint(0xc026d3)
    .setBlendMode(Phaser.BlendModes.ADD)
    .setAlpha(0.14)
    .setScale(1.12)
    .setScrollFactor(0)
    .setDepth(9.5));
  const kraken = st.p1KrakenIsGrid
    ? trackL6Obj(st, scene.add.image(st.p1KrakenBaseX, st.p1KrakenBaseY, 'l6_kraken', '0'))
    : trackL6Obj(st, scene.add.image(st.p1KrakenBaseX, st.p1KrakenBaseY, 'l6_kraken_ph'));
  // depth 11 : devant les tentacules sweep/whip (depth 10.6) pour qu'ils jaillissent de derrière son corps
  kraken.setOrigin(0.5, 1).setScrollFactor(0).setDepth(11);

  const krakenRefH = (st.p1KrakenIsGrid && krakenMeta && krakenMeta.baseH) || kraken.height || 1;
  st.p1KrakenBaseScale = 258 / krakenRefH;
  kraken.setScale(st.p1KrakenBaseScale);
  st.p1KrakenSprite = kraken;

  // Vagues & écume placées DEVANT la base des tentacules du Kraken
  st.p1WaveGfx = trackL6Obj(st, scene.add.graphics()
    .setScrollFactor(0)
    .setDepth(11.3));
  drawL6KrakenWaves(st, 0, w, h);

  // Ombre de contact sous les pieds de Célès
  st.p1PlayerShadow = trackL6Obj(st, scene.add.ellipse(160, deckY - 1, 44, 11, 0x100805, 0.44)
    .setScrollFactor(0)
    .setDepth(11));

  // Positionne Célès sur le pont en bois
  if (scene.player) {
    scene.player.setVisible(true);
    scene.player.setAlpha(1);
    scene.player.setDepth(12);
    scene.player.setOrigin(0.5, 1);
    scene.player.setPosition(160, deckY - 2);
    scene.player.setVelocity(0, 0);
    if (scene.player.body) scene.player.body.enable = true;
  }

 // HUD Boss en haut au centre
  const barW = 340;
  const barH = 16;
  const barX = w / 2;
  const barY = 50;
  trackL6Obj(st, scene.add.rectangle(barX, barY, barW + 8, barH + 8, 0x0b0719, 0.85)
    .setStrokeStyle(2, 0xb89cff, 0.9)
    .setScrollFactor(0)
    .setDepth(32));
  const hpFill = trackL6Obj(st, scene.add.rectangle(barX - barW / 2, barY, barW, barH, 0xff476f, 1)
    .setOrigin(0, 0.5)
    .setScrollFactor(0)
    .setDepth(33));
  const hpText = trackL6Obj(st, makeSharpText(scene, barX, barY - 26, 'KRAKEN', {
    fontSize: '19px',
    fontStyle: 'bold',
    color: '#ffe66d',
    stroke: '#0b0719',
    strokeThickness: 4
  }).setOrigin(0.5).setScrollFactor(0).setDepth(33));

  st.p1Hud = { barW, barH, hpFill, hpText };
  updateL6KrakenHud(scene, st);

  const onP1PointerDown = (pointer, currentlyOver) => {
    if (st.phase !== 'kraken' || scene.isPaused || scene.dialogueActive || st.p1Failed || st.p1Defeated) return;
    if (currentlyOver && currentlyOver.length > 0) return;
    fireCelesKrakenBolt(scene, false);
  };
  if (scene.input) scene.input.on('pointerdown', onP1PointerDown);
  trackL6Cleanup(st, () => {
    if (scene.input) scene.input.off('pointerdown', onP1PointerDown);
  });

  if (withIntroDialogue && typeof scene.startDialogue === 'function') {
    scene.startDialogue([
      {
        speaker: 'Célès',
        portraitKey: null,
        portraitFrame: null,
        noPortrait: true,
        color: '#ffd4eb',
        text: "Le Kraken attaque le navire ! Je dois le repousser !"
      }
    ]);
  }
}

function updateLevel6Kraken(scene, st, time, dt) {
  const { w, h } = getL6ViewSize(scene);
  const deckY = st.p1DeckY || 338;
  const minX = st.p1DeckMinX || 96;
  const maxX = st.p1DeckMaxX || 436;

  drawL6KrakenWaves(st, time, w, h);

  if (scene.player) {
    if (scene.player.originY !== 1) scene.player.setOrigin(0.5, 1);
    const clampedX = Phaser.Math.Clamp(scene.player.x, minX, maxX);
    if (scene.player.x !== clampedX) scene.player.x = clampedX;

    if (st.p1PlayerShadow) {
      const airH = Math.max(0, deckY - scene.player.y);
      const shRatio = Phaser.Math.Clamp(1 - airH / 145, 0.32, 1);
      st.p1PlayerShadow.setPosition(scene.player.x, deckY - 1);
      st.p1PlayerShadow.setScale(shRatio, shRatio);
      st.p1PlayerShadow.setAlpha(0.44 * shRatio);
    }

    if (st.p1InvulnTimer > 0) {
      st.p1InvulnTimer = Math.max(0, st.p1InvulnTimer - dt);
      scene.player.setAlpha(Math.floor(st.p1InvulnTimer * 18) % 2 === 0 ? 0.35 : 1);
    } else if (scene.player.alpha !== 1) {
      scene.player.setAlpha(1);
    }
  }

  // Animation vivante du Kraken
  if (st.p1KrakenSprite && !st.p1Defeated) {
    const enraged = !!st.p1Enraged;
    const speedMul = enraged ? 1.38 : 1.0;

    const shakeX = st.p1KrakenHitShake > 0 ? Math.sin(time * 0.085) * 8 : 0;
    if (st.p1KrakenHitShake > 0) st.p1KrakenHitShake = Math.max(0, st.p1KrakenHitShake - dt);

    if (st.p1KrakenRecoil > 0) st.p1KrakenRecoil = Math.max(0, st.p1KrakenRecoil - dt * 5.2);
    const recoilX = st.p1KrakenRecoil * 16;

    let actScale = 1.0;
    let actOffsetX = 0;
    let actOffsetY = 0;
    let actAngle = 0;
    if (st.p1KrakenActionTimer > 0) {
      st.p1KrakenActionTimer = Math.max(0, st.p1KrakenActionTimer - dt);
      if (st.p1KrakenAction === 'charge') {
        const k = Math.sin((1 - st.p1KrakenActionTimer / 0.42) * Math.PI);
        actScale = 1.0 + k * 0.075;
        actOffsetX = -k * 10;
        actOffsetY = -k * 14;
        actAngle = -k * 3.8;
      }
      if (st.p1KrakenActionTimer <= 0) st.p1KrakenAction = 'idle';
    }

    const bobY = Math.sin(time * 0.0028 * speedMul) * 10;
    const swayAngle = Math.sin(time * 0.0019 * speedMul) * (enraged ? 3.2 : 2.1);
    const breath = Math.sin(time * 0.0033 * speedMul) * 0.032;
    const hitSquash = st.p1KrakenRecoil * 0.06;

    const baseSc = st.p1KrakenBaseScale || 1;
    st.p1KrakenSprite.x = st.p1KrakenBaseX + shakeX + recoilX + actOffsetX;
    st.p1KrakenSprite.y = st.p1KrakenBaseY + bobY + actOffsetY;
    st.p1KrakenSprite.angle = swayAngle + actAngle;
    st.p1KrakenSprite.setScale(
      baseSc * (actScale + breath - hitSquash),
      baseSc * (actScale - breath * 0.8 + hitSquash)
    );

   if (st.p1KrakenAura) {
      const auraPulse = 0.5 + 0.5 * Math.sin(time * (enraged ? 0.009 : 0.004));
      st.p1KrakenAura.x = st.p1KrakenSprite.x - 6;
      st.p1KrakenAura.y = st.p1KrakenSprite.y - 124;
      st.p1KrakenAura.setTint(enraged ? 0xff2a6d : 0xc026d3);
      st.p1KrakenAura.setAlpha(
        st.p1KrakenAction === 'charge'
          ? 0.34 + auraPulse * 0.16
          : (enraged ? 0.24 + auraPulse * 0.12 : 0.13 + auraPulse * 0.06)
      );
      st.p1KrakenAura.setScale((enraged ? 1.18 : 1.08) + auraPulse * 0.10);
    }

    if (st.p1KrakenIsGrid) {
      st.p1KrakenAnimTime += dt * (enraged ? 6.2 : 4.6);
      const kFrame = String(Math.floor(st.p1KrakenAnimTime) % 4);
      if (hasValidL6Frame(scene, 'l6_kraken', kFrame)) {
        st.p1KrakenSprite.setFrame(kFrame);
      }
    }
  }

  if (st.p1Defeated || st.p1Failed) return;

  updateL6HeartPickup(scene, st, time, dt);

  const kLeft = st.p1KrakenBaseX - 110;
  const kRight = st.p1KrakenBaseX + 100;
  const kTop = st.p1KrakenBaseY - 250;
  const kBot = st.p1KrakenBaseY;

  for (let i = st.p1Bolts.length - 1; i >= 0; i--) {
    const b = st.p1Bolts[i];
    if (!b || !b.obj || !b.obj.active) {
      st.p1Bolts.splice(i, 1);
      continue;
    }
    b.obj.x += b.vx * dt;
    b.obj.y += b.vy * dt;

    b.trailCd = (b.trailCd || 0) - dt;
    if (b.trailCd <= 0 && hasValidL6Texture(scene, 'l6_dot')) {
      b.trailCd = 0.045;
      const sp = trackL6Obj(st, scene.add.image(b.obj.x - 12, b.obj.y + Phaser.Math.Between(-3, 3), 'l6_dot')
        .setTint(b.ult ? 0xffffff : 0x7ef2ff)
        .setScale(b.ult ? 0.42 : 0.28)
        .setAlpha(0.75)
        .setScrollFactor(0)
        .setDepth(15));
      scene.tweens.add({
        targets: sp,
        alpha: 0,
        scale: 0.05,
        duration: 210,
        onComplete: () => { try { sp.destroy(); } catch (e) {} }
      });
    }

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

if (
  !st.p1Defeated &&
  st.projectiles &&
  st.projectiles.children &&
  Array.isArray(st.projectiles.children.entries) &&
  typeof st.projectiles.getChildren === 'function'
) {
  const projs = st.projectiles.getChildren().slice();
  for (let i = 0; i < projs.length; i++) {
    const proj = projs[i];
    if (!proj || !proj.active || !proj.getData('isDagger')) continue;

    if (proj.x >= kLeft && proj.x <= kRight && proj.y >= kTop && proj.y <= kBot) {
      const hx = proj.x;
      const hy = proj.y;
      const sx = proj.getData('startX') ?? hx;
      const distFromThrow = Math.abs(hx - sx);
      const dmg = distFromThrow <= 145 ? 22 : 11;
      proj.destroy();
      damageL6Kraken(scene, st, dmg, hx, hy);
      if (st.p1Defeated) break;
    }
  }
}


  st.p1AttackTimer -= dt;
  if (st.p1AttackTimer <= 0) {
    spawnL6KrakenAttack(scene, st);
    st.p1AttackTimer = st.p1Enraged ? 1.95 : 2.5;
  }

  const pRect = scene.player
    ? new Phaser.Geom.Rectangle(scene.player.x - 16, scene.player.y - 60, 32, 56)
    : null;

  for (let i = st.p1Hazards.length - 1; i >= 0; i--) {
    const hz = st.p1Hazards[i];
    hz.timer -= dt;

    if (hz.kind === 'floor') {
      const meta = st.p1TentacleCleanMeta;
      const sc = meta ? (hz.targetH / meta.fh) : 1;

      if (hz.state === 'warn') {
        const p = Phaser.Math.Clamp(1 - hz.timer / hz.warnDur, 0, 1);
        const eased = 1 - Math.pow(1 - p, 2);
        if (hz.hole) {
          hz.hole.setDisplaySize(hz.holeW * (0.25 + eased * 0.72), hz.holeH * (0.25 + eased * 0.72));
        }
        if (hz.ring) {
          const pulse = 1 + Math.sin(time * 0.032) * 0.08 * p;
          hz.ring.setDisplaySize(hz.holeW * (0.3 + eased * 0.72) * pulse, hz.holeH * (0.3 + eased * 0.72) * pulse);
          hz.ring.setAlpha(0.45 + p * 0.55);
        }

        hz.sparkCd -= dt;
        if (hz.sparkCd <= 0 && hasValidL6Texture(scene, 'l6_dot')) {
          hz.sparkCd = 0.09;
          const sx = hz.x + Phaser.Math.Between(-Math.round(hz.holeW * 0.42), Math.round(hz.holeW * 0.42));
          const ember = trackL6Obj(st, scene.add.image(sx, hz.portalY, 'l6_dot')
            .setTint(0xff4252)
            .setScale(Phaser.Math.FloatBetween(0.18, 0.34))
            .setScrollFactor(0)
            .setDepth(11.4));
          scene.tweens.add({
            targets: ember,
            y: hz.portalY - Phaser.Math.Between(16, 36),
            alpha: 0,
            duration: 280,
            onComplete: () => { try { ember.destroy(); } catch (e) {} }
          });
        }

        if (hz.timer <= 0) {
          if (hz.hole) { try { hz.hole.destroy(); } catch (e) {} hz.hole = null; }
          if (hz.ring) { try { hz.ring.destroy(); } catch (e) {} hz.ring = null; }

          if (hz.hasSheet && scene.textures.exists('l6_tentacle_rise_0')) {
            const pBackTop = hz.portalY - meta.pBackH * sc;
            hz.portalBack = trackL6Obj(st, scene.add.image(hz.x, pBackTop, 'l6_tentacle_portal_back')
              .setOrigin(0.5, 0)
              .setScale(sc)
              .setScrollFactor(0)
              .setDepth(11.1));
            hz.riseObj = trackL6Obj(st, scene.add.image(hz.x, hz.portalY, 'l6_tentacle_rise_0')
              .setOrigin(0.5, 1)
              .setScale(sc)
              .setScrollFactor(0)
              .setDepth(11.2));
            hz.portalFront = trackL6Obj(st, scene.add.image(hz.x, hz.portalY, 'l6_tentacle_portal_front')
              .setOrigin(0.5, 0)
              .setScale(sc)
              .setScrollFactor(0)
              .setDepth(11.3));
            hz.riseObj.setCrop(0, 0, meta.fw, 2);
            hz.state = 'erupt';
            hz.timer = 0.14;
            playL6Tone(130, 52, 0.22, 'triangle', 0.10);
            spawnL6Burst(scene, st, hz.x, hz.portalY - 4, 0xd8f5ff, 8, 50, 145);
            spawnL6Burst(scene, st, hz.x, hz.portalY - 4, 0xff4757, 6, 40, 115);
          } else {
            hz.fullObj = trackL6Obj(st, scene.add.image(hz.x, hz.portalY, 'l6_tentacle_ph')
              .setOrigin(0.5, 1)
              .setDisplaySize(54, 200)
              .setScrollFactor(0)
              .setDepth(11.2));
            hz.state = 'active';
            hz.timer = 0.90;
          }
        }
      } else if (hz.state === 'erupt') {
        const p = Phaser.Math.Clamp(1 - hz.timer / 0.14, 0, 1);
        const easeOut = 1 - Math.pow(1 - p, 2);
        const rH = meta.riseEnd;
        const visH = Math.max(2, Math.round(rH * easeOut));
        if (hz.riseObj) {
          hz.riseObj.y = hz.portalY + (1 - easeOut) * rH * sc;
          hz.riseObj.setCrop(0, 0, meta.fw, visH);
        }

        if (pRect && easeOut > 0.45) {
          const hitH = Math.round(visH * sc * 0.85);
          const hRect = new Phaser.Geom.Rectangle(hz.x - 16, hz.portalY - hitH, 32, hitH);
          if (Phaser.Geom.Intersects.RectangleToRectangle(pRect, hRect)) {
            damageL6Celes(scene, st);
          }
        }

        if (hz.timer <= 0) {
          // Passe sans à-coup sur les 4 frames d'origine de tentacules.png (0 -> 1 -> 2 -> 3)
          ['portalBack', 'portalFront', 'riseObj'].forEach((k) => {
            if (hz[k]) { try { hz[k].destroy(); } catch (e) {} hz[k] = null; }
          });
          hz.fullObj = trackL6Obj(st, scene.add.image(hz.x, hz.portalY, 'l6_tentacle', '0')
            .setOrigin(0.5, meta.portalOriginY)
            .setScale(sc)
            .setScrollFactor(0)
            .setDepth(11.2));
          hz.state = 'active';
          hz.timer = 0.96;
          hz.animT = 0;
        }
      } else if (hz.state === 'active') {
        hz.animT += dt;
        // 0 : dressée (0..0.22s), 1 : enroulée (0.22..0.44s), 2 : grand fouet gauche (0.44..0.70s), 3 : éclaboussure (0.70..0.96s)
        let fIdx = 0;
        if (hz.animT >= 0.70) fIdx = 3;
        else if (hz.animT >= 0.44) fIdx = 2;
        else if (hz.animT >= 0.22) fIdx = 1;

        if (hz.hasSheet && hz.fullObj && hz.fullObj.active && hasValidL6Frame(scene, 'l6_tentacle', fIdx)) {
          hz.fullObj.setFrame(String(fIdx));
        }
        if (fIdx === 3 && !hz.shookSplash) {
          hz.shookSplash = true;
          playL6Tone(105, 45, 0.2, 'triangle', 0.08);
          spawnL6Burst(scene, st, hz.x, hz.portalY - 12, 0xd8f5ff, 12, 60, 175);
        }

        if (pRect && hz.timer > 0.08) {
          // Hitbox ajustée à la pose de chaque frame
         const hRect = fIdx === 2
         ? new Phaser.Geom.Rectangle(hz.x - 35, hz.portalY - 115, 56, 110)
         : (fIdx === 3
           ? new Phaser.Geom.Rectangle(hz.x - 23, hz.portalY - 68, 46, 62)
           : new Phaser.Geom.Rectangle(hz.x - 13, hz.portalY - 136, 26, 130));
          if (Phaser.Geom.Intersects.RectangleToRectangle(pRect, hRect)) {
            damageL6Celes(scene, st);
          }
        }

        if (hz.timer <= 0) {
          hz.state = 'fade';
          hz.timer = 0.22;
          if (hz.fullObj) {
            scene.tweens.add({ targets: hz.fullObj, alpha: 0, duration: 220 });
          }
        }
      } else if (hz.state === 'fade') {
        if (hz.timer <= 0) {
          destroyL6Hazard(hz);
          st.p1Hazards.splice(i, 1);
        }
      }
         } else if (hz.kind === 'sweep') {
   const anchorX = (st.p1KrakenSprite ? st.p1KrakenSprite.x : st.p1KrakenBaseX) + 52;
   const anchorY = deckY - 16;
   const placeSweep = (len, yBob, angDeg, ghostAlpha) => {
     const clampedLen = Phaser.Math.Clamp(len, 2, hz.length);
     hz.curLen = clampedLen;
     hz.tipX = anchorX - clampedLen;
     if (hz.useClean) {
       const visH = Math.max(1, Math.min(hz.texH, Math.round((clampedLen / hz.length) * hz.texH)));
       const baseShift = (hz.texH - visH) * hz.baseScY;
       if (hz.obj) {
         hz.obj.setCrop(0, 0, hz.texW, visH);
         hz.obj.setPosition(anchorX + baseShift, anchorY + yBob);
         hz.obj.setAngle(angDeg);
       }
       if (hz.ghost) {
         hz.ghost.setCrop(0, 0, hz.texW, visH);
         hz.ghost.setPosition(anchorX + baseShift + 18, anchorY + yBob - 1);
         hz.ghost.setAngle(angDeg);
         hz.ghost.setAlpha(ghostAlpha);
       }
     } else {
       const xPos = hz.tipX + hz.length;
       if (hz.obj) hz.obj.setPosition(xPos, anchorY + yBob).setAngle(angDeg);
       if (hz.ghost) hz.ghost.setPosition(xPos + 18, anchorY + yBob - 1).setAngle(angDeg).setAlpha(ghostAlpha);
     }
   };

   if (hz.state === 'warn') {
     const prog = Phaser.Math.Clamp(1 - hz.timer / hz.warnDur, 0, 1);
     const peekLen = prog < 0.45
       ? Phaser.Math.Linear(100, 225, prog / 0.45)
       : Phaser.Math.Linear(225, 180, (prog - 0.45) / 0.55);
     const bob = Math.sin(time * 0.042) * (2.5 + prog * 2.5);
     const ang = -90 + Math.sin(time * 0.032) * 2.0;
     placeSweep(peekLen, bob, ang, 0);

     if (hz.shadow) {
       hz.shadow.setPosition(420, deckY - 2);
       hz.shadow.setDisplaySize(50 + prog * 45, 9);
       hz.shadow.setAlpha(0.14 + prog * 0.18);
     }
     hz.splashCd -= dt;
     if (hz.splashCd <= 0 && hasValidL6Texture(scene, 'l6_dot')) {
       hz.splashCd = 0.1;
       const drop = trackL6Obj(st, scene.add.image(hz.tipX - 4, deckY - 12, 'l6_dot')
         .setTint(0xdcf6ff)
         .setScale(Phaser.Math.FloatBetween(0.28, 0.46))
         .setScrollFactor(0)
         .setDepth(15));
       scene.tweens.add({
         targets: drop,
         x: hz.tipX - Phaser.Math.Between(32, 62),
         y: deckY - Phaser.Math.Between(2, 22),
         alpha: 0,
         duration: 240,
         onComplete: () => { try { drop.destroy(); } catch (e) {} }
       });
     }
     if (hz.timer <= 0) {
       hz.state = 'lunge';
       hz.curLen = peekLen;
       hz.timer = 1.6;
       playL6Tone(265, 75, 0.24, 'sawtooth', 0.075);
     }
   } else if (hz.state === 'lunge') {
     const nextLen = Math.min(hz.length, hz.curLen + hz.spd * dt);
     const bob = Math.sin(time * 0.028) * 2.0;
     const ang = -90 + Math.sin(time * 0.024) * 1.2;
     placeSweep(nextLen, bob, ang, 0.26);

     if (hz.shadow) {
       const shLeft = Math.max(minX, hz.tipX);
       const shRight = maxX + 12;
       if (shRight > shLeft) {
         hz.shadow.setPosition((shLeft + shRight) * 0.5, deckY - 2);
         hz.shadow.setDisplaySize(shRight - shLeft, 10);
         hz.shadow.setAlpha(0.34);
       } else {
         hz.shadow.setAlpha(0);
       }
     }

     hz.splashCd -= dt;
     if (hz.splashCd <= 0 && hz.tipX > 90 && hz.tipX < 460 && hasValidL6Texture(scene, 'l6_dot')) {
       hz.splashCd = 0.045;
       const foam = trackL6Obj(st, scene.add.image(hz.tipX + 8, deckY - 6, 'l6_dot')
         .setTint(0xe8f8ff)
         .setScale(Phaser.Math.FloatBetween(0.26, 0.48))
         .setScrollFactor(0)
         .setDepth(15));
       scene.tweens.add({
         targets: foam,
         x: hz.tipX + 24,
         y: deckY - Phaser.Math.Between(14, 34),
         alpha: 0,
         duration: 230,
         onComplete: () => { try { foam.destroy(); } catch (e) {} }
       });
     }

     if (pRect) {
       const hitLeft = Math.max(0, hz.tipX + 16);
       const hitRight = Math.min(w, anchorX);
       if (hitRight > hitLeft) {
         const hRect = new Phaser.Geom.Rectangle(hitLeft, deckY - 24, hitRight - hitLeft, 18);
         if (Phaser.Geom.Intersects.RectangleToRectangle(pRect, hRect)) {
           damageL6Celes(scene, st);
         }
       }
     }

     if (nextLen >= hz.length || hz.timer <= 0) {
       hz.state = 'hold';
       hz.timer = hz.holdDur;
       if (hz.ghost) hz.ghost.setAlpha(0);
     }
   } else if (hz.state === 'hold') {
     const bob = Math.sin(time * 0.032) * 1.5;
     placeSweep(hz.length, bob, -90, 0);
     if (pRect) {
       const hitLeft = Math.max(0, hz.tipX + 16);
       const hitRight = Math.min(w, anchorX);
       if (hitRight > hitLeft) {
         const hRect = new Phaser.Geom.Rectangle(hitLeft, deckY - 28, hitRight - hitLeft, 18);
         if (Phaser.Geom.Intersects.RectangleToRectangle(pRect, hRect)) {
           damageL6Celes(scene, st);
         }
       }
     }
     if (hz.timer <= 0) {
       hz.state = 'retract';
       hz.retractT = 0;
       hz.retractStartLen = hz.curLen;
     }
   } else if (hz.state === 'retract') {
     hz.retractT += dt / 0.28;
     const t = Phaser.Math.Clamp(hz.retractT, 0, 1);
     const curLen = Phaser.Math.Linear(hz.retractStartLen, 2, t * t);
     placeSweep(curLen, 0, -90, 0);
     if (hz.shadow) {
       hz.shadow.setAlpha(0.34 * (1 - t));
     }
     if (t >= 1) {
       destroyL6Hazard(hz);
       st.p1Hazards.splice(i, 1);
     }
   }
 } else if (hz.kind === 'whip') {
   const anchorX = (st.p1KrakenSprite ? st.p1KrakenSprite.x : st.p1KrakenBaseX) + 42;
   const anchorY = (st.p1KrakenSprite ? st.p1KrakenSprite.y : st.p1KrakenBaseY) - 72;
   if (hz.obj) hz.obj.setPosition(anchorX, anchorY);
   if (hz.ghost) hz.ghost.setPosition(anchorX, anchorY);

   if (hz.state === 'warn') {
     const p = Phaser.Math.Clamp(1 - hz.timer / hz.warnDur, 0, 1);
     hz.angleDeg = Phaser.Math.Linear(-20, 8, Math.sin(p * Math.PI * 0.5)) + Math.sin(time * 0.05) * 2.0;
     if (hz.obj) {
       hz.obj.setAngle(hz.angleDeg);
       hz.obj.setScale(hz.baseScX * (1 + p * 0.04), hz.baseScY * (1 - p * 0.03));
     }
     if (hz.ghost) {
       hz.ghost.setAngle(hz.angleDeg + 3);
       hz.ghost.setAlpha(0);
     }
     if (hz.shadow) {
       hz.shadow.setDisplaySize(80 + p * 70, 9 + p * 3);
       hz.shadow.setAlpha(0.14 + p * 0.30);
     }
     if (hz.timer <= 0) {
       hz.state = 'slam';
       hz.timer = hz.slamDur;
       playL6Tone(220, 62, 0.22, 'sawtooth', 0.08);
     }
   } else if (hz.state === 'slam') {
     const t = Phaser.Math.Clamp(1 - hz.timer / hz.slamDur, 0, 1);
     const easeIn = t * t;
     hz.angleDeg = Phaser.Math.Linear(8, -89, easeIn);
     if (hz.obj) {
       hz.obj.setAngle(hz.angleDeg);
       hz.obj.setScale(hz.baseScX * 0.90, hz.baseScY * 1.04);
     }
     if (hz.ghost) {
       hz.ghost.setAngle(Math.min(8, hz.angleDeg + 12));
       hz.ghost.setScale(hz.baseScX * 0.90, hz.baseScY * 1.04);
       hz.ghost.setAlpha(0.32);
     }
     if (hz.shadow) {
       hz.shadow.setDisplaySize(145, 13);
       hz.shadow.setAlpha(0.45);
     }

     if (hz.timer <= 0) {
       hz.state = 'hold';
       hz.timer = hz.holdDur;
       playL6Tone(110, 42, 0.22, 'triangle', 0.10);
       spawnL6Burst(scene, st, 325, deckY - 6, 0xd8f5ff, 10, 60, 180);
       spawnL6Burst(scene, st, 395, deckY - 6, 0xc084fc, 8, 50, 145);
       if (hz.ghost) hz.ghost.setAlpha(0);
     }
   } else if (hz.state === 'hold') {
     const bounce = Math.sin((hz.holdDur - hz.timer) * 34) * 2.4 * (hz.timer / hz.holdDur);
     if (hz.obj) {
       hz.obj.setAngle(-86 + bounce);
       hz.obj.setScale(hz.baseScX * 1.04, hz.baseScY * 0.98);
     }

     if (pRect && hz.timer > 0.03) {
       const hRect = new Phaser.Geom.Rectangle(285, deckY - 34, 170, 30);
       if (Phaser.Geom.Intersects.RectangleToRectangle(pRect, hRect)) {
         damageL6Celes(scene, st);
       }
     }
     if (hz.timer <= 0) {
       hz.state = 'retract';
       hz.timer = hz.retractDur;
     }
   } else if (hz.state === 'retract') {
     const t = Phaser.Math.Clamp(1 - hz.timer / hz.retractDur, 0, 1);
     if (hz.obj) {
       hz.obj.setAngle(Phaser.Math.Linear(-86, -16, t * t));
       hz.obj.setScale(hz.baseScX, hz.baseScY);
       hz.obj.setAlpha(1 - t * 0.65);
     }
     if (hz.shadow) {
       hz.shadow.setAlpha(0.45 * (1 - t));
     }
     if (t >= 1) {
       destroyL6Hazard(hz);
       st.p1Hazards.splice(i, 1);
     }
   }
    } else if (hz.kind === 'spit') {
      hz.vy += (hz.grav || 0) * dt;
      hz.x += hz.vx * dt;
      hz.y += hz.vy * dt;

      if (hz.obj) {
        hz.obj.setPosition(hz.x, hz.y);
        hz.obj.angle = Phaser.Math.RadToDeg(Math.atan2(hz.vy, hz.vx)) + 180;
      }

      hz.trailCd -= dt;
      if (hz.trailCd <= 0 && hasValidL6Texture(scene, 'l6_dot')) {
        hz.trailCd = 0.04;
        const dropColor = Math.random() < 0.6 ? 0x26083b : 0xa33ee8;
        const drop = trackL6Obj(st, scene.add.image(hz.x + 18, hz.y + Phaser.Math.Between(-3, 3), 'l6_dot')
          .setTint(dropColor)
          .setScale(Phaser.Math.FloatBetween(0.24, 0.44))
          .setAlpha(0.85)
          .setScrollFactor(0)
          .setDepth(13.2));
        scene.tweens.add({
          targets: drop,
          x: hz.x + 34,
          y: hz.y + Phaser.Math.Between(6, 18),
          alpha: 0,
          scale: 0.06,
          duration: 240,
          onComplete: () => { try { drop.destroy(); } catch (e) {} }
        });
      }

      if (pRect) {
        // Hitbox resserrée sur la pointe du missile d'encre
        const hRect = new Phaser.Geom.Rectangle(hz.x - 14, hz.y - 6, 22, 12);
        if (Phaser.Geom.Intersects.RectangleToRectangle(pRect, hRect)) {
          spawnL6Burst(scene, st, hz.x, hz.y, 0x26083b, 9, 55, 160);
          spawnL6Burst(scene, st, hz.x, hz.y, 0xd47dff, 7, 50, 145);
          destroyL6Hazard(hz);
          st.p1Hazards.splice(i, 1);
          damageL6Celes(scene, st);
          continue;
        }
      }

      if (hz.y >= deckY - 3) {
        spawnL6InkSplat(scene, st, hz.x, deckY - 1);
        spawnL6Burst(scene, st, hz.x, deckY - 4, 0x26083b, 6, 45, 120);
        destroyL6Hazard(hz);
        st.p1Hazards.splice(i, 1);
      } else if (hz.x < -70 || hz.timer <= 0) {
        destroyL6Hazard(hz);
        st.p1Hazards.splice(i, 1);
      }
    }
  }
}

// =========================================================
// PHASE 3 — TIMIO SUR LE DOS DE WILLY L'ORQUE
// =========================================================
function drawL6ArcticFallback(scene, st, w, h, waterY) {
  const sky = trackL6Obj(st, scene.add.graphics().setScrollFactor(0).setDepth(-10));
  sky.fillGradientStyle(0x061028, 0x061028, 0x163963, 0x0e2342, 1);
  sky.fillRect(0, 0, w, waterY);

  sky.fillStyle(0x4bf5c5, 0.14);
  sky.fillEllipse(w * 0.35, waterY * 0.32, 420, 72);
  sky.fillStyle(0x6eb8ff, 0.12);
  sky.fillEllipse(w * 0.68, waterY * 0.24, 360, 56);

  sky.fillStyle(0xeaf6ff, 0.75);
  for (let i = 0; i < 28; i++) {
    sky.fillCircle(Phaser.Math.Between(12, w - 12), Phaser.Math.Between(12, waterY - 80), Phaser.Math.FloatBetween(1, 2.2));
  }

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

  const sea = trackL6Obj(st, scene.add.graphics().setScrollFactor(0).setDepth(-4));
  sea.fillGradientStyle(0x0c3c61, 0x0c3c61, 0x05182b, 0x05182b, 1);
  sea.fillRect(0, waterY, w, h - waterY);

  addL6DebugImageNote(scene, st.phaseObjects, 'mer_glaces.jpeg + willy.png + rocher_glace.png', w - 12, 12);
}

function updateL6WillyHud(scene, st) {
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
  syncLevel6HudLives(scene, st.p2Hearts);
}

function triggerL6WillyJump(scene) {
  const st = scene && scene.levelState;
  if (!st || st.phase !== 'willy' || st.p2Failed || st.p2Drowning || scene.isPaused || scene.dialogueActive) return;
  st.p2JumpBuffer = 0.14;
}

function createL6RockObject(scene, st, xPos, frameIdx, targetHeight) {
  const rockTexKey = st.p2RockTexKey || 'l6_rock';
  const useStrip = hasValidL6Frame(scene, rockTexKey, frameIdx);
  const rock = trackL6Obj(
    st,
    useStrip
      ? scene.add.image(xPos, st.p2WaterY + 18, rockTexKey, String(frameIdx))
      : scene.add.image(xPos, st.p2WaterY + 18, 'l6_rock_ph')
  ).setOrigin(0.5, 1).setScrollFactor(0).setDepth(11);

  const meta = st.p2RockMeta;
  const fMeta = useStrip && meta && meta.frames && meta.frames[frameIdx];
  const refH = (fMeta && fMeta.h) || rock.height || 1;
  rock.setScale(targetHeight / refH);

  return {
    obj: rock,
    x: xPos,
    w: Math.max(30, rock.displayWidth),
    h: Math.max(30, rock.displayHeight),
    isFinal: false
  };
}

function spawnL6WillyObstacle(scene, st) {
  const { w } = getL6ViewSize(scene);
  const progress = Phaser.Math.Clamp(st.p2ElapsedMs / LEVEL6_WILLY_DURATION_MS, 0, 1);
  const startX = w + 90;

  // Pondération selon l'avancement : démarrage doux, puis rythme plus varié et relevé
  const weights = progress < 0.14
    ? [
        { type: 'small', w: 45 },
        { type: 'medium', w: 35 },
        { type: 'long', w: 20 }
      ]
    : progress < 0.40
      ? [
          { type: 'small', w: 25 },
          { type: 'medium', w: 25 },
          { type: 'long', w: 16 },
          { type: 'tall', w: 19 },
          { type: 'pair', w: 15 }
        ]
      : [
          { type: 'small', w: 18 },
          { type: 'medium', w: 18 },
          { type: 'long', w: 14 },
          { type: 'tall', w: 22 },
          { type: 'pair', w: 28 }
        ];

  const pickWeighted = (list) => {
    const total = list.reduce((sum, it) => sum + it.w, 0);
    let r = Math.random() * total;
    for (let i = 0; i < list.length; i++) {
      r -= list[i].w;
      if (r <= 0) return list[i].type;
    }
    return list[0].type;
  };

  let pattern = pickWeighted(weights);

  // Évite les séquences linéaires ou deux duos de suite
  if (pattern === 'pair' && st.p2LastPattern === 'pair') {
    pattern = pickWeighted(weights.filter((it) => it.type !== 'pair'));
  } else if (pattern === st.p2LastPattern && weights.length > 1 && Math.random() < 0.72) {
    pattern = pickWeighted(weights.filter((it) => it.type !== st.p2LastPattern));
  }
  st.p2LastPattern = pattern;

  const makeAndPush = (x, frameIdx, targetHeight) => {
    const ob = createL6RockObject(scene, st, x, frameIdx, targetHeight);
    st.p2Obstacles.push(ob);
    return ob;
  };

  if (pattern === 'pair') {
    // Deux rochers côte à côte qui obligent à faire un grand saut
    const duoRoll = Math.random();
    const hBoost = progress > 0.40 ? 6 : 0;
    let f1 = 0, h1 = 52 + hBoost;
    let f2 = 0, h2 = 52 + hBoost;

    if (duoRoll < 0.30) {
      // Moyen + moyen
      f1 = 0; h1 = Phaser.Math.Between(50 + hBoost, 60 + hBoost);
      f2 = 0; h2 = Phaser.Math.Between(50 + hBoost, 60 + hBoost);
    } else if (duoRoll < 0.58) {
      // Normal + long
      f1 = 0; h1 = Phaser.Math.Between(48 + hBoost, 58 + hBoost);
      f2 = 2; h2 = Phaser.Math.Between(48 + hBoost, 58 + hBoost);
    } else if (duoRoll < 0.80) {
      // Petit + grand (en rampe)
      f1 = 0; h1 = Phaser.Math.Between(38, 46);
      f2 = 1; h2 = Phaser.Math.Between(62 + hBoost, 72 + hBoost);
    } else {
      // Grand + petit
      f1 = 1; h1 = Phaser.Math.Between(62 + hBoost, 72 + hBoost);
      f2 = 0; h2 = Phaser.Math.Between(38, 46);
    }

    const ob1 = makeAndPush(startX, f1, h1);
    const ob2 = makeAndPush(startX, f2, h2);
    const edgeGap = Phaser.Math.Between(-2, 10);
    ob2.x = startX + Math.round((ob1.w + ob2.w) * 0.5) + edgeGap;
    if (ob2.obj) ob2.obj.x = ob2.x;

    const leftEdge = ob1.x - ob1.w * 0.30;
    const rightEdge = ob2.x + ob2.w * 0.30;
    return {
      groupSpan: Math.max(ob1.w, rightEdge - leftEdge),
      needsLongJump: true,
      pattern
    };
  }

  let frameIdx = 0;
  let targetHeight = 48;
  let needsLongJump = false;

  if (pattern === 'small') {
    frameIdx = 0;
    targetHeight = Phaser.Math.Between(34, 42);
  } else if (pattern === 'medium') {
    frameIdx = 0;
    targetHeight = Phaser.Math.Between(48, 58);
  } else if (pattern === 'long') {
    frameIdx = 2;
    targetHeight = Phaser.Math.Between(44, 56);
    needsLongJump = progress < 0.35;
  } else {
    // 'tall' : grand rocher
    frameIdx = 1;
    targetHeight = progress < 0.40
      ? Phaser.Math.Between(62, 74)
      : Phaser.Math.Between(70, 86);
    needsLongJump = progress < 0.55 || targetHeight >= 76;
  }

  const ob = makeAndPush(startX, frameIdx, targetHeight);
  return {
    groupSpan: ob.w * 0.60,
    needsLongJump,
    pattern
  };
}

function startLevel6WillyDrowning(scene, st) {
  if (st.p2Drowning) return;
  st.p2Drowning = true;

  const { w, h } = getL6ViewSize(scene);
  if (scene.cameras && scene.cameras.main) scene.cameras.main.shake(480, 0.018);
  playL6Tone(150, 42, 0.6, 'sawtooth', 0.11);
  spawnL6Burst(scene, st, st.p2WillyX + 24, st.p2WillyY - 26, 0xe8f8ff, 26, 90, 290);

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
          text: "À l'approche du rivage gelé, une vague monstrueuse projette Timio contre un rocher ! Il coule dans les eaux glaciales… avant qu'une tentacule géante du Kraken ne le dépose, inanimé, sur le pont du navire."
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

// Découpe proprement la planche de rochers (rocher_glace.png en 3 rochers)
// en suivant les vrais espaces transparents + nettoyage par composantes connexes.
function ensureL6CleanRockTexture(scene, sourceKey = 'l6_rock', frameCount = 3, targetKey = 'l6_rock_clean') {
  if (!scene || !scene.textures || !hasValidL6Texture(scene, sourceKey) || frameCount <= 0) return null;
  if (scene.textures.exists(targetKey)) {
    const existing = scene.textures.get(targetKey);
    return existing && existing.__l6Meta ? existing.__l6Meta : null;
  }

  try {
    const srcTex = scene.textures.get(sourceKey);
    const src = srcTex.getSourceImage();
    if (!src || !src.width || !src.height) return null;

    const totalW = src.width;
    const totalH = src.height;
    const canvas = document.createElement('canvas');
    canvas.width = totalW;
    canvas.height = totalH;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return null;
    ctx.drawImage(src, 0, 0);
    const imgData = ctx.getImageData(0, 0, totalW, totalH).data;

    const alphaThreshold = 20;
    const colCount = new Int32Array(totalW);
    const prefix = new Int32Array(totalW + 1);
    let firstX = -1;
    let lastX = -1;

    for (let x = 0; x < totalW; x++) {
      let cnt = 0;
      for (let y = 0; y < totalH; y++) {
        if (imgData[(y * totalW + x) * 4 + 3] > alphaThreshold) {
          cnt++;
        }
      }
      colCount[x] = cnt;
      prefix[x + 1] = prefix[x] + cnt;
      if (cnt > 0) {
        if (firstX === -1) firstX = x;
        lastX = x;
      }
    }

    const totalOpaque = prefix[totalW];
    if (totalOpaque <= 0 || firstX === -1 || lastX <= firstX) return null;

    // 1) Repère toutes les séparations verticales totalement transparentes entre firstX et lastX
    const gaps = [];
    let gStart = -1;
    for (let x = firstX + 1; x < lastX; x++) {
      if (colCount[x] === 0) {
        if (gStart === -1) gStart = x;
      } else if (gStart !== -1) {
        gaps.push({ start: gStart, end: x - 1, width: x - gStart, mid: Math.floor((gStart + x - 1) / 2) });
        gStart = -1;
      }
    }
    if (gStart !== -1) {
      gaps.push({ start: gStart, end: lastX - 1, width: lastX - gStart, mid: Math.floor((gStart + lastX - 1) / 2) });
    }

    let cutXs = null;
    const minSegMass = Math.max(1, Math.floor(totalOpaque * 0.05));

    if (frameCount === 3 && gaps.length >= 2) {
      let bestScore = -1;
      let bestPair = null;
      for (let i = 0; i < gaps.length - 1; i++) {
        const m1 = prefix[gaps[i].mid];
        if (m1 < minSegMass) continue;
        for (let j = i + 1; j < gaps.length; j++) {
          const m2 = prefix[gaps[j].mid] - m1;
          const m3 = totalOpaque - prefix[gaps[j].mid];
          if (m2 < minSegMass || m3 < minSegMass) continue;
          const score = Math.min(gaps[i].width, gaps[j].width) * 1000 + (gaps[i].width + gaps[j].width);
          if (score > bestScore) {
            bestScore = score;
            bestPair = [gaps[i].mid, gaps[j].mid];
          }
        }
      }
      if (bestPair) cutXs = bestPair;
    } else if (frameCount > 1 && gaps.length >= frameCount - 1) {
      const chosen = gaps
        .slice()
        .sort((a, b) => b.width - a.width)
        .slice(0, frameCount - 1)
        .sort((a, b) => a.mid - b.mid);
      const pts = [0, ...chosen.map((g) => g.mid), totalW];
      let valid = true;
      for (let k = 0; k < frameCount; k++) {
        if (prefix[pts[k + 1]] - prefix[pts[k]] < minSegMass) {
          valid = false;
          break;
        }
      }
      if (valid) cutXs = chosen.map((g) => g.mid);
    }

    // Secours si deux rochers se touchent sur quelques pixels : coupe au creux d'opacité le plus faible
    if (!cutXs) {
      cutXs = [];
      const searchHalf = Math.max(8, Math.floor(totalW / (frameCount * 2.4)));
      for (let k = 1; k < frameCount; k++) {
        const expX = Math.round((k * totalW) / frameCount);
        const lo = Math.max(cutXs.length > 0 ? cutXs[cutXs.length - 1] + 20 : 1, expX - searchHalf);
        const hi = Math.min(totalW - 2, expX + searchHalf);
        let bestX = Phaser.Math.Clamp(expX, 1, totalW - 2);
        if (lo <= hi) {
          let bestVal = Infinity;
          for (let x = lo; x <= hi; x++) {
            const val = colCount[x];
            if (val < bestVal || (val === bestVal && Math.abs(x - expX) < Math.abs(bestX - expX))) {
              bestVal = val;
              bestX = x;
            }
          }
        }
        cutXs.push(bestX);
      }
    }

    const rawRanges = [];
    let prev = 0;
    for (let i = 0; i < frameCount; i++) {
      const next = i < cutXs.length ? cutXs[i] : totalW;
      rawRanges.push({
        x0: prev,
        x1: next,
        cutLeftOpaque: i > 0 && colCount[prev] > 0,
        cutRightOpaque: i < frameCount - 1 && (colCount[Math.max(0, next - 1)] > 0 || colCount[Math.min(totalW - 1, next)] > 0)
      });
      prev = next;
    }

    // 2) Nettoyage de chaque tranche par composantes connexes
    const pad = 2;
    const extracted = [];

    for (let i = 0; i < rawRanges.length; i++) {
      const rng = rawRanges[i];
      const x0 = rng.x0;
      const sw = Math.max(1, rng.x1 - rng.x0);
      const sh = totalH;

      const compId = new Int32Array(sw * sh);
      const queue = new Int32Array(sw * sh);
      const comps = [null];
      let nextId = 1;

      for (let y = 0; y < sh; y++) {
        for (let x = 0; x < sw; x++) {
          const pIdx = y * sw + x;
          if (compId[pIdx] !== 0) continue;
          if (imgData[(y * totalW + (x0 + x)) * 4 + 3] <= alphaThreshold) continue;

          const cid = nextId++;
          let qHead = 0;
          let qTail = 0;
          queue[qTail++] = pIdx;
          compId[pIdx] = cid;

          let minX = x, maxX = x, minY = y, maxY = y;
          while (qHead < qTail) {
            const cur = queue[qHead++];
            const cy = Math.floor(cur / sw);
            const cx = cur - cy * sw;
            if (cx < minX) minX = cx;
            if (cx > maxX) maxX = cx;
            if (cy < minY) minY = cy;
            if (cy > maxY) maxY = cy;

            for (let dy = -1; dy <= 1; dy++) {
              const ny = cy + dy;
              if (ny < 0 || ny >= sh) continue;
              for (let dx = -1; dx <= 1; dx++) {
                if (dx === 0 && dy === 0) continue;
                const nx = cx + dx;
                if (nx < 0 || nx >= sw) continue;
                const nIdx = ny * sw + nx;
                if (compId[nIdx] !== 0) continue;
                if (imgData[(ny * totalW + (x0 + nx)) * 4 + 3] > alphaThreshold) {
                  compId[nIdx] = cid;
                  queue[qTail++] = nIdx;
                }
              }
            }
          }

          comps.push({
            id: cid,
            count: qTail,
            minX,
            maxX,
            minY,
            maxY,
            touchesLeft: minX <= 1,
            touchesRight: maxX >= sw - 2
          });
        }
      }

      if (comps.length <= 1) {
        extracted.push({ empty: true, x0, sw, sh, w: sw, h: sh });
        continue;
      }

      let mainComp = comps[1];
      for (let c = 2; c < comps.length; c++) {
        if (comps[c].count > mainComp.count) mainComp = comps[c];
      }

      const mainW = mainComp.maxX - mainComp.minX + 1;
      const gapTolX = Math.max(10, Math.round(mainW * 0.05));
      const keepComp = new Uint8Array(comps.length);
      keepComp[mainComp.id] = 1;

      for (let c = 1; c < comps.length; c++) {
        const cp = comps[c];
        if (cp.id === mainComp.id) continue;

        if ((rng.cutLeftOpaque && cp.touchesLeft) || (rng.cutRightOpaque && cp.touchesRight)) {
          continue;
        }

        const horizGap =
          cp.maxX < mainComp.minX ? mainComp.minX - cp.maxX :
          cp.minX > mainComp.maxX ? cp.minX - mainComp.maxX : 0;
        const nearMainY = cp.minY >= mainComp.minY - 14 && cp.maxY <= mainComp.maxY + 14;
        const isSmallDroplet = cp.count <= mainComp.count * 0.04;

        if (nearMainY && horizGap <= gapTolX && (isSmallDroplet || horizGap <= 4)) {
          keepComp[cp.id] = 1;
        }
      }

      let kMinX = sw, kMaxX = -1, kMinY = sh, kMaxY = -1;
      for (let y = 0; y < sh; y++) {
        for (let x = 0; x < sw; x++) {
          const cid = compId[y * sw + x];
          if (cid && keepComp[cid]) {
            if (x < kMinX) kMinX = x;
            if (x > kMaxX) kMaxX = x;
            if (y < kMinY) kMinY = y;
            if (y > kMaxY) kMaxY = y;
          }
        }
      }

      if (kMaxX < kMinX || kMaxY < kMinY) {
        extracted.push({ empty: true, x0, sw, sh, w: sw, h: sh });
      } else {
        extracted.push({
          empty: false,
          x0,
          sw,
          sh,
          compId,
          keepComp,
          kMinX,
          kMinY,
          w: kMaxX - kMinX + 1,
          h: kMaxY - kMinY + 1
        });
      }
    }

    const outW = extracted.reduce((sum, f) => sum + f.w + pad * 2, 0);
    const outH = Math.max(...extracted.map((f) => f.h)) + pad * 2;
    const outCanvas = document.createElement('canvas');
    outCanvas.width = Math.max(1, outW);
    outCanvas.height = Math.max(1, outH);
    const outCtx = outCanvas.getContext('2d');
    const outImg = outCtx.createImageData(outCanvas.width, outCanvas.height);
    const outData = outImg.data;

    let curX = 0;
    const metaFrames = [];

    extracted.forEach((fr) => {
      const fx = curX + pad;
      const fy = outCanvas.height - pad - fr.h;

      if (fr.empty) {
        for (let y = 0; y < fr.sh; y++) {
          for (let x = 0; x < fr.sw; x++) {
            const sIdx = (y * totalW + (fr.x0 + x)) * 4;
            const dIdx = ((fy + y) * outCanvas.width + (fx + x)) * 4;
            outData[dIdx] = imgData[sIdx];
            outData[dIdx + 1] = imgData[sIdx + 1];
            outData[dIdx + 2] = imgData[sIdx + 2];
            outData[dIdx + 3] = imgData[sIdx + 3];
          }
        }
      } else {
        for (let y = 0; y < fr.h; y++) {
          const sy = fr.kMinY + y;
          for (let x = 0; x < fr.w; x++) {
            const sx = fr.kMinX + x;
            const cid = fr.compId[sy * fr.sw + sx];
            if (!cid || !fr.keepComp[cid]) continue;
            const sIdx = (sy * totalW + (fr.x0 + sx)) * 4;
            const dIdx = ((fy + y) * outCanvas.width + (fx + x)) * 4;
            outData[dIdx] = imgData[sIdx];
            outData[dIdx + 1] = imgData[sIdx + 1];
            outData[dIdx + 2] = imgData[sIdx + 2];
            outData[dIdx + 3] = imgData[sIdx + 3];
          }
        }
      }

      metaFrames.push({ x: fx, y: fy, w: fr.w, h: fr.h });
      curX += fr.w + pad * 2;
    });

    outCtx.putImageData(outImg, 0, 0);
    const outTex = scene.textures.addCanvas(targetKey, outCanvas);
    metaFrames.forEach((f, idx) => {
      outTex.add(String(idx), 0, f.x, f.y, f.w, f.h);
    });

    const meta = {
      frameCount,
      frames: metaFrames.map((f) => ({ w: f.w, h: f.h })),
      baseW: metaFrames[0] ? metaFrames[0].w : 1,
      baseH: metaFrames[0] ? metaFrames[0].h : 1,
      maxW: Math.max(...metaFrames.map((f) => f.w)),
      maxH: Math.max(...metaFrames.map((f) => f.h))
    };
    outTex.__l6Meta = meta;
    return meta;
  } catch (e) {
    return null;
  }
}

// Nettoie chaque case de l6_willy_jump en gardant uniquement la sprite principale
// (supprime les morceaux de la frame voisine qui dépassent sur les bords gauche/droit)
function ensureL6CleanJumpTexture(scene, sourceKey = 'l6_willy_jump', frameCount = 4, targetKey = 'l6_willy_jump_clean') {
  if (!scene || !scene.textures || !hasValidL6Texture(scene, sourceKey)) return null;
  if (scene.textures.exists(targetKey)) {
    const existing = scene.textures.get(targetKey);
    return existing && existing.__l6Meta ? existing.__l6Meta : null;
  }

  try {
    const srcTex = scene.textures.get(sourceKey);
    const src = srcTex.getSourceImage();
    if (!src || !src.width || !src.height) return null;

    const totalW = src.width;
    const totalH = src.height;
    const canvas = document.createElement('canvas');
    canvas.width = totalW;
    canvas.height = totalH;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return null;
    ctx.drawImage(src, 0, 0);
    const imgData = ctx.getImageData(0, 0, totalW, totalH).data;

    const alphaThreshold = 20;
    const pad = 2;
    const extracted = [];

    for (let i = 0; i < frameCount; i++) {
      const x0 = Math.round((i * totalW) / frameCount);
      const x1 = Math.round(((i + 1) * totalW) / frameCount);
      const sw = Math.max(1, x1 - x0);
      const sh = totalH;

      const compId = new Int32Array(sw * sh);
      const queue = new Int32Array(sw * sh);
      const comps = [null];
      let nextId = 1;

      for (let y = 0; y < sh; y++) {
        for (let x = 0; x < sw; x++) {
          const pIdx = y * sw + x;
          if (compId[pIdx] !== 0) continue;
          const a = imgData[(y * totalW + (x0 + x)) * 4 + 3];
          if (a <= alphaThreshold) continue;

          const cid = nextId++;
          let qHead = 0;
          let qTail = 0;
          queue[qTail++] = pIdx;
          compId[pIdx] = cid;

          let minX = x, maxX = x, minY = y, maxY = y;
          while (qHead < qTail) {
            const cur = queue[qHead++];
            const cy = Math.floor(cur / sw);
            const cx = cur - cy * sw;
            if (cx < minX) minX = cx;
            if (cx > maxX) maxX = cx;
            if (cy < minY) minY = cy;
            if (cy > maxY) maxY = cy;

            for (let dy = -1; dy <= 1; dy++) {
              const ny = cy + dy;
              if (ny < 0 || ny >= sh) continue;
              for (let dx = -1; dx <= 1; dx++) {
                if (dx === 0 && dy === 0) continue;
                const nx = cx + dx;
                if (nx < 0 || nx >= sw) continue;
                const nIdx = ny * sw + nx;
                if (compId[nIdx] !== 0) continue;
                const na = imgData[(ny * totalW + (x0 + nx)) * 4 + 3];
                if (na > alphaThreshold) {
                  compId[nIdx] = cid;
                  queue[qTail++] = nIdx;
                }
              }
            }
          }

          comps.push({
            id: cid,
            count: qTail,
            minX,
            maxX,
            minY,
            maxY,
            touchesLeft: minX <= 1,
            touchesRight: maxX >= sw - 2
          });
        }
      }

      if (comps.length <= 1) {
        extracted.push({ empty: true, x0, sw, sh, w: sw, h: sh });
        continue;
      }

      let mainComp = comps[1];
      for (let c = 2; c < comps.length; c++) {
        if (comps[c].count > mainComp.count) mainComp = comps[c];
      }

      const keepComp = new Uint8Array(comps.length);
      keepComp[mainComp.id] = 1;
      for (let c = 1; c < comps.length; c++) {
        const cp = comps[c];
        if (cp.id === mainComp.id) continue;
        const nearMain =
          cp.minX >= mainComp.minX - 10 &&
          cp.maxX <= mainComp.maxX + 10 &&
          cp.minY >= mainComp.minY - 10 &&
          cp.maxY <= mainComp.maxY + 10;
        if (nearMain && !cp.touchesLeft && !cp.touchesRight) {
          keepComp[cp.id] = 1;
        }
      }

      let kMinX = sw, kMaxX = -1, kMinY = sh, kMaxY = -1;
      for (let y = 0; y < sh; y++) {
        for (let x = 0; x < sw; x++) {
          const cid = compId[y * sw + x];
          if (cid && keepComp[cid]) {
            if (x < kMinX) kMinX = x;
            if (x > kMaxX) kMaxX = x;
            if (y < kMinY) kMinY = y;
            if (y > kMaxY) kMaxY = y;
          }
        }
      }

      if (kMaxX < kMinX || kMaxY < kMinY) {
        extracted.push({ empty: true, x0, sw, sh, w: sw, h: sh });
      } else {
        extracted.push({
          empty: false,
          x0,
          sw,
          sh,
          compId,
          keepComp,
          kMinX,
          kMinY,
          w: kMaxX - kMinX + 1,
          h: kMaxY - kMinY + 1
        });
      }
    }

    const outW = extracted.reduce((sum, f) => sum + f.w + pad * 2, 0);
    const outH = Math.max(...extracted.map((f) => f.h)) + pad * 2;
    const outCanvas = document.createElement('canvas');
    outCanvas.width = Math.max(1, outW);
    outCanvas.height = Math.max(1, outH);
    const outCtx = outCanvas.getContext('2d');
    const outImg = outCtx.createImageData(outCanvas.width, outCanvas.height);
    const outData = outImg.data;

    let curX = 0;
    const metaFrames = [];

    extracted.forEach((fr) => {
      const fx = curX + pad;
      const fy = outCanvas.height - pad - fr.h;

      if (fr.empty) {
        for (let y = 0; y < fr.sh; y++) {
          for (let x = 0; x < fr.sw; x++) {
            const sIdx = (y * totalW + (fr.x0 + x)) * 4;
            const dIdx = ((fy + y) * outCanvas.width + (fx + x)) * 4;
            outData[dIdx] = imgData[sIdx];
            outData[dIdx + 1] = imgData[sIdx + 1];
            outData[dIdx + 2] = imgData[sIdx + 2];
            outData[dIdx + 3] = imgData[sIdx + 3];
          }
        }
      } else {
        for (let y = 0; y < fr.h; y++) {
          const sy = fr.kMinY + y;
          for (let x = 0; x < fr.w; x++) {
            const sx = fr.kMinX + x;
            const cid = fr.compId[sy * fr.sw + sx];
            if (!cid || !fr.keepComp[cid]) continue;
            const sIdx = (sy * totalW + (fr.x0 + sx)) * 4;
            const dIdx = ((fy + y) * outCanvas.width + (fx + x)) * 4;
            outData[dIdx] = imgData[sIdx];
            outData[dIdx + 1] = imgData[sIdx + 1];
            outData[dIdx + 2] = imgData[sIdx + 2];
            outData[dIdx + 3] = imgData[sIdx + 3];
          }
        }
      }

      metaFrames.push({ x: fx, y: fy, w: fr.w, h: fr.h });
      curX += fr.w + pad * 2;
    });

    outCtx.putImageData(outImg, 0, 0);
    const outTex = scene.textures.addCanvas(targetKey, outCanvas);
    metaFrames.forEach((f, idx) => {
      outTex.add(String(idx), 0, f.x, f.y, f.w, f.h);
    });

    const meta = {
      frameCount,
      frames: metaFrames.map((f) => ({ w: f.w, h: f.h })),
      baseW: metaFrames[0] ? metaFrames[0].w : 1,
      baseH: metaFrames[0] ? metaFrames[0].h : 1,
      maxW: Math.max(...metaFrames.map((f) => f.w)),
      maxH: Math.max(...metaFrames.map((f) => f.h))
    };
    outTex.__l6Meta = meta;
    return meta;
  } catch (e) {
    return null;
  }
}

// Gestion des éclaboussures d'eau volumineuses (sans surcharge de tweens)
function clearL6WillySplashes(st) {
  if (!st || !Array.isArray(st.p2SplashParticles)) return;
  st.p2SplashParticles.forEach((p) => {
    try { if (p && p.obj && p.obj.destroy) p.obj.destroy(); } catch (e) {}
  });
  st.p2SplashParticles = [];
}

function spawnL6WaterSplash(scene, st, x, y, intensity = 1, count = 16, biasLeft = 0.22) {
  if (!scene || !st || !hasValidL6Texture(scene, 'l6_dot')) return;
  if (!Array.isArray(st.p2SplashParticles)) st.p2SplashParticles = [];

  const palette = [0xffffff, 0xe8f8ff, 0xa8e8ff, 0x62c1e5];
  const maxParticles = 140;

  if (intensity >= 1.0) {
    const foamCount = Math.min(4, Math.round(1 + intensity));
    for (let i = 0; i < foamCount; i++) {
      const fx = x + Phaser.Math.Between(-18, 18) * intensity;
      const fy = y + Phaser.Math.Between(-2, 4);
      const foam = scene.add.ellipse(fx, fy, 18 * intensity, 7 * intensity, 0xeaf8ff, 0.78)
        .setScrollFactor(0)
        .setDepth(13.5);
      st.p2SplashParticles.push({
        obj: foam,
        x: fx,
        y: fy,
        vx: 0,
        vy: 0,
        grav: 0,
        age: 0,
        life: Phaser.Math.FloatBetween(0.28, 0.48),
        baseScale: 1,
        isFoam: true
      });
    }
  }

  for (let i = 0; i < count; i++) {
    const px = x + Phaser.Math.Between(-16, 16) * Math.min(1.4, intensity);
    const py = y + Phaser.Math.Between(-3, 2);
    const tint = palette[i % palette.length];
    const baseScale = Phaser.Math.FloatBetween(0.32, 0.74) * Math.min(1.38, Math.max(0.75, intensity));
    const drop = scene.add.image(px, py, 'l6_dot')
      .setTint(tint)
      .setScale(baseScale)
      .setAlpha(0.95)
      .setScrollFactor(0)
      .setDepth(13.4);

    st.p2SplashParticles.push({
      obj: drop,
      x: px,
      y: py,
      vx: Phaser.Math.FloatBetween(-145, 115) * intensity - (st.p2Speed || 290) * biasLeft,
      vy: Phaser.Math.FloatBetween(-325, -135) * (0.65 + intensity * 0.35),
      grav: intensity >= 1 ? 900 : 760,
      age: 0,
      life: Phaser.Math.FloatBetween(0.32, 0.66) * (intensity > 1.2 ? 1.12 : 1),
      baseScale,
      isFoam: false
    });
  }

  while (st.p2SplashParticles.length > maxParticles) {
    const old = st.p2SplashParticles.shift();
    try { if (old && old.obj && old.obj.destroy) old.obj.destroy(); } catch (e) {}
  }
}

function updateL6WillySplashes(st, dt) {
  if (!st || !Array.isArray(st.p2SplashParticles) || st.p2SplashParticles.length === 0) return;

  for (let i = st.p2SplashParticles.length - 1; i >= 0; i--) {
    const p = st.p2SplashParticles[i];
    if (!p || !p.obj || !p.obj.active) {
      st.p2SplashParticles.splice(i, 1);
      continue;
    }

    p.age += dt;
    const u = p.age / p.life;
    if (u >= 1) {
      try { p.obj.destroy(); } catch (e) {}
      st.p2SplashParticles.splice(i, 1);
      continue;
    }

    if (p.isFoam) {
      p.x -= (st.p2Speed || 290) * 0.65 * dt;
      p.obj.setPosition(p.x, p.y);
      p.obj.setScale(1 + u * 1.85, 1 + u * 0.3);
      p.obj.setAlpha(0.78 * (1 - u));
    } else {
      p.vy += p.grav * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.obj.setPosition(p.x, p.y);
      p.obj.setScale(p.baseScale * (1 - u * 0.55));
      p.obj.setAlpha(u < 0.65 ? 0.95 : ((1 - u) / 0.35) * 0.95);
    }
  }
}

// Cœur flottant à ~55 % de la traversée (saut obligatoire pour l'attraper)
function destroyL6WillyHeartPickup(st) {
  if (!st || !st.p2HeartPickup) return;
  const hp = st.p2HeartPickup;
  try { if (hp.glow && hp.glow.destroy) hp.glow.destroy(); } catch (e) {}
  try { if (hp.obj && hp.obj.destroy) hp.obj.destroy(); } catch (e) {}
  st.p2HeartPickup = null;
}

function spawnL6WillyHeartPickup(scene, st) {
  if (!scene || !st || st.p2Failed || st.p2Drowning) return;
  destroyL6WillyHeartPickup(st);

  const { w } = getL6ViewSize(scene);
  const startX = w + 90;
  const baseY = st.p2WaterY - 108;

  const glowTex = hasValidL6Texture(scene, 'l6_soft_aura') ? 'l6_soft_aura' : 'l6_dot';
  const glow = trackL6Obj(st, scene.add.image(startX, baseY, glowTex)
    .setTint(0xff4d7d)
    .setBlendMode(Phaser.BlendModes.ADD)
    .setAlpha(0.5)
    .setScale(0.34)
    .setScrollFactor(0)
    .setDepth(12.4));

  const heartTex = hasValidL6Texture(scene, 'l6_heart_pickup') ? 'l6_heart_pickup' : 'l6_dot';
  const obj = trackL6Obj(st, scene.add.image(startX, baseY, heartTex)
    .setScale(heartTex === 'l6_heart_pickup' ? 1.15 : 1.6)
    .setScrollFactor(0)
    .setDepth(12.5));

  st.p2HeartPickup = { obj, glow, x: startX, y: baseY, baseY };
}

function updateL6WillyHeartPickup(scene, st, time, dt) {
  const hp = st && st.p2HeartPickup;
  if (!hp || !hp.obj || !hp.obj.active) return;

  hp.x -= st.p2Speed * dt;
  hp.y = hp.baseY + Math.sin(time * 0.0065) * 6;
  const pulse = 1 + Math.sin(time * 0.008) * 0.09;

  hp.obj.setPosition(hp.x, hp.y).setScale(1.15 * pulse);
  if (hp.glow && hp.glow.active) {
    hp.glow.setPosition(hp.x, hp.y).setScale(0.34 * pulse).setAlpha(0.42 + Math.sin(time * 0.008) * 0.14);
  }

  const wRect = new Phaser.Geom.Rectangle(st.p2WillyX - 29, st.p2WillyY - 46, 58, 36);
  const hRect = new Phaser.Geom.Rectangle(hp.x - 19, hp.y - 19, 38, 38);

  if (Phaser.Geom.Intersects.RectangleToRectangle(wRect, hRect)) {
    const hx = hp.x;
    const hy = hp.y;
    destroyL6WillyHeartPickup(st);

    const prev = st.p2Hearts;
    st.p2Hearts = Math.min(3, st.p2Hearts + 1);
    updateL6WillyHud(scene, st);
    playL6Tone(523, 880, 0.24, 'triangle', 0.085);
    spawnL6Burst(scene, st, hx, hy, prev < 3 ? 0xff7b9c : 0xffe66d, 14, 55, 165);

    const label = trackL6Obj(st, makeSharpText(scene, st.p2WillyX, st.p2WillyY - 90, prev < 3 ? '+1 ♥' : 'VIE MAX !', {
      fontSize: '16px',
      fontStyle: 'bold',
      color: prev < 3 ? '#ff99b8' : '#ffe66d',
      stroke: '#16040e',
      strokeThickness: 3
    }).setOrigin(0.5).setScrollFactor(0).setDepth(30));
    scene.tweens.add({
      targets: label,
      y: st.p2WillyY - 128,
      alpha: 0,
      duration: 720,
      ease: 'Cubic.easeOut',
      onComplete: () => { try { label.destroy(); } catch (e) {} }
    });
    return;
  }

  if (hp.x < -80) {
    destroyL6WillyHeartPickup(st);
  }
}

function startLevel6WillyPhase(scene) {
  const st = scene && scene.levelState;
  if (!st || !isLevel6Active(scene)) return;

  clearL6TransitionBg(st);
  clearL6PhaseObjects(scene, st);

  const { w, h } = getL6ViewSize(scene);
  const waterY = Math.round(h * 0.72);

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
  st.p2JumpKeyHeld = false;
  st.p2JumpPadHeld = false;
  st.p2JumpHoldTime = 0;
  st.p2JumpPadLatch = false;
  st.p2IsLongJump = false;
  st.p2JumpCanUpgrade = false;
  st.p2WaterPhase = 0;
  st.p2WaterScroll = 0;
  st.p2WavesHidden = false;
  if (st.p2WaterGfx) {
    try { st.p2WaterGfx.destroy(); } catch (e) {}
    st.p2WaterGfx = null;
  }
  st.p2Hearts = 3;
  st.p2InvulnTimer = 0;
  st.p2ElapsedMs = 0;
  st.p2Speed = 460;
  st.p2SpawnTimer = 0.95;
  st.p2HeartSpawned = false;
  st.p2HeartPickup = null;
  st.p2SplashParticles = [];
  st.p2WakeTimer = 0;
  st.p2SpawnTimer = 1.65;
    st.p2WillyVx = 0;
  st.p2Move = { left: false, right: false };

  const onP2MoveKeyDown = (e) => {
    if (!st.p2Move || !e) return;
    if (e.target && /^(INPUT|TEXTAREA|SELECT)$/i.test(e.target.tagName)) return;
    const code = e.code || '';
    const k = (e.key || '').toLowerCase();
    // KeyA couvre Q en AZERTY et A en QWERTY
    if (code === 'ArrowLeft' || code === 'KeyA' || k === 'q') {
      if (code === 'ArrowLeft' && typeof e.preventDefault === 'function') e.preventDefault();
      st.p2Move.left = true;
    } else if (code === 'ArrowRight' || code === 'KeyD' || k === 'd') {
      if (code === 'ArrowRight' && typeof e.preventDefault === 'function') e.preventDefault();
      st.p2Move.right = true;
    }
  };
  const onP2MoveKeyUp = (e) => {
    if (!st.p2Move || !e) return;
    const code = e.code || '';
    const k = (e.key || '').toLowerCase();
    if (code === 'ArrowLeft' || code === 'KeyA' || k === 'q') {
      st.p2Move.left = false;
    } else if (code === 'ArrowRight' || code === 'KeyD' || k === 'd') {
      st.p2Move.right = false;
    }
  };
  const onP2MoveBlur = () => {
    if (!st.p2Move) return;
    st.p2Move.left = false;
    st.p2Move.right = false;
  };
  window.addEventListener('keydown', onP2MoveKeyDown);
  window.addEventListener('keyup', onP2MoveKeyUp);
  window.addEventListener('blur', onP2MoveBlur);

  st.p2LastPattern = null;
  st.p2Obstacles = [];
  st.p2Waves = [];
  st.p2Peaks = [];
  st.p2Failed = false;
  st.p2Drowning = false;
  st.p2FinalSpawned = false;
  st.p2AnimTime = 0;

  setL6ObjectiveBannerVisible(scene, false);
  syncLevel6HudHero(scene, 'TIMIO', 0);
  playL6Music(scene, 'willy');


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

    ensureL6InkSpitTextures(scene);
  st.p2SwimMeta = ensureL6StripFrames(scene, 'l6_willy_swim', 4);
  const cleanJumpMeta = ensureL6CleanJumpTexture(scene, 'l6_willy_jump', 4, 'l6_willy_jump_clean');
  st.p2JumpTexKey = (cleanJumpMeta && hasValidL6Frame(scene, 'l6_willy_jump_clean', '0'))
    ? 'l6_willy_jump_clean'
    : 'l6_willy_jump';
  st.p2JumpMeta = cleanJumpMeta || ensureL6StripFrames(scene, 'l6_willy_jump', 4, { perFrameBottomTrim: true });
  const cleanRockMeta = ensureL6CleanRockTexture(scene, 'l6_rock', 3, 'l6_rock_clean');
  st.p2RockTexKey = (cleanRockMeta && hasValidL6Frame(scene, 'l6_rock_clean', '0'))
    ? 'l6_rock_clean'
    : 'l6_rock';
  st.p2RockMeta = cleanRockMeta || ensureL6StripFrames(scene, 'l6_rock', 3, { perFrameTrim: true });

  const targetH = 104;
  st.p2SwimScale = st.p2SwimMeta && st.p2SwimMeta.baseH ? targetH / st.p2SwimMeta.baseH : 1;
  const jumpRefH = (st.p2JumpMeta && (st.p2JumpMeta.maxH || st.p2JumpMeta.baseH)) || 1;
    // 150 px au lieu de 120 px : compense la queue visible hors de l'eau pour garder Willy & Timio à la même taille qu'en nage
  st.p2JumpScale = st.p2JumpMeta ? 150 / jumpRefH : st.p2SwimScale;


    if (hasValidL6Texture(scene, 'l6_sea_bg')) {
    const bgA = trackL6Obj(st, scene.add.image(0, 0, 'l6_sea_bg')
      .setOrigin(0, 0)
      .setDisplaySize(w + 2, h)
      .setScrollFactor(0)
      .setDepth(-10));
    const bgB = trackL6Obj(st, scene.add.image(w, 0, 'l6_sea_bg')
      .setOrigin(0, 0)
      .setFlipX(true)
      .setDisplaySize(w + 2, h)
      .setScrollFactor(0)
      .setDepth(-10));
    st.p2ScrollBgs = [bgA, bgB];
  } else {
    st.p2ScrollBgs = null;
    drawL6ArcticFallback(scene, st, w, h, waterY);
  }

  for (let i = 0; i < 12; i++) {
    const crest = trackL6Obj(st, scene.add.ellipse(i * 80, waterY + 6, 92, 14, 0xa8e8ff, 0.45)
      .setScrollFactor(0)
      .setDepth(13));
    st.p2Waves.push(crest);
  }

  st.p2UseWillyStrips =
    hasValidL6Frame(scene, 'l6_willy_swim', '0') &&
    hasValidL6Frame(scene, 'l6_willy_jump', '0');

  if (st.p2UseWillyStrips) {
    const willy = trackL6Obj(st, scene.add.image(st.p2WillyX, st.p2WillyY, 'l6_willy_swim', '0')
      .setOrigin(0.5, 0.9)
      .setScrollFactor(0)
      .setDepth(12));
    willy.setScale(st.p2SwimScale);
    st.p2WillySprite = willy;
  } else {
    const willy = trackL6Obj(st, scene.add.image(st.p2WillyX, st.p2WillyY, 'l6_timio_orque_ph')
      .setOrigin(0.5, 0.9)
      .setScrollFactor(0)
      .setDepth(12));
    if (willy.height > 0) willy.setScale(88 / willy.height);
    st.p2WillySprite = willy;
  }

  // HUD barre de progression (les cœurs joueur sont gérés par le HUD principal en haut à gauche)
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

  
  // trackL6Obj(st, makeSharpText(scene, w / 2, h - 14, '× (court / long) · Sauter', {    fontSize: '11px',
  //  fontStyle: 'bold',
  // color: '#ffe66d',
  //  stroke: '#061224',
  //  strokeThickness: 3
 // }).setOrigin(0.5).setScrollFactor(0).setDepth(33));

  st.p2Hud = { barX, barW, barH, progFill, progIcon, pctText };
  updateL6WillyHud(scene, st);

    const isP2JumpKey = (e) =>
    e.code === 'KeyX' || e.code === 'Space' || e.key === ' ';

  const onP2KeyDown = (e) => {
    if (st.phase !== 'willy' || scene.isPaused || scene.dialogueActive) return;
    if (isP2JumpKey(e)) {
      e.preventDefault();
      if (!e.repeat && !st.p2JumpKeyHeld) {
        st.p2JumpKeyHeld = true;
        st.p2JumpHoldTime = 0;
        st.p2JumpBuffer = 0.14;
      }
    }
  };
  const onP2KeyUp = (e) => {
    if (isP2JumpKey(e)) {
      st.p2JumpKeyHeld = false;
    }
  };
  const onP2Blur = () => {
    st.p2JumpKeyHeld = false;
    st.p2JumpPadHeld = false;
    st.p2JumpHoldTime = 0;
    st.p2JumpPadLatch = false;
  };

window.addEventListener('keydown', onP2KeyDown);
window.addEventListener('keyup', onP2KeyUp);
window.addEventListener('blur', onP2Blur);
trackL6Cleanup(st, () => {
  window.removeEventListener('keydown', onP2KeyDown);
  window.removeEventListener('keyup', onP2KeyUp);
  window.removeEventListener('blur', onP2Blur);
  window.removeEventListener('keydown', onP2MoveKeyDown);
  window.removeEventListener('keyup', onP2MoveKeyUp);
  window.removeEventListener('blur', onP2MoveBlur);
  clearL6WillySplashes(st);
  destroyL6WillyHeartPickup(st);
});
}

function updateLevel6Willy(scene, st, time, dt) {
  if (st.p2Failed || st.p2Drowning) return;

  const { w } = getL6ViewSize(scene);
  st.p2ElapsedMs += dt * 1000;
  const progress = Phaser.Math.Clamp(st.p2ElapsedMs / LEVEL6_WILLY_DURATION_MS, 0, 1);
   
   // 0 -> 60 % : montée progressive ; 60 % -> 100 % : coup d'accélérateur "tapis volant"
  const baseCurve = 1 - Math.pow(1 - progress, 2.2);
  let speed = 460 + baseCurve * 340;
  let rushBoost = 0;

  if (progress > 0.60) {
    const rushT = Phaser.Math.Clamp((progress - 0.60) / 0.40, 0, 1);
    const rushEase = Math.pow(rushT, 1.35);
    rushBoost = rushEase * 380; // jusqu'à +380 px/s -> ~1180 px/s en fin de traversée
    speed += rushBoost;
  }

 st.p2Speed = speed;
 const speedNorm = Phaser.Math.Clamp((st.p2Speed - 460) / (1180 - 460), 0, 1);

   const pad = getL6ConnectedGamepad();
  const crossDown = !!(pad && pad.buttons[0] && pad.buttons[0].pressed);
  if (crossDown && !st.p2JumpPadLatch) {
    st.p2JumpPadHeld = true;
    st.p2JumpHoldTime = 0;
    st.p2JumpBuffer = 0.14;
  } else if (!crossDown && st.p2JumpPadLatch) {
    st.p2JumpPadHeld = false;
  }
  st.p2JumpPadLatch = crossDown;

  const jumpHeld = !!(st.p2JumpKeyHeld || st.p2JumpPadHeld);

  // Vitesse de défilement constante (aucune accélération pendant le saut)
   if (Array.isArray(st.p2ScrollBgs) && st.p2ScrollBgs.length === 2) {
    const bgSpd = st.p2Speed * (progress > 0.60 ? 0.56 : 0.4);
    const [bgA, bgB] = st.p2ScrollBgs;
    bgA.x -= bgSpd * dt;
    bgB.x -= bgSpd * dt;
    if (bgA.x <= -w) bgA.x = bgB.x + w;
    if (bgB.x <= -w) bgB.x = bgA.x + w;
  }

  if (Array.isArray(st.p2Peaks)) {
    st.p2Peaks.forEach((pk) => {
      pk.x -= st.p2Speed * 0.22 * dt;
      if (pk.x < -250) pk.x += 1040;
    });
  }
   // --- Nouvelle surface d'eau animée (remplace les anciens ronds de st.p2Waves) ---
  if (!st.p2WavesHidden && Array.isArray(st.p2Waves)) {
    st.p2Waves.forEach((wv) => {
      if (wv && typeof wv.setVisible === 'function') wv.setVisible(false);
    });
    st.p2WavesHidden = true;
  }

  if (!st.p2WaterGfx && scene && scene.add && typeof scene.add.graphics === 'function') {
    st.p2WaterGfx = scene.add.graphics();
    const ref = Array.isArray(st.p2Waves) && st.p2Waves[0] ? st.p2Waves[0] : null;
    if (ref) {
      if (typeof ref.depth === 'number') st.p2WaterGfx.setDepth(ref.depth);
      if (typeof ref.scrollFactorX === 'number' && typeof ref.scrollFactorY === 'number') {
        st.p2WaterGfx.setScrollFactor(ref.scrollFactorX, ref.scrollFactorY);
      }
      if (ref.parentContainer && typeof ref.parentContainer.add === 'function') {
        ref.parentContainer.add(st.p2WaterGfx);
      }
    }
  }

  st.p2WaterPhase = (st.p2WaterPhase || 0) + dt * (st.p2Speed * 0.018);
  st.p2WaterScroll = (st.p2WaterScroll || 0) + dt * st.p2Speed;

  if (st.p2WaterGfx) {
    const gfx = st.p2WaterGfx;
    const baseY = st.p2WaterY + 6;
    const ph = st.p2WaterPhase;
    const drift = st.p2WaterScroll;
    const step = 12;

    gfx.clear();

    // 1. Fin ruban de surface translucide
    gfx.fillStyle(0x16313e, 0.34);
    gfx.beginPath();
    gfx.moveTo(0, baseY + 18);
    for (let x = 0; x < w; x += step) {
      const y = baseY
        + Math.sin(x * 0.022 + ph) * 2.4
        + Math.sin(x * 0.056 + ph * 1.35) * 1.0;
      gfx.lineTo(x, y);
    }
    gfx.lineTo(
      w,
      baseY + Math.sin(w * 0.022 + ph) * 2.4 + Math.sin(w * 0.056 + ph * 1.35) * 1.0
    );
    gfx.lineTo(w, baseY + 18);
    gfx.closePath();
    gfx.fillPath();

    // 2. Seconde ondulation douce légèrement en retrait
    gfx.lineStyle(2, 0x3b6c80, 0.5);
    gfx.beginPath();
    for (let x = 0; x <= w; x += step) {
      const y = baseY + 4
        + Math.sin(x * 0.019 + ph * 0.78 + 1.4) * 2.1
        + Math.sin(x * 0.048 + ph * 1.15) * 0.9;
      if (x === 0) gfx.moveTo(x, y);
      else gfx.lineTo(x, y);
    }
    gfx.strokePath();

    // 3. Crête principale très fine
    gfx.lineStyle(1.5, 0x7cb8cc, 0.58);
    gfx.beginPath();
    for (let x = 0; x <= w; x += step) {
      const y = baseY
        + Math.sin(x * 0.022 + ph) * 2.4
        + Math.sin(x * 0.056 + ph * 1.35) * 1.0;
      if (x === 0) gfx.moveTo(x, y);
      else gfx.lineTo(x, y);
    }
    gfx.strokePath();

    // 4. Écume glacée discontinue uniquement sur le sommet des vagues
    gfx.lineStyle(2, 0xdaf2fa, 0.78);
    let drawingFoam = false;
    for (let x = 0; x <= w; x += 6) {
      const swell = Math.sin(x * 0.022 + ph);
      const y = baseY + swell * 2.4 + Math.sin(x * 0.056 + ph * 1.35) * 1.0;
      if (swell < -0.45) {
        if (!drawingFoam) {
          gfx.beginPath();
          gfx.moveTo(x, y - 0.5);
          drawingFoam = true;
        } else {
          gfx.lineTo(x, y - 0.5);
        }
      } else if (drawingFoam) {
        gfx.strokePath();
        drawingFoam = false;
      }
    }
    if (drawingFoam) gfx.strokePath();

    // 5. Fines ridules horizontales sous la surface (raccord pixel-art)
    for (let i = 0; i < 18; i++) {
      const span = w + 80;
      const speedMul = i % 2 === 0 ? 0.72 : 1.05;
      const rx = ((((i * 610.6 - drift * speedMul) % span) + span) % span) - 40;
      const rowY = baseY + 7 + (i % 4) * 5 + Math.sin(ph * 0.8 + i) * 1.1;
      const len = 10 + (i % 5) * 6;
      const isBright = i % 3 === 0;
      gfx.fillStyle(isBright ? 0xbce6f2 : 0x5c96aa, isBright ? 0.42 : 0.28);
      gfx.fillRect(Math.round(rx), Math.round(rowY), len, isBright ? 1.5 : 1);
    }

    // 6. Micro-gouttelettes d'embruns sur les crêtes
    for (let i = 0; i < 10; i++) {
      const span = w + 60;
      const sx = ((((i * 131.7 - drift * 0.92) % span) + span) % span) - 30;
      const crest = Math.sin(sx * 0.022 + ph);
      if (crest < -0.35) {
        const sy = baseY + crest * 2.4 - 3 - ((i * 7) % 4);
        gfx.fillStyle(0xe8f8ff, 0.55);
        gfx.fillRect(Math.round(sx), Math.round(sy), 2, 2);
      }
    }
  }

  // --- Sauts court (vif) vs long (2x en durée/longueur, +26% en hauteur) ---
  if (st.p2Grounded) st.p2CoyoteTimer = 0.1;
  else st.p2CoyoteTimer = Math.max(0, st.p2CoyoteTimer - dt);
  st.p2JumpBuffer = Math.max(0, st.p2JumpBuffer - dt);

  if (st.p2JumpBuffer > 0 && st.p2CoyoteTimer > 0) {
    // Saut court par défaut : vif (~75 px de haut, ~0.50 s)
    st.p2WillyVy = -600;
    st.p2Grounded = false;
    st.p2CoyoteTimer = 0;
    st.p2JumpBuffer = 0;
    st.p2JumpHoldTime = 0;
    st.p2IsLongJump = false;
    st.p2JumpCanUpgrade = jumpHeld;
    playL6Tone(250, 400, 0.11, 'sine', 0.06);
    spawnL6WaterSplash(scene, st, st.p2WillyX + 14, st.p2WaterY + 6, 1.45, 22, 0.2);
  }

  const groundY = st.p2WaterY + 12;
  if (!st.p2Grounded) {
    if (!jumpHeld) {
      st.p2JumpCanUpgrade = false;
    } else if (st.p2JumpCanUpgrade) {
      st.p2JumpHoldTime += dt;
      // Appui maintenu >= 0.13 s dès le décollage : verrouille le saut long complet
      if (!st.p2IsLongJump && st.p2WillyVy < 0 && st.p2JumpHoldTime >= 0.13) {
        st.p2IsLongJump = true;
        playL6Tone(300, 520, 0.12, 'sine', 0.045);
        spawnL6Burst(scene, st, st.p2WillyX + 6, st.p2WillyY - 4, 0xbfefff, 5, 30, 85);
      }
    }

    // Court : gravité 2400 -> ~75 px, ~0.50 s
    // Long  : montée douce (1120 -> ~95 px), plané au sommet (380), replongeon (1200) -> ~1.01 s
    let grav = 2400;
    if (st.p2IsLongJump) {
      if (st.p2WillyVy < 0) grav = 1120;
      else if (st.p2WillyVy < 150) grav = 380;
      else grav = 1200;
    }

    st.p2WillyVy += grav * dt;
    st.p2WillyY += st.p2WillyVy * dt;
    if (st.p2WillyY >= groundY) {
      st.p2WillyY = groundY;
      st.p2WillyVy = 0;
      st.p2Grounded = true;
      st.p2JumpHoldTime = 0;
      const wasLongJump = st.p2IsLongJump;
      st.p2IsLongJump = false;
      st.p2JumpCanUpgrade = false;
      spawnL6WaterSplash(scene, st, st.p2WillyX + 18, st.p2WaterY + 8, wasLongJump ? 1.9 : 1.55, wasLongJump ? 30 : 24, 0.16);

    }
  } else {
    st.p2WillyY = groundY + Math.sin(time * 0.009) * 3;
        st.p2WakeTimer = (st.p2WakeTimer || 0) - dt;
    if (st.p2WakeTimer <= 0) {
      st.p2WakeTimer = Phaser.Math.Clamp(0.068 - speedNorm * 0.026, 0.024, 0.068);
      spawnL6WaterSplash(scene, st, st.p2WillyX + 34, st.p2WaterY + 8, 0.72, 2, 0.32);
      spawnL6WaterSplash(scene, st, st.p2WillyX - 18, st.p2WaterY + 8, 0.62, 2, 0.28);
    }
  }


  if (st.p2WillySprite) {
    st.p2WillySprite.y = st.p2WillyY;

    if (st.p2UseWillyStrips) {
      if (st.p2Grounded) {
        if (st.p2WillySprite.texture.key !== 'l6_willy_swim') {
          st.p2WillySprite.setTexture('l6_willy_swim', '0');
          st.p2WillySprite.setScale(st.p2SwimScale);
        }
            const moveAnimBoost = st.p2WillyVx > 40 ? 1.25 : (st.p2WillyVx < -40 ? 0.85 : 1);
            const swimFps = (7 + speedNorm * 5) * moveAnimBoost;
          st.p2AnimTime += dt * swimFps;
        const fIdx = String(Math.floor(st.p2AnimTime) % 4);
        if (hasValidL6Frame(scene, 'l6_willy_swim', fIdx)) {
          st.p2WillySprite.setFrame(fIdx);
        }
        st.p2WillySprite.angle = Math.sin(time * 0.008) * 2;
      } else {
           const jTex = st.p2JumpTexKey || 'l6_willy_jump';
     if (st.p2WillySprite.texture.key !== jTex) {
       st.p2WillySprite.setTexture(jTex, '1');
       st.p2WillySprite.setScale(st.p2JumpScale);
     }
     const jFrame = st.p2WillyVy < -240 ? '1' : (st.p2WillyVy < 160 ? '2' : '3');
     if (hasValidL6Frame(scene, jTex, jFrame)) {
       st.p2WillySprite.setFrame(jFrame);
     }
     st.p2WillySprite.angle = 0;

      }
    } else {
      st.p2WillySprite.angle = st.p2Grounded
        ? Math.sin(time * 0.008) * 3
        : Phaser.Math.Clamp(st.p2WillyVy * 0.045, -24, 24);
    }

    if (st.p2InvulnTimer > 0) {
      st.p2InvulnTimer = Math.max(0, st.p2InvulnTimer - dt);
      st.p2WillySprite.setAlpha(Math.floor(st.p2InvulnTimer * 18) % 2 === 0 ? 0.35 : 1);
    } else if (st.p2WillySprite.alpha !== 1) {
      st.p2WillySprite.setAlpha(1);
    }
  }

    if (progress < 0.96) {
    st.p2SpawnTimer -= dt;
    if (st.p2SpawnTimer <= 0) {
      const info = spawnL6WillyObstacle(scene, st);
      const jumpTailMargin = info.needsLongJump
      ? (progress > 0.60 ? 0.52 : 0.66)
      : (progress > 0.60 ? 0.28 : 0.36);
      const minRec = Phaser.Math.Linear(0.75, 0.32, progress);
      const maxRec = Phaser.Math.Linear(1.55, 0.85, progress);
      const extraPause = Math.random() < 0.22 ? Phaser.Math.FloatBetween(0.25, 0.55) : 0;
      const baseGap = (info.groupSpan / Math.max(180, st.p2Speed)) + jumpTailMargin;
      st.p2SpawnTimer = baseGap + Phaser.Math.FloatBetween(minRec, maxRec) + extraPause;
    }
  } else if (!st.p2FinalSpawned) {
    st.p2SpawnTimer -= dt;
    if (st.p2SpawnTimer <= 0.35 || progress >= 0.985) {
      st.p2FinalSpawned = true;
      const big = createL6RockObject(scene, st, w + 130, 1, 210);
      big.obj.setTint(0xcff6ff).setDepth(12);
      big.isFinal = true;
      st.p2Obstacles.push(big);
    }
  }

  // Déplacement horizontal gauche / droite avec inertie fluide sur l'eau
  if (!st.p2Failed && !st.p2Drowning && st.p2Move) {
        const kbDir = (st.p2Move.right ? 1 : 0) - (st.p2Move.left ? 1 : 0);
    let gpDir = 0;
    if (typeof navigator !== 'undefined' && typeof navigator.getGamepads === 'function') {
      try {
        const pads = navigator.getGamepads() || [];
        const deadzone = 0.25;
        for (let i = 0; i < pads.length; i++) {
          const gp = pads[i];
          if (!gp || !gp.connected) continue;
          const dLeft = !!(gp.buttons && gp.buttons[14] && (gp.buttons[14].pressed || gp.buttons[14].value > 0.5));
          const dRight = !!(gp.buttons && gp.buttons[15] && (gp.buttons[15].pressed || gp.buttons[15].value > 0.5));
          if (dLeft && !dRight) {
            gpDir = -1;
            break;
          }
          if (dRight && !dLeft) {
            gpDir = 1;
            break;
          }
          const ax = gp.axes && gp.axes.length > 0 ? gp.axes[0] : 0;
          if (Math.abs(ax) > deadzone) {
            const norm = Math.min(1, (Math.abs(ax) - deadzone) / (1 - deadzone));
            const signed = ax < 0 ? -norm : norm;
            if (Math.abs(signed) > Math.abs(gpDir)) gpDir = signed;
          }
        }
      } catch (e) {}
    }

    const dir = kbDir !== 0 ? kbDir : gpDir;
    const maxVxRight = 290;
    const maxVxLeft = 300;
    const targetVx = dir > 0 ? maxVxRight * dir : (dir < 0 ? maxVxLeft * dir : 0);
    const accel = dir !== 0 ? 1650 : 1400;

    st.p2WillyVx = st.p2WillyVx || 0;
    if (st.p2WillyVx < targetVx) {
      st.p2WillyVx = Math.min(targetVx, st.p2WillyVx + accel * dt);
    } else if (st.p2WillyVx > targetVx) {
      st.p2WillyVx = Math.max(targetVx, st.p2WillyVx - accel * dt);
    }

    const minX = 76;
    const maxX = Math.max(minX + 80, Math.min(w - 140, Math.round(w * 0.72)));
    st.p2WillyX = Phaser.Math.Clamp(st.p2WillyX + st.p2WillyVx * dt, minX, maxX);

    if ((st.p2WillyX <= minX && st.p2WillyVx < 0) || (st.p2WillyX >= maxX && st.p2WillyVx > 0)) {
      st.p2WillyVx = 0;
    }

    if (st.p2WillySprite && st.p2WillySprite.active) {
      st.p2WillySprite.x = st.p2WillyX;
    }
  }

  
    if (!st.p2HeartSpawned && progress >= 0.53 && !st.p2FinalSpawned) {
    st.p2HeartSpawned = true;
    spawnL6WillyHeartPickup(scene, st);
    st.p2SpawnTimer = Math.max(st.p2SpawnTimer, 0.85);
  }
  updateL6WillyHeartPickup(scene, st, time, dt);
  updateL6WillySplashes(st, dt);


  const wRect = new Phaser.Geom.Rectangle(st.p2WillyX - 29, st.p2WillyY - 46, 58, 36);
  for (let i = st.p2Obstacles.length - 1; i >= 0; i--) {
  const ob = st.p2Obstacles[i];
  ob.x -= st.p2Speed * dt;
    if (ob.obj) ob.obj.x = ob.x;

    if (ob.isFinal) {
      if (ob.x <= st.p2WillyX + 78) {
        updateL6WillyHud(scene, st);
        startLevel6WillyDrowning(scene, st);
        return;
      }
      continue;
    }

      const rRect = new Phaser.Geom.Rectangle(
      ob.x - ob.w * 0.30,
      st.p2WaterY + 18 - ob.h + 15,
      ob.w * 0.60,
      Math.max(16, ob.h - 20)
    );

    if (st.p2InvulnTimer <= 0 && Phaser.Geom.Intersects.RectangleToRectangle(wRect, rRect)) {
      st.p2Hearts = Math.max(0, st.p2Hearts - 1);
      st.p2InvulnTimer = 1.35;
      playL6Tone(140, 58, 0.25, 'sawtooth', 0.11);
      if (scene.cameras && scene.cameras.main) scene.cameras.main.shake(220, 0.013);
      spawnL6WaterSplash(scene, st, ob.x, st.p2WaterY + 6, 1.6, 22, 0.1);
      updateL6WillyHud(scene, st);

      if (st.p2Hearts <= 0) {
        st.p2Failed = true;
        showL6RetryOverlay(
          scene,
          st,
          'WILLY A HEURTÉ UN ICEBERG…',
          "Saute au bon moment pour éviter les rochers !",
          '↻ RECOMMENCER',
          () => startLevel6WillyPhase(scene)
        );
        return;
      }
    }

    if (ob.x < -140) {
      try { if (ob.obj) ob.obj.destroy(); } catch (e) {}
      st.p2Obstacles.splice(i, 1);
    }
  }

  updateL6WillyHud(scene, st);
}

// =========================================================
// PHASE 4 — MINI-JEU RCP (GALATHÉA RÉANIME TIMIO)
// =========================================================
function getL6RcpTier(progress) {
  if (progress < 33) {
    return { zoneHalf: 0.14, goldHalf: 0.048, speed: 1.02 }; // 28 % de la barre (début confortable)
  }
  if (progress < 66) {
    return { zoneHalf: 0.13, goldHalf: 0.044, speed: 1.24 }; // 26 % (-2 % seulement)
  }
  if (progress < 88) {
    return { zoneHalf: 0.12, goldHalf: 0.040, speed: 1.48 }; // 24 % (aiguille rapide, zone large)
  }
  return { zoneHalf: 0.09, goldHalf: 0.032, speed: 1.68 };   // 18 % uniquement sur les ~5 derniers coups
}


function applyL6RcpDifficulty(st, checkMilestone = false) {
  const p = st.p3Progress || 0;
  const tier = getL6RcpTier(p);
  st.p3ZoneHalf = tier.zoneHalf;
  st.p3GoldHalf = tier.goldHalf;
  st.p3Speed = tier.speed;

  if (checkMilestone) {
    if (st.p3ZoneStage === 0 && p >= 33) {
      st.p3ZoneStage = 1;
      st.p3ZoneTarget = 0.50 + st.p3FirstSide * 0.24; // un côté (0.26 ou 0.74)
    } else if (st.p3ZoneStage === 1 && p >= 66) {
      st.p3ZoneStage = 2;
      st.p3ZoneTarget = 0.50 - st.p3FirstSide * 0.24; // l'autre côté (0.74 ou 0.26)
    } else if (st.p3ZoneStage === 2 && p >= 85) {
      st.p3ZoneStage = 3;
      st.p3ZoneTarget = 0.50; // retour au centre pour la fin
    }
  }
  syncL6RcpZoneVisuals(st);
}


function syncL6RcpZoneVisuals(st) {
  if (!st || !st.p3BarW) return;
  const x = st.p3BarX - st.p3BarW / 2 + st.p3BarW * st.p3ZoneCenter;
  if (st.p3ZoneRect) {
    st.p3ZoneRect.setSize(st.p3BarW * st.p3ZoneHalf * 2, 22);
    st.p3ZoneRect.x = x;
  }
  if (st.p3GoldRect) {
    st.p3GoldRect.setSize(st.p3BarW * st.p3GoldHalf * 2, 22);
    st.p3GoldRect.x = x;
  }
}

function drawL6RcpFallback(scene, st, w, h) {
  const bg = trackL6Obj(st, scene.add.graphics().setScrollFactor(0).setDepth(-8));
  bg.fillGradientStyle(0x0b0e1e, 0x0b0e1e, 0x1d1a2e, 0x120e1e, 1);
  bg.fillRect(0, 0, w, h);

  bg.fillStyle(0x2d1d16, 1);
  bg.fillRect(0, h * 0.56, w, h * 0.44);

  bg.fillStyle(0xffcb66, 0.12);
  bg.fillCircle(w / 2, h * 0.46, 200);
  addL6DebugImageNote(scene, st.phaseObjects, 'gros_plan_bateau.jpeg + massage_cardiaque.png', w - 12, 12);
}

function showL6RcpFeedback(scene, st, label, color) {
  const { w } = getL6ViewSize(scene);
  const txt = trackL6Obj(st, makeSharpText(scene, w / 2, 190, label, {
    fontSize: '20px',
    fontStyle: 'bold',
    color,
    stroke: '#07050f',
    strokeThickness: 4
  }).setOrigin(0.5).setScrollFactor(0).setDepth(38));
  scene.tweens.add({
    targets: txt,
    y: 145,
    alpha: 0,
    duration: 560,
    ease: 'Cubic.easeOut',
    onComplete: () => {
      try { txt.destroy(); } catch (e) {}
    }
  });
}

function setL6RcpCloseVisible(scene, st, visible) {
  if (!st || !st.p3CloseContainer) return;
  scene.tweens.killTweensOf(st.p3CloseContainer);
  scene.tweens.add({
    targets: st.p3CloseContainer,
    alpha: visible ? 0.96 : 0,
    duration: 180,
    ease: 'Sine.easeInOut'
  });
}

function triggerL6RcpPressAnim(scene, st) {
  st.p3PressAlt = (st.p3PressAlt + 1) % 2;
  const downFrame = st.p3PressAlt === 0 ? '1' : '3';
  const upFrame = st.p3PressAlt === 0 ? '0' : '2';

  if (st.p3MainSprite && hasValidL6Frame(scene, 'l6_rcp_strip', downFrame)) {
    st.p3MainSprite.setFrame(downFrame);
    scene.tweens.killTweensOf(st.p3MainSprite);
    st.p3MainSprite.y = st.p3MainBaseY;
    scene.tweens.add({
      targets: st.p3MainSprite,
      y: st.p3MainBaseY + 3,
      duration: 85,
      yoyo: true
    });
  }

  if (st.p3CloseSprite && hasValidL6Frame(scene, 'l6_rcp_close', downFrame)) {
    st.p3CloseSprite.setFrame(downFrame);
  }
  if (st.p3CloseContainer && !st.p3Won) {
    st.p3CloseContainer.setScale(1);
    scene.tweens.add({
      targets: st.p3CloseContainer,
      scale: 1.07,
      duration: 80,
      yoyo: true
    });
  }

  if (st.p3ReleaseTimer && typeof st.p3ReleaseTimer.remove === 'function') {
    try { st.p3ReleaseTimer.remove(false); } catch (e) {}
  }
  st.p3ReleaseTimer = trackL6Timer(st, scene.time.delayedCall(190, () => {
    if (!isLevel6Active(scene) || st.phase !== 'rcp') return;
    if (st.p3MainSprite && st.p3MainSprite.active && hasValidL6Frame(scene, 'l6_rcp_strip', upFrame)) {
      st.p3MainSprite.setFrame(upFrame);
    }
    if (st.p3CloseSprite && st.p3CloseSprite.active && hasValidL6Frame(scene, 'l6_rcp_close', upFrame)) {
      st.p3CloseSprite.setFrame(upFrame);
    }
  }));
}

function triggerL6RcpAction(scene) {
  const st = scene && scene.levelState;
  if (!st || st.phase !== 'rcp' || st.p3Failed || st.p3Won || scene.isPaused || scene.dialogueActive) return;

  const now = performance.now();
  if (now - st.p3OpenedAt < 320 || now - (st.p3LastTapMs || 0) < 280) return;
  st.p3LastTapMs = now;

  const { w } = getL6ViewSize(scene);
  const dist = Math.abs(st.p3NeedlePos - st.p3ZoneCenter);
  const burstY = st.p3MainBaseY - 78;

  triggerL6RcpPressAnim(scene, st);

  if (dist <= st.p3ZoneHalf) {
    const perfect = dist <= st.p3GoldHalf;
    st.p3EcgPulseAt = now;
    st.p3EcgPulsePower = perfect ? 19 : 14;

    st.p3Progress = Math.min(100, st.p3Progress + (perfect ? 2.8 : 2.0));
    st.p3Vitals = Math.min(100, st.p3Vitals + (perfect ? 2.2 : 1.3));

    if (perfect) {
      playL6Tone(160, 82, 0.12, 'triangle', 0.09);
      playL6Tone(660, 880, 0.12, 'sine', 0.06);
      showL6RcpFeedback(scene, st, 'PARFAIT !', '#ffe66d');
      spawnL6Burst(scene, st, w / 2, burstY, 0xffe066, 14, 70, 210);
    } else {
      playL6Tone(145, 75, 0.11, 'triangle', 0.08);
      showL6RcpFeedback(scene, st, 'BIEN !', '#7dffb3');
      spawnL6Burst(scene, st, w / 2, burstY, 0x2ecc71, 9, 50, 150);
    }

    if (st.p3ProgFill) {
      st.p3ProgFill.setSize(st.p3SubW * Phaser.Math.Clamp(st.p3Progress / 100, 0, 1), 10);
    }

      if (st.p3Progress >= 100) {
      st.p3Won = true;
      if (typeof scene.setHeartsEmptyBlink === 'function') scene.setHeartsEmptyBlink(false);
      syncLevel6HudLives(scene, 3); // remplace 3 par 1 si tu préfères qu'il ne retrouve qu'un seul cœur au réveil
      setL6RcpCloseVisible(scene, st, false);
      playL6Tone(880, 880, 0.18, 'sine', 0.09);

      trackL6Timer(st, scene.time.delayedCall(260, () => playL6Tone(1046, 1046, 0.22, 'sine', 0.08)));

      const flash = trackL6Obj(st, scene.add.rectangle(w / 2, 240, w, 480, 0xffffff, 0.55)
        .setScrollFactor(0).setDepth(42));
      scene.tweens.add({ targets: flash, alpha: 0, duration: 550 });

        const winBanner = trackL6Obj(st, makeSharpText(scene, w / 2, 190, 'TIMIO REPREND SON SOUFFLE !', {
        fontSize: '22px',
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
        if (winBanner && winBanner.active) winBanner.setVisible(false);
        if (st.p3TitleText && st.p3TitleText.active) st.p3TitleText.setVisible(false);
        if (st.p3EcgFrame && st.p3EcgFrame.active) st.p3EcgFrame.setVisible(false);
        if (st.p3EcgGfx && st.p3EcgGfx.active) st.p3EcgGfx.setVisible(false);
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
    } else {
      applyL6RcpDifficulty(st, true);
    }
  } else {
    st.p3Progress = Math.max(0, st.p3Progress - 2.5);
    st.p3EcgPulseAt = now;
    st.p3EcgPulsePower = 6; // mets 0 si tu veux aucune réaction sur un raté
    st.p3Vitals = Math.max(0, st.p3Vitals - 7.5);
    applyL6RcpDifficulty(st, false);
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

  const elapsed = st.p3EcgPulseAt ? (performance.now() - st.p3EcgPulseAt) : 9999;
  const pulseRatio = elapsed >= 0 && elapsed < 650 ? (1 - elapsed / 650) : 0;
  const boost = pulseRatio * (st.p3EcgPulsePower || 0);

  const baseAmp = st.p3Won ? 20 : (st.p3Progress > 50 ? 15 : (st.p3Progress > 15 ? 7 : 2));
  const amp = Math.min(21, baseAmp + boost);
  const phase = (time * 0.0024) % 1;

  g.lineStyle(2.5 + pulseRatio * 1.0, color, 0.95);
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
  st.p3Progress = 0;
  st.p3Vitals = 100;
  st.p3NeedlePos = 0.05;
  st.p3NeedleDir = 1;
  st.p3ZoneCenter = 0.50;
  st.p3ZoneTarget = 0.50;
  st.p3ZoneStage = 0;
  st.p3FirstSide = Math.random() < 0.5 ? -1 : 1; // gauche puis droite, ou l'inverse
  st.p3Failed = false;
  st.p3Won = false;
  st.p3OpenedAt = performance.now();
  st.p3LastTapMs = 0;
  st.p3PressAlt = 0;
  st.p3ReleaseTimer = null;
  st.p3MainSprite = null;
  st.p3CloseSprite = null;
  st.p3CloseContainer = null;

  setL6ObjectiveBannerVisible(scene, false);
  syncLevel6HudHero(scene, 'TIMIO', 0);
  syncLevel6HudLives(scene, 0);
  if (typeof scene.setHeartsEmptyBlink === 'function') scene.setHeartsEmptyBlink(true);
  if (typeof scene.setControlsHintVisible === 'function') scene.setControlsHintVisible(false);
  playL6Music(scene, 'rcp');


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

  if (hasValidL6Texture(scene, 'l6_deck_close')) {
    trackL6Obj(st, scene.add.image(w / 2, h / 2, 'l6_deck_close')
      .setDisplaySize(w, h)
      .setScrollFactor(0)
      .setDepth(-8));
  } else {
    drawL6RcpFallback(scene, st, w, h);
  }

  trackL6Obj(st, scene.add.rectangle(w / 2, h / 2, w, h, 0x05040c, 0.22)
    .setScrollFactor(0)
    .setDepth(2));

  // Timio & Galathéa posés directement sur le pont (+36 px vers le bas)
  const rcpMeta = ensureL6StripFrames(scene, 'l6_rcp_strip', 4);
  st.p3MainBaseY = 410;

  if (hasValidL6Frame(scene, 'l6_rcp_strip', '0')) {
    const spr = trackL6Obj(st, scene.add.image(w / 2, st.p3MainBaseY, 'l6_rcp_strip', '0')
      .setOrigin(0.5, 1)
      .setScrollFactor(0)
      .setDepth(10));
    const refH = (rcpMeta && rcpMeta.baseH) || spr.height || 1;
    spr.setScale(192 / refH);
    st.p3MainSprite = spr;
  }

  const closeMeta = ensureL6StripFrames(scene, 'l6_rcp_close', 4, { perFrameTrim: true });
  if (hasValidL6Frame(scene, 'l6_rcp_close', '0')) {
    const boxSize = 138;
    const cImg = scene.add.image(0, 0, 'l6_rcp_close', '0').setOrigin(0.5, 0.5).setFlipX(true);
    const fw = (closeMeta && closeMeta.baseW) || cImg.width || 1;
    const fh = (closeMeta && closeMeta.baseH) || cImg.height || 1;
    const cScale = Math.min(boxSize / fw, boxSize / fh);
    const imgW = Math.round(fw * cScale);
    const imgH = Math.round(fh * cScale);
    cImg.setDisplaySize(imgW, imgH);

    const cCont = trackL6Obj(st, scene.add.container(w - 94, 224)
      .setScrollFactor(0)
      .setDepth(24)
      .setAlpha(0));
    const cFrame = scene.add.rectangle(0, 0, imgW + 2, imgH + 2, 0x07101c, 0.92)
      .setStrokeStyle(3, 0x7ef2ff, 0.9);
    const cTag = makeSharpText(scene, 0, -(imgH / 2) - 12, 'COMPRESSIONS', {
      fontSize: '10px',
      fontStyle: 'bold',
      color: '#a8f4ff',
      stroke: '#060a14',
      strokeThickness: 3
    }).setOrigin(0.5);

    cCont.add([cFrame, cImg, cTag]);
    st.p3CloseSprite = cImg;
    st.p3CloseContainer = cCont;
  }


   st.p3TitleText = trackL6Obj(st, makeSharpText(scene, w / 2, 26, 'RÉANIMATION DE TIMIO', {
    fontSize: '18px',
    fontStyle: 'bold',
    color: '#ffe6ea',
    stroke: '#06050c',
    strokeThickness: 4
  }).setOrigin(0.5).setScrollFactor(0).setDepth(32));

  st.p3EcgW = 260;
  st.p3EcgH = 46;
  st.p3EcgX = w / 2 - st.p3EcgW / 2;
  st.p3EcgY = 44;
  st.p3EcgFrame = trackL6Obj(st, scene.add.rectangle(w / 2, st.p3EcgY + st.p3EcgH / 2, st.p3EcgW + 10, st.p3EcgH + 6, 0x071219, 0.88)
    .setStrokeStyle(1.8, 0x4ee6ff, 0.7)
    .setScrollFactor(0)
    .setDepth(31));
  st.p3EcgGfx = trackL6Obj(st, scene.add.graphics().setScrollFactor(0).setDepth(32));


  // Panneau compact (356 → 446) : sans texte d'étape ni consigne, au-dessus du bandeau manette
  const dockH = 70;
  const dockCenterY = 439;
  trackL6Obj(st, scene.add.rectangle(w / 2, dockCenterY, Math.min(w - 24, 560), dockH, 0x06040e, 0.82)
    .setStrokeStyle(1.8, 0x9b86d6, 0.65)
    .setScrollFactor(0)
    .setDepth(26));

  const barW = 460;
  const barX = w / 2;
  const barY = 422;
  st.p3BarW = barW;
  st.p3BarX = barX;

  trackL6Obj(st, scene.add.rectangle(barX, barY, barW + 8, 28, 0x0c0a18, 0.95)
    .setStrokeStyle(2, 0xd8cbff, 0.9)
    .setScrollFactor(0)
    .setDepth(32));
  st.p3ZoneRect = trackL6Obj(st, scene.add.rectangle(barX, barY, 120, 22, 0x2ecc71, 0.74)
    .setScrollFactor(0)
    .setDepth(33));
  st.p3GoldRect = trackL6Obj(st, scene.add.rectangle(barX, barY, 40, 22, 0xffe066, 0.94)
    .setScrollFactor(0)
    .setDepth(34));
  st.p3Needle = trackL6Obj(st, scene.add.rectangle(barX - barW / 2, barY, 8, 30, 0xffffff, 1)
    .setStrokeStyle(1.5, 0x0a0714, 1)
    .setScrollFactor(0)
    .setDepth(35));

  const subW = 210;
  const subY = 460;
  trackL6Obj(st, makeSharpText(scene, w / 2 - 125, 445, 'POULS DE TIMIO', {
    fontSize: '10px',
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

  trackL6Obj(st, makeSharpText(scene, w / 2 + 125, 445, 'TEMPS RESTANT', {
    fontSize: '10px',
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


   if (Math.abs(st.p3ZoneTarget - st.p3ZoneCenter) > 0.0005) {
    const k = 1 - Math.exp(-6 * dt);
    st.p3ZoneCenter = Phaser.Math.Linear(st.p3ZoneCenter, st.p3ZoneTarget, k);
  } else {
    st.p3ZoneCenter = st.p3ZoneTarget;
  }

  applyL6RcpDifficulty(st, false);
  setL6RcpCloseVisible(scene, st, true);

  const onP3KeyDown = (e) => {
    if (st.phase !== 'rcp' || e.repeat) return;
    if (e.code === 'Space' || e.code === 'Enter' || e.code === 'KeyE' || e.code === 'KeyX') {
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
    if (typeof scene.setHeartsEmptyBlink === 'function') scene.setHeartsEmptyBlink(false);
    if (typeof scene.setControlsHintVisible === 'function') scene.setControlsHintVisible(true);
  });
}


function updateLevel6Rcp(scene, st, time, dt) {
  drawL6Ecg(st, time);
  if (st.p3Failed || st.p3Won) return;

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

  if (st.p3Progress > 0) {
    st.p3Progress = Math.max(0, st.p3Progress - 0.35 * dt);
  }
    st.p3Vitals = Math.max(0, st.p3Vitals - 2.25 * dt);

  if (Math.abs(st.p3ZoneTarget - st.p3ZoneCenter) > 0.0005) {
    const k = 1 - Math.exp(-6 * dt);
    st.p3ZoneCenter = Phaser.Math.Linear(st.p3ZoneCenter, st.p3ZoneTarget, k);
  } else {
    st.p3ZoneCenter = st.p3ZoneTarget;
  }

  applyL6RcpDifficulty(st, false);

  if (st.p3ProgFill) {
    st.p3ProgFill.setSize(st.p3SubW * Phaser.Math.Clamp(st.p3Progress / 100, 0, 1), 10);
  }
  if (st.p3VitalFill) {
    st.p3VitalFill.setSize(st.p3SubW * Phaser.Math.Clamp(st.p3Vitals / 100, 0, 1), 10);
    st.p3VitalFill.setFillStyle(st.p3Vitals < 25 ? 0xff2a4b : 0xff5c7c, 1);
  }

  if (st.p3Vitals <= 0) {
    st.p3Failed = true;
    showL6RetryOverlay(
      scene,
      st,
      "TU N'AS PAS RÉANIMÉ\nTIMIO…",
      'Reprends le rythme des compressions pour faire repartir son cœur !',
      '↺ RÉESSAYER',
      () => startLevel6RcpPhase(scene)
    );
  }
}


// =========================================================
// NETTOYAGE & RACCOURCIS DEBUG (1, 2, 3, 4)
// =========================================================
function cleanupLevel6Scene(scene, isShutdown = false) {
  stopL6Music(scene);
  if (typeof window !== 'undefined' && scene && window.__l6ActiveLevelState === scene.levelState) {
    window.__l6ActiveLevelState = null;
  }
  if (typeof sfx !== 'undefined' && typeof sfx.stopBGM === 'function') {
    sfx.stopBGM();
  }

  const st = scene && scene.levelState;
  if (st && st.isLevel6) {
    if (typeof st.unifiedInputCleanup === 'function') {
      try { st.unifiedInputCleanup(); } catch (e) {}
      st.unifiedInputCleanup = null;
    }
    if (typeof st.slideWaitCleanup === 'function') {
      try { st.slideWaitCleanup(); } catch (e) {}
      st.slideWaitCleanup = null;
    }
    clearL6WillySplashes(st);
    destroyL6WillyHeartPickup(st);
    clearL6PhaseObjects(scene, st);
    clearL6TransitionBg(st);
    if (!isShutdown) {
      setL6ObjectiveBannerVisible(scene, true);
      if (scene && scene.player && scene.player.active) {
        scene.player.setVisible(true);
        scene.player.setAlpha(1);
        if (scene.player.body) scene.player.body.enable = true;
      }
      if (st._origHudTitle !== undefined || st._origInitialPortrait !== undefined) {
        try {
          syncLevel6HudHero(
            scene,
            st._origHudTitle !== undefined ? st._origHudTitle : 'CÉLÈS',
            st._origInitialPortrait !== undefined ? st._origInitialPortrait : 2
          );
        } catch (e) {}
      }
    }
    if (st.p2WaterGfx) {
      try { st.p2WaterGfx.destroy(); } catch (e) {}
      st.p2WaterGfx = null;
    }
    st.introSlidesActive = false;
    st.tritonSlideActive = false;
    st._introStarted = false;
    st.heroChosen = false;
    st._levelFinished = false;
    st.isLevel6 = false;
  }

  if (!isShutdown) {
    setL6FloorColliderY(scene, (scene && scene.floorY) || 424);
  }
  if (scene && scene.physics && scene.physics.world && scene.physics.world.gravity) {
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

  if (targetPhase === 'siren') startLevel6SirenPhase(scene, false);
  else if (targetPhase === 'kraken') startLevel6KrakenPhase(scene, false);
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
  menuLabel: 'Niveau 6 : Voyage vers le Royaume des Glaces',
  hudTitle: 'CÉLÈS',
  initialHero: 'celes',
  initialPortrait: 2, // Inversé avec Galathéa (1 -> 2)
  initialObjective: '',
  maxLives: 3,
  worldWidth: 800,
  worldHeight: 480,
  floorY: 424,
  noDefaultBg: true,
  victoryBgKey: 'l6_ice_bg',
  noCameraFollow: true,
  cameraZoom: 1,
  spawn: { x: 140, y: 424 },

  // Page d'intro « NIVEAU 6 / Voyage vers le royaume des glaces » retirée
  intro: null,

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
    setupLevel6UnifiedInput(scene, st);

    if (scene.checkpoint) {
      scene.checkpoint.x = 140;
      scene.checkpoint.y = floorY - 40;
    }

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
        Digit1: 'siren',  Numpad1: 'siren',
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
      cleanupLevel6Scene(scene, true);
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
      startLevel6SirenPhase(scene, true);
    });
  },

  onAction(scene) {
    if (!isLevel6Active(scene) || !scene || scene.dialogueActive || scene.isPaused) return;
    const st = scene.levelState;
    if (!st || !st.isLevel6 || st.introSlidesActive || st.tritonSlideActive) return;

    if (st.phase === 'siren') {
      triggerL6SirenPull(scene);
    } else if (st.phase === 'kraken') {
      const pad = getL6ConnectedGamepad();
      // Mapping standard DualSense : buttons[2] = Carré □, buttons[1] = Rond ○
      const squareDown = !!(pad && pad.buttons[2] && pad.buttons[2].pressed);
      const circleDown = !!(pad && pad.buttons[1] && pad.buttons[1].pressed);
      if (squareDown && !circleDown) {
        fireCelesDaggerAttack(scene);
      } else {
        // Rond ○ (et clic/clavier) : attaque de glace uniquement
        fireCelesKrakenBolt(scene, false);
      }
      } else if (st.phase === 'willy') {
    return;
  } else if (st.phase === 'rcp') {
      triggerL6RcpAction(scene);
    }

  },

  onUltimate(scene) {
    if (!isLevel6Active(scene) || !scene || scene.dialogueActive || scene.isPaused) return;
    const st = scene.levelState;
    if (!st || !st.isLevel6 || st.introSlidesActive || st.tritonSlideActive) return;

    if (st.phase === 'siren') triggerL6SirenPull(scene);
    else if (st.phase === 'kraken') return; // Ultime (Triangle) verrouillé pour l'instant
     else if (st.phase === 'willy') return;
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
        startLevel6SirenPhase(scene, true);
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

    if (st.phase === 'siren') {
      updateLevel6Siren(scene, st, time, dt);
    } else if (st.phase === 'kraken') {
      HeroCombat.update(scene, time);
      updateLevel6Kraken(scene, st, time, dt);
    } else if (st.phase === 'willy') {
      updateLevel6Willy(scene, st, time, dt);
    } else if (st.phase === 'rcp') {
      updateLevel6Rcp(scene, st, time, dt);
    }
  },

  onMusicChange(scene, muted, volume) {
    if (typeof window !== 'undefined' && typeof window.setL6MusicState === 'function') {
      window.setL6MusicState(muted, volume);
    }
  },

  onRespawn(scene) {
    if (!isLevel6Active(scene) || !scene || !scene.levelState) return;
    const st = scene.levelState;

    // Nettoie l'état transitoire / dialogue / game over avant de relancer la phase
    scene.isGameOver = false;
    scene.isLeavingScene = false;
    scene.dialogueActive = false;
    if (scene.dialogueBox && typeof scene.dialogueBox.setVisible === 'function') {
      scene.dialogueBox.setVisible(false);
    }
    if (typeof scene.resetJoystick === 'function') scene.resetJoystick();
    if (typeof scene.resetJustPressed === 'function') scene.resetJustPressed();

    finishLevel6IntroSlides(scene);
    st._introStarted = true;

    const phase = st.phase || 'siren';

    if (phase === 'intro_slides' || phase === 'start') {
      playLevel6IntroSlides(scene, () => {
        startLevel6SirenPhase(scene, true);
      });
    } else if (phase === 'siren') {
      startLevel6SirenPhase(scene, false);
    } else if (phase === 'kraken') {
      startLevel6KrakenPhase(scene, false);
    } else if (phase === 'triton_slide') {
      showL6TritonSlide(scene);
    } else if (phase === 'willy') {
      startLevel6WillyPhase(scene);
    } else if (phase === 'rcp') {
      startLevel6RcpPhase(scene);
    } else {
      startLevel6SirenPhase(scene, false);
    }
  },
  
  victory: {
    title: 'NIVEAU 6 TERMINÉ !',
    text: 'Le Royaume des glaces est en vue…',
    replayLabel: '↺ REJOUER'
  }
});
